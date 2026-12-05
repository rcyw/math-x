import { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Desktop } from "./vendor/desk/platinum/Desktop";
import type {
  DesktopAPI,
  DesktopViewport,
  AppWindowProps,
  Bounds,
} from "./vendor/desk/platinum/types";
import labels from "./zh-CN.json";
import "./site.css";

const reader = document.querySelector<HTMLElement>("#reader")!;
const scroll = reader.querySelector<HTMLElement>(".blog-content")!;
const outline = reader.querySelector<HTMLDetailsElement>(".document-outline");
if (outline) {
  let narrow: boolean | undefined;
  new ResizeObserver(([entry]) => {
    if (!entry.contentRect.width) return;
    const next = entry.contentRect.width <= 730;
    if (next !== narrow) outline.open = !next;
    narrow = next;
  }).observe(scroll);
}
const windowTitle = document.body.dataset.windowTitle!;
const urls = {
  Courses: new URL(document.body.dataset.courses!, location.href),
  Notebooks: new URL(document.body.dataset.notebooks!, location.href),
};
type App = keyof typeof urls;
const primary = document.body.dataset.app as App;

function appForURL(url: URL): App | undefined {
  if (url.origin !== location.origin || !url.pathname.endsWith(".html") ||
      !url.pathname.startsWith(new URL("./", urls.Courses).pathname)) return;
  return url.pathname.startsWith(new URL("./", urls.Notebooks).pathname) ? "Notebooks" : "Courses";
}

function clickedPage(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.altKey) return;
  const a = (event.target as Element)?.closest<HTMLAnchorElement>("a[href]");
  if (!a || a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
  const app = appForURL(new URL(a.href));
  if (app && app !== primary) return { app, a };
}
let api: DesktopAPI;
let secondaryURL = "";
let previous:
  | {
      bounds: Bounds;
      zoomed: boolean;
      top: number;
      anchor: HTMLElement | null;
      offset: number;
    }
  | undefined;

const split = () => innerWidth >= 1000;
let secondary: HTMLIFrameElement | null = null;

function bounds(view: DesktopViewport, app: App): Bounds {
  const room =
    view.height - (view.menuHeight ?? 20) - (view.stripHeight ?? 24) - 28;
  if (previous && split() && app !== primary) {
    const half = Math.floor((view.width - 28) / 2);
    return { x: half + 16, y: 40, width: half, height: room - 8 };
  }
  const width = Math.min(1064, view.width - (view.width >= 1100 ? 176 : 132));
  const height = Math.min(reader.querySelector(".directory") ? 510 : 690, room);
  return {
    x: Math.round((view.width - width) / 2 - 18),
    y: (view.menuHeight ?? 20) + Math.max(8, Math.min(84, (room - height) / 2)),
    width,
    height,
  };
}

function launch(app: App, url?: string, anchor: HTMLElement | null = null) {
  if (app === primary) {
    if (url && new URL(url, location.href).href !== location.href)
      location.assign(url);
    else api.openApp(app);
    return;
  }
  if (!previous) {
    const win = api.windows.find((w) => w.appId === primary);
    if (win) {
      previous = {
        bounds: { x: win.x, y: win.y, width: win.width, height: win.height },
        zoomed: win.zoomed,
        top: scroll.scrollTop,
        anchor,
        offset: anchor?.getBoundingClientRect().top ?? 0,
      };
      if (split()) {
        api.setBounds(win.id, {
          x: 8,
          y: 40,
          width: Math.floor((innerWidth - 28) / 2),
          height: innerHeight - 80,
        });
        if (anchor)
          requestAnimationFrame(() => {
            if (previous)
              scroll.scrollTop +=
                anchor.getBoundingClientRect().top - previous.offset;
          });
      }
    }
  }
  secondaryURL = url || secondaryURL || urls[app].href;
  if (url && secondary) secondary.src = url;
  api.openApp(app);
}

function Content({ window: win, desktop }: AppWindowProps) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (win.appId === primary) {
      host.current!.append(reader);
      if (win.title !== windowTitle) desktop.setTitle(win.id, windowTitle);
      if (location.hash)
        requestAnimationFrame(() => {
          try {
            document
              .getElementById(decodeURIComponent(location.hash.slice(1)))
              ?.scrollIntoView();
          } catch {}
        });
      return () => {
        reader.remove();
      };
    }
    const frame = host.current!.querySelector("iframe")!;
    secondary = frame;
    frame.src = secondaryURL || urls[win.appId as App].href;
    return () => {
      secondary = null;
    };
  }, [win.id]);
  return (
    <div className="study-host" ref={host}>
      {win.appId !== primary && (
        <iframe
          title={win.appId}
          onPointerDown={() => desktop.focusWindow(win.id)}
        />
      )}
    </div>
  );
}

function MathIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path fill="#292739" d="M2 1h12v1h1v12h-1v1H2v-1H1V2h1z" />
      <path fill="#665883" d="M2 2h12v12H2z" />
      <path fill="#afa3c4" d="M2 2h12v1H3v11H2z" />
      <path fill="#fff8e8" d="M4 4h9v2h-2v5h2v1h-3v-1H9V6H7v5H6v1H4v-2h1V6H4z" />
    </svg>
  );
}

function Shell() {
  const [strip, setStrip] = useState(() => {
    try {
      return localStorage.getItem("math-x:strip") !== "false";
    } catch {
      return true;
    }
  });
  const apps = (Object.keys(urls) as App[]).map((id) => ({
    id,
    title: id,
    icon: id === "Courses" ? ("papers" as const) : ("research" as const),
    component: Content,
    defaultBounds: (view: DesktopViewport) => bounds(view, id),
    onLaunch: () => launch(id),
    menu: () => [
      {
        id: "go",
        label: "Go",
        items: (Object.keys(urls) as App[]).map((name) => ({
          label: name,
          action: () => launch(name, urls[name].href),
        })),
      },
    ],
  }));
  return (
    <Desktop
      systemMenuIcon={<MathIcon />}
      systemMenuLabel="Math-X"
      apps={apps}
      icons={apps.map((app) => ({
        id: app.id,
        appId: app.id,
        label: app.title,
        icon: app.icon,
        onOpen: app.onLaunch,
      }))}
      initialWindows={[{ appId: primary, title: windowTitle }]}
      controlStrip={strip}
      controlStripApps={["Courses", "Notebooks"]}
      onControlStripChange={(value) => {
        setStrip(value);
        try {
          localStorage.setItem("math-x:strip", String(value));
        } catch {}
      }}
      onAbout={() =>
        api.dialog({
          title: "About Math-X",
          message: (
            <>
              <p>{labels.about}</p>
              <a href={new URL("credits.html", urls.Courses).href} target="_top">
                {labels.credits}
              </a>
            </>
          ),
        })
      }
      onReady={(value) => {
        api = value;
        if (
          previous &&
          secondaryURL &&
          !api.windows.some((w) => w.appId !== primary)
        ) {
          const saved = previous;
          previous = undefined;
          secondaryURL = "";
          const win = api.windows.find((w) => w.appId === primary);
          if (win) {
            api.setBounds(win.id, saved.bounds, saved.zoomed);
            requestAnimationFrame(() => {
              scroll.scrollTop = saved.top;
              saved.anchor?.focus({ preventScroll: true });
            });
          }
        }
      }}
    />
  );
}
if (self === top) {
  const root = document.getElementById("shell")!;
  createRoot(root).render(<Shell />);
  document.addEventListener("click", (event) => {
    const target = clickedPage(event);
    if (!api || !target) return;
    event.preventDefault();
    launch(target.app, target.a.href, target.a);
  });
  window.addEventListener("message", (event) => {
    if (
      event.origin !== location.origin ||
      event.source !== secondary?.contentWindow
    )
      return;
    const win = api.windows.find((w) => w.appId !== primary);
    if (!win) return;
    if (
      event.data?.type === "study-title" &&
      typeof event.data.title === "string"
    )
      api.setTitle(win.id, event.data.title);
    if (event.data === "study-focus" && api.activeWindowId !== win.id)
      api.focusWindow(win.id);
    if (event.data === "study-return") void api.closeWindow(win.id);
    if (event.data?.type === "study-open" && typeof event.data.href === "string") {
      const url = new URL(event.data.href, location.href);
      if (appForURL(url) !== primary) return;
      if (url.href === location.href) void api.closeWindow(win.id);
      else location.assign(url.href);
    }
  });
} else {
  document.documentElement.classList.add("embedded");
  parent.postMessage(
    { type: "study-title", title: windowTitle },
    location.origin,
  );
  const notify = (message: string) =>
    parent.postMessage(message, location.origin);
  document.addEventListener("pointerdown", () => notify("study-focus"), true);
  window.addEventListener("blur", () => {
    if (document.activeElement?.tagName === "IFRAME") notify("study-focus");
  });
  document.addEventListener("click", (event) => {
    const target = clickedPage(event);
    if (!target) return;
    event.preventDefault();
    if (target.a.closest(".blog-toolbar")) notify("study-return");
    else parent.postMessage({ type: "study-open", href: target.a.href }, location.origin);
  });
}

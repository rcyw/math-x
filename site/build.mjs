import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { build as bundle } from "esbuild";
import { escape, loadLibrary, relative, renderDocument, root } from "./content.mjs";
import labels from "./zh-CN.json" with { type: "json" };

const site = import.meta.dirname;
const library = loadLibrary();
const staging = fs.mkdtempSync(path.join(site, ".build-"));
const out = path.join(staging, "dist");
process.on("exit", () => fs.rmSync(staging, { recursive: true, force: true }));
const controls = fs.readFileSync(path.join(site, "vendor/desk/reading-controls.html"), "utf8");
const courses = { route: "index.html", title: labels.courses };
const notebooks = { route: "notebooks/index.html", title: labels.notebooks };
const credits = { route: "credits.html", title: labels.credits };
const link = (url, text) => `<a href="${escape(url)}">${escape(text)}</a>`;

function copy(from, to) {
  const dest = path.join(out, to);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(from, dest);
}

function folderList(page, entries) {
  const icon = relative(page.route, "assets/folder.svg");
  return '<ul class="catalog">' + entries.map(({ route, title, count }) =>
    `<li><a href="${escape(relative(page.route, route))}"><img class="folder" src="${icon}" alt=""><strong class="post-preview-title">${escape(title)}</strong>${count ? "<small>" + escape(count) + "</small>" : ""}</a></li>`,
  ).join("") + "</ul>";
}

function writePage(page, {
  body, app = "Courses", directory = false, sequence = [page], companion, source,
}) {
  const here = (target) => escape(relative(page.route, target));
  const home = page === courses || page === notebooks;
  const position = sequence.findIndex((item) => item.route === page.route);
  const assets = here("assets");
  const nav = (name, index) => {
    const dest = (name !== app && companion) || index;
    const current = page.route === dest.route ? ' aria-current="page"' : "";
    return `<a class="p9-button surface-button" href="${here(dest.route)}"${current}>${name}</a>`;
  };
  const arrow = (direction, target, label) => {
    const attrs = `class="p9-button surface-button" data-page-direction="${direction}" aria-label="${label}"`;
    return target
      ? `<a ${attrs} href="${here(target.route)}" title="${escape(target.title)}"></a>`
      : `<button ${attrs} disabled></button>`;
  };
  const actions = [];
  if (home) actions.push(link(relative(page.route, credits.route), "Credits"));
  if (source) {
    const href = here("sources/" + source);
    actions.push(source.endsWith(".ipynb")
      ? `<a href="${href}" download>Download .ipynb</a>`
      : `<a href="${href}" target="_blank" rel="noopener">Source ↗</a>`);
  }
  const windowTitle = app === "Notebooks" && !directory ? app + " · " + page.title : app;
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(page.title)} · Math-X</title><link rel="icon" href="${assets}/folder.svg"><link rel="stylesheet" href="${assets}/desktop.css"><script src="${assets}/preferences.js"></script></head>
<body data-app="${app}" data-window-title="${escape(windowTitle)}" data-courses="${here(courses.route)}" data-notebooks="${here(notebooks.route)}">
<div id="shell"></div><main id="reader" class="blog-window">
<nav class="blog-toolbar" aria-label="Study navigation">${nav("Courses", courses)}${nav("Notebooks", notebooks)}<div class="blog-toolbar-actions">${actions.join(" ")}</div></nav>
<div class="blog-content" tabindex="-1"><article class="blog-page ${directory ? "directory" : "article-prose"}">${body}</article></div>
<footer class="reading-footer blog-footer"><nav class="blog-pagination" aria-label="Pagination"><span class="pagination-count">${home ? "Page 1 of 1" : (position + 1) + " / " + sequence.length}</span><div>${arrow("prev", sequence[position - 1], "Previous")}${arrow("next", sequence[position + 1], "Next")}</div></nav>${controls}</footer>
</main><script defer src="${assets}/desktop.js"></script>
${body.includes('<pre class="mermaid">') ? `<script defer src="${assets}/mermaid.min.js"></script><script defer src="${assets}/diagrams.js"></script>` : ""}
</body></html>`;
  const dest = path.join(out, page.route);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

const subjectsWithBooks = library.subjects.filter((subject) => subject.notebooks.length);
for (const [page, app, entries] of [
  [courses, "Courses", library.subjects.map(({ guide, title, lessons }) => ({
    route: guide.route, title, count: lessons.length ? lessons.length + labels.lessons : labels.guideOnly,
  }))],
  [notebooks, "Notebooks", subjectsWithBooks.map(({ notebookIndex, title, notebooks }) => ({
    route: notebookIndex.route, title, count: notebooks.length + " notebooks",
  }))],
]) {
  writePage(page, { directory: true, app, source: "README.md",
    body: `<h1>${page.title}</h1><section><h2>${labels.subjects}</h2>${folderList(page, entries)}</section>`,
  });
}

for (const { guide, lessons, notebooks: books, notebookIndex } of library.subjects) {
  const readingOrder = [guide, ...lessons];
  const practiceOrder = [notebookIndex, ...books];
  if (books.length) {
    writePage(notebookIndex, { directory: true, app: "Notebooks", sequence: practiceOrder, companion: guide,
      body: `<h1>${escape(notebookIndex.title)}</h1>` + folderList(notebookIndex, books),
    });
  }
  for (const doc of [...readingOrder, ...books]) {
    const book = doc.file.endsWith(".ipynb");
    const pairedFile = book ? doc.file.replace(/\.ipynb$/, ".md") : doc.file.replace(/\.md$/, ".ipynb");
    const paired = library.documents.get(pairedFile);
    let body = renderDocument(doc, library);
    if (paired) body += `<section><h2>${book ? labels.relatedLesson : labels.relatedNotebook}</h2><ul><li>${link(relative(doc.route, paired.route), paired.title)}</li></ul></section>`;
    writePage(doc, {
      body, app: book ? "Notebooks" : "Courses", source: doc.file,
      sequence: book ? practiceOrder : readingOrder,
      companion: paired ?? (book ? guide : books.length ? notebookIndex : notebooks),
    });
    copy(path.join(root, doc.file), "sources/" + doc.file);
  }
}
copy(path.join(root, "README.md"), "sources/README.md");
for (const asset of library.assets) copy(path.join(root, asset), asset);

const notices = [
  ["Math-X", "../LICENSE", "math-x-MIT.txt"],
  ["D2L-x", "LICENSE", "d2l-x-MIT.txt"],
  ["Desk", "vendor/desk/LICENSE", "desk-MIT.txt"],
  ["Chicago Kare", "vendor/desk/ChicagoKare-MIT.txt", "ChicagoKare-MIT.txt"],
  ["Inter", "vendor/desk/Inter-OFL.txt", "Inter-OFL.txt"],
  ["Noto Sans SC", "vendor/desk/NotoSansSC-OFL.txt", "NotoSansSC-OFL.txt"],
  ["React", "node_modules/react/LICENSE", "react-MIT.txt"],
  ["React DOM", "node_modules/react-dom/LICENSE", "react-dom-MIT.txt"],
  ["KaTeX", "node_modules/katex/LICENSE", "katex-MIT.txt"],
  ["Mermaid", "node_modules/mermaid/LICENSE", "mermaid-MIT.txt"],
  ["Mermaid · Third-party notices", "node_modules/mermaid/THIRD_PARTY_NOTICES", "mermaid-notices.txt"],
];
const noticeLinks = notices.map(([name, source, file]) => {
  const dest = "assets/licenses/" + file;
  copy(path.join(site, source), dest);
  return "<li>" + link(dest, name) + "</li>";
});
writePage(credits, { body: `<h1>${credits.title}</h1><p>${labels.creditsText}</p><p>${link("https://github.com/rcyw/d2l-x", "D2L-x")} · ${link("https://github.com/rcyw/desk", "Desk")}</p><ul>${noticeLinks.join("")}</ul>` });

await bundle({
  absWorkingDir: site, entryPoints: ["desktop.tsx"], outfile: path.join(out, "assets/desktop.js"),
  bundle: true, jsx: "automatic", minify: true, loader: { ".woff2": "file" },
  assetNames: "fonts/[name]-[hash]", define: { "process.env.NODE_ENV": '"production"' },
});
for (const [source, target] of [
  ["folder.svg", "folder.svg"], ["vendor/desk/reading-preferences.js", "preferences.js"],
  ["diagrams.js", "diagrams.js"], ["node_modules/mermaid/dist/mermaid.min.js", "mermaid.min.js"],
]) copy(path.join(site, source), "assets/" + target);

if (process.argv.includes("--check")) {
  execFileSync("python3", [path.join(site, "check-links.py"), out], { stdio: "inherit" });
}
// Leave the running preview intact if a source link, bundle or validation fails.
const live = path.join(site, "dist");
const previous = path.join(staging, "previous");
if (fs.existsSync(live)) fs.renameSync(live, previous);
try {
  fs.renameSync(out, live);
} catch (error) {
  if (!fs.existsSync(live) && fs.existsSync(previous)) fs.renameSync(previous, live);
  throw error;
}
console.log(`Built ${library.subjects.length} subject guides, ${library.subjects.reduce((n, s) => n + s.lessons.length, 0)} lessons and ${library.subjects.reduce((n, s) => n + s.notebooks.length, 0)} notebook previews.`);

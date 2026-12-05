import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import katex from "katex";
import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import labels from "./zh-CN.json" with { type: "json" };

export const root = path.dirname(import.meta.dirname);
const md = new MarkdownIt({ html: false }).use(texmath, {
  engine: katex,
  delimiters: ["dollars", "brackets"],
  katexOptions: { output: "mathml", strict: "ignore" },
});
export const escape = md.utils.escapeHtml;
export const relative = (page, target) =>
  path.posix.relative(path.posix.dirname(page), target);
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const plainText = (inline) => inline.children.map((child) => child.content).join("");
const linksIn = (tokens) => tokens.flatMap((token) =>
  (token.children ?? []).filter((child) => child.type === "link_open")
    .map((child) => child.attrGet("href")),
);

const renderFence = md.renderer.rules.fence;
md.renderer.rules.fence = (tokens, index, ...rest) => {
  const { info, content } = tokens[index];
  if (info.trim() === "mermaid") return '<pre class="mermaid">' + escape(content) + "</pre>\n";
  if (info.trim() === "math") return katex.renderToString(content, {
    displayMode: true, output: "mathml", strict: "ignore",
  });
  return renderFence(tokens, index, ...rest);
};
md.renderer.rules.planned_close = () =>
  '</span> <small class="planned-status">' + escape(labels.planned) + "</small>";

function notebookTokens(source) {
  const { cells } = JSON.parse(source);
  const tokens = [];
  for (const { cell_type: type, source: input } of cells) {
    const value = Array.isArray(input) ? input.join("") : input;
    if (!value.trim()) continue;
    if (type === "code") {
      // Obtain a normal fence token without interpreting any Python as Markdown.
      const [code] = md.parse("```python\n```", {});
      code.content = value;
      tokens.push(code);
    } else {
      tokens.push(...md.parse(value, {}));
    }
  }
  return tokens;
}

function loadDocument(file) {
  const source = read(file);
  if (!source.trim()) return null;
  const notebook = file.endsWith(".ipynb");
  const tokens = notebook ? notebookTokens(source) : md.parse(source, {});
  if (!tokens.length) return null;
  let heading = tokens.findIndex((token) => token.type === "heading_open" && token.tag === "h1");
  if (heading < 0) {
    if (!notebook) throw new Error("Missing document title: " + file);
    tokens.unshift(...md.parse("# " + path.basename(file, ".ipynb"), {}));
    heading = 0;
  }
  const slugger = new GithubSlugger();
  for (const [index, token] of tokens.entries()) {
    if (token.type !== "heading_open") continue;
    if (token.tag === "h1" && index !== heading) token.tag = tokens[index + 2].tag = "h2";
    token.attrSet("id", slugger.slug(plainText(tokens[index + 1])));
  }
  const route = notebook
    ? "notebooks/" + file.replace(/\.ipynb$/, ".html")
    : file.replace(/(^|\/)README\.md$/, "$1index.md").replace(/\.md$/, ".html");
  return { file, route, title: plainText(tokens[heading + 1]), tokens };
}

export function loadLibrary() {
  const documents = new Map();
  const planned = new Set();
  const assets = new Set();
  const folders = new Map();
  const guides = new Set(linksIn(md.parse(read("README.md"), {}))
    .map((href) => path.posix.normalize(href))
    .filter((file) => /^[\w-]+\/README\.md$/.test(file)));
  if (!guides.size) throw new Error("No subject guides linked from README.md");
  const subjects = [];
  for (const guideFile of guides) {
    const dir = path.posix.dirname(guideFile);
    const files = fs.globSync(["**/*.md", "**/*.ipynb"], { cwd: path.join(root, dir) })
      .sort().map((name) => path.posix.join(dir, name.split(path.sep).join("/")));
    for (const file of files) {
      const doc = loadDocument(file);
      if (doc) documents.set(file, doc);
      else planned.add(file);
    }
    const guide = documents.get(guideFile);
    if (!guide) throw new Error("Missing subject guide: " + guideFile);
    folders.set(dir, { page: guide.route, anchor: "" });
    const guideLinks = [];
    let anchor = "";
    for (const token of guide.tokens) {
      if (token.type === "heading_open") anchor = "#" + encodeURIComponent(token.attrGet("id"));
      for (const href of linksIn([token])) {
        const file = path.posix.join(dir, href.split(/[?#]/)[0]);
        if (!file.startsWith(dir + "/")) continue;
        if (!documents.has(file) && !planned.has(file)) continue;
        guideLinks.push(file);
        const folder = path.posix.dirname(file);
        if (!folders.has(folder)) folders.set(folder, { page: guide.route, anchor });
      }
    }
    const ordered = [...new Set([...guideLinks, ...files])]
      .filter((file) => file !== guideFile && file.startsWith(dir + "/") && documents.has(file))
      .map((file) => documents.get(file));
    const title = guide.title.endsWith(labels.guide)
      ? guide.title.slice(0, -labels.guide.length) : guide.title;
    subjects.push({
      title, guide, lessons: ordered.filter((doc) => doc.file.endsWith(".md")),
      notebooks: ordered.filter((doc) => doc.file.endsWith(".ipynb")),
      notebookIndex: { title: title + " · Notebooks", route: `notebooks/${dir}/index.html` },
    });
  }
  return { subjects, documents, planned, assets, folders };
}

function destination(doc, href, image, library) {
  if (/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(href)) return href;
  const [, raw, suffix] = href.match(/^([^?#]*)(.*)$/);
  const target = path.posix.join(path.posix.dirname(doc.file), decodeURIComponent(raw));
  const page = target === "README.md" ? "index.html" : library.documents.get(target)?.route;
  if (page) return relative(doc.route, page) + suffix;
  const folder = library.folders.get(target.replace(/\/$/, ""));
  if (folder) return relative(doc.route, folder.page) + (suffix || folder.anchor);
  if (!image && library.planned.has(target)) return null;
  if (image && !target.startsWith("../") && /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(target)
      && fs.statSync(path.join(root, target), { throwIfNoEntry: false })?.isFile()) {
    library.assets.add(target);
    return relative(doc.route, target) + suffix;
  }
  throw new Error(`${doc.file} → ${href}`);
}

export function renderDocument(doc, library) {
  const sections = [];
  let titleEnd;
  for (const [index, token] of doc.tokens.entries()) {
    if (token.type === "heading_open") {
      const inline = doc.tokens[index + 1];
      if (token.tag === "h1") titleEnd = index + 3;
      const id = token.attrGet("id");
      if (["h2", "h3"].includes(token.tag) && token.level === 0)
        sections.push({ id, inline, subheading: token.tag === "h3" });
    }
    let pendingLink = false;
    for (const child of token.children ?? []) {
      if (child.type === "link_close" && pendingLink) {
        child.type = "planned_close";
        pendingLink = false;
        continue;
      }
      const image = child.type === "image";
      if (!image && child.type !== "link_open") continue;
      const attr = image ? "src" : "href";
      const url = destination(doc, child.attrGet(attr), image, library);
      if (url !== null) child.attrSet(attr, url);
      else {
        child.tag = "span";
        child.attrs = [];
        pendingLink = true;
      }
    }
  }
  const render = (tokens) => md.renderer.render(tokens, md.options, {});
  if (!sections.length) return render(doc.tokens);
  const outline = sections.map(({ id, inline, subheading }) => {
    const children = inline.children.filter((child) => !["link_open", "link_close", "planned_close"].includes(child.type));
    const label = md.renderer.renderInline(children, md.options, {});
    return `<li${subheading ? ' class="outline-subheading"' : ""}><a href="#${encodeURIComponent(id)}">${label}</a></li>`;
  }).join("");
  return render(doc.tokens.slice(0, titleEnd)) +
    `<div class="reading-layout has-outline"><details class="document-outline" open><summary lang="en">Contents</summary><nav aria-label="Contents"><ul role="list">${outline}</ul></nav></details><div class="reading-body">${render(doc.tokens.slice(titleEnd))}</div></div>`;
}

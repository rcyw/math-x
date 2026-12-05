"""Check the built reading site as served under the GitHub Pages project path."""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.ids = set()
        self.links = []
        self.math_errors = []
        self.feed(file.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if "katex-error" in attrs.get("class", "").split():
            self.math_errors.append(attrs.get("title", "Invalid formula"))
        for attr in ("href", "src", "data-courses", "data-notebooks"):
            if attrs.get(attr):
                self.links.append(attrs[attr])


root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / "dist"
base = "/math-x/"
pages = {base + p.relative_to(root).as_posix(): Page(p) for p in root.rglob("*.html")}
if base + "index.html" not in pages:
    raise SystemExit("Build the course site first.")
errors = [f"{source}: {error}" for source, page in pages.items() for error in page.math_errors]
links = {source: page.links for source, page in pages.items()}
for sheet in root.rglob("*.css"):
    urls = re.findall(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""", sheet.read_text())
    links[base + sheet.relative_to(root).as_posix()] = urls
for source, targets in links.items():
    for href in targets:
        url = urlsplit(urljoin(source, href))
        if url.scheme or url.netloc:
            continue
        path = unquote(url.path)
        if not path.startswith(base) or not (root / path[len(base):]).is_file():
            errors.append(f"{source} → {href}")
        elif url.fragment and path in pages and unquote(url.fragment) not in pages[path].ids:
            errors.append(f"{source} → {href}")
if errors:
    raise SystemExit("\n".join(errors))
print(f"Verified internal links, assets, anchors and formula rendering on {len(pages)} pages.")

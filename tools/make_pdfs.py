"""Build the three PDFs in ./pdf from the live pages.

    python tools/make_pdfs.py            all three
    python tools/make_pdfs.py players    just one (coaches, players or principles)

Needs Google Chrome and `pip install pymupdf`. The text and diagrams come from index.html, player.html and js/,
so run this again after changing the site. Each document is printed at least twice: the first pass finds out which
page everything lands on, the next fills those numbers in.
"""
import datetime
import functools
import http.server
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import threading

import pymupdf

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = {
    "coaches": ("index.html", "playing-connected-coaches.pdf"),
    "players": ("player.html", "playing-connected-players.pdf"),
    "principles": ("index.html", "playing-connected-principles-of-play.pdf"),
}
CHROME = os.environ.get("CHROME") or next(
    (p for p in (r"C:\Program Files\Google\Chrome\Application\chrome.exe", shutil.which("google-chrome"), shutil.which("chromium"))
     if p and os.path.exists(p)), None)
pages = {}


class Handler(http.server.SimpleHTTPRequestHandler):
    """Serves the site, plus /handout-<kind>.html: the live page with the handout script and styles added."""

    def log_message(self, *args):
        pass

    def do_GET(self):
        m = re.match(r"/handout-(\w+)\.html", self.path)
        if not m or m.group(1) not in DOCS:
            return super().do_GET()
        kind = m.group(1)
        html = (ROOT / DOCS[kind][0]).read_text(encoding="utf8")
        if kind == "players":  # the player page has its own dark theme; print with the coach page's light one
            light = "".join(f'<link rel="stylesheet" href="css/{c}.css">' for c in ("base", "layout", "diagrams"))
            html = re.sub(r'<link rel="stylesheet" href="css/player\.css[^>]*>', light, html)
        # headless printing never sends animation frames, and the "Stay connected" diagram needs them to move
        frames = "<script>window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},16)};" \
                 "window.cancelAnimationFrame=clearTimeout</script>"
        html = html.replace("</head>", frames + '<link rel="stylesheet" href="tools/handout.css"></head>')
        stamp = datetime.date.today().strftime("%B %Y") + "."
        html = html.replace("</body>", f"<script>window.HANDOUT={json.dumps(kind)};window.STAMP={json.dumps(stamp)};"
                                       f"window.PAGES={json.dumps(pages)}</script><script src='tools/handout.js'></script></body>")
        data = html.encode("utf8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def print_pdf(kind, port, out, profile):
    subprocess.run(
        [CHROME, "--headless=new", f"--user-data-dir={profile}", "--no-first-run", "--disable-gpu",
         "--force-prefers-reduced-motion", "--window-size=720,1000", "--no-pdf-header-footer", "--generate-pdf-document-outline",
         "--virtual-time-budget=20000", f"--print-to-pdf={out}", f"http://127.0.0.1:{port}/handout-{kind}.html"],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=180)
    doc = pymupdf.open(out)
    title = doc.metadata.get("title") or ""
    if not title.startswith("Playing connected:"):
        sys.exit(f"{kind}: the page did not finish building ({title!r})")
    return doc


def looks_same(new, old):
    """True if every page draws the same, so an unchanged document is not saved (and committed) again."""
    if not os.path.exists(old):
        return False
    with pymupdf.open(new) as a, pymupdf.open(old) as b:
        return len(a) == len(b) and a.metadata.get("title") == b.metadata.get("title") and all(
            p.get_text() == q.get_text() and p.get_pixmap(dpi=60).samples == q.get_pixmap(dpi=60).samples
            and [(k.get("uri"), k.get("page")) for k in p.get_links()] == [(k.get("uri"), k.get("page")) for k in q.get_links()]
            for p, q in zip(a, b))


def main():
    global pages
    if not CHROME:
        sys.exit("Google Chrome not found; set CHROME to its path")
    want = sys.argv[1:] or list(DOCS)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    (ROOT / "pdf").mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        for kind in want:
            pages = {}
            for n in range(1, 5):
                draft = os.path.join(tmp, f"{kind}{n}.pdf")
                doc = print_pdf(kind, srv.server_port, draft, os.path.join(tmp, "profile"))
                found = {k: v["page"] + 1 for k, v in doc.resolve_names().items() if v.get("page", -1) >= 0}
                count = len(doc)
                doc.close()
                if found == pages:
                    break
                pages = found
            else:
                sys.exit(f"{kind}: page numbers did not settle")
            if not pages:
                sys.exit(f"{kind}: no link targets found, so the page numbers would be blank")
            out = ROOT / "pdf" / DOCS[kind][1]
            if looks_same(draft, out):
                print(f"{out.name}: {count} pages, unchanged")
                continue
            doc = pymupdf.open(draft)
            doc.save(out, garbage=4, deflate=True)
            doc.close()
            print(f"{out.name}: {count} pages, {out.stat().st_size // 1024} KB, {len(pages)} link targets")
    srv.shutdown()


if __name__ == "__main__":
    main()

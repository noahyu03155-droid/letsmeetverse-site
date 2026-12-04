"""Check actual browser selection, fallback, native pixel density and photographic layout."""
import argparse
import functools
import json
import math
import shutil
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VIEWS = [(390, 844), (768, 1024), (1440, 900)]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def inspect(page, root, origin, route, width, dpr, jpeg):
    page.goto(origin + route)
    page.evaluate("document.fonts.ready")
    data = page.locator("picture[data-photo]").evaluate_all("""async pictures => {
      const results = [];
      for (const p of pictures) {
        const img = p.querySelector('img');
        img.loading = 'eager';
        await img.decode();
        const css = getComputedStyle(img);
        results.push({name:p.dataset.photo, selected:new URL(img.currentSrc).pathname,
                      width:parseFloat(css.width), height:parseFloat(css.height),
                      alt:img.alt, sources:[...p.querySelectorAll('[srcset]')].map(el => el.srcset)});
      }
      return results;
    }""")
    assert len(data) == (8 if route == "/" else 1), (route, len(data))
    assert page.locator("body").evaluate("e=>e.scrollWidth <= innerWidth"), (width,route)
    for photo in data:
        assert photo["alt"] and min(photo["width"], photo["height"]) > 0
        for source in photo.pop("sources"):
            for entry in source.split(","):
                url, descriptor = entry.split()
                assert descriptor.endswith("w")
                with Image.open(root / url.lstrip("/")) as file:
                    assert file.width == int(descriptor[:-1]), entry
        path = root / photo["selected"].lstrip("/")
        assert path.suffix == (".jpg" if jpeg else ".webp"), path
        with Image.open(path) as file:
            photo["pixels"] = list(file.size)
            # Compare both axes after cover. Allow half a CSS pixel of rounding per edge.
            photo["enough"] = (file.width + 1 >= math.ceil(photo["width"] * dpr) and
                               file.height + 1 >= math.ceil(photo["height"] * dpr))
        photo.update(view=width, route=route, dpr=dpr)
    return data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--screenshots", type=Path)
    parser.add_argument("--require-2x", action="store_true", help="fail on insufficient native pixels")
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1",0), functools.partial(Quiet,directory=str(args.root)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}"
    rows = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"))
            for width,height in VIEWS:
                for dpr,jpeg in [(1,False),(2,False),(2,True)]:
                    context = browser.new_context(viewport={"width":width,"height":height},device_scale_factor=dpr,
                                                  is_mobile=width==390, has_touch=width==390, reduced_motion="reduce")
                    def serve(route):
                        if not route.request.url.startswith(origin+"/"):
                            return route.abort()
                        if jpeg and route.request.resource_type == "document":
                            # Simulate a browser that does not support WebP before its picture selection runs.
                            path = args.root / urlsplit(route.request.url).path.strip("/") / "index.html"
                            return route.fulfill(content_type="text/html",body=path.read_text().replace(
                                'type="image/webp"', 'type="image/x-unsupported"'))
                        route.continue_()
                    context.route("**/*",serve)
                    page = context.new_page()
                    for route in ("/", "/login/", "/login/#invite"):
                        rows.extend(inspect(page,args.root,origin,route,width,dpr,jpeg))
                        if args.screenshots and dpr==2 and not jpeg and width in (390,1440) and "#" not in route:
                            label = "home" if route == "/" else "login"
                            page.screenshot(path=args.screenshots/f"{label}-{width}.png", animations="disabled")
                            if label=="home":
                                page.locator("header figure").screenshot(path=args.screenshots/f"card-{width}.png")
                    context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    failures = [r for r in rows if r["dpr"]==2 and not r["enough"]]
    if args.report:
        args.report.write_text(json.dumps(rows, indent=2)+"\n")
    print(f"Verified {len(rows)} image selections at 390, 768 and 1440 CSS pixels; {len(failures)} selections below 2×.")
    if args.require_2x and failures:
        raise SystemExit("Native source pixels are insufficient: "+", ".join(sorted({r["name"] for r in failures})))


if __name__ == "__main__":
    main()

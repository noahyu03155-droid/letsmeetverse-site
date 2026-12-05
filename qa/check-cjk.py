"""Verify the site's Chinese text with Chromium on Linux with Latin-only system fonts."""
import argparse
import functools
import json
import os
import shutil
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from xml.sax.saxutils import escape

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ROUTES = ["/", "/login/", "/login/#invite", "/diary/", "/early-access/",
          "/privacy/", "/terms/", "/delete-account/"]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def screenshot(page, directory, name):
    if directory:
        page.screenshot(path=directory / (name + ".png"), animations="disabled")


def fonts_for(cdp, selector):
    root = cdp.send("DOM.getDocument")["root"]["nodeId"]
    node = cdp.send("DOM.querySelector", {"nodeId": root, "selector": selector})["nodeId"]
    return cdp.send("CSS.getPlatformFontsForNode", {"nodeId": node})["fonts"]


def check_neon_stars(page, cdp, origin, label, screenshots):
    selector = ".spark, header figcaption"
    for route, name in [("/", "home"), ("/login/", "login")]:
        for lang in ("en", "zh"):
            page.goto(f"{origin}{route}?lang={lang}")
            page.evaluate("document.fonts.ready")
            assert page.locator("html").get_attribute("lang") == ("en" if lang == "en" else "zh-CN")
            stars = page.locator(selector)
            assert stars.count() == (7 if name == "home" else 2)
            for star in stars.all():
                assert "✦" in star.inner_text()
                star.evaluate("e => e.setAttribute('data-font-test', '')")
                used = fonts_for(cdp, "[data-font-test]")
                star.evaluate("e => e.removeAttribute('data-font-test')")
                assert any(f["isCustomFont"] and f["familyName"] == "Noto Sans Symbols 2"
                           and f["glyphCount"] == 1 for f in used), (label, route, lang, used)
            if screenshots and name == "home":
                page.locator("header figcaption").screenshot(path=screenshots / f"caption-{lang}-{label}.png")
            print(label, name, lang, "PASS", stars.count(), "four-point stars from Noto Sans Symbols 2")


def check(page, cdp, origin, width, args):
    height = 844 if width == 390 else 900
    label = f"{width}x{height}"
    requests = []
    page.on("request", lambda req: requests.append(req.url))
    page.goto(origin + "/login/?lang=en")
    page.evaluate("document.fonts.ready")
    selector = "button[data-lang=zh]"
    actual = fonts_for(cdp, selector)
    print(label, "English login selector", json.dumps(actual))
    screenshot(page, args.screenshots, "login-en-" + label)
    if args.screenshots:
        page.locator(selector).screenshot(path=args.screenshots / ("selector-" + label + ".png"))
    if args.baseline:
        assert not any(f["isCustomFont"] and "Noto" in f["familyName"] for f in actual)
        return
    assert len(actual) == 1 and actual[0]["isCustomFont"] and "Noto" in actual[0]["familyName"]
    assert actual[0]["glyphCount"] == 2
    assert any(u.endswith("/noto-sans-sc-selector.woff2") for u in requests)
    assert not any(u.endswith("/noto-sans-sc-copy.woff2") for u in requests)
    check_neon_stars(page, cdp, origin, label, args.screenshots)
    page.goto(origin + "/login/")
    page.locator(selector).click()
    page.reload()
    assert page.locator("html").get_attribute("lang") == "zh-CN"
    for route in ROUTES:
        page.goto(origin + route)
        # The legacy diary and early-access pages use a separate language preference.
        if page.locator(selector).count():
            page.locator(selector).click()
        page.evaluate("document.fonts.ready")
        if route in ("/login/", "/"):
            page.evaluate("window.scrollTo(0,0)")
            screenshot(page, args.screenshots, ("login" if route == "/login/" else "home") + "-zh-" + label)
        # Group the actual visible Han text by computed family/weight/style; include placeholders.
        groups = page.evaluate(r"""() => {
          const groups = new Map();
          function add(el, text) {
            const chars = text.match(/\p{Script=Han}/gu);
            if (!chars || !el.getClientRects().length || !el.checkVisibility()) return;
            const css = getComputedStyle(el), key = [css.fontFamily,css.fontWeight,css.fontStyle].join('|');
            if (!groups.has(key)) groups.set(key, {family:css.fontFamily,weight:css.fontWeight,style:css.fontStyle,example:el.tagName+"."+el.className,chars:new Set()});
            chars.forEach(c=>groups.get(key).chars.add(c));
          }
          const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) add(walker.currentNode.parentElement,walker.currentNode.data);
          document.querySelectorAll('input[placeholder]').forEach(el=>add(el,el.placeholder));
          return Array.from(groups.values(), g=>({...g,chars:Array.from(g.chars).join('')}));
        }""")
        assert groups, route
        for group in groups:
            assert "LMV Noto Sans SC" in group["family"], (route,group["family"],group["example"],group["chars"][:12])
            page.evaluate("""g=>{
              const probe=document.createElement('span');probe.id='cjk-font-probe';
              Object.assign(probe.style,{fontFamily:g.family,fontWeight:g.weight,fontStyle:g.style,position:'fixed',left:'-5000px',whiteSpace:'nowrap'});
              probe.textContent=g.chars;document.body.append(probe);return document.fonts.ready;
            }""", group)
            used = fonts_for(cdp, "#cjk-font-probe")
            assert all(f["isCustomFont"] and "Noto" in f["familyName"] for f in used), (route,used)
            assert sum(f["glyphCount"] for f in used) == len(group["chars"]), (route,used)
            page.locator("#cjk-font-probe").evaluate("el=>el.remove()")
        print(label,route,"PASS",len(groups),"Chinese font stacks")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--latin-fonts", type=Path, default=Path("/usr/share/fonts/truetype/liberation"))
    parser.add_argument("--baseline", action="store_true", help="record the unfixed English selector")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler,directory=str(args.root)))
    origin = f"http://127.0.0.1:{server.server_port}"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
            config = Path(tmp) / "fonts.conf"
            assert args.latin_fonts.is_dir(), args.latin_fonts
            config.write_text(f"<fontconfig><dir>{escape(str(args.latin_fonts.resolve()))}</dir><cachedir>{tmp}</cachedir></fontconfig>")
            env = dict(os.environ, FONTCONFIG_FILE=str(config), FONTCONFIG_PATH=tmp)
            assert subprocess.check_output(["fc-list"], env=env).strip(), "Empty Latin font inventory"
            assert not subprocess.check_output(["fc-list", ":lang=zh"], env=env).strip(), "System CJK font present"
            browser = pw.chromium.launch(executable_path=shutil.which("chromium") or shutil.which("google-chrome"), env=env)
            for width,height in [(1440,900),(390,844)]:
                ctx = browser.new_context(viewport={"width":width,"height":height},locale="en-US",
                    is_mobile=width==390, has_touch=width==390, reduced_motion="reduce")
                ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin+"/") else r.abort())
                page = ctx.new_page()
                cdp = ctx.new_cdp_session(page)
                cdp.send("DOM.enable")
                cdp.send("CSS.enable")
                check(page,cdp,origin,width,args)
                ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()

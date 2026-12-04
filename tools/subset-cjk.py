"""Build or check the self-hosted Chinese fallback. Requires fonttools[woff]."""
import argparse
import hashlib
import html
import json
import re
import subprocess
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "fonts"
UPSTREAM_SHA256 = "a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da"
# Google Fonts ofl/notosanssc/NotoSansSC[wght].ttf at a85815a42757630ce188fdad368c2dfc444d4773.
CJK = re.compile(r"[\u2e80-\u9fff\uf900-\ufaff\ufe10-\ufe4f\uff01-\uffef\U00020000-\U000323af]")
SELECTOR = set(map(ord, "中文"))


def characters():
    found = set()
    names = subprocess.check_output(
        ["git", "ls-files", "-z", "--", "*.html", "*.js", "*.json"], cwd=ROOT
    ).decode().split("\0")
    for name in filter(None, names):
        if name.startswith(("qa/", "docs/", "tools/")):
            continue
        text = (ROOT / name).read_text(encoding="utf-8")
        if name.endswith(".json"):
            text = json.dumps(json.loads(text), ensure_ascii=False)
        text = re.sub(r"\\u([a-fA-F0-9]{4})", lambda m: chr(int(m[1], 16)), html.unescape(text))
        found.update(map(ord, CJK.findall(text)))
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--source", type=Path, help="path to the pinned upstream variable TTF")
    mode.add_argument("--check", action="store_true", help="check all shipped strings against the WOFF2 files")
    args = parser.parse_args()
    if args.source and hashlib.sha256(args.source.read_bytes()).hexdigest() != UPSTREAM_SHA256:
        parser.error("source does not match the pinned Noto Sans SC font")
    required = characters()
    for name, points in [("selector", SELECTOR), ("copy", required - SELECTOR)]:
        path = FONTS / f"noto-sans-sc-{name}.woff2"
        if args.source:
            with TTFont(args.source, recalcTimestamp=False) as font:
                sub = subset.Subsetter()
                sub.populate(unicodes=points)
                sub.subset(font)
                font.flavor = "woff2"
                font.save(path)
        with TTFont(path) as font:
            missing = sorted(points - set(font.getBestCmap()))
            if missing:
                raise SystemExit(f"{path.name} missing " + " ".join(f"U+{cp:04X}" for cp in missing))
            if name == "selector" and set(font.getBestCmap()) != SELECTOR:
                raise SystemExit("The selector download must contain only 中文")
            if not any(a.axisTag == "wght" and a.minValue <= 400 and a.maxValue >= 800 for a in font["fvar"].axes):
                raise SystemExit(f"{path.name} is missing the site's font weights")
    print(f"Covered {len(required)} Chinese characters and punctuation marks across the site.")


if __name__ == "__main__":
    main()

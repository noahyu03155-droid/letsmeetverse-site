"""Prepare the static neon photos from lossless Unity/approved location masters. Requires Pillow."""
import argparse
import re
import tempfile
from hashlib import sha256
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BASE = Path("assets/date-night")
OUT = BASE / "photos"
GALLERY = ("pier-dusk", "broadway-day", "icecream", "lawn", "loft", "club-gallery")
# The hero and gallery media queries follow the actual layout of #top and #places.
HERO_SIZE = "(max-width: 700px) min(calc(73.8vw - 6px), 324px), 434px"
GALLERY_SIZE = ("(max-width: 700px) calc(90vw - 18px), (min-width: 1440px) calc(22.5vw - 42px), "
                "(min-width: 1072px) calc(30vw - 40px), calc(45vw - 34px)")
# A cover background samples by height in tall sections. Bound the rendered height as well as the width.
TALL_SIZE = "(max-width: 700px) max(100vw, 700px, 62vh), max(100vw, 800px, 62vh)"
WIDE_SIZE = "max(100vw, 160vh)"
PHOTO = re.compile(r'<picture data-photo="([\w-]+)">.*?</picture>', re.S)


def prepare(masters, build):
    sets = {}
    for name in ("hero", "floor-tall", "floor-wide", *GALLERY):
        if not masters and name == "floor-wide":
            sets[name] = sets["floor-tall"]
            continue
        if name == "hero":
            ratio, minimum, widths = (4, 5), 1400, [288, 336, 440, 576, 672, 880, 1320]
            original = "club-girl"
        elif name == "floor-tall":
            ratio, minimum, widths = (8, 13), 1600, [560, 700, 800, 1120, 1400, 1600]
            original = "club-floor"
        elif name == "floor-wide":
            ratio, minimum, widths = (8, 5), 3200, [1280, 1440, 1920, 2880, 3200]
            original = "club-floor"
        else:
            ratio, minimum, widths = (4, 3), 1280, [288, 336, 440, 576, 672, 880, 1280]
            original = "club-floor" if name == "club-gallery" else name
        master = "floor-wide" if name == "club-gallery" else name
        path = masters / (master + ".png") if masters else ROOT / BASE / (original + ".jpg")
        with Image.open(path) as source:
            if masters and source.format != "PNG":
                raise ValueError(f"{path}: expected a native lossless PNG")
            image = source.convert("RGB")
        if not masters and name in ("floor-tall", "floor-wide"):
            # Keep the full field of view and every existing pixel until both native angles arrive.
            ratio = (16, 9)
            widths = [720, 960, 1280]
        x, y = ratio
        scale = min(image.width // x, image.height // y)
        w, h = x * scale, y * scale
        if masters and w < minimum:
            raise ValueError(f"{path}: native {x}:{y} crop is {w}×{h}, need {minimum}×{minimum*y//x}")
        # Preserve the approved composition while the legacy landscape photograph is in the preview.
        focus = .92 if name == "hero" and not masters else .5
        left, top = round((image.width - w) * focus), (image.height - h) // 2
        crop = image.crop((left, top, left + w, top + h))
        files = {"webp": [], "jpg": []}
        for width in sorted({min(n, w) for n in widths}):
            size = (width, round(width * y / x))
            scaled = crop if size == crop.size else crop.resize(size, Image.Resampling.LANCZOS)
            for ext in files:
                scratch = build / (name + "." + ext)
                if ext == "webp":
                    scaled.save(scratch, lossless=not masters and width == w, quality=94, method=6)
                else:
                    scaled.save(scratch, quality=93, subsampling=0, progressive=True, optimize=True)
                digest = sha256(scratch.read_bytes()).hexdigest()[:12]
                prefix = "floor" if not masters and name == "floor-tall" else name
                filename = f"{prefix}-{width}-{digest}.{ext}"
                scratch.rename(build / filename)
                files[ext].append(("/" + (OUT / filename).as_posix(), width))
        sets[name] = files
    return sets


def srcset(files):
    return ", ".join(f"{url} {width}w" for url, width in files)


def picture(match, sets, native):
    name = match[1]
    img = re.search(r'<img\b[^>]*>', match[0])[0]
    img = re.sub(r' (?:src|srcset|sizes)="[^"]*"', '', img)
    if name == "hero":
        alt = ("A dancer mid-step on the neon nightclub floor" if native else
               "A player in a white top and grey skirt walking across the nightclub dance floor")
        img = re.sub(r' alt="[^"]*"', f' alt="{alt}"', img)
    lines = [f'<picture data-photo="{name}">']
    def source(key, ext, size, media=""):
        mime = "jpeg" if ext == "jpg" else "webp"
        lines.append(f'  <source{media} type="image/{mime}" sizes="{size}" srcset="{srcset(sets[key][ext])}">')
    if name == "backdrop":
        for ext in ("webp", "jpg"):
            source("floor-tall", ext, TALL_SIZE, ' media="(max-width: 1100px)"')
        key, size = "floor-wide", WIDE_SIZE
    else:
        key, size = name, HERO_SIZE if name == "hero" else GALLERY_SIZE
    source(key, "webp", size)
    jpg = sets[key]["jpg"]
    # The src is also a standalone, useful image for clients without picture support.
    lines.append(img.replace("<img ", f'<img src="{jpg[-1][0]}" srcset="{srcset(jpg)}" sizes="{size}" ', 1))
    return "\n".join(lines + ["</picture>"])


def main():
    p = argparse.ArgumentParser(description=__doc__)
    g = p.add_mutually_exclusive_group(required=True)
    g.add_argument("--masters", type=Path, help="directory of native PNG exports")
    g.add_argument("--existing-preview", action="store_true", help="use only the available pixels of the old JPEGs")
    args = p.parse_args()
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        build = Path(tmp)
        sets = prepare(args.masters, build)
        pages = {}
        for page, count in (("index.html", 8), ("login/index.html", 1)):
            path = ROOT / page
            updated, found = PHOTO.subn(lambda m: picture(m, sets, args.masters is not None), path.read_text())
            if found != count:
                raise ValueError(f"{page}: expected {count} photographic placements, found {found}")
            pages[path] = updated
        # Install assets first. Old HTML continues to refer to existing files until both pages are ready.
        dest = ROOT / OUT
        dest.mkdir(exist_ok=True)
        names = set()
        for file in build.iterdir():
            names.add(file.name)
            file.replace(dest / file.name)
        for path, html in pages.items():
            path.write_text(html)
        for file in dest.iterdir():
            if re.fullmatch(r'[\w-]+-\d+-[\da-f]{12}\.(jpg|webp)', file.name) and file.name not in names:
                file.unlink()


if __name__ == "__main__":
    main()

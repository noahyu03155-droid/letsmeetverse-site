"""The hiding places of Ga La Uncle on the front page.
python3 -B tools/uncle.py FOLDER      FOLDER: W-00.png (the street without him), W-01.png ... the same view with him, V-00.png, V-01.png ... upright, HIDE.csv: file,place,x,y,w,h (his face in pixels)
Writes assets/home/uncle/street.webp, street-tall.webp, wide-1.webp ..., tall-1.webp ... and the places into home.js."""
import csv, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
src, root = Path(sys.argv[1]), Path(__file__).resolve().parents[1]; out = root / 'assets/home/uncle'; out.mkdir(parents=True, exist_ok=True)
rows = {r['file'].strip().removesuffix('.png'): r for r in csv.DictReader(open(src / 'HIDE.csv', encoding='utf-8-sig'))}
spots = {}
for letter, kind, name, size in (('W', 'wide', 'street', (1920, 1080)), ('V', 'tall', 'street-tall', (1080, 1920))):
    base = Image.open(src / f'{letter}-00.png').convert('RGB'); k = size[0] / base.width; base = base.resize(size, Image.LANCZOS); base.save(out / f'{name}.webp', quality=82, method=6); spots[kind] = []
    for old in out.glob(f'{kind}-*.webp'): old.unlink()
    for f in sorted(src.glob(f'{letter}-0[1-9].png')):
        pic = Image.open(f).convert('RGB').resize(size, Image.LANCZOS); r = rows[f.stem]; x, y, w, h = (float(r[c]) * k for c in 'xywh')
        # everything that changed near his face belongs to him: shoulders, shadow, hat
        d = np.abs(np.asarray(pic, np.int16) - np.asarray(base, np.int16)).max(2) > 26; box = [x - w * .9, y - h * .7, x + w * 1.9, y + h * 1.9]; box = [max(0, int(box[0])), max(0, int(box[1])), min(size[0], int(box[2])), min(size[1], int(box[3]))]
        ys, xs = np.nonzero(d[box[1]:box[3], box[0]:box[2]]); assert len(xs), f'{f.name}: nobody there'
        l, t, rr, b = (max(0, box[0] + int(np.percentile(xs, .3)) - 10), max(0, box[1] + int(np.percentile(ys, .3)) - 10), min(size[0], box[0] + int(np.percentile(xs, 99.7)) + 10), min(size[1], box[1] + int(np.percentile(ys, 99.7)) + 10))
        cut = pic.crop((l, t, rr, b)); soft = Image.new('L', cut.size, 0); soft.paste(255, (5, 5, cut.width - 5, cut.height - 5)); cut.putalpha(soft.filter(ImageFilter.GaussianBlur(2.5))); n = len(spots[kind]) + 1; cut.save(out / f'{kind}-{n}.webp', quality=88, method=6)
        spots[kind].append([round(v, 2) for v in (l / size[0] * 100, t / size[1] * 100, (rr - l) / size[0] * 100, (b - t) / size[1] * 100)]); print(f.name, r.get('place', ''), cut.size)
p = root / 'home.js'; s = p.read_text(encoding='utf8'); s, n = re.subn(r'/\*spots\*/.*?/\*spots\*/', lambda _: '/*spots*/' + json.dumps(spots).replace('"wide"', '{wide'[1:]).replace('"tall"', 'tall') + '/*spots*/', s, flags=re.S); assert n == 1; p.write_text(s, encoding='utf8', newline='\n')

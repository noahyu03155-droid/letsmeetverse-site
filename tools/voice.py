"""The slanted Chinese headline voice of the front page (assets/home/fonts/voice-tc, voice-sc): only the signs that home.js uses.
python3 -B tools/voice.py --sources ../font-sources      (tc.ttf and sc.ttf: Noto Sans TC / SC, variable, OFL)"""
import argparse, json, math, subprocess
from pathlib import Path
from fontTools import subset
from fontTools.misc.transform import Transform
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
args = argparse.ArgumentParser(); args.add_argument('--sources', type=Path, required=True); args = args.parse_args()
# every word that stands in the headline voice
KEYS = 'h1 cityA cityB meetA meetB meetFull world join last signup login giftWhen gift wall wFish wStreet wRink wBoard wCoaster wClub wHouse wRoom wNone wWho find psst won draw'.split()
js = "const s=require('fs').readFileSync('home.js','utf8');const a=s.indexOf('const WORDS = '),b=s.indexOf('};\\nconst LANG');console.log(JSON.stringify(new Function('return '+s.slice(a+14,b+1))()))"
words = json.loads(subprocess.check_output(['node', '-e', js], cwd=root))
SLANT = 8.5
for lang, short in (('zh-Hant', 'tc'), ('zh-Hans', 'sc')):
    path = root / f'assets/home/fonts/voice-{short}.woff2'
    need = {ord(c) for k in KEYS for c in words[lang][k] if ord(c) > 0x2fff} | {ord(c) for c in '，。'}
    if path.exists(): need |= set(TTFont(path).getBestCmap())
    font = TTFont(args.sources / f'{short}.ttf')
    missing = need - set(font.getBestCmap())
    assert not missing, ''.join(map(chr, missing))
    opt = subset.Options(); opt.layout_features = []; opt.hinting = False; opt.notdef_outline = True
    sub = subset.Subsetter(options=opt); sub.populate(unicodes=need); sub.subset(font)
    font = instantiateVariableFont(font, {'wght': 900})
    glyphs, t = font.getGlyphSet(), math.tan(math.radians(SLANT)); lean = Transform(1, 0, t, 1, -380 * t, 0)     # leans around the middle of the sign, so the line stays centred
    made = {}
    for name in font.getGlyphOrder():
        pen = TTGlyphPen(None); glyphs[name].draw(TransformPen(pen, lean)); made[name] = pen.glyph()
    for name, g in made.items(): font['glyf'][name] = g; g.recalcBounds(font['glyf']); font['hmtx'][name] = (font['hmtx'][name][0], getattr(g, 'xMin', 0) or 0)
    font['hhea'].ascent, font['hhea'].descent, font['hhea'].lineGap = 880, -200, 0
    o = font['OS/2']; o.sTypoAscender, o.sTypoDescender, o.sTypoLineGap, o.usWinAscent, o.usWinDescent, o.usWeightClass = 880, -200, 0, 1160, 288, 800
    font['post'].italicAngle = -SLANT
    for r in list(font['name'].names):
        if r.nameID not in (0, 1, 2, 13): font['name'].removeNames(nameID=r.nameID)
    font['name'].setName(f'LMV Voice {short.upper()}', 1, 3, 1, 0x409); font['name'].setName('ExtraBold Italic', 2, 3, 1, 0x409)
    font.flavor = 'woff2'; font.recalcTimestamp = False; font.save(path)
    print(short, len(need), path.stat().st_size)

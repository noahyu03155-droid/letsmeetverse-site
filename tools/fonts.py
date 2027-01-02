"""Build subsets from local OFL sources or check glyphs in the shipped web fonts."""
import argparse, json, logging, subprocess, sys
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
logging.getLogger("fontTools").setLevel(logging.ERROR)
root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('--sources',type=Path,help='Directory of full variable source fonts. Omit for read-only checks.')
args=parser.parse_args()
cjk={'zh-Hans':'sc','zh-Hant':'tc','ja':'jp','ko':'kr'}
def strings(node):
    if isinstance(node,str): yield node
    elif isinstance(node,dict):
        for v in node.values():yield from strings(v)
    elif isinstance(node,list):
        for v in node:yield from strings(v)
words=json.loads(subprocess.check_output(['node','-e',"const s=require('fs').readFileSync('home.js','utf8');const a=s.indexOf('const WORDS = '),b=s.indexOf('};\\nconst LANG');console.log(JSON.stringify(new Function('return '+s.slice(a+14,b+1))()))"],cwd=root))
class Reader(HTMLParser):
    def __init__(self):
        super().__init__();self.text='';self.script=False
    def handle_data(self,d):
        if not self.script:self.text+=d
        elif d.strip().startswith('{'):self.text+=''.join(strings(json.loads(d)))
    def handle_starttag(self,t,attrs):
        self.script=t=='script'
        a=dict(attrs)
        for k in ['alt','aria-label','placeholder','title','data-description','data-place']:
            if k in a:self.text+=a[k]
        if t=='meta' and a.get('name',a.get('property','')) not in ['viewport','theme-color']:
            self.text+=a.get('content','')
    def handle_endtag(self,t):
        if t=='script':self.script=False
def collect(locale):
    r=Reader()
    d=root if locale=='en' else root/locale
    paths=[d/'index.html',d/'404.html',*[d/p/'index.html' for p in ['diary','login','terms','privacy','delete-account','early-access']]]
    for p in paths:
        text=p.read_text(encoding='utf8')
        if '/home.css' not in text or locale in ('ja','ko'):r.feed(text)   # the front page brings its own fonts, but shares these two
    if locale in ('ja','ko'):r.feed(''.join(words[locale].values()))   # also what the front page says later: answers, prizes
    return {ord(c) for c in r.text if not c.isspace() and c not in '\u200b\ufeff'}
sets={l:collect(l) for l in ['en',*cjk,'es','fr','ru']}
if args.sources:
    def build(name,codes):
        font=TTFont(args.sources/(name+'.ttf'))
        opt=subset.Options()
        opt.flavor='woff2';opt.layout_features=['kern','liga','clig','calt','locl']
        sub=subset.Subsetter(options=opt);sub.populate(unicodes=codes);sub.subset(font)
        font.flavor='woff2';font.recalcTimestamp=False
        font.save(root/'fonts'/(name+'.woff2'))
    codes=set.union(*sets.values()) | set(range(32,255)) | set(range(0x400,0x460))
    build('nunito',codes)
    # A small shared symbol range keeps the settings breadcrumb offline.
    symbols=TTFont(args.sources/'sc.ttf')
    sub=subset.Subsetter();sub.populate(unicodes={0x2192});sub.subset(symbols)
    symbols.flavor='woff2';symbols.recalcTimestamp=False;symbols.save(root/'fonts/arrows.woff2')
    main=set(TTFont(root/'fonts/nunito.woff2').getBestCmap())|{0x2192}
    for l,c in cjk.items():build(c,sets[l]-main)
main=set(TTFont(root/'fonts/nunito.woff2').getBestCmap())|set(TTFont(root/'fonts/arrows.woff2').getBestCmap())
report={}
for l,codes in sets.items():
    native=set(TTFont(root/('fonts/'+cjk[l]+'.woff2')).getBestCmap()) if l in cjk else set()
    missing=codes-main-native
    report[l]={'codepoints':len(codes),'regional':len(codes & native),'missing':sorted('U+%04X'%k for k in missing)}
print(json.dumps(report,ensure_ascii=True))
if any(v['missing'] for v in report.values()):sys.exit(1)

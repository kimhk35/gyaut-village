# 입체 글자에 쓸 글자 모양을 글꼴에서 뽑는다
import json, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
d = os.path.dirname(os.path.abspath(__file__)); f = TTFont(d + '/../font/Jua.ttf'); gs = f.getGlyphSet(); cm = f.getBestCmap(); out = {'em': f['head'].unitsPerEm, 'g': {}}
for c in sorted(set('갸웃마을일곱곳의모험곧만나요,!? ')):
    n = cm[ord(c)]; p = SVGPathPen(gs); gs[n].draw(p); out['g'][c] = [gs[n].width, p.getCommands()]
open(d + '/glyphs.json', 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False)); print(len(out['g']))

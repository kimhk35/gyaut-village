# 갸웃마을 그림: python -I tools/gen-art.py [id ...]  (OpenAI 유료, 사용자 동의 2026-12-25, 한도 5,000원)
# 원본 → art-src/<id>.png, 게임용 → src/img/<id>.webp. 이미 있는 원본은 건너뛴다.
import os, sys, json, base64, uuid, urllib.request, urllib.error, threading, concurrent.futures as cf
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, LOG = os.path.join(ROOT, 'art-src'), os.path.join(ROOT, 'src', 'img'), os.path.join(ROOT, 'art-src', 'cost.json')
KEY = next(l.split('=', 1)[1].strip().strip('"\'') for l in open(os.path.expanduser('~/.claude/secrets/.env'), encoding='utf8') if l.startswith('OPENAI_API_KEY='))
CAP = 2686 + 4700   # 원, 어림값. 조각 1(2,686원) + 조각 2 한도 5,000원(동의 2026-12-25)
WON = 1500   # 1달러를 넉넉히 잡은 값
LOCK = threading.Lock()
STYLE = ("Refined traditional watercolor picture-book illustration on white cold-press paper: transparent layered washes, soft wet edges, visible paper grain, "
         "delicate thin sepia pencil contours, calm muted palette of celadon green, misty blue, warm ochre and soft apricot, gentle morning light. "
         "Quiet, warm, sophisticated enough for teenagers as well as small children. Careful natural anatomy and perspective. Original artwork, not imitating any specific artist. "
         "Absolutely no text, letters, numbers, logos or watermark. ")
MOA = ("Moa, a small gentle robot helper about the height of a six-year-old child: smooth rounded cream-white enamel head shaped like a soft pebble, two small dark oval eyes, a tiny calm smile, "
       "faint apricot cheeks, one short antenna with a little ochre ball, rounded cream body, slim jointed misty-blue arms and short legs with rounded feet, a worn tan leather mail satchel across the chest. ")
SPOT = "Single centered subject with a very soft loose watercolor wash behind it fading to pure white at the edges, generous margin. "
def spot(p, **k): return dict(model='gpt-image-2', size='1024x1024', quality='medium', w=640, prompt=STYLE + SPOT + p, **k)
def pose(p): return dict(model='gpt-image-2', size='1024x1024', quality='medium', transparent=True, crop=True, w=460, base='moa',
    prompt="Same robot character, same design, colors, satchel, proportions and the same watercolor style as the reference. Change only the pose and expression: " + p + " Full body visible with margin, standing alone on a perfectly flat uniform solid bright magenta (#FF00FF) background, no paper texture, no shadow, no ground, no text.")
J = {
 'moa': dict(model='gpt-image-2', size='1024x1024', quality='high', transparent=True, crop=True, w=460,
    prompt=STYLE + MOA + "Standing, three-quarter front view, head clearly tilted to one side in curiosity, holding out one plain sealed cream envelope with both hands. Full body visible with margin, standing alone on a perfectly flat uniform solid bright magenta (#FF00FF) background, no paper texture and no wash behind it, no shadow, no ground."),
 'moa-happy': pose("eyes closed in a contented smile, one hand waving, the other holding a small sprig with a yellow flower."),
 'moa-think': pose("one hand on its chin, eyes looking up to the side, head tilted, small thoughtful mouth."),
 'village': dict(model='gpt-image-2', size='1536x1024', quality='high', w=1500,
    prompt=STYLE + "Wide elevated view of a peaceful small Korean hillside village with exactly seven distinct buildings well separated along one winding pale path, soft trees and low stone walls between them, distant misty hills and lots of calm sky at the top. "
    "Front row left to right: a small greenhouse-like schoolroom with big windows; a cozy post office with a rounded misty-blue door and a plain ochre mailbox in front, the largest and most inviting; an artist's studio with a slanted glass roof. "
    "Middle row left to right: a little storage house with a round wooden door; a study house with an open porch and books. "
    "Back row left to right: a tiny resting cottage beside a pond with a willow tree; an open round village pavilion on the hilltop. No people, no signs."),
 'post': dict(model='gpt-image-2', size='1536x1024', quality='high', w=1500,
    prompt=STYLE + "Interior of a cozy small village post office, straight-on view. Back wall with wooden pigeonhole shelves holding plain envelopes and small parcels tied with string, a tall window at the upper left with soft morning light and a view of green hills, a potted fern, a hanging lamp. "
    "A long low wooden counter runs across the lower quarter with a clean empty top. Keep the center and right wall simple and uncluttered. No people, no robot, no clock."),
 'puppy': spot("A friendly young puppy with floppy ears and a wagging tail, sitting, looking at the viewer."),
 'cat': spot("A calm tabby cat with clearly pointed ears and long whiskers, sitting with its tail curled around its paws, looking at the viewer."),
 'bird': spot("A small round songbird with blue-gray wings and a cream belly, standing on a thin branch."),
 'rabbit': spot("A gentle brown rabbit with clearly long upright ears, sitting in clover."),
 'whale': spot("A humpback whale mother swimming calmly with her calf close beside her under pale blue water, seen from the side."),
 'butterfly': spot("A yellow swallowtail butterfly with its wings open resting on pink cosmos flowers."),
 'picnic': spot("A child's straw hat, a water bottle and a small cloth lunch bundle laid on grass in spring."),
 'rainbow': spot("A soft rainbow in the sky over a wet green meadow after rain, with a few small puddles. Pure landscape: no animals, no people."),
 'library': spot("The front of a small village library with an arched wooden door, big windows showing bookshelves, and a bicycle leaning on the wall. All surfaces free of signs."),
 'mushroom': spot("A few plain brown wild mushrooms growing among fallen leaves at the foot of a tree, scientifically natural."),
 'book': spot("An old Korean thread-bound book lying closed next to an open modern notebook with blank pages, a pencil and a small brass desk lamp."),
 'lunch': spot("A Korean school lunch tray with rice, clear soup, vegetables, a small bowl of noodles and a mandarin."),
 'stairs': spot("A bright school staircase and corridor with an open door leading outside to trees, calm and empty, with a pair of indoor shoes neatly placed. Free of signs."),
 'phone': spot("A smartphone with a completely blank pale screen lying face up on a wooden desk by a window, beside a cup of barley tea."),
 'news': spot("A student newsroom desk with a folded newspaper showing only soft gray blurred texture lines, a pen, reading glasses and a small bar chart made of plain colored paper strips."),
 'breakfast': spot("A simple Korean breakfast on a small table with rice, soup, rolled omelet and a school bag beside it in morning light."),
 'mic': spot("An interview table with a small silver microphone, a blank open notebook and two empty wooden chairs facing each other."),
 'desk': spot("A neat stack of plain school textbooks with blank covers, a wall calendar with an empty grid and a green plant on a teacher's desk."),
 # 조각 2: 배움터 · 비밀 서랍
 'learn': dict(model='gpt-image-2', size='1536x1024', quality='high', w=1500,
    prompt=STYLE + "Interior of a bright greenhouse-like village schoolroom, straight-on view: celadon-green painted window frames along the back wall with trees outside, a low shelf with plants, baskets and jars of leaves and seeds at the left, a blank cork board. "
    "A long low wooden table runs across the lower quarter with a clean empty top. Keep the center and right side simple and uncluttered. No people, no robot, no clock."),
 'drawer': dict(model='gpt-image-2', size='1536x1024', quality='high', w=1500,
    prompt=STYLE + "Interior of a quiet cozy storage house with a round wooden door at the far left letting in soft light, a large antique Korean wooden apothecary chest with many small drawers and simple brass ring handles on the back wall left of center, one drawer slightly open, a small oil lamp, folded linen. "
    "Muted misty-blue plaster wall. A low wooden counter runs across the lower quarter with a clean empty top. Keep the center right and right wall simple and uncluttered. No people, no robot, no clock."),
 'ginkgo': spot("One single yellow autumn ginkgo leaf, clear fan shape with a small notch."),
 'ginkgo-green': spot("One single fresh green ginkgo leaf, clear fan shape with a small notch."),
 'maple': spot("One single red Korean maple leaf with seven clearly pointed lobes."),
 'maple-yellow': spot("One single bright yellow maple leaf with seven clearly pointed lobes, the same species as a Korean maple."),
 'apple': spot("One single red apple with a short stem in its dimple."),
 'apples': spot("Two red apples hanging on a branch with leaves."),
 'apple-green': spot("One single green apple with a short stem in its dimple."),
 'apple-yellow': spot("One single yellow apple with a short stem in its dimple."),
 'tomato': spot("One single ripe red tomato with its green star-shaped calyx on top."),
 'persimmon': spot("One single orange Korean persimmon with its four-lobed green calyx on top."),
 'ball': spot("Still life of one single large plain red rubber ball resting on the ground, filling the middle of the picture. Object only: absolutely no animals, no dog, no people."),
 'path-flat': spot("A flat easy village path beside a stream leading to a small school building in the distance."),
 'path-hill': spot("A steep winding hillside path with stone steps leading up to a few houses."),
 'key': spot("One brass house door key on a plain ribbon."),
 'nametag': spot("Still life of one large completely blank white name badge with a safety pin, lying flat, close-up, filling the middle. Object only: absolutely no people, no child, no face, no animals, no writing."),
 'photo': spot("A small wooden photo frame showing a softly painted family of three seen from behind, walking hand in hand in a park."),
 'crayons': spot("Still life close-up of five large colorful crayons lying in a row next to a childlike crayon drawing of a sun on paper. Objects only: absolutely no animals, no dog, no people."),
 'cloud': spot("One large fluffy white cloud in a soft blue sky with a gentle sun peeking behind it, only sky. No trees, no ground, no animals, no people."),
 'dino': spot("A friendly green toy long-necked dinosaur made of wood."),
}
def log(jid, model, u):
    d = u.get('input_tokens_details') or {}
    usd = (u.get('output_tokens', 0) * 32 + d.get('image_tokens', 0) * 10 + d.get('text_tokens', u.get('input_tokens', 0)) * 5) / 1e6
    with LOCK:
        L = json.load(open(LOG, encoding='utf8')) if os.path.exists(LOG) else []
        L.append(dict(id=jid, model=model, usage=u, won=round(usd * WON)))
        json.dump(L, open(LOG, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        return sum(x['won'] for x in L)
def spent(): return sum(x['won'] for x in json.load(open(LOG, encoding='utf8'))) if os.path.exists(LOG) else 0
def call(url, body, files=None):
    if files:
        b = uuid.uuid4().hex
        parts = [f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in body.items()]
        parts += [f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{n}"\r\nContent-Type: image/png\r\n\r\n'.encode() + d + b'\r\n' for k, (n, d) in files.items()]
        data, ct = b''.join(parts) + f'--{b}--\r\n'.encode(), f'multipart/form-data; boundary={b}'
    else: data, ct = json.dumps(body).encode(), 'application/json'
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=data, headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': ct}), timeout=600))
def cut(im):
    # 자홍 배경을 지우고 가장자리에 밴 자홍빛을 뺀다
    import numpy as np
    a = np.asarray(im.convert('RGB')).astype(float)
    bg = np.median(np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3)]), axis=0)
    spill = np.clip(np.minimum(a[..., 0], a[..., 2]) - a[..., 1], 0, None)
    full = max(min(bg[0], bg[2]) - bg[1], 1)
    alpha = np.clip(1 - (spill / full - .06) / .80, 0, 1)
    al = alpha[..., None]
    fg = np.where(al > .02, (a - (1 - al) * bg) / np.maximum(al, .02), 0)
    over = np.clip(np.minimum(fg[..., 0], fg[..., 2]) - fg[..., 1], 0, None)
    fg[..., 0] -= over; fg[..., 2] -= over
    return Image.fromarray(np.dstack([np.clip(fg, 0, 255), alpha * 255]).astype('uint8'), 'RGBA')
def gen(jid):
    j, src = J[jid], os.path.join(SRC, jid + '.png'); note = '있던 그림'
    if not os.path.exists(src):
        if spent() > CAP: return f'{jid}: 한도에 닿아 멈춤'
        body = dict(model=j['model'], prompt=j['prompt'], size=j['size'], quality=j['quality'], n=1)
        try:
            if j.get('base'):
                p = os.path.join(SRC, j['base'] + '.png')
                r = call('https://api.openai.com/v1/images/edits', body, {'image[]': ('moa.png', open(p, 'rb').read())})
            else: r = call('https://api.openai.com/v1/images/generations', body)
        except urllib.error.HTTPError as e: return f'{jid}: HTTP {e.code} {e.read()[:300]!r}'
        except Exception as e: return f'{jid}: {type(e).__name__} {e}'
        open(src, 'wb').write(base64.b64decode(r['data'][0]['b64_json']))
        note = f"누적 약 {log(jid, j['model'], r.get('usage') or {})}원"
    im = Image.open(src).convert('RGBA')
    if j.get('transparent'): im = cut(im)
    if j.get('crop'): im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 90 else 0).getbbox())
    im = im.resize((j['w'], round(im.height * j['w'] / im.width)), Image.LANCZOS)
    if not j.get('transparent'): im = im.convert('RGB')
    im.save(os.path.join(OUT, jid + '.webp'), 'WEBP', quality=82, method=6)
    return f'{jid}: 완료 {im.size} {note}'
if __name__ == '__main__':
    ids = sys.argv[1:] or list(J)
    with cf.ThreadPoolExecutor(5) as ex:
        for part in ([i for i in ids if not J[i].get('base')], [i for i in ids if J[i].get('base')]):
            for r in ex.map(gen, part): print(r, flush=True)

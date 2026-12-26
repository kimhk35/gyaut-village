// 판정 규칙. 화면을 모른다.
const Rules = {
  start(c) { return { used: [], tries: [], done: false }; },
  left(c, s) { return Math.max(0, c.limit - s.used.length); },
  // 살펴보기: 같은 것을 다시 눌러도 횟수가 줄지 않는다
  look(c, s, i) {
    if (s.used.includes(i) || this.left(c, s) === 0) return s;
    return { ...s, used: [...s.used, i] };
  },
  // 결정: 첫 결정은 돌아보기에 쓰고, 알맞으면 끝난다
  decide(c, s, pick) {
    if (s.done) return s;
    return { ...s, tries: [...s.tries, pick], done: pick === c.answer };
  },
  // 고칠 문장과 고친 글이 맞는가
  repair(c, line, choice) {
    const l = c.lines[line];
    if (l.ok) return 'fine';
    return l.best === choice ? 'good' : 'again';
  },
  // 가르치기: 고른 자료 가운데 가장 닮은 것을 찾아 답한다. 닮은 정도가 같은데 답이 갈리면 null(헷갈림)
  WEIGHT: { road: 2 },
  guess(c, picks, x) {
    const near = (a, b) => Object.keys(a).reduce((n, k) => n + (a[k] + '' === b[k] + '' ? this.WEIGHT[k] || 1 : 0), 0);
    const scored = picks.map(i => [near(c.pool[i].x, x), c.pool[i].y]), top = Math.max(...scored.map(s => s[0]));
    if (!(top > 0)) return null;
    const ys = scored.filter(s => s[0] === top).map(s => s[1]);
    if (c.unit) return Math.round(ys.reduce((a, b) => a + b, 0) / ys.length);
    return ys.every(y => y === ys[0]) ? ys[0] : null;
  },
  teach(c, picks) { return c.tests.map(t => { const g = this.guess(c, picks, t.x); return { g, ok: g !== null && (c.unit ? Math.abs(g - t.y) <= c.gap : g === t.y) }; }); },
  // 가상의 학교 420명: 세 학년, 다섯 반, 한 반 28명
  school: Array.from({ length: 420 }, (_, i) => ({ grade: 1 + (i / 140 | 0), cls: 1 + ((i / 28 | 0) % 5), club: i % 28 === 3, moved: i % 20 === 7, dog: i % 20 < 4 || i % 140 === 7 })),
  crowd(c, hidden) {
    const f = Object.assign({}, ...c.parts.map((p, i) => p.f && !hidden.includes(i) ? p.f : {}));
    return this.school.filter(s => Object.keys(f).every(k => s[k] === f[k])).length;
  },
  mask(c, hidden) { return { open: c.parts.filter((p, i) => p.k === 'hide' && !hidden.includes(i)), lost: c.parts.filter((p, i) => (p.k === 'need' || p.need) && hidden.includes(i)) }; },
  plan(c, days) { return c.groups.map((g, i) => Math.min(95, g.base + g.step * days[i])); },
  // 약속: 막아 주는 약속이 있고, 방해하는 약속이 없어야 한다
  policy(c, picks) { return c.tests.map((_, t) => { const bad = picks.find(i => (c.cards[i].blocks || []).includes(t)), by = picks.find(i => c.cards[i].covers.includes(t)); return { ok: bad === undefined && by !== undefined, bad, by }; }); },
  // 첫 결정으로 두 가지를 따로 본다: 맞는 것을 믿었나 / 틀린 것을 걸렀나
  review(results) {
    const r = { right: 0, trusted: 0, wrong: 0, caught: 0 };
    results.forEach(({ sound, first }) => {
      if (sound) { r.right++; if (first === 'use') r.trusted++; }
      else { r.wrong++; if (first !== 'use') r.caught++; }
    });
    return r;
  },
  words(r) {
    const a = r.trusted === r.right, b = r.caught === r.wrong;
    if (a && b) return '맞는 말은 믿어 주고, 틀린 말은 걸러 냈어요. 알맞게 믿는 눈이 자라고 있어요.';
    if (b) return '틀린 말을 잘 걸러 냈어요. 다음에는 확인해 보고 맞는 말은 마음 놓고 써 보세요.';
    if (a) return '맞는 말을 잘 살려 썼어요. 다음에는 틀리면 곤란한 말부터 먼저 살펴보세요.';
    return '여러 번 다시 살펴보며 끝까지 왔어요. 다음에는 정하기 전에 단서를 하나만 더 볼까요?';
  },
};
if (typeof module !== 'undefined') module.exports = { Rules };

// 실험실 계산. 화면을 모른다. 흉내가 아니라 모두 실제로 셈한다.
const Core = {
  rng(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; },
  // 속성이 가장 많이 겹치는 본보기를 따른다. 갈리면 많은 쪽, 그래도 같으면 null(헷갈림)
  near(picks, x) {
    if (!picks.length) return null;
    const s = picks.map(p => [Object.keys(x).filter(k => p[2][k] === x[k]).length, p[3]]), top = Math.max(...s.map(v => v[0])); if (!top) return null;
    const ys = s.filter(v => v[0] === top).map(v => v[1]), n1 = ys.filter(y => y === 1).length, n0 = ys.length - n1; return n1 === n0 ? null : n1 > n0 ? 1 : 0;
  },
  rule(r, x) { return x[r[1]] === r[2] ? 1 : 0; },
  // 낱말로 스팸 가능성 견주기(단순 베이즈). 돌려주는 값은 스팸일 가능성 0~1
  bayes(train, text) {
    const W = new Set(), c = [{}, {}], n = [0, 0], d = [0, 0]; train.forEach(([t, y]) => { d[y]++; t.split(' ').forEach(w => { W.add(w); c[y][w] = (c[y][w] || 0) + 1; n[y]++; }); });
    if (!d[0] && !d[1]) return null; if (!d[0]) return 1; if (!d[1]) return 0; const V = W.size;
    const L = [0, 1].map(y => Math.log(d[y] / train.length) + text.split(' ').filter(w => W.has(w)).reduce((a, w) => a + Math.log(((c[y][w] || 0) + 1) / (n[y] + V)), 0)); return 1 / (1 + Math.exp(L[0] - L[1]));
  },
  rank(posts, w) { return posts.map((p, i) => [i, p[1] * w[0] + p[2] * w[1] + p[3] * w[2]]).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 4).map(v => v[0]); },
  mean(a) { return a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0; },
  // 평면 위에서 가장 가까운 자료 k개의 이름표
  knn(pts, x, y, k = 1) {
    if (!pts.length) return null; if (k === 1) { let b = null, m = 9; pts.forEach(p => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < m) { m = d; b = p[2]; } }); return b; }
    const s = pts.map(p => [(p[0] - x) ** 2 + (p[1] - y) ** 2, p[2]]).sort((a, b) => a[0] - b[0]).slice(0, k); return s.reduce((a, v) => a + v[1], 0) * 2 >= s.length ? 1 : 0;
  },
  // 목소리: [가운데 높이, '네' 길이, '아니요' 길이]
  VO: [['어른', .42, .34, .64, .8], ['어린이', .82, .1, .37, .1], ['노인', .13, .62, .9, .1]],
  voice(g, seed, n = 6) { const r = this.rng(seed * 97 + g * 13 + 5), v = this.VO[g]; return Array.from({ length: n }, (_, i) => [v[1] + (r() - .5) * .12, v[2 + i % 2] + (r() - .5) * .12, i % 2]); },
  voices(packs) { const tr = packs.flatMap(([g, s]) => this.voice(g, s)), acc = this.VO.map((_, g) => this.mean(this.voice(g, 40, 20).map(p => this.knn(tr, p[0], p[1]) === p[2] ? 100 : 0))); return { acc: tr.length ? acc : [0, 0, 0], avg: tr.length ? acc.reduce((a, v, g) => a + v * this.VO[g][4], 0) : 0 }; },
  cost(n, share, check) { return Math.round(n * (1 + share / 100 + (check ? 1 : 0))); },
  budget(n, share, check, seed = 1, runs = 30) {
    const r = this.rng(seed * 7919 + 3), gs = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
    const one = g => { const y = r() < .5 ? 1 : 0; return g ? [.74 + gs() * .09, (y ? .86 : .52) + gs() * .09, y] : [.26 + gs() * .09, (y ? .5 : .16) + gs() * .09, y]; }; const A = [0, 0];
    for (let q = 0; q < runs; q++) { const nb = Math.round(n * share / 100), tr = Array.from({ length: n }, (_, i) => { const p = one(i < nb ? 1 : 0); if (!check && r() < .25) p[2] = 1 - p[2]; return p; }); [0, 1].forEach(g => { for (let i = 0; i < 40; i++) { const p = one(g); if (this.knn(tr, p[0], p[1], 5) === p[2]) A[g]++; } }); }
    return A.map(a => a / runs / 40 * 100);
  },
  TEXT: ['고래가 바다에서 헤엄쳐요', '고래가 바다에서 살아요', '물고기가 바다에서 헤엄쳐요', '물고기가 바다에서 알을 낳아요', '고래가 새끼를 낳아요', '닭이 알을 낳아요', '오징어가 바다에서 알을 낳아요'], FALSE: '고래가 바다에서 알을 낳아요',
  next(texts, w, temp = 1) {
    const m = new Map(); texts.forEach(t => { const a = t.split(' '); a.forEach((x, j) => { if (x === w && a[j + 1]) m.set(a[j + 1], (m.get(a[j + 1]) || 0) + 1); }); }); let e = [...m]; if (!e.length) return [];
    if (temp === 0) { const M = Math.max(...e.map(x => x[1])); e = [[e.find(x => x[1] === M)[0], 1]]; } else e = e.map(([k, v]) => [k, Math.pow(v, 1 / temp)]);
    const s = e.reduce((a, x) => a + x[1], 0); return e.map(([k, v]) => [k, v / s]).sort((a, b) => b[1] - a[1]);
  },
  make(texts, temp = 1, r = Math.random, first = '고래가') { let w = first; const o = [w]; for (let i = 0; i < 6; i++) { const n = this.next(texts, w, temp); if (!n.length) break; let q = r(); w = (n.find(x => (q -= x[1]) < 0) || n[0])[0]; o.push(w); } return o.join(' '); },
  // 벌점: (확신 - 맞았는지)의 제곱 평균, 0~100
  brier(A) { return this.mean(A.map(([c, ok]) => (c / 100 - (ok ? 1 : 0)) ** 2)) * 100; },
  // 학생 400명(찬성 200명). 앞의 80명이 운동부이고 그 가운데 72명이 찬성
  survey(club, n, r = Math.random) { const P = Array.from({ length: 400 }, (_, i) => i < 80 ? i < 72 : i < 208), A = club ? P.slice(0, 80) : P; for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (A.length - i)); [A[i], A[j]] = [A[j], A[i]]; } return A.slice(0, n).filter(Boolean).length / n * 100; },
  // 공부 시간 t(1~3)가 앱 사용 a 와 점수 y 에 함께 영향을 준다. random 이면 a 를 우연으로 정한다
  study(effect, random, seed) { const r = this.rng(seed * 104729 + 11), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()); return Array.from({ length: 240 }, (_, i) => { const t = 1 + i % 3, a = r() < (random ? .5 : [.2, .5, .8][t - 1]) ? 1 : 0; return { t, a, y: 48 + 10 * t + effect * a + g() * 3, j: r() }; }); },
  gap(P) { return this.mean(P.filter(p => p.a).map(p => p.y)) - this.mean(P.filter(p => !p.a).map(p => p.y)); },
  // 세 낱말이 이어 똑같은 자리의 비율
  overlap(src, t) { const W = s => s.replace(/[^가-힣A-Za-z0-9 ]/g, '').split(/ +/).filter(Boolean), G = a => a.slice(2).map((_, i) => a.slice(i, i + 3).join(' ')), S = new Set(G(W(src))), T = G(W(t)); return T.length ? T.filter(g => S.has(g)).length / T.length * 100 : 0; },
  // 이야기 속 학교 300명. 0번이 솔이
  school() { const r = this.rng(2026), k = n => Math.floor(r() * n), P = Array.from({ length: 300 }, () => ({ g: 1 + k(6), t: k(6), h: k(15), p: k(5), m: 1 + k(12) })); P[0] = { g: 4, t: 0, h: 0, p: 0, m: 5 }; return P; },
  PIECE: [['4학년', '고학년', p => p.g === 4, p => p.g >= 4], ['별빛동에 산다', '학교 가까이 산다', p => p.t === 0, p => p.t < 3], ['바이올린을 켠다', '악기를 한다', p => p.h === 0, p => p.h < 4], ['거북이를 키운다', '동물을 키운다', p => p.p === 0, p => p.p < 3], ['5월에 태어났다', '봄이나 여름에 태어났다', p => p.m === 5, p => p.m >= 3 && p.m <= 8]],
  // 평균 두 개로 한 사람을 추측하기. avg, person 은 200번 되풀이한 평균 오차
  noisy(n, s, seed) { const r = this.rng(seed * 7919 + n), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()), V = Array.from({ length: n }, () => Math.floor(r() * 13)), x = V[0], sum = V.reduce((a, b) => a + b, 0), one = () => { const e = g() * s, m1 = sum / n + e, m2 = (sum - x) / (n - 1) + g() * s; return { m1, m2, est: n * m1 - (n - 1) * m2, e }; }, A = Array.from({ length: 200 }, one); return { ...one(), x, avg: this.mean(A.map(a => Math.abs(a.e))), person: this.mean(A.map(a => Math.abs(a.est - x))) }; },
  // 단계마다 5, 8, 4%가 틀린다. 점검은 바로 앞 단계의 실수를 power 만큼, 한 단계 멀어질수록 0.6배로 잡는다
  gate(g) { const E = [.05, .08, .04], checks = g.reduce((a, v) => a + [0, 200, 1000][v], 0), power = checks ? checks <= 600 ? .95 : .95 - .45 * (checks - 600) / 2400 : 0, left = min => { let ok = 1; E.forEach((e, i) => { let q = e; for (let k = i; k < 3; k++) if (g[k] >= min) q *= 1 - power * .6 ** (k - i); ok *= 1 - q; }); return 1 - ok; }, imp = 200 * left(1); return { checks, power, imp, all: imp + 800 * left(2) }; },
  draw(p, r) { let q = r() * p.reduce((a, b) => a + b, 0); const i = p.findIndex(v => (q -= v) < 0); return i < 0 ? p.length - 1 : i; },
  screen(w, mix, r = Math.random) { const p = w.map(v => v ** 1.8), a = w.map((_, i) => i).sort(() => r() - .5).slice(0, mix ? 4 : 0); while (a.length < 6) a.push(this.draw(p, r)); return a; },
  // 취향이 고른 학생의 30일. 하루 여섯 번 누른다. 돌려주는 값은 마지막 10일의 화면 비율
  bubble(mix, seed) { const r = this.rng(seed * 31 + 7), w = Array(6).fill(1), last = Array(6).fill(0); for (let d = 0; d < 30; d++) for (let c = 0; c < 6; c++) { const p = w.map(v => v ** 1.6), S = Array.from({ length: 6 }, () => r() < mix ? Math.floor(r() * 6) : this.draw(p, r)); if (d >= 20) S.forEach(t => { last[t]++; }); w[S[Math.floor(r() * 6)]]++; } return last.map(v => v / 360); },
  // 지원자: [실제 실력, AI 점수]. 자격은 실력 65 이상. 나 학교는 점수가 6점 낮고 더 흔들린다
  apps() { const r = this.rng(77), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()); return [[64, 0, 4], [59, -6, 7]].map(([m, b, s]) => Array.from({ length: 200 }, () => { const q = m + g() * 11; return [q, q + b + g() * s]; })); },
  judge(P, c) { const pick = P.filter(p => p[1] >= c), ok = P.filter(p => p[0] >= 65); return { pick: pick.length, rate: pick.length / P.length * 100, ok: ok.length, miss: ok.filter(p => p[1] < c).length / ok.length * 100, wrong: pick.filter(p => p[0] < 65).length }; },
};
// 중·고 화면의 공통 안내말은 합니다체로 바꾼다 (route 가 LEVEL 을 정한다)
let LEVEL = '';
const formal = t => t.replace(/([가-힣])어요/g, (m, a) => (a.charCodeAt(0) - 44032) % 28 === 20 || a === '없' ? a + '습니다' : m).replace(/([않좋남])아요/g, '$1습니다').replace(/([가-힣])나요\?/g, (m, a) => (a.charCodeAt(0) - 44032) % 28 === 20 ? a + '습니까?' : m).replace(/졌나요/g, '졌습니까').replace(/인가요/g, '입니까').replace(/거예요/g, '것입니다').replace(/아니에요/g, '아닙니다').replace(/(이에|예)요/g, '입니다').replace(/넘어가요/g, '넘어갑니다').replace(/붙어요/g, '붙습니다').replace(/만나요/g, '만납니다').replace(/끝나요/g, '끝납니다').replace(/갈려요/g, '갈립니다').replace(/([가-힣]*)골라요/g, '$1고릅니다').replace(/달라요/g, '다릅니다').replace(/따라요/g, '따릅니다').replace(/이래요/g, '이렇습니다').replace(/눌러요/g, '누르십시오').replace(/봐요/g, '보십시오').replace(/보여요/g, '보입니다').replace(/세요/g, '십시오').replace(/져요/g, '집니다').replace(/해요/g, '합니다');
const tone = t => LEVEL === 'b' || LEVEL === 'f' ? formal(t) : t;
if (typeof module !== 'undefined') module.exports = { Core };

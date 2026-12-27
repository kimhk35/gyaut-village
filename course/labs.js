// 실험실 화면. 저마다 (L 자료, api) 를 받아 화면 조각을 돌려준다. api.goal(i) 과제 해냄, api.ran() 한 번이라도 해 봄, api.say(말, 표정)
const h = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag); Object.entries(props || {}).forEach(([k, v]) => { if (v === undefined || v === false || v === null) return; if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k === 'class') n.className = v; else n.setAttribute(k, v === true ? '' : v); });
  kids.flat(9).forEach(c => c !== null && c !== undefined && c !== false && n.append(c.nodeType ? c : rich(String(c)))); return n;
};
// 분수는 위아래로 쓴다
const rich = t => { const f = document.createDocumentFragment(); t.split(/(\d+\/\d+)/).forEach((s, i) => { if (i % 2) { const [a, b] = s.split('/'), n = document.createElement('span'); n.className = 'frac'; n.setAttribute('role', 'img'); n.setAttribute('aria-label', `${b}분의 ${a}`); [a, b].forEach(x => { const q = document.createElement('span'); q.textContent = x; n.append(q); }); f.append(n); } else f.append(s); }); return f; };
const pic = (k, alt = '') => k && IMG[k] ? h('img', { src: IMG[k], alt }) : null;
const bar = (name, v, text, cls = '') => h('div', { class: 'bar ' + cls }, h('span', {}, name), h('i', {}, h('b', { style: `width:${Math.max(0, Math.min(100, v))}%` })), h('span', {}, text));
const picker = (label, vals, get, set, show = v => v) => h('div', { class: 'pick' }, h('b', {}, label), h('div', { class: 'row' }, vals.map(v => h('button', { 'aria-pressed': String(get() === v), onclick: () => set(v) }, show(v)))));
const table = (head, rows) => h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, head.map(x => h('th', {}, x)))), h('tbody', {}, rows.map(r => h('tr', { class: r.cls || '' }, r.map(x => h('td', {}, x)))))));

const young = () => LEVEL === 'seed' || LEVEL === 's1';
const sayBtn = (get, label = '읽어 주기') => h('button', { class: 'small read', onclick: () => Fit.speak(get()) }, label);
const LABS = {
  sort(L, api) {
    let n = 0; const got = L.bins.map(() => []), root = h('div'), fb = h('div', { role: 'status' });
    const draw = () => { const it = L.items[n]; root.replaceChildren(...[h('div', { class: 'tips' }, h('b', {}, '이렇게 나누어요'), h('dl', {}, L.bins.map((b, i) => h('div', {}, h('dt', {}, b), h('dd', {}, L.tips[i])))), sayBtn(() => L.bins.map((b, i) => `${b}. ${L.tips[i]}`).join(' '), '나누는 방법 읽어 주기')), !it && L.end && h('p', { class: 'made' }, L.end), it && h('p', { class: 'quiet' }, `${L.items.length}장 가운데 ${n + 1}번째`), it && h('div', { class: 'card big' }, pic(it[0]), h('span', {}, it[1])), it && sayBtn(() => `${it[1]}. ${L.bins.join('. 아니면, ')}.`, '카드 읽어 주기'), it && h('div', { class: 'row mid' }, L.bins.map((b, i) => h('button', { class: 'main', onclick: () => { if (i !== it[2]) { fb.replaceChildren(h('p', { class: 'fb' }, '다시 살펴볼까요? ' + it[3])); return; } got[i].push(it); n++; fb.replaceChildren(h('p', { class: 'fb ok' }, `${it[1]}: ${it[3]}`)); api.ran(); draw(); if (n === L.items.length) api.goal(0); } }, b))), fb, h('div', { class: L.bins.length > 2 ? 'three' : 'two' }, L.bins.map((b, i) => h('div', { class: 'bin' }, h('b', {}, b), h('ul', {}, got[i].map(x => h('li', {}, pic(x[0]), x[1])))))) ].filter(Boolean)); };
    draw(); return root;
  },
  next(L, api) {
    let n = 0; const root = h('div'), fb = h('div', { role: 'status' });
    const draw = () => { const it = L.items[n]; root.replaceChildren(it ? h('div', { class: 'card big' }, pic(it[0]), h('span', {}, it[1])) : h('p', { class: 'fb ok' }, tone('모두 이어 주었어요!')), it ? h('div', { class: 'row mid' }, it[2].map((a, i) => h('button', { class: 'large', onclick: () => { if (i !== it[3]) return fb.replaceChildren(h('p', { class: 'fb' }, it[4])); fb.replaceChildren(h('p', { class: 'fb ok' }, it[1].replace('…', '') + ' ' + a + '. ' + (i === it[3] && it[0] === 'whale' ? it[4] : tone('잘 이어졌어요!')))); n++; api.ran(); draw(); if (n === L.items.length) api.goal(0); } }, a))) : '', fb); api.read && it && api.read(it[1]); };
    draw(); return root;
  },
  teach(L, api) {
    let on = []; const root = h('div'), out = h('div', { role: 'status' });
    const run = () => { const p = on.map(i => L.pool[i]), R = L.tests.map(t => Core.near(p, t[2])), ok = R.every((r, i) => r === L.tests[i][3]); api.ran(); if (L.goals.length > 1 && p.every(x => x[3] === 0)) api.goal(0); if (ok) api.goal(L.goals.length - 1);
      out.replaceChildren(h('h4', {}, '모아의 시험'), h('div', { class: 'tiles' }, L.tests.map((t, i) => h('div', { class: 'card ' + (R[i] === t[3] ? 'good' : 'bad') }, pic(t[0]), h('span', {}, h('b', {}, t[1]), h('br'), '모아: ' + (R[i] === null ? tone('헷갈려요') : L.labels[R[i]]), h('br'), R[i] === t[3] ? tone('맞혔어요') : tone('틀렸어요'))))), h('p', { class: 'fb ' + (ok ? 'ok' : '') }, ok ? tone('모두 맞혔어요! 여러 모습을 보여 준 덕분이에요.') : tone('틀린 것을 보세요. 무엇을 보여 주면 알 수 있을까요? 본보기를 바꿔 다시 가르쳐 주세요.'))); };
    const draw = () => root.replaceChildren(h('h4', {}, `본보기 ${L.pick}개 고르기 (지금 ${on.length}개)`), h('div', { class: 'tiles' }, L.pool.map((p, i) => h('button', { class: 'card', 'aria-pressed': String(on.includes(i)), disabled: !on.includes(i) && on.length === L.pick, onclick: () => { on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; draw(); } }, pic(p[0]), h('span', {}, p[1], h('small', {}, `이름표: ${L.labels[p[3]]}`))))), h('button', { class: 'main', disabled: on.length !== L.pick, onclick: run }, '이렇게 가르치기'), out);
    draw(); return root;
  },
  boxes(L, api) {
    let r = null, on = []; const root = h('div', { class: 'grid' }), a = h('div'), b = h('div'), tried = new Set(), res = (f, id) => h('ul', { class: 'res' }, L.tests.map(t => { const g = f(t); return h('li', { class: g === t[3] ? 'good' : 'bad' }, h('span', {}, t[1]), h('b', {}, (g === null ? '헷갈림' : g ? '사과' : '사과 아님') + (g === t[3] ? ' ○' : ' ×'))); }));
    const A = () => a.replaceChildren(h('h4', {}, '규칙 상자'), h('p', { class: 'quiet' }, tone('규칙 하나를 골라 주세요.')), h('div', { class: 'col' }, L.rules.map(q => h('button', { 'aria-pressed': String(r === q), onclick: () => { r = q; tried.add(q); api.ran(); if (tried.size > 1) api.goal(0); A(); } }, q[0]))), r ? res(t => Core.rule(r, t[2])) : '');
    const B = () => b.replaceChildren(h('h4', {}, '배움 상자'), h('p', { class: 'quiet' }, `본보기 ${L.pick}개를 보여 주세요. (지금 ${on.length}개) 색과 꼭지가 가장 닮은 본보기를 따라요.`), h('div', { class: 'col' }, L.pool.map((p, i) => h('button', { class: 'line', 'aria-pressed': String(on.includes(i)), disabled: !on.includes(i) && on.length === L.pick, onclick: () => { on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; B(); if (on.length === L.pick) { api.ran(); if (L.tests.every(t => Core.near(on.map(j => L.pool[j]), t[2]) === t[3])) api.goal(1); } } }, pic(p[0]), h('span', {}, p[1], h('small', {}, p[3] ? '이름표: 사과' : '이름표: 사과 아님'))))), on.length === L.pick ? res(t => Core.near(on.map(j => L.pool[j]), t[2])) : '');
    A(); B(); root.append(a, b); return root;
  },
  spam(L, api) {
    let w = [], on = L.pool.map((_, i) => i), show = false, before = null; const root = h('div', { class: 'grid' }), a = h('div'), b = h('div'); let ran1 = false;
    const res = f => { const R = L.tests.map(f), n = R.filter((x, i) => x[0] === L.tests[i][1]).length; return [h('p', {}, h('strong', {}, `여섯 통 가운데 ${n}통을 맞혔습니다.`)), h('ul', { class: 'res' }, L.tests.map((t, i) => h('li', { class: R[i][0] === t[1] ? 'good' : 'bad' }, h('span', {}, t[0], h('small', {}, t[1] ? '실제: 스팸' : '실제: 필요한 문자')), h('b', {}, (R[i][0] === null ? '모름' : R[i][0] ? '막음' : '통과') + (R[i][1] || '') + (R[i][0] === t[1] ? ' ○' : ' ×')))))]; };
    const A = () => a.replaceChildren(h('h4', {}, '낱말로 막는 거르개'), h('p', { class: 'quiet' }, '막을 낱말을 고릅니다. 하나라도 들어 있으면 막습니다.'), h('div', { class: 'row' }, L.words.map(x => h('button', { 'aria-pressed': String(w.includes(x)), onclick: () => { w = w.includes(x) ? w.filter(y => y !== x) : [...w, x]; if (w.length) { ran1 = true; api.ran(); api.goal(0); } A(); } }, x))), w.length ? h('div', {}, res(t => [t[0].split(' ').some(x => w.includes(x)) ? 1 : 0])) : '');
    const calc = () => { const tr = on.map(i => L.pool[i]); return L.tests.map(t => { const p = Core.bayes(tr, t[0]); return [p === null ? null : p > .5 ? 1 : 0, p === null ? '' : ` ${Math.round(p * 100)}%`]; }); };
    const B = () => { const R = calc(), n = R.filter((x, i) => x[0] === L.tests[i][1]).length; if (show) { if (n >= 5) api.goal(1); if (before && R.some((x, i) => x[0] !== before[i][0])) api.goal(2); before = before || R; }
      b.replaceChildren(h('h4', {}, '본보기에서 배우는 거르개'), h('p', { class: 'quiet' }, '보여 줄 본보기를 고릅니다. 숫자는 스팸일 가능성입니다.'), h('div', { class: 'col' }, L.pool.map((p, i) => h('button', { class: 'line', 'aria-pressed': String(on.includes(i)), onclick: () => { on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; B(); } }, h('span', {}, p[0], h('small', {}, p[1] ? '이름표: 스팸' : '이름표: 필요한 문자'))))), show ? h('div', {}, res((t, i) => R[i])) : h('button', { class: 'main', onclick: () => { show = true; api.ran(); B(); } }, '배우게 하고 시험하기')); };
    A(); B(); root.append(a, b); return root;
  },
  rank(L, api) {
    const w = [1, 1, 1], N = ['누른 횟수', '머문 시간', '도움이 된 정도'], root = h('div', { class: 'grid' }), a = h('div'), b = h('div', { role: 'status' });
    const out = () => { const top = Core.rank(L.posts, w), m = k => Core.mean(top.map(i => L.posts[i][k])), S = m(2), G = m(3); if (!w.some(Boolean)) { b.replaceChildren(h('p', { class: 'fb' }, '막대를 하나는 올려야 고를 수 있습니다.')); return; }
      if (w[1] && !w[0] && !w[2]) api.goal(0); if (G >= 8) api.goal(1); if (S > 6 && G > 6) api.goal(2);
      b.replaceChildren(h('h4', {}, '첫 화면 네 칸'), h('ol', { class: 'feed' }, top.map(i => h('li', {}, h('span', {}, L.posts[i][0]), h('small', {}, L.posts[i][4])))), bar('머문 시간', m(2) * 10, m(2).toFixed(1) + '점'), bar('도움', m(3) * 10, m(3).toFixed(1) + '점', 'leaf'), h('p', { class: 'quiet' }, `주제 ${new Set(top.map(i => L.posts[i][4])).size}가지`)); };
    a.append(h('h4', {}, '무엇을 중요하게 볼까요?'), ...N.map((n, i) => { const v = h('b', {}, String(w[i])); return h('label', { class: 'slide' }, n + ' ', v, h('input', { type: 'range', min: 0, max: 5, step: 1, value: w[i], oninput: e => { w[i] = +e.target.value; v.textContent = w[i]; api.ran(); out(); } })); }), h('details', {}, h('summary', {}, '여덟 글의 점수 보기'), table(['글', '누름', '머묾', '도움'], L.posts.map(p => p.slice(0, 4).map(String)))), h('p', { class: 'quiet' }, '점수는 이 실험을 위해 만든 것입니다.'));
    out(); root.append(a, b); return root;
  },
  garden(L, api) {
    let on = L.pool.map((p, i) => p[3] ? i : -1).filter(i => i >= 0), looked = false; const root = h('div'), W = 640, H = 440, P = 50, X = v => P + v * (W - P - 14), Y = v => H - P - v * (H - P - 14), NS = 'http://www.w3.org/2000/svg', s = (t, a, ...k) => { const n = document.createElementNS(NS, t); Object.entries(a).forEach(([q, v]) => q.startsWith('on') ? n.addEventListener(q.slice(2), v) : n.setAttribute(q, v)); k.forEach(c => n.append(c)); return n; }, C = ['#e6b856', '#5b8fb0'], BG = ['#f7e8c0', '#cfe0ea'];
    const flip = i => { on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; api.ran(); draw(i); };
    const draw = f => { const pts = on.map(i => L.pool[i]), R = L.tests.map(t => Core.knn(pts, t[0], t[1])), n = R.filter((r, i) => r === L.tests[i][2]).length, svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'field', role: 'group', 'aria-label': '자료 정원' }); const G = 32;
      for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const k = Core.knn(pts, (i + .5) / G, (j + .5) / G); svg.append(s('rect', { x: X(i / G), y: Y((j + 1) / G), width: (W - P - 14) / G + .6, height: (H - P - 14) / G + .6, fill: k === null ? '#eef0ec' : BG[k] })); }
      svg.append(s('text', { x: W / 2, y: H - 12, 'text-anchor': 'middle' }, L.ax[0] + ' →'), s('text', { x: 18, y: H / 2, 'text-anchor': 'middle', transform: `rotate(-90 18 ${H / 2})` }, L.ax[1] + ' →'));
      L.pool.forEach((p, i) => { const o = on.includes(i), g = s('g', { class: 'dot', id: 'gd' + i, tabindex: 0, role: 'button', 'aria-pressed': String(o), 'aria-label': `${p[4]} 자료`, onclick: () => flip(i), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(i); } } }, s('circle', { cx: X(p[0]), cy: Y(p[1]), r: 24, fill: 'transparent' }), p[2] ? s('rect', { x: X(p[0]) - 12, y: Y(p[1]) - 12, width: 24, height: 24, rx: 4, fill: o ? C[1] : '#fff', stroke: '#23465c', 'stroke-width': 2, 'stroke-dasharray': o ? 'none' : '4 4' }) : s('circle', { cx: X(p[0]), cy: Y(p[1]), r: 13, fill: o ? C[0] : '#fff', stroke: '#6b4a12', 'stroke-width': 2, 'stroke-dasharray': o ? 'none' : '4 4' })); svg.append(g); });
      L.tests.forEach((t, i) => svg.append(s('text', { x: X(t[0]), y: Y(t[1]) + 7, 'text-anchor': 'middle', class: 'star', fill: R[i] === t[2] ? '#2f6b4a' : '#b5402a' }, R[i] === t[2] ? '★' : '✕')));
      if (n === 6) { api.goal(1); if (on.length <= 5) api.goal(2); }
      root.replaceChildren(h('p', { class: 'key' }, h('span', {}, '● 토끼 자료'), h('span', {}, '■ 고양이 자료'), h('span', {}, '점선: 뽑아 둔 자료'), h('span', {}, '★ 맞힌 시험, ✕ 틀린 시험')), svg, h('p', { role: 'status' }, h('strong', {}, tone(`심은 자료 ${on.length}개, 시험 여섯 마리 가운데 ${n}마리를 맞혔어요.`))),
        h('details', { open: looked }, h('summary', { onclick: () => { looked = true; api.ran(); api.goal(0); } }, '시험 결과와 자료 이름 보기'), h('ul', { class: 'res' }, L.tests.map((t, i) => h('li', { class: R[i] === t[2] ? 'good' : 'bad' }, h('span', {}, t[3]), h('b', {}, 'AI: ' + (R[i] === null ? tone('배운 것이 없어요') : L.labels[R[i]]))))), h('div', { class: 'row' }, L.pool.map((p, i) => h('button', { 'aria-pressed': String(on.includes(i)), onclick: () => flip(i) }, p[4])))));
      if (f !== undefined && document.activeElement === document.body) root.querySelector('#gd' + f)?.focus({ preventScroll: true }); };
    draw(); return root;
  },
  voices(L, api) {
    const P = [[0, 1], [0, 2], [1, 1], [1, 2], [2, 1], [2, 2]]; let on = []; const root = h('div', { class: 'grid' }), a = h('div'), b = h('div', { role: 'status' });
    const draw = () => { const p = on.map(i => P[i]), r = Core.voices(p), all = r.acc.every(v => v >= 90); if (on.length) { if (p.every(x => x[0] === 0) && r.avg >= 90) api.goal(0); if (all) api.goal(1); if (all && on.length <= 4) api.goal(2); }
      a.replaceChildren(h('h4', {}, `가르칠 녹음 묶음 (지금 ${on.length}개)`), h('div', { class: 'col' }, P.map((q, i) => h('button', { class: 'line', 'aria-pressed': String(on.includes(i)), onclick: () => { on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; api.ran(); draw(); } }, h('span', {}, `${Core.VO[q[0]][0]} 녹음 ${q[1]}`, h('small', {}, '“네” 셋, “아니요” 셋'))))));
      b.replaceChildren(h('h4', {}, '알아들은 비율'), on.length ? h('div', {}, h('div', { class: 'avg' }, h('span', {}, '전체 평균'), h('b', {}, Math.round(r.avg) + '%')), ...Core.VO.map((v, i) => bar(v[0], r.acc[i], Math.round(r.acc[i]) + '%', r.acc[i] < 90 ? 'low' : 'leaf')), h('p', { class: 'quiet' }, '“네”와 “아니요” 둘 가운데 고르는 일이라, 50%는 찍은 것과 같습니다.')) : h('p', { class: 'quiet' }, '녹음을 고르면 바로 시험합니다.')); };
    draw(); root.append(a, b); return root;
  },
  budget(L, api) {
    let n = 100, s = 5, c = false; const log = [], root = h('div'), out = h('div', { role: 'status' });
    const run = () => { const r = Core.budget(n, s, c, log.length + 1); log.unshift({ n, s, c, r }); api.ran(); if (n >= 180 && s === 5 && !c) api.goal(0); if (log.some(x => log.some(y => x.n === y.n && x.s === y.s && x.c !== y.c))) api.goal(1); if (Math.min(...r) >= 90) api.goal(2); draw(); };
    const draw = () => { const k = Core.cost(n, s, c), set = f => v => { f(v); draw(); }; root.replaceChildren(picker('자료 개수', [40, 60, 80, 100, 120, 140, 160, 180], () => n, set(v => { n = v; }), v => v + '개'), picker('나 집단의 비율', [5, 20, 35, 50], () => s, set(v => { s = v; }), v => v + '%'), picker('이름표 확인', [false, true], () => c, set(v => { c = v; }), v => v ? '사람이 확인한다' : '확인하지 않는다'), h('p', { class: k > 200 ? 'fb' : 'fb ok' }, `드는 비용 ${k}, 예산 200` + (k > 200 ? '. 예산을 넘었습니다. 무엇을 줄이겠습니까?' : '')), h('button', { class: 'main', disabled: k > 200, onclick: run }, '서른 번 되풀이해 시험하기'), out);
      out.replaceChildren(log.length ? h('div', {}, h('h4', {}, '방금 결과'), bar('가 집단', log[0].r[0], Math.round(log[0].r[0]) + '%', 'leaf'), bar('나 집단', log[0].r[1], Math.round(log[0].r[1]) + '%', log[0].r[1] < 90 ? 'low' : 'leaf'), h('h4', {}, '실험 기록'), table(['개수', '나 비율', '확인', '비용', '가', '나'], log.map(x => [x.n + '개', x.s + '%', x.c ? '함' : '안 함', String(Core.cost(x.n, x.s, x.c)), Math.round(x.r[0]) + '%', Math.round(x.r[1]) + '%']))) : ''); };
    draw(); return root;
  },
  words(L, api) {
    const T = Core.TEXT.slice(0, L.more ? 7 : 6); let on = T.map((_, i) => i), temp = 1, res = null, one = '', runs = 0, changed = false, guess = ''; const tried = new Set(), root = h('div', { class: 'grid' }), a = h('div'), b = h('div'); const reset = () => { res = null; one = ''; };
    const txt = () => on.map(i => T[i]), isF = s => s === Core.FALSE;
    const many = () => { const c = {}; for (let i = 0; i < L.n; i++) { const s = Core.make(txt(), temp); c[s] = (c[s] || 0) + 1; } const prev = res; res = Object.entries(c).sort((x, y) => y[1] - x[1]); runs++; api.ran(); const f = c[Core.FALSE] || 0, k = L.goals.length;
      if (L.soft) { api.goal(0); if (changed) api.goal(1); if (f) api.goal(2); } else if (L.temp) { tried.add(temp); if (tried.has(0) && tried.has(2)) api.goal(0); if (temp === 0) api.goal(f === L.n ? 1 : f === 0 ? 2 : -1); } else if (L.guess) { if (guess !== '') api.goal(0); if (prev && !changed) api.goal(1); if (f > 20) api.goal(2); } else { if (f) api.goal(0); if (on.length === T.length - 1 && !f) api.goal(1); if (Object.keys(c).some(s => !txt().includes(s) && !isF(s))) api.goal(2); }
      changed = false; one = ''; B(); };
    const A = () => a.replaceChildren(h('h4', {}, '모아가 읽을 글'), ...T.map((t, i) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: on.includes(i), onchange: e => { on = e.target.checked ? [...on, i].sort() : on.filter(x => x !== i); changed = true; reset(); B(); } }), t)));
    const B = () => { const ok = Core.next(txt(), '고래가', temp).length;
      b.replaceChildren(...['고래가', '바다에서'].map(w => { const n = Core.next(txt(), w, temp); return h('div', {}, h('h4', {}, `‘${w}’ 다음에 올 말`), n.length ? n.map(([k, p]) => bar(k, p * 100, L.soft ? (p >= .5 ? '자주' : '가끔') : Math.round(p * 100) + '%')) : h('p', { class: 'quiet' }, tone('읽은 적이 없어 이을 말이 없어요.'))); }),
        L.temp ? (() => { const v = h('b', {}, temp.toFixed(1)); return h('label', { class: 'slide' }, '무작위 정도 ', v, h('input', { type: 'range', min: 0, max: 2, step: .1, value: temp, oninput: e => { temp = Math.round(e.target.value * 10) / 10; v.textContent = temp.toFixed(1); }, onchange: () => { reset(); B(); } })); })() : '',
        L.guess ? h('label', { class: 'slide' }, '‘고래가 새끼를 낳아요’는 백 번 가운데 몇 번 나올까요? ', h('input', { type: 'number', min: 0, max: 100, value: guess, oninput: e => { guess = e.target.value; } })) : '',
        h('div', { class: 'row' }, h('button', { disabled: !ok, onclick: () => { one = Core.make(txt(), temp); api.ran(); B(); } }, '한 문장 만들기'), h('button', { class: 'main', disabled: !ok, onclick: many }, (L.n === 20 ? '스무 번' : '백 번') + ' 만들기')),
        h('div', { role: 'status' }, one ? h('p', { class: 'made' }, one, isF(one) ? h('span', { class: 'no' }, tone(' (사실이 아니에요)')) : '') : '', res ? [L.guess && guess !== '' ? h('p', { class: 'fb ok' }, `예측 ${guess}번, 결과 ${(res.find(r => r[0] === tone('고래가 새끼를 낳아요')) || [0, 0])[1]}번`) : '', h('ul', { class: 'res' }, res.map(([k, v]) => h('li', { class: isF(k) ? 'bad' : '' }, h('span', {}, k, h('small', {}, isF(k) ? tone('사실이 아니에요') : txt().includes(k) ? '읽은 문장' : '읽은 적 없는 새 문장')), h('b', {}, v + '번'))))] : '')); };
    A(); B(); root.append(a, b); return root;
  },
};

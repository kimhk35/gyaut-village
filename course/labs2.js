// 4~6차시 실험실: 나란히 읽기, 확인 차례, 확신 재기, 표본, 숨은 요인, 부탁말, 내 생각 먼저, 반론 견디기
Object.assign(LABS, {
  desk(L, api) {
    const M = L.marks, open = new Set(), done = new Set(), root = h('div', { class: 'grid' }), a = h('div'), b = h('div');
    a.append(h('h4', {}, '자료'), ...L.sources.map((s, i) => h('details', { class: 'src' }, h('summary', { onclick: () => { open.add(i); api.ran(); if (open.size === L.sources.length) api.goal(0); } }, s[0]), h('p', {}, s[1]))));
    b.append(h('h4', {}, L.head || '모아가 쓴 문장'), ...L.lines.map((t, i) => { const fb = h('div', { role: 'status' }), row = h('div', { class: 'row' }, M.map((m, j) => h('button', { class: 'small', onclick: e => { api.ran(); if (j !== t[1]) { e.currentTarget.classList.add('tried'); fb.replaceChildren(h('p', { class: 'fb' }, t[2])); return; } done.add(i); row.querySelectorAll('button').forEach(x => { x.disabled = true; }); e.currentTarget.classList.add('right'); fb.replaceChildren(h('p', { class: 'fb ok' }, t[3])); if (done.size === L.lines.length) api.goal(1); } }, m))); return h('div', { class: 'claim' }, h('p', {}, `${i + 1}. ${t[0]}`), row, fb); }));
    root.append(a, b); return root;
  },
  triage(L, api) {
    let on = [], sent = false; const root = h('div');
    const draw = () => { const left = L.items.filter((t, i) => t[1] && !on.includes(i)), pain = left.reduce((s, t) => s + t[2], 0);
      root.replaceChildren(h('h4', {}, `확인할 문장 ${L.pick}개 고르기 (지금 ${on.length}개)`), h('div', { class: 'col' }, L.items.map((t, i) => { const c = on.includes(i); return h('button', { class: 'line', 'aria-pressed': String(c), disabled: sent || !c && on.length === L.pick, onclick: () => { on = c ? on.filter(x => x !== i) : [...on, i]; draw(); } }, h('span', {}, t[0], sent ? h('small', { class: t[1] && !c ? 'no' : '' }, (c ? t[1] ? `확인해서 고쳤어요: ${t[3]}. ` : tone('확인했더니 고칠 것이 없었어요. ') : t[1] ? `틀린 채로 나갔어요. 바른 내용: ${t[3]}. 곤란함 ${t[2]}점. ` : tone('확인하지 않았고, 틀린 것도 없었어요. ')) + t[4]) : '')); })),
        sent ? h('div', { role: 'status' }, h('p', { class: 'fb ' + (pain <= L.limit ? 'ok' : '') }, `남은 실수 ${left.length}개, 곤란함은 모두 ${pain}점이에요. ` + (pain <= L.limit ? tone('크게 곤란할 실수는 모두 막았어요.') : tone('누가 가장 곤란해질까요? 다시 골라 보세요.'))), h('button', { onclick: () => { on = []; sent = false; draw(); } }, '다시 골라 보기')) : h('button', { class: 'main', disabled: on.length !== L.pick, onclick: () => { sent = true; api.ran(); api.goal(0); if (pain <= L.limit) api.goal(1); draw(); } }, '확인하고 내보내기')); };
    draw(); return root;
  },
  calib(L, api) {
    const CF = [50, 65, 80, 95], A = L.items.map(() => [null, null]), root = h('div'); let shown = false, moa = false;
    const okM = i => !L.moaMiss.includes(i);
    const draw = () => { const full = A.every(x => x[0] !== null && x[1] !== null); if (full) api.goal(0);
      const R = A.map((x, i) => [x[1], x[0] === L.items[i][1]]), hit = R.filter(x => x[1]).length, mine = shown ? Core.brier(R) : 0, m = Core.brier(L.items.map((_, i) => [95, okM(i)]));
      root.replaceChildren(...L.items.map((t, i) => h('div', { class: 'claim' }, h('p', {}, `${i + 1}. ${t[0]}`), h('div', { class: 'row' }, [[1, '맞다'], [0, '아니다']].map(([v, n]) => h('button', { class: 'small', disabled: shown, 'aria-pressed': String(A[i][0] === v), onclick: () => { A[i][0] = v; api.ran(); draw(); } }, n)), h('span', { class: 'gap' }, '확신'), CF.map(c => h('button', { class: 'small', disabled: shown, 'aria-pressed': String(A[i][1] === c), 'aria-label': `${i + 1}번 확신 ${c}%`, onclick: () => { A[i][1] = c; api.ran(); draw(); } }, c + '%'))), shown ? h('p', { class: 'fb ' + (R[i][1] ? 'ok' : '') }, `${R[i][1] ? '맞혔습니다' : '틀렸습니다'}. ${t[2]}`) : '')),
        shown ? h('div', { role: 'status' }, h('h4', {}, '내 결과'), bar('평균 확신', Core.mean(R.map(x => x[0])), Math.round(Core.mean(R.map(x => x[0]))) + '%'), bar('맞힌 비율', hit / 8 * 100, Math.round(hit / 8 * 100) + '%', 'leaf'), h('p', {}, `벌점 ${Math.round(mine)}점 (낮을수록 좋습니다)`), h('p', { class: 'quiet' }, '벌점은 문항마다 (확신과 결과의 차이)의 제곱을 평균한 값입니다. 모두 50%라고 답하면 언제나 25점입니다. 문항이 여덟 개뿐이므로 결과는 우연에 흔들릴 수 있습니다.'),
          moa ? h('div', {}, h('h4', {}, '늘 95%라고 말하는 모아'), bar('평균 확신', 95, '95%'), bar('맞힌 비율', (8 - L.moaMiss.length) / 8 * 100, Math.round((8 - L.moaMiss.length) / 8 * 100) + '%', 'low'), h('p', {}, `벌점 ${Math.round(m)}점. 모두 50%라고 답한 사람보다도 높습니다.`)) : h('button', { class: 'main', onclick: () => { moa = true; api.goal(2); draw(); } }, '모아와 견주기')) : h('button', { class: 'main', disabled: !full, onclick: () => { shown = true; api.goal(1); draw(); } }, '확신과 결과 견주기')); };
    draw(); return root;
  },
  sample(L, api) {
    let who = 0, n = 10; const log = [], root = h('div'), out = h('div', { role: 'status' }), W = ['무작위', '운동부에게만'];
    const count = (w, k) => log.filter(x => x.w === w && x.n === k).length;
    const ask = () => { const v = Core.survey(who, n); log.push({ w: who, n, v }); api.ran(); if (count(0, 10) >= 3) api.goal(0); if (who && Math.abs(v - 50) >= 20) api.goal(1); if (count(0, 160) >= 3) api.goal(2); draw(); };
    const draw = () => { root.replaceChildren(picker('누구에게', [0, 1], () => who, v => { who = v; if (v && n > 80) n = 80; draw(); }, v => W[v]), picker('몇 명에게', who ? [10, 40, 80] : [10, 40, 160], () => n, v => { n = v; draw(); }, v => v + '명'), who ? h('p', { class: 'quiet' }, '운동부는 모두 80명입니다. 80명이면 운동부 전체에게 묻는 것입니다.') : '', h('button', { class: 'main', onclick: ask }, '조사하기'), out);
      const rows = [[0, 10], [0, 40], [0, 160], [1, 10], [1, 40], [1, 80]].filter(([w, k]) => count(w, k)), last = log[log.length - 1];
      out.replaceChildren(...(last ? [h('p', { class: 'fb ok' }, `${W[last.w]} ${last.n}명: 찬성 ${Math.round(last.v)}%`), h('div', { class: 'strips' }, rows.map(([w, k]) => { const V = log.filter(x => x.w === w && x.n === k).map(x => x.v); return h('div', { class: 'strip' }, h('span', {}, `${W[w]} ${k}명`), h('i', { role: 'img', 'aria-label': `조사 결과 ${V.map(v => Math.round(v) + '%').join(', ')}` }, V.map(v => h('b', { class: w ? 'far' : '', style: `left:${v}%` })))); }), h('div', { class: 'strip axis' }, h('span', {}, '찬성 비율'), h('i', {}, h('u', { style: 'left:0' }, '0%'), h('u', { style: 'left:50%' }, '실제 50%'), h('u', { style: 'left:100%' }, '100%'))))] : [])); };
    draw(); return root;
  },
  cause(L, api) {
    let eff = 0, view = 0, seed = 3, secret = null, msg = '', solved = false, G2 = []; const V = ['전체 자료 그대로', '공부 시간이 비슷한 학생끼리', '무작위로 나눈 실험'], root = h('div');
    const real = () => eff === 'x' ? secret : eff;
    const look = () => { api.ran(); if (eff === 0 && view === 0) api.goal(0); if (view === 1) api.goal(1); };
    const draw = () => { const P = Core.study(real(), view === 2, seed), G = Core.gap(P), S = [1, 2, 3].map(t => Core.gap(P.filter(p => p.t === t))), shown = view === 1 ? S.reduce((x, d, i) => x + d * P.filter(p => p.t === i + 1).length, 0) / P.length : G, m = (a, t) => Core.mean(P.filter(p => p.a === a && (!t || p.t === t)).map(p => p.y));
      const tag = seed + ':' + view; if (eff === 'x' && view === 2 && !G2.some(x => x[0] === tag)) G2.push([tag, G]);
      const two = (name, t) => h('div', {}, h('h4', {}, name), bar('많이 씀', m(1, t), m(1, t).toFixed(1) + '점'), bar('적게 씀', m(0, t), m(0, t).toFixed(1) + '점', 'leaf'));
      const svg = `<svg viewBox="0 0 640 300" class="field" role="img" aria-label="가로는 공부 시간, 세로는 점수인 학생 240명의 점">` + P.map(p => { const x = 60 + (p.t - 1) * 195 + p.j * 150, y = 260 - (p.y - 45) * 5.2; return p.a ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#e0a93b" stroke="#6b4a12"/>` : `<rect x="${(x - 5).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="10" height="10" fill="#7fb093" stroke="#23563c"/>`; }).join('') + ['적음', '보통', '많음'].map((t, i) => `<text x="${135 + i * 195}" y="292" text-anchor="middle">공부 시간 ${t}</text>`).join('') + '</svg>', pic1 = h('div'); pic1.innerHTML = svg;
      root.replaceChildren(picker('앱의 진짜 효과', [0, 5, 10, 'x'], () => eff, v => { eff = v; if (v === 'x') secret = [0, 5, 10][Math.floor(Math.random() * 3)]; msg = ''; solved = false; G2 = []; seed++; look(); draw(); }, v => v === 'x' ? '비밀로 하기' : v + '점'), picker('보는 방법', [0, 1, 2], () => view, v => { view = v; look(); draw(); }, v => V[v]), h('p', { class: 'key' }, h('span', {}, h('b', { style: 'color:#b87d12' }, '● '), '앱을 많이 쓴 학생'), h('span', {}, h('b', { style: 'color:#3f7a58' }, '■ '), '앱을 적게 쓴 학생')), pic1,
        view === 1 ? h('div', { class: 'three' }, two('공부 시간 적음', 1), two('공부 시간 보통', 2), two('공부 시간 많음', 3)) : two(view === 2 ? '우연으로 나눈 두 묶음의 평균' : '두 묶음의 평균'), h('p', { class: 'fb ok', role: 'status' }, `많이 쓴 쪽이 ${Math.abs(shown).toFixed(1)}점 ${shown >= 0 ? '높습니다' : '낮습니다'}.` + (eff === 'x' ? '' : ` 여러분이 정한 진짜 효과는 ${eff}점입니다.`)), h('button', { class: 'small', onclick: () => { seed++; look(); draw(); } }, '다른 학생 240명으로 다시 보기'),
        eff === 'x' && view === 2 ? h('div', {}, h('h4', {}, '비밀로 정한 진짜 효과는 몇 점일까요?'), h('p', {}, `무작위 실험 ${G2.length}번의 평균 차이는 ${Core.mean(G2.map(x => x[1])).toFixed(1)}점입니다. 한 번은 우연에 흔들릴 수 있으니 몇 번 되풀이해 보십시오.`), h('div', { class: 'row' }, [0, 5, 10].map(v => h('button', { class: 'guess', disabled: solved, onclick: () => { const ok = v === secret; solved = ok; msg = ok ? `맞습니다. 진짜 효과는 ${v}점입니다. 무작위로 나누면 앱 말고는 비슷한 두 묶음을 견줄 수 있습니다.` : '다른 학생들로 몇 번 더 보고, 차이가 어느 값 둘레에 모이는지 살펴보십시오.'; if (ok) api.goal(2); draw(); } }, v + '점'))), msg ? h('p', { class: solved ? 'fb ok' : 'fb', role: 'status' }, msg) : '') : ''); };
    draw(); return root;
  },
  compose(L, api) {
    const S = L.slots, sel = S.map(() => -1), root = h('div'), log = [], last = L.goals.length - 1; let one = 0, none = 0;
    const left = () => S.reduce((x, s, i) => x * (sel[i] < 0 ? s[1].length : 1), 1), okay = r => r.every((v, i) => v === L.want[i]);
    const ask = () => { const r = S.map((s, i) => sel[i] < 0 ? Math.floor(Math.random() * s[1].length) : sel[i]), said = sel.filter(v => v >= 0).length; log.unshift({ r, g: sel.map(v => v < 0) }); log.length = Math.min(log.length, 3); api.ran(); if (said === 1) one++; if (!said) none++;
      if (last === 1 && one >= 3) api.goal(0); if (last === 2) { if (none >= 3) api.goal(0); if (left() === 9) api.goal(1); } if (said === S.length && okay(r)) api.goal(last); draw(); };
    const card = (x, i) => { const text = L.out.replace(/\{(\d)\}/g, (_, j) => S[j][1][x.r[j]][1]), g = S.map((s, j) => x.g[j] ? `${s[0]}: ${s[1][x.r[j]][0]}` : '').filter(Boolean), hit = okay(x.r); return h('div', { class: 'made' }, L.art ? pic(L.art[x.r.join('-')]) : '', h('p', {}, text), h('small', {}, (g.length ? `모아가 짐작한 것은 ${g.join(', ')}` : tone('모아가 짐작한 것이 없어요')) + '. ' + (hit ? g.length ? tone('이번에는 우연히 바라던 대로 나왔어요.') : tone('바라던 그대로예요!') : tone('바라던 것과 달라요.')))); };
    const draw = () => root.replaceChildren(...S.map((s, i) => picker(s[0], [-1, ...s[1].keys()], () => sel[i], v => { sel[i] = v; draw(); }, v => v < 0 ? '말하지 않기' : s[1][v][0])), L.count ? h('p', { class: 'fb ok' }, tone(`이 부탁말로 나올 수 있는 글은 ${left()}가지예요.`)) : '', h('button', { class: 'main', onclick: ask }, '모아에게 부탁하기'), h('div', { role: 'status' }, log.length ? h('h4', {}, '모아가 준 것 (새것이 위에 있어요)') : '', log.map(card)));
    draw(); return root;
  },
  own(L, api) {
    const mine = ['', '', ''], tag = {}, T = ['내 것과 비슷함', '새로 알게 됨', '우리에게 안 맞음'], root = h('div'), more = h('div'), ready = () => mine.every(t => t.trim().length > 1) && new Set(mine.map(t => t.trim())).size === 3;
    const see = h('button', { class: 'main', disabled: true, onclick: () => { api.goal(0); see.remove(); root.querySelectorAll('.idea').forEach(x => { x.readOnly = true; }); list(); } }, '모아의 제안 보기');
    const box = h('div'), tags = () => box.replaceChildren(...L.ideas.map((t, i) => h('div', { class: 'claim' }, h('p', {}, t), h('div', { class: 'row' }, T.map((n, j) => h('button', { class: 'small', 'aria-pressed': String(tag[i] === j), onclick: () => { tag[i] = j; if (Object.keys(tag).length === L.ideas.length) api.goal(1); tags(); } }, n))))));
    const list = () => { tags(); more.append(h('h4', {}, '모아의 제안'), box, h('h4', {}, '합치거나 고친 마지막 안'), h('textarea', { rows: 3, maxlength: 400, 'aria-label': '마지막 안', oninput: e => { if (e.target.value.trim().length >= 10) api.goal(2); } }), h('p', { class: 'quiet' }, '열 글자가 넘게 쓰면 됩니다. 남기고 싶은 글은 마지막 단계의 공책에 옮겨 적으십시오.')); };
    root.append(h('h4', {}, L.topic), ...mine.map((_, i) => h('label', { class: 'slide' }, `내 생각 ${i + 1}`, h('input', { type: 'text', class: 'idea', maxlength: 80, oninput: e => { mine[i] = e.target.value; api.ran(); see.disabled = !ready(); } }))), see, more); return root;
  },
  refine(L, api) {
    const c = L.slots.map(() => 0), root = h('div'); let shown = false;
    const draw = () => { const hits = L.attacks.map(a => a[2].includes(c[a[1]])), dull = c[L.empty[0]] === L.empty[1], n = hits.filter(Boolean).length, last = c.length - 1;
      root.replaceChildren(h('p', { class: 'made' }, `${L.slots[0][1][c[0]]} ${L.slots[1][1][c[1]]}.` + (c[last] ? ` ${L.slots[last][1][c[last]]}.` : '')), ...L.slots.map((s, i) => picker(s[0], [...s[1].keys()], () => c[i], v => { c[i] = v; shown = false; draw(); }, v => s[1][v])), h('button', { class: 'main', onclick: () => { shown = true; api.ran(); api.goal(0); if (!n && !dull) api.goal(1); draw(); } }, '반론 받아 보기'),
        shown ? h('div', { role: 'status' }, h('ul', { class: 'res' }, L.attacks.map((a, i) => h('li', { class: hits[i] ? 'bad' : 'good' }, h('span', {}, a[0]), h('b', {}, hits[i] ? '걸림 ×' : '견딤 ○')))), h('p', { class: 'fb ' + (!n && !dull ? 'ok' : '') }, dull ? '이 주장은 언제나 맞지만 알려 주는 것이 없습니다. 내용을 담아 보십시오.' : n ? `반론 ${n}개에 걸립니다. 어느 조각 때문인지 찾아 바꾸어 보십시오.` : '내용이 있으면서 다섯 반론을 모두 견딥니다.')) : ''); };
    draw(); return root;
  },
});

// 이어 하기 번호: 어디까지 했는지를 번호에 담아 다른 기기에서 이어 한다. 이름도 인터넷도 쓰지 않는다
// 10자리: 지난 차시가 모두 같은 모양일 때 / 15자리: 다른 차시가 둘까지 / 20자리: 나머지. 쓴 글과 카드는 담지 않는다(파일로 옮긴다)
// 뒤에 소수(53, 101, 31)를 곱해 한 글자가 틀리거나 이웃한 두 글자가 바뀌면 알아챈다
const Keep = (() => {
  const L = ['seed', 's1', 's2', 'b', 'f'], W = [1, 5, 9, 13, 17], A = 2305843009213693951n, B = 987654321n, BASE = 5n * 13n * 16n * 1024n * 128n;
  const KIND = { 10: [BASE, 53n], 15: [BASE * 193n * 193n, 101n], 20: [5n * (1n << 48n) * 16n * 128n, 31n] };
  const inv = (a, m) => { let [r0, r1, s0, s1] = [a % m, m, 1n, 0n]; while (r1) { const q = r0 / r1; [r0, r1, s0, s1] = [r1, r0 - q * r1, s1, s0 - q * s1]; } return ((s0 % m) + m) % m; };
  const seal = (v, len) => { const [M, c] = KIND[len]; return String((v * A + B) % M * c).padStart(len, '0'); };
  const open = (s) => { const [M, c] = KIND[s.length], x = BigInt(s); if (x % c || x / c >= M) return null; return (((x / c - B) % M + M) % M) * inv(A, M) % M; };
  const pack = a => a.reduce((v, [x, n]) => v * BigInt(n) + BigInt(x), 0n), unpack = (v, ns) => { const o = []; for (const n of [...ns].reverse()) { o.unshift(Number(v % BigInt(n))); v /= BigInt(n); } return o; };
  // 한 차시: p = 놀이 1, 실험 2, 문제 4, 정리 8
  const of = (k, r) => { const d = i => (r?.done || []).includes(i); return (r?.tale ? 1 : 0) | (d(1) ? 2 : 0) | ((k === 'seed' ? d(2) : d(2) && d(3)) ? 4 : 0) | (d(4) ? 8 : 0); };
  const mask = r => (r?.tale ? 1 : 0) | (r?.done || []).reduce((a, i) => a | 2 << i, 0), any = r => !!r && (mask(r) > 0 || r.guess !== undefined);
  const back = (k, p) => { const done = p > 1 ? [0] : []; if (p & 2) done.push(1); if (p & 4) done.push(2, ...(k === 'seed' ? [] : [3])); if (p & 8) { if (k === 'seed') done.push(3); done.push(4); } return { done, ...(p & 1 ? { tale: 1 } : {}) }; };
  function enc(k, m, week) {
    const U = Array.from({ length: 12 }, (_, i) => m[i + 1]), cur = U.findLastIndex(any) + 1, r = U[cur - 1], old = U.slice(0, Math.max(0, cur - 1)).map(x => of(k, x)), g = r?.guess === undefined ? 0 : r.guess + 1, h = r?.shift === undefined ? 0 : r.shift + 1;
    const etc = W.reduce((a, w, i) => a | (week(w) ? 1 << i : 0), 0) | (m[13]?.tale ? 32 : 0) | (m[14]?.tale ? 64 : 0), cnt = Array(16).fill(0); old.forEach(p => cnt[p]++);
    const P = cnt.indexOf(Math.max(...cnt)), odd = old.flatMap((p, i) => p === P ? [] : [i * 16 + p + 1]), lv = [L.indexOf(k), 5], head = [lv, [cur, 13], [old.length ? P : 0, 16], [mask(r) * 16 + g * 4 + h, 1024], [etc, 128]];
    if (!odd.length) return seal(pack(head), 10); if (odd.length < 3) return seal(pack([...head, [odd[0], 193], [odd[1] || 0, 193]]), 15);
    return seal(pack([lv, ...U.map(x => [of(k, x), 16]), [g * 4 + h, 16], [etc, 128]]), 20);
  }
  function dec(text) {
    const s = String(text).replace(/\D/g, ''); if (!KIND[s.length]) return null; const v = open(s); if (v === null) return null; let k, etc, m = {};
    const cur = (n, gh) => { if (gh >> 2) m[n].guess = (gh >> 2) - 1; if (gh & 3) m[n].shift = (gh & 3) - 1; };
    if (s.length === 20) { const a = unpack(v, [5, ...Array(12).fill(16), 16, 128]); k = L[a[0]]; etc = a[14]; for (let n = 1; n < 13; n++) if (a[n]) m[n] = back(k, a[n]); const n = Object.keys(m).pop(); if (!n) return null; cur(n, a[13]); }
    else { const a = unpack(v, [5, 13, 16, 1024, 128, ...(s.length === 15 ? [193, 193] : [])]); k = L[a[0]]; etc = a[4]; if (a[1] < 2 && a[2] || !a[1] !== !a[3]) return null; const old = Array(Math.max(0, a[1] - 1)).fill(a[2]); for (const x of a.slice(5)) if (x) { const i = (x - 1) >> 4; if (i >= old.length) return null; old[i] = (x - 1) & 15; }
      old.forEach((p, i) => { if (p) m[i + 1] = back(k, p); }); if (a[1]) { const q = a[3] >> 4; m[a[1]] = { done: [0, 1, 2, 3, 4].filter(i => q & 2 << i), ...(q & 1 ? { tale: 1 } : {}) }; cur(a[1], a[3] & 15); } }
    if (etc & 32) m[13] = { done: [], tale: 1 }; if (etc & 64) m[14] = { done: [], tale: 1 }; const w = W.filter((_, i) => etc >> i & 1); if (w.length) m.wk = Object.fromEntries(w.map(x => [x, 1])); return { k, m };
  }
  return { enc, dec, of, any };
})();
const KEEP = ({ LV, mem, save, show, top, link, go, did, PART }) => {
  const full = v => v && typeof v === 'object' ? Object.values(v).some(full) : v !== undefined && v !== null && v !== '', used = k => full(mem[k]), split = s => s.match(/.{5}/g);
  // 어디까지 했는지 한두 문장으로. 1~4차시처럼 묶어 말한다
  const tell = (k, m) => { const N = [], E = [], half = []; for (let n = 1; n < 13; n++) { const p = Keep.of(k, m[n]); if (p === 15) N.push(n); else if (p === 8 || m[n]?.easy && p < 15 && !(p & 7)) E.push(n); else if (Keep.any(m[n])) half.push(`${n}차시(${PART(k).filter((_, i) => p >> i & 1).join(', ') || '짐작'})`); } const run = []; for (const n of N) { const l = run[run.length - 1]; if (l && l[1] === n - 1) l[1] = n; else run.push([n, n]); }
    return [run.length ? `모두 한 차시: ${run.map(([a, b]) => a === b ? a : `${a}~${b}`).join(', ')}차시` : '', E.length ? `쉬운 길로 한 차시: ${E.join(', ')}차시` : '', half.length ? `하던 차시: ${half.join(', ')}` : ''].filter(Boolean); };
  const told = (k, m) => { const T = tell(k, m); return h('ul', { class: 'kdid' }, (T.length ? T : ['아직 끝낸 차시가 없습니다']).map(t => h('li', {}, t))); };
  const digits = s => h('p', { class: 'keepcode', 'aria-label': split(s).map(x => x.split('').join(' ')).join(', ') }, split(s).map(x => h('span', {}, x))), code = k => Keep.enc(k, mem[k] || {}, w => did(k, w));
  const file = k => h('button', { onclick: () => { const u = URL.createObjectURL(new Blob([JSON.stringify({ gyaut: 1, k, m: mem[k] || {} })], { type: 'application/json' })); h('a', { href: u, download: `갸웃마을 내 기록 (${LV[k][1]}).json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); } }, '글까지 파일로 저장하기');
  function number(k) {
    show('이어 하기 번호', top(link('#' + k, '마을')), h('main', { class: 'numpage keep' }, h('p', { class: 'quiet' }, LV[k][1]), h('h1', {}, '이어 하기 번호'), used(k) ? [
      digits(code(k)), h('p', { class: 'kbig' }, tone(k === 'seed' ? '어른이 이 번호를 적어 주세요. 다음에 이 번호를 넣으면 이어서 놀 수 있어요.' : '이 번호를 공책에 적어 두세요. 다음에 어느 기기에서든 이 번호를 넣으면 이어서 할 수 있어요.')), told(k, mem[k]),
      h('p', { class: 'quiet' }, k === 'b' || k === 'f' ? '활동을 더 하면 번호가 바뀝니다. 수업이 끝날 때마다 새 번호를 적으십시오.' : '활동을 더 하면 번호가 바뀌어요. 수업이 끝날 때마다 새 번호를 적어 주세요.'), h('div', { class: 'row mid noprint' }, h('a', { class: 'btn', href: '#' + k }, '마을로 돌아가기'), h('button', { onclick: () => print() }, '번호 인쇄하기')),
      h('section', { class: 'kfile noprint' }, h('h2', {}, '쓴 글도 옮기고 싶다면'), h('p', {}, tone('번호에는 어디까지 했는지만 들어 있어요. 쓴 글, 점검 답, 모은 카드는 파일로 저장해서 옮겨 주세요. 파일에는 내가 쓴 글이 들어 있으니 내 저장소에만 두세요.')), h('div', { class: 'row mid' }, file(k)))]
      : [h('p', {}, tone('아직 한 활동이 없어요. 활동을 하나 하면 번호가 나와요.')), h('div', { class: 'row mid' }, h('a', { class: 'btn', href: '#' + k }, '마을로 가기'))]));
  }
  // 받은 기록을 이 기기에 놓는다. 다른 기록이 있으면 누구 것인지 먼저 묻는다
  const put = (k, m) => { mem[k] = m; save(); go('#' + k); }, UN = [...Array(14).keys()].map(i => i + 1);
  const blend = (k, m) => { const o = mem[k]; for (const [q, v] of Object.entries(m)) { const a = o[q]; if (!full(a)) o[q] = v; else if (UN.includes(+q)) { a.done = [...new Set([...(a.done || []), ...v.done])]; for (const x of ['tale', 'guess', 'shift', 'saw', 'write', 'rule', 'can', 'use', 'tries', 'easy', 'epick']) if (!full(a[x]) && v[x] !== undefined) a[x] = v[x]; } else if (a && typeof a === 'object' && !Array.isArray(a)) for (const [x, y] of Object.entries(v)) if (!full(a[x])) a[x] = y; } save(); go('#' + k); };
  const offer = (box, k, m) => { for (const n of UN) if (m[n] && UNITS[n] && !UNITS[n].lv[k].pre.a[m[n].guess]) delete m[n].guess; box.replaceChildren(h('section', { class: 'kfound' }, h('h2', { tabindex: '-1' }, `${LV[k][1]} 기록을 찾았어요`), told(k, m), used(k) ? [h('p', {}, '이 기기에는 이미 다른 기록이 있어요. 누구의 기록인가요?'), told(k, mem[k]), h('div', { class: 'col' }, h('button', { onclick: () => blend(k, m) }, '내 기록이에요. 둘을 합쳐서 이어 하기'), h('button', { onclick: () => put(k, m) }, '다른 사람 기록이에요. 지우고 내 것으로 이어 하기'))] : h('div', { class: 'row mid' }, h('button', { class: 'main', onclick: () => put(k, m) }, '이어서 하기')))); box.querySelector('h2').focus(); };
  // 파일은 사람이 고쳤을 수 있으니 아는 모양만 받는다
  const clean = (v, d = 0) => { if (typeof v === 'string') return v.slice(0, 2000); if (typeof v === 'number' || typeof v === 'boolean') return v; if (!v || typeof v !== 'object' || d > 5) return null; if (Array.isArray(v)) return v.slice(0, 200).map(x => clean(x, d + 1)); return Object.fromEntries(Object.entries(v).filter(([q]) => /^[\w-]{1,24}$/.test(q) && q !== '__proto__').slice(0, 400).map(([q, x]) => [q, clean(x, d + 1)])); };
  const read = t => { const j = JSON.parse(t); if (j.gyaut !== 1 || !LV[j.k] || !j.m || typeof j.m !== 'object' || Array.isArray(j.m)) return null; const m = clean(j.m); for (const q of Object.keys(m)) { if (/^\d+$/.test(q)) { const r = m[q]; if (!UN.includes(+q) || !r || typeof r !== 'object' || Array.isArray(r)) { delete m[q]; continue; } r.done = (Array.isArray(r.done) ? r.done : []).filter(i => [0, 1, 2, 3, 4].includes(i)); for (const x of ['guess', 'shift']) if (![0, 1, 2].includes(r[x])) delete r[x]; for (const x of ['saw', 'write', 'rule']) if (typeof r[x] !== 'string') delete r[x]; for (const x of ['can', 'use', 'tries', 'epick']) if (r[x] !== undefined && !Array.isArray(r[x])) delete r[x]; } else if (!m[q] || !(typeof m[q] === 'object' || q === 'last' && typeof m[q] === 'string')) delete m[q]; } return { k: j.k, m }; };
  function enter() {
    const msg = h('p', { class: 'cmsg', role: 'status' }), box = h('div'), say = (t, bad) => { msg.textContent = t; msg.classList.toggle('bad', !!bad); }, inp = h('input', { inputmode: 'numeric', autocomplete: 'off', maxlength: 30, 'aria-label': '이어 하기 번호', placeholder: '00000 00000', oninput: () => { const d = inp.value.replace(/\D/g, '').slice(0, 20), at = inp.selectionStart === inp.value.length; box.replaceChildren(); if (at) inp.value = d.replace(/(.{5})(?=.)/g, '$1 '); } });
    const pick = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { const f = pick.files[0]; pick.value = ''; if (!f) return; let r = null; try { if (f.size < 2e6) r = read(await f.text()); } catch {} if (!r) return say('갸웃마을에서 저장한 기록 파일이 아니에요. 이름이 “갸웃마을 내 기록”으로 시작하는 파일을 골라 주세요.', 1); say(''); offer(box, r.k, r.m); } });
    show('이어 하기', top(link('#', '처음으로')), h('main', { class: 'numpage keep' }, h('h1', {}, '이어 하기'), h('p', {}, '지난번에 적어 둔 이어 하기 번호를 넣어 주세요.'),
      h('form', { class: 'kform', onsubmit: e => { e.preventDefault(); const d = inp.value.replace(/\D/g, ''), r = Keep.dec(d); if (r) { say(''); return offer(box, r.k, r.m); } box.replaceChildren(); say(!d ? '번호를 먼저 넣어 주세요.' : d.length === 5 ? '다섯 자리 숫자는 선생님께 보여 드리는 숫자예요. 이어 하기 번호는 열 자리가 넘어요.' : ![10, 15, 20].includes(d.length) ? `지금 ${d.length}자리를 넣었어요. 이어 하기 번호는 10자리, 15자리, 20자리 가운데 하나예요.` : '번호를 읽을 수 없어요. 잘못 적은 숫자가 없는지 하나씩 견주어 보세요.', 1); inp.focus(); } }, inp, h('button', { class: 'main' }, '찾기')), msg, box,
      h('section', { class: 'kfile' }, h('h2', {}, '파일로 저장했다면'), h('p', {}, '쓴 글까지 그대로 옮겨져요.'), h('div', { class: 'row mid' }, h('button', { onclick: () => pick.click() }, '기록 파일 고르기'), pick)))); inp.focus({ preventScroll: true });
  }
  // 첫 화면에서 학교급을 골랐는데 이 기기에 기록이 있을 때. 한 기기를 여럿이 쓰는 교실에서 기록이 섞이지 않게 한다
  function who(k, on) {
    const box = h('div', { role: 'status' }); show('누구인가요', top(link('#', '처음으로')), h('main', { class: 'numpage keep' }, h('p', { class: 'quiet' }, LV[k][1]), h('h1', {}, tone('이 기기에 하던 기록이 있어요')), told(k, mem[k]), h('div', { class: 'col kwho' }, h('button', { class: 'main', onclick: on }, tone('내 기록이에요. 이어서 하기')), h('a', { class: 'btn plain', href: '#keep' }, tone('이어 하기 번호가 있어요')), h('button', { onclick: () => { box.replaceChildren(h('section', { class: 'kfound' }, h('p', {}, tone('새로 시작하면 이 기기의 기록이 지워져요. 앞 사람이 나중에 이어 할 수 있게 번호를 적어 두세요.')), digits(code(k)), h('div', { class: 'row mid' }, h('button', { onclick: () => { delete mem[k]; save(); on(); } }, '기록 지우고 새로 시작하기'), file(k)))); box.scrollIntoView({ block: 'nearest' }); } }, tone('처음이에요. 새로 시작하기'))), box));
  }
  return { used, number, enter, who };
};

// 차근차근 길 화면: 내 그림 고르기 → 오늘 할 것 → 보여 주기 → 연습 → 끝. 선생님은 학생별 맞춤과 기록을 본다
// 기록은 gyaut-care-1 에만 남는다. 이름은 받지 않고 동물 그림으로만 구별한다
// 도움 부호: 0 혼자, 1 말 힌트, 2 보기 줄이기, 3 시범, 4 어른이 함께
const CAREVIEW = ({ show, top, link }) => {
  const KEY = 'gyaut-care-1', WHO = { dog: '강아지', cat: '고양이', rabbit: '토끼', bird: '새', fish: '물고기', whale: '고래', butterfly: '나비', elephant: '코끼리', penguin: '펭귄', dino: '공룡', snail: '달팽이' };
  const LEV = ['', '눌러 보기', '고르기', '생활에서 해 보기', '화면에서 해 보기'], HELP = ['혼자', '말 힌트', '보기 줄이기', '시범', '어른이 함께'], MARK = ['●', '말', '줄', '시', '함'];
  const NEW = () => Date.now() < Date.parse('2027-01-28') ? h('i', { class: 'new' }, 'NEW') : '';
  let teen = false; const TEEN = { kid: 'teen', kidb: 'teenb', kidcry: 'teencry', adult: 'grown' }; // 청소년 모습이면 사람 그림만 바꾼다
  const SET = { age: 'k', lv: 2, n: 2, w: 10, mode: 'first', cnt: 4, story: 1, voice: 1, today: -1 };
  let D = {}; try { D = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} if (typeof D !== 'object' || Array.isArray(D)) D = {}; D.st ||= {}; if (!Array.isArray(D.log)) D.log = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} }, conf = id => ({ ...SET, ...(D.st[id] || {}) });
  const day = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  // 우리 반 사진: 물건 이름일 때만 그림을 사진으로 바꾼다(행동을 나타내는 그림은 그대로). 이 기기에만 남는다
  const PKEY = 'gyaut-care-pic-1', SLOT = { speaker: ['AI 스피커', ['AI 스피커']], tablet: ['태블릿', ['태블릿']], phone: ['휴대폰', ['휴대폰']], laptop: ['컴퓨터', ['컴퓨터']], tv: ['텔레비전', ['텔레비전']], robot: ['로봇', ['로봇', '안내 로봇']], chair: ['쉬는 의자', ['의자', '쉬기', '쉬어요', '쉬고 싶어요']], cup: ['컵', ['컵']], book: ['책', ['책']], ball: ['공', ['공']], shoe: ['신발', ['신발']], adult: ['도와주는 선생님', ['선생님', '도와주세요', '어른', '믿는 어른']] };
  const isPic = s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,'); let PH = {}; try { PH = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch {} PH = { slot: Object.fromEntries(Object.entries(PH.slot || {}).filter(([k, v]) => Object.hasOwn(SLOT, k) && isPic(v))), own: (Array.isArray(PH.own) ? PH.own : []).filter(x => x && isPic(x.p) && typeof x.n === 'string') };
  const savePic = () => { try { localStorage.setItem(PKEY, JSON.stringify(PH)); return true; } catch { return false; } }, photo = (src, c = '') => h('span', { class: 'cart cphoto ' + c }, h('img', { src, alt: '' }));
  const mine = (p, label) => { const k = /^\w+ (\w+)(?: say:\S+)?$/.exec(p || '')?.[1]; return k && Object.hasOwn(SLOT, k) && PH.slot[k] && SLOT[k][1].includes(label) ? PH.slot[k] : ''; };
  const card = (p, label, c = '') => { const s = mine(p, label); return s ? photo(s, c) : art(p, c); };
  const art = (s, c = '') => { const e = h('span', { class: 'cart ' + c }); e.innerHTML = `<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CART.scene((teen ? s.replace(/ (kidcry|kidb|kid|adult)(?= |$)/g, (_, x) => ' ' + TEEN[x]) : s).replace(/^plain/, 'calm'), 0)}</svg>`; return e; // 줄무늬 배경은 시각에 예민한 학생에게 산만해서 민무늬를 쓴다
  };
  const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let T = 0, C = 0; const stop = () => { clearTimeout(T); C++; }; addEventListener('hashchange', stop);
  const solo = l => l.at.filter(x => x === 0).length, rate = l => l.at.length ? solo(l) / l.at.length : 0;
  // 기준: 서로 다른 날 두 번 이어서, 도움 없이 80% 이상. 그날 마지막 기록을 본다
  const reached = (id, t, l) => { const by = {}; for (const x of D.log) if (x.s === id && x.t === t && x.l === l && x.at.length >= 3) by[day(x.d)] = x; const L = Object.keys(by).sort().slice(-2).map(k => by[k]); return L.length === 2 && L.every(x => rate(x) >= .8); };
  const main = (...k) => { const run = k[k.length - 1] === 'RUN'; if (run) k.pop(); return h('main', { class: 'care' + (run ? ' crun' : '') }, k); }, big = (t, on, c = '') => h('button', { class: 'main cbig ' + c, onclick: on }, t);

  // 학생: 내 그림 고르기
  function start() { show('차근차근 길', top(link('#care/t', '선생님')), main(h('h1', {}, '내 그림을 눌러요'), h('ul', { class: 'cgrid' }, Object.keys(WHO).map(id => h('li', {}, h('a', { class: 'cpic', href: '#care/s/' + id }, art('plain ' + id), h('b', {}, WHO[id])))))), '내 그림을 눌러요.'); }
  // 오늘 할 것
  function board(id) {
    const c = conf(id), one = CARE[c.today];
    if (one) return show('오늘 할 것', top(link('#care', '그림 고르기')), main(h('h1', {}, '오늘 할 것'), h('div', { class: 'cnow' }, h('div', {}, h('small', {}, '지금'), art(one.pic), h('b', {}, one.t)), h('span', { class: 'carrow', 'aria-hidden': 'true' }, '→'), h('div', {}, h('small', {}, '다음'), card('room chair', '쉬기'), h('b', {}, '쉬기'))), h('a', { class: 'btn cbig', href: `#care/go/${id}/${c.today}` }, '시작해요')), `지금은 ${one.t}. 다음은 쉬기.`);
    show('오늘 할 것', top(link('#care', '그림 고르기')), main(h('h1', {}, '무엇을 할까요?'), h('ul', { class: 'cgrid c3' }, CARE.map((x, i) => h('li', {}, h('a', { class: 'cpic', href: `#care/go/${id}/${i}` }, art(x.pic), h('b', {}, x.t)))))), '무엇을 할까요?');
  }

  // 고르기 문제 뽑기: 처음 배우기는 여덟 문제만 되풀이하고, 혼자 해 보기는 모두에서 뽑는다. 도움받은 것은 먼저, 처음 보는 것은 그다음, 잘하는 것은 오래된 것부터 가끔
  function choose(id, ti, c) {
    const P = c.age === 't' ? CARE[ti].pool.t : CARE[ti].pool.k, L = c.mode === 'first' ? P.slice(0, 8) : P, last = {}; for (const x of D.log) if (x.s === id && x.t === ti && x.l === 2 && x.q) x.at.forEach((v, i) => { if (v != null && x.q[i]) last[x.q[i]] = { v, d: x.d }; });
    const w = x => { const z = last[x.id]; return (!z ? 2 : z.v ? 3 : Math.min(1.6, (Date.now() - z.d) / 864e5 * .2)) + Math.random() * 1.4; };
    return shuf(L.map(x => [w(x), x]).sort((a, b) => b[0] - a[0]).slice(0, c.cnt).map(x => x[1]));
  }
  // 화면에서 해 보기: 휴대폰 모양 안에 앱 하나. 위에는 늘 「연습 화면」이라고 적는다
  function phone(x, B, sys) {
    const say = x.body.map(t => t[0] === '#' ? art(t.slice(1)) : t[0] === '>' ? h('p', { class: 'bub me' }, t.slice(1)) : h('p', { class: x.kind === 'chat' || x.kind === 'sms' ? 'bub' : '' }, t)), shut = B.find(b => b.textContent === '닫기'); if (shut) shut.classList.add('cx');
    const inner = x.kind === 'ask' ? x.body.map(t => h('p', { class: 'fld' }, t, h('span', {}))) : x.kind === 'call' ? [art('plain phone'), ...say] : say, btn = h('div', { class: 'cbtns' + (B.some(b => b.querySelector('.cart')) ? ' tiles' : '') }, B);
    const scr = h('div', { class: 'cscr k-' + x.kind }, x.kind === 'pop' ? h('div', { class: 'cdlg' }, inner, btn) : [h('div', { class: 'cbody' }, inner), btn]);
    return { scr, el: h('div', { class: 'cphone', role: 'group', 'aria-label': '연습 화면' }, h('p', { class: 'ctag' }, '연습 화면'), h('p', { class: 'capp' }, x.app), scr, h('div', { class: 'csys' }, sys)) };
  }

  // 연습
  function run(id, ti, grp) {
    const c = { ...conf(id), ...(grp ? { cnt: 4, story: grp.story } : {}) }, d = CARE[ti], lv = c.lv, life = c.age === 't' ? d.lifeT : d.life, S = { s: id, t: ti, l: lv, m: c.mode, d: Date.now(), n: 0, at: [], rest: 0 }; let logged = false, cur = null; const held = {}; // 쉬고 돌아와도 그 물음에서 받은 도움은 남긴다
    const mark = v => { S.at[at] = v; if (!logged) { D.log.push(S); logged = true; } save(); };
    const items = lv === 1 ? d.press.slice(0, c.cnt === 4 ? 4 : 6) : lv === 2 ? choose(id, ti, c) : lv === 4 ? shuf(d.scr.filter(x => x.age === 'a' || x.age === c.age)) : (c.cnt === 4 ? [life[D.log.filter(x => x.s === id && x.t === ti && x.l === 3).length % 3]] : life).flatMap(x => x.s.map((q, i) => [...q, x.t, i, x.s.length]));
    S.n = items.length; S.a = c.age; if (grp) S.g = 1; if (lv === 2 || lv === 4) S.q = items.map(x => x.id); // 어떤 문제였는지 남겨 다음에 고를 때 쓴다
    let at = 0, page = grp && !grp.story ? 4 : 0; const step = () => { at++; grp ? grp.next() : at < items.length ? trial() : done(); };
    // 맞는 그림의 자리가 한쪽으로 쏠리거나 세 번 이어지지 않게 한다
    const wide = items.map(x => lv === 1 ? 1 : Math.min(c.n, 1 + x[3].length)), pos = []; { const cnt = [0, 0, 0]; for (const w of wide) { const k = pos.length, no = k > 1 && pos[k - 1] === pos[k - 2] ? pos[k - 1] : -1, L = shuf([...Array(w).keys()].filter(p => p !== no)).sort((a, b) => cnt[a] - cnt[b]); pos.push(L[0]); cnt[L[0]]++; } }
    const say = t => { if (c.voice || Fit.S.auto) Fit.speak(t); };
    const TALK = [['class adult say:네', '도와주세요', () => cur?.more()], ['plain speaker', '다시 들을래요', () => cur?.again()], ['room chair', '쉬고 싶어요', () => rest()], ['plain heart', '좋아요'], ['plain hand', '싫어요'], ['plain stop', '그만할래요', () => done(true)]];
    const talk = () => h('div', { class: 'ctalk', role: 'group', 'aria-label': '의사소통판' }, TALK.map(([p, t, f]) => h('button', { onclick: () => { if (f) { Fit.speak(t); f(); } else Fit.speak(t); } }, card(p, t), h('b', {}, t))));
    const put = (t, said, ...k) => { stop(); show(`${d.t}`, h('nav', { class: 'top noprint' }, h('span', { class: 'brand' }, d.t), h('span', {}, link(grp ? '#care/turn' : '#care/s/' + id, '나가기'), Fit.button('small view'))), main(grp && page > 3 ? h('p', { class: 'cturnnow' }, art('plain ' + id), h('b', {}, `${WHO[id]} 차례`)) : '', k, talk(), 'RUN'), said); if (!Fit.S.auto) say(said); };
    const dots = () => h('p', { class: 'cdots' }, h('span', { 'aria-hidden': 'true' }, items.map((_, i) => h('i', { class: i < at ? 'did' : i === at ? 'on' : '' }))), h('span', { class: 'csr' }, `${items.length}개 가운데 ${at + 1}번째`));

    function story() { cur = { more: () => say(d.story[page][1]), again: () => say(d.story[page][1]) }; put('', d.story[page][1], h('div', { class: 'cstage' }, art(d.story[page][0], 'cwide'), h('h1', {}, d.story[page][1])), big('다음', () => { page++; page < 4 ? story() : grp ? grp.next() : trial(); })); }

    function trial() {
      const x = items[at], first = c.mode === 'first' && at < Math.ceil(items.length / 2); let lvl = held[at] || 0, over = false; const born = Date.now();
      const q = lv === 1 ? `${x[1]}. 눌러 보세요.` : x[0], hint = lv === 1 ? '그림을 손으로 눌러요.' : x[4], right = lv === 1 ? [x[0], x[1]] : x[2], wrong = lv === 1 ? [] : shuf(x[3]).slice(0, wide[at] - 1), L = [...wrong]; L.splice(pos[at], 0, right);
      // 글을 읽지 못해도 고를 수 있게 물음 뒤에 보기도 차례로 읽는다. 읽는 동안은 기다리는 시간에 넣지 않는다
      const ask = lv === 1 ? q : `${q} ${lv === 4 ? x.body.filter(t => t[0] !== '#').map(t => t.replace(/^>/, '')).join(' ') + ' ' : ''}${L.map(a => a[1] + '.').join(' ')}`, reading = () => c.voice || Fit.S.auto ? ask.length * 150 / Fit.S.rate : 0;
      const tip = h('p', { class: 'ctip', role: 'status' }), foot = h('div', { class: 'cfoot' });
      const B = L.map(a => h('button', { class: lv === 4 ? 'cans capb' : 'cpic cans', 'data-ok': a === right ? 1 : 0, onclick: e => hit(a, e.currentTarget) }, a[0] ? card(a[0], a[1]) : '', h('b', {}, a[1]))), good = B[L.indexOf(right)];
      // 도움을 한 칸 올린다: 말 힌트 → 보기 줄이기(셋일 때) → 시범
      const more = () => { if (over) return; held[at] = lvl = Math.min(3, lvl + 1); if (lvl === 2) { const off = B.filter(b => b !== good && !b.disabled); if (off.length < 2) lvl = 3; else { off[0].disabled = true; off[0].classList.add('cout'); } } const t = lvl === 1 ? hint : lvl === 2 ? '둘 가운데 골라요.' : '여기예요. 눌러요.'; if (lvl === 3) model(); else { tip.textContent = t; say(t); } wait(); };
      const model = quiet => { held[at] = lvl = 3; good.classList.add('cshow'); const t = '여기예요. 눌러요.'; tip.textContent = t; if (!quiet) say(t); Fit.point(good); };
      // 스위치로 고르는 학생은 한 바퀴 도는 시간을 더 기다린다
      const wait = (extra = 0) => { clearTimeout(T); if (!c.w || over || lvl === 3) return; const me = C; T = setTimeout(() => { if (me === C && !over && !document.hidden) more(); else if (me === C && !over) wait(); }, c.w * 1000 + extra + (Fit.S.scan ? Fit.S.scan * (B.length + (lv === 4 ? 9 : 7)) : 0)); };
      const hit = (a, b) => { if (over || Date.now() - born < 500) return; // 앞 화면에서 이어 누른 손짓은 세지 않는다
        if (a !== right) { b.disabled = true; b.classList.add('cout'); held[at] = lvl = Math.max(lvl, 1); const left = B.filter(z => !z.disabled).length; if (left < 2) { lvl = 2; return more(); } tip.textContent = '다시 볼까요? ' + hint; say(tip.textContent); return wait(); }
        win(lv === 1 ? x[3] : lv === 4 ? x.res : `맞아요. ${right[1]}.`, 'plain heart'); };
      const win = (res, pic) => { over = true; stop(); mark(lvl);
        B.forEach(z => { z.disabled = true; if (z !== good) z.classList.add('cout'); }); good.classList.remove('cshow'); good.classList.add('cyes'); if (lv === 4) { SY.forEach(z => { z.disabled = true; }); ph.scr.className = 'cscr cend' + (pic === 'off' ? ' coff' : ''); ph.scr.replaceChildren(...(pic === 'off' ? [h('p', {}, '화면이 꺼졌어요')] : [art(pic), h('p', {}, res)])); } if (lv === 1) { good.replaceChildren(mine(x[0], x[1]) ? card(x[0], x[1]) : art(x[2]), h('b', {}, x[1])); }
        tip.classList.add('cgood'); tip.textContent = res; say(res);
        const nb = big(grp || at + 1 < items.length ? '다음' : '다 했어요', step), own = h('button', { class: 'small cown', 'aria-pressed': 'false', onclick: () => { const on = S.at[at] !== 4; mark(on ? 4 : lvl); own.setAttribute('aria-pressed', String(on)); } }, '선생님: 손을 잡고 도왔어요');
        foot.replaceChildren(own, nb); nb.scrollIntoView({ block: 'nearest' }); if (!Fit.S.scan) nb.focus({ preventScroll: true }); Fit.point(nb); cur = { more: () => say(res), again: () => say(res) }; };
      // 화면 끄기와 어른에게 보이기는 언제나 있다. 위험한 화면에서는 이것도 맞는 방법이고, 괜찮은 화면에서도 나무라지 않는다
      const sys = k => { if (over || Date.now() - born < 500) return; if (x.sys === 'o' || (x.sys === 's' && k === 's')) return k === 's' ? win('어른에게 보여 줬어요. 함께 보면 안심이 돼요.', 'plain adult') : win('화면을 껐어요. 끄는 것도 좋은 방법이에요.', 'off'); held[at] = lvl = Math.max(lvl, 1); tip.textContent = (k === 's' ? '물어봐도 괜찮아요. 이번에는 직접 해 볼까요? ' : x.sys === 's' ? '꺼도 괜찮아요. 그래도 도와줄 사람이 필요해요. ' : '꺼도 괜찮아요. 이번에는 더 해 볼까요? ') + hint; say(tip.textContent); wait(); };
      const SY = lv === 4 ? [h('button', { class: 'csy', onclick: () => sys('f') }, '화면 끄기'), h('button', { class: 'csy', onclick: () => sys('s') }, '어른에게 보이기')] : [], ph = lv === 4 ? phone(x, B, SY) : null;
      cur = { more, again: () => { say(ask); wait(reading()); } };
      put('', first ? `${q} 여기예요. 눌러요.` : ask, dots(), lv === 3 ? h('p', { class: 'cwhere' }, `${x[5]}, ${x[7]}개 가운데 ${x[6] + 1}번째`) : '', lv > 1 && lv < 4 && x[1] ? h('div', { class: 'cstim' }, art(x[1])) : '', h('h1', {}, q), ph ? ph.el : h('div', { class: 'cset n' + B.length }, B), tip, foot);
      if (first || lvl === 3) model(true); else { if (Fit.S.scan) Fit.point(B[0]); wait(reading()); }
    }
    function rest() { S.rest++; if (logged) save(); stop(); const back = page < 4 && c.story ? story : trial; cur = null; Fit.hush(); show('쉬는 시간', main(h('div', { class: 'crest' }, art('sky cloud', 'cwide'), h('h1', {}, '쉬어요'), h('p', {}, '준비가 되면 눌러요.'), big('다시 할래요', () => S.at.length > at ? step() : back()))), '쉬어요. 준비가 되면 눌러요.'); if (!Fit.S.auto) say('쉬어요. 준비가 되면 눌러요.'); }
    function done(early) { cur = null; if (logged && early) S.end = 1; save(); if (grp) { at = items.length; return grp.next(); } const t = early ? '오늘은 여기까지 해요. 말해 줘서 고마워요.' : `다 했어요. ${d.key}`; stop(); show('끝', h('nav', { class: 'top noprint' }, h('span', { class: 'brand' }, d.t), h('span', {}, link('#care', '그림 고르기'), link('#care/log/' + id, '선생님'))), main(h('div', { class: 'cstage' }, art(early ? 'room chair' : d.pic, 'cwide'), h('h1', {}, early ? '오늘은 여기까지 해요' : '다 했어요'), h('p', { class: 'ckey' }, early ? '말해 줘서 고마워요.' : d.key)), h('div', { class: 'cfoot' }, h('button', { class: 'cbig', onclick: () => run(id, ti) }, '한 번 더'), h('a', { class: 'btn cbig', href: '#care/s/' + id }, '이제 쉬어요'))), t); if (!Fit.S.auto) say(t); }
    if (grp) return { id, story, trial, left: () => at < items.length };
    c.story ? story() : trial();
  }

  // 차례로 함께 하기: 두 명에서 여섯 명. 학생마다 자기 수준의 문제가 나오고 순위나 점수는 없다
  const grpOk = G => G && Array.isArray(G.who) && G.who.length > 1 && G.who.length < 7 && G.who.every(x => Object.hasOwn(WHO, x)) && CARE[G.t];
  function turnSet() {
    const G = D.grp && Array.isArray(D.grp.who) ? { who: D.grp.who.filter(x => Object.hasOwn(WHO, x)), t: CARE[D.grp.t] ? D.grp.t : 0 } : { who: [], t: 0 }, box = h('div', {});
    const keep = k => { D.grp = G; save(); draw(); box.querySelector(`[data-c="${k}"]`)?.focus(); };
    const draw = () => box.replaceChildren(h('h2', {}, '함께 할 학생'), h('p', {}, '누른 차례대로 합니다. 두 명에서 여섯 명까지 고를 수 있습니다.'), h('ul', { class: 'cgrid' }, Object.keys(WHO).map(id => { const n = G.who.indexOf(id) + 1; return h('li', {}, h('button', { class: 'cpic cwho', 'data-c': id, 'aria-pressed': String(!!n), disabled: !n && G.who.length > 5, onclick: () => { G.who = n ? G.who.filter(x => x !== id) : [...G.who, id]; keep(id); } }, art('plain ' + id), h('b', {}, (n ? n + '. ' : '') + WHO[id]), h('small', {}, LEV[conf(id).lv]))); })),
      h('h2', {}, '함께 할 주제'), h('div', { class: 'row' }, CARE.map((x, i) => h('button', { 'data-c': 't' + i, 'aria-pressed': String(G.t === i), onclick: () => { G.t = i; keep('t' + i); } }, x.t))),
      h('p', { class: 'cgo' }, G.who.length > 1 ? h('a', { class: 'btn cbig', href: '#care/turn/go' }, '함께 시작하기') : h('span', { class: 'quiet' }, '학생을 두 명 넘게 고르면 시작할 수 있습니다.')));
    draw(); show('차례로 함께 하기', top(link('#care/t', '선생님 화면')), main(h('h1', {}, '차례로 함께 하기'), h('p', {}, '큰 화면이나 태블릿 하나로 돌아가며 합니다. 학생마다 자기 맞춤에서 정한 수준의 문제가 서너 개씩 나오고, 기록도 저마다 남습니다. 점수나 순위는 나오지 않습니다.'), box, h('p', { class: 'quiet' }, '기다리는 학생에게는 의사소통판을 주고 “같이 봐 주세요”나 “좋아요”를 가리키게 하면 기다리는 시간도 배움이 됩니다.')), '');
  }
  function group() {
    const G = D.grp; if (!grpOk(G)) return turnSet(); let k = -1; const st = G.who.some(x => conf(x).story) ? 1 : 0;
    const use = i => { k = i; teen = conf(G.who[i]).age === 't'; }, R = G.who.map((id, i) => run(id, G.t, { story: i ? 0 : st, next: () => turn() }));
    const row = () => h('ul', { class: 'cturn', 'aria-label': '차례' }, G.who.map((id, i) => h('li', { class: i === k ? 'now' : '', 'aria-current': i === k ? 'true' : null }, art('plain ' + id), h('b', {}, WHO[id]))));
    const hello = (title, said, ...x) => { stop(); show(title, h('nav', { class: 'top noprint' }, h('span', { class: 'brand' }, CARE[G.t].t), h('span', {}, link('#care/turn', '나가기'), Fit.button('small view'))), main(x, 'RUN'), said); if (!Fit.S.auto && (k < 0 || conf(G.who[k]).voice)) Fit.speak(said); };
    const turn = () => { for (let j = 1; j <= R.length; j++) { const q = (k + j) % R.length; if (R[q].left()) { use(q); return hello('차례', `${WHO[G.who[q]]} 차례예요.`, row(), h('div', { class: 'cstage' }, art('plain ' + G.who[q], 'cwide'), h('h1', {}, `${WHO[G.who[q]]} 차례예요`)), big('준비됐어요', () => R[q].trial())); } }
      k = -1; const d = CARE[G.t]; hello('끝', `모두 함께 했어요. ${d.key}`, h('div', { class: 'cstage' }, art(d.pic, 'cwide'), h('h1', {}, '모두 함께 했어요'), h('p', { class: 'ckey' }, d.key)), row(), h('div', { class: 'cfoot' }, h('button', { class: 'cbig', onclick: group }, '한 번 더'), h('a', { class: 'btn cbig', href: '#care' }, '이제 쉬어요'))); };
    if (st) { use(0); R[0].story(); k = -1; } else turn();
  }

  // 우리 반 사진 넣기. 작게 줄여 담으므로 사진 속 위치 정보는 남지 않는다
  function pics() {
    const box = h('div', {}), msg = h('p', { class: 'cnote', role: 'status' }), file = h('input', { type: 'file', accept: 'image/*', hidden: true }); let then = null;
    const ask = f => { then = f; file.value = ''; file.click(); }, full = '이 기기에 담을 자리가 모자랍니다. 쓰지 않는 사진을 지우고 다시 넣어 주세요.';
    file.onchange = () => { const f = file.files[0], go = then; if (!f || !go) return; const u = URL.createObjectURL(f), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); msg.textContent = '이 파일은 사진으로 열 수 없습니다. 다른 사진을 골라 주세요.'; }; im.onload = () => { const W = 480, H = 360, c = h('canvas', { width: W, height: H }), g = c.getContext('2d'), k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, y = im.naturalHeight * k; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(im, (W - w) / 2, (H - y) / 2, w, y); URL.revokeObjectURL(u); go(c.toDataURL('image/jpeg', .8)); }; im.src = u; };
    const name = h('input', { type: 'text', maxlength: '10', id: 'cown' });
    const draw = () => box.replaceChildren(h('h2', {}, '문제 속 그림을 우리 교실 사진으로'), h('p', {}, '사진을 넣으면 고르기 문제, 의사소통판, 인쇄하는 그림 카드에서 그 물건 그림이 사진으로 바뀝니다. “휴대폰”처럼 물건 이름이 적힌 그림만 바뀌고, 행동을 나타내는 그림은 그대로입니다.'),
      h('ul', { class: 'cgrid cpics' }, Object.entries(SLOT).map(([k, [n]]) => h('li', {}, h('div', { class: 'ctopic' }, PH.slot[k] ? photo(PH.slot[k]) : art('plain ' + k), h('b', {}, n), h('div', { class: 'row' }, h('button', { class: 'small', 'data-s': k, 'aria-label': n + (PH.slot[k] ? ' 사진 바꾸기' : ' 사진 넣기'), onclick: () => ask(p => { const old = PH.slot[k]; PH.slot[k] = p; if (savePic()) msg.textContent = n + ' 사진을 넣었습니다.'; else { if (old) PH.slot[k] = old; else delete PH.slot[k]; msg.textContent = full; } draw(); }) }, PH.slot[k] ? '바꾸기' : '사진 넣기'), PH.slot[k] ? h('button', { class: 'small', 'aria-label': n + ' 그림으로 되돌리기', onclick: () => { delete PH.slot[k]; savePic(); msg.textContent = n + ' 카드를 그림으로 되돌렸습니다.'; draw(); } }, '그림으로') : ''))))),
      h('h2', {}, '의사소통판에 넣을 우리 반 카드'), h('p', {}, '좋아하는 장난감, 쉬는 곳, 자주 쓰는 물건을 넣어 주세요. 열두 장까지 되고, 의사소통판 끝에 붙어 함께 인쇄됩니다.'), h('ul', { class: 'cgrid cpics' }, PH.own.map((x, i) => h('li', {}, h('div', { class: 'ctopic' }, photo(x.p), h('b', {}, x.n), h('div', { class: 'row' }, h('button', { class: 'small', 'aria-label': x.n + ' 카드 지우기', onclick: () => { PH.own.splice(i, 1); savePic(); msg.textContent = x.n + ' 카드를 지웠습니다.'; draw(); } }, '지우기')))))),
      PH.own.length < 12 ? h('div', { class: 'row cadd' }, h('label', { for: 'cown' }, '카드 이름'), name, h('button', { onclick: () => { const n = name.value.trim(); if (!n) { msg.textContent = '카드 이름을 먼저 적어 주세요.'; return name.focus(); } ask(p => { PH.own.push({ n, p }); if (savePic()) { msg.textContent = n + ' 카드를 넣었습니다.'; name.value = ''; } else { PH.own.pop(); msg.textContent = full; } draw(); }); } }, '사진 골라 넣기')) : h('p', { class: 'quiet' }, '열두 장이 찼습니다.'));
    draw(); show('우리 반 사진 카드', top(link('#care/t', '선생님 화면'), link('#care/board', '의사소통판')), main(h('h1', {}, '우리 반 사진 카드'), h('div', { class: 'cwarn' }, h('b', {}, '사진을 넣기 전에'), h('p', {}, '되도록 물건만 찍어 주세요. 사람이 나온 사진은 본인과 보호자의 동의를 받은 뒤에만 넣어 주세요. 사진은 이 기기의 이 브라우저에만 남고 인터넷으로 보내지 않습니다. 함께 쓰는 기기라면 수업이 끝난 뒤 지워 주세요.')), msg, box, file), '');
  }

  // 선생님: 처음 화면
  function teacher() {
    const used = Object.keys(WHO).filter(id => D.st[id] || D.log.some(l => l.s === id));
    show('차근차근 길 선생님 화면', top(link('#care', '학생 화면'), link('#care/turn', '차례로 함께 하기'), link('#care/board', '의사소통판')), main(h('h1', {}, '차근차근 길: 선생님 화면'),
      h('p', {}, '특수교육대상 학생이 생활에서 AI를 안전하게 쓰는 법을 조금씩, 여러 번 익히는 길입니다. 학교급과 관계없이 학생에게 맞는 수준에서 시작합니다.'),
      h('div', { class: 'cwarn' }, h('b', {}, '먼저 알아 두세요'), h('p', {}, '특수교육 연구에서 널리 쓰는 방법(보여 주기, 기다리기, 도움을 단계로 주고 줄이기, 여러 상황에서 연습하기)으로 짰습니다. 다만 이 자료로 학생이 얼마나 배우는지는 아직 수업에서 확인하지 않았습니다. 학생에게 맞는지 선생님이 먼저 해 보고 정해 주세요.')),
      h('h2', {}, '1. 학생 맞춤과 기록'), h('p', {}, '이름 대신 동물 그림을 하나씩 정해 줍니다. 기록은 이 기기에만 남으니, 학생마다 늘 같은 기기를 쓰게 해 주세요.'),
      h('div', { class: 'cscroll', tabindex: '0', role: 'region', 'aria-label': '학생 맞춤 표' }, h('table', {}, h('thead', {}, h('tr', {}, ['그림', '지금 수준', '연습한 날', '할 것'].map(x => h('th', {}, x)))), h('tbody', {}, Object.keys(WHO).map(id => { const c = conf(id), n = new Set(D.log.filter(l => l.s === id).map(l => day(l.d))).size; return h('tr', { class: used.includes(id) ? 'cused' : '' }, h('th', {}, WHO[id]), h('td', {}, used.includes(id) ? `${c.age === 't' ? '청소년' : '어린이'}, ${LEV[c.lv]}, 보기 ${c.lv === 1 ? 1 : c.n}개` : '아직 정하지 않음'), h('td', {}, n ? n + '일' : ''), h('td', {}, link('#care/set/' + id, '맞춤 정하기', 'btn plain small'), ' ', n ? link('#care/log/' + id, '기록 보기', 'btn plain small') : '')); })))),
      h('h2', {}, '2. 주제 여섯 가지'), h('p', {}, '차례대로 하지 않아도 됩니다. 학생의 생활에 가장 급한 것부터 고르세요. 한 주제를 여러 날 되풀이합니다.'), h('ul', { class: 'cgrid c3' }, CARE.map((x, i) => h('li', {}, h('div', { class: 'ctopic' }, art(x.pic), h('b', {}, x.t), h('p', {}, x.key), link('#care/guide/' + i, '수업 안내', 'btn small'), ' ', link('#care/print/' + i, '그림 카드 인쇄', 'btn plain small'))))),
      h('h2', {}, '3. 수준 고르기'), h('div', { class: 'cscroll', tabindex: '0', role: 'region', 'aria-label': '수준 고르기 표' }, h('table', {}, h('thead', {}, h('tr', {}, ['수준', '이런 학생에게', '하는 일'].map(x => h('th', {}, x)))), h('tbody', {}, [['눌러 보기', '그림 하나에 눈길을 주거나 손을 뻗는 것부터 배우는 학생', '큰 그림을 누르면 소리와 그림이 바뀝니다. 고르기는 없습니다.'], ['고르기', '그림 두세 개 가운데 하나를 가리킬 수 있는 학생', '짧은 물음을 듣고 그림을 고릅니다.'], ['생활에서 해 보기', '고르기를 거의 혼자 하는 학생', '실제 장면에서 할 일을 차례로 고릅니다.'], ['화면에서 해 보기', '휴대폰이나 태블릿을 스스로 쓰기 시작한 학생', '진짜처럼 생긴 연습 화면에서 닫기, 거절하기, 화면 끄기, 어른에게 보이기를 직접 누릅니다. 인터넷이나 진짜 AI에는 이어지지 않습니다.']].map(r => h('tr', {}, h('th', {}, r[0], r[0] === LEV[4] ? [' ', NEW()] : ''), h('td', {}, r[1]), h('td', {}, r[2])))))),
      h('h2', {}, '어린이와 청소년 ', NEW()), h('p', {}, '배우는 내용은 같고 그림과 상황이 나이에 맞게 바뀝니다. 중·고등학생에게는 맞춤 정하기에서 “청소년”을 골라 주세요. 아르바이트, 주문 기계, 대화방처럼 그 나이에 겪는 일이 나옵니다.'),
      h('h2', {}, '4. 도움이 나오는 차례'), h('ol', {}, ['기다립니다. 기다리는 시간은 학생마다 정합니다.', '말로 힌트를 줍니다.', '보기가 셋이면 하나를 줄입니다.', '맞는 그림을 보여 주고 함께 누릅니다.'].map(x => h('li', {}, x))), h('p', {}, '학생이 “도와주세요”를 누르면 기다리지 않고 바로 다음 도움이 나옵니다. 틀려도 틀렸다는 소리나 표시는 나오지 않습니다. 손을 잡고 도와주셨다면 맞힌 뒤에 나오는 “손을 잡고 도왔어요”를 눌러 주세요. 그래야 기록이 정확합니다.'),
      h('h2', {}, '5. 여럿이 차례로 하기 ', NEW()), h('p', {}, '화면 하나로 두 명에서 여섯 명이 돌아가며 합니다. 학생마다 자기 수준의 문제가 나옵니다.'), h('p', {}, link('#care/turn', '차례로 함께 하기', 'btn small')),
      h('h2', {}, '6. 우리 반 사진 카드 ', NEW()), h('p', {}, '교실의 진짜 태블릿이나 컵을 찍어 넣으면 문제와 인쇄 카드에 그 사진이 나옵니다. 사진은 이 기기에만 남습니다.'), h('p', {}, link('#care/pics', '우리 반 사진 넣기', 'btn small')),
      h('h2', {}, '7. 누르기 어려운 학생에게 ', NEW()), h('p', {}, '“나에게 맞게”에서 두 가지를 고를 수 있습니다. “머무르면 눌리기”는 마우스나 눈으로 움직이는 기기를 단추 위에 잠깐 두면 눌립니다. “단추 하나로 하기”는 비추는 테두리를 보고 스위치 하나로 고릅니다.'), h('p', {}, Fit.button('small view'))), '');
  }
  // 학생 맞춤
  function setting(id) {
    const c = conf(id), O = [['나이에 맞는 모습', 'age', [['k', '어린이'], ['t', '청소년']], '그림 속 사람과 문제의 상황이 바뀝니다. 어려운 정도는 아래 수준에서 따로 정합니다.', 1], ['수준', 'lv', LEV.slice(1).map((x, i) => [i + 1, x]), '한 단계 낮은 데서 시작해 성공을 먼저 겪게 해 주세요. 화면에서 해 보기는 휴대폰처럼 생긴 연습 화면입니다.', 1], ['보기 수', 'n', [[2, '두 개'], [3, '세 개']], '두 개면 짐작으로도 절반은 맞습니다. 익숙해지면 세 개로 늘리세요.'], ['가르치는 방법', 'mode', [['first', '처음 배우기'], ['solo', '혼자 해 보기']], '처음 배우기는 앞 절반에서 답을 먼저 보여 줍니다. 혼자 해 보기는 기다린 뒤에 돕습니다. 고르기에서 처음 배우기는 여덟 문제만 되풀이하고, 혼자 해 보기는 모든 문제에서 날마다 다르게 냅니다. 도움받은 문제는 다시 나옵니다.'], ['기다리는 시간', 'w', [[5, '5초'], [10, '10초'], [20, '20초'], [0, '저절로 돕지 않기']], '반응이 느린 학생에게는 길게 주세요. 단추 하나로 하기를 켜면 저절로 더 기다립니다.'], ['한 번에 하는 양', 'cnt', [[4, '짧게'], [8, '길게']], '짧게는 3~4번, 길게는 6~9번입니다. 화면에서 해 보기는 늘 4번입니다.'], ['보여 주기 그림', 'story', [[1, '먼저 보기'], [0, '건너뛰기']], '그림 네 장으로 오늘 배울 것을 먼저 봅니다.'], ['소리로 읽기', 'voice', [[1, '켜기'], [0, '끄기']], '물음과 보기를 차례로 읽습니다. 이 기기의 한국어 목소리를 씁니다. 소리에 예민한 학생은 꺼 주세요.'], ['오늘 할 주제', 'today', [[-1, '학생이 고르기'], ...CARE.map((x, i) => [i, x.t])], '정해 두면 “지금, 다음” 그림이 나옵니다.']];
    const box = h('div', { class: 'csets' }), draw = () => box.replaceChildren(...O.map(([t, k, L, tip, nw]) => h('div', { role: 'group', 'aria-label': t }, h('h2', {}, t, nw ? [' ', NEW()] : ''), h('div', { class: 'row' }, L.map(([v, n]) => h('button', { 'data-c': k + v, 'aria-pressed': String(c[k] === v), onclick: () => { c[k] = v; D.st[id] = { ...c }; save(); draw(); box.querySelector(`[data-c="${k + v}"]`).focus(); } }, n))), h('p', { class: 'quiet' }, tip)))); draw();
    show(`${WHO[id]} 맞춤`, top(link('#care/t', '선생님 화면')), main(h('div', { class: 'chead' }, art('plain ' + id), h('h1', {}, `${WHO[id]} 맞춤 정하기`)), box, h('p', {}, '글자 크기, 또렷한 색, 스위치 하나로 하기, 머무르면 눌리기는 위쪽의 “나에게 맞게”에서 정합니다. 그 설정은 이 기기를 쓰는 모두에게 적용됩니다.'), h('div', { class: 'row' }, link('#care/s/' + id, '학생 화면 열기', 'btn'), link('#care/log/' + id, '기록 보기', 'btn plain'))), '');
  }
  const WHERE = ['교실', '학교 안 다른 곳', '집', '바깥'], SEEN = ['혼자 했어요', '말해 주니 했어요', '함께 했어요', '그럴 일이 없었어요'];
  const seen = id => (Array.isArray(D.obs) ? D.obs : []).filter(o => o.s === id && CARE[o.t] && SEEN[o.h] && WHERE[o.w]), md = d => { const x = new Date(d); return `${x.getMonth() + 1}월 ${x.getDate()}일`; };
  // 성장 그림: 도움 없이 한 만큼. 처음 배우기는 앞 절반을 보여 주고 하니 빈 막대로 나누어 그린다
  function grow(S) {
    const L = S.slice(-8), w = 74, H = 150, W = Math.max(300, L.length * w + 20), e = h('div', { class: 'cgrow cscroll', tabindex: '0', role: 'region', 'aria-label': '성장 그림' });
    const bar = (x, i) => { const p = Math.round(rate(x) * 100), y = p / 100 * H, X = 10 + i * w; return `<rect x="${X + 13}" y="${30 + H - y}" width="48" height="${Math.max(y, 2)}" rx="5" class="${x.m === 'first' ? 'gf' : 'gs'}"/><text x="${X + 37}" y="${24 + H - y}" text-anchor="middle" class="gn">${p}%</text><text x="${X + 37}" y="${H + 52}" text-anchor="middle" class="gd">${md(x.d)}</text>`; };
    e.innerHTML = `<svg viewBox="0 0 ${W} ${H + 62}" width="${W}" role="img" aria-label="도움 없이 한 만큼: ${L.map(x => md(x.d) + ' ' + Math.round(rate(x) * 100) + '%').join(', ')}"><path d="M6 ${30 + H * .2}H${W - 6}" class="gl"/>${L.map(bar).join('')}<path d="M6 ${30 + H}H${W - 6}" class="gb"/></svg>`; requestAnimationFrame(() => { e.scrollLeft = e.scrollWidth; }); /* 좁은 화면에서는 최근 것부터 보인다 */ return h('div', {}, h('p', { class: 'cgkey' }, h('b', {}, '도움 없이 한 만큼'), h('span', {}, h('i', { class: 'gs' }), ' 혼자 해 보기'), h('span', {}, h('i', { class: 'gf' }), ' 처음 배우기'), h('span', {}, h('i', { class: 'gl' }), ' 기준 80%')), e);
  }
  // 다음에 할 일 제안: 마지막에 한 주제와 수준을 본다. 정하는 것은 선생님이다
  function advise(id) {
    const L = D.log.filter(l => l.s === id && CARE[l.t] && l.at.length); if (!L.length) return ''; const c = conf(id), z = L[L.length - 1], S = L.filter(x => x.t === z.t && x.l === z.l), E = S.slice(-2), two = E.length === 2, n = `“${CARE[z.t].t}”`, J = (a, b) => n + ((CARE[z.t].t.charCodeAt(CARE[z.t].t.length - 1) - 44032) % 28 ? a : b), O = seen(id).filter(o => o.t === z.t && o.h < 3), at = new Set(O.filter(o => o.h === 0).map(o => o.w)).size;
    if (S.slice(-3).filter(x => x.end || x.rest > 1).length > 1) return `${n}에서 쉬거나 그만한 날이 잦았습니다. 양을 “짧게”로 하거나 한 단계 낮은 수준으로 바꾸어, 성공으로 마치게 해 보세요. 그날의 몸 상태나 둘레의 소리도 함께 살펴 주세요.`;
    if (reached(id, z.t, z.l)) { if (z.l === 1) return `${n} 눌러 보기는 기준에 닿았습니다. 고르기로 넘어가 보세요.`; if (z.l === 2 && c.n === 2) return `${n} 고르기는 기준에 닿았습니다. 보기를 세 개로 늘려 보세요.`;
      if (at > 1) return `${J('은', '는')} 생활의 여러 곳에서도 혼자 했습니다. 다음 주제로 넘어가고, 이 주제는 한 달에 한두 번 다시 살펴보세요.`; if (at === 1) return `${J('을', '를')} 생활 한 곳에서 혼자 했습니다. 다른 곳에서도, 다른 사람과도 하는지 살펴보세요.`; if (z.l === 2) return `${n} 고르기는 기준에 닿았습니다. 생활에서 해 보기로 넘어가고, 진짜 생활에서도 하는지 살펴보세요.`;
      return `${J('은', '는')} 화면에서 거의 혼자 합니다. 화면 연습을 늘리기보다 생활에서 살펴볼 때입니다.`; }
    if (two && E.every(x => x.m === 'first' && x.at.length > 2 && x.at.slice(Math.ceil(x.n / 2)).length && x.at.slice(Math.ceil(x.n / 2)).every(v => v === 0))) return `${n}에서 보여 준 뒤에는 두 번 이어서 혼자 했습니다. 가르치는 방법을 “혼자 해 보기”로 바꾸어 보세요.`;
    if (two && E.every(x => x.m !== 'first' && rate(x) < .4)) return `${n}에서 도움이 많이 필요했습니다. ${z.l === 2 && c.n === 3 ? '보기를 두 개로 줄이거나 ' : z.l > 1 ? '한 단계 낮은 수준으로 하거나 ' : ''}“처음 배우기”로 돌아가 보세요. 기다리는 시간을 늘리는 것도 방법입니다.`;
    if (S.length < 3) return `${n} 기록이 아직 적습니다. 지금 맞춤 그대로 며칠 더 해 보세요.`; if (z.m !== 'first' && rate(z) >= .8) return `${J('을', '를')} 이번에는 거의 혼자 했습니다. 다른 날에도 그런지 한 번 더 보세요.`; return `${J('을', '를')} 지금 맞춤 그대로 이어 가세요. 조금씩 여러 날 하는 편이 좋습니다.`;
  }
  // 생활에서 본 것: 주제와 곳을 고르고 단추 하나를 누르면 적힌다
  function life(id) {
    const last = [...D.log].reverse().find(l => l.s === id && CARE[l.t]), P = { t: last ? last.t : 0, w: 0 }, box = h('div', { class: 'clife' }); let note = '';
    const pickBy = (n, k, L) => h('div', { role: 'group', 'aria-label': n }, h('b', {}, n), h('div', { class: 'row' }, L.map((x, i) => h('button', { class: 'small', 'data-c': k + i, 'aria-pressed': String(P[k] === i), onclick: () => { P[k] = i; note = ''; draw(k + i); } }, x))));
    const draw = f => { const A = advise(id), O = seen(id).slice(-10).reverse(); box.replaceChildren(A ? h('div', { class: 'cadv' }, h('b', {}, '다음에 할 일 제안'), h('p', {}, A), h('small', {}, '기록만 보고 드리는 제안입니다. 학생을 아시는 선생님이 정해 주세요.')) : '', h('section', { class: 'cseen' }, h('h2', {}, '생활에서 본 것 ', NEW()), h('div', { class: 'noprint' }, h('p', {}, '진짜 배움은 생활에서 보입니다. 본 날에 한 번만 눌러 주세요.'), pickBy('무엇을', 't', CARE.map(x => x.t)), pickBy('어디에서', 'w', WHERE), h('div', { role: 'group', 'aria-label': '어떻게 했나요' }, h('b', {}, '어떻게 했나요'), h('div', { class: 'row' }, SEEN.map((x, i) => h('button', { 'data-c': 'h' + i, onclick: () => { if (!Array.isArray(D.obs)) D.obs = []; D.obs.push({ s: id, t: P.t, w: P.w, h: i, d: Date.now() }); save(); note = `적었습니다: ${CARE[P.t].t}, ${WHERE[P.w]}, ${x}`; draw('h' + i); } }, x)))), h('p', { class: 'cnote', role: 'status' }, note)),
      O.length ? h('div', { class: 'cscroll', tabindex: '0', role: 'region', 'aria-label': '생활에서 본 것 표' }, h('table', {}, h('thead', {}, h('tr', {}, ['날짜', '무엇을', '어디에서', '어떻게', ''].map(x => h('th', {}, x)))), h('tbody', {}, O.map(o => h('tr', {}, h('th', {}, day(o.d)), h('td', {}, CARE[o.t].t), h('td', {}, WHERE[o.w]), h('td', {}, SEEN[o.h]), h('td', { class: 'noprint' }, h('button', { class: 'small', 'aria-label': `${day(o.d)} ${CARE[o.t].t} 지우기`, onclick: () => { D.obs = D.obs.filter(x => x !== o); save(); note = '한 줄을 지웠습니다.'; draw('h0'); } }, '지우기'))))))) : h('p', { class: 'quiet' }, '아직 적은 것이 없습니다.'))); if (f) box.querySelector(`[data-c="${f}"]`)?.focus({ preventScroll: true }); };
    draw(); return box;
  }
  // 기록: 시도 하나하나를 어떤 도움으로 했는지 보여 준다
  function log(id) {
    const L = D.log.filter(l => l.s === id && CARE[l.t] && l.at.length), G = [...new Set(L.map(l => l.t + '-' + l.l))].sort();
    const csv = () => { const R = [['그림', '날짜', '주제', '모습', '수준', '가르친 방법', '혼자', '말 힌트', '보기 줄이기', '시범', '어른이 함께', '한 수', '쉬기', '도중에 그만둠'], ...L.map(l => [WHO[id], day(l.d), CARE[l.t].t, l.a === 't' ? '청소년' : '어린이', LEV[l.l], l.m === 'first' ? '처음 배우기' : '혼자 해 보기', ...HELP.map((_, i) => l.at.filter(x => x === i).length), l.at.length, l.rest, l.end ? '예' : '']), ...(seen(id).length ? [[], ['생활에서 본 것'], ['그림', '날짜', '주제', '어디에서', '어떻게'], ...seen(id).map(o => [WHO[id], day(o.d), CARE[o.t].t, WHERE[o.w], SEEN[o.h]])] : [])], u = URL.createObjectURL(new Blob(['\ufeff' + R.map(r => r.join(',')).join('\r\n')], { type: 'text/csv' })); h('a', { href: u, download: `차근차근-${WHO[id]}.csv` }).click(); setTimeout(() => URL.revokeObjectURL(u), 2000); };
    let sure = false; const wipe = h('button', { class: 'small', onclick: () => { if (!sure) { sure = true; wipe.textContent = '정말 지우기 (되돌릴 수 없습니다)'; return; } D.log = D.log.filter(l => l.s !== id); D.obs = (Array.isArray(D.obs) ? D.obs : []).filter(o => o.s !== id); if (D.grp && Array.isArray(D.grp.who)) D.grp.who = D.grp.who.filter(x => x !== id); delete D.st[id]; save(); location.hash = '#care/t'; } }, '이 그림의 기록 지우기');
    show(`${WHO[id]} 기록`, top(link('#care/t', '선생님 화면'), link('#care/set/' + id, '맞춤')), main(h('div', { class: 'chead' }, art('plain ' + id), h('h1', {}, `${WHO[id]} 기록`)), life(id),
      !L.length ? h('p', {}, '아직 연습한 기록이 없습니다.') : [h('p', { class: 'ckeyrow' }, HELP.map((x, i) => h('span', {}, h('i', { class: 'cm m' + i }, MARK[i]), ' ' + x))), G.map(g => { const [t, l] = g.split('-').map(Number), S = L.filter(x => x.t === t && x.l === l), ok = reached(id, t, l);
        return h('section', { class: 'clog' }, h('h2', {}, `${CARE[t].t}: ${LEV[l]}`), S.length > 1 ? grow(S) : '', h('div', { class: 'cscroll', tabindex: '0', role: 'region', 'aria-label': '연습 기록 표' }, h('table', {}, h('thead', {}, h('tr', {}, ['날짜', '한 번 한 번', '혼자 한 수', '방법'].map(x => h('th', {}, x)))), h('tbody', {}, S.slice(-12).map(x => h('tr', {}, h('th', {}, day(x.d)), h('td', {}, h('span', { class: 'cms', role: 'img', 'aria-label': x.at.map(v => HELP[v]).join(', ') }, x.at.map(v => h('i', { class: 'cm m' + v }, MARK[v])))), h('td', {}, `${x.at.length}번 가운데 ${solo(x)}번`), h('td', {}, (x.m === 'first' ? '처음 배우기' : '혼자 해 보기') + (x.g ? ', 여럿이 함께' : '') + (x.end ? ', 도중에 그만둠' : '') + (x.rest ? `, 쉬기 ${x.rest}번` : ''))))))),
          h('p', { class: ok ? 'cok' : 'quiet' }, ok ? (l === 1 ? '기준에 닿았습니다. 다른 기기나 다른 그림에서도 누르는지 보고, 고르기로 넘어가 보세요.' : l === 2 ? '기준에 닿았습니다. 보기를 셋으로 늘리거나 생활에서 해 보기로 넘어가 보세요.' : l === 3 ? '기준에 닿았습니다. 휴대폰을 쓰는 학생이면 화면에서 해 보기로 넘어가고, 진짜 생활에서도 하는지 살펴보세요.' : '기준에 닿았습니다. 이제 학생의 진짜 기기에서도 멈추고 보여 주는지 곁에서 살펴보세요.') : '기준: “혼자 해 보기”로 서로 다른 날 두 번 이어서, 열에 여덟은 도움 없이. 학생에게 맞게 바꾸어 보셔도 됩니다.'),
          h('details', {}, h('summary', {}, '개별화교육계획 목표 문장 보기'), h('p', {}, `${l === 1 ? '큰 그림 하나를 보여 주면' : l === 2 ? `그림 ${conf(id).n === 3 ? '세' : '두'} 개와 짧은 물음을 주면` : l === 3 ? '생활 장면을 그림으로 주면' : '휴대폰 모양의 연습 화면을 주면'}, ${CARE[t].goal[l - 1]}. 열 번 가운데 여덟 번 이상을 도움 없이 하며, 서로 다른 날 두 번 이어서 보인다.`))); }),
        h('div', { class: 'row noprint' }, h('button', { onclick: () => print() }, '기록 인쇄하기'), h('button', { onclick: csv }, '표 파일로 저장하기'), wipe), h('p', { class: 'quiet' }, '표와 성장 그림은 화면에서 누른 것만 담습니다. 종이에 적고 싶으시면 그림 카드 인쇄에 관찰 기록표가 있습니다.')]), '');
  }
  // 수업 안내
  const guide = i => { const d = CARE[i]; show(`${d.t} 수업 안내`, top(link('#care/t', '선생님 화면'), link('#care/print/' + i, '그림 카드 인쇄')), main(h('div', { class: 'chead' }, art(d.pic), h('h1', {}, d.t)), h('p', { class: 'ckey' }, d.key),
    h('h2', {}, '이번 목표 (학생에게 맞는 것 하나)'), h('ol', {}, d.goal.map((g, j) => h('li', {}, h('b', {}, LEV[j + 1] + ': '), g))),
    h('h2', {}, '한 시간 흐름 (15~20분)'), h('ol', {}, ['지금 할 것과 다음에 할 것을 그림으로 보여 줍니다. (1분)', '보여 주기 그림 네 장을 함께 봅니다. 핵심말을 같은 말로 되풀이합니다. (3분)', '화면에서 연습합니다. 물은 뒤에는 정한 시간만큼 말없이 기다립니다. (5~8분)', '그림 카드나 진짜 물건으로 한 번 더 합니다. (5분)', '쉬기로 마칩니다. 한 것을 구체적으로 말해 줍니다. “멈췄구나.” (1분)'].map(x => h('li', {}, x))), h('p', {}, '짧게 여러 날 하는 편이 좋습니다. 힘들어하면 바로 쉬고, 한 번 성공한 것으로 마칩니다.'),
    h('h2', {}, '진짜 생활에서 연습할 때'), h('ul', {}, d.real.map(x => h('li', {}, x))), h('h2', {}, '자주 있는 어려움과 도움'), h('dl', { class: 'chard' }, d.hard.map(([a, b]) => [h('dt', {}, a), h('dd', {}, b)])),
    h('h2', {}, '대답하는 방법'), h('p', {}, '누르기, 가리키기, 눈으로 보기, 말하기, 의사소통 기기, 카드 건네기 모두 대답입니다. 학생이 눈이나 손짓으로 고르면 선생님이 대신 눌러 주시고, 이때는 “손을 잡고 도왔어요”를 누르지 않습니다.'),
    h('h2', {}, '집에 보내는 말'), h('p', { class: 'chome' }, d.home)), ''); };
  // 인쇄
  const TALKP = [['class adult say:네', '도와주세요'], ['room chair', '쉬고 싶어요'], ['plain speaker', '다시 말해 주세요'], ['plain say:네', '네'], ['plain say:아니요', '아니요'], ['plain say:몰라요', '모르겠어요'], ['plain heart', '좋아요'], ['plain hand', '싫어요'], ['plain stop', '멈춰요'], ['plain off', '꺼 주세요'], ['plain adult', '같이 봐 주세요'], ['plain say:다_했어요', '다 했어요']];
  const cards = L => h('div', { class: 'cprint' }, L.map(([p, t]) => h('div', {}, card(p, t), h('b', {}, t)))), printTop = (...a) => [top(link('#care/t', '선생님 화면'), ...a)], pbtn = () => h('p', { class: 'noprint' }, h('button', { class: 'main', onclick: () => print() }, '인쇄하기'));
  const boardP = () => show('의사소통판', printTop(), main(h('div', { class: 'noprint' }, h('h1', {}, '의사소통판'), h('p', {}, '말 대신 그림을 가리켜 뜻을 전합니다. 두꺼운 종이에 인쇄해 책상에 붙이거나, 한 칸씩 오려 고리에 끼워 씁니다. 화면에서 누르면 소리가 납니다.'), h('p', {}, link('#care/pics', '우리 반 사진 넣기', 'btn plain small')), pbtn()), h('div', { class: 'cprint' }, TALKP.map(([p, t]) => h('button', { onclick: () => Fit.speak(t) }, card(p, t), h('b', {}, t))), PH.own.map(x => h('button', { onclick: () => Fit.speak(x.n) }, photo(x.p), h('b', {}, x.n))))), '');
  const printP = i => { const d = CARE[i], pick = teen ? d.pool.t : d.pick, seen = new Set(), W = [...pick.slice(0, 8).map(x => x[2]), ...(teen ? d.lifeT : d.life).flatMap(l => l.s.map(x => x[2])), ...d.press.map(x => [x[0], x[1]]), ...pick.flatMap(x => x[3])].filter(x => !seen.has(x[1]) && !seen.has(x[0]) && seen.add(x[1]) && seen.add(x[0])).slice(0, 12);
    show(`${d.t} 그림 카드`, printTop(link('#care/guide/' + i, '수업 안내')), main(h('div', { class: 'noprint' }, h('h1', {}, `${d.t}: 인쇄 자료`), h('p', {}, '세 쪽입니다. 보여 주기 그림, 오려 쓰는 그림 카드, 관찰 기록표와 집에 보내는 말입니다.'), h('p', {}, link(`#care/print/${i}${teen ? '' : '/teen'}`, teen ? '어린이 그림으로 바꾸기' : '청소년 그림으로 바꾸기', 'btn plain small')), pbtn()),
      h('section', { class: 'csheet' }, h('h2', {}, d.t), h('ol', { class: 'cstory' }, d.story.map(([p, t]) => h('li', {}, art(p), h('b', {}, t)))), h('p', { class: 'ckey' }, d.key)), h('section', { class: 'csheet' }, h('h2', {}, '그림 카드'), cards(W)),
      h('section', { class: 'csheet' }, h('h2', {}, '생활에서 관찰하기'), h('p', {}, '혼자 ●, 말 힌트 말, 보기 줄이기 줄, 시범 시, 어른이 함께 함'), h('table', { class: 'cobs' }, h('thead', {}, h('tr', {}, ['날짜', '어디에서', '무슨 일이 있었나', '도움'].map(x => h('th', {}, x)))), h('tbody', {}, [...Array(7)].map(() => h('tr', {}, [0, 1, 2, 3].map(() => h('td', {})))))), h('h2', {}, '집에 보내는 말'), h('p', { class: 'chome' }, '요즘 “' + d.key + '”를 배우고 있습니다. ' + d.home))), ''); };

  return () => { stop(); const [, a, b, x] = decodeURIComponent(location.hash.slice(1)).split('/'), who = Object.hasOwn(WHO, b || ''), i = +b; teen = a === 'print' ? x === 'teen' : who && (a === 's' || a === 'go') && conf(b).age === 't';
    if (a === 't') return teacher(); if (a === 'board') return boardP(); if (a === 'pics') return pics(); if (a === 'turn') return b === 'go' ? group() : turnSet(); if (a === 'guide' && CARE[i]) return guide(i); if (a === 'print' && CARE[i]) return printP(i);
    if (who && a === 's') return board(b); if (who && a === 'set') return setting(b); if (who && a === 'log') return log(b); if (who && a === 'go' && CARE[+x]) return run(b, +x); return start(); };
};

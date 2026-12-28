// 나에게 맞게: 글자 크기, 읽어 주기, 색, 움직임, 단추 하나로 하기. 누구나 고르고 이 기기에만 남는다. 장애 이름은 묻지 않는다
// 수업 기록(gyaut-course-1)과 따로 둔다: 기록을 지우거나 옮겨도 이 설정은 그대로다
const Fit = (() => {
  const KEY = 'gyaut-fit-1', R = document.documentElement, S = { fs: 0, rate: .9, auto: 0, clear: 0, calm: 0, mute: 0, scan: 0, walk: 0, easy: 0, dwell: 0 };
  const OPT = [['글자 크기', 'fs', [['보통', 0], ['크게', 1], ['아주 크게', 2]]], ['읽어 주는 빠르기', 'rate', [['느리게', .65], ['보통', .9]]], ['화면이 바뀌면 저절로 읽기', 'auto', [['끄기', 0], ['켜기', 1]]], ['또렷한 색', 'clear', [['끄기', 0], ['켜기', 1]]], ['움직임 줄이기', 'calm', [['끄기', 0], ['켜기', 1]]], ['놀이 소리', 'mute', [['켜기', 0], ['끄기', 1]]], ['쉬운 길 먼저 보기', 'easy', [['끄기', 0], ['켜기', 1]], '짧은 글과 그림으로 해요. 모든 학교급에 있어요.'], ['마을 놀이', 'walk', [['걸어서 하기', 0], ['번호 단추로 하기', 1]], '걷지 않고, 아래에 나온 번호 단추를 골라요.'], ['단추 하나로 하기', 'scan', [['끄기', 0], ['천천히', 5000], ['보통', 3000]], '주황 테두리가 옮겨 다녀요. 스페이스 키를 누르면 골라져요. 마을 놀이도 돼요.'], ['머무르면 눌리기', 'dwell', [['끄기', 0], ['1.5초', 1500], ['2.5초', 2500]], '마우스나 눈으로 움직이는 기기를 단추 위에 가만히 두면 눌려요. 마을 놀이는 번호 단추로 해요.']];
  try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; for (const [, k, L] of OPT) if (L.some(x => x[1] === o[k])) S[k] = o[k]; } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }, still = () => !!S.calm || matchMedia('(prefers-reduced-motion:reduce)').matches;
  // 읽어 주기: 긴 글은 문장마다 끊어 이어 읽는다
  const hush = () => { try { speechSynthesis.cancel(); } catch {} };
  const speak = t => { hush(); try { const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('ko')); for (const s of String(t).split(/(?<=[.?!])\s+|\n+/)) { if (!/[가-힣A-Za-z0-9]/.test(s)) continue; const u = new SpeechSynthesisUtterance(s); u.lang = 'ko-KR'; u.rate = S.rate; if (v) u.voice = v; speechSynthesis.speak(u); } } catch {} };
  const seenBy = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  // 지금 화면의 글을 위에서부터 모은다. 읽어 주기 단추와 화면 이동 줄은 뺀다
  const BLOCK = 'h1,h2,h3,h4,p,li,dt,dd,summary,label,td,th,figcaption,button,a.btn';
  const pageText = () => { const box = document.querySelector('.g3aim,.g3note,.g3paper,.inn') || document.querySelector('#app main'); if (!box) return ''; return [...box.querySelectorAll(BLOCK)].filter(e => seenBy(e) && !e.closest('.read,.steps,.dots6,.eyes,.bag,.g3,.edo') && !e.querySelector(BLOCK)).map(e => e.innerText.replace(/[✓×▶]/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean).map(t => /[.?!”]$/.test(t) ? t : t + '.').join(' '); };
  // 단추 하나로 하기: 누를 수 있는 것을 차례로 비추고, 스페이스나 엔터로 고른다
  let T, cur = null, typed = 0; addEventListener('input', () => { typed = Date.now(); }, true); addEventListener('focusin', () => { typed = Date.now(); }, true); const typing = () => /^(TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.matches?.('input:not([type=checkbox]):not([type=radio])');
  const spots = () => { const box = document.querySelector('dialog[open]') || document.querySelector('.film') || document.querySelector('.g3aim,.g3note,.g3paper,.g3shot') || document.getElementById('app'), L = [...box.querySelectorAll('button:not(:disabled),a[href],summary,input[type=checkbox]')].filter(seenBy); const rank = e => e.closest('.top,.foot,.g3top') ? 9 : e.closest('.g3say.talk') ? 0 : e.closest('.g3list') ? 1 : 2; return L.filter(e => !e.closest('.aslist .g3act') || e.matches('.g3quick')).sort((a, b) => rank(a) - rank(b)); };
  const mark = e => { cur?.classList.remove('scan'); cur = e; if (e) { e.classList.add('scan'); e.scrollIntoView({ block: 'nearest' }); } };
  const beat = () => { clearInterval(T); if (!S.scan) return mark(null); T = setInterval(() => { if (document.hidden) return; if (typing()) { if (Date.now() - typed < 8000) return; document.activeElement.blur(); /* 받아 적기가 끝나면 다시 비춘다 */ } const L = spots(); if (L.length) mark(L[(L.indexOf(cur) + 1) % L.length]); }, S.scan); };
  const point = e => { if (S.scan && e) { mark(e); beat(); } };
  addEventListener('keydown', e => { if (!S.scan || (e.key !== ' ' && e.key !== 'Enter') || typing()) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return; if (!cur?.isConnected) { mark(spots()[0] || null); return; } const c = cur; c.click(); beat(); if (!c.isConnected) mark(spots()[0] || null); }, true);
  addEventListener('keyup', e => { if (S.scan && (e.key === ' ' || e.key === 'Enter') && !typing()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  // 머무르면 눌리기: 진짜로 움직여 들어온 단추만 센다. 화면이 바뀌어 저절로 밑에 온 단추나 방금 누른 단추는 이어서 눌리지 않는다
  const DW = 'button:not(:disabled),a[href],summary,input[type=checkbox],input[type=radio]'; let dw = null, dT, dO = 0, used = null, cool = 0, mx = -1, my = -1, cx = 0, cy = 0;
  const lift = () => { clearTimeout(dT); clearTimeout(dO); dO = 0; dw?.classList.remove('dwell'); dw = null; };
  const press = () => { const e = dw, u = document.elementFromPoint(cx, cy)?.closest(DW); lift(); if (!e?.isConnected || u !== e) return; used = e; cool = Date.now() + 1000; e.click(); };
  addEventListener('pointermove', e => { if (!S.dwell || e.pointerType === 'touch' || (e.screenX === mx && e.screenY === my)) return; mx = e.screenX; my = e.screenY; cx = e.clientX; cy = e.clientY; const t = e.target.closest?.(DW) || null; if (t !== used) used = null;
    if (t && t === dw) { clearTimeout(dO); dO = 0; return; } if (dw && !t) { dO ||= setTimeout(lift, 250); return; } // 손이나 눈이 살짝 벗어난 것은 봐준다
    lift(); if (!t || t === used) return; dw = t; const go = () => { t.style.setProperty('--dw', S.dwell + 'ms'); t.classList.add('dwell'); dT = setTimeout(press, S.dwell); }, rest = cool - Date.now(); rest > 0 ? dT = setTimeout(go, rest) : go(); } /* 방금 누른 뒤에는 잠깐 쉬었다가 재기 시작한다 */, { passive: true, capture: true });
  addEventListener('pointerdown', () => { lift(); cool = Date.now() + 1000; }, true); document.addEventListener('pointerleave', lift); addEventListener('blur', lift);
  const look = () => { if (!S.dwell) lift(); R.classList.toggle('fs1', S.fs === 1); R.classList.toggle('fs2', S.fs === 2); R.classList.toggle('clear', !!S.clear); R.classList.toggle('calm', !!S.calm); navH(); beat(); };
  const on = []; const set = (k, v) => { S[k] = v; keep(); look(); };
  function open() {
    if (document.querySelector('dialog.fitbox')) return; const back = document.activeElement, was = S.easy, box = h('dialog', { class: 'fitbox', 'aria-labelledby': 'fith' }), body = h('div', { class: 'fits' }), shut = () => box.close();
    const draw = () => body.replaceChildren(...OPT.map(([n, k, L, tip]) => h('div', { role: 'group', 'aria-label': n }, h('b', {}, n), h('div', { class: 'row' }, L.map(([t, v]) => h('button', { 'data-k': k + v, 'aria-pressed': String(S[k] === v), onclick: () => { set(k, v); draw(); const b = box.querySelector(`[data-k="${k + v}"]`); b.focus(); point(b); if (k === 'rate') speak('이 빠르기로 읽어 줄게요.'); } }, t))), tip ? h('small', {}, tip) : '')));
    draw(); box.append(h('h2', { id: 'fith' }, '나에게 맞게'), h('p', {}, '보기 편하고 하기 편하게 바꿔요. 이 기기에만 남아요.'), body, h('div', { class: 'row fitend' }, h('button', { class: 'main', onclick: shut }, '다 골랐어요'), h('button', { onclick: () => { for (const [, k, L] of OPT) S[k] = k === 'rate' ? .9 : L[0][1]; keep(); look(); draw(); } }, '처음대로')));
    box.addEventListener('close', () => { box.remove(); if (back?.isConnected) back.focus(); if (S.easy !== was) on.forEach(f => f()); }); document.body.append(box); box.showModal(); point(box.querySelector('button'));
  }
  const button = (c = 'small') => h('button', { class: c + ' fitbtn', onclick: open }, '나에게 맞게'), reader = () => h('button', { class: 'small read', onclick: () => { let busy = false; try { busy = speechSynthesis.speaking; } catch {} busy ? hush() : speak(pageText()); } }, h('span', {}, '화면 읽기'));
  // 화면이 바뀐 뒤 부른다. 켜 둔 사람에게만 저절로 읽는다
  const navH = () => { const m = document.querySelector('main.world.map'); R.style.setProperty('--nav', m ? m.offsetTop + 'px' : '0px'); }; addEventListener('resize', navH);
  let wait; const shown = t => { clearTimeout(wait); navH(); mark(null); beat(); if (S.auto) wait = setTimeout(() => speak(t || pageText()), 400); };
  look(); return { S, set, open, button, reader, speak, hush, shown, point, still, on: f => on.push(f), OPT, pageText };
})();

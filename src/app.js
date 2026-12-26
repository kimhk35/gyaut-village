// 화면. IMG 는 묶을 때 들어온다: { 이름: 그림 주소 }
(() => {
  const app = document.getElementById('app');
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (v === undefined || v === false) return;
      if (k === 'class') n.className = v; else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
    });
    kids.flat().forEach(c => c != null && c !== false && n.append(c)); return n;
  };
  const moa = p => el('img', { class: 'moa fade', src: IMG[p], alt: { moa: '고개를 갸웃하며 편지를 내미는 로봇 모아', 'moa-happy': '꽃을 들고 웃는 모아', 'moa-think': '턱을 짚고 생각하는 모아' }[p] });

  // 기록은 이 기기에만. 저장이 막혀 있어도 계속된다
  const KEY = 'gyaut-1'; let mem = { sound: true, done: {}, at: {} };
  try { mem = { ...mem, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };

  // 작은 소리: 나무 실로폰 같은 음과 아주 느린 배경음
  let ac, timer;
  const note = (f, t = 0, v = .05, len = 1.6) => {
    if (!mem.sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
    o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + len);
    o.connect(g).connect(ac.destination); o.start(s); o.stop(s + len + .05);
  };
  const SCALE = [261.6, 293.7, 329.6, 392, 440, 523.3];
  const wake = () => {
    if (!mem.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { return; }
    if (!timer) timer = setInterval(() => { if (document.hidden || (window.speechSynthesis && speechSynthesis.speaking)) return; note(SCALE[Math.random() * 6 | 0] / 2, 0, .022, 4); if (Math.random() < .5) note(SCALE[Math.random() * 6 | 0], .9, .012, 3.5); }, 3200);
  };
  const tap = () => note(392, 0, .035, .7), glad = () => { note(392, 0, .04); note(523.3, .16, .04); }, hum = () => note(293.7, 0, .035, 1.2);
  addEventListener('pointerdown', wake); addEventListener('keydown', wake);

  // 읽어 주기: 기기에 든 한국어 목소리를 쓴다
  const voice = () => { try { return speechSynthesis.getVoices().find(v => /^ko/i.test(v.lang)); } catch { return null; } };
  const hush = () => { try { speechSynthesis.cancel(); } catch {} };
  const read = t => { hush(); try { const v = voice(); if (!v) return; const u = new SpeechSynthesisUtterance(t.replace(/[“”『』‘’]/g, '')); u.voice = v; u.lang = 'ko-KR'; u.rate = .9; speechSynthesis.speak(u); } catch {} };

  const show = (node, focus) => { hush(); app.replaceChildren(node); scrollTo(0, 0); const f = node.querySelector(focus || 'h1,h2'); if (f) { if (f.tagName === 'H2') f.setAttribute('aria-level', '1'); f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } };
  const bar = (back, label) => {
    const s = el('button', { 'aria-pressed': String(mem.sound), onclick: () => { mem.sound = !mem.sound; save(); if (mem.sound) wake(); s.textContent = mem.sound ? '소리 끄기' : '소리 켜기'; s.setAttribute('aria-pressed', String(mem.sound)); } }, mem.sound ? '소리 끄기' : '소리 켜기');
    return el('nav', { class: 'top', 'aria-label': '이동' }, back && el('button', { class: 'back', onclick: () => { tap(); back(); } }, label), s);
  };
  const flower = c => `<svg viewBox="0 0 20 20" aria-hidden="true"><g fill="${c}"><circle cx="10" cy="5.4" r="3.6"/><circle cx="14.6" cy="8.8" r="3.6"/><circle cx="12.8" cy="14" r="3.6"/><circle cx="7.2" cy="14" r="3.6"/><circle cx="5.4" cy="8.8" r="3.6"/></g><circle cx="10" cy="10" r="2.6" fill="#fff6d8"/></svg>`;
  const COL = { seed: '#f0c566', sprout1: '#f2b5a0', sprout2: '#e59aa0', branch: '#b9c6ec', fruit: '#f5f0dc' };


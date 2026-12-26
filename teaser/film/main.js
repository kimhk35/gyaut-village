import { R, W, H, FPS, shoot } from './engine.js';
import { loadGlyphs } from './cast.js';
import { SPOTS } from './act1.js';
import { MAKE, FROM, MONT, LEN } from './act3.js';
import { cl, pr, io, out, inn, spring, rnd } from '../kit.js';
import { song } from './music.js';
const cv = document.getElementById('film'), g = cv.getContext('2d', { alpha: false }); cv.width = W; cv.height = H; const made = [], sc = i => made[i] || (made[i] = MAKE[i]());
const pick = t => { if (t >= 54 && t < 58) { let k = MONT.length - 1; while (t < MONT[k][0]) k--; return [sc(MONT[k][1]), MONT[k][2] - MONT[k][0]]; } let i = FROM.length - 1; while (t < FROM[i]) i--; return [sc(i), 0]; };
// 자막: 한 글자씩 흐릿한 빛에서 또렷해지고, 금빛 가루로 흩어진다
function say(t, s, a, b, o = {}) {
  if (t < a || t > b + .8) return; const y = o.y || 850, sz = o.size || 50; g.save(); g.font = `${sz}px Gowun`; g.textAlign = 'center'; g.textBaseline = 'middle'; const ch = [...s], ws = ch.map(c => g.measureText(c).width + sz * .07); let x = W / 2 - ws.reduce((p, q) => p + q, 0) / 2; const gs = o.gold ? s.indexOf(o.gold) : -1, ge = gs + (o.gold?.length || 0);
  ch.forEach((c, i) => {
    const k = out(cl((t - a - i * .035) / .55)), e = io(cl((t - b - i * .012) / .4)), cx = x + ws[i] / 2, al = k * (1 - e), G = i >= gs && i < ge; x += ws[i]; if (c === ' ') return;
    if (al > .004) { const bl = (1 - k) * 14 + e * 10; g.globalAlpha = al; g.filter = bl > .3 ? `blur(${bl.toFixed(1)}px)` : 'none'; g.shadowColor = G ? 'rgba(255,170,50,.95)' : 'rgba(0,0,0,.8)'; g.shadowBlur = G ? 26 : 16; g.fillStyle = G ? '#ffc65c' : '#fff6e4'; g.fillText(c, cx, y - (1 - k) * 6); g.fillText(c, cx, y - (1 - k) * 6); }
    if ((e > 0 && e < 1) || (k > 0 && k < .9)) { g.filter = 'none'; g.shadowBlur = 0; g.fillStyle = '#ffd98a'; for (let q = 0; q < 6; q++) { const z = i * 13 + q * 7, d = e > 0 ? e : 1 - k; g.globalAlpha = cl(e > 0 ? 1 - e : k * (1 - k) * 3) * .9; g.beginPath(); g.arc(cx + (rnd(z) - .5) * 70 * d + d * 24, y + (rnd(z + 1) - .5) * 60 * d - d * 10, .8 + rnd(z + 2) * 2, 0, 7); g.fill(); } }
  }); g.restore();
}
// 곳 이름: 번호 메달과 도톰한 글자
function badge(t, n, [, name, line, c], a, b) {
  if (t < a || t > b + .25) return; const k = spring(t, a, 1.9, .5), e = inn(cl((t - b) / .25)); g.save(); g.translate(130 - e * 700, 770);
  g.save(); g.scale(k, k); g.rotate((1 - k) * 2); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; const G = g.createLinearGradient(0, -50, 0, 50); G.addColorStop(0, '#fff6d8'); G.addColorStop(.5, c); G.addColorStop(1, '#7a4a18'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = 'rgba(24,18,44,.94)'; g.beginPath(); g.arc(0, 0, 39, 0, 7); g.fill(); g.fillStyle = c; g.font = '54px Jua'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 0, 4); g.restore();
  g.font = '82px Jua'; g.textBaseline = 'middle'; g.lineJoin = 'round'; let cx = 76; [...name].forEach((q, i) => { const u = spring(t, a + .08 + i * .035, 2.2, .45), w = g.measureText(q).width; g.save(); g.translate(cx + w / 2, -16 + (1 - u) * 60); g.scale(Math.max(.01, u), Math.max(.01, u)); g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.lineWidth = 16; g.strokeStyle = 'rgba(18,14,34,.92)'; for (let z = 8; z >= 0; z -= 2) { g.strokeText(q, 0, z); g.shadowBlur = 0; } const F = g.createLinearGradient(0, -41, 0, 41); F.addColorStop(0, '#fffdf2'); F.addColorStop(.5, c); F.addColorStop(1, '#fff3d0'); g.fillStyle = F; g.fillText(q, 0, 0); g.restore(); cx += w; });
  if (t > a + .3) { g.globalAlpha = cl((t - a - .3) / .3); g.textAlign = 'left'; g.font = '37px Jua'; g.lineWidth = 8; g.strokeStyle = 'rgba(18,14,34,.85)'; g.strokeText(line, 80, 48); g.fillStyle = '#fffaf0'; g.fillText(line, 80, 48); } g.restore();
}
function words(t) {
  say(t, '무엇이든 바로 대답하던 로봇에게', 1.0, 3.2); say(t, '어느 밤, 편지 한 통이 도착했다', 4.1, 6.3); say(t, '“정말일까?”', 8.6, 9.5, { gold: '정말일까?', size: 58 }); say(t, '처음으로, 고개를 갸웃했다', 10.1, 11.2, { gold: '갸웃' });
  SPOTS.forEach((s, i) => badge(t, i + 1, s, 22.35 + i * 4, 25.55 + i * 4)); say(t, '답은 AI가 빨라도', 50.7, 52.0); say(t, '갸웃은, 내가 먼저', 52.6, 53.7, { gold: '갸웃', size: 58 });
  say(t, '한 번 갸웃하는 순간, 세상이 달라진다', 61.3, 65, { gold: '갸웃', y: 868, size: 54 }); say(t, '유치원부터 고등학교까지, 함께 갸웃하는 AI 수업', 66.5, 71.2, { y: 300, size: 44 });
}
window.draw = (t, SUB = 24) => {
  t = cl(t, 0, LEN - 1e-3); const [s, d] = pick(t); shoot(() => s, t + d, SUB); g.filter = 'none'; g.globalAlpha = 1; g.drawImage(R.domElement, 0, 0);
  if (t >= 54 && t < 58) { const c = MONT.find(m => t >= m[0] && t < m[0] + .12); if (c) { g.fillStyle = `rgba(255,232,190,${.28 * (1 - (t - c[0]) / .12)})`; g.fillRect(0, 138, W, H - 276); } g.fillStyle = `rgba(255,238,200,${inn(pr(t, 57.35, .6))})`; g.fillRect(0, 0, W, H); } words(t);
};
window.shot = async (t, sub, q = .95) => { window.draw(t, sub); return new Promise(r => cv.toBlob(r, 'image/jpeg', q)); };
window.send = async (a, b, port, sub) => { for (let i = a; i < b; i++) await fetch(`/frame/${port}/${i}`, { method: 'POST', body: await window.shot(i / FPS, sub, .97) }); };
window.wav = async () => { const b = await song(LEN), n = b.length, d = new DataView(new ArrayBuffer(44 + n * 4)), s = (o, x) => [...x].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, 48000, true); d.setUint32(28, 192000, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); s(36, 'data'); d.setUint32(40, n * 4, true); const L = b.getChannelData(0), Q = b.getChannelData(1); let pk = 1e-6; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(Q[i])); const k = .89 / pk; for (let i = 0; i < n; i++) { d.setInt16(44 + i * 4, L[i] * k * 32767, true); d.setInt16(46 + i * 4, Q[i] * k * 32767, true); } await fetch('/wav', { method: 'POST', body: d.buffer }); return pk; };
await Promise.all([document.fonts.load('50px Jua', '갸웃'), document.fonts.load('50px Gowun', '갸웃'), loadGlyphs()]); window.ready = true;

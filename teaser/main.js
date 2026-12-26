// 그리기: 3D 장면 → 음영·종이결 후처리 → 글자·장면 전환(2D) → 한 장
import * as T from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { MAKE, CUTS, LEN, SPOTS } from './scenes.js';
import { C, cl, mix, pr, io, out, spring, rnd } from './kit.js';
import { song } from './music.js';
const W = 1920, H = 1080, cv = document.getElementById('film'), g = cv.getContext('2d', { alpha: false }); cv.width = W; cv.height = H;
const R = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.12;
const rt = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: 4 }), fx = new EffectComposer(R, rt), rp = new RenderPass(), ao = new GTAOPass(new T.Scene(), new T.PerspectiveCamera(), W, H); ao.updateGtaoMaterial({ radius: .55, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 16 }); ao.blendIntensity = .7;
const paper = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D tDiffuse;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.2);float p=n(u*vec2(960.,540.))*.5+n(u*vec2(330.,190.))*.5;c*=1.+(p-.5)*.035;vec2 v=u-.5;c*=1.-dot(v,v)*.26;gl_FragColor=vec4(c,1.);}' });
fx.addPass(rp); fx.addPass(ao); fx.addPass(new OutputPass()); fx.addPass(paper);
const made = [], scene = i => made[i] || (made[i] = MAKE[i]());

// ── 글자: 스티커처럼 흰 테두리를 두르고 한 글자씩 튀어 오른다
const INK = '#20343c';
function pop(t, s, x, y, size, o = {}) {
  const q = t - o.at; if (q < 0 || (o.end && t > o.end + .18)) return; const bye = o.end ? 1 - io(cl((t - o.end) / .18)) : 1;
  g.save(); g.font = `${size}px Jua`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const ch = [...s], ws = ch.map(c => g.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0); g.translate(x, y); g.rotate(o.rot || 0); g.scale(bye, bye);
  const pass = f => { let cx = -tot / 2; ch.forEach((c, i) => { const k = spring(q, i * (o.step ?? .032), 2.7, .34); if (k > .001) { g.save(); g.translate(cx + ws[i] / 2, (1 - k) * size * .7 + (o.wave ? Math.sin(t * 6.28 - i * .5) * size * .03 : 0)); g.rotate((1 - k) * (i % 2 ? .5 : -.5) + (o.tilts ? o.tilts(i, t) : 0)); g.scale(k, k); f(c, i); g.restore(); } cx += ws[i]; }); };
  if (o.edge !== 0) { g.lineWidth = size * (o.edge || .22); g.strokeStyle = 'rgba(32,52,60,.20)'; g.save(); g.translate(0, size * .055); pass(c => g.strokeText(c, 0, 0)); g.restore(); g.strokeStyle = o.stroke || '#fffaf0'; pass(c => g.strokeText(c, 0, 0)); }
  pass((c, i) => { g.fillStyle = typeof o.fill === 'function' ? o.fill(i) : o.fill || INK; g.fillText(c, 0, 0); }); g.restore();
}
function bubble(t, s, x, y, size, o) {
  const q = t - o.at; if (q < 0 || t > o.end + .15) return; const k = spring(q, 0, 2.8, .36) * (1 - io(cl((t - o.end) / .15))); if (k < .01) return; g.save(); g.font = `${size}px Jua`; const w = g.measureText(s).width + size * 1.1, h = size * 1.72, d = o.tail || -1; g.translate(x, y); g.rotate((o.rot || 0) + (1 - k) * .3); g.scale(k, k);
  const shape = () => { g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * .46); g.moveTo(d * w * .2 - 24, h / 2 - 8); g.quadraticCurveTo(d * w * .24, h * .72, d * w * .34, h * .84); g.quadraticCurveTo(d * w * .3 + 20, h * .6, d * w * .2 + 34, h / 2 - 8); }; g.fillStyle = 'rgba(32,52,60,.18)'; g.save(); g.translate(0, 10); shape(); g.fill(); g.restore(); g.fillStyle = o.bg || '#fffaf0'; shape(); g.fill(); g.fillStyle = o.fg || INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, size * .04); g.restore();
}
function tag(t, a, b, o) { // 집 이름표
  const q = t - o.at; if (q < 0 || t > o.end + .15) return; const k = spring(q, 0, 2.6, .4), e = io(cl((t - o.end) / .15)); g.save(); g.font = '104px Jua'; const w1 = g.measureText(a).width; g.font = '58px Jua'; const w2 = g.measureText(b).width, w = Math.max(w1, w2) + 130; g.translate(mix(-w, 110, k) - e * (w + 200), 800); g.fillStyle = 'rgba(32,52,60,.2)'; g.beginPath(); g.roundRect(0, 12, w, 220, 54); g.fill(); g.fillStyle = o.c; g.beginPath(); g.roundRect(0, 0, w, 220, 54); g.fill(); g.textBaseline = 'middle'; g.fillStyle = '#fffaf0'; g.font = '104px Jua'; g.fillText(a, 62, 82); g.font = '58px Jua'; g.fillText(b, 64, 170); g.restore();
}
const verb = (t, a, b, c) => { const s = spring(t, a, 2.4, .42), e = io(cl((t - b + .12) / .12)); if (t < a || t > b) return; g.save(); g.font = '112px Jua'; const w = g.measureText(c).width + 150; g.translate(W / 2, mix(1200, 935, s) + e * 260); g.rotate(-.018); g.fillStyle = 'rgba(32,52,60,.2)'; g.beginPath(); g.roundRect(-w / 2, -82, w, 188, 90); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.roundRect(-w / 2, -94, w, 188, 90); g.fill(); g.restore(); pop(t, c, W / 2, mix(1200, 939, s) + e * 260, 112, { at: a + .04, edge: 0, step: .025, rot: -.018 }); };

// ── 장면 전환: 색 덩어리가 박자에 맞춰 덮었다가 걷힌다. a 에 완전히 덮인다
const WIPE = [[4, 'round', C.gold], [10, 'round', '#5fbde0'], [18, 'tilt', '#5aa57f'], [20, 'tilt', '#8a7fcb'], [22, 'drop', '#2f6d80'], [24, 'round', '#eeb54a'], [26, 'tilt', '#f09a92'], [28, 'drop', '#57b6dc'], [30, 'round', '#9ccf72'], [36, 'tilt', '#2c7387'], [40, 'round', '#fffaf0']];
function wipes(t) { WIPE.forEach(([a, kind, c]) => { const q = t - a, d = .22; if (q < -d || q > d) return; const L = [[c, 0], ['#fffaf0', .05]]; g.save();
  L.reverse().forEach(([col, lag]) => { const k = q < 0 ? io(cl((q + d - lag * .4) / (d - lag * .4))) : 1, u = q < 0 ? 0 : io(cl((q + (col === c ? 0 : -lag * .4)) / (d - lag * .4))); g.fillStyle = col; g.beginPath();
    if (kind === 'round') { const M = 1140; if (q < 0) g.arc(W / 2, H / 2, k * M, 0, 7); else { g.rect(0, 0, W, H); g.moveTo(W / 2 + Math.max(.01, u * M), H / 2); g.arc(W / 2, H / 2, Math.max(.01, u * M), 0, Math.PI * 2, true); } }
    else if (kind === 'tilt') { const sl = 420, w = W + sl, x0 = q < 0 ? -sl - 40 : -sl - 40 + u * (w + 80), x1 = q < 0 ? x0 + k * (w + 80) : W + sl; g.moveTo(x0, 0); g.lineTo(x1, 0); g.lineTo(x1 - sl * 0 + (q < 0 ? -sl : 0), H); g.lineTo(x0 + (q < 0 ? 0 : -sl), H); }
    else { const y = q < 0 ? -H * 1.25 + k * H * 1.25 : u * H * 1.3, amp = 60; g.moveTo(0, y); for (let i = 0; i <= 8; i++) g.quadraticCurveTo((i - .5) * W / 8, y - (q < 0 ? 0 : amp), i * W / 8, y); g.lineTo(W, y + H * 1.25); for (let i = 8; i > 0; i--) g.quadraticCurveTo((i - .5) * W / 8, y + H * 1.25 + (q < 0 ? amp * 2 : 0), (i - 1) * W / 8, y + H * 1.25); }
    g.fill(); }); g.restore(); }); }

function words(t) {
  if (t < 4) { pop(t, '뭐든 대답하는 로봇,', 560, 210, 96, { at: .3, end: 1.95 }); pop(t, '모아!', 560, 390, 230, { at: .95, end: 1.95, fill: '#e4663f', step: .09 });
    [['하늘은?', '파래요!'], ['1 더하기 1은?', '2예요!'], ['고래 사는 곳?', '바다요!']].forEach(([a, b], i) => { const s = 2.05 + i * .62; bubble(t, a, 520, 210, 78, { at: s, end: s + .52, bg: '#2f7f92', fg: '#fffaf0', tail: 1, rot: -.04 }); bubble(t, b, 1380, 230, 100, { at: s + .22, end: s + .52, rot: .04 }); }); }
  else if (t < 8) { bubble(t, '그럼, 이 친구는?', 960, 130, 84, { at: 4.25, end: 4.92, bg: '#2f7f92', fg: '#fffaf0' }); bubble(t, '강아지예요!', 700, 122, 122, { at: 5, end: 6.7, rot: -.03 }); bubble(t, '…야옹?', 1430, 235, 120, { at: 7, end: 7.7, tail: -1, rot: .05, bg: '#fff' }); }
  else if (t < 10) { const i = Math.min(3, (t - 8) / .5 | 0), a = 8 + i * .5, f = ['#fffaf0', '#fffaf0', '#fffaf0', '#fffaf0'][i]; if (i < 3) pop(t, ['갸', '웃', '?'][i], [360, 1560, 360][i], 540, 540, { at: a, rot: i % 2 ? .22 : -.22, stroke: INK, fill: f, edge: .1 }); else pop(t, '갸웃?', 960, 215, 290, { at: a, stroke: INK, fill: f, edge: .13, step: .03, tilts: n => (n % 2 ? .16 : -.16) }); }
  else if (t < 18) { SPOTS.forEach(([, n, v], i) => tag(t, n, v, { at: 10.36 + i, end: 11.08 + i, c: ['#3c87a3', '#4d9a70', '#e0694d', '#8a5c37', '#d3932a', '#6fa14f', '#b9563b'][i] })); }
  else if (t < 30) [['골라서 가르치고'], ['또렷하게 부탁하고'], ['비밀은 쏙 숨기고'], ['몇 명인지 세어 보고'], ['마음은 사람과 나누고'], ['약속은 함께 정하고']].forEach(([s], i) => verb(t, 18.06 + i * 2, 19.9 + i * 2, s));
  if (t >= 24 && t < 26) { const n = t < 24.95 ? 1 : Math.round(mix(1, 28, out(pr(t, 24.95, .35)))); pop(t, `420명 가운데 ${n}명`, 960, 150, 118, { at: 24.15, end: 25.82, step: .012, fill: i => i > 7 ? '#d94c31' : INK }); }
  if (t >= 30 && t < 36) { [['유치원', 30.1], ['초등학교', 31], ['중학교', 32], ['고등학교', 33]].forEach(([s, a], i) => pop(t, s, 960, 140, 150, { at: a, end: i < 3 ? a + .74 : 33.95, fill: ['#c77f1f', '#4d8f3f', '#2f7f92', '#d5553a'][i] }));
    if (t > 34) { const n = Math.round(110 * out(pr(t, 34.05, .9))); pop(t, `활동 ${n}가지`, 960, 140, 176, { at: 34.02, end: 35.8, step: .02, fill: i => i > 2 && i < 3 + String(n).length ? '#d5553a' : INK }); } }
  if (t >= 36 && t < 40) { pop(t, '답은 AI가 빨라도', 960, 150, 124, { at: 36.15, end: 37.8 }); pop(t, '갸웃은 내가 먼저!', 960, 165, 172, { at: 38, end: 39.85, fill: '#d5553a', step: .025, tilts: (i, u) => Math.sin(u * 6.28 + i) * .05 }); }
  if (t >= 40) { const cs = ['#d5553a', '#2f7f92', '#d3932a', '#4d8f3f']; pop(t, '갸웃마을', 960, 245, 320, { at: 40.12, step: .11, edge: .17, fill: i => cs[i], tilts: (i, u) => (spring(u, 42.5, 2.3, .34) - spring(u, 43.9, 2.3, .5)) * (i % 2 ? .2 : -.2) }); pop(t, '한 번 갸웃해 보고, 스스로 정해요', 960, 470, 74, { at: 41.3, step: .018 }); const k = spring(t, 42, 2.4, .5); if (t > 42) { g.save(); g.translate(960, 1000 + (1 - k) * 160); g.font = '50px Jua'; const s = '유치원부터 고등학교까지, 처음 만나는 AI 리터러시 게임', w = g.measureText(s).width + 90; g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2, -46, w, 92, 46); g.fill(); g.fillStyle = '#fffaf0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 3); g.restore(); } }
  if (t > 45.4) { g.fillStyle = `rgba(255,250,240,${io(cl((t - 45.4) / .6))})`; g.fillRect(0, 0, W, H); }
}
window.draw = t => { t = cl(t, 0, LEN - 1e-4); const s = scene(CUTS.findIndex((c, i) => t >= c && t < CUTS[i + 1])); s.update(t); rp.scene = ao.scene = s.scene; rp.camera = ao.camera = s.camera; s.camera.updateMatrixWorld(); paper.uniforms.t.value = t; fx.render(); g.drawImage(R.domElement, 0, 0); words(t); wipes(t); };
window.shot = async (t, q = .95) => { window.draw(t); const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', q)); return b; };
window.send = async (from, to, fps, port) => { for (let i = from; i < to; i++) { const b = await window.shot(i / fps, .96); await fetch(`/frame/${port}/${i}`, { method: 'POST', body: b }); } };
window.wav = async () => { const b = await song(LEN), n = b.length, d = new DataView(new ArrayBuffer(44 + n * 4)), s = (o, x) => [...x].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true); d.setUint32(24, 48000, true); d.setUint32(28, 192000, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true); s(36, 'data'); d.setUint32(40, n * 4, true); const L = b.getChannelData(0), Q = b.getChannelData(1); let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(Q[i])); const k = .89 / pk; for (let i = 0; i < n; i++) { d.setInt16(44 + i * 4, L[i] * k * 32767, true); d.setInt16(46 + i * 4, Q[i] * k * 32767, true); } await fetch('/wav', { method: 'POST', body: d.buffer }); return pk; };
await document.fonts.load('100px Jua', '갸웃마을'); window.ready = true;

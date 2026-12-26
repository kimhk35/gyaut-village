// 영상에 나오는 모든 것을 코드로 빚는다: 모아, 고양이, 아이들, 집, 나무
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { T };
export const C = { cream: '#fff3cf', blue: '#8fb0cc', steel: '#6f93b4', ink: '#22343a', orange: '#f59a3e', cheek: '#f7a27c', bag: '#b9743c', gold: '#f2b632', coral: '#ee7c62', leaf: '#86bd62', leaf2: '#5e9d57', teal: '#2f7f92', sky: '#9fd8ea', roof: '#4c6377', wall: '#fdf1da', wood: '#b98352', pink: '#f6b6b0', violet: '#8d86c9' };

// ── 움직임: 모두 시간 t 의 함수라 어느 장면부터 그려도 똑같다
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
export const pr = (t, a, d) => cl((t - a) / d);
export const io = k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out = k => 1 - (1 - k) ** 3, inn = k => k * k * k;
export const spring = (t, a, f = 2.6, z = .32) => { const x = t - a; if (x <= 0) return 0; const w = f * Math.PI * 2; return 1 - Math.exp(-z * w * x) * Math.cos(w * Math.sqrt(1 - z * z) * x); };
export const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const beat = (t, p = .5) => { const x = (t / p) % 1; return Math.exp(-x * 5); };

const mats = {};
export const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return mats[k] || (mats[k] = new T.MeshPhysicalMaterial({ color: c, roughness: .72, sheen: .5, sheenRoughness: .6, sheenColor: new T.Color('#fff3dd'), ...o })); };
export const mesh = (g, c, p = [0, 0, 0], s, o) => { const m = new T.Mesh(g, typeof c === 'string' ? mat(c, o) : c); m.position.set(...p); if (s) Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; return m; };
export const group = (...k) => { const g = new T.Group(); g.add(...k.flat().filter(Boolean)); return g; };
const S = new T.SphereGeometry(1, 40, 28), CY = new T.CylinderGeometry(1, 1, 1, 72), IC = new T.IcosahedronGeometry(1, 5);
export const ball = (c, p, s, o) => mesh(S, c, p, s, o), cyl = (c, p, r, h, o) => mesh(CY, c, p, [r, h, r], o);
export const box = (c, p, [w, h, d], r = .06, o) => mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), c, p, undefined, o);
export const caps = (c, p, r, l, o) => mesh(new T.CapsuleGeometry(r, l, 8, 20), c, p, undefined, o);
export const tube = (pts, r, c, o) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 40, r, 10), c, undefined, undefined, o);

// ── 모아
export function moa() {
  const body = group(mesh(new T.LatheGeometry([[0, 0], [.42, .02], [.6, .16], [.64, .4], [.56, .78], [.42, 1.08], [.3, 1.2], [0, 1.24]].map(p => new T.Vector2(...p)).reduce((a, p, i, L) => { if (!i) return [p]; for (let q = 1; q <= 6; q++) a.push(L[i - 1].clone().lerp(p, q / 6)); return a; }, []), 48), C.cream, [0, .62, 0]));
  body.children[0].geometry = new T.LatheGeometry(new T.SplineCurve([[0.001, 0], [.4, .02], [.6, .17], [.63, .42], [.55, .8], [.41, 1.08], [.28, 1.2], [.001, 1.24]].map(p => new T.Vector2(...p))).getPoints(40), 48);
  const strap = mesh(new T.TorusGeometry(.62, .045, 10, 60), C.bag, [0, 1.3, 0], [1, 1.02, .98]); strap.rotation.set(.0, .0, .0); strap.rotation.x = Math.PI / 2; strap.rotation.y = .82; body.add(strap);
  const bag = group(box(C.bag, [0, 0, 0], [.52, .42, .22], .1), box('#a2622f', [0, .1, .07], [.54, .25, .16], .08), box(C.gold, [0, -.03, .16], [.09, .1, .04], .02)); bag.position.set(-.55, .86, .34); bag.rotation.y = -.5; body.add(bag);
  const neck = cyl(C.steel, [0, 1.88, 0], .17, .16); body.add(neck);
  // 머리: 살짝 눌린 공. 얼굴은 표면을 따라 붙인다
  const head = new T.Group(), R = [.98, .84, .86]; head.position.y = 1.94; const H = new T.Group(); H.position.y = .72; head.add(H);
  H.add(ball(C.cream, [0, 0, 0], R)); const on = (x, y, k = 1) => { const z = Math.sqrt(Math.max(0, 1 - (x / R[0]) ** 2 - (y / R[1]) ** 2)) * R[2]; return [x * k, y * k, z * k]; };
  const eyes = [-1, 1].map(s => { const e = group(ball(C.ink, [0, 0, 0], [.105, .15, .06], { roughness: .15 }), ball('#ffffff', [.03, .06, .052], .034, { emissive: '#ffffff', emissiveIntensity: .6 })); e.position.set(...on(s * .34, -.02)); e.rotation.y = s * .36; H.add(e); return e; });
  [-1, 1].forEach(s => { const c = ball(C.cheek, on(s * .54, -.27, .985), [.135, .1, .04]); c.rotation.y = s * .62; c.castShadow = false; H.add(c); });
  const smile = mesh(new T.TorusGeometry(.12, .021, 10, 24, Math.PI), C.ink, on(0, -.2, 1.0)); smile.rotation.z = Math.PI; smile.rotation.x = .2; smile.castShadow = false;
  const open = group(mesh(new T.SphereGeometry(1, 28, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), '#7a2f2b', [0, 0, 0], [.17, .2, .05]), ball('#f08b80', [0, -.12, .022], [.09, .05, .035])); open.position.set(...on(0, -.18, 1)); open.rotation.x = .2;
  const oh = ball('#7a2f2b', on(0, -.27, 1), [.06, .075, .03]); H.add(smile, open, oh);
  [-1, 1].forEach(s => { const e = cyl(C.cream, [s * .96, -.02, 0], .2, .16); e.rotation.z = Math.PI / 2; const r = cyl(C.blue, [s * 1.03, -.02, 0], .11, .08); r.rotation.z = Math.PI / 2; H.add(e, r); });
  const ant = group(cyl(C.steel, [0, .17, 0], .026, .36), ball(C.orange, [0, .42, 0], .125, { emissive: C.orange, emissiveIntensity: .35 })); ant.position.y = .8; H.add(ant);
  const arm = s => { const up = group(ball(C.steel, [0, 0, 0], .13), caps(C.blue, [0, -.25, 0], .1, .22)), low = group(ball(C.steel, [0, 0, 0], .105), caps(C.blue, [0, -.22, 0], .09, .2), ball(C.steel, [0, -.42, 0], .11), ...[-1, 0, 1].map(q => { const f = caps(C.steel, [q * .07, -.55, .02], .042, .09); f.rotation.z = q * .28; return f; })); low.position.y = -.48; up.add(low); up.position.set(s * .5, 1.6, .02); up.userData.low = low; return up; };
  const L = arm(-1), Rr = arm(1); body.add(L, Rr, head);
  const leg = s => { const g = group(caps(C.blue, [0, -.2, 0], .115, .2), ball(C.steel, [0, -.02, 0], .13), ball(C.cream, [0, -.47, .09], [.21, .15, .29])); g.position.set(s * .27, .64, 0); return g; };
  const l1 = leg(-1), l2 = leg(1), root = group(body, l1, l2);
  // 몸짓: 필요한 것만 넘긴다
  root.pose = (t, o = {}) => {
    const p = { tilt: 0, nod: 0, turn: 0, bob: .5, l: .25, lx: 0, le: .25, r: .25, rx: 0, re: .25, lea: 0, rea: 0, mouth: 'smile', look: [0, 0], blink: 1, walk: 0, sq: 0, lean: 0, ...o };
    const b = Math.sin(t * Math.PI * 4) * .5 + .5, sq = p.sq + b * .045 * p.bob; body.scale.set(1 + sq * .6, 1 - sq, 1 + sq * .6); body.position.y = 0; body.rotation.z = p.lean;
    head.rotation.set(p.nod, p.turn, p.tilt); H.scale.set(1 + sq * .35, 1 - sq * .4, 1 + sq * .35); ant.rotation.z = Math.sin(t * 9) * .1 * p.bob - p.tilt * .7;
    L.rotation.set(p.lx, 0, -p.l); L.userData.low.rotation.set(-p.lea, 0, -p.le); Rr.rotation.set(p.rx, 0, p.r); Rr.userData.low.rotation.set(-p.rea, 0, p.re);
    const bl = p.blink === 1 ? 1 - Math.max(0, 1 - Math.abs((t + .3) % 2.7 - 1.3) * 14) * .93 : p.blink; eyes.forEach((e, i) => { e.scale.set(1, bl, 1); const s = i ? 1 : -1; e.position.set(...on(s * .34 + p.look[0] * .07, -.02 + p.look[1] * .07)); });
    smile.visible = p.mouth === 'smile'; open.visible = p.mouth === 'open'; oh.visible = p.mouth === 'oh'; const w = Math.sin(t * Math.PI * 4 * 1) * p.walk; l1.rotation.x = w; l2.rotation.x = -w;
  };
  root.head = head; root.hand = Rr.userData.low; root.pose(0); return root;
}

// ── 고양이와 아이들
export function cat() {
  const o = '#f0a451', d = '#c9772f', H = new T.Group(), b = group(ball(o, [0, .55, 0], [.5, .62, .46]), ball('#fff3df', [0, .5, .2], [.33, .46, .32]));
  H.add(ball(o, [0, 0, 0], [.6, .5, .5]), ball('#fff3df', [0, -.16, .33], [.27, .19, .2]), ball('#e2766a', [0, -.08, .535], [.055, .04, .04]));
  const ears = [-1, 1].map(s => { const e = group(mesh(new T.ConeGeometry(.2, .36, 4), o), mesh(new T.ConeGeometry(.11, .22, 4), C.pink, [0, -.02, .07])); e.position.set(s * .36, .46, 0); e.rotation.z = -s * .3; H.add(e); return e; });
  const eyes = [-1, 1].map(s => { const e = group(ball(C.ink, [0, 0, 0], [.075, .1, .04], { roughness: .15 }), ball('#fff', [.02, .04, .035], .026, { emissive: '#fff', emissiveIntensity: .6 })); e.position.set(s * .24, .06, .455); e.rotation.y = s * .4; H.add(e); return e; });
  [-1, 1].forEach(s => [0, 1].forEach(q => { const w = cyl('#8a5a34', [s * .5, -.15 - q * .09, .36], .009, .36); w.rotation.z = Math.PI / 2 + s * (q ? .18 : -.08); w.castShadow = false; H.add(w); })); [-1, 0, 1].forEach(q => H.add(box(d, [q * .15, .4 - Math.abs(q) * .04, .3], [.055, .2, .12], .025)));
  const m = group([-1, 1].map(s => { const a = mesh(new T.TorusGeometry(.055, .013, 8, 16, Math.PI), C.ink, [s * .055, -.16, .535]); a.rotation.z = Math.PI; return a; })), op = ball('#8b3b34', [0, -.2, .51], [.08, .09, .04]); H.add(m, op); H.position.y = 1.35;
  const tail = tube([[0, .2, -.3], [.5, .15, -.45], [.78, .5, -.35], [.7, .95, -.3]], .085, o), g = group(b, H, tail, ball('#fff3df', [-.2, .12, .4], [.15, .11, .18]), ball('#fff3df', [.2, .12, .4], [.15, .11, .18]));
  g.pose = (t, p = {}) => { H.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0); tail.rotation.y = Math.sin(t * 5) * .22; op.visible = !!p.open; m.visible = !p.open; const bl = p.blink ?? 1; eyes.forEach(e => e.scale.set(1, bl, 1)); ears.forEach((e, i) => { e.rotation.x = Math.sin(t * 9 + i) * .05; }); }; g.pose(0); return g;
}
export function kid(i = 0) {
  const skin = ['#fbd7b5', '#e9b48c', '#f7cfa8', '#c98f66'][i % 4], hair = ['#4a352b', '#2f2a2a', '#7a4a2c', '#332c3d'][i % 4], cloth = [C.coral, C.teal, C.gold, C.violet, C.leaf][i % 5], H = new T.Group(); H.position.y = 1.36;
  H.add(ball(skin, [0, 0, 0], .46), mesh(new T.SphereGeometry(.5, 32, 20, 0, Math.PI * 2, 0, Math.PI * .5), hair, [0, .03, -.045])); if (i % 2) H.add(ball(hair, [-.46, .1, -.12], .17), ball(hair, [.46, .1, -.12], .17)); else if (i % 4 === 0) H.add(ball(hair, [.08, .5, 0], [.16, .1, .16]));
  [-1, 1].forEach(s => { H.add(ball(C.ink, [s * .165, -.03, .425], [.047, .066, .03], { roughness: .2 }), ball(C.cheek, [s * .28, -.15, .35], [.07, .05, .03])); }); const sm = mesh(new T.TorusGeometry(.075, .015, 8, 18, Math.PI), C.ink, [0, -.13, .44]); sm.rotation.z = Math.PI; H.add(sm);
  const arms = [-1, 1].map(s => { const a = group(caps(cloth, [0, -.19, 0], .085, .24), ball(skin, [0, -.39, 0], .095)); a.position.set(s * .32, .86, 0); return a; });
  const g = group(mesh(new T.CylinderGeometry(.22, .42, .72, 32), cloth, [0, .56, 0]), ball(cloth, [0, .92, 0], [.22, .12, .22]), ball('#6b4c3a', [-.17, .1, .06], [.14, .1, .2]), ball('#6b4c3a', [.17, .1, .06], [.14, .1, .2]), H, arms);
  g.pose = (t, p = {}) => { H.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0); arms[0].rotation.z = -(p.l ?? .4); arms[1].rotation.z = p.r ?? .4; arms[0].rotation.x = p.lx || 0; arms[1].rotation.x = p.rx || 0; }; g.pose(0); return g;
}

// ── 집: 처마가 살짝 들린 기와지붕
function roof(w, d, h, c, ribs = true) {
  const e = w / 2, s = new T.Shape(); s.moveTo(-e, .1); s.quadraticCurveTo(-e * .5, h * .28, 0, h); s.quadraticCurveTo(e * .5, h * .28, e, .1); s.lineTo(e, -.04); s.quadraticCurveTo(e * .5, h * .28 - .22, 0, h - .22); s.quadraticCurveTo(-e * .5, h * .28 - .22, -e, -.04);
  const g = group(mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 18 }), c, [0, 0, -d / 2]));
  const q = e * .8, G = new T.Shape(); G.moveTo(-q, -.12); G.lineTo(-q, h * .1); G.quadraticCurveTo(-q * .5, h * .3 - .1, 0, h - .1); G.quadraticCurveTo(q * .5, h * .3 - .1, q, h * .1); G.lineTo(q, -.12); g.add(mesh(new T.ExtrudeGeometry(G, { depth: d - .75, bevelEnabled: false, curveSegments: 16 }), C.wall, [0, 0, -(d - .75) / 2]));
  if (ribs) { const n = Math.round(d / .3); [-1, 1].forEach(q => { const cu = new T.QuadraticBezierCurve3(new T.Vector3(q * (e + .02), .12, 0), new T.Vector3(q * e * .5, h * .28 + .03, 0), new T.Vector3(0, h + .02, 0)), tg = new T.TubeGeometry(cu, 14, .06, 8); const I = new T.InstancedMesh(tg, mat(c), n + 1); for (let i = 0; i <= n; i++) I.setMatrixAt(i, new T.Matrix4().makeTranslation(0, 0, -d / 2 + d * i / n)); I.castShadow = I.receiveShadow = true; g.add(I); }); }
  const r = caps(new T.Color(c).multiplyScalar(.8).getStyle(), [0, h + .05, 0], .1, d + .1); r.rotation.x = Math.PI / 2; g.add(r); return g;
}
const win = (x, y, z, w = .5, h = .5, ry = 0) => { const g = group(box(C.wood, [0, 0, 0], [w + .12, h + .12, .08], .03), box('#ffe9a8', [0, 0, .03], [w, h, .06], .02, { emissive: '#ffd766', emissiveIntensity: .45 }), box(C.wood, [0, 0, .06], [.045, h, .04], .01), box(C.wood, [0, 0, .06], [w, .045, .04], .01)); g.position.set(x, y, z); g.rotation.y = ry; return g; };
const arch = (c, x, z, w = .62, h = .8) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h); s.absarc(0, h, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); const m = mesh(new T.ExtrudeGeometry(s, { depth: .1, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), c, [x, .02, z]); return group(m, ball(C.gold, [x + w * .3, h * .62, z + .15], .045)); };
const block = (w, h, d, c = C.wall) => [box(c, [0, h / 2, 0], [w, h, d], .06), box('#a9a08f', [0, .08, 0], [w + .16, .2, d + .16], .06), ...[-1, 1].flatMap(a => [-1, 1].map(b => box(C.wood, [a * w / 2, h / 2, b * d / 2], [.12, h, .12], .03)))];
export const HOUSE = {
  post() { const r = roof(3.2, 2.7, 1.05, C.roof); r.position.y = 1.5; const m = group(cyl(C.wood, [0, .3, 0], .06, .6), box(C.gold, [0, .78, 0], [.42, .5, .36], .1), box('#8a6518', [0, .86, .17], [.26, .05, .05], .01)); m.position.set(1.25, 0, 1.5); return group(block(2.5, 1.55, 2), arch('#4f9bb5', -.5, 1), win(.58, .85, 1.02, .66, .6), m, r); },
  learn() { const g = '#5fa37c', b = [box('#d9f1ea', [0, .8, 0], [2.4, 1.5, 1.9], .04, { transparent: true, opacity: .5, roughness: .1 }), box('#a9a08f', [0, .08, 0], [2.6, .2, 2.1], .06)]; for (let i = 0; i < 6; i++) b.push(box(g, [-1.2 + i * .48, .8, .96], [.08, 1.55, .08], .02)); for (let i = 0; i < 3; i++) b.push(box(g, [0, .2 + i * .66, .96], [2.48, .08, .08], .02)); [-1, 1].forEach(s => [-1, 0, 1].forEach(q => b.push(box(g, [s * 1.2, .8, q * .9], [.08, 1.55, .08], .02)))); [-.7, 0, .7].forEach((x, i) => b.push(ball([C.coral, C.leaf, C.gold][i], [x, .42, .3], .24))); const r = roof(3, 2.5, .9, C.roof); r.position.y = 1.52; return group(b, r); },
  art() { const r = roof(2.9, 2.4, 1.1, '#9fcbd9', true); r.position.y = 1.5; const e = group(box(C.wood, [-.25, .5, 0], [.06, 1.1, .06], .02), box(C.wood, [.25, .5, 0], [.06, 1.1, .06], .02), box('#fff', [0, .75, .06], [.7, .56, .05], .02), ball(C.coral, [-.12, .8, .09], [.13, .13, .02]), ball(C.gold, [.12, .7, .09], [.12, .12, .02]), ball(C.teal, [.02, .62, .1], [.1, .07, .02])); e.position.set(1.4, 0, 1.35); e.rotation.y = -.3; return group(block(2.3, 1.55, 1.8), arch(C.coral, 0, .9, .8, .75), win(-.8, .9, .92, .4, .5), win(.8, .9, .92, .4, .5), r, e); },
  secret() { const r = roof(2.7, 2.3, 1.15, C.roof); r.position.y = 1.35; const d = group(cyl(C.wood, [0, 0, 0], .58, .12), cyl('#8a5c37', [0, .05, 0], .48, .1), ball(C.gold, [.28, .12, 0], .07)); d.rotation.x = Math.PI / 2; d.position.set(0, .68, .86); return group(block(2, 1.4, 1.7), d, r); },
  study() { const r = roof(3.4, 2.5, .95, C.roof); r.position.y = 1.75; const b = []; for (let i = 0; i < 11; i++) b.push(box([C.coral, C.teal, C.gold, C.leaf, C.violet][i % 5], [-.62 + i * .125, .95 + rnd(i) * .03, .82], [.1, .42 + rnd(i) * .12, .2], .015)); return group(block(2.4, 1.5, 1.5).map(m => { m.position.y += .2; return m; }), box(C.wood, [0, .2, .5], [2.9, .12, 2], .03), box('#7e5636', [0, .7, .78], [1.6, .06, .26], .02), b, [-1.3, 1.3].map(x => cyl(C.wood, [x, 1, 1.35], .06, 1.6)), r); },
  rest() { const r = roof(1.9, 1.6, .75, C.roof); r.position.set(.7, 1.05, -.2); const h = group(block(1.35, 1.1, 1.1), arch(C.pink, 0, .55, .42, .5)); h.position.set(.7, 0, -.2); const w = group(tube([[0, 0, 0], [.1, .8, 0], [-.05, 1.6, 0], [0, 2.2, 0]], .16, '#8d6a48')); for (let i = 0; i < 34; i++) { const a = i * 2.4, q = .3 + rnd(i) * .95; w.add(tube([[Math.cos(a) * q * .3, 2.4 + rnd(i + 9) * .3, Math.sin(a) * q * .3], [Math.cos(a) * q, 2.35, Math.sin(a) * q], [Math.cos(a) * q * 1.15, 1.5, Math.sin(a) * q * 1.15], [Math.cos(a) * q * 1.12, .7 + rnd(i + 4) * .4, Math.sin(a) * q * 1.12]], .085, i % 2 ? '#a9cf74' : '#8fbd63')); } w.position.set(-1, 0, -.3); const p = ball('#7cc7dd', [-.35, .02, 1.05], [1.05, .05, .6], { roughness: .08 }); return group(h, r, w, p, ball('#a9a08f', [.75, .06, 1.2], .16), ball('#a9a08f', [-1.4, .06, 1.2], .2)); },
  plaza() { const n = 6, b = [cyl('#cdbfa6', [0, .12, 0], 1.45, .24)]; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .52; b.push(cyl('#c0603f', [Math.cos(a) * 1.12, .98, Math.sin(a) * 1.12], .085, 1.6)); } const s = []; for (let i = 0; i <= 14; i++) { const k = i / 14; s.push(new T.Vector2(1.75 * (1 - k) ** 1 + .02, 1.15 * k ** 1.7 + (k < .15 ? (.15 - k) * .6 : 0))); } const r = mesh(new T.LatheGeometry(s, 6), mat(C.roof, { side: 2, flatShading: true }), [0, 1.72, 0]); return group(b, r, ball(C.gold, [0, 2.98, 0], .14)); },
};
export function tree(i = 0, k = 1) { const c = [C.leaf, C.leaf2, '#a5cc6b', '#f0b254'][i % 4], g = group(cyl('#96704b', [0, .45, 0], .11, .95)); [[0, 1.25, 0, .58], [.38, 1, .1, .4], [-.36, 1.02, -.08, .42], [.05, 1.65, 0, .4]].forEach(([x, y, z, r]) => g.add(mesh(IC, c, [x, y, z], r))); g.scale.setScalar(k * (.85 + rnd(i + 3) * .35)); return g; }
export function cloud(i = 0) { const o = { emissive: '#ffffff', emissiveIntensity: .5 }, g = group(ball('#fff', [0, 0, 0], [1, .55, .6], o), ball('#fff', [.75, -.08, .05], [.65, .4, .45], o), ball('#fff', [-.75, -.1, 0], [.7, .42, .5], o), ball('#fff', [.2, .32, 0], [.55, .45, .45], o)); g.traverse(m => { m.castShadow = false; }); g.scale.setScalar(.8 + rnd(i) * .7); return g; }
export function letter(c = '#fffaf0') { const s = new T.Shape(); s.moveTo(-.33, .22); s.lineTo(0, -.05); s.lineTo(.33, .22); const f = mesh(new T.ExtrudeGeometry(s, { depth: .015, bevelEnabled: false }), '#eadfc4', [0, 0, .03]); return group(box(c, [0, 0, 0], [.7, .48, .06], .03), f, ball(C.coral, [0, -.03, .05], [.065, .065, .025])); }
export function scatter(geo, material, n, f) { const I = new T.InstancedMesh(geo, material, n), o = new T.Object3D(); for (let i = 0; i < n; i++) { f(o, i); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.castShadow = I.receiveShadow = true; return I; }
export const place = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; if (s !== 1) o.scale.setScalar(s); return o; };
export function apple(c = '#e2523f') { const p = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI; p.push(new T.Vector2(Math.sin(a) * (.42 + .06 * Math.cos(a)) + .001, -Math.cos(a) * .4 + (a > 2.6 ? -(a - 2.6) * .28 : 0))); } const st = cyl('#7b5333', [.02, .38, 0], .025, .22); st.rotation.z = -.2; return group(mesh(new T.LatheGeometry(p, 40), c, undefined, undefined, { roughness: .3, clearcoat: .6 }), st, ball(C.leaf2, [.15, .43, 0], [.14, .03, .07])); }
export function tomato() { return group(ball('#e8432f', [0, 0, 0], [.46, .38, .46], { roughness: .25, clearcoat: .7 }), [0, 1, 2, 3, 4].map(i => { const l = ball(C.leaf2, [Math.cos(i * 1.257) * .15, .36, Math.sin(i * 1.257) * .15], [.16, .025, .05]); l.rotation.y = -i * 1.257; return l; })); }

// 하늘: 붓 자국이 천천히 흐르는 셰이더
export function sky(a, b, c = '#ffffff') {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: new T.Color(a) }, b: { value: new T.Color(b) }, c: { value: new T.Color(c) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform float t;uniform vec3 a,b,c;float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 v){float s=0.,q=.5;for(int i=0;i<5;i++){s+=q*n(v);v=v*2.03+7.;q*=.5;}return s;}
    void main(){float y=clamp(p.y*1.25+.12,0.,1.);vec2 u=vec2(atan(p.x,-p.z)*2.2,p.y*4.);float f=fb(u*1.6+vec2(t*.05,0.));vec3 k=mix(b,a,smoothstep(0.,.85,y+(f-.5)*.25));k=mix(k,c,smoothstep(.56,.8,fb(u+vec2(t*.04,3.)))*.45*smoothstep(0.,.2,p.y));gl_FragColor=vec4(k,1.);#include <tonemapping_fragment>
#include <colorspace_fragment>
}`.replace(';#include', ';\n#include') });
  const s = new T.Mesh(new T.SphereGeometry(90, 40, 24), m); s.userData.t = m.uniforms.t; return s;
}

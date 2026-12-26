// 1막: 밤의 우체국 → 구름바다. 1분 120박(한 박 0.5초)
import { T, C, cl, mix, pr, io, out, inn, spring, rnd, mat, mesh, group, box, cyl, tube, letter, scatter } from '../kit.js';
import { stage, heroLayer } from './engine.js';
import { hero, spark, trail, dust, beam, text3, island, glow, gold, lerpS } from './cast.js';
export const V = (...a) => new T.Vector3(...a), hz = 6.28318;
// 열쇠 장면 사이를 부드럽게 잇는다
export const key = (t, ...k) => { let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const [a, b] = [k[i], k[i + 1]], q = io(cl((t - a[0]) / (b[0] - a[0]))); return Array.isArray(a[1]) ? a[1].map((x, j) => mix(x, b[1][j], q)) : mix(a[1], b[1], q); };
export const shake = (t, a) => [Math.sin(t * 61) * a + Math.sin(t * 37) * a * .6, Math.sin(t * 53 + 1) * a, 0], addv = (a, b) => a.map((x, i) => x + b[i]);
export const bookMat = i => mat(['#8d3b3b', '#2f5f74', '#b3812c', '#4f6b3c', '#5b4a7d', '#7a4a2c'][i % 6], { roughness: .7 });
export const board = () => { const b = letter('#fff3da'); b.scale.setScalar(3.4); b.rotation.x = -Math.PI / 2; return group(b); };
export const SPOTS = [['post', '우체국', '진짜를 가려내고', '#ffc46b'], ['learn', '배움터', 'AI를 직접 가르치고', '#7df0c0'], ['art', '그림방', '말로 색을 불러내고', '#ff9a7a'], ['secret', '비밀 서랍', '소중한 비밀은 지키고', '#ffd36e'], ['study', '공부방', '스스로 한 걸음씩 오르고', '#a9c4ff'], ['rest', '마음 쉼터', '마음은 사람과 나누고', '#ffc9a8'], ['plaza', '마을 광장', '약속은 모두 함께 정하고', '#ffb0d8']];

export function office() {
  const s = stage({ top: '#0a1430', mid: '#142a55', low: '#23457e', sun: [-.55, .42, -.35], key: [-.75, .62, -.45], sunC: '#8fb6ff', sunI: 5.5, domeC: '#4a6bb0', domeI: .55, env: .22, size: 9, soften: .02, ex: 1.05, stars: 1, cirrus: .2, bl: .1, sk: .1, sat: 1.12, fog: { c: '#0d1a38', d: .02, h: .02, max: 40 }, soft: [[-1, .6, .3, '#9fc0ff', 6, 30], [1, .5, .6, '#ffb060', 5, 26]] });
  s.at.set(0, 2, 0); const wood = mat('#7a4d2e', { roughness: .55 }), dw = mat('#54331f', { roughness: .6 }), wl = mat('#3f5a72', { roughness: .95 });
  const B = (m, p, d, r = .05) => { const q = box('#fff', p, d, r); q.material = m; s.add(q); return q; };
  B(dw, [0, -.1, 0], [22, .2, 16], .02); for (let i = 0; i < 14; i++) B(wood, [-9.1 + i * 1.4, .02, 0], [1.36, .06, 16], .02);
  // 창이 있는 왼쪽 벽: 달빛이 들어온다
  const wx = -6.4; B(wl, [wx, 1, 0], [.3, 2, 16]); B(wl, [wx, 7.6, 0], [.3, 3, 16]); [-7, -2.4, 2.2, 7].forEach(z => B(wl, [wx, 4, z], [.3, 4.6, Math.abs(z) === 7 ? 3.2 : 1.4]));
  [-4.7, -.1, 4.4].forEach(z => { for (let i = -1; i < 2; i++) B(dw, [wx, 4, z + i * .95], [.12, 4.4, .09]); for (let i = 0; i < 4; i++) B(dw, [wx, 2.3 + i * 1.25, z], [.12, .09, 3.2]); s.add(beam([wx - .2, 5.4, z], [wx + 8.5, -.6, z + 4.2], 1.35, 2, '#7fa8ff', .11)); });
  // 편지 칸
  const cells = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 15; x++) cells.push([-5.6 + x * .86, .6 + y * .86]); const fr = new T.BoxGeometry(1, 1, 1), env = new T.BoxGeometry(.6, .42, .05);
  s.add(scatter(fr, dw, 16, (o, i) => { o.position.set(-6 + i * .86, 3.9, -5.4); o.scale.set(.08, 7.4, 1); }), scatter(fr, dw, 9, (o, i) => { o.position.set(.45, .2 + i * .86, -5.4); o.scale.set(13, .08, 1); })); B(dw, [.4, 3.9, -5.95], [13.2, 7.6, .1]);
  const sc = (g, m, n, f) => { const I = new T.InstancedMesh(g, m, n), o = new T.Object3D(); for (let i = 0; i < n; i++) { f(o, i); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.castShadow = I.receiveShadow = true; s.add(I); };
  ['#fff0d2', '#ffd9a6', '#cfe0ee', '#f2b9a0'].forEach((c, q) => sc(env, mat(c, { roughness: .8 }), 130, (o, i) => { const [x, y] = cells[(i * 7 + q * 31) % cells.length]; o.position.set(x + (rnd(i + q * 50) - .5) * .12, y - .16 + rnd(i * 3 + q) * .1, -5.35 + rnd(i * 5 + q) * .55); o.rotation.set(-.12, (rnd(i + q) - .5) * .25, Math.PI / 2 * (rnd(i * 9) > .55) + (rnd(i * 2 + q) - .5) * .25); }));
  // 책상과 등
  B(wood, [.6, 1.0, .9], [6.2, .22, 2.5], .08); [-2.2, 3.4].forEach(x => B(dw, [x, .45, .9], [.3, 1, 2.1]));
  const shade = mesh(new T.CylinderGeometry(.22, .62, .55, 40, 1, true), mat('#1f6b5c', { side: 2, roughness: .3, clearcoat: 1 }), [-.7, 2.45, 0]), bulb = new T.Mesh(new T.SphereGeometry(.2, 20, 16), glow('#ffcf88', 9)); shade.rotation.z = -.25; bulb.position.set(-.72, 2.32, 0);
  const lamp = s.add(group(cyl(C.gold, [0, .06, 0], .38, .12), tube([[0, .1, 0], [.35, 1.2, 0], [.15, 2.2, 0], [-.55, 2.62, 0]], .05, '#c9932c'), shade, bulb)); lamp.position.set(2.9, 1.1, .5);
  const L = new T.PointLight('#ffa648', 34, 12, 1.7); L.position.set(2.15, 3.3, .75); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -.002; L.shadow.normalBias = .03; s.add(L);
  for (let i = 0; i < 26; i++) { const e = letter(['#fff0d2', '#ffe0b0', '#d5e4ef'][i % 3]); e.rotation.set(-Math.PI / 2 + .02, 0, rnd(i) * 6); e.position.set(-2 + rnd(i + 2) * 4.2, 1.13 + (i % 5) * .035, .1 + rnd(i + 4) * 1.6); if (Math.abs(e.position.x - .25) < .75) e.position.x += 1.4 * Math.sign(e.position.x - .25 || 1); s.add(e); }
  for (let i = 0; i < 9; i++) { const b = box('#fff', [3.1 + (i > 4) * -5.0 + rnd(i) * .1, 1.2 + (i % 5) * .19, 1.35 - (i > 4) * .9], [1, .17, .72], .03); b.material = bookMat(i); b.rotation.y = rnd(i) * .5; s.add(b); }
  const m = s.add(hero()), le = s.add(spark()); s.hero = m;
  const path = t => key(t, [6, [-5.9, 5.2, -.6]], [7.1, [-2.6, 4.4, 1.6]], [7.9, [-.7, 3.6, 2.6]], [8.6, [.25, 3.75, 2.55]], [11, [.25, 3.8, 2.5]], [11.5, [.25, 4.2, 2.2]], [12, [.4, 5.2, -1]], [14, [.4, 5.6, -4.8]]);
  const tr = trail(s, path, 220, 1.4), du = dust(s, 380, [12, 7, 10], [0, 0, 0], '#cfe0ff', 1.1, .013), du2 = dust(s, 160, [5, 4, 4], [1.5, 1, 1], '#ffcf90', 2.4, .012);
  const door = new T.PointLight('#ffb650', 0, 40, 1.2), burst = beam([.4, 5, -5], [.4, 4.6, 7], .6, 5, '#ffb24a', 0), core = new T.Mesh(new T.SphereGeometry(1, 32, 24), glow('#ffd890', 6)); door.position.set(.4, 5, -3.6); core.position.set(.4, 5, -4.9); s.add(door, burst, core);
  const swirl = ['#fff0d2', '#ffdba6', '#ffc88a'].map(c => { const I = new T.InstancedMesh(env, mat(c, { side: 2 }), 170); I.frustumCulled = false; I.castShadow = true; s.add(I); return I; }), o = new T.Object3D();
  return Object.assign(s, { update(t) {
    const awe = pr(t, 8.2, .4), tl = spring(t, 9.95, 2.1, .4), go = pr(t, 11, .5), pull = inn(pr(t, 12.6, 1.4)), stamp = t < 6 ? Math.max(0, Math.sin(t * hz)) : 0, sw = lerpS(7, 8.4, t);
    m.position.set(.25, .3 + pull * 2.4 + go * Math.abs(Math.sin(t * 9)) * .08, -.75 - pull * 1.2); m.rotation.set(pull * -.5, mix(.12, 0, awe), pull * .5);
    m.pose(t, { bob: .15, tilt: -.36 * tl * (1 - go) + pull * .3, nod: t < 6 ? mix(.2, .02, pr(t, 3.55, .5)) : mix(0, -.12, awe), turn: t < 6 ? -.1 : mix(-.62, 0, sw), look: t < 3.6 ? [0, -.8] : t < 6 ? [0, 0] : t < 8.4 ? [mix(-1.1, 0, sw), .5] : [0, .12], blink: (t > 6.35 && t < 6.5) || (t > 8.9 && t < 9.02) || (t > 9.2 && t < 9.3) ? .08 : t < 4 ? undefined : 1, wide: awe * .9, brow: awe * .9, worry: tl * .5, mouth: t < 6 ? 'smile' : 'oh', r: t < 6 ? .55 : mix(.3, 1.9, go), rx: t < 6 ? -.9 - stamp * .3 : 0, rea: t < 6 ? .5 + stamp * .5 : 0, l: mix(.45, 1.9, go), lx: t < 6 ? -.7 : 0, eyeGlow: awe * (.55 + .12 * Math.sin(t * 5)), wind: go ? [.2, .4, 1.6] : [.1, -.4, -.12], scarf: 1.6, flap: go ? 1 : .35 });
    le.visible = t > 5.95; le.position.set(...path(t)); le.rotation.set(Math.sin(t * 3) * .12, mix(-.6, Math.PI, lerpS(7.6, 8.7, t)) + Math.max(0, t - 11) * 9, Math.sin(t * 4) * .14); le.fly(t); le.light.intensity = 26 * cl((t - 6) / .5); tr(t); du(t); du2(t);
    const bl = pr(t, 11.55, .5), wh = inn(pr(t, 13, 1)); door.intensity = bl * 130 + wh * 700; burst.material.uniforms.k.value = bl * .3; core.scale.setScalar(.01 + bl * .9 + wh * 5);
    swirl.forEach((I, q) => { for (let i = 0; i < 170; i++) { const z = i * 3.1 + q * 77, k = cl((t - 11.55 - rnd(z) * .9) / .7), a = rnd(z + 1) * hz + t * (2.2 + rnd(z + 2) * 2), r = (1.4 + rnd(z + 3) * 4.3) * (1 - pull * .75); o.position.set(.3 + Math.cos(a) * r, 1 + rnd(z + 4) * 5.4 + Math.sin(a * 1.3) * .5, -1.2 + Math.sin(a) * r * .8 - pull * 3); o.rotation.set(a * 2 + z, a * 3, z); o.scale.setScalar(k * (.7 + rnd(z + 6) * .5)); o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.instanceMatrix.needsUpdate = true; });
    if (t < 3.6) s.cam(key(t, [0, [-3.9, 2.7, 9.2]], [3.8, [-1.9, 3.2, 7.4]]), key(t, [0, [-.5, 3.1, -1]], [3.8, [.35, 2.75, -.6]]), { fov: 34, focus: key(t, [0, 6.4], [2.4, 8.2]), ap: .1 });
    else if (t < 6) s.cam(key(t, [3.4, [1.35, 3.2, 4.3]], [6.2, [.95, 3.12, 3.7]]), [.25, 2.92, 0], { fov: 27, ap: .09, focus: 3.75, roll: -.02 });
    else if (t < 8.55) s.cam(key(t, [5.8, [3.3, 3.3, 5.6]], [8.6, [2.5, 3.35, 5.3]]), key(t, [6, [-2.6, 3.9, -.2]], [7.4, [-1.2, 3.5, .4]], [8.4, [-.1, 3.25, .6]]), { fov: 33, ap: .1, focus: key(t, [6, 9], [7.4, 6.4], [8.4, 4.4]) });
    else if (t < 11) s.cam(key(t, [8.5, [.25, 3.2, 4.6]], [11, [.25, 3.12, 3.55]]), [.25, 3.03, 0], { fov: 27, ap: .09, focus: key(t, [8.5, 4.4], [11, 3.4]), roll: tl * .1 });
    else { const sh = shake(t, .05 * bl); s.cam(addv(key(t, [11, [2.2, 1.7, 7.6]], [14, [-1.2, 2.2, 8.2]]), sh), addv(key(t, [11, [.3, 3.4, -.5]], [14, [.4, 4.6, -3]]), sh), { fov: mix(38, 46, pull), ap: .07, focus: 8, roll: mix(-.05, .1, pr(t, 11, 3)) }); }
    s.fcol = t < 1.2 ? '#000' : '#ffe3ad'; s.fd = t < 1.2 ? 1 - out(t / 1.2) : inn(pr(t, 13.45, .55));
  } });
}

export const SEA = { top: '#28407f', mid: '#6a5cb0', low: '#ff9a5a', sun: [.12, .085, -1], sunC: '#ffb36b', sunI: 4.4, domeC: '#a99be0', domeI: 1.6, env: .8, size: 30, ex: .95, cirrus: .8, bl: .09, sk: .07, lift: '#0a0614', fog: { c: '#c9788a', d: .0028, h: .012, max: 260, y: -4 }, cloud: { y: -5, a: 7, s: .021, d: 1.0, lit: '#ffd9c4', li: 1.1, shade: '#4a3a86' }, soft: [[0, 1, .5, '#fff0d0', 7, 46], [-1, .25, .7, '#ff9a50', 6, 40], [1, .3, .7, '#9a7aff', 5, 40], [.2, .1, 1, '#ffd08a', 3, 60]] };
const ISL = [[-15, 2.4, -26, 1.25], [14.5, .6, -23, 1.3], [-8.6, 8.4, -40, 1.35], [9.4, 9.8, -42, 1.3], [-25, 8.6, -47, 1.6], [24.5, 9, -48, 1.6], [0, 14.5, -58, 1.6]];
export function isles(st, P = ISL) { const G = SPOTS.map(([k], i) => { const [x, y, z, c] = P[i], g = island(k, i, { ry: Math.atan2(x, -z) * -.6, rock: ['#7a6078', '#5d6a86', '#86606e', '#5f5488', '#76687a', '#4f7486', '#83655f'][i] }); g.position.set(x, y, z); g.scale.setScalar(c); st.add(g); return g; }); return t => G.forEach((g, i) => { g.position.y = P[i][1] + Math.sin(t * .9 + i * 1.9) * .28; g.rotation.z = Math.sin(t * .6 + i) * .015; }); }
export function sea() {
  const s = stage(SEA); s.key.color.set('#ffb87a'); s.keyDir = V(.45, .5, -.8).normalize(); const fl = isles(s), m = hero(), b = board(), rig = s.add(group(m, b)), fill = new T.PointLight('#ffd9b8', 60, 26, 1.5), le = s.add(spark()); s.hero = rig; heroLayer(b); rig.add(fill); fill.position.set(2.5, 4, 5);
  const path = t => key(t, [14, [1.5, 30, 0]], [16, [3.4, 6, -7]], [17.4, [-3, 6.2, -8]], [18.6, [3.6, 6.8, -9]], [20, [-4, 5.6, -7]], [21.3, [1.5, 5.4, -10]], [22.4, [0, 3, -34]]), tr = trail(s, path, 240, 1.6, '#ffb24d', .05, 1), ti = text3('일곱 곳의 모험', 3.1, .7, gold()); ti.position.set(-2.6, 10.3, -20); s.add(ti); s.at.set(0, 5, -16);
  const mo = dust(s, 160, [40, 16, 30], [0, 1, -14], '#ffd9a0', 3, .035, 1.2), ride = t => key(t, [15.95, [-9, -1.5, -11]], [17.2, [-1.6, 3.7, -7.2]], [18.5, [2.6, 2.8, -5.6]], [19.5, [3.5, 2.6, .7]], [20.5, [3.2, 2.7, .3]], [21.2, [0, 3.7, -3]], [22, [0, 1.6, -26]]);
  return Object.assign(s, { update(t) {
    fl(t); mo(t); le.position.set(...path(t)); le.fly(t); le.scale.setScalar(1.3); le.rotation.set(.1, Math.sin(t * 2) * .5, Math.sin(t * 3) * .2); tr(t); s.fcol = '#ffe3ad'; s.fd = 1 - out(pr(t, 14, .6)); s.brk = false; ti.visible = t > 17.4;
    if (t < 15.95) { // 구름 사이로 떨어진다
      const k = (t - 14) / 2, y = mix(46, 8, k); rig.position.set(Math.sin(t * 5) * .5, y, 0); rig.rotation.set(Math.sin(t * 4) * .35 + .5, t * 1.3, Math.sin(t * 6) * .4); b.position.set(1.6 + Math.sin(t * 3), -3.6, 1.2); b.rotation.set(t * 3, t * 2, 0); b.scale.setScalar(.6); m.position.y = 0; m.rotation.y = 0;
      m.pose(t, { mouth: 'open', wide: 1, brow: 1, worry: 1, l: 2.1 + Math.sin(t * 22) * .4, r: 2.1 + Math.cos(t * 21) * .4, wind: [0, 2.6, 0], scarf: 2.3, walk: 1, bob: 0 }); s.cam([Math.sin(t * 3) * 1.5 + .6, y + mix(6, 4.4, k), mix(6.6, 7.6, k)], [rig.position.x * .6, y + 1.6, 0], { fov: 46, ap: .05, roll: Math.sin(t * 4) * .14 }); return;
    }
    // 편지 봉투를 타고 솟아오른다
    const P = ride(t), vx = (ride(t + .04)[0] - P[0]) / .04, aw = lerpS(21.1, 21.6, t), wink = t > 19.45 && t < 20.25, fly = lerpS(21.15, 22, t); rig.position.set(P[0], P[1] + Math.sin(t * 3.2) * .16, P[2]); rig.rotation.set(mix(0, -.25, aw), mix(mix(.9, .1, lerpS(16.5, 17.6, t)), Math.PI, aw), -vx * .045);
    b.position.set(0, -.12, 0); b.rotation.set(0, .2, Math.sin(t * 3) * .04); b.scale.setScalar(1); m.position.y = Math.sin(cl((t - 17.3) / .9) * 3.1416) * 2.3; m.rotation.y = io(pr(t, 17.3, .9)) * hz;
    m.pose(t, { mouth: t < 21 ? 'open' : 'smile', l: 1.5 + Math.sin(t * 3) * .2, r: wink ? 2.7 + Math.sin(t * 15) * .25 : 1.5 - Math.sin(t * 3) * .2, wind: [-.6 - vx * .1, .25, mix(-1.5, 1.8, aw)], scarf: 2.3, tilt: wink ? -.22 : Math.sin(t * 2.4) * .07, brow: .5, bob: .4, look: wink ? [0, 0] : [cl(le.position.x * .3, -1, 1), .2], blink: wink && t < 20 ? .07 : undefined, sq: t > 18.2 ? Math.exp((18.2 - t) * 9) * .12 : 0 });
    ti.ch.forEach((g, i) => { const k = spring(t, 17.55 + i * .07, 1.7, .5); g.position.y = (1 - k) * -7; g.rotation.y = (1 - k) * 1.6; g.scale.setScalar(Math.max(.01, k)); }); ti.position.y = 10.3 + Math.max(0, t - 21) ** 2 * 9; s.brk = t > 18.7 && t < 21.3;
    s.cam(key(t, [15.95, [-4, 9.5, 16]], [18.2, [0, 5.2, 11.2]], [21.1, [.6, 4.9, 9.6]], [22, [0, 4.6, -8]]), key(t, [15.95, [2, 3, -24]], [18.2, [0, 6.6, -16]], [21.1, [0, 6.3, -16]], [22, [0, 4, -40]]), { fov: mix(40, 58, fly), ap: .045, focus: key(t, [16, 24], [18.2, 17], [19.4, 9.5], [21.2, 11], [22, 20]), roll: mix(.1, 0, out(cl((t - 15.95) / .9))) });
    if (t > 21.6) { s.fcol = '#ffe0a8'; s.fd = inn(pr(t, 21.6, .4)) * .9; }
  } });
}

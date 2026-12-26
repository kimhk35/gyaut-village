// 놀이 열한 개가 함께 쓰는 무대 도구: 사람, 소품, 누르기, 아래쪽 카드, 종이, 카메라, 되돌리기
import { T, kid, cl } from '../../teaser/kit.js';
const near2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), turn = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
export const DOOR = { learn: [-7.9, 8.7], post: [-1.7, 9.2], art: [7.9, 8.7], secret: [-4.4, 1.5], study: [5.6, 1.4], rest: [-7.6, -5.8], plaza: [6.4, -7.1] };
export function stage(G) {
  const { c, cb, game, root, P, say: say0, bubble, hush, wait, sfx, things, E, low, act, ui } = G, { ground, PROP, hero } = c, acts = [], tweens = [], walls = []; P.top = 2.1; low.classList.add('deck');
  c.kids.forEach(k => { k.visible = false; }); game.off = () => { c.kids.forEach(k => { k.visible = true; }); hero.visible = true; c.picnic.visible = false; root.traverse(o => { if (o.isMesh && o.material.map) { o.material.map.dispose(); o.material.dispose(); } }); };
  const shade = o => { o.traverse(m => { if (m.isMesh) m.castShadow = true; }); return o; }, block = () => G.block(walls.map(w => [w.x, w.z, w.solid]));
  const tells = new Set(), say = (...a) => { tells.forEach(w => hush(w)); tells.clear(); return say0(...a); };
  const K = { G, c, cb, P, say, hush, wait, sfx, E, PROP, ground, round: cb.round || 0, light: d => c.light(d),
    // 소품 하나. solid 는 못 지나가는 반지름, touch 가 있으면 누를 수 있다
    put(mesh, x, z, o = {}) { const p = { mesh, x, z, top: 1.9, up: .8, r: 1.8, ...o }; mesh.position.set(x, ground(x, z) + (o.y || 0), z); mesh.rotation.y = o.face || 0; root.add(shade(mesh)); if (p.solid) { walls.push(p); block(); } if (p.touch) things.push(p); return p; },
    swap(p, mesh) { root.remove(p.mesh); mesh.position.copy(p.mesh.position); mesh.rotation.copy(p.mesh.rotation); p.mesh = mesh; root.add(shade(mesh)); return p; },
    del(p) { root.remove(p.mesh); for (const L of [things, walls, acts]) { const i = L.indexOf(p); if (i >= 0) L.splice(i, 1); } block(); hush(p); },
    who(i, x, z, o = {}) { const m = o.mesh || kid(i); if (!o.mesh) m.scale.setScalar(o.size || .74); if (o.gray) m.traverse(q => { if (q.isMesh && ['4a352b', '2f2a2a', '7a4a2c', '332c3d'].includes(q.material.color?.getHexString())) { q.material = q.material.clone(); q.material.color.set('#e4e0da'); } }); const p = K.put(m, x, z, { rad: .5, top: 2 * (o.size || .74) + .35, r: 1.8, way: [], v: 3.2, face: 0, i, ...o }); if (!p.touch) things.push(Object.assign(p, { on: false })); acts.push(p); return p; },
    go: (o, x, z, v = 3.2) => new Promise(r => { o.way = [[x, z]]; o.v = v; o.ok = r; }),
    tween: (s, f) => new Promise(r => { tweens.push([0, s, f, r]); f(0); }),
    fly: async (m, x, z, y = 0, s = .6) => { const a = m.position.clone(), h = ground(x, z) + y; await K.tween(s, k => { m.position.set(a.x + (x - a.x) * k, a.y + (h - a.y) * k + Math.sin(k * Math.PI) * 1.1, a.z + (z - a.z) * k); }); },
    grow: m => K.tween(.5, k => { m.scale.setScalar(Math.max(.01, 1 - (1 - k) ** 3 * Math.cos(k * 7))); }),
    view: (x, z, half = 5.1, o = {}) => { const f = (w, r) => ({ f: { x: r < 1 ? (o.follow ? cl((o.follow.x === undefined ? P : o.follow).x, -(o.lim || 2.6), o.lim || 2.9) : o.tx ?? x) : x, y: ground(x, z) + (o.y ?? 1), z: z - (r < 1 ? 3 : 1.5) * (o.up ?? 1) }, d: Math.max(o.min || 15, (r < 1 ? o.tall || half : half) / (.2493 * r)), p: o.p || .5, y: 0, e: 3 }); G.look(f); }, free: () => G.look(null),
    quiet: () => { tells.forEach(w => hush(w)); tells.clear(); }, tell: (t, s = 4, w = P) => { K.quiet(); const e = bubble(w, [E('p', {}, t)]); tells.add(w); wait(s).then(() => { if (G.says.get(w)?.e === e) hush(w); }); return e; },
    ask: (w, t, pick, o = {}) => say(w, t, { pick, tall: 1, ...o }),
    fade: async f => { const d = E('div', { class: 'g3fade' }); ui.append(d); G.freeze(true); await wait(.45); await f(); await wait(.25); d.classList.add('out'); await wait(.45); d.remove(); G.freeze(false); },
    at: (x, z, f = 0) => { P.x = x; P.z = z; P.way = []; P.face = f; },
    // 아래쪽 카드 [글, 누르면, {on, off, k}]
    deck: L => low.replaceChildren(...L.filter(Boolean).map(q => q.nodeType ? q : E('button', { class: 'g3card', ...(q[2]?.k ? { 'data-k': q[2].k } : {}), ...(q[2]?.on === undefined ? {} : { 'aria-pressed': String(!!q[2].on) }), ...(q[2]?.off ? { disabled: '' } : {}), onclick: () => { sfx.pop(); q[1](); } }, q[0]))),
    hud: (...t) => E('div', { class: 'g3hud' }, ...t), dots: (n, all, t) => E('span', { class: 'g3dots', role: 'img', 'aria-label': `${t} ${n}` }, t, Array.from({ length: all }, (_, i) => E('i', { class: i < n ? 'on' : '' }))),
    paper: (title, kids, btn = '다 읽었어요') => new Promise(r => { G.freeze(true); const p = E('div', { class: 'g3paper', role: 'dialog', 'aria-label': title }, E('h2', {}, title), kids, E('button', { class: 'g3pick', onclick: () => { p.remove(); G.freeze(false); r(); } }, btn)); ui.append(p); p.querySelector('.g3pick').focus({ preventScroll: true }); }),
    shot: (x, z, zoom = 3) => G.photo({ x, z, zoom, mesh: { rotation: { y: -.35 } }, all: 1 }),
    // 끝: 결과를 적고 되돌릴지 정리할지 묻는다
    async end(o) { acts.forEach(p => { p.look = { x: p.x * .6, z: 30 }; }); cb.did(2); cb.log(o.log, o.bad); if (K.round) cb.did(3); if (o.pic) { cb.pics.push([o.pic, `${cb.pics.length + 1}번째`]); while (cb.pics.length > 4) cb.pics.shift(); } if (!o.bad) sfx.win(); if (await K.ask(o.who || M, o.say, o.bad ? [['시간을 되돌리기', 1, '⏪'], ['이제 정리하기', 0, '📖']] : [['이제 정리하기', 0, '📖'], ['시간을 되돌리기', 1, '⏪']])) cb.again(); else cb.finish(cb.pics); } };
  const M = K.M = { mesh: hero, moa: 1, x: 0, z: 10.9, face: .1, top: 2.7, up: 1, r: 2.1, rad: .62, way: [], v: 3.6, label: '모아에게 말 걸기', on: false }; things.push(M); acts.push(M);
  K.moaAt = (x, z, f = .1) => { M.x = x; M.z = z; M.face = f; M.way = []; };
  let nearNow = null; game.each = (t, dt) => {
    for (let i = tweens.length; i--;) { const w = tweens[i]; w[0] += dt; const k = cl(w[0] / w[1]); w[2](k); if (k >= 1) { tweens.splice(i, 1); w[3](); } }
    for (const p of acts) { let on = false; if (p.way.length) { const [a, b] = p.way[0], d = Math.hypot(a - p.x, b - p.z), l = p.v * dt; on = true; p.face = turn(p.face, Math.atan2(a - p.x, b - p.z), Math.min(1, dt * 9)); if (d <= l) { p.x = a; p.z = b; p.way.shift(); if (!p.way.length) { const f = p.ok; p.ok = null; f?.(); } } else { p.x += (a - p.x) / d * l; p.z += (b - p.z) / d * l; } } else { const w = p.look || (near2(p, P) < 4.5 ? P : null), to = w ? Math.atan2(w.x - p.x, w.z - p.z) * (w === P ? 1 : .8) : p.rest || 0; p.face = turn(p.face, to, Math.min(1, dt * 5)); }
      p.mesh.position.set(p.x, ground(p.x, p.z) + (on ? Math.abs(Math.sin(t * 10 + (p.i || 0))) * .1 : p.joy ? Math.abs(Math.sin(t * 6 + (p.i || 0))) * .16 : 0) + (p.moa ? .02 : 0), p.z); p.mesh.rotation.y = p.face; const talk = G.says.has(p);
      if (p.moa || p.bot) p.mesh.pose(t * .55, { tilt: .14, bob: .4, mouth: talk ? 'open' : 'smile', ...(talk || p.joy ? { r: 2.45 + Math.sin(t * 5) * .16, re: .35 } : {}) }); else p.mesh.pose(t, p.sad ? { nod: .32, tilt: .08, l: .2, r: .2 } : { tilt: Math.sin(t * 1.1 + p.i) * .1, r: talk || p.joy ? 2.4 + Math.sin(t * 5 + p.i) * .25 : .5, l: .5 }); }
    let b = null, m = 9; if (!G.frozen) for (const p of things) { if (p.on === false || !p.touch) continue; const d = near2(p, P); if (d < p.r + .7 && d < m) { m = d; b = p; } } const L = b ? (typeof b.label === 'function' ? b.label() : b.label) || '살펴보기' : null; if (b !== nearNow || L !== act.dataset.l) { nearNow = b; act.dataset.l = L; act.replaceChildren(...(b ? [E('button', { class: 'g3do', onclick: () => { sfx.pop(); G.reach(b); } }, L)] : [])); }
    K.each?.(t, dt);
  };
  const api = game.api = { P, M, get phase() { return K.phase; }, get solid() { return things.filter(t => t.rad && t.mesh.visible); }, go: (x, z) => G.walkTo(x, z), reach: k => { const p = things.find(t => t.key === k && t.on !== false); if (!p) throw Error('없음 ' + k); G.reach(p); }, at: k => G.screen(things.find(t => t.key === k)) }; K.api = api; M.key = 'moa';
  return K;
}

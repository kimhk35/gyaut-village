// 덤 수업 둘. errand = 스스로 일하는 모아(AI 에이전트), ropes = 마을 지식 지도(온톨로지). 내용은 plus.js 의 data
import { T, group, box, ball, cyl } from '../../teaser/kit.js';
import { stage } from './stage.js';
import { intro } from './games1.js';
import { follow, spare } from './logic.mjs';
const MODES = [[['혼자 해도 돼', '👍'], ['먼저 물어봐', '🙋'], ['하지 마', '🚫']], [['스스로 하기', '👍'], ['먼저 묻기', '🙋'], ['하지 않기', '🚫']]], short = t => (t.length > 7 ? '' : ' ' + t);

// 13 일마다 어디까지 맡길지 정하고, 모아가 스스로 하는 것을 지켜본다
async function errand(K) {
  const { M, cb } = K, D = cb.data, J = D.jobs, set = J.map(() => null), N = J.length, F = D.formal, MODE = MODES[F ? 1 : 0], w = (a, b) => (F ? b : a); K.phase = 'talk'; K.moaAt(0, 10.7); K.at(1.8, 12, -2);
  const hud = () => K.deck([K.hud(K.dots(set.filter(x => x !== null).length, N, cb.easy ? '' : '정한 일 '))]), face = (i, m) => K.PROP.sign(J[i].i + (m === null ? '' : '/' + MODE[m][1]), 1.35), at = i => { const a = N > 4 ? 3 : 2, row = i < a ? 0 : 1, n = row ? N - a : a, c = row ? i - a : i; return [(c - (n - 1) / 2) * 3.5, row ? 15.3 : 13]; };
  const S = J.map((j, i) => { const p = K.put(face(i, null), ...at(i), { key: 'j' + i, solid: .7, top: 2.1, r: 1.8, label: () => `${j.i} ${j.t}`, touch: async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; set[i] = await K.ask(p, `${j.t}. ${w('모아에게 어떻게 맡길까요?', '어디까지 맡길까요?')}`, MODE.slice(0, D.modes).map((m, q) => [m[0], q, m[1]])); K.swap(p, face(i, set[i])); K.grow(p.mesh); K.sfx.snap(); hud(); K.phase = 'walk'; if (!set.includes(null)) K.tell(w('다 정했어요. 모아에게 가요!', '다 정했습니다. 모아에게 가세요.'), 4); } }); return p; });
  M.on = true; M.label = '🤝 맡기기'; M.touch = async () => { if (K.phase !== 'walk') return; if (set.includes(null)) return void await K.say(M, w('아직 정하지 않은 일이 있어요. 그림판을 모두 봐 주세요.', '아직 정하지 않은 일이 있습니다. 그림판을 모두 확인해 주세요.')); if (await K.ask(M, w('이대로 맡길래요?', '이대로 맡기겠습니까?'), [[w('응, 부탁해!', '맡기기'), 1, '👍'], ['더 볼래', 0, '👀']].map(x => (F && !x[1] ? ['다시 보기', 0] : x)))) run(); };
  await intro(K, ...D.open); K.phase = 'walk'; hud(); K.tell(w('그림판을 눌러 하나씩 정해요.', '그림판을 눌러 하나씩 정하세요.'));
  async function run() {
    K.phase = 'go'; G0(true); K.view(0, 13, 5.4, { tall: 3.4, follow: M, lim: 3 }); K.at(-5.4, 11.4, 1.2); const R = []; let bad = 0;
    for (const [i, j] of J.entries()) { const p = S[i], m = set[i]; let say, ok = true, how = MODE[m][0];
      await K.go(M, p.x + (p.x > 2 ? -1.35 : 1.35), p.z - .5, 5); M.look = p;
      if (m === 0) { let stop = false; if (j.self[1]) { let hit; const tap = new Promise(r => { hit = r; }); K.tell(j.go, 6, M); K.deck([['✋ 멈춰!', () => { stop = true; hit(); }, { k: 'stop' }]]); cb.point?.(K.G.low.querySelector('button')); await Promise.race([K.wait(cb.list?.() ? 15 : cb.easy ? 5 : 4), tap]); K.deck([]); K.quiet(); } say = stop ? w('멈췄어요! 이건 먼저 물어볼 일이었네요.', '멈췄습니다. 먼저 물어야 할 일이었습니다.') : j.self[0]; ok = stop || !j.self[1]; if (stop) how += ', 사람이 멈춤'; }
      else if (m === 1) { const a = await K.ask(M, j.ask[0], [[w('응, 그렇게 해', '허락하기'), 1, '👍'], [w('잠깐, 안 돼', '허락하지 않기'), 0, '✋']]); ok = a === j.ask[1]; say = j.ask[ok ? 2 : 3]; how += a ? ', 허락함' : ', 허락하지 않음'; }
      else { say = j.no[0]; ok = !j.no[1]; }
      ok ? K.sfx.good() : K.sfx.hmm(); await K.say(M, say); M.look = null; K.put(K.PROP.lantern(ok ? '#ffd25a' : '#a9a59a', .8, ok), p.x + (p.x > 2 ? 1 : -1), p.z + .2); if (!ok) bad++; R.push([j, how, say, ok]); }
    const late = spare(J, set) > 1; if (late) { bad++; K.light(1); K.sfx.hmm(); } await K.go(M, 0, 11, 5); if (late) await K.say(M, w('작은 일까지 다 물어보다가 해가 졌어요.', '작은 일까지 모두 묻느라 해가 졌습니다.'));
    if (D.book) await K.paper('모아가 남긴 기록', K.E('ol', {}, R.map(([j, how, say, ok]) => K.E('li', {}, `${j.t} (${how}) `, K.E('small', {}, `${ok ? '괜찮음' : '문제 생김'}. ${say}`)))), w('다 읽었어요', '확인했습니다'));
    const n = [0, 1, 2].map(m => set.filter(x => x === m).length); K.end({ bad, pic: K.shot(0, 13.6, 3.6), log: `${N}가지 일 가운데 ${['혼자 하게', '먼저 묻게', '하지 않게'].map((t, m) => (n[m] ? `${n[m]}가지는 ${t}` : '')).filter(Boolean).join(', ')} 맡겼고,`, say: bad ? D.bad : D.good }); }
  const G0 = f => K.G.freeze(f);
}

// 14 줄로 이은 지도를 모아가 그대로 따라가며 답한다
async function ropes(K) {
  const { M, cb } = K, D = cb.data, F = D.formal, w = (a, b) => (F ? b : a), L = D.fixed.map(x => [...x]), tiers = Math.max(...D.nodes.map(n => n.r)) + 1, NODE = Object.fromEntries(D.nodes.map(n => [n.k, n])), COL = ['#c98a3b', '#4f8fc4', '#7a5ba8']; let held = null; const lines = []; K.phase = 'talk'; K.moaAt(-5.3, 12.2, .9); K.at(-3.6, 12.4, 2);
  const row = r => (tiers > 3 ? [15.2, 13.5, 11.8, 10.1] : [15.2, 13, 10.8])[r], name = n => (n.i ? n.i + ' ' : '') + n.t;
  const rope = l => { const a = S[l[0]], b = S[l[2]], g = K.ground, A = new T.Vector3(a.x, g(a.x, a.z) + .85, a.z), B = new T.Vector3(b.x, g(b.x, b.z) + .85, b.z), C = A.clone().lerp(B, .5); C.y -= .3; const c = D.nodes.length && l[1] === 'has' ? '#5fae72' : COL[D.rels.findIndex(r => r[0] === l[1])] || COL[0], m = new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(A, C, B), 20, .07, 8), new T.MeshStandardMaterial({ color: c })), q = B.clone().sub(A).normalize(), k = new T.Mesh(new T.ConeGeometry(.2, .42, 10), m.material); k.position.copy(A.clone().lerp(B, .72)); k.position.y -= .2; k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q); const o = new T.Group(); o.add(m, k); K.G.root.add(o); return o; };
  const draw = () => { lines.forEach(o => { K.G.root.remove(o); o.children[0].geometry.dispose(); }); lines.length = 0; L.forEach(l => lines.push(rope(l))); hud(); }, hud = () => K.deck([K.hud(held ? `🪢 ${name(NODE[held])} ➜ ❓` : `🪢 ${L.length}`)]);
  const S = {}; for (const n of D.nodes) { const same = D.nodes.filter(q => q.r === n.r), i = same.indexOf(n), p = S[n.k] = K.put(K.PROP.sign((n.i ? n.i + '/' : '') + n.s, 1.5), (i - (same.length - 1) / 2) * (same.length > 3 ? 2.6 : 3.1) + .7, row(n.r), { key: n.k, solid: .6, top: 1.9, r: 1.5, label: () => `🪢${short(n.t)} ${held === n.k ? '줄 놓기' : held ? '여기에 잇기' : '줄 잡기'}`, touch: () => tie(n) }); p.mesh.rotation.x = -.32; }
  const tie = async n => { if (K.phase !== 'walk') return; if (!held) { held = n.k; K.sfx.pop(); hud(); K.tell(w('줄을 잡았어요. 이을 곳을 눌러요.', '줄을 잡았습니다. 이을 곳을 누르세요.'), 3); return; } if (held === n.k) { held = null; K.sfx.pop(); return hud(); } const [a, b] = NODE[held].r < n.r ? [NODE[held], n] : [n, NODE[held]]; held = null; if (a.r === b.r) { K.sfx.hmm(); hud(); return K.tell(w('이 둘은 나란히 있어요. 위쪽 그림에 이어 봐요.', '같은 줄에 있는 것끼리는 잇지 않습니다. 위쪽 표지에 이어 보세요.'), 4); }
    const i = L.findIndex(l => l[0] === a.k && l[2] === b.k); if (i >= 0) { if (D.fixed.some(f => f[0] === a.k && f[2] === b.k)) { hud(); return K.tell(w('이 줄은 처음부터 있던 줄이에요.', '처음부터 있던 줄입니다.'), 3); } L.splice(i, 1); K.sfx.pop(); draw(); return K.tell(w('줄을 풀었어요.', '줄을 풀었습니다.'), 2); }
    K.phase = 'busy'; let r = 'has'; if (!b.has) r = D.rels.length > 1 ? await K.ask(S[b.k], `${a.t}, ${b.t}. ${w('무슨 줄로 이을까요?', '어떤 관계로 이을까요?')}`, D.rels.map(x => [x[1].replace('A', a.t).replace('B', b.t), x[0]])) : D.rels[0][0]; L.push([a.k, r, b.k]); K.sfx.snap(); draw(); K.phase = 'walk'; K.tell(b.has ? `${a.t}: ${b.t}` : (D.rels.find(x => x[0] === r)[1]).replace('A', a.t).replace('B', b.t), 3); };
  M.on = true; M.label = '❓ 물어보기'; M.touch = async () => { if (K.phase !== 'walk') return; if (await K.ask(M, w('이 줄만 따라가서 답할게요. 물어볼래요?', '이 지도만 따라가서 답하겠습니다. 시작할까요?'), [[w('응, 물어볼래', '묻기'), 1, '👍'], [w('더 이을래', '더 잇기'), 0, '🪢']])) quiz(); };
  await intro(K, ...D.open); const look = who => K.view(.2, 13, tiers > 3 ? 5.9 : 5.7, { y: .6, p: .98, tall: 3.5, follow: who, lim: 3.4 }); look(K.P); K.phase = 'walk'; draw(); K.tell(w('그림판 두 개를 차례로 누르면 줄이 이어져요.', '표지 두 개를 차례로 누르면 줄이 이어집니다.'), 5);
  async function quiz() { K.phase = 'go'; held = null; K.G.freeze(true); K.at(-5.4, 14.9, 1.4); look(M); let bad = 0; for (const q of D.ask) { K.deck([K.hud(q.t)]); await K.say(K.P, q.t); const way = follow(L, q.a, q.p, D.follow); let ok;
      if (way) { for (const k of way) { await K.go(M, S[k].x - .95, S[k].z + .35, 5.5); K.sfx.pop(); await K.wait(.25); } ok = q.yes; await K.say(M, `${way.map(k => NODE[k].t).join(' ➜ ')}. ${w('줄이 이어져 있어요. 그래요!', '길이 이어져 있습니다. 그렇습니다.')}`); }
      else { await K.go(M, S[q.a].x - .95, S[q.a].z + .35, 5.5); ok = !q.yes; await K.say(M, w('이어진 줄이 없어요. 그렇다고 말할 수 없어요.', '이어진 길이 없습니다. 그렇다고 말할 수 없습니다.')); if (q.open) { const a = await K.ask(M, q.open[0], [[q.open[1], 0], [q.open[2], 1]]); ok = !!a; } }
      ok ? K.sfx.good() : K.sfx.hmm(); await K.say(K.P, ok ? q.ok : way || q.open ? q.no : w('어, 그런데 줄이 빠졌나 봐.', '필요한 줄이 빠져 있습니다.')); if (!ok) bad++; }
    await K.go(M, -5, 12.2, 5.5); K.end({ bad, pic: K.shot(.4, 13, 4), log: `줄 ${L.length}개로 지도를 만들었고,`, say: bad ? D.bad : D.good }); }
}
const wrap = f => G => { f(stage(G)); };
export const EXTRA3 = { errand: wrap(errand), ropes: wrap(ropes) };

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
const { LEVELS } = req('../src/cases.js'); const { Rules } = req('../src/rules.js');
const big = Object.entries(LEVELS).filter(([k]) => k !== 'seed');

test('모아의 말은 수준마다 절반 넘게 맞다', () => {
  const s = LEVELS.seed.cases; assert.ok(s.filter(c => c.ok).length > s.length / 2);
  big.forEach(([k, L]) => { const l = L.cases.flatMap(c => c.lines); assert.ok(l.filter(x => x.ok).length > l.length / 2, k); });
});
test('살펴보기 횟수가 설계와 같다', () => {
  const want = { sprout1: [2, 2], sprout2: [3, 2], branch: [4, 2], fruit: [5, 3] };
  big.forEach(([k, L]) => L.cases.forEach(c => assert.deepEqual([c.looks.length, c.limit], want[k], c.id)));
});
test('정답 결정과 문장의 맞고 틀림이 서로 맞는다', () => {
  big.forEach(([, L]) => L.cases.forEach(c => {
    const bad = c.lines.filter(l => !l.ok);
    if (c.answer === 'use') assert.equal(bad.length, 0, c.id);
    if (c.answer === 'fix') { assert.equal(bad.length, 1, c.id); assert.ok(bad[0].best >= 0 && bad[0].best < bad[0].fix.length, c.id); }
    if (c.answer === 'drop') assert.ok(bad.length && bad.every(l => l.best === -1), c.id);
    ['use', 'fix', 'drop'].forEach(d => assert.ok(c.after[d], c.id + d));
  }));
});
test('초고·중·고에는 세 가지 결정이 모두 답으로 나온다', () => {
  ['sprout2', 'branch', 'fruit'].forEach(k => assert.equal(new Set(LEVELS[k].cases.map(c => c.answer)).size, 3, k));
});
test('까닭의 정답 자리가 한곳에 몰리지 않는다', () => {
  ['branch', 'fruit'].forEach(k => assert.ok(new Set(LEVELS[k].cases.map(c => c.why.best)).size > 1, k));
  big.forEach(([, L]) => L.cases.forEach(c => c.why && assert.ok(c.why.a[c.why.best])));
});
test('필요한 그림이 모두 있다', () => {
  const need = new Set(['village', 'post', 'moa', 'moa-happy', 'moa-think', ...Object.values(LEVELS).flatMap(L => L.cases.flatMap(c => [c.art, c.other].filter(Boolean)))]);
  need.forEach(n => assert.ok(fs.existsSync(new URL(`../src/img/${n}.webp`, import.meta.url)), n));
});
test('같은 단서를 두 번 눌러도 한 번만 줄고, 한도를 넘지 않는다', () => {
  const c = LEVELS.branch.cases[0]; let s = Rules.start(c);
  s = Rules.look(c, s, 0); s = Rules.look(c, s, 0); assert.equal(Rules.left(c, s), 1);
  s = Rules.look(c, s, 1); s = Rules.look(c, s, 2); assert.deepEqual(s.used, [0, 1]);
});
test('살펴보지 않고 정할 수 있고, 틀려도 다시 정하며, 첫 결정이 남는다', () => {
  const c = LEVELS.branch.cases[0]; let s = Rules.start(c);
  s = Rules.decide(c, s, 'use'); assert.equal(s.done, false);
  s = Rules.decide(c, s, 'fix'); assert.equal(s.done, true); assert.equal(s.tries[0], 'use');
  assert.equal(Rules.decide(c, s, 'drop').tries.length, 2);
});
test('고치기 판정', () => {
  const c = LEVELS.sprout1.cases[1];
  assert.equal(Rules.repair(c, 0, 0), 'fine'); assert.equal(Rules.repair(c, 1, 0), 'good'); assert.equal(Rules.repair(c, 1, 1), 'again');
});
test('돌아보기는 믿기와 거르기를 따로 센다', () => {
  const r = Rules.review([{ sound: true, first: 'drop' }, { sound: false, first: 'drop' }, { sound: false, first: 'use' }]);
  assert.deepEqual(r, { right: 1, trusted: 0, wrong: 2, caught: 1 });
  assert.match(Rules.words({ right: 1, trusted: 0, wrong: 1, caught: 1 }), /마음 놓고/);
});

// ── 마을 전체
const V = {}; { const vm = await import('node:vm'); const src = ['cases', 'learn', 'secret', 'more', 'rules', 'world'].map(f => fs.readFileSync(new URL('../src/' + f + '.js', import.meta.url), 'utf8').replace(/^if \(typeof module.*$/m, '')).join('\n'); vm.runInNewContext(src + ';Object.assign(V,{WORLD,SLOT,KIND,LV})', { V }); }
const every = Object.values(V.WORLD).flatMap(p => Object.entries(p.levels).flatMap(([k, L]) => L.cases.map((c, i) => ({ p, k, c, at: p.key + '.' + k + '.' + i + ' ' + (c.title || c.say) }))));
const combos = (n, r, s = 0) => r === 0 ? [[]] : Array.from({ length: n - s }, (_, i) => combos(n, r - 1, s + i + 1).map(q => [s + i, ...q])).flat();
test('일곱 곳 모두 다섯 갈래가 열려 있고 활동이 백 가지가 넘는다', () => { assert.equal(Object.keys(V.WORLD).length, 7); every.forEach(e => assert.ok(V.KIND[e.c.type], e.at)); assert.ok(every.length > 100, String(every.length)); console.log('활동', every.length); });
test('활동에 쓰는 그림이 모두 있다', () => every.forEach(({ c, at }) => [c.art, c.other, c.twist?.art, ...(c.items || []).map(i => i.art), ...(c.bins || []).map(b => b[0]), ...(c.pool || []).map(q => q.art), ...(c.tests || []).map(q => q.art), ...(c.opts || []).map(q => q.img)].filter(Boolean).forEach(n => assert.ok(fs.existsSync(new URL('../src/img/' + n + '.webp', import.meta.url)), at + ' ' + n))));
test('고르기: 정답이 하나, 살펴보기 횟수가 갈래에 맞는다', () => every.filter(e => e.c.type === 'opts').forEach(({ c, k, at }) => { assert.equal(c.opts.filter(o => o.ok).length, 1, at); assert.ok(c.opts.every(o => o.say), at); assert.deepEqual([c.looks.length, c.limit], { sprout1: [2, 2], sprout2: [3, 2], branch: [4, 2], fruit: [5, 3] }[k], at); if (['branch', 'fruit'].includes(k)) assert.ok(c.why, at); if (c.why) assert.ok(c.why.a[c.why.best], at); }));
test('고르기의 정답 자리가 한곳에 몰리지 않는다', () => { const o = every.filter(e => e.c.type === 'opts').map(e => e.c.opts.findIndex(q => q.ok)); [0, 1, 2].forEach(i => assert.ok(o.filter(v => v === i).length < o.length * .7, i + ': ' + o)); });
test('가르치기와 약속 정하기는 풀 수 있고, 아무렇게나 골라서는 안 풀린다', () => every.forEach(({ c, at }) => {
  const f = { teach: q => Rules.teach(c, q), rules: q => Rules.policy(c, q) }[c.type]; if (!f) return; const all = combos((c.pool || c.cards).length, c.pick), ok = all.filter(q => f(q).every(r => r.ok));
  assert.ok(ok.length > 0 && ok.length <= all.length / 2, at + ' ' + ok.length + '/' + all.length); }));
test('비밀 가리기는 풀 수 있고, 다 가려도 안 가려도 안 된다', () => every.filter(e => e.c.type === 'mask').forEach(({ c, at }) => { const ok = q => { const m = Rules.mask(c, q); return !m.open.length && !m.lost.length; }, h = c.parts.flatMap((p, i) => p.k === 'hide' ? [i] : []), a = c.parts.flatMap((p, i) => p.t ? [i] : []); assert.ok(ok(h) && !ok([]) && !ok(a), at); }));
test('몇 명인지 세기: 가리기 전에는 적고, 알맞은 한 조각만 답이다', () => every.filter(e => e.c.type === 'crowd').forEach(({ c, at }) => { assert.equal(Rules.crowd(c, []), 1, at); assert.equal(c.parts.filter((p, i) => p.f && Rules.crowd(c, [i]) >= c.goal).length, 1, at); }));
test('계획 세우기는 딱 하루 여유가 있다', () => every.filter(e => e.c.type === 'plan').forEach(({ c, at }) => { const need = c.groups.reduce((n, g) => n + Math.max(0, Math.ceil((c.goal - g.base) / g.step)), 0); assert.equal(c.days - need, 1, at); }));
test('나누기는 두 바구니를 모두 쓰고, 대화는 차례마다 알맞은 말이 하나다', () => every.forEach(({ c, at }) => { if (c.type === 'sort') { assert.equal(new Set([...c.items, ...(c.twist ? [c.twist] : [])].map(i => i.bin)).size, 2, at); assert.ok(c.items.every(i => i.hint), at); } if (c.type === 'talk') c.turns.forEach(t => assert.equal(t.a.filter(a => a[2]).length, 1, at)); }));

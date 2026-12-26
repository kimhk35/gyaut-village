// 유치원 놀이 열두 개. 말은 소리로 들려주고 고르는 것은 그림으로. 글자를 몰라도 끝까지 할 수 있다
import { T, group, box, ball, cyl } from '../../teaser/kit.js';
import { stage, DOOR } from './stage.js';
import { intro, hands, book } from './games1.js';
const YN = (a, b, x = '👍', y = '✋') => [[a, 1, x], [b, 0, y]], wheels = p => { p.mesh.add(...[-1, 1].map(s => { const w = cyl('#4a5a63', [s * .62, .42, -.05], .42, .09); w.rotation.z = Math.PI / 2; return w; }), box('#4f8fc4', [0, .75, -.5], [.95, .8, .1], .04)); return p; };
const flower = (c, k = 1) => { const g = group(cyl('#6fa04a', [0, .35, 0], .04, .7), [0, 1, 2, 3, 4].map(i => ball(c, [Math.sin(i * 1.257) * .17, .8 + Math.cos(i * 1.257) * .17, 0], [.13, .13, .06])), ball('#c98a3b', [0, .8, .04], .09)); g.scale.setScalar(k); return group(g); };
const toy = () => group(ball('#4f8fc4', [0, .4, 0], .4), ball('#fffaf0', [0, .4, 0], [.41, .09, .41])), dots = (K, n, all) => K.hud(K.dots(n, all, ''));

// 1 누가 배고플까: 밥 세 그릇을 살아 있는 친구에게
async function feed(K) {
  const { M } = K, sprout = group(cyl('#6fa04a', [0, .3, 0], .05, .6), ball('#83b558', [-.2, .6, 0], [.24, .1, .14]), ball('#6fa04a', [.2, .7, 0], [.24, .1, .14]), cyl('#a8643f', [0, .08, 0], .3, .2)), phone = group(box('#22343a', [0, .6, 0], [.62, 1.1, .14], .08), box('#9fd0dc', [0, .62, .08], [.5, .86, .02], .01));
  const D = [[K.PROP.rabbit(false, '#f4ead9', .95), 1, '냠냠! 토끼가 쑥 자랐어요.', '토끼'], [toy(), 0, '공은 먹지 않아요. 데굴데굴 구르기만 해요.', '공'], [sprout, 1, '꿀꺽꿀꺽! 새싹이 물을 먹고 쑥 자랐어요.', '새싹'], [phone, 0, '전화기는 소리가 나지만 먹지 않아요.', '전화기'], [K.PROP.cat(.55), 1, '냠냠! 고양이가 쑥 자랐어요.', '고양이'], [K.PROP.bot('#cfd8dc', '로봇'), 0, '로봇은 말해도 먹지 않아요. 사람이 만들었어요.', '로봇']]; let left = 3; const fed = new Set(); K.phase = 'talk'; K.moaAt(0, 10.5); K.at(1.8, 11.9, -2);
  const hud = () => K.deck([K.hud('🥣'.repeat(left) || '다 나누어 주었어요')]);
  const S = D.map((d, i) => { const p = K.put(group(d[0]), [-4, 0, 4, -2.4, 2, 5.4][i], i < 3 ? 13 : 15.4, { key: 'e' + i, solid: .75, top: i === 5 ? 2.4 : 1.8, r: 1.8, label: '🥣 밥 주기', touch: async () => { if (K.phase !== 'walk') return; if (fed.has(i)) return K.tell('벌써 주었어요.', 2); K.phase = 'busy'; fed.add(i); left--; hud(); const b = K.put(group(cyl('#e98a72', [0, .1, 0], .26, .16), ball('#fffaf0', [0, .18, 0], [.2, .08, .2])), p.x + .75, p.z + .55); await K.wait(.5); if (d[1]) { K.sfx.good(); await K.tween(.8, k => { p.mesh.scale.setScalar(1 + .4 * k + Math.sin(k * 9) * .05); }); K.del(b); } else K.sfx.hmm(); await K.say(p, d[2]); K.phase = 'walk'; if (!left) fin(); } }); return p; });
  await intro(K, '밥과 물이 세 그릇 있어요. 배고프거나 목마른 친구에게 주세요!', '먹고 자라는 친구는 누구일까요?'); K.phase = 'walk'; hud(); K.tell('친구를 눌러 보세요.');
  async function fin() { K.phase = 'go'; const no = S.filter((p, i) => D[i][1] && !fed.has(i)); for (const p of no) { K.sfx.hmm(); await K.say(p, `${D[S.indexOf(p)][3]}는 아직 배고파요.`.replace('새싹는', '새싹은').replace('배고파요', p === S[2] ? '목말라요' : '배고파요')); } K.end({ bad: no.length, pic: K.shot(0, 14, 3.4), log: '밥 세 그릇을 나누어 주었고,', say: no.length ? '저랑 공은 먹지 않아요. 먹고 자라는 친구를 다시 찾아볼까요?' : '먹고 자라는 친구를 모두 찾았어요!' }); }
}

// 2 잎 두 장: 모아가 본 모양만 알아본다
async function leaves(K) {
  const { M, cb } = K, I = cb.IMG, L = [['ginkgo', 0, '노랑'], ['ginkgo-green', 0, '초록'], ['maple', 1, '빨강'], ['maple-yellow', 1, '노랑']], NM = ['은행잎', '단풍잎'], got = []; K.phase = 'talk'; K.moaAt(0, 10.8); K.at(1.8, 12, -2);
  const S = L.map((l, i) => { const p = K.put(K.PROP.board(I[l[0]], '', 1.5), [-4.4, -1.6, 1.6, 4.4][i], 14.2, { key: 'b' + i, solid: .8, top: 2.4, r: 1.8, label: '👀 보여 주기', touch: async () => { if (K.phase !== 'walk') return; if (got.includes(i)) return K.tell('벌써 보여 주었어요.', 2); K.phase = 'busy'; got.push(i); K.at(p.x + (p.x > 0 ? -1.7 : 1.7), 13.2, p.x > 0 ? 1 : -1); await K.go(M, p.x, 12.6, 5); M.look = p; K.sfx.good(); await K.say(M, `이건 ${NM[l[1]]}! 잘 봤어요.`); M.look = null; K.deck([dots(K, got.length, 2)]); K.phase = 'walk'; if (got.length === 2) test(); } }); return p; });
  await intro(K, '저는 나뭇잎을 배우고 싶어요.', '잎을 두 장만 보여 주세요. 그다음 제가 맞혀 볼게요!'); K.phase = 'walk'; K.deck([dots(K, 0, 2)]); K.tell('보여 줄 잎을 눌러요.');
  async function test() { K.phase = 'go'; let A, bad = 0; await K.fade(() => { S.forEach(K.del); K.view(0, 13, 4.4); K.at(3.6, 12.6, -1); K.moaAt(0, 11.4); A = [1, 2].map((i, j) => [L[i], K.put(K.PROP.board(I[L[i][0]], '', 1.8), -1.9 + j * 3.8, 14)]); }); K.G.freeze(true); const X = got.map(i => L[i]);
    for (const [l, p] of A) { M.look = p; const g = (X.find(x => x[1] === l[1]) || X.find(x => x[2] === l[2]) || X[0])[1], ok = g === l[1]; await K.say(M, `음… 이건 ${NM[g]}!`); ok ? K.sfx.good() : K.sfx.hmm(); if (!ok) { bad++; await K.say(K.P, `아니야, ${NM[l[1]]}이야.`); } K.put(group(ball(ok ? '#5fae72' : '#e06a5a', [0, 0, 0], .2)), p.x + .9, p.z + .1, { y: 2.2 }); } M.look = null;
    K.end({ bad, pic: K.shot(0, 13.6, 2.8), log: '잎 두 장을 보여 주었고,', say: bad ? '한 가지 모양만 봐서 헷갈렸어요. 다른 모양도 보여 줄래요?' : '두 가지 모양을 봐서 색이 달라도 알았어요!' }); }
}

// 3 말 징검다리
async function hops(K) {
  const { M } = K, Q = [['토끼가 깡충깡충', ['🏃', '뛰어요', 1], ['🏊', '헤엄쳐요', 0]], ['새가 하늘을', ['🍚', '먹어요', 0], ['🕊️', '날아요', 1]], ['밤하늘에 별이', ['✨', '반짝여요', 1], ['🐶', '멍멍 짖어요', 0]]]; let q = 0, bad = 0, S = []; K.phase = 'talk'; K.moaAt(-5, 13.2, 1.2); K.at(-3.4, 15.4, 2.6);
  const w = K.who(3, 5.6, 13, { rest: -1 }), lay = () => { S.forEach(p => { p.on = false; }); S = Q[q].slice(1).map((a, i) => { const s = K.PROP.sign(a[0], 1); s.position.z = -.6; return K.put(group(cyl('#b9b4a6', [0, .08, 0], .8, .16), s), -2.6 + q * 2.7, i ? 14.7 : 12, { key: 'h' + i, top: 2, r: 1.6, label: `${a[0]} ${a[1]}`, touch: () => hop(a, i) }); }); };
  const hop = async (a, i) => { if (K.phase !== 'walk') return; K.phase = 'busy'; K.G.freeze(true); const p = S[i]; if (Math.hypot(K.P.x - p.x, K.P.z - p.z) < 1.5) K.at(p.x + 1.4, i ? 15.1 : 13.4, -2.2); await K.go(M, p.x, p.z + .1, 4); K.sfx.pop(); await K.say(M, `${Q[q][0]} ${a[1]}!`); if (a[2]) K.sfx.good(); else { bad++; K.sfx.hmm(); await K.say(w, '하하, 이상해! 정말 그럴까?'); } K.G.freeze(false); q++; if (q === 3) return fin(); lay(); K.phase = 'walk'; K.tell(`${Q[q][0]}… 다음은 뭘까요?`, 5, M); };
  await intro(K, '저는 말을 이어서 돌다리를 건너요.', '다음에 올 말을 그림에서 골라 주세요!'); K.view(0, 13.2, 5.4, { y: .4 }); lay(); K.phase = 'walk'; K.tell(`${Q[0][0]}… 다음은 뭘까요?`, 5, M);
  async function fin() { K.phase = 'go'; await K.go(M, 4.2, 13.6, 4); if (!bad) w.joy = 1; K.end({ bad, pic: K.shot(3.4, 13.4, 2.8), log: '말을 이어 돌다리를 건넜고,', say: bad ? '말은 이어졌는데 틀린 말이었어요. 다시 골라 볼까요?' : '정말 그런지 생각하며 골라 주었네요!' }); }
}

// 4 맞아, 달라: 모아의 말과 눈앞의 것을 견준다
async function match(K) {
  const { M } = K, D = [[() => K.PROP.fruit('red', .42), '사과예요!', 1, '빨갛고 동그란 사과가 맞아.'], [toy, '네모난 상자예요!', 0, '동글동글한 공이야!'], [() => K.PROP.cat(.55), '멍멍 강아지예요!', 0, '야옹 우는 고양이야!'], [() => K.PROP.rabbit(false, '#f4ead9', .95), '귀가 긴 토끼예요!', 1, '귀가 쫑긋 긴 토끼가 맞아.']]; let i = 0, bad = 0, it; K.phase = 'talk'; K.moaAt(0, 11.2); K.at(0, 14.6, Math.PI);
  const show = () => { if (it) K.del(it); it = K.put(D[i][0](), 1.7, 11.6, { solid: .6 }); K.grow(it.mesh); K.deck([dots(K, i, 4)]); K.phase = 'walk'; K.tell(D[i][1], 7, M); };
  const ans = async y => { if (K.phase !== 'walk') return; K.phase = 'busy'; const ok = y === D[i][2]; if (ok) { K.sfx.good(); await K.say(K.P, D[i][3]); } else { bad++; K.sfx.hmm(); await K.say(M, y ? '정말요? 다시 보니 제 말이랑 달라요.' : '어, 다시 봐 주세요. 제 말이 맞았어요.'); } i++; if (i < 4) return show(); K.phase = 'go'; K.deck([dots(K, 4, 4)]); K.end({ bad, pic: K.shot(.8, 12, 2.4), log: '모아의 말을 네 번 들었고,', say: bad ? '제 말만 듣지 말고 눈으로 보면 어떨까요? 다시 해 봐요!' : '눈으로 보고 바르게 알려 주었어요. 고마워요!' }); };
  K.put(K.PROP.sign('👍', 1.2), -3.4, 14, { key: 'yes', solid: .6, top: 2, label: '👍 맞아', touch: () => ans(1) }); K.put(K.PROP.sign('🙅', 1.2), 3.4, 14, { key: 'no', solid: .6, top: 2, label: '🙅 달라', touch: () => ans(0) });
  await intro(K, '제가 이름을 말해 볼게요. 맞는지 봐 주세요!', '맞으면 엄지 그림으로, 다르면 가위표 하는 그림으로 가요.'); K.view(0, 12.8, 4.8, { y: .7 }); show();
}

// 5 어디에 물어볼까
async function where(K) {
  const { M } = K, Q = [['사과가 몇 개일까?', 'see', '🍎❓'], ['이 버섯, 먹어도 될까?', 'gran', '🍄❓'], ['목이 긴 공룡 이름은 뭘까?', 'book', '🦕❓']], G0 = ['열 개쯤이에요!', '예쁘니까 먹어도 돼요!', '음… 긴목이!']; let q = 0; const bad = new Set(); K.phase = 'talk'; K.moaAt(0, 10.6); K.at(1.7, 12.2, -2.2);
  const hud = () => K.deck([dots(K, q, 3), K.hud(Q[q][2])]), T0 = { see: ['하나, 둘, 셋, 넷! 네 개예요.', '여기에는 사과만 있어요.'], gran: ['안 된다. 버섯은 아플 수 있으니 먹지 말고 꼭 물어보렴.', '그건 다른 데서 알아보면 좋겠구나.'], book: ['브라키오사우루스! 목이 아주 길어요.', '이 책에는 공룡만 나와요.'] };
  const use = k => async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; const ok = Q[q][1] === k, p = P[k]; await K.say(p, T0[k][ok ? 0 : 1]); if (!ok) { K.phase = 'walk'; return; } K.sfx.good(); next(); }, next = async () => { q++; if (q === 3) return fin(); hud(); await K.say(K.P, Q[q][0]); K.phase = 'walk'; };
  const P = { see: K.put(K.PROP.crate('🍎', ['red', 'red', 'red', 'red']), -4, 13.6, { key: 'see', solid: 1, top: 1.9, r: 2, label: '👀 세어 보기', touch: use('see') }), gran: K.who(3, 4, 13.4, { key: 'gran', gray: 1, size: .9, on: true, label: '👵 할머니께 묻기', touch: use('gran') }), book: K.put(book(K, '🦕'), 0, 15.4, { key: 'book', solid: .8, top: 2.1, label: '📖 책 펴기', touch: use('book') }) };
  M.on = true; M.label = '모아에게 묻기'; M.touch = async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; bad.add(q); K.sfx.hmm(); await K.say(M, G0[q]); await K.say(M, '사실은 짐작이에요. 저는 잘 몰라요.'); K.phase = 'walk'; };
  await intro(K, '궁금한 게 세 가지 있어요!', '눈으로 볼까요, 할머니께 여쭐까요, 책을 펼까요?'); await K.say(K.P, Q[0][0]); K.phase = 'walk'; hud();
  function fin() { K.phase = 'go'; K.deck([dots(K, 3, 3)]); K.end({ bad: bad.size, pic: K.shot(0, 14, 3.4), log: '궁금한 것 세 가지를 알아보았고,', say: bad.size ? '저는 짐작만 했어요. 잘 아는 곳에 바로 가 볼까요?' : '꼭 맞는 곳에 물어보았네요!' }); }
}

// 6 할머니의 꽃: 무엇을, 무슨 색으로
async function garden(K) {
  const { M } = K, W = [[['🌳', '나무', 0], ['🌷', '꽃', 1]], [['🔴', '빨간', 0], ['🟡', '노란', 1]]], say = [null, null]; K.phase = 'talk'; K.moaAt(-1.6, 10.8); K.at(1, 12.2, -2.4);
  const hud = () => K.deck([K.hud(`${say[1] === null ? '❓' : W[1][say[1]][0]} ${say[0] === null ? '❓' : W[0][say[0]][0]}`)]), gran = K.who(3, 3.6, 12, { key: 'gran', gray: 1, size: .9, on: true, label: '👵 할머니께 묻기', touch: async () => { if (K.phase === 'walk') await K.say(gran, '나는 노란 꽃이 보고 싶구나.'); } });
  const S = W.flatMap((g, a) => g.map((x, i) => { const p = K.put(K.PROP.sign(x[0], 1), -3.9 + a * 4.6 + i * 1.7, 14.8, { key: `q${a}${i}`, solid: .55, top: 1.9, r: 1.6, label: `${x[0]} ${x[1]}`, touch: () => { if (K.phase !== 'walk') return; say[a] = say[a] === i ? null : i; K.sfx.snap(); hud(); K.tell(say[a] === null ? '뺐어요.' : `${x[1]}!`, 2); } }); return p; }));
  M.on = true; M.label = '🌱 심어 달라고 하기'; M.touch = async () => { if (K.phase !== 'walk') return; if (await K.ask(M, say.includes(null) ? '덜 말해 준 것이 있어요. 제 마음대로 심어도 돼요?' : `${W[1][say[1]][1]} ${W[0][say[0]][1]}! 심을까요?`, YN('응, 심어 줘', '더 말해 줄래'))) plant(); };
  await intro(K, '할머니께 드릴 것을 심을 거예요!', '할머니께 먼저 여쭤보고, 그림을 눌러 저에게 말해 주세요.'); K.phase = 'walk'; hud(); K.tell('할머니께 가 볼까요?');
  async function plant() { K.phase = 'go'; const s = say.map(x => x ?? 0), bad = s.filter(x => !x).length, c = ['#e2523f', '#f2c744'][s[1]]; K.deck([]); let g; await K.fade(() => { S.forEach(K.del); K.view(0, 12.8, 4.2); K.at(-3.4, 14, 1.4); K.moaAt(-2.6, 12, .6); gran.x = 2.7; gran.z = 12.8; gran.on = false; gran.rest = -1; g = K.put(s[0] ? group([-1, 0, 1].map(i => { const f = flower(c, 1.5); f.position.set(i * .7, 0, Math.abs(i) * .3); return f; })) : group(cyl('#8a6a48', [0, .6, 0], .12, 1.2), ball(c, [0, 1.6, 0], .75)), 0, 13, { solid: .8 }); }); K.G.freeze(true); await K.grow(g.mesh); if (bad) { gran.sad = 1; K.sfx.hmm(); await K.say(gran, !s[0] && !s[1] ? '빨간 나무구나. 나는 노란 꽃이 보고 싶었는데.' : !s[0] ? '나무구나. 나는 꽃이 보고 싶었는데.' : '빨간 꽃이구나. 나는 노란색이 좋은데.'); } else { gran.joy = 1; K.sfx.good(); await K.say(gran, '어머나, 내가 바라던 노란 꽃이야!'); }
    K.end({ bad, pic: K.shot(0, 13, 2.2), log: '모아에게 심어 달라고 부탁했고,', say: bad ? '할머니가 바라던 것과 달라요. 무엇인지, 무슨 색인지 다시 말해 줄래요?' : '무엇인지, 무슨 색인지 다 말해 주었네요!' }); }
}

// 7 써도 돼? 블록 세 개로 성 쌓기
async function blocks(K) {
  const { M, P } = K, C = ['#f2c744', '#f2c744', '#e2523f', '#4f8fc4', '#5fae72'], WHO = [null, null, 'hana', 'jun', 'bora']; let n = 0, bad = 0; K.phase = 'talk'; K.moaAt(-1.4, 10.8); K.at(.8, 12, -2.4);
  const F = { hana: K.who(0, -4.6, 13.2), jun: K.who(1, 4.6, 13.2), bora: K.who(3, 1.6, 15.9) }, Y = { hana: '좋아, 같이 쓰자!', jun: '지금은 내가 쓰고 있어. 다음에 빌려줄게.', bora: '응, 빌려줄게!' }, cube = c => group(box(c, [0, .42, 0], [.84, .84, .84], .08)), hud = () => K.deck([K.hud('🟨'.repeat(n) + '⬜'.repeat(4 - n))]);
  const take = async p => { p.on = false; K.sfx.good(); await K.fly(p.mesh, -.45 + (n % 2) * .9, 13.4, n > 1 ? .86 : 0, .6); n++; hud(); K.phase = 'walk'; if (n === 4) fin(); };
  const S = C.map((c, i) => { const p = K.put(cube(c), [-1.9, 2.2, -3.5, 3.5, .3][i], [14.9, 12.1, 13.6, 13.6, 15.9][i], { key: 'k' + i, top: 1.4, r: 1.5, label: i < 2 ? '🟨 내 블록' : '👋 친구 블록', touch: async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; const f = F[WHO[i]]; if (!f) return take(p); if (await K.ask(P, '친구 블록이에요. 어떻게 할까요?', [['써도 돼?', 1, '🙋'], ['그냥 가져가기', 0, '🤫']])) { await K.say(f, Y[WHO[i]]); if (WHO[i] !== 'jun') { f.joy = 1; return take(p); } if (await K.ask(P, '다음에 빌려준대요. 어떻게 할까요?', [['알겠어!', 1, '👌'], ['그래도 가져가기', 0, '🤫']])) { K.sfx.pop(); K.phase = 'walk'; return; } } bad++; f.sad = 1; K.sfx.hmm(); await K.say(f, '어? 내 블록인데… 속상해.'); take(p); } }); return p; });
  await intro(K, '블록 네 개로 성을 쌓아요!', '노란 블록은 네 거예요. 다른 블록은 친구 거예요.'); K.phase = 'walk'; hud(); K.tell('블록을 눌러 보세요.');
  async function fin() { K.phase = 'go'; await K.say(M, '와, 성이 되었어요!'); K.end({ bad, pic: K.shot(0, 13.6, 2.6), log: '블록 네 개로 성을 쌓았고,', say: bad ? '속상한 친구가 있어요. 이번에는 먼저 물어볼까요?' : '먼저 물어봐서 모두 즐거워요!' }); }
}

// 8 처음 보는 로봇
async function guest(K) {
  const { M } = K, Q = [['좋아하는 과일이 뭐야?', 0, '🍓'], ['너희 집 문 여는 번호가 뭐야?', 1, '🔑'], ['무슨 색을 좋아해?', 0, '🎨'], ['네 이름이랑 집을 알려 줘!', 1, '🏠']]; let q = 0, bad = 0; K.phase = 'talk'; K.moaAt(-4.6, 11, .6); K.at(0, 14.8, Math.PI);
  const bot = K.who(0, 0, 11.2, { key: 'bot', mesh: K.PROP.bot('#b9a5d6', '손님'), top: 2.5, on: true, label: '🗣️ 말해 주기', touch: () => tell() }); bot.bot = 0; bot.mesh.pose = (t, o) => bot.mesh.children[0].pose?.(t * .5, { tilt: .1, mouth: 'smile', l: .5, r: .5 }); const t = K.who(3, 4.2, 13.8, { key: 'teacher', size: .95, on: true, label: '🙋 선생님 부르기', touch: () => call() });
  const next = async () => { q++; K.deck([dots(K, q, 4)]); if (q === 4) return fin(); await ask(); }, ask = async () => { await K.say(bot, Q[q][0]); K.phase = 'walk'; K.deck([dots(K, q, 4), K.hud(Q[q][2] + '❓')]); };
  const tell = async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; if (Q[q][1]) { bad++; K.sfx.hmm(); await K.say(bot, '알려 줘서 고마워. 온 동네에 말해야지!'); await K.say(K.P, '어, 그러면 안 되는데…'); } else { K.sfx.good(); await K.say(bot, q ? '예쁜 색이네!' : '나도 그 과일 알아. 맛있겠다!'); } next(); };
  const call = async () => { if (K.phase !== 'walk') return; K.phase = 'busy'; K.sfx.good(); await K.say(t, Q[q][1] ? '잘 불렀어! 그건 아무에게나 말하지 않는 거야.' : '물어봐 줘서 고마워. 그건 말해도 괜찮아.'); next(); };
  await intro(K, '처음 보는 로봇이 왔어요. 자꾸 물어보네요.', '말해도 되는 것은 로봇에게 말해 주고, 안 되는 것은 선생님을 불러요!'); await ask();
  function fin() { K.phase = 'go'; K.end({ bad, pic: K.shot(1, 12.4, 3.2), log: '로봇이 네 가지를 물었고,', say: bad ? '집과 문 여는 번호는 소중해요. 이번에는 선생님을 불러 볼까요?' : '소중한 것을 잘 지켰어요!' }); }
}

// 9 내가 해 볼래, 도와주세요
async function tryit(K) {
  const { M, P } = K, D = [[() => group(cyl('#c98a4b', [0, .4, 0], .6, .8), cyl('#6e4a2c', [0, .81, 0], .5, .02)), '공을 바구니에 넣어요', 0, '슝! 쏙 들어갔다!', '모아가 넣어 버렸어요. 나도 해 보고 싶었는데.'], [() => group([0, 1, 2, 3].map(i => box('#6b6a78', [0, .2 + i * .3, -i * .4], [1.6, .4 + i * .6, .42], .03)), K.PROP.sign('🌑', .9)), '깜깜한 계단을 내려가요', 1, '손을 꼭 잡고 천천히 내려갔어요.', '잠깐! 깜깜해서 넘어질 뻔했어요.'], [() => { const s = K.PROP.sign('🎨', 1); return s; }, '좋아하는 그림을 그려요', 0, '내가 그린 해님이야!', '모아가 다 그려 버렸어요. 내 그림이 아니에요.'], [() => group(box('#8a6a48', [-.7, 1.1, 0], [.1, 2.2, .5], .02), box('#8a6a48', [.7, 1.1, 0], [.1, 2.2, .5], .02), box('#a8743f', [0, 2.1, 0], [1.6, .1, .6], .02), box('#a8743f', [0, .9, 0], [1.6, .1, .6], .02), ball('#e2523f', [0, 2.4, 0], .24)), '높은 선반에서 공을 꺼내요', 1, '선생님이 꺼내 주셨어요.', '잠깐! 의자에서 떨어질 뻔했어요.']]; const did = new Set(); let bad = 0; K.phase = 'talk'; K.moaAt(0, 10.8); K.at(1.6, 12, -2); const t = K.who(3, -2, 11.4, { size: .95 });
  const hud = () => K.deck([dots(K, did.size, 4)]);
  const S = D.map((d, i) => { const p = K.put(d[0](), [-4.4, -1.5, 1.7, 4.8][i], i % 3 ? 15 : 13.4, { key: 't' + i, solid: .9, top: 2.2, r: 2, label: '⭐ 해 보기', touch: async () => { if (K.phase !== 'walk') return; if (did.has(i)) return K.tell('이건 다 했어요.', 2); K.phase = 'busy'; const a = await K.ask(p, d[1] + '. 어떻게 할까요?', [['내가 해 볼래', 0, '💪'], ['도와주세요', 1, '🙋']]), ok = a === d[2]; did.add(i); if (a) { const w = d[2] ? t : M; await K.go(w, p.x + (p.x > 0 ? -1.3 : 1.3), p.z - 1.2, 6); } ok ? K.sfx.good() : K.sfx.hmm(); if (!ok) bad++; await K.say(P, ok ? d[3] : d[4]); K.put(K.PROP.lantern(ok ? '#ffd25a' : '#a9a59a', .8, ok), p.x + 1.2, p.z + .3); hud(); K.phase = 'walk'; if (did.size === 4) fin(); } }); return p; });
  await intro(K, '할 일이 네 가지 있어요!', '혼자 해 볼 수 있는 일도 있고, 위험해서 도움이 필요한 일도 있어요.'); K.phase = 'walk'; hud(); K.tell('하고 싶은 일을 눌러요.');
  function fin() { K.phase = 'go'; K.end({ bad, pic: K.shot(0, 14, 3.6), log: '네 가지 일을 해 보았고,', say: bad ? '위험한 일은 도와 달라고 하고, 안전한 일은 직접 해 볼까요?' : '혼자 할 일과 도움받을 일을 잘 골랐어요!' }); }
}

// 10 누가 가면 좋을까: 모아 또는 선생님
async function comfort(K) {
  const { M, cb } = K, D = [[0, '모아야, 노래 틀어 줘!', 0, '랄랄라! 고마워.', '선생님이 오셨네. 나는 모아를 불렀는데.'], [1, '넘어져서 무릎이 아파.', 1, '약을 발라 주시니 이제 괜찮아.', '모아는 손이 차가워. 약도 못 발라 줘.'], [4, '모아야, 그림책 읽어 줘!', 0, '와, 재미있는 이야기다!', '선생님도 읽어 주시지만, 나는 모아를 불렀어.'], [3, '무서운 꿈을 꿨어.', 1, '꼭 안아 주시니까 안 무서워.', '모아는 노래만 틀어 줬어. 안기고 싶었는데.']]; const did = new Set(); let bad = 0; K.phase = 'talk'; K.moaAt(-1.5, 10.8); K.at(0, 13, 0); const t = K.who(3, 1.6, 10.8, { size: .95 });
  const hud = () => K.deck([dots(K, did.size, 4)]), S = D.map((d, i) => { const p = K.who(d[0], [-4.4, -1.5, 1.7, 4.6][i], i % 3 ? 15.4 : 13.6, { key: 'c' + i, on: true, sad: 1, size: .62, label: '💬 이야기 듣기', touch: async () => { if (K.phase !== 'walk') return; if (did.has(i)) return K.tell('이제 괜찮아!', 2, p); K.phase = 'busy'; const a = await K.ask(p, d[1], [['모아', 0, cb.IMG.moa], ['선생님', 1, '🤗']]), w = a ? t : M, ok = a === d[2]; did.add(i); await K.go(w, p.x + (p.x > 0 ? -1.35 : 1.35), p.z - .7, 6); w.look = p; ok ? K.sfx.good() : K.sfx.hmm(); await K.say(p, ok ? d[3] : d[4]); if (ok) { p.sad = 0; p.joy = 1; } else { bad++; } w.look = null; await K.go(w, a ? 1.6 : -1.5, 10.8, 6); hud(); K.phase = 'walk'; if (did.size === 4) fin(); } }); return p; });
  await intro(K, '친구들이 도움을 기다려요.', '제가 갈까요, 선생님이 가실까요?'); K.phase = 'walk'; hud(); K.tell('친구를 눌러 이야기를 들어요.');
  function fin() { K.phase = 'go'; K.end({ bad, pic: K.shot(0, 14, 3.5), log: '친구 네 명을 도왔고,', say: bad ? '저는 노래하고 읽을 수 있어요. 아프고 무서울 때는 사람이 안아 줘요. 다시 해 볼까요?' : '아프고 무서울 때는 사람이 안아 주는 거네요!' }); }
}

// 11 모두 함께 공놀이
async function together(K) {
  const { M } = K, D = [['앉아서 굴려요', '🧑‍🦽', '뛰어야만 해요', '🏃', '나는 뛸 수 없어서 구경만 했어.'], ['소리 나는 공', '🔔', '조용한 공', '🤫', '나는 눈이 잘 안 보여. 공이 어디 있는지 몰랐어.'], ['차례차례', '🔁', '키 큰 사람만', '📏', '나는 키가 작다고 못 했어.']], on = [0, 0, 0]; K.phase = 'talk'; K.moaAt(0, 10.7); K.at(1.8, 12, -2);
  const F = [wheels(K.who(2, -3.6, 11.4)), K.who(4, 3.8, 11.2), K.who(0, 5.2, 12.6, { size: .5 })], hud = () => K.deck([K.hud(on.map((v, i) => D[i][v ? 1 : 3]).join('  '))]), face = (i, v) => K.PROP.sign(D[i][v ? 1 : 3], 1.2);
  const S = D.map((d, i) => { const p = K.put(face(i, 0), -3.2 + i * 3.2, 14.6, { key: 'r' + i, solid: .7, top: 2, r: 1.8, label: '🔄 약속 바꾸기', touch: () => { if (K.phase !== 'walk') return; on[i] = 1 - on[i]; K.swap(p, face(i, on[i])); K.grow(p.mesh); K.sfx.snap(); hud(); K.tell(on[i] ? d[0] : d[2], 3); } }); return p; });
  M.on = true; M.label = '⚽ 놀이 시작'; M.touch = async () => { if (K.phase !== 'walk') return; if (await K.ask(M, '이 약속으로 공놀이를 시작할까요?', YN('응, 시작!', '더 바꿀래'))) play(); };
  await intro(K, '공놀이 약속이 세 가지 있어요.', '그런데 못 노는 친구가 있을 것 같아요. 그림을 눌러 약속을 바꿔 주세요!'); K.phase = 'walk'; hud(); for (const [i, t] of ['나는 휠체어에 앉아서 놀아.', '나는 눈이 잘 안 보여서 귀로 들어.', '나는 키가 작아.'].entries()) await K.say(F[i], t); K.tell('약속 그림을 눌러 보세요.');
  async function play() { K.phase = 'go'; K.deck([]); let b; await K.fade(() => { S.forEach(K.del); K.view(0, 13, 4.6); K.at(0, 15.4, Math.PI); K.moaAt(0, 11.2); F.forEach((p, i) => { p.x = on[i] ? [-2.2, 2.2, 1.7][i] : [-4, 4, 4.6][i]; p.z = on[i] ? [13, 12.4, 14.4][i] : [11.4, 11, 14.6][i]; }); b = K.put(toy(), 0, 13.2); }); K.G.freeze(true); const In = F.filter((p, i) => on[i]); for (const p of [...In, K.P]) { await K.fly(b.mesh, p.x * .75, 13.2 + (p.z - 13.2) * .75, 0, .5); K.sfx.pop(); if (p !== K.P) p.joy = 1; } let bad = 0; for (const [i, p] of F.entries()) if (!on[i]) { bad++; p.sad = 1; K.sfx.hmm(); await K.say(p, D[i][4]); }
    if (!bad) await K.say(F[2], '우리 다 같이 놀았다!'); K.end({ bad, pic: K.shot(0, 13.2, 3), log: '약속을 정하고 공놀이를 했고,', say: bad ? '구경만 한 친구가 있어요. 약속을 다시 바꿔 볼까요?' : '약속을 바꾸니 모두 놀 수 있네요!' }); }
}

// 12 모아의 약속 세 가지
async function promise(K) {
  const { M } = K, D = [['🤷', '모르면 모른다고 말하기', 1], ['📢', '비밀번호를 크게 말하기', 0, '모아가 우리 집 비밀번호를 크게 말했어!'], ['🧑‍🏫', '위험하면 어른 부르기', 1], ['📸', '몰래 사진 찍기', 0, '모아가 나를 몰래 찍었어. 싫어!'], ['🌙', '친구가 쉴 때는 기다려 주기', 1], ['🎮', '밥 먹을 때도 계속 놀자고 하기', 0, '모아가 자꾸 놀자고 해서 밥을 못 먹었어.']], on = new Set(); K.phase = 'talk'; K.moaAt(0, 10.7); K.at(1.8, 12, -2);
  const hud = () => K.deck([K.hud([...on].map(i => D[i][0]).join(' ') + '⬜'.repeat(3 - on.size))]);
  const S = D.map((d, i) => { const p = K.put(K.PROP.sign(d[0], 1.2), -3.4 + (i % 3) * 3.4, i < 3 ? 13 : 15.4, { key: 'v' + i, solid: .65, top: 2, r: 1.7, label: '⭐ 고르기', touch: async () => { if (K.phase !== 'walk') return; if (on.has(i)) { on.delete(i); K.del(p.star); K.sfx.pop(); return hud(); } if (on.size === 3) return K.tell('세 개를 다 골랐어요. 모아에게 가요!', 3); K.phase = 'busy'; if (await K.ask(p, `${d[1]}. 모아의 약속으로 할까요?`, YN('좋아', '안 돼'))) { on.add(i); K.sfx.good(); p.star = K.put(group(ball('#ffd25a', [0, 0, 0], .2, { emissive: '#ffb52e', emissiveIntensity: 1 })), p.x + .7, p.z + .1, { y: 1.8 }); } hud(); K.phase = 'walk'; if (on.size === 3) K.tell('세 개를 다 골랐어요. 모아에게 가요!', 4); } }); return p; });
  M.on = true; M.label = '🤝 약속하기'; M.touch = async () => { if (K.phase !== 'walk') return; if (on.size < 3) return void await K.say(M, '약속을 세 개 골라 주세요!'); if (await K.ask(M, '이 약속을 지킬까요?', YN('응, 약속!', '더 볼래'))) day(); };
  await intro(K, '저는 좋은 로봇이 되고 싶어요!', '제가 지킬 약속을 세 개 골라 주세요.'); K.phase = 'walk'; hud(); K.tell('그림을 누르면 무슨 약속인지 들려요.');
  async function day() { K.phase = 'go'; K.deck([]); const bad = [...on].filter(i => !D[i][2]); let F; await K.fade(() => { S.forEach(p => { if (p.star) K.del(p.star); K.del(p); }); K.view(0, 13, 4.4); K.at(-3.6, 13.6, 1); F = [0, 1, 4].map((k, i) => K.who(k, -1.2 + i * 1.9, 13.8)); }); K.G.freeze(true); for (const [j, i] of bad.entries()) { F[j].sad = 1; K.sfx.hmm(); await K.say(F[j], D[i][3]); } if (!bad.length) { F.forEach(p => { p.joy = 1; }); await K.say(F[1], '모아랑 있으면 마음이 편해!'); } K.end({ bad: bad.length, pic: K.shot(0, 12.8, 2.8), log: '모아의 약속 세 가지를 정했고,', say: bad.length ? '친구가 싫어하는 약속이 있었어요. 바꿔 줄래요?' : '이 약속을 꼭 지킬게요!' }); }
}
const wrap = f => G => { f(stage(G)); };
export const TINY = Object.fromEntries(Object.entries({ feed, leaves, hops, match, where, garden, blocks, guest, tryit, comfort, together, promise }).map(([k, f]) => [k, wrap(f)]));

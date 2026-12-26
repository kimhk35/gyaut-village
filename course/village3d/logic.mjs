// 놀이의 셈하는 부분만 모아 시험한다
const FRUIT = { red: ['빨간 사과', '빨강', '막대', '큼', 1, 'red'], red2: ['빨간 사과', '빨강', '막대', '큼', 1, 'red'], green: ['초록 사과', '초록', '막대', '큼', 1, 'green'], yellow: ['꼭지 떨어진 노란 사과', '노랑', '없음', '큼', 1, 'yellow'], fallen: ['꼭지 떨어진 빨간 사과', '빨강', '없음', '큼', 1, 'red'], tomato: ['토마토', '빨강', '별', '큼', 0, 'tomato'], persimmon: ['감', '주황', '네모', '큼', 0, 'persimmon'], cherry: ['체리', '빨강', '막대', '작음', 0, 'cherry'] };
const RULES = [['색이 빨강이어야', 1, '빨강'], ['꼭지가 막대 모양이어야', 2, '막대'], ['주먹만큼 커야', 3, '큼']];
const KIDS = [[5, '연못가', '바이올린'], [5, '연못가', '축구'], [6, '연못가', '피리'], [4, '연못가', '그림'], [5, '언덕', '바이올린'], [6, '언덕', '바이올린'], [4, '언덕', '축구'], [5, '언덕', '그림'], [6, '정자 앞', '축구'], [4, '정자 앞', '피리'], [5, '정자 앞', '피리'], [6, '정자 앞', '그림']];
const TOPIC = ['고양이', '축구', '우주', '요리', '음악', '마을 옛이야기'];
export const TL = {
  FRUIT, RULES, KIDS, TOPIC, CART: ['red', 'green', 'yellow', 'fallen', 'tomato', 'persimmon', 'cherry'],
  byRule: (rs, k) => rs.length > 0 && rs.every(r => FRUIT[k][RULES[r][1]] === RULES[r][2]),
  // 본보기 [열매, 붙인 이름표]: 색·꼭지·크기가 가장 닮은 본보기들의 이름표를 따른다
  like: (ex, k) => { const f = FRUIT[k], s = ex.map(([e]) => [1, 2, 3].filter(i => FRUIT[e][i] === f[i]).length), m = Math.max(...s); return ex.filter((_, i) => s[i] === m); },
  byLook: (ex, k) => { const t = TL.like(ex, k), y = t.filter(e => e[1]).length; return y > t.length - y; },
  DAYS: ['금요일', '토요일', '일요일', '월요일'], CAN: { book: [1, 2, 3], potato: [2], mail: [0, 3], leaf: [0, 1, 2, 3] },
  left: s => KIDS.map(([g, t, m]) => (s.g === 'raw' ? g === 5 : s.g === 'wide' ? g >= 5 : true) && (s.t === 'raw' ? t === '연못가' : true) && (s.m === 'raw' ? m === '바이올린' : s.m === 'wide' ? ['바이올린', '피리'].includes(m) : true)),
  win: (seen, even, turn) => { const r = i => { const x = Math.sin((turn * 7 + i + 1) * 127.1) * 43758.5453; return x - Math.floor(x); }; if (even) return TOPIC.map((t, i) => [seen[t] || 0, r(i), t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 4).map(x => x[2]); const w = TOPIC.map(t => 1 + 5 * (seen[t] || 0)), S = w.reduce((a, b) => a + b); return [0, 1, 2, 3].map(i => { let q = r(i) * S; return TOPIC[w.findIndex(x => (q -= x) <= 0)]; }); },
  BOTS: { quick: ['번개', '#f6cf6a', [1, 0, 0, 1, 1]], neat: ['또박이', '#bcd8b0', [0, 1, 1, 1, 0]], bell: ['방울이', '#f3bcae', [1, 1, 1, 0, 1]] },
  num: x => 2 * x - 1,
  // 초1~2: 공 [이름, 색, 꼭지, 공인가, 그림]
  BALL: { rball: ['빨간 공', '빨강', 0, 1, '#e2523f'], bball: ['파란 공', '파랑', 0, 1, '#4f8fc4'], yball: ['노란 공', '노랑', 0, 1, '#f2c744'], gball: ['초록 공', '초록', 0, 1, '#5fae72'], oball: ['주황 공', '주황', 0, 1, '#f08a2c'], apple: ['빨간 사과', '빨강', 1, 0, 'red'], tomato: ['토마토', '빨강', 1, 0, 'tomato'], persimmon: ['감', '주황', 1, 0, 'persimmon'] },
  BTEST: ['gball', 'tomato', 'oball', 'persimmon', 'apple'],
  isBall: (ex, k) => { const b = TL.BALL, s = ex.map(([e]) => (b[e][1] === b[k][1]) + (b[e][2] === b[k][2])), m = Math.max(...s); return ex.some(([, y], i) => s[i] === m && y); },
  STONE: [['토끼는', ['깡충깡충', '쿨쿨'], [0, 1, 0, 0, 1]], ['나비는', ['훨훨', '팔랑팔랑'], [1, 0, 1, 1, 1]], ['하늘은', ['파래요', '빨개요'], [1, 0, 1, 0, 1]]],
  TENS: [[8, 5], [9, 6], [7, 5]],
  PARTS: { pic: '그림', snd: '소리', low: '낮은 단추', star: '반짝이', flower: '꽃 장식' },
  PEOPLE: [['동생', '나는 아직 글자를 못 읽어. 그림을 보거나 소리를 들으면 알아.', ['pic', 'snd'], 0, .55, '글자만 있어서 어디로 가는지 모르겠어.', '이제 나도 알겠어!'], ['아저씨', '나는 눈이 잘 안 보인단다. 귀로 들으면 알 수 있어.', ['snd'], 4, .92, '안내가 보이지 않는구나. 소리가 나면 좋을 텐데.', '소리로 들으니 잘 알겠구나!'], ['민호', '바퀴 의자에 앉으면 높은 단추에 손이 안 닿아.', ['low'], 2, .7, '단추가 너무 높아서 손이 안 닿아.', '단추가 낮아서 내가 눌렀어!'], ['리나', '나는 한국말을 배우는 중이야. 그림이 있으면 알아.', ['pic'], 3, .74, '한국말만 있어서 잘 모르겠어.', '그림을 보니 바로 알겠어!']],
  WX: ['비가 와요', '눈이 와요', '구름이 있어요', '해가 났어요', '비 소식이 있어요'],
  DAY5: [['비가 오고 구름 낀 날', [0, 2], 1, '앗, 비를 쫄딱 맞았어요!', '비'], ['눈이 오고 구름 낀 날', [1, 2], 1, '앗, 눈을 잔뜩 맞았어요!', '눈'], ['구름만 있는 날', [2], 0, '비가 안 오는데 온종일 우산을 들고 다녔어요.', '구름만'], ['해가 쨍쨍한 날', [3], 0, '해가 났는데 우산을 챙겨서 무거웠어요.', '해'], ['아침엔 해, 낮엔 비 소식', [3, 4], 1, '아침엔 해가 났는데 낮에 비를 맞았어요!', '해, 비 소식']],
  umb: (rule, i) => TL.DAY5[i][1].some(c => rule.includes(c)),
  jo: (w, a, b) => { const k = w.charCodeAt(w.length - 1) - 44032; return w + (k >= 0 && k % 28 ? a : b); },
};
// 지식 지도에서 a 가 p 로 이어지는 길. via 관계만 타고 올라가고, 마지막은 has 로 닿는다
export const follow = (L, a, p, via) => { const q = [[a]], seen = new Set([a]); while (q.length) { const w = q.shift(), k = w[w.length - 1]; if (L.some(l => l[0] === k && l[1] === 'has' && l[2] === p)) return [...w, p]; for (const l of L) if (l[0] === k && via.includes(l[1]) && !seen.has(l[2])) { seen.add(l[2]); q.push([...w, l[2]]); } } return null; };
// 혼자 해도 될 일을 굳이 묻게 한 수
export const spare = (jobs, set) => jobs.filter((j, i) => !j.best && set[i] === 1).length;
// 중학교: 확률 p 로 n 번 가운데 몇 번
export const agree = (p, n, r) => { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; };
// 추천 화면: 많이 누를수록 크게 늘어나는 몫. even 이면 열 장 가운데 넉 장을 골고루
export const share10 = (w, even) => { const p = w.map(v => v ** 2), T = p.reduce((a, b) => a + b); return p.map(v => v / T * (even ? .6 : 1) + (even ? .4 / p.length : 0)); };
// 몫을 카드 열 장으로 바꾼다. 5%를 넘는 주제는 적어도 한 장
export const cards = v => { const n = v.map(x => (x > .05 ? Math.max(1, Math.floor(x * 10)) : 0)); for (let d; (d = 10 - n.reduce((a, b) => a + b));) { const g = v.map((x, i) => (x > .05 ? (x * 10 - n[i]) * Math.sign(d) - (d < 0 && n[i] < 2 ? 99 : 0) : -999)); n[g.indexOf(Math.max(...g))] += Math.sign(d); } return n; };

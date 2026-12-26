// 마을 전체를 한 표로 모은다
const LV = { seed: ['씨앗 뜰', '어른과 함께'], sprout1: ['새싹 길 · 쉬운 길', '초등 1~2학년쯤'], sprout2: ['새싹 길', '초등 3~6학년쯤'], branch: ['가지 마당', '중학생쯤'], fruit: ['열매 언덕', '고등학생쯤'] };
// at 지도 위 이름표 자리(%), crop 그림이 따로 없는 곳은 마을 그림을 확대해 쓴다 [가로%, 세로%, 배율]
const WORLD = {
  post: { name: '갸웃 우체국', into: '우체국', at: [50, 57.5], bg: 'post', hello: '열심히 쓰지만 가끔 틀려요. 제가 쓴 글을 함께 살펴봐 줄래요?', src: LEVELS, theme: '확인하기' },
  learn: { name: '배움터', into: '배움터', at: [16, 58], bg: 'learn', hello: '저는 보여 준 것에서 배워요. 무엇을 보여 줄지 골라 주세요.', src: LEARN, theme: 'AI가 배우는 법' },
  art: { name: '그림방', into: '그림방', at: [82.5, 60], crop: [82.5, 78, 2.6], hello: '부탁하는 말대로 그림을 그려요. 어떻게 말하면 좋을까요?', src: ART, theme: '함께 만들기' },
  secret: { name: '비밀 서랍', into: '비밀 서랍', at: [35, 39.5], bg: 'drawer', hello: '이 서랍은 비밀을 지켜요. 무엇을 넣어 둘까요?', src: SECRET, theme: '개인정보' },
  study: { name: '공부방', into: '공부방', at: [71, 33.5], crop: [70, 45, 3], hello: '답을 다 알려 주는 것보다 좋은 도움이 있대요. 같이 찾아봐요.', src: STUDY, theme: '스스로 배우기' },
  rest: { name: '마음 쉼터', into: '마음 쉼터', at: [25, 24], crop: [25, 28, 3], hello: '저는 말을 들어 줄 수 있어요. 하지만 제가 못 하는 일도 있어요.', src: REST, theme: '마음과 관계' },
  plaza: { name: '마을 광장', into: '마을 광장', at: [74.5, 11.5], crop: [74, 24, 3], hello: '모두에게 좋은 AI가 되려면 어떤 약속이 필요할까요?', src: PLAZA, theme: '함께 사는 약속' },
};
let turn = 0; // 정답 자리가 한곳에 몰리지 않게 보기를 차례로 돌린다
let spot = 0; // 까닭 고르기의 정답은 첫째·둘째·셋째 자리에 차례로 놓는다
const lay = c => { if (!c.why) return c; const { a, best } = c.why, to = spot++ % a.length, rest = a.filter((_, i) => i !== best); rest.splice(to, 0, a[best]); return { ...c, why: { ...c.why, a: rest, best: to } }; };
const spin = d => { const c = lay(d); if (c.type !== 'opts') return c; const r = turn++ % c.opts.length; return { ...c, opts: [...c.opts.slice(r), ...c.opts.slice(0, r)] }; };
Object.entries(WORLD).forEach(([key, p]) => {
  p.key = key; p.levels = {};
  Object.keys(LV).forEach(k => { p.levels[k] = { about: p.src[k].about, cases: [...p.src[k].cases, ...((EXTRA[key] || {})[k] || [])].map(c => spin({ type: k === 'seed' ? 'who' : 'lines', ...c })) }; });
});
const KIND = { who: '알려 주기', lines: '살펴보고 정하기', sort: '나누기', build: '그림 부탁하기', order: '차례 놓기', talk: '대화 고르기', rules: '약속 정하기', teach: '가르치기', opts: '단서 보고 고르기', plan: '계획 세우기', mask: '비밀 가리기', crowd: '몇 명인지 세기' };
if (typeof module !== 'undefined') module.exports = { WORLD, LV, KIND };

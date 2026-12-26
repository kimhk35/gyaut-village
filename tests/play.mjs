// 끝까지 해 보기: node tests/play.mjs [화면 저장 폴더]  — 일곱 곳 다섯 갈래의 모든 활동을 PC와 휴대폰 크기에서 끝낸다
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import vm from 'node:vm'; import { pathToFileURL, fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), req = createRequire(import.meta.url);
const { chromium } = req(path.join(R, '../P04-게임존(Game Zone)/node_modules/playwright-core'));
const V = {}; vm.runInNewContext(['cases', 'learn', 'secret', 'more', 'rules', 'world'].map(f => fs.readFileSync(path.join(R, 'src', f + '.js'), 'utf8').replace(/^if \(typeof module.*$/m, '')).join('\n') + ';Object.assign(V,{WORLD,Rules})', { V });
const { WORLD, Rules } = V, KS = ['seed', 'sprout1', 'sprout2', 'branch', 'fruit'], OUT = process.argv[2], URL_ = pathToFileURL(path.join(R, '갸웃마을.html')).href;
const b = await chromium.launch({ channel: 'msedge', headless: true }); let bad = 0, played = 0; const shots = new Set();
const check = (ok, t) => { if (!ok) { bad++; console.log('✗', t); } };
const combos = (n, r, s = 0) => r === 0 ? [[]] : Array.from({ length: n - s }, (_, i) => combos(n, r - 1, s + i + 1).map(q => [s + i, ...q])).flat();
async function run(dev, vp, pk, opt = {}) {
  const ctx = await b.newContext({ viewport: vp, reducedMotion: 'reduce' }), g = await ctx.newPage(), P = WORLD[pk]; g.setDefaultTimeout(5000);
  if (opt.noStore) await g.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('막힘'); } }));
  let at = dev + ' ' + pk; g.on('pageerror', e => check(false, at + ' 오류 ' + e.message)); const net = []; g.on('request', r => { if (/^http/.test(r.url())) net.push(r.url()); });
  const L = (s, o) => g.locator(s, o), hit = async l => opt.keys ? (await l.focus(), await g.keyboard.press('Enter')) : l.click(), press = s => hit(L(s));
  const shot = async n => { const f = `${dev}-${n}.png`; if (OUT && !opt.keys && !opt.noStore && !shots.has(f)) { shots.add(f); await g.screenshot({ path: path.join(OUT, f), fullPage: dev === 'm' }); } };
  const fit = async () => check(await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth), at + ' 가로 넘침');
  const msg = async (t, w) => check((await L('#msg').innerText()).includes(t), `${at} ${w}: ${await L('#msg').innerText()}`);
  const big = t => L('.big button', { hasText: t });
  const SEED = {
    async who(c) { if (c.ok) { await hit(big('알려 줄래요')); await hit(big('맞아요')); } else { await hit(big('맞아요')); check((await L('.talk').innerText()).includes('한 번 더'), at + ' 되묻기'); await hit(big('알려 줄래요')); await shot('유아-알려주기'); const N = { puppy: '강아지', bird: '새', cat: '고양이', rabbit: '토끼', dino: '공룡' }; await press(`.two [aria-label="${N[c.other]}"]`); await press(`.two [aria-label="${N[c.art]}"]`); } },
    async sort(c) { for (const it of [...c.items, ...(c.twist ? [c.twist] : [])]) { await hit(L('.bins button').nth(1 - it.bin)); check((await L('.talk').innerText()).includes(it.hint), at + ' 힌트'); if (it === c.items[0]) await shot('유아-나누기-' + pk); await hit(L('.bins button').nth(it.bin)); } },
    async build() { await hit(big('연')); await hit(big('파란색')); await hit(big('풍선')); await shot('유아-그림'); await hit(big('노란색')); },
  };
  const see = async c => { for (let j = 0; j < c.limit; j++) await press('#k' + j); if (c.looks.length > c.limit) check(await L('#k' + c.limit).isDisabled(), at + ' 횟수 제한'); };
  const sets = async (n, now, want) => { for (const j of now) if (!want.includes(j)) await press('#q' + j); for (const j of want) if (!now.includes(j)) await press('#q' + j); };
  const pickTwo = f => async c => { const all = combos((c.pool || c.cards).length, c.pick), ok = q => f(c, q).every(r => r.ok), no = all.find(q => !ok(q)), yes = all.find(ok); await sets(0, [], no); await press('#go'); check(await L('#next').count() === 0, at + ' 틀린 고르기가 통과'); await sets(0, no, yes); await press('#go'); };
  const letter = async c => { await press('#go'); check(await L('#next').count() === 0, at + ' 안 가렸는데 통과'); const nd = c.parts.findIndex(q => q.k === 'need' || q.need); await press('#g' + nd); await press('#go'); await msg('까지 가리면', '너무 가림'); await press('#g' + nd); const h = c.max ? [c.parts.findIndex((q, i) => q.f && Rules.crowd(c, [i]) >= c.goal)] : c.parts.flatMap((q, i) => q.k === 'hide' ? [i] : []); for (const j of h) await press('#g' + j); await press('#go'); };
  const BIG = {
    async lines(c, i) { if (i !== 2) await see(c); const w = ['use', 'fix', 'drop'].find(d => d !== c.answer); await press('#d-' + w); await msg(c.after[w], '되돌아온 말'); await press('#d-' + c.answer);
      if (c.answer === 'fix') { const x = c.lines.findIndex(l => !l.ok); await press('#l' + c.lines.findIndex(l => l.ok)); await press('#l' + x); await hit(L('.fixes button').nth(c.lines[x].best ? 0 : 1)); check(await L('.fixes').count() === 1, at + ' 틀린 고침'); await hit(L('.fixes button').nth(c.lines[x].best)); } },
    async opts(c) { await see(c); const o = c.opts.findIndex(q => q.ok), n = c.opts.findIndex(q => !q.ok); await press('#o' + n); await msg(c.opts[n].say, '되돌아온 말'); await press('#o' + o); },
    async sort(c) { for (const it of c.items) { await press('#b' + (1 - it.bin)); await msg(it.hint, '힌트'); await press('#b' + it.bin); } },
    async order(c) { await press('#s1'); for (let j = 0; j < c.steps.length; j++) if (j !== 1) await press('#s' + j); check(await L('#next').count() === 0, at + ' 틀린 차례가 통과'); for (let j = 0; j < c.steps.length; j++) await press('#s' + j); },
    async talk(c) { for (const [n, t] of c.turns.entries()) { const o = t.a.findIndex(a => a[2]); await press(`#t${n}-${1 - o}`); await press(`#t${n}-${o}`); } },
    async build(c) { await press('#go'); await msg('말해 주지 않은', '빈칸'); for (const z of c.slots) await press(`#${z}-${c.want[z]}`); await press('#go'); },
    teach: pickTwo((c, q) => Rules.teach(c, q)), rules: pickTwo((c, q) => Rules.policy(c, q)), mask: letter, crowd: letter,
    async plan(c) { await press('#go'); await msg('아직', '모자란 계획'); for (const [j, q] of c.groups.entries()) for (let n = Math.ceil((c.goal - q.base) / q.step); n > 0; n--) await press('#a' + j); await press('#go'); },
  };
  try {
    await g.goto(URL_); await fit(); await shot('0마을');
    for (const k of KS) {
      at = `${dev} ${pk}.${k}`; await hit(L(dev === 'm' ? '.list button' : '.spot', { hasText: P.name })); await fit(); await shot('1갈래-' + pk);
      await hit(L('.levels button').nth(KS.indexOf(k))); await fit(); await shot('2고르기-' + (k === 'seed' ? '유아' : '활동')); await hit(L('.cards button').nth(0));
      for (const [i, c] of P.levels[k].cases.entries()) {
        at = `${dev} ${pk}.${k}.${i} ${c.title || ''}`;
        if (k === 'seed') { await SEED[c.type](c); check((await L('.moa').getAttribute('alt')).includes('웃는'), at + ' 끝'); await fit(); await press('.big .main'); }
        else {
          check((await L('h2').innerText()) === c.title, at + ' 제목 ' + await L('h2').innerText()); await fit();
          if (i === 1 && k === 'branch') { await press('.back'); check((await L('.cards small', { hasText: '해 봤어요' }).count()) === 1, at + ' 해 본 표시'); await hit(L('.cards button').nth(1)); }
          await shot('시작-' + c.type); await BIG[c.type](c, i); await msg(c.answer ? c.after[c.answer] : c.good || c.opts.find(o => o.ok).say, '마무리 말'); await shot('끝-' + c.type);
          if (c.why) { await hit(L('.whyb').nth(c.why.best ? 0 : 1)); await hit(L('.whyb').nth(c.why.best)); }
          if (c.write) { await L('textarea').fill('시험 문장'); await hit(g.getByRole('button', { name: '다른 문장과 견주기' })); check((await L('textarea').inputValue()) === '시험 문장', at + ' 쓴 글 유지'); }
          await fit(); await press('#next');
        } played++;
      }
      check((await L('h2').innerText()).includes(/branch|fruit/.test(k) ? '꽃이 피었습니다' : '꽃이 피었어요'), at + ' 마무리'); await fit(); await shot('꽃-' + k); await hit(g.getByRole('button', { name: '꽃 보러 가기' }));
    }
    check(await L(dev === 'm' ? '.list .flowers svg' : '.spot .flowers svg').count() === 5, at + ' 꽃 다섯'); await shot('끝마을-' + pk); check(!net.length, at + ' 밖으로 연결 ' + net[0]);
  } catch (e) { check(false, at + ' ' + e.message.split('\n').slice(0, 4).join(' ')); if (OUT) await g.screenshot({ path: path.join(OUT, `실패-${dev}-${pk}.png`) }); }
  await ctx.close();
}
const PC = { width: 1280, height: 800 }, M = { width: 390, height: 844 }, W = Object.keys(WORLD);
await Promise.all(W.map(p => run('pc', PC, p))); await Promise.all(W.map(p => run('m', M, p)));
await Promise.all([...W.map(p => run('키', PC, p, { keys: true })), run('막힘', PC, 'secret', { noStore: true })]);
await b.close(); console.log(bad ? `문제 ${bad}개` : '모두 통과', '· 해 본 활동', played); process.exit(bad ? 1 : 0);

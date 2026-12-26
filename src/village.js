  // ── 마을 · 갈래 · 활동 고르기 (app.js 앞부분에 이어 붙는다)
  const bg = p => {
    if (p.bg) return `background-image:url(${IMG[p.bg]})`;
    const [x, y, z] = p.crop, pos = (c, k) => Math.max(0, Math.min(100, (c / 100 - .5 / k) / (1 - 1 / k) * 100));
    return `background-image:linear-gradient(rgba(233,238,226,.18),rgba(233,238,226,.18)),url(${IMG.village});background-size:auto,auto ${z * 100}%;background-position:0 0,${pos(x, z)}% ${pos(y, z)}%`;
  };
  const jo = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 44032) % 28 > 0 ? a : b), be = w => jo(w, '이에요', '예요');
  const did = (p, k, i) => !!(mem.did || {})[`${p.key}.${k}.${i}`];
  const count = (p, k) => p.levels[k].cases.filter((_, i) => did(p, k, i)).length;
  const full = (p, k) => count(p, k) === p.levels[k].cases.length;
  const blooms = p => Object.keys(LV).filter(k => full(p, k));
  const ALL = Object.values(WORLD).reduce((n, p) => n + Object.values(p.levels).reduce((m, L) => m + L.cases.length, 0), 0);

  function village() {
    const total = Object.values(WORLD).reduce((n, p) => n + Object.keys(LV).reduce((m, k) => m + count(p, k), 0), 0);
    const fl = p => { const b = blooms(p); return b.length ? el('span', { class: 'flowers', role: 'img', 'aria-label': `핀 꽃 ${b.length}송이`, html: b.map(k => flower(COL[k])).join('') }) : null; };
    const go = p => () => { tap(); levels(p); };
    show(el('main', { class: 'map fade' }, bar(),
      el('div', { class: 'land' }, el('img', { src: IMG.village, alt: '산자락에 집 일곱 채가 길로 이어진 마을. 가운데 앞쪽에 파란 문의 우체국이 있다.' }),
        el('div', { class: 'title' }, el('h1', {}, '갸웃마을'), el('p', {}, '한 번 갸웃해 보고, 스스로 정해요')),
        Object.values(WORLD).map(p => el('button', { class: 'spot' + (p.key === 'post' ? ' open' : ''), style: `left:${p.at[0]}%;top:${p.at[1]}%`, onclick: go(p) }, p.name, fl(p)))),
      el('div', { class: 'list' }, Object.values(WORLD).map(p => el('button', { class: p.key === 'post' ? 'main' : '', onclick: go(p) }, p.name, el('small', {}, p.theme), fl(p)))),
      el('p', { class: 'note' }, total ? `지금까지 활동 ${ALL}가지 가운데 ${total}가지를 해 봤어요.` : '가고 싶은 집을 눌러 보세요. 처음이라면 우체국이 좋아요.')));
  }

  function levels(p) {
    show(el('main', { class: 'room fade', style: bg(p) }, bar(village, '마을로'),
      el('div', { class: 'pick' }, moa('moa'),
        el('section', { class: 'sheet' }, el('h2', {}, `어서 와요, ${be(p.name)}`), el('p', {}, `저는 모아예요. ${p.hello}`),
          el('div', { class: 'levels' }, Object.entries(LV).map(([k, [name, who]]) => { const n = p.levels[k].cases.length, d = count(p, k);
            return el('button', { onclick: () => { tap(); wake(); menu(p, k); } }, el('b', {}, name), el('small', {}, `${who} · 활동 ${n}가지`), el('small', {}, d === n ? '꽃이 피었어요' : d ? `${d}가지 해 봤어요` : p.levels[k].about)); }))))));
  }

  function menu(p, k) {
    const L = p.levels[k], next = L.cases.findIndex((_, i) => !did(p, k, i));
    show(el('main', { class: 'room fade', style: bg(p) }, bar(() => levels(p), '갈래 고르기'),
      el('section', { class: 'sheet menu' }, el('h2', {}, `${p.name}, ${LV[k][0]}`), el('p', {}, L.about + '. 마음에 드는 활동부터 해도 좋아요.'),
        el('ul', { class: 'cards' }, L.cases.map((c, i) => el('li', {}, el('button', { class: i === next ? 'hint' : '', onclick: () => { tap(); start(p, k, i); } },
          el('img', { src: IMG[c.art || c.items[0].art], alt: '' }), el('span', {}, el('b', {}, c.title || `편지 ${i + 1}`), el('small', {}, did(p, k, i) ? '해 봤어요' : KIND[c.type])))))))));
  }

  const start = (p, k, i) => { const c = p.levels[k].cases[i], x = { p, k, i, c }; k === 'seed' ? seed(x) : play(x); };
  // 한 활동이 끝났을 때. 갈래를 처음 다 마치면 꽃이 핀다
  function complete({ p, k, i, c }, first) {
    const before = full(p, k); mem.did = { ...mem.did, [`${p.key}.${k}.${i}`]: 1 };
    if (first) mem.first = { ...mem.first, [`${p.key}.${k}.${i}`]: { sound: k === 'seed' ? c.ok : c.answer === 'use', first } };
    save(); if (!before && full(p, k)) return finish(p, k);
    const n = p.levels[k].cases.length; let j = -1; for (let s = 1; s <= n; s++) if (!did(p, k, (i + s) % n)) { j = (i + s) % n; break; }
    j < 0 ? menu(p, k) : start(p, k, j);
  }
  const steps = ({ p, k, i }) => el('div', { class: 'steps', role: 'img', 'aria-label': `활동 ${p.levels[k].cases.length}가지 가운데 ${i + 1}번째` }, p.levels[k].cases.map((_, j) => el('i', { class: j === i ? 'now' : did(p, k, j) ? 'on' : '' })));

  // ── 코드로 그리는 그림: 그림방에서 부탁한 말대로 바뀐다
  function picture(s) {
    const n = s.sky === 'night', r = s.sky === 'rain', C = { red: '#d9776a', yellow: '#ecc55c', blue: '#6d9fc0' }[s.color], D = { red: '#b95c50', yellow: '#cfa23c', blue: '#4f7f9f' }[s.color];
    const sky = n ? ['#33466b', '#7f8fae'] : r ? ['#a9b8bf', '#dbe2e0'] : ['#a9d2e4', '#f2efdc'], g = n ? ['#4b6a63', '#3c5953'] : r ? ['#8fae90', '#7a9a7f'] : ['#a9c98d', '#8fb57a'];
    const seeded = m => Array.from({ length: m }, (_, i) => [(i * 73 + 31) % 400, (i * 47 + 13) % 400]);
    const back = s.place === 'sea' ? `<path d="M0 235h400v165H0z" fill="${n ? '#486a8c' : r ? '#8aa8b0' : '#7dbccb'}"/><path d="M20 262q20-9 40 0t40 0M230 254q20-9 40 0t40 0M120 285q20-9 40 0t40 0" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0 330q110-38 220-14t180-8v92H0z" fill="${n ? '#a79b86' : '#eeddb4'}"/><path d="M52 352l8 5 9-3-4 9 5 8-10-1-6 7-3-9-9-4 9-4z" fill="#e2a07c"/>`
      : s.place === 'hill' ? `<path d="M0 270q90-90 190-30t210-50v210H0z" fill="${g[0]}"/><path d="M0 335q130-60 240-20t160-14v99H0z" fill="${g[1]}"/><g fill="#fff"><circle cx="60" cy="350" r="5"/><circle cx="96" cy="372" r="5"/><circle cx="318" cy="352" r="5"/><circle cx="352" cy="374" r="5"/></g>`
        : `<path d="M0 285h400v115H0z" fill="${g[0]}"/>${[[22, 190, 90, '#ead9bd'], [292, 178, 88, '#dfcdb8'], [118, 222, 66, '#f0e4cc']].map(([x, y, w, c]) => `<path d="M${x} ${y}h${w}v${310 - y}h-${w}z" fill="${c}"/><path d="M${x - 10} ${y + 4}l${w / 2 + 10}-46 ${w / 2 + 10} 46z" fill="#7d8c96"/><path d="M${x + w / 2 - 11} ${y + 26}h22v24h-22z" fill="${n ? '#f6d77e' : '#a9c5cc'}"/>`).join('')}<path d="M160 400q20-60 40-90h22q-6 50 18 90z" fill="#e6d8bb"/>`;
    const air = n ? `<circle cx="330" cy="66" r="26" fill="#f8ecc0"/>${seeded(22).map(([x, y]) => `<circle cx="${x}" cy="${y * .5}" r="2.4" fill="#fdf3cf"/>`).join('')}`
      : r ? `<g fill="#8c9aa3"><ellipse cx="90" cy="54" rx="62" ry="25"/><ellipse cx="300" cy="44" rx="78" ry="29"/></g><g stroke="#6d8aa0" stroke-width="3" stroke-linecap="round">${seeded(38).map(([x, y]) => `<path d="M${x} ${80 + y * .75}l-5 17"/>`).join('')}</g>`
        : `<circle cx="330" cy="70" r="33" fill="#f7d680"/><g fill="#fff" fill-opacity=".9"><ellipse cx="92" cy="72" rx="42" ry="17"/><ellipse cx="116" cy="60" rx="27" ry="19"/></g>`;
    const thing = { umbrella: `<path d="M200 178v128q0 21 17 21t17-17" fill="none" stroke="#80654d" stroke-width="8" stroke-linecap="round"/><path d="M95 222q7-104 105-106 98 2 105 106-17-21-35 0-17-21-35 0-17-21-35 0-18-21-35 0-18-21-35 0-18-21-35 0z" fill="${C}"/><path d="M165 222q3-84 35-106 32 22 35 106-17-21-35 0-18-21-35 0z" fill="${D}" fill-opacity=".5"/>`,
      kite: `<path d="M205 240q-28 44 10 76t-26 70" fill="none" stroke="#7b7364" stroke-width="3"/><path d="M200 78l62 74-57 90-62-80z" fill="${C}"/><path d="M200 78l5 164M143 162l119-10" stroke="${D}" stroke-width="4"/><path d="M205 262l-15-9v18zM205 262l15-9v18zM226 318l-14-10v19zM226 318l15-8v18z" fill="${D}"/>`,
      balloon: `<path d="M200 236q-17 50 5 88t-10 60" fill="none" stroke="#7b7364" stroke-width="3"/><path d="M200 82c48 0 70 36 70 73 0 43-42 80-70 80s-70-37-70-80c0-37 22-73 70-73z" fill="${C}"/><path d="M191 234h18l5 13h-28z" fill="${D}"/><path d="M160 126q8-20 28-24" stroke="#fff" stroke-opacity=".75" stroke-width="9" fill="none" stroke-linecap="round"/>` }[s.thing];
    const w = k => SLOT[k][1][s[k]];
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${w('sky')} ${w('place')}의 ${w('color')} ${w('thing')}"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><filter id="wc"><feTurbulence baseFrequency=".018" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs><path d="M0 0h400v400H0z" fill="url(#sk)"/><g filter="url(#wc)">${back}</g>${s.sky === 'rain' ? '' : air}<g filter="url(#wc)">${thing}</g>${s.sky === 'rain' ? air : ''}</svg>`;
  }

  // ── 유아: 큰 그림과 목소리
  const YES = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" fill="#dfeadb" stroke="#2b3a35" stroke-width="2"/><path d="M13 23l6 7 13-15" fill="none" stroke="#2b3a35" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const TELL = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M6 8h32q3 0 3 3v17q0 3-3 3H22l-9 8v-8H6q-3 0-3-3V11q0-3 3-3z" fill="#e3edf0" stroke="#2b3a35" stroke-width="2" stroke-linejoin="round"/><path d="M12 16h20M12 23h13" stroke="#2b3a35" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const EAR = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M7 17h8l11-9v28l-11-9H7z" fill="#f7edd4" stroke="#2b3a35" stroke-width="2" stroke-linejoin="round"/><path d="M31 16q5 6 0 12M35 11q9 11 0 22" fill="none" stroke="#2b3a35" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const NAME = { puppy: '강아지', bird: '새', cat: '고양이', rabbit: '토끼', dino: '공룡' };
  function seed(x) {
    const { p, k, i, c } = x; let first, line = c.say;
    const talk = el('p', { class: 'talk', role: 'status' }), box = el('div'), pic = el('div', { class: 'picbox' }), who = el('div');
    const speak = (t, pose) => { line = t; talk.textContent = t; if (pose) who.replaceChildren(moa(pose)); read(t); };
    const big = (svg, t, f, cls) => el('button', { class: cls, onclick: f }, el('span', { html: svg, style: 'line-height:0' }), t);
    const image = (a, name) => pic.replaceChildren(el('img', { class: 'pic fade', src: IMG[a], alt: name + ' 그림' }));
    const again = () => big(EAR, '다시 듣기', () => read(line));
    const end = t => { glad(); speak(t, 'moa-happy'); const b = big(YES, '다음', () => { tap(); complete(x, first); }, 'main'); box.replaceChildren(el('div', { class: 'big' }, b)); b.focus(); };
    const run = {
      who() {
        const pick = yes => {
          first = first || (yes ? 'use' : 'fix');
          if (yes && c.ok) return end(`맞아요, ${be(c.name)}. 같이 봐 줘서 고마워요.`);
          if (yes) { hum(); return speak(`한 번 더 볼까요? ${c.hint}`, 'moa-think'); }
          if (c.ok) { hum(); return speak(`어, ${jo(c.name, '이', '가')} 아닌가요? 그림을 한 번 더 같이 봐요.`, 'moa-think'); }
          tap(); speak('그럼 누구일까요? 그림을 눌러 알려 주세요.', 'moa-think'); pic.replaceChildren();
          const two = [[c.art, true], [c.other, false]]; if (i % 2) two.reverse();
          box.replaceChildren(el('div', { class: 'two' }, two.map(([a, ok]) => el('button', { 'aria-label': NAME[a], onclick: () => {
            if (!ok) { hum(); return speak(`이 그림은 ${be(NAME[a])}. 편지를 보낸 친구를 찾아봐요. ${c.hint}`, 'moa-think'); }
            image(c.art, c.name); end(`아, ${jo(c.name, '이', '')}구나! 알려 줘서 고마워요.`);
          } }, el('img', { src: IMG[a], alt: '' })))));
        };
        image(c.art, c.name); box.replaceChildren(el('div', { class: 'big' }, again(), big(YES, '맞아요', () => pick(true)), big(TELL, '알려 줄래요', () => pick(false))));
      },
      sort() {
        let n = 0;
        const step = () => {
          const it = c.items[n], last = !it, w = it || c.twist;
          if (!w) return end('모두 알맞게 골랐어요! 같이 해 줘서 고마워요.');
          image(w.art, w.name || c.title); speak(it ? (n ? '' : c.say + ' ') + be(it.name) : `${w.say} ${w.ask}`, last ? 'moa-think' : 'moa');
          box.replaceChildren(el('div', { class: 'two bins' }, c.bins.map(([a, t], b) => el('button', { onclick: () => {
            if (b !== w.bin) { hum(); return speak(`한 번 더 볼까요? ${w.hint}`, 'moa-think'); }
            if (last) return end(w.good);
            glad(); n++; step();
          } }, el('img', { src: IMG[a], alt: '' }), t))), el('div', { class: 'big small' }, again()));
        };
        step();
      },
      build() {
        const s = {}; let q = 0;
        const ask = () => {
          const key = c.slots[q]; pic.replaceChildren(el('div', { class: 'pic', html: picture({ ...c.base, ...s }) }));
          if (!key) {
            if (c.slots.every(z => s[z] === c.want[z])) return end(c.good);
            q = 0; hum(); speak(`${s.color ? SLOT.color[1][s.color] + ' ' : ''}${SLOT.thing[1][s.thing]}이 나왔어요. ${SLOT.color[1][c.want.color]} ${SLOT.thing[1][c.want.thing]}을 다시 알려 주세요.`, 'moa-think');
          } else if (q) speak(`${SLOT[key][0]}으로 할까요?`.replace('무슨 색으로', '무슨 색으로'));
          const now = c.slots[q];
          box.replaceChildren(el('div', { class: 'big' }, Object.entries(SLOT[now][1]).map(([v, t]) => el('button', { onclick: () => { tap(); s[now] = v; q++; ask(); } }, t))), el('div', { class: 'big small' }, again()));
        };
        ask();
      },
    };
    who.append(moa('moa')); talk.textContent = c.say;
    show(el('main', { class: 'room fade', style: bg(p) }, bar(() => menu(p, k), '활동 고르기'),
      el('div', { class: 'seed' }, who, el('section', { class: 'sheet' }, steps(x), pic, talk, box, !voice() && el('p', { class: 'quiet' }, '이 기기에는 한국어 목소리가 없어요. 어른이 읽어 주세요.')))), '.talk');
    run[c.type](); if (c.type !== 'sort') read(c.say);
  }

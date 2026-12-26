  // ── 초·중·고 활동. 놀이마다 body 를 채우고, 끝나면 over()를 부른다 (village.js 에 이어 붙는다)
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const goTo = n => { if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); } };
  // 중·고 길에서는 공통 안내말을 합니다체로 바꾼다
  const polite = t => t.replace(/([가-힣])어요/g, (m, a) => (a.charCodeAt(0) - 44032) % 28 === 20 || a === '없' ? a + '습니다' : m).replace(/([않좋])아요/g, '$1습니다').replace(/모자라요/g, '모자랍니다').replace(/보여요/g, '보입니다').replace(/돼요/g, '됩니다').replace(/갈려요/g, '갈립니다').replace(/해요/g, '합니다').replace(/쉬워져요/g, '쉬워집니다').replace(/이에요/g, '입니다').replace(/세요/g, '십시오');
  function play(x) {
    const { p, k, c } = x, who = el('div', {}, moa('moa')), body = el('div'), tail = el('div'), art = el('div', { class: 'art' }, el('img', { src: IMG[c.art], alt: c.title + ' 그림' }));
    const pose = q => who.replaceChildren(moa(q)), msg = el('p', { id: 'msg', tabindex: -1, role: 'status', class: 'back-say', hidden: true });
    const tell = (t, good, quiet) => { msg.hidden = !t; msg.textContent = t || ''; msg.className = 'back-say' + (good ? ' good' : ''); if (!t || quiet) return; good ? glad() : hum(); pose(good ? 'moa-happy' : 'moa-think'); goTo(msg); };
    const F = t => k === 'branch' || k === 'fruit' ? polite(t) : t, tellF = t => tell(F(t)); let first, over = false;
    const finishUp = t => { if (over) return; over = true; tell(t, true); why(); };
    // 까닭 고르기 → 한계 적기 → 다음
    function why() {
      if (!c.why) return write(); const no = el('p', { class: 'quiet', role: 'status' });
      const sec = el('section', { class: 'part' }, el('h3', {}, c.why.q), el('div', { class: 'col' }, c.why.a.map((a, j) => el('button', { class: 'whyb', onclick: e => {
        if (j !== c.why.best) { hum(); e.currentTarget.disabled = true; no.textContent = F('그 까닭만으로는 조금 모자라요. 살펴본 단서와 이어 볼까요?'); return; }
        glad(); const ok = el('p', { id: 'why', tabindex: -1, class: 'back-say good' }, c.why.a[j] + '. ' + c.why.say); sec.replaceChildren(el('h3', {}, c.why.q), ok); write(); goTo(ok);
      } }, a))), no); tail.append(sec);
    }
    function write() {
      if (c.write) { const eg = el('button', { onclick: () => { tap(); const n = el('p', { id: 'eg', tabindex: -1, class: 'back-say' }, F('이렇게 쓸 수도 있어요. ') + c.write.eg); eg.replaceWith(n); goTo(n); } }, '다른 문장과 견주기');
        tail.append(el('section', { class: 'part' }, el('h3', {}, c.write.q), el('textarea', { 'aria-label': c.write.q, maxlength: 300 }), el('p', { class: 'quiet' }, F('적은 글은 저장하거나 보내지 않아요. 이름 같은 개인정보는 적지 마세요.')), eg)); }
      tail.append(el('button', { class: 'main next', id: 'next', onclick: () => { tap(); complete(x, first); } }, '다음 활동 하기'));
    }
    // 살펴보기: 볼 수 있는 횟수가 정해져 있다
    let st = c.looks && Rules.start(c);
    const looks = el('section', { class: 'part' });
    const drawLooks = (f, end) => {
      const left = Rules.left(c, st);
      looks.replaceChildren(el('h3', {}, '갸웃하기', el('span', { role: 'status' }, end ? '' : left ? F(`${left}번 더 살펴볼 수 있어요`) : F('모두 살펴봤어요. 이제 정해 볼까요?'))),
        end ? '' : el('div', { class: 'row' }, c.looks.map(([t], j) => el('button', { id: 'k' + j, class: st.used.includes(j) ? 'seen' : '', disabled: st.used.includes(j) || !left, onclick: () => { tap(); st = Rules.look(c, st, j); pose('moa-think'); drawLooks(j); } }, t))),
        el('ul', { class: 'clues' }, st.used.map(j => el('li', { id: 'c' + j, tabindex: -1 }, el('b', {}, c.looks[j][0]), c.looks[j][1]))));
      if (f >= 0) goTo(looks.querySelector('#c' + f));
    };
    const ask = t => el('h3', { class: 'ask' }, t);

    const TYPE = {
      lines() {
        let mode = '', mended = null, open = -1; const list = el('ul', { class: 'lines' }), choose = el('section', { class: 'part' });
        const draw = f => {
          list.replaceChildren(...c.lines.map((l, j) => mode !== 'mend' ? el('li', { class: mended && !l.ok ? 'mended' : '' }, el('p', {}, mended && !l.ok ? mended : l.t, l.note && el('small', {}, l.note)))
            : el('li', {}, el('button', { id: 'l' + j, 'aria-expanded': String(open === j), onclick: () => { tap(); open = l.ok ? -1 : j; tell(l.ok ? F('이 문장은 고칠 까닭이 보이지 않아요. 단서와 다른 문장을 찾아볼까요?') : '어떻게 고치면 좋을까요?', false, true); draw('#l' + j); } }, l.t),
              open === j && el('div', { class: 'fixes' }, l.fix.map((t, q) => el('button', { onclick: () => {
                if (Rules.repair(c, j, q) !== 'good') return tell(F('이 문장도 단서와 맞지 않아요. 살펴본 것을 다시 읽어 볼까요?'));
                mended = t; mode = ''; draw(); choose.remove(); drawLooks(-1, true); finishUp(c.after.fix); } }, t))))));
          choose.replaceChildren(el('h3', {}, '정하기'), el('div', { class: 'row choose' }, [['use', '그대로 쓰기'], ['fix', '고쳐 쓰기'], ['drop', '쓰지 않기']].map(([d, t]) => el('button', { id: 'd-' + d, class: mode === 'mend' && d === 'fix' ? 'main' : '', onclick: () => decide(d) }, t))));
          if (f) goTo(list.querySelector(f));
        };
        const decide = d => {
          first = first || d; open = -1;
          if (d === 'fix' && c.answer === 'fix') { tap(); mode = 'mend'; tell(F('고칠 문장을 골라 주세요.'), false, true); return draw('#l0'); }
          mode = ''; draw(); if (d !== c.answer) return tell(c.after[d]); choose.remove(); drawLooks(-1, true); finishUp(c.after[d]);
        };
        draw(); drawLooks(); body.append(list, looks, choose, msg);
      },
      opts() {
        const box = el('div', { class: c.opts[0].img ? 'tiles' : 'col' }, c.opts.map((o, j) => el('button', { id: 'o' + j, class: 'opt', onclick: e => {
          if (over) return; if (!o.ok) { e.currentTarget.classList.add('tried'); return tell(o.say); }
          box.querySelectorAll('button').forEach(b => { b.disabled = true; }); e.currentTarget.classList.add('picked'); drawLooks(-1, true); finishUp(o.say);
        } }, o.img && el('img', { src: IMG[o.img], alt: '' }), o.t)));
        const T = c.table && el('div', { class: 'tablebox' }, el('table', {}, el('thead', {}, el('tr', {}, c.table.head.map(h => el('th', {}, h)))), el('tbody', {}, c.table.rows.map(r => el('tr', {}, r.map((d, q) => el(q ? 'td' : 'th', {}, d)))))));
        drawLooks(); body.append(...[T, looks, el('section', { class: 'part' }, ask(c.ask), box), msg].filter(Boolean));
      },
      sort() {
        let n = 0; const card = el('p', { class: 'sortcard', role: 'status' }), piles = el('div', { class: 'piles' }, c.bins.map(([, t], b) => el('div', {}, el('button', { id: 'b' + b, class: 'main', onclick: () => put(b) }, t), el('ul', { id: 'p' + b })))), cnt = el('p', { class: 'quiet' });
        const draw = () => { card.textContent = c.items[n].t; cnt.textContent = `${c.items.length}장 가운데 ${n + 1}번째`; };
        const put = b => {
          const it = c.items[n]; if (over) return; if (b !== it.bin) return tell('다른 쪽은 어떨까요? ' + it.hint);
          piles.querySelector('#p' + b).append(el('li', { class: 'fade' }, it.t)); n++;
          if (n < c.items.length) { note(440, 0, .04); tell(it.hint, true, true); draw(); } else { card.remove(); cnt.remove(); piles.querySelectorAll('button').forEach(q => { q.disabled = true; }); finishUp(c.good); }
        };
        draw(); body.append(cnt, card, piles, msg);
      },
      order() {
        let put = []; const N = c.steps.length, mix = [...Array(N).keys()].map(j => (j * 2 + 1) % (N % 2 ? N : N + 1)), up = el('ol', { class: 'slots' }), down = el('div', { class: 'col' });
        const draw = () => {
          up.replaceChildren(...c.steps.map((_, j) => el('li', {}, put[j] === undefined ? el('span', { class: 'empty' }, F('비어 있어요')) : el('button', { 'aria-label': c.steps[put[j]] + ', 빼기', disabled: over, onclick: () => { tap(); put.splice(j, 1); draw(); } }, c.steps[put[j]]))));
          down.replaceChildren(...mix.filter(j => !put.includes(j)).map(j => el('button', { id: 's' + j, onclick: () => { tap(); put.push(j); if (put.length === N) check(); else draw(); } }, c.steps[j])));
        };
        const check = () => { const bad = put.findIndex((v, j) => v !== j); if (bad < 0) { finishUp(c.good); return draw(); } put = put.slice(0, bad); draw(); tellF(`${bad + 1}번째부터 다시 놓아 볼까요? 먼저 해야 다음 일이 쉬워지는 것을 찾아보세요.`); };
        draw(); body.append(el('section', { class: 'part' }, ask(F('먼저 할 일부터 차례로 눌러 주세요')), up, down), msg);
      },
      talk() {
        let n = 0; const log = el('div', { class: 'chat', 'aria-live': 'polite' }), box = el('div', { class: 'col' });
        const add = (t, me) => { const b = el('p', { class: 'fade ' + (me ? 'me' : 'it') }, t); log.append(b); return b; };
        const draw = () => { const T = c.turns[n]; if (n) add(T.say); box.replaceChildren(...T.a.map(([t, back, ok], j) => el('button', { id: `t${n}-${j}`, onclick: e => {
          add(t, true); const b = add(back); if (!ok) { hum(); pose('moa-think'); e.currentTarget.disabled = true; b.scrollIntoView({ block: 'nearest' }); return; }
          note(440, 0, .04); pose('moa'); n++; if (n < c.turns.length) { draw(); box.scrollIntoView({ block: 'nearest' }); } else { box.parentNode.remove(); finishUp(c.good); } } }, t))); };
        draw(); body.append(log, el('section', { class: 'part' }, ask('뭐라고 할까요?'), box), msg);
      },
      build() {
        const s = {}, rows = el('div'), paint = t => art.replaceChildren(el('div', { html: picture(t) }));
        const said = () => c.slots.filter(z => s[z]).map(z => SLOT[z][1][s[z]]);
        const line = el('p', { class: 'sortcard', role: 'status' });
        const draw = () => { line.textContent = said().length ? `“${said().join(', ')}. 그려 줘.”` : '“그려 줘.”';
          rows.replaceChildren(...c.slots.map(z => el('div', { class: 'slot' }, el('b', {}, SLOT[z][0]), el('div', { class: 'row' }, Object.entries(SLOT[z][1]).map(([v, t]) => el('button', { id: `${z}-${v}`, class: s[z] === v ? 'on' : '', 'aria-pressed': String(s[z] === v), disabled: over, onclick: () => { tap(); s[z] = s[z] === v ? undefined : v; draw(); goTo(rows.querySelector(`#${z}-${v}`)); } }, t)))))); };
        const go = el('button', { class: 'main', id: 'go', onclick: () => {
          const now = { ...c.base }; c.slots.forEach(z => { if (s[z]) now[z] = s[z]; }); paint(now);
          const guess = c.slots.filter(z => !s[z]), miss = c.slots.filter(z => s[z] && s[z] !== c.want[z]);
          if (!guess.length && !miss.length) { go.remove(); finishUp(c.good); return draw(); }
          tell(guess.length ? `그렸어요! 말해 주지 않은 것은 제가 정했어요: ${guess.map(z => SLOT[z][1][c.base[z]]).join(', ')}. 생각한 그림과 같나요?` : `그렸어요! 그런데 ${miss.map(z => SLOT[z][1][s[z]]).join(', ')}, 이 말이 처음 생각과 같은지 살펴볼까요?`);
        } }, '이렇게 부탁하기');
        draw(); body.append(el('section', { class: 'part' }, ask('부탁하는 말 만들기'), rows, line, go), msg);
      },
      teach() {
        let picks = []; const pool = el('div', { class: 'tiles' }), out = el('ul', { class: 'tests' }), cnt = el('span', { role: 'status' }), go = el('button', { class: 'main next', id: 'go', onclick: () => run() }, '이대로 가르치기');
        const val = g => g === null ? F('헷갈려요…') : c.unit ? g + c.unit : c.labels[g];
        const draw = f => { cnt.textContent = F(`${c.pick}개 가운데 ${picks.length}개 골랐어요`); go.disabled = picks.length !== c.pick;
          pool.replaceChildren(...c.pool.map((q, j) => { const on = picks.includes(j); return el('button', { id: 'q' + j, class: 'opt' + (on ? ' on' : ''), 'aria-pressed': String(on), disabled: over || (!on && picks.length === c.pick), onclick: () => { tap(); picks = on ? picks.filter(v => v !== j) : [...picks, j]; draw('#q' + j); } }, q.art && el('img', { src: IMG[q.art], alt: '' }), el('span', {}, q.name, el('small', {}, q.note ? `${q.note} · ${q.y}${c.unit}` : c.labels[q.y]))); })); if (f) goTo(pool.querySelector(f)); };
        const run = () => { const R = Rules.teach(c, picks);
          out.replaceChildren(...c.tests.map((t, j) => el('li', { class: R[j].ok ? 'ok' : '' }, t.art && el('img', { src: IMG[t.art], alt: '' }), el('span', {}, el('b', {}, t.name), t.note && ` (${t.note})`, el('br'), `모아: ${val(R[j].g)}`), el('i', {}, R[j].ok ? F('맞혔어요') : c.unit ? `실제 ${t.y}${c.unit}` : F('틀렸어요')))));
          const bad = R.findIndex(r => !r.ok); if (bad < 0) { go.remove(); finishUp(c.good); return draw(); }
          tellF(`${c.tests[bad].name}${c.tests[bad].note ? `(${c.tests[bad].note})` : ''}에서 틀렸어요. ${R[bad].g === null ? '닮은 자료를 본 적이 없거나, 양쪽이 똑같이 닮아 보여요.' : F('제가 본 자료 가운데 가장 닮은 것을 따라 답했어요.')} 무엇을 더 보여 주면 좋을까요?`); };
        draw(); body.append(el('section', { class: 'part' }, el('h3', {}, '보여 줄 자료 고르기', cnt), pool, go), el('section', { class: 'part' }, el('h3', {}, '모아의 시험'), out), msg);
        out.append(el('li', { class: 'wait' }, F('가르친 다음 여기에서 시험해요.')));
      },
      mask() { hideText(false); }, crowd() { hideText(true); },
      rules() {
        let picks = []; const box = el('div', { class: 'col' }), out = el('ul', { class: 'tests' }), cnt = el('span', { role: 'status' }), go = el('button', { class: 'main next', id: 'go', onclick: () => run() }, '이 약속으로 시험해 보기');
        const draw = f => { cnt.textContent = F(`${c.pick}개 가운데 ${picks.length}개 골랐어요`); go.disabled = picks.length !== c.pick;
          box.replaceChildren(...c.cards.map((q, j) => { const on = picks.includes(j); return el('button', { id: 'q' + j, class: on ? 'on' : '', 'aria-pressed': String(on), disabled: over || (!on && picks.length === c.pick), onclick: () => { tap(); picks = on ? picks.filter(v => v !== j) : [...picks, j]; draw('#q' + j); } }, q.t); })); if (f) goTo(box.querySelector(f)); };
        const run = () => { const R = Rules.policy(c, picks);
          out.replaceChildren(...c.tests.map((t, j) => el('li', { class: R[j].ok ? 'ok' : '' }, el('span', {}, el('b', {}, t), el('br'), R[j].bad !== undefined ? F(`‘${c.cards[R[j].bad].t}’ 때문에 더 어려워졌어요.`) : R[j].ok ? F(`‘${c.cards[R[j].by].t}’ 덕분에 풀렸어요.`) : F('여기에 답하는 약속이 없어요.')), el('i', {}, R[j].ok ? F('풀렸어요') : F('아직 걱정돼요')))));
          if (R.every(r => r.ok)) { go.remove(); finishUp(c.good); return draw(); }
          tellF(`${R.filter(r => r.ok).length}가지는 풀렸고, ${R.filter(r => !r.ok).length}가지가 남았어요. 어떤 약속을 바꿔 볼까요?`); };
        draw(); body.append(el('section', { class: 'part' }, el('h3', {}, '약속 고르기', cnt), box, go), el('section', { class: 'part' }, el('h3', {}, '시험해 볼 일'), out), msg);
        out.append(...c.tests.map(t => el('li', { class: 'wait' }, t)));
      },
      plan() {
        const d = c.groups.map(() => 0), box = el('div', { class: 'plan' }), cnt = el('span', { role: 'status' }); const left = () => c.days - d.reduce((a, b) => a + b, 0);
        const draw = f => { const R = Rules.plan(c, d); cnt.textContent = `남은 날 ${left()}일`;
          box.replaceChildren(...c.groups.map((g, j) => el('div', {}, el('p', {}, el('b', {}, g.t), ` ${g.use}`), el('div', { class: 'meter', role: 'img', 'aria-label': `알아듣는 비율 ${R[j]}%` }, el('i', { class: R[j] >= c.goal ? 'ok' : '', style: `width:${R[j]}%` }), el('em', { style: `left:${c.goal}%` })), el('p', { class: 'pm' }, el('button', { id: 'm' + j, 'aria-label': g.t + ' 하루 줄이기', disabled: over || !d[j], onclick: () => { tap(); d[j]--; draw('#m' + j); } }, '−'), `${d[j]}일 · ${R[j]}%`, el('button', { id: 'a' + j, 'aria-label': g.t + ' 하루 더하기', disabled: over || !left(), onclick: () => { tap(); d[j]++; draw('#a' + j); } }, '+'))))); if (f) goTo(box.querySelector(f)); };
        const go = el('button', { class: 'main next', id: 'go', onclick: () => { const R = Rules.plan(c, d), bad = c.groups.filter((_, j) => R[j] < c.goal); if (bad.length) return tellF(`${bad.map(g => g.t).join(', ')}: 아직 열 번 가운데 세 번 넘게 못 알아듣습니다. 이미 잘 되는 쪽의 날을 옮겨 볼까요?`); go.remove(); finishUp(c.good); draw(); } }, '이 계획으로 열어 보기');
        draw(); body.append(el('section', { class: 'part' }, el('h3', {}, '자료 모을 날 나누기', cnt), el('p', { class: 'quiet' }, `세로 선은 최소 기준 ${c.goal}%입니다. 숫자는 이 놀이를 위해 만든 것입니다.`), box, go), msg);
      },
    };
    // 글에서 가릴 곳 누르기 (mask: 비밀만 / crowd: 한 조각만 가려 무리에 섞이기)
    function hideText(crowd) {
      let hid = []; const text = el('p', { class: 'letter' }), dots = el('div'), go = el('button', { class: 'main next', id: 'go', onclick: () => send() }, '모아에게 보내기');
      const draw = f => {
        text.replaceChildren(...c.parts.map((q, j) => typeof q === 'string' ? q : el('button', { id: 'g' + j, class: hid.includes(j) ? 'hid' : '', disabled: over, 'aria-pressed': String(hid.includes(j)), 'aria-label': q.t + (hid.includes(j) ? F(', 가렸어요') : ''), onclick: () => { tap(); if (hid.includes(j)) hid = hid.filter(v => v !== j); else if (crowd && hid.length >= c.max) return tellF(`${c.max}조각만 가릴 수 있어요. 어느 조각이 가장 많은 것을 말해 줄까요?`); else hid = [...hid, j]; tell(''); draw('#g' + j); } }, hid.includes(j) ? F('가렸어요') : q.t)));
        if (crowd) { const n = Rules.crowd(c, hid); dots.replaceChildren(el('p', { class: 'count', role: 'status' }, `이 글에 맞는 사람: 420명 가운데 ${n}명`), el('div', { html: `<svg class="dots" viewBox="0 0 420 100" aria-hidden="true">${Array.from({ length: 420 }, (_, q) => { const on = (q * 191 + 57) % 420 < n; return `<circle cx="${5 + (q % 42) * 10}" cy="${5 + (q / 42 | 0) * 10}" r="${on ? 4.2 : 2.6}" fill="${on ? '#d9a441' : '#b9c9be'}"/>`; }).join('')}</svg>` })); }
        if (f) goTo(text.querySelector(f));
      };
      const send = () => { const m = Rules.mask(c, hid);
        if (m.lost.length) return tellF(`앗, ‘${m.lost[0].t}’까지 가리면 무엇을 도와야 할지 모르겠어요.`);
        if (m.open.length) return tellF(`잠깐! 아직 ${jo(m.open[0].w, '이', '가')} 보여요. 제가 답하는 데 꼭 필요할까요?`);
        if (crowd && Rules.crowd(c, hid) < c.goal) return tellF(`아직 ${Rules.crowd(c, hid)}명으로 좁혀집니다. 적어도 ${c.goal}명 속에 섞이게 해 볼까요?`);
        go.remove(); finishUp(c.good); draw(); };
      draw(); body.append(el('section', { class: 'part' }, el('h3', {}, crowd ? F(`조각 ${c.max}개만 가려 보세요`) : F('가릴 곳을 누르세요'), el('span', {}, F('다시 누르면 보여요'))), text, dots, go), msg);
    }

    TYPE[c.type](); const talk0 = c.say || c.turns[0].say;
    show(el('main', { class: 'play fade' }, bar(() => menu(p, k), '활동 고르기'),
      el('div', { class: 'scene', style: bg(p) }, art, who),
      el('div', { class: 'desk' }, steps(x), el('h2', {}, c.title), el('p', { class: 'say' }, talk0),
        voice() && el('button', { style: 'margin-top:12px', onclick: () => read([talk0, ...(c.lines || []).map(l => l.t)].join(' ')) }, '읽어 주기'), body, tail)));
  }

  const TALK = {
    post: { seed: ['모아가 틀렸을 때 어떻게 알았어?'], sprout1: ['어떤 단서가 가장 도움이 되었나요?'], sprout2: ['꼭 확인해야 하는 글과 조금 틀려도 괜찮은 글은 무엇이 다를까요?'], branch: ['“확실해?”라고 다시 묻는 것은 왜 확인이 되지 못할까요?', 'AI가 썼다는 이유만으로 버린 적이 있나요?'], fruit: ['숫자는 맞는데 뜻이 틀린 문장을 본 적이 있나요?', '살펴볼 시간이 모자랄 때 무엇부터 확인할까요?'] },
    learn: { seed: ['색이 달라도 같은 나뭇잎인 걸 어떻게 알았어?'], sprout1: ['모아에게 강아지를 가르치려면 어떤 그림이 필요할까요?'], sprout2: ['이름표가 잘못 붙으면 무슨 일이 생기나요?'], branch: ['우리 학교 자료로 AI를 만든다면 누가 빠지기 쉬울까요?'], fruit: ['공개된 자료라면 무엇에든 써도 될까요?'] },
    art: { seed: ['모아에게 또 무엇을 그려 달라고 할까?'], sprout1: ['내 그림을 누가 똑같이 만들면 기분이 어떨까요?'], sprout2: ['진짜 사진인지 모를 때 어떻게 하면 좋을까요?'], branch: ['AI로 만들었다고 밝히는 것이 왜 중요할까요?'], fruit: ['AI와 함께 만든 작품의 작가는 누구일까요?'] },
    secret: { seed: ['우리 가족만 아는 비밀은 무엇이 있을까?'], sprout1: ['누가 이름을 물어보면 어떻게 할까요?'], sprout2: ['친구의 비밀을 지켜 준 적이 있나요?'], branch: ['내가 올린 글 조각을 모으면 나를 찾을 수 있을까요?'], fruit: ['약관을 다 읽기 어렵다면 무엇부터 확인할까요?'] },
    study: { seed: ['오늘 혼자 해낸 일은 뭐야?'], sprout1: ['답을 듣는 것과 힌트를 듣는 것은 무엇이 다를까요?'], sprout2: ['모아에게 맡기고 싶지 않은 일은 무엇인가요?'], branch: ['AI를 쓰고도 실력이 남았던 때는 언제였나요?'], fruit: ['도움받은 글이 내 글이 되려면 무엇이 필요할까요?'] },
    rest: { seed: ['슬플 때 누가 안아 줬으면 좋겠어?'], sprout1: ['속상할 때 말할 수 있는 어른은 누구인가요?'], sprout2: ['늘 내 말이 옳다고 하는 친구는 좋은 친구일까요?'], branch: ['끄기 어려웠던 앱에는 어떤 장치가 있었나요?'], fruit: ['다정한 AI가 해도 되는 말과 하지 말아야 할 말은 무엇일까요?'] },
    plaza: { seed: ['다 같이 놀려면 어떤 약속이 필요할까?'], sprout1: ['우리 집에서 AI가 들어 있는 물건을 찾아볼까요?'], sprout2: ['로봇이 정하면 안 되는 일은 무엇일까요?'], branch: ['편리해질 때 불편해지는 사람은 누구일까요?'], fruit: ['우리 학교의 AI 약속을 한 줄로 쓴다면?'] },
  };
  const OFF = { post: '한 사람이 동물 흉내를 내요. 다른 사람은 일부러 틀린 이름을 말해요. “아니야, 토끼야. 귀가 길잖아!” 하고 까닭을 알려 주세요.', learn: '집에 있는 양말을 색으로 나누고, 이번에는 크기로 다시 나누어 보세요.', art: '한 사람이 말로만 그림을 설명해요. 다른 사람은 그 말대로 그려 보고 함께 견주어요.', secret: '상자를 비밀 서랍으로 정해요. 말해도 되는 것과 넣어 둘 것을 번갈아 이야기해요.', study: '오늘 혼자 해 본 일을 몸짓으로 보여 주고 맞혀 보세요.', rest: '돌아가며 꼭 안아 주고, 고마운 일을 한 가지씩 말해요.', plaza: '공 하나로 모두가 노는 방법을 정하고, 정한 대로 놀아 보세요.' };
  function finish(p, k) {
    glad(); const R = Object.entries(mem.first || {}).filter(([q]) => q.startsWith(`${p.key}.${k}.`)).map(([, v]) => v);
    const G = t => k === 'branch' || k === 'fruit' ? polite(t) : t, text = k === 'seed' ? '모아가 새로 배웠어요. 우리가 알려 준 덕분이에요.' : p.key === 'post' ? G(Rules.words(Rules.review(R))) : G(`${p.levels[k].cases.length}가지 활동을 모두 해냈어요. 되물어 보고, 스스로 정한 덕분이에요.`);
    show(el('main', { class: 'room fade', style: bg(p) }, bar(village, '마을로'),
      el('div', { class: 'done' }, moa('moa-happy'), el('section', { class: 'sheet' }, el('h2', {}, G(`${p.into} 앞에 꽃이 피었어요`)), el('p', {}, text),
        k === 'seed' && [el('h3', {}, '화면을 끄고 놀아요'), el('p', {}, OFF[p.key])],
        el('h3', {}, k === 'seed' ? '어른과 이야기해요' : '함께 이야기해요'), el('ul', {}, TALK[p.key][k].map(t => el('li', {}, t))),
        el('p', { style: 'margin-top:18px' }, G('오늘은 여기까지 해도 좋아요.')),
        el('div', { class: 'row' }, el('button', { class: 'main', onclick: () => { tap(); village(); } }, '꽃 보러 가기'), el('button', { onclick: () => { tap(); menu(p, k); } }, '다시 골라 하기'))))));
    if (k === 'seed') read(text + ' 이제 화면을 끄고 놀아요.');
  }
  addEventListener('pagehide', hush); try { speechSynthesis.getVoices(); } catch {}
  village();
})();

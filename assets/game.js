// Out-scrape the scraper: click the real fields of three messy postings against the clock.
// Postings are real rows from the recorded remote jobs run; the actor figure is that run's
// 100 rows in 5.4 s. Noise clicks add a second. Nothing is sent anywhere.
(() => {
  const w = document.querySelector('.game-wrap');
  if (!w) return;
  const ALL = JSON.parse(w.dataset.rows || '[]');
  if (!ALL.length) return;
  const ROUNDS = 3, BOT_S = 5.4, BOT_ROWS = 100, PENALTY = 1000;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => w.querySelector(s);
  const body = $('.gm-body'), cover = $('.gm-cover'), startB = $('.gm-start'), bestP = $('.gm-best');
  const tEl = $('.gm-t'), rowsEl = $('.gm-rows'), missEl = $('.gm-miss'), roundEl = $('.gm-round'), idEl = $('.gm-id');
  const table = $('.gm-table'), cur = $('.gm-cur'), result = $('.gm-result'), clock = $('.gm-clock');
  const empty = (v) => !v || v === '—' || v === '–' || v === '-';

  const NOISE = [
    { tag: 'Cookie banner', sel: 'div#cookie-consent', cls: 'gm-cookie', html: 'We use cookies to improve your experience <u>Accept all</u>' },
    { tag: 'Ad', sel: 'aside.sponsored', cls: 'gm-ad', html: '<small>Sponsored</small>Land interviews 3x faster with Premium' },
    { tag: 'Button', sel: 'button.apply', cls: 'gm-apply', html: 'Apply now' },
    { tag: 'Button', sel: 'button.save', cls: 'gm-ghost', html: 'Save' },
    { tag: 'Share box', sel: 'div.share', cls: 'gm-ghost', html: 'Share' },
    { tag: 'Tracker', sel: 'span.view-count', cls: 'gm-meta', html: '38 people viewed this today' },
    { tag: 'Newsletter', sel: 'form.alerts', cls: 'gm-alert', html: 'Get alerts for jobs like this <u>Subscribe</u>' },
    { tag: 'Link', sel: 'a.similar', cls: 'gm-meta', html: 'Similar jobs' },
  ];

  let picks = [], round = 0, need = 0, got = 0, misses = 0, penalty = 0, t0 = 0, raf = 0, running = false, total = 0;

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (s) => s < 60 ? `${s.toFixed(1)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`;
  const best = () => { try { return parseFloat(localStorage.getItem('fs-game-best')) || 0; } catch (e) { return 0; } };
  const showBest = () => { const b = best(); bestP.hidden = !b; if (b) bestP.textContent = `Your best: ${b.toFixed(1)} s`; };

  function el(cls, sel, html, data) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gm-el ' + cls;
    b.dataset.sel = sel;
    if (data) { b.dataset.k = data.k; b.dataset.v = data.v; b.textContent = data.label || data.v; }
    else b.innerHTML = html;
    return b;
  }
  function block(...kids) { const d = document.createElement('div'); d.className = 'gm-blk'; kids.forEach((k) => d.append(k)); return d; }

  function build(row) {
    const [title, company, salary, board] = row;
    const noise = shuffle(NOISE.slice()).slice(0, 5);
    const n = (i) => el(noise[i].cls, noise[i].sel, noise[i].html);
    noise.forEach((x, i) => { x.i = i; });
    const chips = [n(2)];
    if (!empty(salary)) chips.push(el('gm-chip', 'span.pay', '', { k: 'salary', v: salary }));
    chips.push(el('gm-chip gm-chip-n', 'span.type', 'Remote'));
    const titleB = block(el('gm-title', 'h1.job-title', '', { k: 'title', v: title }));
    const blocks = [
      block(el('gm-co', 'a.company', '', { k: 'company', v: company }), n(3)),
      block(...shuffle(chips)),
      block(n(1)),
      block(document.createTextNode('Listed via '), el('gm-src', 'meta[name=source]', '', { k: 'board', v: board })),
      block(n(4)),
    ];
    shuffle(blocks);
    blocks.splice(Math.floor(Math.random() * 2), 0, titleB);
    blocks.unshift(block(n(0)));
    body.replaceChildren(...blocks);
    // The "Remote" chip is noise too
    const rc = body.querySelector('.gm-chip-n');
    rc.dataset.tag = 'Tag';
    noise.forEach((x) => { const b = body.querySelector(`[data-sel="${x.sel}"]`); if (b) b.dataset.tag = x.tag; });
    need = empty(salary) ? 3 : 4;
    got = 0;
    cur.querySelectorAll('span').forEach((s) => { s.textContent = ''; s.classList.remove('in', 'none'); });
    if (empty(salary)) { const s = cur.querySelector('[data-k="salary"]'); s.textContent = 'not listed'; s.classList.add('none'); }
    w.querySelectorAll('.gm-find b').forEach((f) => { f.className = (f.dataset.k === 'salary' && empty(salary)) ? 'skip' : ''; });
    idEl.textContent = String(10000 + Math.floor(Math.random() * 89999));
    roundEl.textContent = `Posting ${round + 1} of ${ROUNDS}`;
  }

  function tick() {
    const s = (performance.now() - t0 + penalty) / 1000;
    tEl.textContent = s.toFixed(1);
    if (running) raf = requestAnimationFrame(tick);
  }

  function start() {
    picks = shuffle(ALL.slice());
    const withPay = picks.findIndex((r) => !empty(r[2]));
    if (withPay > 2) [picks[0], picks[withPay]] = [picks[withPay], picks[0]];
    picks = shuffle(picks.slice(0, ROUNDS));
    round = 0; misses = 0; penalty = 0;
    table.querySelectorAll('.gm-done').forEach((r) => r.remove());
    rowsEl.textContent = `0 / ${ROUNDS}`; missEl.textContent = '0';
    result.hidden = true; w.classList.remove('over'); w.classList.add('on');
    cover.hidden = true;
    build(picks[0]);
    t0 = performance.now(); running = true; cancelAnimationFrame(raf); tick();
    const first = body.querySelector('.gm-el'); if (first) first.focus({ preventScroll: true });
  }

  function float(target, text, bad) {
    const f = document.createElement('span');
    f.className = 'gm-float' + (bad ? ' bad' : '');
    f.textContent = text;
    const r = target.getBoundingClientRect(), p = body.getBoundingClientRect();
    f.style.left = `${r.left - p.left + r.width / 2}px`;
    f.style.top = `${Math.max(24, r.top - p.top)}px`;
    body.append(f);
    setTimeout(() => f.remove(), reduce ? 600 : 900);
  }

  function rowDone() {
    const done = cur.cloneNode(true);
    done.classList.remove('gm-cur'); done.classList.add('gm-done');
    table.insertBefore(done, cur);
    round++;
    rowsEl.textContent = `${round} / ${ROUNDS}`;
    if (round >= ROUNDS) return finish();
    body.classList.add('swap');
    setTimeout(() => { body.classList.remove('swap'); build(picks[round]); }, reduce ? 0 : 260);
  }

  function finish() {
    running = false; cancelAnimationFrame(raf);
    total = (performance.now() - t0 + penalty) / 1000;
    tEl.textContent = total.toFixed(1);
    const perRow = total / ROUNDS, hundred = perRow * BOT_ROWS, ratio = hundred / BOT_S;
    const yours = BOT_S / perRow;
    const prev = best();
    const isBest = !prev || total < prev;
    if (isBest) { try { localStorage.setItem('fs-game-best', total.toFixed(2)); } catch (e) {} }
    $('.gm-verdict').innerHTML = `<b>${ROUNDS} rows in ${total.toFixed(1)} s</b>${isBest && prev ? ' · new best' : ''}${misses ? ` · ${misses} noise ${misses === 1 ? 'click' : 'clicks'}` : ' · no noise clicked'}. At that pace 100 rows takes <b>${fmt(hundred)}</b>. The actor did 100 in 5.4 s, about <b>${Math.round(ratio)}x</b> faster.`;
    $('.gm-you-n').textContent = `${yours < 10 ? yours.toFixed(1) : Math.round(yours)} rows · 5.4 s`;
    $('.gm-you').style.setProperty('--w', Math.max(0.6, Math.min(100, yours)).toFixed(2) + '%');
    body.replaceChildren();
    roundEl.textContent = 'Done';
    w.classList.remove('on'); w.classList.add('over');
    result.hidden = false;
    cover.hidden = false; showBest();
    startB.textContent = 'Play again';
    $('.gm-copy').textContent = 'Copy my score';
  }

  body.addEventListener('click', (e) => {
    const b = e.target.closest('.gm-el');
    if (!b || !running || b.classList.contains('got')) return;
    if (b.dataset.k) {
      b.classList.add('got');
      b.disabled = true;
      const cell = cur.querySelector(`[data-k="${b.dataset.k}"]`);
      cell.textContent = b.dataset.v; cell.classList.add('in');
      const f = w.querySelector(`.gm-find b[data-k="${b.dataset.k}"]`); if (f) f.className = 'ok';
      float(b, b.dataset.sel, false);
      if (++got >= need) rowDone();
    } else {
      misses++; penalty += PENALTY;
      missEl.textContent = String(misses);
      b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad');
      clock.classList.remove('hit'); void clock.offsetWidth; clock.classList.add('hit');
      float(b, `+1 s · ${b.dataset.tag || 'Noise'}`, true);
    }
  });

  startB.addEventListener('click', start);
  $('.gm-copy').addEventListener('click', (e) => {
    const url = location.origin + location.pathname + '#play';
    const txt = `I scraped ${ROUNDS} job rows by hand in ${total.toFixed(1)} s. A Flash Scrape actor did 100 in 5.4 s. Try it: ${url}`;
    const done = () => { e.target.textContent = 'Copied'; };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => {});
  });
  showBest();
})();

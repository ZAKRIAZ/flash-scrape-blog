// Header: solid once the page scrolls (home starts transparent over the hero); phone menu.
(function () {
  var nav = document.querySelector('.nav'); if (!nav) return;
  var onScroll = function () { nav.classList.toggle('stuck', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var pills = nav.querySelectorAll('.nav-pill a');
  var secs = ['guides', 'comparisons'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (nav.classList.contains('nav-over') && secs.length && 'IntersectionObserver' in window) {
    var cur = function (id) { pills.forEach(function (a) { if (a.dataset.key === (id || 'home')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); };
    var vis = {};
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      cur(vis.comparisons ? 'comparisons' : vis.guides ? 'guides' : null);
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { so.observe(s); });
  }
  var btn = nav.querySelector('.nav-menu'), sheet = document.getElementById('nav-sheet');
  if (btn && sheet) {
    btn.addEventListener('click', function () { var open = btn.getAttribute('aria-expanded') !== 'true'; btn.setAttribute('aria-expanded', open); sheet.hidden = !open; nav.classList.toggle('stuck', open || window.scrollY > 8); });
    sheet.addEventListener('click', function (e) { if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); sheet.hidden = true; } });
  }
})();
// Flash Scrape Blog hero: three recorded runs in tabs. Opening a tab replays its rows
// landing once and counts its totals up. Nothing loops. Reduced motion shows the end state.
(function () {
  var vids = document.querySelectorAll('.demo video');
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; var p = e.target.play(); if (p) p.catch(function () {}); } else e.target.pause(); }); }, { threshold: .35 });
    vids.forEach(function (v) { vo.observe(v); });
  }
  var run = document.querySelector('.run');
  if (!run) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var status = run.querySelector('.run-status');
  var tabs = [].slice.call(run.querySelectorAll('[role="tab"]'));
  var raf;
  function fmt(v, dec, comma) { var s = v.toFixed(dec); return comma ? Number(s).toLocaleString('en-US', { minimumFractionDigits: dec }) : s; }
  function play(panel) {
    cancelAnimationFrame(raf);
    panel.classList.remove('play', 'done');
    var nums = [].slice.call(panel.querySelectorAll('[data-count]'));
    if (reduce) { panel.classList.add('done'); return; }
    void panel.offsetWidth;
    panel.classList.add('play'); run.classList.add('running'); status.textContent = 'Running';
    var rows = panel.querySelectorAll('.run-rows li').length, total = 260 + rows * 140, t0 = performance.now();
    var spec = nums.map(function (n) { var raw = n.dataset.count; return { n: n, v: parseFloat(raw.replace(/,/g, '')), dec: (raw.split('.')[1] || '').length, comma: raw.indexOf(',') > -1 }; });
    (function tick(now) {
      var p = Math.min(1, (now - t0) / total), e = 1 - Math.pow(1 - p, 3);
      spec.forEach(function (s) { s.n.textContent = fmt(s.v * e, s.dec, s.comma); });
      if (p < 1) raf = requestAnimationFrame(tick);
      else { panel.classList.add('done'); run.classList.remove('running'); status.textContent = 'Run succeeded'; }
    })(t0);
  }
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    play(document.getElementById(tab.getAttribute('aria-controls')));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (t.getAttribute('aria-selected') !== 'true') select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  play(run.querySelector('.run-panel:not([hidden])'));
})();

// Copy buttons on code blocks
(function () {
  document.querySelectorAll('div.highlighter-rouge, pre.highlight').forEach(function (box) {
    if (box.closest('.highlighter-rouge') && box.tagName === 'PRE') return;
    var code = box.querySelector('code'); if (!code) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () { b.textContent = 'Copied'; b.classList.add('ok'); setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1400); });
    });
    box.style.position = 'relative'; box.appendChild(b);
  });
})();

// Sound toggles on demo videos (autoplay stays muted until asked)
(function () {
  document.querySelectorAll('.demo-sound').forEach(function (b) {
    var v = b.parentElement.querySelector('video'); if (!v) return;
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var on = v.muted;
      document.querySelectorAll('.demo video').forEach(function (o) { if (o !== v) o.muted = true; });
      document.querySelectorAll('.demo-sound').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); o.setAttribute('aria-label', 'Turn sound on'); });
      v.muted = !on;
      if (on) { v.currentTime = 0; var p = v.play(); if (p) p.catch(function () {}); }
      b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    });
  });
})();

// Topic filter for guides and comparisons
(function () {
  var bar = document.querySelector('.topics'); if (!bar) return;
  var items = document.querySelectorAll('[data-topic]'), btns = bar.querySelectorAll('button');
  btns.forEach(function (b) {
    var t = b.dataset.t, n = t === 'all' ? items.length : document.querySelectorAll('[data-topic="' + t + '"]').length;
    var c = document.createElement('span'); c.className = 'c'; c.textContent = n; b.appendChild(c);
    if (!n) b.hidden = true;
    b.addEventListener('click', function () {
      if (bar.getBoundingClientRect().top <= 66) {
        var sn = bar.previousElementSibling, y = (sn ? sn.getBoundingClientRect().top : bar.getBoundingClientRect().top) + scrollY - 64;
        setTimeout(function () { scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, 0);
      }
      btns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      items.forEach(function (li) { li.hidden = !(t === 'all' || li.dataset.topic === t); });
      document.querySelectorAll('#guides, #comparisons').forEach(function (sec) {
        var vis = sec.querySelectorAll('[data-topic]:not([hidden])').length, num = sec.querySelector('.section-head .num');
        sec.hidden = !vis; if (num) { num.textContent = vis; var tn = num.nextSibling; if (tn && tn.nodeType === 3) tn.textContent = tn.textContent.replace(/^(\s+(?:dated\s+)?)(guide|comparison)s?/, function (m0, pre, w) { return pre + w + (vis === 1 ? '' : 's'); }); }
      });
    });
  });
})();

// MCP config builder and API request builder
(function () {
  function seg(root, attr, cb) {
    var bs = root.querySelectorAll('[role=tab]');
    bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (o) { o.setAttribute('aria-selected', o === b ? 'true' : 'false'); }); cb(b.dataset[attr]); }); });
  }
  var mb = document.querySelector('.mcp-builder');
  if (mb) {
    var client = 'claude', out = document.getElementById('mcp-out'), where = document.getElementById('mcp-where'), names = document.getElementById('mcp-names');
    var render = function () {
      var ids = [].map.call(mb.querySelectorAll('.mcp-pick input:checked'), function (i) { return i.value; });
      var url = 'https://mcp.apify.com' + (ids.length ? '?tools=' + ids.join(',') : '');
      var tok = mb.querySelector('input[name=auth]:checked').value === 'token';
      var cfg = { mcpServers: { 'flash-scrape': { type: 'http', url: url } } };
      if (tok) cfg.mcpServers['flash-scrape'].headers = { Authorization: 'Bearer <APIFY_TOKEN>' };
      var txt, w;
      if (client === 'claude') { txt = 'claude mcp add --transport http flash-scrape "' + url + '"' + (tok ? ' \\\n  --header "Authorization: Bearer $APIFY_TOKEN"' : ''); w = tok ? 'Run this in your terminal with APIFY_TOKEN set.' : 'Run this in your terminal. Claude Code asks you to sign in to Apify on first use.'; }
      else if (client === 'cursor') { txt = JSON.stringify(cfg, null, 2); w = 'Paste into .cursor/mcp.json in your project, or ~/.cursor/mcp.json for every project.'; }
      else if (client === 'json') { txt = JSON.stringify(cfg, null, 2); w = 'Paste into your client\'s MCP config file, under mcpServers.'; }
      else { txt = url; w = 'Paste this URL into any client that adds a remote MCP server by URL.'; }
      out.textContent = txt; where.textContent = w;
      names.textContent = ids.filter(function (i) { return i.indexOf('/') > 0; }).map(function (i) { return i.replace('/', '--'); }).join(', ') + (ids.indexOf('actors,docs') >= 0 ? ', plus Apify search and docs tools' : '') || 'none yet. Pick at least one actor';
    };
    mb.addEventListener('change', render); seg(mb, 'c', function (c) { client = c; render(); }); render();
  }
  var ab = document.querySelector('.api-builder');
  if (ab) {
    var lang = 'curl', sel = document.getElementById('api-actor'), ao = document.getElementById('api-out'), aw = document.getElementById('api-where'), an = document.getElementById('api-note');
    var rend = function () {
      var o = sel.options[sel.selectedIndex], id = o.value, inp = JSON.parse(o.dataset.input), t, w;
      var pretty = JSON.stringify(inp, null, 2);
      if (lang === 'curl') { t = 'curl -X POST \\\n  "https://api.apify.com/v2/acts/flash_scraper~' + id + '/run-sync-get-dataset-items" \\\n  -H "Authorization: Bearer $APIFY_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'' + JSON.stringify(inp) + '\''; w = 'Set APIFY_TOKEN in your shell first. Add ?format=csv to the URL for a CSV.'; }
      else if (lang === 'py') { t = 'import os\nfrom apify_client import ApifyClient\n\nclient = ApifyClient(os.environ["APIFY_TOKEN"])\nrun = client.actor("flash_scraper/' + id + '").call(run_input=' + JSON.stringify(inp, null, 4).replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False') + ')\nfor row in client.dataset(run["defaultDatasetId"]).iterate_items():\n    print(row)'; w = 'pip install apify-client, then run with APIFY_TOKEN set.'; }
      else { t = 'import { ApifyClient } from "apify-client";\n\nconst client = new ApifyClient({ token: process.env.APIFY_TOKEN });\nconst run = await client.actor("flash_scraper/' + id + '").call(' + pretty + ');\nconst { items } = await client.dataset(run.defaultDatasetId).listItems();\nconsole.log(items);'; w = 'npm install apify-client, then run as an ES module with APIFY_TOKEN set.'; }
      ao.textContent = t; aw.textContent = w;
      an.innerHTML = 'Every field and its default is on the <a href="https://apify.com/flash_scraper/' + id + '/input-schema" rel="noopener">actor\'s input page</a>.';
    };
    sel.addEventListener('change', rend); seg(ab, 'l', function (l) { lang = l; rend(); }); rend();
  }
})();

// Motion: scroll reveal, stat count-up, filter fade, code swap
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-motion');
  var groups = ['.section-head', '.demo', '.guide-grid > li', '.ledger > li', '.cmp-grid > li', '.dev-card', '.mcp-builder', '.api-builder', '.api-calls > div', '.closing', '.post-cta'];
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px 10% 0px', threshold: .08 });
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      var r = el.getBoundingClientRect(); if (r.top < innerHeight * .9) return;   // already on screen: no flash
      el.classList.add('rv'); el.style.setProperty('--d', (Math.min(i % 3, 2) * 0.07) + 's'); io.observe(el);
    });
  });
  // Count the hero stats up once
  document.querySelectorAll('.hero-stats dt').forEach(function (dt) {
    var m = dt.textContent.match(/^([\d,.]+)(.*)$/); if (!m) return;
    var raw = m[1], end = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length, comma = raw.indexOf(',') >= 0, t0 = null;
    var fmt = function (v) { var s = v.toFixed(dec); return comma ? Number(s).toLocaleString('en-US') : s; };
    dt.setAttribute('aria-label', dt.textContent);
    var step = function (t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3); dt.textContent = fmt(end * e) + m[2]; if (k < 1) requestAnimationFrame(step); };
    setTimeout(function () { requestAnimationFrame(step); }, 350);
  });
  // Re-run the fade when the topic filter changes
  var bar = document.querySelector('.topics');
  if (bar) bar.addEventListener('click', function (ev) { if (!ev.target.closest('button')) return; var m = document.querySelector('main') || document.body; m.classList.remove('topics-in'); void m.offsetWidth; m.classList.add('topics-in'); });
  // Soft swap when a builder's code changes
  ['mcp-out', 'api-out'].forEach(function (id) {
    var el = document.getElementById(id); if (!el) return;
    new MutationObserver(function () { el.classList.add('swap'); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('swap'); }); }); }).observe(el, { childList: true, characterData: true, subtree: true });
  });
})();

// Data bars in comparison tables: Users and Runs cells get a bar scaled to the column's largest value
(function () {
  document.querySelectorAll('.post-content table').forEach(function (tb) {
    var ths = [].slice.call(tb.querySelectorAll('thead th')); if (!ths.length) return;
    ths.forEach(function (th, ci) {
      if (!/users|^\s*runs/i.test(th.textContent)) return;
      var cells = [].map.call(tb.querySelectorAll('tbody tr'), function (tr) { return tr.children[ci]; }).filter(Boolean);
      var vals = cells.map(function (td) { var m = td.textContent.replace(/,/g, '').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; });
      var max = Math.max.apply(null, vals.filter(function (v) { return v != null; })); if (!(max > 0)) return;
      cells.forEach(function (td, i) {
        if (vals[i] == null) return;
        var pct = Math.max(2, Math.round(vals[i] / max * 100));
        td.classList.add('bar-cell'); td.style.setProperty('--p', pct + '%');
        if (vals[i] === max) td.classList.add('bar-top');
      });
      th.classList.add('bar-th');
    });
  });
})();

// Quick search palette: Cmd/Ctrl+K or "/"
(function () {
  var src = document.getElementById('search-index'); if (!src) return;
  var data; try { data = JSON.parse(src.textContent); } catch (e) { return; }
  var dlg = document.createElement('dialog'); dlg.className = 'pal'; dlg.setAttribute('aria-label', 'Search');
  dlg.innerHTML = '<div class="pal-box"><div class="pal-in"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><input type="text" placeholder="Search guides, comparisons, MCP, API" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="pal-list" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div><ul class="pal-list" id="pal-list" role="listbox"></ul><p class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span></p></div>';
  document.body.appendChild(dlg);
  var inp = dlg.querySelector('input'), list = dlg.querySelector('.pal-list'), sel = 0, shown = [];
  var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
  var mark = function (t, q) { var h = esc(t); if (!q) return h; q.split(/\s+/).filter(Boolean).forEach(function (w) { h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return h; };
  var render = function () {
    var q = inp.value.trim().toLowerCase(), ws = q.split(/\s+/).filter(Boolean);
    shown = data.map(function (x) { var t = x.t.toLowerCase(), d = (x.d || '').toLowerCase(), s = 0, ok = ws.every(function (w) { var a = t.indexOf(w), b = d.indexOf(w); if (a < 0 && b < 0) return false; s += a >= 0 ? (a === 0 ? 6 : 4) : 1; return true; }); return ok ? { x: x, s: s } : null; })
      .filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (r) { return r.x; });
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length ? shown.map(function (x, i) { return '<li role="option" id="pal-' + i + '" aria-selected="' + (i === sel) + '"><a href="' + x.u + '"><span class="pal-k">' + x.k + '</span><span class="pal-t">' + mark(x.t, q) + '</span><span class="pal-d">' + mark(x.d || '', q) + '</span></a></li>'; }).join('') : '<li class="pal-none">Nothing matches. Try “jobs”, “email” or “mcp”.</li>';
    inp.setAttribute('aria-activedescendant', shown.length ? 'pal-' + sel : '');
  };
  var open = function () { if (dlg.open) return; inp.value = ''; sel = 0; render(); dlg.showModal(); inp.focus(); };
  var move = function (d) { if (!shown.length) return; sel = (sel + d + shown.length) % shown.length; render(); var el = document.getElementById('pal-' + sel); if (el) el.scrollIntoView({ block: 'nearest' }); };
  inp.addEventListener('input', function () { sel = 0; render(); });
  inp.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); location.href = shown[sel].u; }
    else if (e.key === 'Escape') { e.preventDefault(); dlg.close(); }
  });
  list.addEventListener('mousemove', function (e) { var li = e.target.closest('li[role=option]'); if (!li) return; var i = +li.id.slice(4); if (i !== sel) { sel = i; [].forEach.call(list.children, function (c, j) { c.setAttribute('aria-selected', j === sel); }); } });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || (document.activeElement || {}).isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    else if (e.key === '/' && !typing && !dlg.open) { e.preventDefault(); open(); }
  });
  document.querySelectorAll('.nav-search, .sheet-search').forEach(function (b) { b.addEventListener('click', open); });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelectorAll('.nav-search kbd').forEach(function (k) { k.textContent = 'Ctrl K'; });
})();

// Cursor-follow glow on comparison cards
(function () {
  if (matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.cmp').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
})();

// Scroll story: progress through the section drives each step; on small screens it plays when seen
(function () {
  var st = document.querySelector('.story'); if (!st) return;
  var steps = [].slice.call(st.querySelectorAll('.story-steps span')), html = st.querySelector('.sp-html'), beam = st.querySelector('.sp-beam');
  var keys = ['f1', 'f2', 'f3', 'f4', 'noise', 'j1', 'j2', 'j3', 'j4', 'r1', 'r2', 'r3', 'r4', 'done'];
  var lastN = -1, apply = function (p) {
    var n = Math.floor(p * (keys.length + 1));
    if (beam && html) beam.style.transform = 'translateY(' + (Math.min(1, p / .32) * (html.clientHeight - 46)).toFixed(0) + 'px)';
    if (n === lastN) return; lastN = n;
    keys.forEach(function (k, i) { if (i < n) st.setAttribute('data-' + k, ''); else st.removeAttribute('data-' + k); });
    if (n > 0) st.setAttribute('data-step', n); else st.removeAttribute('data-step');
    var b = [0, 4, 5, 9, 14];
    steps.forEach(function (sp, i) { var f = Math.max(0, Math.min(1, (n - b[i]) / (b[i + 1] - b[i]))); sp.style.setProperty('--f', f); sp.classList.toggle('on', f > 0); });
  };
  var stk = null, sticky = function () { if (stk === null) stk = getComputedStyle(st.querySelector('.story-stage')).position === 'sticky'; return stk; };
  addEventListener('resize', function () { stk = null; });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(1); return; }
  var ticking = false;
  var onScroll = function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; if (!sticky()) return;
      var r = st.getBoundingClientRect(), total = r.height - innerHeight + 64;
      apply(Math.max(0, Math.min(1, -r.top / total)) * .98 + (r.top < -total ? .02 : 0));
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting || sticky()) return;
    var t0 = performance.now(); (function tick(t) { var p = Math.min(1, (t - t0) / 3200); apply(p); if (p < 1) requestAnimationFrame(tick); })(t0);
  }, { threshold: .35 }).observe(st);
})();

// Motion 2
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Sliding indicator under the active option of a control group
  function slider(box, sel) {
    if (!box) return;
    box.classList.add('has-ind');
    var ind = document.createElement('span'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true'); box.insertBefore(ind, box.firstChild);
    var place = function () {
      var a = box.querySelector(sel);
      if (!a || !a.offsetWidth) { ind.classList.remove('ready'); return; }
      ind.style.width = a.offsetWidth + 'px'; ind.style.height = a.offsetHeight + 'px';
      ind.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
      if (!ind.classList.contains('ready')) { ind.style.transition = 'none'; requestAnimationFrame(function () { ind.style.transition = ''; ind.classList.add('ready'); }); }
    };
    new MutationObserver(place).observe(box, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed', 'aria-selected', 'hidden'] });
    addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place); place();
  }
  slider(document.querySelector('.nav-pill'), '[aria-current="page"]');
  slider(document.querySelector('.dev-tabs'), '[aria-current="page"]');
  slider(document.querySelector('.topics'), '[aria-pressed="true"]');
  document.querySelectorAll('.seg').forEach(function (s) { slider(s, '[aria-selected="true"]'); });
  if (reduce) return;
  // Section titles rise in word by word
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('words-in'); io.unobserve(e.target); } else if (e.boundingClientRect.top < 0) { e.target.classList.add('words-in'); io.unobserve(e.target); } }); }, { threshold: .15 });
    document.querySelectorAll('.section-head h2, .story-head h2, .closing h2, .dev h2, .page-content .wrapper > h1').forEach(function (h) {
      if (h.querySelector('*:not(em.grad)') || h.getBoundingClientRect().top < innerHeight * .85) return;
      var esc = function (w) { return w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
      var parts = [], i = 0;
      h.childNodes.forEach(function (n) {
        if (n.nodeType === 3) n.textContent.trim().split(/\s+/).filter(Boolean).forEach(function (w) { parts.push('<span class="wr" aria-hidden="true"><span style="--i:' + (i++) + '">' + esc(w) + '</span></span>'); });
        else parts.push('<span class="wr" aria-hidden="true"><span style="--i:' + (i++) + '"><em class="grad">' + esc(n.textContent.trim()) + '</em></span></span>');
      });
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = parts.join(' ');
      io.observe(h);
    });
  }
  // Magnetic pull on the main buttons
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.hero-cta .btn, .closing .btn, .post-cta .btn').forEach(function (b) {
    b.classList.add('mag');
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28) + 'px)'; });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });
})();

// Ambient background drift + footer wordmark spotlight
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mk = document.querySelector('.ft-mark span');
  if (mk && matchMedia('(hover: hover)').matches) {
    var ft = document.querySelector('.site-footer');
    ft.addEventListener('pointermove', function (e) { var r = mk.getBoundingClientRect(); mk.style.setProperty('--fx', (e.clientX - r.left) + 'px'); mk.style.setProperty('--fy', (e.clientY - r.top) + 'px'); });
  }
})();

// Fit the footer wordmark exactly to the column width
(function () {
  var m = document.querySelector('.ft-mark'), sp = m && m.querySelector('span'); if (!sp) return;
  var fit = function () { sp.style.setProperty('--fs', '100px'); var w = sp.scrollWidth; if (w) sp.style.setProperty('--fs', Math.floor(100 * m.clientWidth / w * .995) + 'px'); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit); addEventListener('resize', fit);
})();

// Mark the topic bar when it is stuck under the header
(function () {
  var bar = document.querySelector('.topics'); if (!bar) return;
  var tick = false, check = function () { tick = false; var top = parseFloat(getComputedStyle(bar).top) || 64, r = bar.getBoundingClientRect().top; bar.classList.toggle('stuck', Math.abs(r - top) < 1 && scrollY > 0); };
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(check); } }, { passive: true }); addEventListener('resize', check); check();
})();

// "On this page" fades out before it can overlap the footer
(function () {
  var toc = document.querySelector('.toc'), ft = document.querySelector('.site-footer');
  if (!toc || !ft || !('IntersectionObserver' in window)) return;
  toc.style.transition = 'opacity .25s ease';
  new IntersectionObserver(function (es) { toc.classList.toggle('ft-near', es[0].isIntersecting); }, { rootMargin: '0px 0px -' + 0 + 'px 0px', threshold: 0 }).observe(ft);
})();

// Comparisons on phones: first 4 cards, then "Show all"; any topic filter shows everything
(function () {
  var g = document.querySelector('.cmp-grid'); if (!g || !window.matchMedia('(max-width: 720px)').matches) return;
  var n = g.children.length; if (n <= 5) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'cmp-all';
  b.textContent = 'Show all ' + n + ' comparisons';
  var open = function () { g.classList.remove('clip'); b.remove(); };
  g.classList.add('clip'); g.parentNode.insertBefore(b, g.nextSibling);
  b.addEventListener('click', open);
  var bar = document.querySelector('.topics');
  if (bar) bar.addEventListener('click', function (e) { if (e.target.closest('button')) open(); });
})();

// Copy actor IDs on the developer pages
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-copy]'); if (!b || !navigator.clipboard) return;
  navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { b.classList.add('ok'); setTimeout(function () { b.classList.remove('ok'); }, 1400); });
});

// Scrape this page: the blog runs its own scraper on whatever page you are reading
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sx-btn';
  btn.innerHTML = '<span class="sx-dot" aria-hidden="true"></span>Scrape this page<kbd>S</kbd>';
  document.body.appendChild(btn);
  var drawer, marked = [];
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function tables() {
    var tb = [].slice.call(document.querySelectorAll('main .post-content table')), rows = [];
    tb.forEach(function (tab, ti) {
      var hs = [].map.call(tab.querySelectorAll('thead th'), function (h) { var k = txt(h).toLowerCase(); return k === '#' ? 'rank' : k.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'col'; });
      if (!hs.length) return;
      tab.querySelectorAll('tbody tr').forEach(function (tr) {
        var o = { table: ti + 1 }, cells = tr.querySelectorAll('td, th'), f = [];
        cells.forEach(function (c, i) { o[hs[i] || 'col_' + i] = txt(c); if (i < 3 && hs[i] !== 'rank') f.push([c, hs[i]]); });
        rows.push({ o: o, el: tr, f: f });
      });
    });
    return rows;
  }
  function collect() {
    var rows = [], main = document.querySelector('main');
    main.querySelectorAll('a.guide, a.cmp, a.lu, article.ag').forEach(function (c) {
      var link = c.tagName === 'A' ? c : c.querySelector('h3 a');
      var title = c.querySelector('h3, .lu-name'), date = c.querySelector('time');
      var kind = c.classList.contains('guide') ? 'guide' : c.classList.contains('cmp') ? 'comparison' : 'actor';
      if (c.closest('[hidden]') || !link) return;
      rows.push({ type: kind, title: txt(title), date: date ? date.getAttribute('datetime').slice(0, 10) : '', url: link.href, el: c, f: [[title, 'title'], [date, 'date']] });
    });
    if (!rows.length) main.querySelectorAll('h2[id], h3[id]').forEach(function (h) {
      rows.push({ type: h.tagName === 'H2' ? 'section' : 'subsection', title: txt(h), date: '', url: location.href.split('#')[0] + '#' + h.id, el: h, f: [[h, 'title']] });
    });
    return rows;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clear() { marked.forEach(function (m) { m.removeAttribute('data-sx'); m.classList.remove('sx-hit'); }); marked = []; document.documentElement.classList.remove('sx-on'); }
  function close() { clear(); if (drawer) { drawer.classList.remove('open'); var d = drawer; setTimeout(function () { d.remove(); }, 300); drawer = null; } btn.focus({ preventScroll: true }); }
  function run() {
    if (drawer) return close();
    var t0 = performance.now(), tr = tables(), rows = tr.length ? tr : collect();
    document.documentElement.classList.add('sx-on');
    var beam = document.createElement('div'); beam.className = 'sx-beam'; document.body.appendChild(beam);
    setTimeout(function () { beam.remove(); }, reduce ? 0 : 1300);
    rows.forEach(function (r, i) {
      setTimeout(function () {
        r.el.classList.add('sx-hit'); marked.push(r.el);
        r.f.forEach(function (p) { if (p[0]) { p[0].setAttribute('data-sx', p[1]); marked.push(p[0]); } });
      }, reduce ? 0 : 120 + i * 40);
    });
    var ms = (performance.now() - t0).toFixed(1);
    var data = rows.map(function (r) { return r.o || { type: r.type, title: r.title, date: r.date, url: r.url }; });
    var cols = data.length ? Object.keys(data.reduce(function (a, r) { Object.keys(r).forEach(function (k) { a[k] = 1; }); return a; }, {})).filter(function (k) { return k !== 'table' || tr.length && document.querySelectorAll('main .post-content table').length > 1; }) : ['title'];
    drawer = document.createElement('section'); drawer.className = 'sx-drawer'; drawer.setAttribute('aria-label', 'Rows scraped from this page');
    drawer.style.setProperty('--cols', cols.length);
    drawer.innerHTML = '<div class="sx-bar"><span>flash_scraper / <b>this-page</b></span><span class="sx-ok"><i></i>Run succeeded · <b>' + rows.length + '</b> rows · ' + ms + ' ms</span>' +
      '<span class="sx-act"><button type="button" data-a="json">Copy JSON</button><button type="button" data-a="csv">Download CSV</button><button type="button" data-a="x" aria-label="Close">Esc</button></span></div>' +
      '<div class="sx-tbl"><div class="sx-tr sx-th">' + cols.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
      data.map(function (r, i) { return '<div class="sx-tr" style="--i:' + i + '">' + cols.map(function (c) { var v = r[c] == null || r[c] === '' ? '–' : String(r[c]); return '<span>' + esc(c === 'url' ? v.replace(location.origin, '') : v) + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
    document.body.appendChild(drawer);
    requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add('open'); }); });
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest('button'); if (!a) return;
      if (a.dataset.a === 'x') return close();
      if (a.dataset.a === 'json') navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(data, null, 2)).then(function () { a.textContent = 'Copied'; setTimeout(function () { a.textContent = 'Copy JSON'; }, 1400); });
      if (a.dataset.a === 'csv') {
        var csv = cols.join(',') + '\n' + data.map(function (r) { return cols.map(function (c) { return '"' + String(r[c] == null ? '' : r[c]).replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
        var u = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), l = document.createElement('a');
        l.href = u; l.download = (location.pathname.split('/').filter(Boolean).pop() || 'flash-scrape') + '.csv'; l.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 500);
      }
    });
  }
  btn.addEventListener('click', run);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer) return close();
    if ((e.key === 's' || e.key === 'S') && !e.metaKey && !e.ctrlKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) run();
  });
})();

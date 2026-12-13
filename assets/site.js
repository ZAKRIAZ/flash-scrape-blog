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
      btns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      items.forEach(function (li) { li.hidden = !(t === 'all' || li.dataset.topic === t); });
      document.querySelectorAll('#guides, #comparisons').forEach(function (sec) {
        var vis = sec.querySelectorAll('[data-topic]:not([hidden])').length, num = sec.querySelector('.section-head .num');
        sec.hidden = !vis; if (num) num.textContent = vis;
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
  var groups = ['.section-head', '.demo', '.guide-grid > li', '.ledger > li', '.dev-card', '.mcp-builder', '.api-builder', '.api-calls > div', '.closing', '.post-cta'];
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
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

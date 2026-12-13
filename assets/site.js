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
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1400); });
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

// Post pages: "On this page" menu from the h2 headings (highlights the section in view),
// a reading progress line, the row of our own actor marked in comparison tables,
// and a link on each section heading that copies its URL.
(function () {
  var content = document.querySelector('.post-content');
  if (!content) return;
  var hs = [].slice.call(content.querySelectorAll('h2[id]'));
  var toc = document.querySelector('.toc');
  if (toc && hs.length > 2) {
    var ol = toc.querySelector('ol');
    hs.forEach(function (h) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a); ol.appendChild(li);
    });
    toc.hidden = false;
    var links = [].slice.call(ol.querySelectorAll('a'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      hs.forEach(function (h) { io.observe(h); });
    }
  }
  if (toc && 'IntersectionObserver' in window) {
    var seen = new Set();
    var to = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      toc.classList.toggle('away', seen.size > 0);
    }, { rootMargin: '-64px 0px 0px 0px' });
    content.querySelectorAll('table').forEach(function (t) { if (t.offsetWidth > content.offsetWidth + 20) to.observe(t); });
  }
  content.querySelectorAll('td').forEach(function (td) {
    if (/\(ours\)/.test(td.textContent)) td.parentNode.classList.add('ours');
  });


  // phones and tablets: a collapsible "On this page" above the article
  if (hs.length > 2) {
    var d = document.createElement('details'), sm = document.createElement('summary'), ml = document.createElement('ol');
    d.className = 'toc-m'; sm.innerHTML = 'On this page <span>' + hs.length + ' sections</span>';
    hs.forEach(function (h) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent.trim(); li.appendChild(a); ml.appendChild(li);
    });
    ml.addEventListener('click', function (e) { if (e.target.closest('a')) d.open = false; });
    d.appendChild(sm); d.appendChild(ml); content.parentNode.insertBefore(d, content);
  }
  content.querySelectorAll('h2[id], h3[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.className = 'h-link'; a.href = '#' + h.id; a.setAttribute('aria-label', 'Copy link to this section');
    a.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.1-2.1a3 3 0 0 0-4.2-4.2l-.7.7M9.5 6.5a3 3 0 0 0-4.2 0L3.2 8.6a3 3 0 0 0 4.2 4.2l.7-.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span>Copied</span>';
    a.addEventListener('click', function (e) {
      var url = location.href.split('#')[0] + '#' + h.id;
      if (!navigator.clipboard) return;
      e.preventDefault(); history.replaceState(null, '', '#' + h.id);
      navigator.clipboard.writeText(url).then(function () {
        a.classList.add('done'); setTimeout(function () { a.classList.remove('done'); }, 1400);
      });
    });
    h.appendChild(a);
  });
  var bar = document.querySelector('.progress i');
  if (bar) {
    var tick = function () {
      var r = content.getBoundingClientRect(), total = r.height - window.innerHeight * .6;
      bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, -r.top / Math.max(1, total))) + ')';
    };
    window.addEventListener('scroll', tick, { passive: true }); tick();
  }
})();

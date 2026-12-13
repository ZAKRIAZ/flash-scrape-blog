// Post pages: "On this page" menu from the h2 headings (highlights the section in view),
// a reading progress line, and the row of our own actor marked in comparison tables.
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
  var bar = document.querySelector('.progress i');
  if (bar) {
    var tick = function () {
      var r = content.getBoundingClientRect(), total = r.height - window.innerHeight * .6;
      bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, -r.top / Math.max(1, total))) + ')';
    };
    window.addEventListener('scroll', tick, { passive: true }); tick();
  }
})();

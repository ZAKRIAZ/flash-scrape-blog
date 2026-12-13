// Flash Scrape Blog: the hero run window replays its rows landing once, and the
// run totals count up. Nothing loops. Skipped for reduced motion.
(function () {
  var run = document.querySelector('.run');
  if (!run) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { run.classList.add('done'); return; }
  var status = run.querySelector('.run-status');
  var label = status ? status.textContent : '';
  if (status) status.textContent = 'Running';
  run.classList.add('play');
  var nums = run.querySelectorAll('[data-count]');
  var rows = run.querySelectorAll('.run-rows li').length;
  var total = 260 + rows * 140;
  var t0 = performance.now();
  function tick(now) {
    var p = Math.min(1, (now - t0) / total);
    var e = 1 - Math.pow(1 - p, 3);
    nums.forEach(function (n) { n.textContent = Math.round(+n.dataset.count * e); });
    if (p < 1) requestAnimationFrame(tick);
    else { run.classList.add('done'); if (status) status.textContent = label; }
  }
  requestAnimationFrame(tick);
})();

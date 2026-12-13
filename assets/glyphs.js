// Hero scene: raw HTML drifts into the Flash Scrape mark, the mark is drawn in data
// glyphs with a scan beam passing through it, and clean values from real runs stream out.
// Canvas only, no dependencies. Static frame for reduced motion; pauses off screen.
(function () {
  var cv = document.querySelector('.glyphs');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var scene = cv.parentNode;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RAW = ['<div class="job">', '</a>', 'href="/jobs/', '<span>', 'data-id=', '<li>', '</td>', '<script>', '&nbsp;', 'class="price"', '<h2>', '</div>', '?page=2', '<meta', 'srcset='];
  var CLEAN = ['"title": "Senior Brand Manager"', '"board": "RemoteOK"', '"salary": "$14–$20/hour"', '"email_status": "deliverable"', '"followers": 13000000', '"price": "$130"', '"variants": 13', '"product_type": "Shoes"', '100 jobs', '9 boards', '5.4 s', '2,312 products', '"source": "Remotive"', '"handle": "WIRED"'];
  var SET = ' .·:-=+<>/"{}$@#';
  var COLORS = ['#2f5fc4', '#4f86e6', '#7fb0ff', '#9fe0c8', '#d9ef9e', '#f3e7b0'];
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var rawSlot = 0, cleanSlot = 0, textR = 0, statsL = 0, W, H, cell, cols, rows, mask, chars, logo, box, glow, grain, streams = [], t0 = performance.now(), running = true, last = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function layout() {
    W = scene.clientWidth; H = scene.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var mobile = W < 1000;
    cell = mobile ? 8 : 10;
    cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
    var sr = scene.getBoundingClientRect(), tr = scene.querySelector('.hero-text').getBoundingClientRect(), st = scene.querySelector('.hero-stats').getBoundingClientRect();
    textR = tr.right - sr.left; statsL = st.left - sr.left;
    var bw, bh;
    if (mobile) { bw = W * .9; bh = bw * logo.height / logo.width; box = { x: (W - bw) / 2, y: H * .05, w: bw, h: bh }; }
    else {
      bw = Math.max(420, statsL - textR + 250); bh = bw * logo.height / logo.width;
      if (bh > H * .8) { bh = H * .8; bw = bh * logo.width / logo.height; }
      box = { x: statsL - 56 - bw, y: (H - bh) / 2 - H * .02, w: bw, h: bh };
    }
    // sample the mark into the grid
    var s = document.createElement('canvas'); s.width = cols; s.height = rows;
    var sx = s.getContext('2d', { willReadFrequently: true });
    sx.drawImage(logo, box.x / cell, box.y / cell, box.w / cell, box.h / cell);
    var px = sx.getImageData(0, 0, cols, rows).data;
    mask = new Float32Array(cols * rows); chars = new Uint8Array(cols * rows);
    for (var i = 0; i < cols * rows; i++) {
      var a = px[i * 4 + 3] / 255, l = (px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2]) / 765;
      mask[i] = a * (.45 + .55 * l);
      if (mask[i] < .05 && Math.random() < .012) mask[i] = rnd(.04, .14); // dust
      chars[i] = 1 + Math.floor(Math.random() * (SET.length - 1));
    }
    // soft glow behind the mark, like out-of-focus light
    glow = document.createElement('canvas'); glow.width = W; glow.height = H;
    var g = glow.getContext('2d');
    g.filter = 'blur(' + Math.round(bh * .12) + 'px)';
    g.drawImage(logo, box.x - bw * .05, box.y - bh * .05, bw * 1.1, bh * 1.1);
    g.globalCompositeOperation = 'source-in';
    var grd = g.createLinearGradient(box.x, box.y, box.x + bw, box.y + bh);
    grd.addColorStop(0, 'rgba(60,110,220,.9)'); grd.addColorStop(.55, 'rgba(150,215,190,.75)'); grd.addColorStop(1, 'rgba(240,225,160,.6)');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // film grain, made once
    grain = document.createElement('canvas'); grain.width = 160; grain.height = 160;
    var gr = grain.getContext('2d'), id = gr.createImageData(160, 160);
    for (var k = 0; k < id.data.length; k += 4) { var v = Math.random() * 255; id.data[k] = id.data[k + 1] = id.data[k + 2] = v; id.data[k + 3] = 14; }
    gr.putImageData(id, 0, 0);
    streams = [];
    var n = mobile ? 4 : 7;
    for (var j = 0; j < n; j++) streams.push(stream(true, Math.random()), stream(false, Math.random()));
  }

  function stream(raw, phase) {
    var mobile = W < 1000;
    var slot = (raw ? rawSlot++ : cleanSlot++) % 9;
    var y = box.y + (.1 + slot * .1 + rnd(-.02, .02)) * box.h;
    var x0 = raw ? (mobile ? -40 : Math.max(0, textR - 160)) : box.x + box.w * .62, x1 = raw ? box.x + box.w * .3 : (mobile ? W + 40 : statsL - 24);
    return { raw: raw, text: (raw ? RAW : CLEAN)[Math.floor(Math.random() * (raw ? RAW : CLEAN).length)], y: Math.round(y / cell) * cell, x0: x0, x1: x1, p: phase, v: rnd(.05, .1) };
  }

  function frame(now) {
    var t = (now - t0) / 1000;
    ctx.globalAlpha = 1; ctx.fillStyle = '#060a18'; ctx.fillRect(0, 0, W, H);
    var bg = ctx.createRadialGradient(box.x + box.w * .5, box.y + box.h * .5, 0, box.x + box.w * .5, box.y + box.h * .5, Math.max(W, H) * .7);
    bg.addColorStop(0, '#13285a'); bg.addColorStop(.5, '#0a1636'); bg.addColorStop(1, '#060a18');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = .55 + .08 * Math.sin(t * .6); ctx.drawImage(glow, 0, 0, W, H); ctx.globalAlpha = 1;

    // glyph mark with scan beam
    var period = 5.5, beam = box.x - box.w * .2 + ((t % period) / period) * box.w * 1.4, bw = box.w * .12;
    ctx.font = '500 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (!reduce) for (var r = 0; r < 18; r++) chars[(Math.random() * chars.length) | 0] = 1 + ((Math.random() * (SET.length - 1)) | 0);
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var i = y * cols + x, m = mask[i]; if (m < .04) continue;
      var cx = x * cell + cell / 2, cy = y * cell + cell / 2;
      var d = Math.abs(cx - beam), hit = d < bw ? 1 - d / bw : 0;
      var wave = .86 + .14 * Math.sin(t * 1.3 + x * .11 + y * .07);
      var b = Math.min(1, m * wave + hit * .55 * (m > .1 ? 1 : .3));
      var ch = hit > .35 && m > .1 ? String.fromCharCode(48 + ((x * 7 + y * 3 + ((t * 6) | 0)) % 10)) : SET[Math.min(SET.length - 1, Math.max(1, Math.round(b * (SET.length - 1) * .9 + (chars[i] % 3) - 1)))];
      ctx.globalAlpha = (.18 + b * .82) * (cx < textR + 20 ? .28 : 1);
      ctx.fillStyle = COLORS[Math.min(COLORS.length - 1, Math.floor(b * COLORS.length * .98 + (hit > .2 ? 1 : 0)))];
      ctx.fillText(ch, cx, cy);
    }
    // streams: raw HTML in on the left, clean values out on the right
    ctx.textAlign = 'left'; ctx.font = '400 ' + (cell + 2) + 'px "Geist Mono", monospace';
    streams.forEach(function (s, k) {
      if (!reduce) s.p += s.v / 60;
      if (s.p > 1) streams[k] = s = stream(s.raw, 0);
      var x = s.x0 + (s.x1 - s.x0) * s.p, fade = Math.sin(Math.PI * Math.min(1, Math.max(0, s.p)));
      ctx.globalAlpha = fade * (s.raw ? .32 : .55);
      ctx.fillStyle = s.raw ? '#7a8296' : '#bfe8d4';
      ctx.save(); ctx.beginPath(); ctx.rect(s.raw ? 0 : box.x, 0, s.raw ? box.x + box.w * .35 : s.x1 - box.x, H); ctx.clip();
      ctx.fillText(s.text, s.raw ? x - ctx.measureText(s.text).width : x, s.y); ctx.restore();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.fillRect(0, 0, W, H);
  }

  function loop(now) {
    if (!running) return;
    if (now - last > 1000 / 30) { last = now; frame(now); }
    requestAnimationFrame(loop);
  }

  logo = new Image();
  logo.onload = function () {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
      layout(); frame(performance.now());
      if (reduce) return;
      requestAnimationFrame(loop);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
        var on = es[0].isIntersecting; if (on && !running) { running = true; requestAnimationFrame(loop); } running = on;
      }).observe(scene);
      var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layout(); frame(performance.now()); }, 150); });
    });
  };
  logo.src = cv.dataset.logo;
})();

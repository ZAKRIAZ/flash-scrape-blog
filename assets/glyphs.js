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
  var rawSlot = 0, cleanSlot = 0, TL = 0, TT = 0, TR = 0, TB = 0, W, H, cell, cols, rows, mask, chars, logo, box, glow, grain, streams = [], t0 = performance.now(), running = true, last = 0, lens = { x: -999, y: -999, a: 0, on: false, still: 0 }, ripples = [];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function layout() {
    W = scene.clientWidth; H = scene.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var mobile = W < 1000;
    cell = mobile ? 8 : 10;
    cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
    var sr = scene.getBoundingClientRect(), tr = scene.querySelector('.hero-text').getBoundingClientRect();
    TL = tr.left - sr.left - 28; TR = tr.right - sr.left + 28; TT = tr.top - sr.top - 20; TB = tr.bottom - sr.top + 20;
    var bw, bh;
    if (mobile) { bw = W * .9; bh = bw * logo.height / logo.width; box = { x: (W - bw) / 2, y: H * .05, w: bw, h: bh }; }
    else {
      bh = H * .74; bw = bh * logo.width / logo.height;
      if (bw > W * .72) { bw = W * .72; bh = bw * logo.height / logo.width; }
      box = { x: (W - bw) / 2, y: (H - bh) / 2 - H * .06, w: bw, h: bh };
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
    var slot = (raw ? rawSlot++ : cleanSlot++) % 9;
    var y = box.y + (.1 + slot * .1 + rnd(-.02, .02)) * box.h;
    var x0 = raw ? -40 : box.x + box.w * .62, x1 = raw ? box.x + box.w * .3 : W + 40;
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
      ctx.globalAlpha = (.18 + b * .82) * (cx > TL && cx < TR && cy > TT && cy < TB ? .3 : 1);
      ctx.fillStyle = COLORS[Math.min(COLORS.length - 1, Math.floor(b * COLORS.length * .98 + (hit > .2 ? 1 : 0)))];
      ctx.fillText(ch, cx, cy);
    }
    // scanner lens: under the pointer, the noise resolves into the clean rows it hides
    lens.a += ((lens.on ? 1 : 0) - lens.a) * .18;
    if (lens.a > .02) {
      var R = Math.min(170, W * .16), lx = lens.x, ly = lens.y;
      var dark = ctx.createRadialGradient(lx, ly, 0, lx, ly, R);
      dark.addColorStop(0, 'rgba(4,8,20,' + (.92 * lens.a) + ')'); dark.addColorStop(.8, 'rgba(4,8,20,' + (.85 * lens.a) + ')'); dark.addColorStop(1, 'rgba(4,8,20,0)');
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill();
      ctx.font = '500 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
      var x0 = Math.max(0, ((lx - R) / cell) | 0), x1 = Math.min(cols, ((lx + R) / cell) | 0), y0 = Math.max(0, ((ly - R) / cell) | 0), y1 = Math.min(rows, ((ly + R) / cell) | 0);
      for (var yy = y0; yy <= y1; yy++) {
        var line = CLEAN[(yy * 7) % CLEAN.length] + '  ', off = (yy * 13 + ((t * 3) | 0) * (yy % 2 ? 1 : -1)) % line.length;
        for (var xx = x0; xx <= x1; xx++) {
          var ccx = xx * cell + cell / 2, ccy = yy * cell + cell / 2, dd = Math.hypot(ccx - lx, ccy - ly); if (dd > R) continue;
          var ch2 = line[(xx + off + line.length * 4) % line.length]; if (ch2 === ' ') continue;
          var k = 1 - dd / R, edge = dd > R * .82 ? 1 : 0;
          ctx.globalAlpha = lens.a * (edge ? .5 * k * 6 : .35 + .65 * Math.min(1, k * 1.6));
          ctx.fillStyle = edge ? '#7fb0ff' : (mask[yy * cols + xx] > .1 ? '#d9ef9e' : '#9fe0c8');
          ctx.fillText(ch2, ccx, ccy);
        }
      }
      ctx.globalAlpha = lens.a * .7; ctx.strokeStyle = '#7fb0ff'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.stroke();
      ctx.globalAlpha = lens.a * .45; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(lx, ly, R + 9, t * .8, t * .8 + 4.2); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = lens.a * .9; ctx.fillStyle = '#9fe0c8'; ctx.textAlign = 'left'; ctx.font = '500 11px "Geist Mono", monospace';
      ctx.fillText('scan ' + String(Math.round(lx)).padStart(4, '0') + ',' + String(Math.round(ly)).padStart(4, '0') + '  →  rows', lx + R * .72, ly - R * .78);
    }
    // click ripples: a shock wave that turns every glyph it passes into a clean digit
    for (var q = ripples.length - 1; q >= 0; q--) {
      var rp = ripples[q], age = (now - rp.t) / 1000; if (age > 1.6) { ripples.splice(q, 1); continue; }
      var rad = age * Math.max(W, H) * .75, band = 26, fadeR = 1 - age / 1.6;
      ctx.font = '600 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
      var ry0 = Math.max(0, ((rp.y - rad - band) / cell) | 0), ry1 = Math.min(rows, ((rp.y + rad + band) / cell) | 0);
      for (var yy2 = ry0; yy2 <= ry1; yy2++) for (var xx2 = 0; xx2 < cols; xx2++) {
        var px2 = xx2 * cell + cell / 2, py2 = yy2 * cell + cell / 2, dr = Math.abs(Math.hypot(px2 - rp.x, py2 - rp.y) - rad); if (dr > band) continue;
        ctx.globalAlpha = fadeR * (1 - dr / band) * .9; ctx.fillStyle = dr < band * .35 ? '#f3e7b0' : '#9fe0c8';
        ctx.fillText(String.fromCharCode(48 + ((xx2 * 3 + yy2 * 5) % 10)), px2, py2);
      }
    }
    // streams: raw HTML in on the left, clean values out on the right
    ctx.textAlign = 'left'; ctx.font = '400 ' + (cell + 2) + 'px "Geist Mono", monospace';
    streams.forEach(function (s, k) {
      if (!reduce) s.p += s.v / 60;
      if (s.p > 1) streams[k] = s = stream(s.raw, 0);
      var x = s.x0 + (s.x1 - s.x0) * s.p, fade = Math.sin(Math.PI * Math.min(1, Math.max(0, s.p)));
      ctx.globalAlpha = fade * (s.raw ? .32 : .55) * (s.y > TT && s.y < TB && x > TL - 200 && x < TR ? .18 : 1);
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
      var fine = matchMedia('(pointer: fine)').matches;
      scene.addEventListener('pointermove', function (e) { if (!fine && e.pointerType !== 'mouse') return; var r = scene.getBoundingClientRect(); lens.x = e.clientX - r.left; lens.y = e.clientY - r.top; lens.on = true; });
      scene.addEventListener('pointerleave', function () { lens.on = false; });
      scene.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button')) return; var r = scene.getBoundingClientRect(); ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }); if (ripples.length > 4) ripples.shift(); });
      requestAnimationFrame(loop);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
        var on = es[0].isIntersecting; if (on && !running) { running = true; requestAnimationFrame(loop); } running = on;
      }).observe(scene);
      var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layout(); frame(performance.now()); }, 150); });
    });
  };
  logo.src = cv.dataset.logo;
})();

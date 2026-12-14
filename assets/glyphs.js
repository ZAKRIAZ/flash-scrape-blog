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
  var RAW_RECS = [
    [['title', 'Customer Service Representative'], ['company', 'ShyftOff'], ['salary', '$14-$20/hour'], ['board', 'Remotive']],
    [['handle', 'MichaelBordenaro'], ['followers', 416000], ['email_status', 'deliverable'], ['platform', 'youtube']],
    [['title', "Women's Wool Runner Mizzles"], ['vendor', 'Allbirds'], ['price_min', 111.5], ['in_stock', true]],
    [['title', 'Senior Brand Manager'], ['company', 'Ergomed'], ['board', 'RemoteOK']],
    [['handle', 'realestatemindset'], ['followers', 242000], ['email_status', 'deliverable']],
    [['title', "Men's Varsity Jersey"], ['product_type', 'Shoes'], ['price_min', 130], ['variants_count', 13]],
    [['title', 'Content Marketer'], ['company', 'Pave Bank'], ['board', 'RemoteOK']],
    [['handle', 'HowMoneyWorks'], ['followers', 1770000], ['lead_score', 94]],
    [['title', 'Account Executive, Gig Economy'], ['company', 'SemiLink'], ['board', 'RemoteOK']],
    [['title', "Women's Recycled Tee - Logo"], ['product_type', 'Apparel'], ['price_min', 25], ['variants_count', 5]]
  ];
  var RECS = RAW_RECS.map(function (r) {
    var t = [['{ ', '#5d6b8a']];
    r.forEach(function (kv, i) {
      t.push(['"' + kv[0] + '"', '#7fb0ff'], [': ', '#5d6b8a']);
      var v = kv[1]; t.push(typeof v === 'string' ? ['"' + v + '"', '#9fe0c8'] : [String(v), typeof v === 'boolean' ? '#c7a6ff' : '#f3e7b0']);
      t.push([i < r.length - 1 ? ', ' : ' }   ', '#5d6b8a']);
    });
    return { t: t, len: t.reduce(function (n, x) { return n + x[0].length; }, 0) };
  });
  var COLORS = ['#2f5fc4', '#4f86e6', '#7fb0ff', '#9fe0c8', '#d9ef9e', '#f3e7b0'];
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var rawSlot = 0, cleanSlot = 0, TL = 0, TT = 0, TR = 0, TB = 0, W, H, cell, cols, rows, mask, chars, logo, box, glow, grain, streams = [], t0 = performance.now(), running = true, last = 0, lens = { x: -999, y: -999, a: 0, on: false }, ripples = [], trail = [], sparks = [], sm = { x: -999, y: -999, v: 0 };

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

    // smoothed pointer and speed (drives repel, light and trail width)
    lens.a += ((lens.on ? 1 : 0) - lens.a) * .12;
    if (sm.x < -900) { sm.x = lens.x; sm.y = lens.y; }
    var ox = sm.x, oy = sm.y; sm.x += (lens.x - sm.x) * .22; sm.y += (lens.y - sm.y) * .22;
    sm.v += (Math.min(1, Math.hypot(sm.x - ox, sm.y - oy) / 28) - sm.v) * .15;
    var REP = cell * 11, repOn = lens.a > .02;
    // glyph mark with scan beam
    var period = 5.5, beam = box.x - box.w * .2 + ((t % period) / period) * box.w * 1.4, bw = box.w * .12;
    ctx.font = '500 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (!reduce) for (var r = 0; r < 18; r++) chars[(Math.random() * chars.length) | 0] = 1 + ((Math.random() * (SET.length - 1)) | 0);
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var i = y * cols + x, m = mask[i]; if (m < .04) continue;
      var cx = x * cell + cell / 2, cy = y * cell + cell / 2;
      if (repOn) { var rdx = cx - sm.x, rdy = cy - sm.y, rd = Math.hypot(rdx, rdy); if (rd < REP && rd > .1) { var rf = (1 - rd / REP); rf = rf * rf * lens.a * (16 + sm.v * 22); cx += rdx / rd * rf; cy += rdy / rd * rf; } }
      var d = Math.abs(cx - beam), hit = d < bw ? 1 - d / bw : 0;
      var wave = .86 + .14 * Math.sin(t * 1.3 + x * .11 + y * .07);
      var b = Math.min(1, m * wave + hit * .55 * (m > .1 ? 1 : .3));
      var ch = hit > .35 && m > .1 ? String.fromCharCode(48 + ((x * 7 + y * 3 + ((t * 6) | 0)) % 10)) : SET[Math.min(SET.length - 1, Math.max(1, Math.round(b * (SET.length - 1) * .9 + (chars[i] % 3) - 1)))];
      ctx.globalAlpha = (.18 + b * .82) * (cx > TL && cx < TR && cy > TT && cy < TB ? .3 : 1);
      ctx.fillStyle = COLORS[Math.min(COLORS.length - 1, Math.floor(b * COLORS.length * .98 + (hit > .2 ? 1 : 0)))];
      ctx.fillText(ch, cx, cy);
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
    // pointer trail: soft light, a continuous glyph ribbon that widens with speed, and drifting sparks
    var nowS = now / 1000;
    if (lens.a > .02) {
      ctx.globalCompositeOperation = 'lighter';
      var lr = 90 + sm.v * 90, lg = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, lr);
      lg.addColorStop(0, 'rgba(127,176,255,' + (.16 + sm.v * .14) * lens.a + ')'); lg.addColorStop(.5, 'rgba(159,224,200,' + .05 * lens.a + ')'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = lg; ctx.fillRect(sm.x - lr, sm.y - lr, lr * 2, lr * 2);
      ctx.globalCompositeOperation = 'source-over';
    }
    while (trail.length && nowS - trail[0].t > 1.1) trail.shift();
    if (trail.length) {
      ctx.font = '600 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var seen = {};
      for (var ti = trail.length - 1; ti >= 0; ti--) {
        var tp = trail[ti], life = 1 - (nowS - tp.t) / 1.1; life = life * life * (3 - 2 * life);
        var rr = cell * (2.5 + tp.w * 5.5) * (.35 + .65 * life);
        var gx0 = Math.max(0, ((tp.x - rr) / cell) | 0), gx1 = Math.min(cols - 1, ((tp.x + rr) / cell) | 0), gy0 = Math.max(0, ((tp.y - rr) / cell) | 0), gy1 = Math.min(rows - 1, ((tp.y + rr) / cell) | 0);
        for (var gy = gy0; gy <= gy1; gy++) for (var gx = gx0; gx <= gx1; gx++) {
          var key = gy * cols + gx; if (seen[key]) continue;
          var px3 = gx * cell + cell / 2, py3 = gy * cell + cell / 2, dd3 = Math.hypot(px3 - tp.x, py3 - tp.y); if (dd3 > rr) continue;
          var k3 = (1 - dd3 / rr) * life; if (k3 < .05) continue; seen[key] = 1;
          var rnd3 = (gx * 73 + gy * 151 + ((t * 14) | 0) * 7) % 97;
          if (rnd3 > 62 + k3 * 35) continue;
          ctx.globalAlpha = Math.min(1, .2 + k3 * 1.15);
          ctx.fillStyle = k3 > .72 ? '#fff6cf' : k3 > .5 ? '#f3e7b0' : k3 > .3 ? '#9fe0c8' : '#7fb0ff';
          ctx.fillText(k3 > .4 ? String.fromCharCode(48 + rnd3 % 10) : SET[1 + rnd3 % (SET.length - 1)], px3, py3);
        }
      }
    }
    if (sparks.length) {
      ctx.globalCompositeOperation = 'lighter'; ctx.font = '500 ' + (cell + 2) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
      for (var si = sparks.length - 1; si >= 0; si--) {
        var sk = sparks[si], age2 = nowS - sk.t; if (age2 > sk.l) { sparks.splice(si, 1); continue; }
        var f2 = 1 - age2 / sk.l; sk.x += sk.vx; sk.y += sk.vy; sk.vx *= .96; sk.vy = sk.vy * .96 - .03;
        ctx.globalAlpha = f2 * f2 * .95; ctx.fillStyle = f2 > .6 ? '#f3e7b0' : '#9fe0c8';
        ctx.fillText(sk.c, sk.x, sk.y);
      }
      ctx.globalCompositeOperation = 'source-over';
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
      scene.addEventListener('pointermove', function (e) { if (!fine && e.pointerType !== 'mouse') return; var r = scene.getBoundingClientRect(); var nx = e.clientX - r.left, ny = e.clientY - r.top, tn = performance.now() / 1000, lp = trail[trail.length - 1];
        var dist = lp ? Math.hypot(nx - lp.x, ny - lp.y) : 0, w = Math.min(1, dist / 40), steps = lp && nowLive(lp, tn) ? Math.min(12, Math.floor(dist / 9)) : 0;
        for (var si = 1; si <= steps; si++) trail.push({ x: lp.x + (nx - lp.x) * si / (steps + 1), y: lp.y + (ny - lp.y) * si / (steps + 1), t: tn, w: w });
        trail.push({ x: nx, y: ny, t: tn, w: w }); while (trail.length > 140) trail.shift();
        lens.x = nx; lens.y = ny; lens.on = true;
        var ns = Math.random() < .35 + w * .6 ? (w > .5 ? 2 : 1) : 0;
        for (var q2 = 0; q2 < ns; q2++) { var an2 = Math.random() * 6.28, spd = .6 + Math.random() * 1.6 + w * 2; sparks.push({ x: nx, y: ny, vx: Math.cos(an2) * spd, vy: Math.sin(an2) * spd - .4, t: tn, l: .6 + Math.random() * .7, c: String.fromCharCode(48 + ((Math.random() * 10) | 0)) }); }
        if (sparks.length > 80) sparks.splice(0, sparks.length - 80); });
      function nowLive(p, tn) { return tn - p.t < .12; }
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

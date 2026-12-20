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
  var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  var rawSlot = 0, cleanSlot = 0, TL = 0, TT = 0, TR = 0, TB = 0, W, H, cell, cols, rows, mask, chars, logo, box, glow, grain, streams = [], t0 = performance.now(), running = true, last = 0, lens = { x: -999, y: -999, a: 0, on: false }, ripples = [], trail = [], sparks = [], sm = { x: -999, y: -999, v: 0 }, idle = 0, cap = null, capCool = 0, bursts = [];

  function rnd(a, b) { return a + Math.random() * (b - a); }
  // sprite cache: each (char, colour, size) is rasterised once, then stamped with drawImage
  var SPR = {}, SPW = 0;
  function spr(ch, col, sz, wt) {
    var k = ch + col + sz + wt, c = SPR[k]; if (c) return c;
    var px = Math.ceil(sz * 1.25 * dpr); c = document.createElement('canvas'); c.width = c.height = px;
    var g = c.getContext('2d'); g.scale(dpr, dpr); g.font = wt + ' ' + sz + 'px "Geist Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
    g.fillText(ch, px / dpr / 2, px / dpr / 2); SPR[k] = c; return c;
  }
  function stamp(ch, col, x, y, sz, wt) { var c = spr(ch, col, sz, wt || 500), w = c.width / dpr; ctx.drawImage(c, x - w / 2, y - w / 2, w, w); }
  var act = null;

  function layout() {
    W = scene.clientWidth; H = scene.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var mobile = window.matchMedia('(max-width: 1000px)').matches;
    cell = mobile ? 8 : 10;
    cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
    var sr = scene.getBoundingClientRect(), tr = scene.querySelector('.hero-text').getBoundingClientRect();
    TL = tr.left - sr.left - 28; TR = tr.right - sr.left + 28; TT = tr.top - sr.top - 20; TB = tr.bottom - sr.top + 20;
    var bw, bh;
    if (mobile) { bw = W * .9; bh = bw * logo.height / logo.width; box = { x: (W - bw) / 2, y: H * .05, w: bw, h: bh }; }
    else {
      // the mark sits right of the text column, where nothing covers it (2026-12-20)
      var left = TR + 16, avail = Math.max(240, W - left - 40);
      bh = H * .6; bw = bh * logo.width / logo.height;
      if (bw > avail * .94) { bw = avail * .94; bh = bw * logo.height / logo.width; }
      box = { x: left + (avail - bw) / 2, y: (H - bh) / 2 + 12, w: bw, h: bh };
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
    var tmp = []; for (var ai = 0; ai < cols * rows; ai++) if (mask[ai] >= .04) tmp.push(ai); act = Int32Array.from(tmp); SPR = {};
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
    grain = document.createElement('canvas'); grain.width = 160; grain.height = 160; frame.gp = null; frame.bg = null;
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
    var pool = raw ? RAW : CLEAN, text = pool[Math.floor(Math.random() * pool.length)];
    // clean values stop (and fade) before the right edge so none is ever cut off; where the space
    // right of the mark is narrow, a value that fits is preferred. On wide screens raw markup starts
    // at the text column's edge instead of crossing behind the headline
    ctx.font = '400 ' + (cell + 2) + 'px "Geist Mono", monospace';
    if (!raw) { var room = W - (box.x + box.w * .62) - 64; for (var tries = 0; tries < 8 && ctx.measureText(text).width > room; tries++) text = pool[Math.floor(Math.random() * pool.length)]; }
    var tw = ctx.measureText(text).width, wide = !window.matchMedia('(max-width: 1000px)').matches;
    var x0 = raw ? (wide ? TR - 20 : -40) : Math.min(box.x + box.w * .62, W - tw - 64), x1 = raw ? box.x + box.w * .3 : W - tw - 24;
    return { raw: raw, text: text, y: Math.round(y / cell) * cell, x0: x0, x1: x1, p: phase, v: rnd(.05, .1) };
  }

  function frame(now) {
    var t = (now - t0) / 1000;
    ctx.globalAlpha = 1; ctx.fillStyle = '#060a18'; ctx.fillRect(0, 0, W, H);
    if (!frame.bg || frame.bgW !== W) { frame.bg = ctx.createRadialGradient(box.x + box.w * .5, box.y + box.h * .5, 0, box.x + box.w * .5, box.y + box.h * .5, Math.max(W, H) * .7);
      frame.bg.addColorStop(0, '#13285a'); frame.bg.addColorStop(.5, '#0a1636'); frame.bg.addColorStop(1, '#060a18'); frame.bgW = W; }
    ctx.fillStyle = frame.bg; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = .55 + .08 * Math.sin(t * .6); ctx.drawImage(glow, 0, 0, W, H); ctx.globalAlpha = 1;

    // smoothed pointer and speed (drives repel, light and trail width)
    lens.a += ((lens.on ? 1 : 0) - lens.a) * .12;
    if (sm.x < -900) { sm.x = lens.x; sm.y = lens.y; }
    var ox = sm.x, oy = sm.y; sm.x += (lens.x - sm.x) * .6; sm.y += (lens.y - sm.y) * .6;
    sm.v += (Math.min(1, Math.hypot(sm.x - ox, sm.y - oy) / 28) - sm.v) * .15;
    var REP = cell * 7, repOn = lens.a > .02;
    // glyph mark with scan beam
    var period = 5.5, beam = box.x - box.w * .2 + ((t % period) / period) * box.w * 1.4, bw = box.w * .12;
    ctx.font = '500 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (!reduce) for (var r = 0; r < 18; r++) chars[(Math.random() * chars.length) | 0] = 1 + ((Math.random() * (SET.length - 1)) | 0);
    var GS = cell + 1, hasB = bursts.length > 0, REP2 = REP * REP;
    for (var ai2 = 0; ai2 < act.length; ai2++) {
      var i = act[ai2], m = mask[i], y = (i / cols) | 0, x = i - y * cols;
      var cx = x * cell + cell / 2, cy = y * cell + cell / 2;
      if (repOn) { var rdx = cx - sm.x, rdy = cy - sm.y, rq = rdx * rdx + rdy * rdy; if (rq < REP2 && rq > .01) { var rd = Math.sqrt(rq); var rf = (1 - rd / REP); rf = rf * rf * lens.a * (6 + sm.v * 8); cx += rdx / rd * rf; cy += rdy / rd * rf; } }
      if (hasB) for (var bi = 0; bi < bursts.length; bi++) { var bu = bursts[bi], tau = (now - bu.t) / 1000, bdx = cx - bu.x, bdy = cy - bu.y, bd = Math.hypot(bdx, bdy) + .1, reach = Math.max(0, 1 - bd / (W * .55));
        if (reach > 0) { var amp = 45 * reach * reach * Math.exp(-3.2 * tau) * Math.cos(9 * tau); cx += bdx / bd * amp; cy += bdy / bd * amp; } }
      var d = Math.abs(cx - beam), hit = d < bw ? 1 - d / bw : 0;
      var wave = .86 + .14 * Math.sin(t * 1.3 + x * .11 + y * .07);
      var b = Math.min(1, m * wave + hit * .55 * (m > .1 ? 1 : .3));
      var ch = hit > .35 && m > .1 ? String.fromCharCode(48 + ((x * 7 + y * 3 + ((t * 6) | 0)) % 10)) : SET[Math.min(SET.length - 1, Math.max(1, Math.round(b * (SET.length - 1) * .9 + (chars[i] % 3) - 1)))];
      ctx.globalAlpha = (.18 + b * .82) * (cx > TL && cx < TR && cy > TT && cy < TB ? .3 : 1);
      stamp(ch, COLORS[Math.min(COLORS.length - 1, Math.floor(b * COLORS.length * .98 + (hit > .2 ? 1 : 0)))], cx, cy, GS);
    }
    // streams: raw HTML in on the left, clean values out on the right
    ctx.textAlign = 'left'; ctx.font = '400 ' + (cell + 2) + 'px "Geist Mono", monospace';
    streams.forEach(function (s, k) {
      if (!reduce) s.p += s.v / 60;
      if (s.p > 1) streams[k] = s = stream(s.raw, 0);
      var x = s.x0 + (s.x1 - s.x0) * s.p, fade = Math.sin(Math.PI * Math.min(1, Math.max(0, s.p)));
      ctx.globalAlpha = fade * (s.raw ? .32 : .55) * (s.y > TT && s.y < TB && x > TL - 200 && x < TR ? .18 : 1);
      ctx.fillStyle = s.raw ? '#7a8296' : '#bfe8d4';
      var rl = s.raw && s.x0 > 0 ? s.x0 + 20 : 0;
      ctx.save(); ctx.beginPath(); ctx.rect(s.raw ? rl : box.x, 0, s.raw ? box.x + box.w * .35 - rl : W - box.x, H); ctx.clip();
      ctx.fillText(s.text, s.raw ? x - ctx.measureText(s.text).width : x, s.y); ctx.restore();
    });
    // pointer trail: soft light, a continuous glyph ribbon that widens with speed, and drifting sparks
    var nowS = now / 1000, hotDt = Math.min(2, ((now - (frame.pt || now)) || 33) / 33.3); frame.pt = now;
    if (lens.a > .02) {
      ctx.globalCompositeOperation = 'lighter';
      var lr = 60 + sm.v * 40, lg = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, lr);
      lg.addColorStop(0, 'rgba(127,176,255,' + (.08 + sm.v * .06) * lens.a + ')'); lg.addColorStop(.5, 'rgba(159,224,200,' + .025 * lens.a + ')'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = lg; ctx.fillRect(sm.x - lr, sm.y - lr, lr * 2, lr * 2);
      ctx.globalCompositeOperation = 'source-over';
    }
    while (trail.length && nowS - trail[0].t > .7) trail.shift();
    if (trail.length) {
      ctx.font = '600 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var seen = {};
      for (var ti = trail.length - 1; ti >= 0; ti--) {
        var tp = trail[ti], life = 1 - (nowS - tp.t) / .7; life = life * life * (3 - 2 * life);
        var rr = cell * (1.6 + tp.w * 2.6) * (.35 + .65 * life);
        var gx0 = Math.max(0, ((tp.x - rr) / cell) | 0), gx1 = Math.min(cols - 1, ((tp.x + rr) / cell) | 0), gy0 = Math.max(0, ((tp.y - rr) / cell) | 0), gy1 = Math.min(rows - 1, ((tp.y + rr) / cell) | 0);
        for (var gy = gy0; gy <= gy1; gy++) for (var gx = gx0; gx <= gx1; gx++) {
          var key = gy * cols + gx; if (seen[key]) continue;
          var px3 = gx * cell + cell / 2, py3 = gy * cell + cell / 2, dd3 = Math.hypot(px3 - tp.x, py3 - tp.y); if (dd3 > rr) continue;
          var k3 = (1 - dd3 / rr) * life; if (k3 < .05) continue; seen[key] = 1;
          var rnd3 = (gx * 73 + gy * 151 + ((t * 14) | 0) * 7) % 97;
          if (rnd3 > 62 + k3 * 35) continue;
          ctx.globalAlpha = Math.min(.75, .12 + k3 * .8);
          stamp(k3 > .4 ? String.fromCharCode(48 + rnd3 % 10) : SET[1 + rnd3 % (SET.length - 1)], k3 > .72 ? '#fff6cf' : k3 > .5 ? '#f3e7b0' : k3 > .3 ? '#9fe0c8' : '#7fb0ff', px3, py3, cell + 1, 600);
        }
      }
    }
    if (sparks.length) {
      ctx.globalCompositeOperation = 'lighter'; ctx.font = '500 ' + (cell + 2) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
      for (var si = sparks.length - 1; si >= 0; si--) {
        var sk = sparks[si], age2 = nowS - sk.t; if (age2 > sk.l) { sparks.splice(si, 1); continue; }
        var f2 = 1 - age2 / sk.l, dtk = hotDt; sk.x += sk.vx * dtk; sk.y += sk.vy * dtk; sk.vx *= Math.pow(.96, dtk); sk.vy = sk.vy * Math.pow(.96, dtk) - .03 * dtk;
        ctx.globalAlpha = f2 * f2 * .55; ctx.fillStyle = f2 > .6 ? '#f3e7b0' : '#9fe0c8';
        ctx.fillText(sk.c, sk.x, sk.y);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    // capture: when the pointer rests, it pulls glyphs in, decodes one clean value, then ships it right
    for (var bq = bursts.length - 1; bq >= 0; bq--) if ((now - bursts[bq].t) / 1000 > 1.8) bursts.splice(bq, 1);
    if (lens.on && sm.v < .04) idle += (now - (frame.lt || now)) / 1000; else idle = 0; frame.lt = now;
    if (!cap && idle > .8 && nowS > capCool) {
      var txt = CLEAN[(Math.random() * CLEAN.length) | 0];
      cap = { x: sm.x, y: sm.y, t: nowS, s: txt, parts: [] };
      for (var pi = 0; pi < 16; pi++) { var pa = Math.random() * 6.28, pr = 40 + Math.random() * 50; cap.parts.push({ a: pa, r: pr, c: SET[1 + ((Math.random() * (SET.length - 1)) | 0)], d: Math.random() * .25 }); }
    }
    if (cap) {
      var ca = nowS - cap.t, PULL = .55, DEC = .5, HOLD = .9, FLY = .9;
      ctx.textBaseline = 'middle';
      if (ca < PULL + .25) {   // glyphs spiral into the point
        ctx.globalCompositeOperation = 'lighter'; ctx.font = '600 ' + (cell + 2) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
        cap.parts.forEach(function (pp) {
          var k = Math.min(1, Math.max(0, (ca - pp.d) / PULL)); if (k >= 1) return; var e2 = k * k * k;
          var rr2 = pp.r * (1 - e2), an3 = pp.a + e2 * 2.2;
          ctx.globalAlpha = (1 - k) * .9 + .1; ctx.fillStyle = k > .6 ? '#fff6cf' : '#9fe0c8';
          ctx.fillText(pp.c, cap.x + Math.cos(an3) * rr2, cap.y + Math.sin(an3) * rr2);
        });
        ctx.globalCompositeOperation = 'source-over';
        if (ca > PULL * .8) { var fl = 1 - Math.abs(ca - PULL) / .25; ctx.globalAlpha = Math.max(0, fl) * .9; var fg = ctx.createRadialGradient(cap.x, cap.y, 0, cap.x, cap.y, 24); fg.addColorStop(0, 'rgba(255,246,207,.5)'); fg.addColorStop(1, 'rgba(255,246,207,0)'); ctx.fillStyle = fg; ctx.fillRect(cap.x - 40, cap.y - 40, 80, 80); }
      }
      if (ca > PULL) {           // decode, hold, then ship to the right
        var dk = Math.min(1, (ca - PULL) / DEC), n2 = Math.floor(dk * cap.s.length), out = '';
        for (var ci = 0; ci < cap.s.length; ci++) out += ci < n2 ? cap.s[ci] : (cap.s[ci] === ' ' ? ' ' : SET[1 + ((Math.random() * (SET.length - 1)) | 0)]);
        var fk = Math.max(0, (ca - PULL - DEC - HOLD) / FLY), fx = cap.x + 14 + fk * fk * (W - cap.x + 200), fa = 1 - fk;
        ctx.font = '500 12px "Geist Mono", monospace'; ctx.textAlign = 'left';
        var tw = ctx.measureText(out).width;
        ctx.globalAlpha = fa * .9; ctx.fillStyle = 'rgba(8,14,30,.88)'; ctx.strokeStyle = 'rgba(159,224,200,.5)';
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(fx - 8, cap.y - 13, tw + 16, 26, 7); else ctx.rect(fx - 8, cap.y - 13, tw + 16, 26); ctx.fill(); ctx.stroke();
        if (fk > 0) { var tl = Math.min(220, fk * 400), tg = ctx.createLinearGradient(fx - 8 - tl, 0, fx - 8, 0); tg.addColorStop(0, 'rgba(159,224,200,0)'); tg.addColorStop(1, 'rgba(159,224,200,' + .5 * fa + ')'); ctx.fillStyle = tg; ctx.fillRect(fx - 8 - tl, cap.y - 1, tl, 2); }
        ctx.globalAlpha = fa; ctx.fillStyle = dk < 1 ? '#7fb0ff' : '#bfe8d4'; ctx.fillText(out, fx, cap.y + .5);
        if (dk < 1) { ctx.fillStyle = '#9fe0c8'; ctx.fillRect(fx + ctx.measureText(out.slice(0, n2)).width + 1, cap.y - 7, 7, 14); }
        if (fk >= 1) { cap = null; capCool = nowS + 3; idle = 0; }
      }
      if (cap && lens.on && Math.hypot(sm.x - cap.x, sm.y - cap.y) > 140 && nowS - cap.t < PULL) cap = null;
    }
    // click ripples: a shock wave that turns every glyph it passes into a clean digit
    for (var q = ripples.length - 1; q >= 0; q--) {
      var rp = ripples[q], age = (now - rp.t) / 1000; if (age > 1.6) { ripples.splice(q, 1); continue; }
      var rad = age * Math.max(W, H) * .55, band = 14, fadeR = 1 - age / 1.6;
      ctx.font = '600 ' + (cell + 1) + 'px "Geist Mono", monospace'; ctx.textAlign = 'center';
      var ry0 = Math.max(0, ((rp.y - rad - band) / cell) | 0), ry1 = Math.min(rows, ((rp.y + rad + band) / cell) | 0);
      for (var yy2 = ry0; yy2 <= ry1; yy2++) for (var xx2 = 0; xx2 < cols; xx2++) {
        var px2 = xx2 * cell + cell / 2, py2 = yy2 * cell + cell / 2, dr = Math.abs(Math.hypot(px2 - rp.x, py2 - rp.y) - rad); if (dr > band) continue;
        ctx.globalAlpha = fadeR * (1 - dr / band) * .5;
        stamp(String.fromCharCode(48 + ((xx2 * 3 + yy2 * 5) % 10)), dr < band * .35 ? '#f3e7b0' : '#9fe0c8', px2, py2, cell + 1, 600);
      }
    }
    ctx.globalAlpha = 1;
    if (!frame.gp) frame.gp = ctx.createPattern(grain, 'repeat'); ctx.fillStyle = frame.gp; ctx.fillRect(0, 0, W, H);
  }

  // Phones and tablets (no hover, so no lens effects) redraw the idle drift at 12 fps instead of 20:
  // the look is the same, the main thread is busy 40% less often (2026-12-18 page-speed pass).
  var IDLE_MS = matchMedia('(hover: none)').matches ? 1000 / 12 : 1000 / 20;
  var scrolledAt = 0; addEventListener('scroll', function () { scrolledAt = performance.now(); }, { passive: true });
  function loop(now) {
    if (!running) return;
    var hot = lens.on || ripples.length || bursts.length || sparks.length || cap;
    if (now - scrolledAt > 180 && now - last > (hot ? 1000 / 62 : IDLE_MS)) { last = now; frame(now); }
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
        trail.push({ x: nx, y: ny, t: tn, w: w }); while (trail.length > 70) trail.shift();
        lens.x = nx; lens.y = ny; lens.on = true;
        var ns = Math.random() < .12 + w * .25 ? 1 : 0;
        for (var q2 = 0; q2 < ns; q2++) { var an2 = Math.random() * 6.28, spd = .4 + Math.random() * .9 + w * .8; sparks.push({ x: nx, y: ny, vx: Math.cos(an2) * spd, vy: Math.sin(an2) * spd - .4, t: tn, l: .6 + Math.random() * .7, c: String.fromCharCode(48 + ((Math.random() * 10) | 0)) }); }
        if (sparks.length > 80) sparks.splice(0, sparks.length - 80); });
      function nowLive(p, tn) { return tn - p.t < .12; }
      scene.addEventListener('pointerleave', function () { lens.on = false; });
      scene.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button')) return; var r = scene.getBoundingClientRect(); ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }); if (ripples.length > 4) ripples.shift(); bursts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }); if (bursts.length > 3) bursts.shift(); });
      requestAnimationFrame(loop);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
        var on = es[0].isIntersecting; if (on && !running) { running = true; requestAnimationFrame(loop); } running = on;
      }).observe(scene);
      document.addEventListener('visibilitychange', function () { var on = !document.hidden; if (on && !running) { running = true; requestAnimationFrame(loop); } running = on; });
      var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layout(); frame(performance.now()); }, 150); });
    });
  };
  logo.src = cv.dataset.logo;
})();

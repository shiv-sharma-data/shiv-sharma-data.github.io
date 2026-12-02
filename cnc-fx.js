/* CNC / automation ambient effects. Self-contained, no dependencies.
   Reads theme colours from the CSS variables set by src/theme.js (--accent, --accent2, --bg). */
(function () {
  "use strict";
  if (window.__cncFx) return;
  window.__cncFx = true;

  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = function () { return window.innerWidth < 768; };

  function cssVar(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name);
    return (v && v.trim()) || fallback;
  }
  function rgba(hex, a) {
    hex = (hex || "#D4AF37").replace("#", "");
    if (hex.length === 3) hex = hex.replace(/./g, "$&$&");
    var n = parseInt(hex.slice(0, 6), 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
  }
  var C = {};
  function readColors() {
    C.a = cssVar("--accent", "#D4AF37");
    C.b = cssVar("--accent2", "#F1D58A");
    C.text = cssVar("--text", "#F7F3E8");
    var bg = cssVar("--bg", "#0B0B0E").replace("#", ""), n = parseInt(bg.length === 3 ? bg.replace(/./g, "$&$&") : bg.slice(0, 6), 16);
    C.light = ((n >> 16 & 255) * 0.299 + (n >> 8 & 255) * 0.587 + (n & 255) * 0.114) > 150;
  }
  readColors();

  /* ---------- Styles ---------- */
  var css =
    "#cncfx-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:40;pointer-events:none;mix-blend-mode:BLEND}" +
    "#cncfx-rail{position:fixed;left:0;top:0;height:2px;width:100%;z-index:9999;pointer-events:none;background:linear-gradient(90deg,transparent,VAR_A33,transparent)}" +
    "#cncfx-rail i{position:absolute;left:0;top:0;height:2px;width:0;background:linear-gradient(90deg,VAR_A,VAR_B);box-shadow:0 0 8px VAR_A}" +
    "#cncfx-rail b{position:absolute;top:-3px;width:14px;height:8px;margin-left:-7px;border-radius:2px;background:VAR_B;box-shadow:0 0 10px VAR_A}" +
    "#cncfx-dro{position:fixed;left:18px;bottom:18px;z-index:50;pointer-events:none;font:600 11px/1.45 ui-monospace,SFMono-Regular,Consolas,'Courier New',monospace;letter-spacing:.04em;color:VAR_B;" +
      "background:rgba(10,10,12,.72);border:1px solid VAR_A55;border-radius:8px;padding:9px 12px 8px;min-width:178px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 8px 30px -12px rgba(0,0,0,.6);opacity:0;transform:translateY(8px);transition:opacity .8s,transform .8s}" +
    "#cncfx-dro.in{opacity:.92;transform:none}" +
    "#cncfx-dro .h{display:flex;justify-content:space-between;gap:10px;font-size:9.5px;color:VAR_A;margin-bottom:4px;opacity:.9}" +
    "#cncfx-dro .h .led{display:inline-block;width:6px;height:6px;border-radius:50%;background:#3ddc84;box-shadow:0 0 6px #3ddc84;margin-right:5px;vertical-align:1px;animation:cncfx-blink 1.6s infinite}" +
    "#cncfx-dro .r{display:flex;justify-content:space-between;gap:14px}#cncfx-dro .r span:first-child{opacity:.6}" +
    "#cncfx-dro .g{margin-top:4px;padding-top:4px;border-top:1px dashed VAR_A44;font-size:10px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:200px}" +
    "@keyframes cncfx-blink{50%{opacity:.3}}" +
    "#cncfx-gears{position:fixed;right:-115px;top:50%;width:220px;height:300px;margin-top:-150px;z-index:0;pointer-events:none;opacity:.07}" +
    "#cncfx-gears svg{position:absolute;overflow:visible}" +
    ".cncfx-chip{position:fixed;z-index:9999;pointer-events:none;width:5px;height:2px;border-radius:1px;background:VAR_B;box-shadow:0 0 6px VAR_A}" +
    "@media (max-width:767px){#cncfx-dro,#cncfx-gears{display:none}}" +
    "@media (prefers-reduced-motion:reduce){#cncfx-gears,#cncfx-rail b{display:none}}";
  function paintCss() {
    var s = doc.getElementById("cncfx-style");
    if (!s) { s = doc.createElement("style"); s.id = "cncfx-style"; doc.head.appendChild(s); }
    s.textContent = css
      .replace(/VAR_A(\d\d)/g, function (_, a) { return rgba(C.a, parseInt(a, 10) / 100); })
      .replace(/VAR_A/g, C.a).replace(/VAR_B/g, C.b).replace("BLEND", C.light ? "multiply" : "screen");
  }
  paintCss();

  /* ---------- Scroll rail ---------- */
  var rail = doc.createElement("div");
  rail.id = "cncfx-rail";
  rail.innerHTML = "<i></i><b></b>";
  doc.body.appendChild(rail);
  var railFill = rail.firstChild, railCar = rail.lastChild;
  var scrollP = 0;
  function onScroll() {
    var max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    scrollP = Math.min(1, Math.max(0, window.scrollY / max));
    railFill.style.width = scrollP * 100 + "%";
    railCar.style.left = scrollP * 100 + "%";
    rotateGears();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Gears (rotate with scroll) ---------- */
  function gearPath(teeth, rOuter, rInner, rHole) {
    var d = "", step = (Math.PI * 2) / teeth;
    for (var i = 0; i < teeth; i++) {
      var a = i * step;
      var pts = [[rInner, a], [rOuter, a + step * 0.18], [rOuter, a + step * 0.48], [rInner, a + step * 0.66]];
      pts.forEach(function (p, k) {
        var x = (p[0] * Math.cos(p[1])).toFixed(2), y = (p[0] * Math.sin(p[1])).toFixed(2);
        d += (i === 0 && k === 0 ? "M" : "L") + x + " " + y + " ";
      });
    }
    d += "Z M" + rHole + " 0 A" + rHole + " " + rHole + " 0 1 0 " + -rHole + " 0 A" + rHole + " " + rHole + " 0 1 0 " + rHole + " 0 Z";
    return d;
  }
  var gearsWrap = doc.createElement("div");
  gearsWrap.id = "cncfx-gears";
  // Big gear 18 teeth, small gear 10 teeth; pitch radii chosen so they mesh.
  var g1 = { t: 18, ro: 92, ri: 78, x: 110, y: 100 }, g2 = { t: 10, ro: 52, ri: 39, x: 110 - 18, y: 100 + 128 };
  function gearSvg(g, id) {
    var size = g.ro * 2 + 4;
    return '<svg id="' + id + '" width="' + size + '" height="' + size + '" viewBox="' + -size / 2 + " " + -size / 2 + " " + size + " " + size +
      '" style="left:' + (g.x - size / 2) + "px;top:" + (g.y - size / 2) + 'px"><g><path fill-rule="evenodd" fill="' + C.a + '" d="' + gearPath(g.t, g.ro, g.ri, g.ri * 0.32) + '"/>' +
      '<circle r="' + g.ri * 0.62 + '" fill="none" stroke="' + C.a + '" stroke-width="3" stroke-dasharray="4 7"/></g></svg>';
  }
  gearsWrap.innerHTML = gearSvg(g1, "cncfx-g1") + gearSvg(g2, "cncfx-g2");
  doc.body.appendChild(gearsWrap);
  var g1el = gearsWrap.querySelector("#cncfx-g1 g"), g2el = gearsWrap.querySelector("#cncfx-g2 g");
  function rotateGears() {
    if (reduce) return;
    var deg = window.scrollY * 0.25;
    g1el.setAttribute("transform", "rotate(" + deg.toFixed(2) + ")");
    g2el.setAttribute("transform", "rotate(" + (-deg * (g1.t / g2.t) + 360 / g2.t / 2).toFixed(2) + ")");
  }

  /* ---------- Swarf sparks on click ---------- */
  if (!reduce) doc.addEventListener("pointerdown", function (e) {
    for (var i = 0; i < 9; i++) {
      var s = doc.createElement("span");
      s.className = "cncfx-chip";
      s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
      doc.body.appendChild(s);
      var ang = Math.random() * Math.PI * 2, dist = 18 + Math.random() * 34;
      var anim = s.animate([
        { transform: "translate(-50%,-50%) rotate(" + ang + "rad)", opacity: 1 },
        { transform: "translate(" + (Math.cos(ang) * dist - 2) + "px," + (Math.sin(ang) * dist + 14) + "px) rotate(" + (ang + 3) + "rad)", opacity: 0 }
      ], { duration: 520 + Math.random() * 260, easing: "cubic-bezier(.2,.7,.3,1)" });
      anim.onfinish = (function (el) { return function () { el.remove(); }; })(s);
    }
  }, { passive: true });

  /* ---------- DRO panel ---------- */
  var dro = doc.createElement("div");
  dro.id = "cncfx-dro";
  dro.setAttribute("aria-hidden", "true");
  dro.innerHTML = '<div class="h"><span><span class="led"></span>CNC · RUN</span><span id="cncfx-op">READY</span></div>' +
    '<div class="r"><span>X</span><span id="cncfx-x">0.000</span></div><div class="r"><span>Y</span><span id="cncfx-y">0.000</span></div>' +
    '<div class="r"><span>Z</span><span id="cncfx-z">5.000</span></div><div class="r"><span>F / S</span><span id="cncfx-fs">0 / 0</span></div>' +
    '<div class="g" id="cncfx-g">N0000 G21 G90 G17</div>';
  doc.body.appendChild(dro);
  setTimeout(function () { dro.classList.add("in"); }, 1200);
  var D = { x: dro.querySelector("#cncfx-x"), y: dro.querySelector("#cncfx-y"), z: dro.querySelector("#cncfx-z"), fs: dro.querySelector("#cncfx-fs"), g: dro.querySelector("#cncfx-g"), op: dro.querySelector("#cncfx-op") };

  /* ---------- Toolpath canvas ---------- */
  var cv = doc.createElement("canvas");
  cv.id = "cncfx-canvas";
  cv.setAttribute("aria-hidden", "true");
  doc.body.insertBefore(cv, doc.body.firstChild);
  var ctx = cv.getContext("2d");
  var trail = doc.createElement("canvas"), tctx = trail.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    [cv, trail].forEach(function (c) { c.width = W * DPR; c.height = H * DPR; });
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); tctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (job) job = null; // regenerate for the new size
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }

  // Each op returns {name, code, pts:[[x,y,mode]]}, mode: 1 = cut (G01/G02), 2 = drill
  var OPS = [
    function face(x, y, w, h) {
      var pts = [], step = 14, row = 0;
      for (var yy = y; yy <= y + h; yy += step, row++) {
        pts.push(row % 2 ? [x + w, yy, 1] : [x, yy, 1]);
        pts.push(row % 2 ? [x, yy, 1] : [x + w, yy, 1]);
      }
      return { name: "FACE MILL", code: "G01", pts: pts };
    },
    function pocket(x, y, w, h) {
      var cx = x + w / 2, cy = y + h / 2, R = Math.min(w, h) / 2, pts = [];
      for (var a = 0; a <= Math.PI * 2 * 5; a += 0.12) {
        var r = R * (a / (Math.PI * 2 * 5));
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1]);
      }
      for (a = 0; a <= Math.PI * 2 + 0.01; a += 0.1) pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R, 1]);
      return { name: "POCKET", code: "G02", pts: pts };
    },
    function contour(x, y, w, h) {
      var r = Math.min(w, h) * 0.22, pts = [];
      var corners = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
      corners.forEach(function (c) {
        for (var a = 0; a <= Math.PI / 2 + 0.01; a += 0.12) pts.push([c[0] + Math.cos(c[2] + a) * r, c[1] + Math.sin(c[2] + a) * r, 1]);
      });
      pts.push(pts[0].slice());
      return { name: "CONTOUR", code: "G41 G01", pts: pts };
    },
    function drill(x, y, w, h) {
      var pts = [], cols = 4, rows = 3;
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
        var ii = j % 2 ? cols - 1 - i : i;
        pts.push([x + (w / (cols - 1)) * ii, y + (h / (rows - 1)) * j, 2]);
      }
      return { name: "DRILL", code: "G81 R2 Z-8", pts: pts };
    },
    function gear(x, y, w, h) {
      var cx = x + w / 2, cy = y + h / 2, R = Math.min(w, h) / 2, t = 14, pts = [];
      for (var i = 0; i <= t; i++) {
        var a = (i / t) * Math.PI * 2, s = (Math.PI * 2) / t;
        [[R * 0.82, a], [R, a + s * 0.18], [R, a + s * 0.48], [R * 0.82, a + s * 0.66]].forEach(function (p) {
          pts.push([cx + Math.cos(p[1]) * p[0], cy + Math.sin(p[1]) * p[0], 1]);
        });
      }
      return { name: "GEAR PROFILE", code: "G01", pts: pts };
    }
  ];

  var job = null, opIndex = Math.floor(Math.random() * OPS.length);
  var tool = { x: 0, y: 0, mode: 0, z: 5 };
  var seg = 0, segT = 0, dwell = 0, line = 10;

  function newJob() {
    var w = Math.min(W * 0.32, rnd(180, 300)), h = Math.min(H * 0.32, rnd(120, 220));
    // keep the work away from the centre column where most text sits
    // on wide screens stay on the right, clear of the text column
    var side = W >= 1000 ? rnd(0.7, 0.93) : rnd(0.15, 0.85);
    var x = Math.min(W - w - 20, Math.max(20, W * side - w / 2));
    var y = rnd(H * 0.12, Math.max(H * 0.12 + 1, H - h - H * 0.12));
    var op = OPS[opIndex++ % OPS.length](x, y, w, h);
    // rapid (G00) in, then the operation
    op.pts.unshift([op.pts[0][0], op.pts[0][1], 0]);
    job = op; seg = 0; segT = 0;
    fadeTrail(0.45); // knock back the previous job's residue
    D.op.textContent = op.name;
  }

  function fmt(v) { var s = Math.abs(v).toFixed(3); return (v < 0 ? "-" : " ") + ("000" + s).slice(-7); }

  var last = 0, droTick = 0;
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (!job) newJob();

    // slowly fade the trail
    // fade in coarse steps (tiny per-frame alphas stall on 8-bit rounding)
    fadeT += dt;
    if (fadeT > 0.14) { fadeT = 0; fadeTrail(0.035); }

    if (dwell > 0) {
      dwell -= dt;
      tool.z = -8 * Math.sin(Math.max(0, dwell) / 0.5 * Math.PI);
    } else {
      var target = job.pts[seg];
      var mode = target[2];
      var speed = mode === 0 ? 900 : 150;
      var dx = target[0] - tool.x, dy = target[1] - tool.y, dist = Math.hypot(dx, dy);
      var stepLen = speed * dt;
      tool.mode = mode;
      tool.z = mode === 0 ? 5 : mode === 2 ? 1 : -2;
      if (dist <= stepLen) {
        drawCut(tool.x, tool.y, target[0], target[1], mode);
        tool.x = target[0]; tool.y = target[1];
        if (mode === 2) { dwell = 0.5; drillMark(tool.x, tool.y); }
        seg++; line += 10;
        if (seg >= job.pts.length) { job = null; }
      } else {
        var nx = tool.x + (dx / dist) * stepLen, ny = tool.y + (dy / dist) * stepLen;
        drawCut(tool.x, tool.y, nx, ny, mode);
        tool.x = nx; tool.y = ny;
      }
    }

    // compose
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(trail, 0, 0, W, H);
    // gantry lines
    ctx.strokeStyle = rgba(C.a, 0.06); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(tool.x + 0.5, 0); ctx.lineTo(tool.x + 0.5, H); ctx.moveTo(0, tool.y + 0.5); ctx.lineTo(W, tool.y + 0.5); ctx.stroke();
    // tool tip
    var cutting = tool.mode !== 0;
    var glow = ctx.createRadialGradient(tool.x, tool.y, 0, tool.x, tool.y, cutting ? 22 : 12);
    glow.addColorStop(0, rgba(C.b, cutting ? 0.55 : 0.25)); glow.addColorStop(1, rgba(C.b, 0));
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(tool.x, tool.y, cutting ? 22 : 12, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(C.b, 0.7); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(tool.x, tool.y, 5, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tool.x - 9, tool.y); ctx.lineTo(tool.x - 3, tool.y); ctx.moveTo(tool.x + 3, tool.y); ctx.lineTo(tool.x + 9, tool.y);
    ctx.moveTo(tool.x, tool.y - 9); ctx.lineTo(tool.x, tool.y - 3); ctx.moveTo(tool.x, tool.y + 3); ctx.lineTo(tool.x, tool.y + 9); ctx.stroke();
    if (cutting && tool.mode === 1 && Math.random() < 0.5) sparks.push({ x: tool.x, y: tool.y, vx: rnd(-60, 60), vy: rnd(-70, 20), life: rnd(0.25, 0.5) });
    for (var i = sparks.length - 1; i >= 0; i--) {
      var p = sparks[i]; p.life -= dt; if (p.life <= 0) { sparks.splice(i, 1); continue; }
      p.vy += 160 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.fillStyle = rgba(C.b, Math.min(0.8, p.life * 2)); ctx.fillRect(p.x, p.y, 1.6, 1.6);
    }

    // DRO update ~12 fps
    droTick += dt;
    if (droTick > 0.08) {
      droTick = 0;
      D.x.textContent = fmt(tool.x * 0.25);
      D.y.textContent = fmt((H - tool.y) * 0.25);
      D.z.textContent = fmt(tool.z);
      D.fs.textContent = tool.mode === 0 ? "RAPID / 8000" : (dwell > 0 ? "120 / 3500" : "1200 / 8000");
      var code = tool.mode === 0 ? "G00" : job ? job.code : "G01";
      D.g.textContent = "N" + ("0000" + (line % 100000)).slice(-4) + " " + code + " X" + (tool.x * 0.25).toFixed(2) + " Y" + ((H - tool.y) * 0.25).toFixed(2);
    }
    requestAnimationFrame(frame);
  }
  var sparks = [];

  function fadeTrail(a) {
    tctx.globalCompositeOperation = "destination-out";
    tctx.fillStyle = "rgba(0,0,0," + a + ")";
    tctx.fillRect(0, 0, W, H);
    tctx.globalCompositeOperation = "source-over";
  }
  var fadeT = 0;

  function drawCut(x1, y1, x2, y2, mode) {
    if (mode === 0) {
      tctx.setLineDash([3, 6]); tctx.strokeStyle = rgba(C.a, 0.14); tctx.lineWidth = 1;
    } else {
      tctx.setLineDash([]); tctx.strokeStyle = rgba(C.a, 0.26); tctx.lineWidth = 1.8;
      tctx.lineCap = "round";
    }
    tctx.beginPath(); tctx.moveTo(x1, y1); tctx.lineTo(x2, y2); tctx.stroke();
    tctx.setLineDash([]);
  }
  function drillMark(x, y) {
    tctx.strokeStyle = rgba(C.a, 0.4); tctx.lineWidth = 1.5;
    tctx.beginPath(); tctx.arc(x, y, 5, 0, 7); tctx.stroke();
    tctx.fillStyle = rgba(C.a, 0.15); tctx.fill();
  }

  // Reduced motion: draw a single static, finished toolpath once and stop.
  function staticDraw() {
    newJob();
    var p = job.pts, prev = p[0];
    for (var i = 1; i < p.length; i++) { drawCut(prev[0], prev[1], p[i][0], p[i][1], p[i][2] === 2 ? 1 : p[i][2]); prev = p[i]; }
    ctx.clearRect(0, 0, W, H); ctx.drawImage(trail, 0, 0, W, H);
    D.op.textContent = "IDLE";
  }

  var running = false;
  function start() {
    if (running || reduce) return;
    running = true; last = 0; requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  resize();
  tool.x = W * 0.85; tool.y = H * 0.2;
  window.addEventListener("resize", function () { resize(); if (reduce) staticDraw(); });
  doc.addEventListener("visibilitychange", function () { doc.hidden ? stop() : start(); });
  // pick up palette changes (theme vars are set by the app bundle)
  setTimeout(function () { readColors(); paintCss(); }, 1500);

  if (reduce) staticDraw(); else start();
  onScroll();
})();

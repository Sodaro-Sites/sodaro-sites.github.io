/* Sodaro Sites — The Works: every demo on the page */
(function () {
  "use strict";
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Run something only while its element is on screen */
  function watch(el, onChange) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { onChange(true); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { onChange(e.isIntersecting); }); }, { threshold: 0.25 }).observe(el);
  }
  function countTo(el, to, fmt, ms) {
    if (RM) { el.textContent = fmt(to); return; }
    var from = el._v || 0, t0 = performance.now();
    cancelAnimationFrame(el._raf);
    (function step(t) {
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3), v = from + (to - from) * e;
      el._v = v; el.textContent = fmt(v);
      if (k < 1) el._raf = requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Hero: constellation that follows your finger or mouse ---------- */
  (function () {
    var hero = $(".wk-hero"), cv = hero && $("canvas", hero);
    if (!cv) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, pts = [], on = false, raf = 0, px = -999, py = -999;
    function size() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(26, Math.min(90, Math.round(W * H / 13000)));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        dx = a.x - px; dy = a.y - py; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 150 && d > 0.1) { a.vx += dx / d * 0.06; a.vy += dy / d * 0.06; }
        a.vx *= 0.985; a.vy *= 0.985;
        if (Math.abs(a.vx) < 0.08) a.vx += (Math.random() - .5) * 0.03;
        if (Math.abs(a.vy) < 0.08) a.vy += (Math.random() - .5) * 0.03;
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        a.x = Math.max(0, Math.min(W, a.x)); a.y = Math.max(0, Math.min(H, a.y));
      }
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        for (j = i + 1; j < pts.length; j++) {
          b = pts[j]; dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
          if (d < 13000) { ctx.strokeStyle = "rgba(90,150,255," + (0.32 * (1 - d / 13000)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        dx = a.x - px; dy = a.y - py; d = dx * dx + dy * dy;
        if (d < 32000) { ctx.strokeStyle = "rgba(39,208,245," + (0.55 * (1 - d / 32000)) + ")"; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(px, py); ctx.stroke(); }
        ctx.fillStyle = "rgba(190,215,255,.9)"; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 6.3); ctx.fill();
      }
      if (on && !RM) raf = requestAnimationFrame(draw);
    }
    function move(e) { var r = hero.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerdown", move, { passive: true });
    hero.addEventListener("pointerleave", function () { px = py = -999; });
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { size(); if (RM) draw(); }, 150); });
    size();
    watch(hero, function (v) { on = v; cancelAnimationFrame(raf); if (v) draw(); });
  })();

  /* ---------- Hero: the word that rewrites itself ---------- */
  (function () {
    var el = $("#wkWord"); if (!el || RM) return;
    var words = ["roofers", "landscapers", "barbers", "restaurants", "contractors", "power washers", "salons", "plumbers"], i = 0, chars = "abcdefghijklmnopqrstuvwxyz";
    setInterval(function () {
      i = (i + 1) % words.length; var to = words[i], f = 0, n = 14;
      var t = setInterval(function () {
        f++; var out = "";
        for (var c = 0; c < to.length; c++) out += (c < to.length * f / n || to[c] === " ") ? to[c] : chars[Math.floor(Math.random() * 26)];
        el.textContent = out; if (f >= n) clearInterval(t);
      }, 40);
    }, 2400);
  })();

  /* ---------- 01 Before / after ---------- */
  (function () {
    var ba = $(".ba"); if (!ba) return;
    function scene(dirty) {
      var id = dirty ? "d" : "c", s = '<svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
        '<pattern id="sd' + id + '" width="480" height="22" patternUnits="userSpaceOnUse"><rect width="480" height="22" fill="#eef2f5"/><rect y="20" width="480" height="2" fill="#cfd8df"/></pattern>' +
        '<pattern id="pv' + id + '" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="#d3d6da"/><path d="M0 0H80M0 20H80M0 0V20M40 20V40" stroke="#b3b8bf" stroke-width="2"/></pattern>' +
        '<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018 .05" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .22  0 0 0 0 .25  0 0 0 0 .12  0 0 0 2.4 -.75"/></filter></defs>' +
        '<rect width="480" height="210" fill="url(#sd' + id + ')"/>' +
        '<rect x="56" y="48" width="120" height="96" rx="4" fill="#a9d6f7" stroke="#fff" stroke-width="9"/><path d="M116 48V144M56 96H176" stroke="#fff" stroke-width="6"/>' +
        '<rect x="296" y="42" width="92" height="168" rx="4" fill="#1f4fff"/><rect x="308" y="56" width="68" height="60" rx="3" fill="#3a66ff"/><circle cx="374" cy="134" r="5" fill="#ffd34d"/>' +
        '<rect y="210" width="480" height="110" fill="url(#pv' + id + ')"/>' +
        '<rect x="206" y="176" width="44" height="36" rx="4" fill="#b5651d"/><circle cx="228" cy="158" r="26" fill="#2e9e5b"/><circle cx="212" cy="168" r="16" fill="#37b56a"/>';
      if (dirty) s += '<rect width="480" height="320" fill="#4a4426" opacity=".34"/><rect width="480" height="320" filter="url(#gr)"/><rect y="200" width="480" height="120" fill="#2f331a" opacity=".3"/>';
      else s += '<g fill="#fff"><path d="M250 70l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M420 240l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M90 250l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>';
      return s + "</svg>";
    }
    $(".ba-after", ba).innerHTML = scene(false);
    $(".ba-before", ba).innerHTML = scene(true);
    var inp = $("input", ba), touched = false;
    function set(v) { ba.style.setProperty("--p", v + "%"); }
    inp.addEventListener("input", function () { touched = true; set(inp.value); });
    watch(ba, function (v) {
      if (!v || touched || RM || ba._hinted) return; ba._hinted = true;
      var t0 = performance.now();
      (function nudge(t) { if (touched) return; var k = (t - t0) / 1600; if (k > 1) { set(50); return; } set(50 + Math.sin(k * Math.PI * 2) * 22); requestAnimationFrame(nudge); })(t0);
    });
  })();

  /* ---------- 02 Tilt card ---------- */
  (function () {
    var box = $(".tilt"), card = box && $(".tilt-card", box); if (!card) return;
    function at(e) {
      var r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
      card.style.setProperty("--ry", ((x - .5) * 34).toFixed(1) + "deg");
      card.style.setProperty("--rx", ((.5 - y) * 26).toFixed(1) + "deg");
      card.style.setProperty("--gx", (x * 100).toFixed(0) + "%"); card.style.setProperty("--gy", (y * 100).toFixed(0) + "%");
    }
    function rest() { box.classList.remove("live"); card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); idle = true; }
    var idle = true, seen = false, t = 0;
    box.addEventListener("pointermove", function (e) { idle = false; box.classList.add("live"); at(e); }, { passive: true });
    box.addEventListener("pointerdown", function (e) { idle = false; box.classList.add("live"); at(e); }, { passive: true });
    box.addEventListener("pointerleave", rest); box.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") rest(); }); box.addEventListener("pointercancel", rest);
    watch(box, function (v) { seen = v; });
    if (!RM) (function float() {
      if (idle && seen) { t += 0.02; box.classList.add("live"); card.style.setProperty("--ry", (Math.sin(t) * 13).toFixed(1) + "deg"); card.style.setProperty("--rx", (Math.cos(t * .8) * 8).toFixed(1) + "deg"); card.style.setProperty("--gx", (50 + Math.sin(t) * 40).toFixed(0) + "%"); card.style.setProperty("--gy", "20%"); }
      requestAnimationFrame(float);
    })();
  })();

  /* ---------- 03 Instant quote ---------- */
  (function () {
    var qt = $(".qt"); if (!qt) return;
    var chips = $$(".qt-chips button", qt), range = $("#qtRange"), size = $("#qtSize"), seal = $("#qtSeal"), price = $("#qtPrice"), rate = 0.28;
    function money(v) { return "$" + Math.round(v).toLocaleString("en-US"); }
    function calc() {
      size.textContent = Number(range.value).toLocaleString("en-US") + " sq ft";
      countTo(price, Math.max(149, range.value * rate) + (seal.checked ? 120 : 0), money, 450);
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { chips.forEach(function (c) { c.setAttribute("aria-checked", c === b ? "true" : "false"); }); rate = parseFloat(b.dataset.rate); calc(); }); });
    range.addEventListener("input", calc); seal.addEventListener("change", calc);
    price._v = 0; calc();
  })();

  /* ---------- 04 Counters ---------- */
  (function () {
    var stage = $("#wkCount"); if (!stage) return;
    var items = $$(".ct", stage);
    function run() {
      items.forEach(function (c) {
        var b = $("b", c), ring = $(".v", c), to = parseFloat(c.dataset.to), dec = c.dataset.dec ? 1 : 0, suf = c.dataset.suf || "";
        b._v = 0; ring.style.transition = "none"; ring.style.strokeDashoffset = 289; ring.getBoundingClientRect(); ring.style.transition = "";
        ring.style.strokeDashoffset = 289 * (1 - parseFloat(c.dataset.fill));
        countTo(b, to, function (v) { return (dec ? v.toFixed(1) : Math.round(v).toLocaleString("en-US")) + suf; }, 1600);
      });
    }
    var done = false; watch(stage, function (v) { if (v && !done) { done = true; run(); } });
    $(".wk-replay", stage).addEventListener("click", run);
  })();

  /* ---------- 05 Magnetic button + confetti ---------- */
  (function () {
    var stage = $(".boom"), btn = stage && $(".mag", stage), cv = stage && $("canvas", stage); if (!btn) return;
    var ctx = cv.getContext("2d"), bits = [], raf = 0, label = btn.textContent, colors = ["#2f6bff", "#27d0f5", "#ffffff", "#ffd34d", "#7aa5ff"];
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !RM) {
      stage.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.sqrt(dx * dx + dy * dy);
        btn.style.translate = d < 190 ? (dx * .32).toFixed(1) + "px " + (dy * .32).toFixed(1) + "px" : "0 0";
      });
      stage.addEventListener("pointerleave", function () { btn.style.translate = "0 0"; });
    }
    function tick() {
      var r = stage.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
      bits = bits.filter(function (p) { return p.y < r.height + 30 && p.life > 0; });
      bits.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 30); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (bits.length) raf = requestAnimationFrame(tick);
    }
    btn.addEventListener("click", function () {
      btn.textContent = "Booked. Nice."; clearTimeout(btn._t); btn._t = setTimeout(function () { btn.textContent = label; }, 1800);
      if (RM) return;
      var r = stage.getBoundingClientRect(), b = btn.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var ox = b.left - r.left + b.width / 2, oy = b.top - r.top + b.height / 2;
      for (var i = 0; i < 110; i++) { var a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 9; bits.push({ x: ox, y: oy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5, w: 5 + Math.random() * 7, h: 3 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: colors[i % colors.length], life: 90 + Math.random() * 50 }); }
      cancelAnimationFrame(raf); tick();
    });
  })();

  /* ---------- 06 Booking ---------- */
  (function () {
    var bk = $(".bk"); if (!bk) return;
    var days = $(".bk-days", bk), slots = $(".bk-slots", bk), go = $(".bk-go", bk), done = $(".bk-done"), day = "", slot = "";
    var d = new Date(), made = 0;
    while (made < 5) {
      d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue;
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.dataset.v = d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
      b.innerHTML = d.toLocaleDateString("en-US", { weekday: "short" }) + "<b>" + d.getDate() + "</b>"; days.appendChild(b); made++;
    }
    ["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM"].forEach(function (s) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.dataset.v = s; b.textContent = s; slots.appendChild(b); });
    function pick(group, btn) { $$("button", group).forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); }); }
    days.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; pick(days, b); day = b.dataset.v; sync(); });
    slots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; pick(slots, b); slot = b.dataset.v; sync(); });
    function sync() { go.disabled = !(day && slot); go.textContent = day && slot ? "Book " + day.split(",")[0] + " at " + slot : "Pick a day and time"; }
    go.addEventListener("click", function () { $("strong", done).textContent = "You're booked."; $("span", done).textContent = day + " at " + slot + ". This is a demo, so nothing was sent."; done.classList.add("on"); $("button", done).focus(); });
    $("button", done).addEventListener("click", function () { done.classList.remove("on"); day = slot = ""; pick(days, null); pick(slots, null); sync(); });
    sync();
  })();

  /* ---------- 07 Spotlight grid ---------- */
  (function () {
    var grid = $(".spot"); if (!grid) return;
    var tiles = $$("div", grid), idle = true, seen = false, t = 0;
    function light(cx, cy) { tiles.forEach(function (el) { var r = el.getBoundingClientRect(); el.style.setProperty("--x", (cx - r.left) + "px"); el.style.setProperty("--y", (cy - r.top) + "px"); }); }
    function mv(e) { idle = false; light(e.clientX, e.clientY); }
    grid.addEventListener("pointermove", mv, { passive: true }); grid.addEventListener("pointerdown", mv, { passive: true });
    grid.addEventListener("pointerleave", function () { idle = true; });
    watch(grid, function (v) { seen = v; });
    if (!RM) (function loop() {
      if (idle && seen) { t += 0.018; var r = grid.getBoundingClientRect(); light(r.left + r.width * (.5 + Math.sin(t) * .5), r.top + r.height * (.5 + Math.sin(t * 1.7) * .45)); }
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------- 08 3D gallery you can spin ---------- */
  (function () {
    var box = $(".spin"), ring = box && $(".spin-ring", box); if (!ring) return;
    var cards = $$("div", ring), n = cards.length, a = 0, v = RM ? 0 : 0.25, drag = false, lx = 0, seen = false;
    var hues = [[222, 70], [196, 80], [262, 60], [160, 60], [28, 85], [340, 70], [205, 75]];
    cards.forEach(function (c, i) { c.style.transform = "rotateY(" + (360 / n * i) + "deg) translateZ(190px)"; var h = hues[i % hues.length]; c.style.background = "linear-gradient(160deg,hsl(" + h[0] + " " + h[1] + "% 58%),hsl(" + (h[0] + 24) + " " + h[1] + "% 30%))"; });
    box.addEventListener("pointerdown", function (e) { drag = true; lx = e.clientX; v = 0; try { box.setPointerCapture(e.pointerId); } catch (x) {} });
    box.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - lx; lx = e.clientX; v = dx * 0.45; a += v; ring.style.setProperty("--a", a + "deg"); });
    function end() { drag = false; }
    box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") v = -4; if (e.key === "ArrowRight") v = 4; });
    watch(box, function (s) { seen = s; });
    (function loop() {
      if (!drag && seen) { if (Math.abs(v) > 0.25) v *= 0.95; else if (!RM) v += (0.25 * (v < 0 ? -1 : 1) - v) * 0.05; else v = 0; a += v; ring.style.setProperty("--a", a + "deg"); }
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------- 09 Light / dark switch ---------- */
  (function () {
    var th = $(".th"), tog = th && $(".th-tog", th); if (!tog) return;
    tog.addEventListener("click", function () { var d = th.classList.toggle("dark"); tog.setAttribute("aria-pressed", d ? "true" : "false"); });
  })();

  /* ---------- 10 Reviews ---------- */
  (function () {
    var track = $(".rv-track"); if (!track) return;
    var stage = track.closest(".wk-stage"), cards = $$(".rv-card", track), dots = $$(".rv-dots i", stage);
    watch(stage, function (v) { if (v) stage.classList.add("on"); });
    track.addEventListener("scroll", function () {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      dots.forEach(function (d, i) { d.classList.toggle("on", i === best); });
    }, { passive: true });
  })();

  /* ---------- 11 Chat ---------- */
  (function () {
    var chat = $(".chat"); if (!chat) return;
    var log = $(".chat-log", chat), qs = $$(".chat-qs button", chat);
    function add(cls, html) { var p = document.createElement("p"); p.className = cls; p.innerHTML = html; log.appendChild(p); log.scrollTop = log.scrollHeight; return p; }
    qs.forEach(function (b) {
      b.addEventListener("click", function () {
        qs.forEach(function (x) { x.disabled = true; });
        add("u", b.textContent);
        var typing = add("b", '<span class="chat-typing"><i></i><i></i><i></i></span>');
        setTimeout(function () { typing.textContent = b.dataset.a; log.scrollTop = log.scrollHeight; qs.forEach(function (x) { x.disabled = false; }); }, RM ? 0 : 1100);
      });
    });
  })();
})();

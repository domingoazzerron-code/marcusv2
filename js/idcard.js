/* Team ID cards stacked on one lanyard. Tap the card (or a name) to bring the next one forward.
   The lanyard is a damped pendulum; with "reduce motion" it hangs still. */
(function () {
  "use strict";
  var root = document.querySelector(".idc");
  if (!root) return;
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var deck = [].slice.call(root.querySelectorAll(".idc-card")), tabs = [].slice.call(root.querySelectorAll(".idc-tabs button"));
  var bio = root.querySelector(".idc-bio"), front = 0;
  root.classList.add("idc-js");
  function show(i) {
    var old = front; front = (i + deck.length) % deck.length;
    deck.forEach(function (c, k) {
      c.setAttribute("data-pos", (k - front + deck.length) % deck.length);
      c.setAttribute("aria-hidden", k === front ? "false" : "true");
      c.classList.remove("idc-out");
    });
    if (old !== front && !reduce) { void deck[old].offsetWidth; deck[old].classList.add("idc-out"); }
    tabs.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === front)); });
    bio.textContent = deck[front].querySelector(".idc-txt").textContent;
  }
  show(0);
  var els = [root.querySelector(".idc-hang")];
  tabs.forEach(function (b, k) { b.addEventListener("click", function () { if (k === front) return; show(k); kick(); }); });
  root.querySelector(".idc-stack").addEventListener("click", function () { if (!cards[0].moved) { show(front + 1); kick(); } });
  function kick() { if (!reduce) { cards[0].v += cards[0].a > 0 ? -16 : 16; wake(); } }
  var MAX = 9, K = 14, DAMP = 1.6, raf = 0, last = 0;
  var cards = els.map(function (el) { return { el: el, a: 0, v: 0, seen: false, vis: false, drag: false, moved: false }; });
  function clamp(v, m) { return Math.max(-m, Math.min(m, v)); }
  function draw(c) { c.el.style.transform = c.a ? "rotate(" + c.a.toFixed(3) + "deg)" : ""; }
  function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(step); } }
  function step(t) {
    var dt = last ? Math.min(.032, (t - last) / 1000) : .016, busy = false;
    last = t; raf = 0;
    cards.forEach(function (c) {
      if (c.drag) return;
      c.v += (-K * c.a - DAMP * c.v) * dt;
      c.a = clamp(c.a + c.v * dt, MAX);
      if (Math.abs(c.a) < .04 && Math.abs(c.v) < .15) { c.a = 0; c.v = 0; } else busy = true;
      draw(c);
    });
    if (busy) raf = requestAnimationFrame(step);
  }
  if (reduce || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      cards.forEach(function (c, i) {
        if (c.el !== e.target) return;
        c.vis = e.isIntersecting;
        if (c.vis && !c.seen) { c.seen = true; setTimeout(function () { c.a = i % 2 ? -8 : 8; wake(); }, i * 140); }
      });
    });
  }, { threshold: .2 });
  var y = scrollY;
  addEventListener("scroll", function () {
    var d = clamp(scrollY - y, 40); y = scrollY;
    var hit = false;
    cards.forEach(function (c, i) { if (c.vis && !c.drag) { c.v = clamp(c.v + d * (i % 2 ? -.05 : .05), 16); hit = true; } });
    if (hit) wake();
  }, { passive: true });
  cards.forEach(function (c) {
    var sx = 0, sa = 0, id = null;
    io.observe(c.el);
    c.el.addEventListener("pointerdown", function (e) {
      if (e.button > 0) return;
      id = e.pointerId; sx = e.clientX; sa = c.a; c.moved = false;
    });
    c.el.addEventListener("pointermove", function (e) {
      if (e.pointerId !== id) return;
      var dx = e.clientX - sx;
      if (!c.moved) {
        if (Math.abs(dx) < 6) return;
        c.moved = c.drag = true;
        try { c.el.setPointerCapture(id); } catch (_) {}
      }
      c.a = clamp(sa - dx / 14, MAX); c.v = 0; draw(c);
    });
    function end(e) {
      if (e.pointerId !== id) return;
      id = null;
      c.drag = false; wake();
    }
    c.el.addEventListener("pointerup", end);
    c.el.addEventListener("pointercancel", end);
  });
})();

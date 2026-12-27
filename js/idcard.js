/* Lanyard swing: each card is a damped pendulum. It swings in once, on tap, on drag and a little on scroll.
   With "reduce motion" the cards hang still. */
(function () {
  "use strict";
  var els = [].slice.call(document.querySelectorAll(".idc-hang"));
  if (!els.length || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  var MAX = 11, K = 14, DAMP = 1.6, raf = 0, last = 0;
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
      if (e.type === "pointerup" && !c.moved) c.v += c.a > 0 ? -28 : 28;
      c.drag = false; wake();
    }
    c.el.addEventListener("pointerup", end);
    c.el.addEventListener("pointercancel", end);
  });
})();

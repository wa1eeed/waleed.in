'use strict';
/* Living layer (preview): pointer lean + wake-on-scroll. Own code,
   principles only. Project stack cards are never touched. */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;
  // Wake sections once when they enter (terminal, empty state)
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('alive'); io.unobserve(e.target); } });
  }, { threshold: 0.25 });
  document.querySelectorAll('.term,.empty-state').forEach(function (el) {
    el.querySelectorAll('.term-line').forEach(function (l, i) { l.style.setProperty('--i', i); });
    if (reduced) el.classList.add('alive'); else io.observe(el);
  });
  if (reduced || !fine) return;
  // Engine tiles lean toward pointer, light follows
  document.querySelectorAll('.engine-tile').forEach(function (tile) {
    tile.addEventListener('pointermove', function (e) {
      var r = tile.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tile.style.setProperty('--ry', ((x - .5) * 4).toFixed(2) + 'deg');
      tile.style.setProperty('--rx', ((.5 - y) * 4).toFixed(2) + 'deg');
      tile.style.setProperty('--mx', (x * 100) + '%');
      tile.style.setProperty('--my', (y * 100) + '%');
    });
    tile.addEventListener('pointerleave', function () {
      tile.style.setProperty('--rx', '0deg'); tile.style.setProperty('--ry', '0deg');
    });
  });
  // Hero globe leans a few px toward pointer (spring-ish via CSS transition on wrap parent)
  var wrap = document.getElementById('globeWrap');
  if (wrap) addEventListener('pointermove', function (e) {
    wrap.style.setProperty('--gx', ((e.clientX / innerWidth - .5) * 10).toFixed(1) + 'px');
    wrap.style.setProperty('--gy', ((e.clientY / innerHeight - .5) * 8).toFixed(1) + 'px');
  }, { passive: true });
})();

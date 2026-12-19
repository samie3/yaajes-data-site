(function () {
  // Sticky mobile CTA: hide while the hero buttons or the final CTA are on screen.
  var bar = document.getElementById('stickybar');
  if (bar && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.hero .cta, .final, .buybox');
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
      bar.classList.toggle('is-hidden', visible.size > 0);
    });
    targets.forEach(function (t) { io.observe(t); });
  }
  // FAQ: keep one answer open at a time (details works without JS).
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();

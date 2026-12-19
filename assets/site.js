(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Demo: video first; if autoplay is blocked (e.g. low-power mode) fall back to the animated WebP.
  var v = document.getElementById('demo');
  if (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
    else {
      var p = v.play && v.play();
      if (p && p.catch) p.catch(function () {
        var img = new Image();
        img.src = 'assets/media/demo.webp'; img.width = 960; img.height = 602;
        img.alt = v.getAttribute('aria-label') || ''; img.className = 'demo';
        v.parentNode.replaceChild(img, v);
      });
    }
  }

  // Sticky mobile buy bar: hidden while the hero buttons, the offer card or the final CTA are on screen.
  var bar = document.getElementById('stickybar');
  if (bar && 'IntersectionObserver' in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
      bar.classList.toggle('is-hidden', seen.size > 0);
    });
    document.querySelectorAll('.hero .cta, .deal, .final').forEach(function (t) { io.observe(t); });
  }

  // Swipe rows: arrow buttons (RTL: "next" moves left).
  document.querySelectorAll('.arw').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-for') || (b.parentNode.getAttribute('data-for'));
      var t = document.getElementById(id); if (!t) return;
      var first = t.firstElementChild; var step = first ? first.getBoundingClientRect().width + 16 : t.clientWidth;
      var rtl = getComputedStyle(t).direction === 'rtl';
      var dir = b.getAttribute('data-dir') === 'next' ? 1 : -1;
      t.scrollBy({ left: (rtl ? -dir : dir) * step, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // Screenshot slider dots.
  var track = document.getElementById('shotTrack');
  if (track) {
    var dots = document.querySelectorAll('.dots .dot');
    var slides = track.querySelectorAll('.slide');
    dots.forEach(function (d, i) {
      d.addEventListener('click', function (ev) {
        ev.preventDefault();
        var s = slides[i];
        track.scrollBy({ left: s.getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    if ('IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.intersectionRatio > 0.6) {
            var i = +e.target.getAttribute('data-i');
            dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
          }
        });
      }, { root: track, threshold: [0.6] });
      slides.forEach(function (s) { so.observe(s); });
    }
  }

  // FAQ: one answer open at a time (details works without JS).
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();

/* Scroll reveal for the "unified" section.
   Items are only hidden once this script runs, so if it fails they stay visible. */
(function () {
  var section = document.getElementById('unified');
  if (!section || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var items = section.querySelectorAll('.unified-card, .unified-info');

  // small stagger inside each row: 0s, .12s, .24s
  section.querySelectorAll('.unified-row').forEach(function (row) {
    row.querySelectorAll('.unified-card, .unified-info').forEach(function (el, i) {
      el.style.setProperty('--d', (i * 0.12) + 's');
    });
  });

  function reveal(el) {
    el.classList.add('is-visible');
    // after the slide-in finishes, restore normal hover behaviour
    setTimeout(function () { el.classList.add('is-done'); }, 1100);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });

  section.classList.add('is-anim');
  items.forEach(function (el) { io.observe(el); });

  // safety net: never leave anything hidden that is already on screen
  setTimeout(function () {
    items.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      var b = el.getBoundingClientRect();
      if (b.top < window.innerHeight) reveal(el);
    });
  }, 1500);
})();
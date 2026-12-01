/** SANJIVANI - Motion Plus. Safe to remove with css/motion-plus.css */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('x-ready');

  /* Which elements animate in, and from which direction */
  var map = [
    ['.about-grid > *:last-child', 'x-right'],
    ['.about-value-item', 'x-left', 120],
    ['.doctor-profile-card', 'x-zoom'],
    ['.free-camp-banner', 'x-zoom'],
    ['.contact-info-card', 'x-left'],
    ['.appointment-form-card', 'x-right'],
    ['.faq-item', 'x-up', 90],
    ['.footer-top-grid > *', 'x-up', 120],
    ['.process-step-card', 'x-up', 100]
  ];
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('x-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  map.forEach(function (m) {
    document.querySelectorAll(m[0]).forEach(function (el, i) {
      if (el.classList.contains('m-item') || el.classList.contains('x-up')) return;
      el.classList.add(m[1]);
      if (m[2]) el.style.setProperty('--xd', (i * m[2]) + 'ms');
      io.observe(el);
    });
  });
  document.querySelectorAll('.section-header-center, .gold-leaf-divider').forEach(function (el) { io.observe(el); });

  /* Tap ripple on buttons */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b) return;
    var r = b.getBoundingClientRect();
    var s = document.createElement('span');
    s.className = 'x-ripple';
    s.style.left = (e.clientX - r.left) + 'px';
    s.style.top = (e.clientY - r.top) + 'px';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  }, { passive: true });

  /* Tap wiggle on treatment icons (phones have no hover) */
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.treatment-card');
    if (!c) return;
    c.classList.remove('x-tap'); void c.offsetWidth; c.classList.add('x-tap');
  });
})();

/**
 * SANJIVANI - Motion & Premium Effects
 * Plain JS. Safe to remove: delete this file and its <script> tag.
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.documentElement.classList.add('m-ready');

  /* 1. Gold scroll-progress bar */
  var bar = document.createElement('div');
  bar.className = 'm-progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span></span>';
  document.body.appendChild(bar);
  var barFill = bar.firstChild;

  /* 2. Floating leaves in the hero */
  var hero = document.getElementById('section-hero');
  if (hero && !reduce) {
    for (var i = 0; i < 8; i++) {
      var leaf = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      leaf.setAttribute('class', 'm-leaf');
      leaf.setAttribute('aria-hidden', 'true');
      leaf.innerHTML = '<use href="#icon-leaf"></use>';
      var size = 22 + Math.round(Math.random() * 34);
      leaf.style.cssText = 'left:' + Math.round(Math.random() * 96) + '%;' +
        'width:' + size + 'px;height:' + size + 'px;' +
        'animation-duration:' + (16 + Math.round(Math.random() * 16)) + 's;' +
        'animation-delay:-' + Math.round(Math.random() * 24) + 's;';
      hero.appendChild(leaf);
    }
  }

  /* 3. Conditions marquee under the trust strip */
  var trust = document.getElementById('section-trust-strip');
  if (trust) {
    var items = [
      'Thyroid · થાઇરોઇડ · थायरॉइड',
      'Diabetes · ડાયાબિટીસ · मधुमेह',
      'PCOS · પી.સી.ઓ.એસ. · पीसीओएस',
      'Infertility · વંધ્યત્વ · बांझपन',
      'Digestive Care · પેટના રોગો · पाचन रोग',
      'Joint & Spine · સાંધાના દુખાવા · जोड़ों का दर्द',
      'Panchkarma · પંચકર્મ · पंचकर्म',
      'Agnikarma · અગ્નિકર્મ · अग्निकर्म',
      'Weight Care · મેદસ્વિતા · मोटापा'
    ];
    var row = items.map(function (t) {
      return '<span class="m-marquee-item"><svg class="m-marquee-leaf"><use href="#icon-leaf"></use></svg>' + t + '</span>';
    }).join('');
    var m = document.createElement('div');
    m.className = 'm-marquee';
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div class="m-marquee-track">' + row + row + '</div>';
    trust.parentNode.insertBefore(m, trust.nextSibling);
  }

  /* 4. Staggered entrance for grids + image mask reveals */
  if (!reduce && 'IntersectionObserver' in window) {
    var grids = ['.treatments-grid', '.process-grid', '.pk-timeline-track', '.gallery-grid', '.trust-band-grid'];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var kids = en.target.m_kids || [en.target];
        kids.forEach(function (k, idx) {
          k.style.setProperty('--d', (idx * 90) + 'ms');
          k.classList.add('m-in');
        });
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    grids.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (grid) {
        var kids = Array.prototype.slice.call(grid.children);
        if (!kids.length) return;
        kids.forEach(function (k) { k.classList.add('m-item'); });
        grid.m_kids = kids;
        io.observe(grid);
      });
    });

    document.querySelectorAll('.about-arch-frame, .doctor-profile-card').forEach(function (el) {
      el.classList.add('m-mask');
      var holder = el.parentNode;           /* observe the parent: clipped elements never report as visible */
      holder.m_kids = [el];
      io.observe(holder);
    });
  }

  /* 5. Spotlight glow that follows the mouse on cards (desktop only) */
  if (fine && !reduce) {
    document.addEventListener('mousemove', function (e) {
      var card = e.target.closest && e.target.closest('.treatment-card, .process-step-card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* 6. Scroll: progress bar + gentle hero parallax */
  var heroImg = document.querySelector('.hero-arch-img');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    barFill.style.transform = 'scaleX(' + p + ')';
    if (heroImg && !reduce && window.scrollY < window.innerHeight * 1.2) {
      heroImg.style.transform = 'translate3d(0,' + Math.round(window.scrollY * 0.07) + 'px,0) scale(1.1)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();

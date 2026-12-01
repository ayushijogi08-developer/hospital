/**
 * SANJIVANI - UX helpers
 * 1) "Consult" on a treatment card pre-selects that condition in the form
 * 2) "Open now / Closed" badge in the hero
 * 3) Back-to-top button
 */
(function () {
  'use strict';
  var doc = document;

  /* ---------- 1. Consult -> preselect condition ---------- */
  var CONDITION = { 1: 'thyroid', 2: 'diabetes', 3: 'obesity', 4: 'pcos', 5: 'infertility',
                    6: 'womens', 7: 'digestive', 8: 'joints', 9: 'agnikarma', 10: 'white_patch' };
  doc.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('.treatment-consult-link');
    if (!link) return;
    var card = link.closest('.treatment-card');
    var title = card && card.querySelector('[data-i18n^="spec_"][data-i18n$="_title"]');
    var m = title && /spec_(\d+)_title/.exec(title.getAttribute('data-i18n'));
    var select = doc.getElementById('field-treatment');
    if (m && select && CONDITION[m[1]]) {
      select.value = CONDITION[m[1]];
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });

  /* ---------- 2. Open now badge ---------- */
  /* EDIT HERE if the OPD timings change (24-hour clock: [startHour, startMin, endHour, endMin]) */
  var OPEN_DAYS = [1, 2, 3, 4, 5, 6];                 /* 0 = Sunday ... 6 = Saturday */
  var SLOTS = [[9, 0, 13, 0], [16, 0, 20, 0]];

  var T = {
    en: { open: function (t) { return 'Open now · until ' + t; },
          closed: function (w) { return 'Closed now · opens ' + w; },
          today: 'today', tomorrow: 'tomorrow',
          days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    hi: { open: function (t) { return 'अभी खुला है · ' + t + ' तक'; },
          closed: function (w) { return 'अभी बंद · ' + w + ' खुलेगा'; },
          today: 'आज', tomorrow: 'कल',
          days: ['रविवार को', 'सोमवार को', 'मंगलवार को', 'बुधवार को', 'गुरुवार को', 'शुक्रवार को', 'शनिवार को'] },
    gu: { open: function (t) { return 'હમણાં ખુલ્લું છે · ' + t + ' સુધી'; },
          closed: function (w) { return 'હમણાં બંધ · ' + w + ' ખુલશે'; },
          today: 'આજે', tomorrow: 'કાલે',
          days: ['રવિવારે', 'સોમવારે', 'મંગળવારે', 'બુધવારે', 'ગુરુવારે', 'શુક્રવારે', 'શનિવારે'] }
  };

  function fmt(h, m) {
    var ap = h >= 12 ? 'PM' : 'AM';
    var hh = h % 12 === 0 ? 12 : h % 12;
    return hh + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }

  function nowIST() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short',
      hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    return { day: dayIdx, min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }

  function status() {
    var n = nowIST(), i, d, s, start, end;
    if (OPEN_DAYS.indexOf(n.day) !== -1) {
      for (i = 0; i < SLOTS.length; i++) {
        s = SLOTS[i]; start = s[0] * 60 + s[1]; end = s[2] * 60 + s[3];
        if (n.min >= start && n.min < end) return { open: true, until: fmt(s[2], s[3]) };
      }
    }
    for (d = 0; d < 8; d++) {
      var day = (n.day + d) % 7;
      if (OPEN_DAYS.indexOf(day) === -1) continue;
      for (i = 0; i < SLOTS.length; i++) {
        s = SLOTS[i]; start = s[0] * 60 + s[1];
        if (d > 0 || start > n.min) return { open: false, dayOffset: d, day: day, at: fmt(s[0], s[1]) };
      }
    }
    return null;
  }

  var badge = null;
  function renderBadge() {
    if (!badge) return;
    var lang = doc.documentElement.lang; if (!T[lang]) lang = 'en';
    var t = T[lang], st = status(), text;
    if (!st) { badge.style.display = 'none'; return; }
    badge.style.display = '';
    if (st.open) { text = t.open(st.until); }
    else {
      var when = st.dayOffset === 0 ? t.today : (st.dayOffset === 1 ? t.tomorrow : t.days[st.day]);
      text = t.closed(when + ' ' + st.at);
    }
    badge.className = 'ux-open ' + (st.open ? 'is-open' : 'is-closed');
    badge.querySelector('.ux-open-text').textContent = text;
  }

  var anchor = doc.querySelector('.hx-loc, .hero-location-row');
  if (anchor && anchor.parentNode) {
    badge = doc.createElement('div');
    badge.className = 'ux-open';
    badge.setAttribute('role', 'status');
    badge.innerHTML = '<span class="ux-dot" aria-hidden="true"></span><span class="ux-open-text"></span>';
    anchor.parentNode.insertBefore(badge, anchor.nextSibling);
    renderBadge();
    window.addEventListener('languageChanged', renderBadge);
    setInterval(renderBadge, 60000);
  }

  /* ---------- 3. Back to top ---------- */
  var LABEL = { en: 'Back to top', hi: 'ऊपर जाएँ', gu: 'ઉપર જાઓ' };
  var top = doc.createElement('button');
  top.type = 'button';
  top.className = 'ux-top';
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  function setLabel() { var l = doc.documentElement.lang; top.setAttribute('aria-label', LABEL[l] || LABEL.en); }
  setLabel();
  window.addEventListener('languageChanged', setLabel);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  doc.body.appendChild(top);
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    window.requestAnimationFrame(function () {
      top.classList.toggle('is-visible', window.scrollY > 900);
      ticking = false;
    });
  }, { passive: true });
})();

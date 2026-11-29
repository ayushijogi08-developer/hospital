/**
 * SANJIVANI AYURVED PANCHKARMA HOSPITAL - BARDOLI
 * Main JavaScript Controller & Bilingual Engine
 * -------------------------------------------------------------
 * Plain Vanilla JS. Zero dependencies. Zero build step.
 */

(function () {
  'use strict';

  // 1. Language State Management
  const STORAGE_KEY = 'sanjivani_lang';
  const DEFAULT_LANG = 'gu'; // Default language is Gujarati

  /**
   * Determine initial language:
   * 1. URL Query parameter (?lang=en or ?lang=gu)
   * 2. LocalStorage value
   * 3. Fallback to DEFAULT_LANG ('gu')
   */
  function getInitialLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam === 'en' || langParam === 'hi' || langParam === 'gu') {
      return langParam;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'gu') {
      return saved;
    }
    return DEFAULT_LANG;
  }

  let currentLang = getInitialLanguage();
  let hasCountersAnimated = false;

  /**
   * Helper: Convert number to Gujarati numerals (૦-૯)
   */
  function toGujaratiDigits(num) {
    const guDigits = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
    return num.toString().split('').map(function (ch) {
      const d = parseInt(ch, 10);
      return isNaN(d) ? ch : guDigits[d];
    }).join('');
  }

  /**
   * Helper: Convert number to Hindi Devanagari numerals (०-९)
   */
  function toHindiDigits(num) {
    const hiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return num.toString().split('').map(function (ch) {
      const d = parseInt(ch, 10);
      return isNaN(d) ? ch : hiDigits[d];
    }).join('');
  }

  /**
   * Format a number according to the active language
   */
  function formatNumber(num, lang) {
    if (lang === 'gu') {
      return toGujaratiDigits(num);
    }
    if (lang === 'hi') {
      return toHindiDigits(num);
    }
    return num.toString();
  }

  /**
   * Update page strings according to language
   * @param {string} lang - 'gu', 'hi' or 'en'
   */
  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'hi' && lang !== 'gu') {
      lang = DEFAULT_LANG;
    }
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);

    // Keep URL parameter ?lang= in sync
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { }

    // 1. Update <html lang="...">
    document.documentElement.setAttribute('lang', lang);

    // 2. Lookup dictionary
    const dict = window.SANJIVANI_TRANSLATIONS && window.SANJIVANI_TRANSLATIONS[lang]
      ? window.SANJIVANI_TRANSLATIONS[lang]
      : {};

    // 3. Update Title & Meta Description
    if (dict.meta_title) {
      document.title = dict.meta_title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_description) {
      metaDesc.setAttribute('content', dict.meta_description);
    }
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords && dict.meta_keywords) {
      metaKeywords.setAttribute('content', dict.meta_keywords);
    }

    // 4. Update OpenGraph & Twitter Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && dict.meta_title) ogTitle.setAttribute('content', dict.meta_title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && dict.meta_description) ogDesc.setAttribute('content', dict.meta_description);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle && dict.meta_title) twTitle.setAttribute('content', dict.meta_title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc && dict.meta_description) twDesc.setAttribute('content', dict.meta_description);

    // 5. Update all elements with [data-i18n]
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // 6. Update elements with [data-i18n-html]
    const htmlElements = document.querySelectorAll('[data-i18n-html]');
    htmlElements.forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // 7. Update attributes like [data-i18n-attr="placeholder:key,title:key"]
    const attrElements = document.querySelectorAll('[data-i18n-attr]');
    attrElements.forEach(function (el) {
      const attrMap = el.getAttribute('data-i18n-attr').split(',');
      attrMap.forEach(function (pair) {
        const parts = pair.split(':');
        if (parts.length === 2) {
          const attr = parts[0].trim();
          const key = parts[1].trim();
          if (dict[key] !== undefined) {
            el.setAttribute(attr, dict[key]);
          }
        }
      });
    });

    // 8. Update active states on ALL language switcher buttons (Desktop & Mobile)
    const langBtns = document.querySelectorAll('[data-lang-btn]');
    langBtns.forEach(function (btn) {
      const btnLang = btn.getAttribute('data-lang-btn');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // 9. Sync counter numbers across all elements
    const targetYears = (window.CLINIC_CONFIG && window.CLINIC_CONFIG.yearsOfExperience) || 24;
    const counters = document.querySelectorAll('[data-counter-target="experience"]');
    counters.forEach(function (counterEl) {
      counterEl.textContent = formatNumber(targetYears, lang);
    });

    // 10. Sync clinic links & localized WhatsApp messages
    initClinicConfig();

    // 11. Dispatch custom event for extensible components
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: lang } }));
  }

  // 2. Initialize Language Switcher Listeners
  function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('[data-lang-btn]');
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedLang = this.getAttribute('data-lang-btn');
        if (selectedLang !== currentLang) {
          setLanguage(selectedLang);
        }
      });
    });
  }

  // 3. Header Sticky Bottom Hairline on Scroll
  function initHeaderScrollHairline() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    function handleScroll() {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 4. Desktop Navigation Scroll-Spy with Gold Underline
  function initScrollSpy() {
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-links-nav .mobile-nav-link');
    if (!navLinks.length) return;

    const sectionIds = [];
    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const id = href.substring(1);
        if (sectionIds.indexOf(id) === -1) {
          sectionIds.push(id);
        }
      }
    });

    function updateActiveNav() {
      const scrollPos = window.scrollY + 100;
      let activeSectionId = null;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sectionIds[i]);
        if (sec) {
          const top = sec.offsetTop;
          if (scrollPos >= top) {
            activeSectionId = sectionIds[i];
            break;
          }
        }
      }

      if (!activeSectionId && window.scrollY < 300) {
        activeSectionId = 'section-hero';
      }

      navLinks.forEach(function (link) {
        const linkHref = link.getAttribute('href');
        if (linkHref === '#' + activeSectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // 5. Mobile Full-Screen Forest-Green Menu
  function initMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const closeBtn = document.querySelector('.mobile-close-btn');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-btn-call, .mobile-btn-whatsapp');

    if (!toggleBtn || !overlay) return;

    function openMenu() {
      overlay.classList.add('is-active');
      document.body.classList.add('menu-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      overlay.classList.remove('is-active');
      document.body.classList.remove('menu-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (overlay.classList.contains('is-active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closeMenu();
      });
    }

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-active')) {
        closeMenu();
      }
    });
  }

  // 6. Scroll Reveal via IntersectionObserver
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries, observerInstance) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  // 7. Dynamic Number Count-Up Engine (Runs Once When Scrolled Into View)
  function initCounters() {
    const counterElements = document.querySelectorAll('[data-counter-target="experience"]');
    if (!counterElements.length) return;

    // Target value directly from config.js
    const targetYears = (window.CLINIC_CONFIG && window.CLINIC_CONFIG.yearsOfExperience) || 24;

    function animateCount() {
      if (hasCountersAnimated) return;
      hasCountersAnimated = true;

      const duration = 1200; // ms
      const startTime = performance.now();

      function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quad: progress * (2 - progress)
        const ease = progress * (2 - progress);
        const currentCount = Math.floor(ease * targetYears);

        counterElements.forEach(function (el) {
          el.textContent = formatNumber(currentCount, currentLang);
        });

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counterElements.forEach(function (el) {
            el.textContent = formatNumber(targetYears, currentLang);
          });
        }
      }

      requestAnimationFrame(step);
    }

    // Trigger when trust strip scrolls into view
    const triggerSection = document.querySelector('#section-trust-strip') || counterElements[0];

    if (!('IntersectionObserver' in window)) {
      animateCount();
      return;
    }

    const observer = new IntersectionObserver(function (entries, observerInstance) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount();
          observerInstance.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    observer.observe(triggerSection);
  }

  // 8. Inject Dynamic Clinic Config Values (Links, Numbers, Years)
  function initClinicConfig() {
    if (!window.CLINIC_CONFIG) return;
    const cfg = window.CLINIC_CONFIG;

    // Direct phone links (raw digits preserved so they remain tap-to-call)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(function (link) {
      link.setAttribute('href', 'tel:' + cfg.contact.mobileRaw);
    });

    // WhatsApp links (Dynamic message according to active language)
    const whatsappLinks = document.querySelectorAll('.whatsapp-link, .mobile-btn-whatsapp, .mobile-action-whatsapp, .free-camp-whatsapp-btn');
    whatsappLinks.forEach(function (link) {
      let msg = cfg.contact.whatsappDefaultMessageGu;
      if (currentLang === 'hi') {
        msg = cfg.contact.whatsappDefaultMessageHi;
      } else if (currentLang === 'en') {
        msg = cfg.contact.whatsappDefaultMessageEn;
      }
      link.setAttribute('href', 'https://wa.me/' + cfg.contact.whatsappRaw.replace('+', '') + '?text=' + encodeURIComponent(msg));
    });

    // Landline links
    const landlineLinks = document.querySelectorAll('a[href^="tel:02622"]');
    landlineLinks.forEach(function (link) {
      link.setAttribute('href', 'tel:' + cfg.contact.landlineRaw);
    });

    // Map links
    const mapLinks = document.querySelectorAll('.google-maps-link, .mobile-action-map');
    mapLinks.forEach(function (link) {
      link.setAttribute('href', cfg.address.googleMapsUrl);
    });
  }

  // 9. FAQ Accordion (Accessible & Keyboard-Friendly)
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        const isOpen = item.classList.contains('is-open');

        // Close other items for refined, tidy reading experience
        faqItems.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.classList.remove('is-open');
            const otherBtn = otherItem.querySelector('.faq-trigger');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current
        if (isOpen) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // 10. Gallery Lightbox with Keyboard and Touch Swipe Support
  function initGalleryLightbox() {
    const cards = document.querySelectorAll('.gallery-card');
    const lightbox = document.querySelector('.gallery-lightbox');
    if (!cards.length || !lightbox) return;

    const lightboxImg = lightbox.querySelector('.lightbox-image-stage');
    const lightboxSource = lightbox.querySelector('.lightbox-source-stage');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxDesc = lightbox.querySelector('.lightbox-desc');
    const closeBtn = lightbox.querySelector('.lightbox-close-btn');
    const prevBtn = lightbox.querySelector('.lightbox-prev-btn');
    const nextBtn = lightbox.querySelector('.lightbox-next-btn');

    let currentIndex = 0;
    const galleryData = [];

    cards.forEach(function (card, idx) {
      const img = card.querySelector('.gallery-img');
      const title = card.querySelector('.gallery-item-title');
      const desc = card.querySelector('.gallery-item-desc');

      galleryData.push({
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        titleKey: title ? title.getAttribute('data-i18n') : '',
        descKey: desc ? desc.getAttribute('data-i18n') : '',
        titleFallback: title ? title.textContent : '',
        descFallback: desc ? desc.textContent : ''
      });

      card.setAttribute('data-gallery-index', idx);
      card.addEventListener('click', function () {
        openLightbox(idx);
      });
    });

    function getTranslatedText(key, fallback) {
      const dict = window.SANJIVANI_TRANSLATIONS && window.SANJIVANI_TRANSLATIONS[currentLang];
      if (dict && key && dict[key]) {
        return dict[key];
      }
      return fallback;
    }

    function renderActiveItem(index) {
      if (index < 0) index = galleryData.length - 1;
      if (index >= galleryData.length) index = 0;
      currentIndex = index;

      const item = galleryData[currentIndex];
      if (!item) return;

      if (lightboxSource) {
        const webpSrc = item.src.replace(/\.jpg$/, '.webp');
        lightboxSource.setAttribute('srcset', webpSrc);
      }
      if (lightboxImg) {
        lightboxImg.setAttribute('src', item.src);
        lightboxImg.setAttribute('alt', item.alt);
      }
      if (lightboxTitle) {
        lightboxTitle.textContent = getTranslatedText(item.titleKey, item.titleFallback);
      }
      if (lightboxDesc) {
        lightboxDesc.textContent = getTranslatedText(item.descKey, item.descFallback);
      }
    }

    function openLightbox(index) {
      renderActiveItem(index);
      lightbox.classList.add('is-open');
      document.body.classList.add('lightbox-open');
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('lightbox-open');
    }

    function showPrev() {
      renderActiveItem(currentIndex - 1);
    }

    function showNext() {
      renderActiveItem(currentIndex + 1);
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    // Close on clicking backdrop outside image stage
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          showNext(); // Swiped left -> next
        } else {
          showPrev(); // Swiped right -> prev
        }
      }
    }, { passive: true });

    // Sync lightbox text when language switches
    window.addEventListener('languageChanged', function () {
      if (lightbox.classList.contains('is-open')) {
        renderActiveItem(currentIndex);
      }
    });
  }

  // 11. WhatsApp Appointment Form Generator (Zero-Backend)
  function initAppointmentForm() {
    const form = document.querySelector('.appointment-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = form.querySelector('[name="full_name"]');
      const phoneInput = form.querySelector('[name="phone"]');
      const ageInput = form.querySelector('[name="age"]');
      const treatmentSelect = form.querySelector('[name="treatment"]');
      const dateInput = form.querySelector('[name="preferred_date"]');
      const notesInput = form.querySelector('[name="notes"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const age = ageInput ? ageInput.value.trim() : '';
      const treatment = treatmentSelect ? treatmentSelect.options[treatmentSelect.selectedIndex].text : '';
      const date = dateInput ? dateInput.value : '';
      const notes = notesInput ? notesInput.value.trim() : '';

      // Validation
      if (!name || !phone || !treatmentSelect.value) {
        const dict = window.SANJIVANI_TRANSLATIONS && window.SANJIVANI_TRANSLATIONS[currentLang];
        const errorMsg = (dict && dict.form_err_required)
          ? dict.form_err_required
          : 'Please enter your Name, Phone Number, and select a Condition.';
        alert(errorMsg);
        if (!name && nameInput) nameInput.focus();
        else if (!phone && phoneInput) phoneInput.focus();
        else if (!treatmentSelect.value && treatmentSelect) treatmentSelect.focus();
        return;
      }

      // Build structured WhatsApp message in active language
      let msg = '';
      if (currentLang === 'gu') {
        msg = 'નમસ્તે વૈદ્ય મનીષ સુરતી (સંજીવની આયુર્વેદ, બારડોલી),\n';
        msg += 'હું ઓપીડી એપોઇન્ટમેન્ટ બુક કરવા માંગુ છું:\n';
        msg += '• નામ: ' + name + '\n';
        msg += '• મોબાઈલ: ' + phone + '\n';
        if (age) msg += '• ઉંમર: ' + age + '\n';
        msg += '• તકલીફ / રોગ: ' + treatment + '\n';
        if (date) msg += '• અનુકૂળ તારીખ: ' + date + '\n';
        if (notes) msg += '• લક્ષણો/નોંધ: ' + notes + '\n';
        msg += '\nકૃપા કરીને સમય કન્ફર્મ કરશો.';
      } else if (currentLang === 'hi') {
        msg = 'नमस्ते वैद्य मनीष सुरती (संजीवनी आयुर्वेद, बारडोली),\n';
        msg += 'मैं ओपीडी परामर्श (अपॉइंटमेंट) बुक करना चाहता/चाहती हूँ:\n';
        msg += '• नाम: ' + name + '\n';
        msg += '• मोबाइल: ' + phone + '\n';
        if (age) msg += '• उम्र: ' + age + '\n';
        msg += '• बीमारी / उपचार: ' + treatment + '\n';
        if (date) msg += '• सुविधाजनक तारीख: ' + date + '\n';
        if (notes) msg += '• लक्षण/विवरण: ' + notes + '\n';
        msg += '\nकृपया समय और स्लॉट कन्फर्म करें।';
      } else {
        msg = 'Hello Vaidya Manish Surti (Sanjivani Ayurved, Bardoli),\n';
        msg += 'I would like to book an OPD consultation:\n';
        msg += '• Name: ' + name + '\n';
        msg += '• Mobile: ' + phone + '\n';
        if (age) msg += '• Age: ' + age + '\n';
        msg += '• Condition/Treatment: ' + treatment + '\n';
        if (date) msg += '• Preferred Date: ' + date + '\n';
        if (notes) msg += '• Notes/Symptoms: ' + notes + '\n';
        msg += '\nPlease confirm the appointment slot.';
      }

      const whatsappNumber = (window.CLINIC_CONFIG && window.CLINIC_CONFIG.contact.whatsappRaw) || '919825173178';
      const cleanNumber = whatsappNumber.replace('+', '');
      const waUrl = 'https://wa.me/' + cleanNumber + '?text=' + encodeURIComponent(msg);

      window.open(waUrl, '_blank');
    });
  }

  // 12. DOM Ready Bootstrap
  document.addEventListener('DOMContentLoaded', function () {
    initClinicConfig();
    initLanguageSwitcher();
    setLanguage(currentLang);
    initHeaderScrollHairline();
    initScrollSpy();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initFaqAccordion();
    initGalleryLightbox();
    initAppointmentForm();
  });

  // Export to window for global programmatic control
  window.sanjivaniI18n = {
    setLanguage: setLanguage,
    getLanguage: function () { return currentLang; },
    formatNumber: formatNumber
  };

})();

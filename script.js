/* ── Elegance Curtains & Blinds — Site JS ── */

(function () {
  'use strict';

  // ─────────────────────────────────────────
  // NAV: scroll state
  // ─────────────────────────────────────────
  const nav       = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  function onScroll() {
    const scrolled = window.scrollY > 60;
    nav.classList.toggle('scrolled', scrolled);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Logo click → scroll to top
  const navLogo = document.querySelector('.nav__logo');
  if (navLogo) {
    navLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ─────────────────────────────────────────
  // NAV: mobile toggle
  // ─────────────────────────────────────────
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !nav.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });


  // ─────────────────────────────────────────
  // PARALLAX: iOS / Android fallback
  // CSS background-attachment: fixed doesn't
  // work on most mobile browsers.
  // ─────────────────────────────────────────
  const isMobile = /iPad|iPhone|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    document.querySelectorAll('.hero, .featured-room').forEach(el => {
      el.style.backgroundAttachment = 'scroll';
    });
  }


  // ─────────────────────────────────────────
  // SCROLL REVEAL (IntersectionObserver)
  // ─────────────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  // ─────────────────────────────────────────
  // WHATSAPP FORM
  // Replace 91XXXXXXXXXX with your number
  // ─────────────────────────────────────────
  const WA_NUMBER = '91XXXXXXXXXX';

  const contactForm = document.getElementById('contactForm');
  const formError   = document.getElementById('formError');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formError.textContent = '';

      const nameVal    = document.getElementById('name').value.trim();
      const phoneVal   = document.getElementById('phone').value.trim();
      const messageVal = document.getElementById('message').value.trim();

      if (!nameVal || !phoneVal || !messageVal) {
        formError.textContent = 'Please fill in all fields before sending.';
        return;
      }

      const text = encodeURIComponent(
        `Hi Elegance Curtains & Blinds,\n\nName: ${nameVal}\nPhone: ${phoneVal}\n\nMessage:\n${messageVal}`
      );

      window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');

      // Visual feedback — button confirms send, then resets form
      const btn = contactForm.querySelector('.form__submit');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent —';
      btn.disabled = true;
      btn.style.cssText = 'background:transparent;color:var(--clr-gold);border-bottom:1px solid rgba(201,169,110,0.4);cursor:default;letter-spacing:0.28em;';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.cssText = '';
        contactForm.reset();
        formError.textContent = '';
      }, 4000);
    });
  }


  // ─────────────────────────────────────────
  // SMOOTH SCROLL: fix offset for fixed nav
  // ─────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();

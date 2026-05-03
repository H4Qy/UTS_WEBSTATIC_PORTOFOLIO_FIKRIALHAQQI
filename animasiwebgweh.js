/* ═══════════════════════════════════════════════
   PORTFOLIO — MAIN JAVASCRIPT
   Modern, minimal, interactive
   ═══════════════════════════════════════════════ */

'use strict';

// ── Utility ──────────────────────────────────────
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

// ═══════════════════════════════════════════════
// 1. NAVBAR — scroll effect + active link
// ═══════════════════════════════════════════════
const initNavbar = () => {
  const navbar   = $('#navbar');
  const navLinks = $$('.nav-link');
  const sections = $$('.section');

  // Scroll-based scroll class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Active link based on scroll position
  const setActiveLink = () => {
    let current = '';
    sections.forEach((sec) => {
      const offset = sec.getBoundingClientRect().top;
      if (offset <= window.innerHeight / 2) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  // Smooth scroll on click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target?.startsWith('#')) {
        e.preventDefault();
        const el = $(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        $$('.nav-links').forEach(nl => nl.classList.remove('open'));
        $('#hamburger')?.classList.remove('open');
      }
    });
  });
};

// ═══════════════════════════════════════════════
// 3. HAMBURGER MENU
// ═══════════════════════════════════════════════
const initHamburger = () => {
  const btn   = $('#hamburger');
  const links = $('#navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.toggle('open');
    links.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
      btn.classList.remove('open');
      links.classList.remove('open');
    }
  });
};

// ═══════════════════════════════════════════════
// 4. INTERSECTION OBSERVER — reveal animations
// ═══════════════════════════════════════════════
const initReveal = () => {
  const observerOpts = {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    });
  }, observerOpts);

  $$('.reveal, .reveal-up, .reveal-left, .reveal-right').forEach((el) => {
    observer.observe(el);
  });
};

// ═══════════════════════════════════════════════
// 5. SKILL BARS — animate on scroll
// ═══════════════════════════════════════════════
const initSkillBars = () => {
  const fills = $$('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const fill = entry.target;
      const w    = fill.dataset.width;
      // Small delay for stagger effect
      const idx  = fills.indexOf(fill);
      setTimeout(() => {
        fill.style.width = w + '%';
      }, idx * 120);
      observer.unobserve(fill);
    });
  }, { threshold: 0.4 });

  fills.forEach((fill) => observer.observe(fill));
};

// ═══════════════════════════════════════════════
// 6. COUNTER ANIMATION — stat numbers
// ═══════════════════════════════════════════════
const initCounters = () => {
  const counters = $$('.stat-number[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCounter = (el) => {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start    = performance.now();

    const update = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  counters.forEach((el) => observer.observe(el));
};

// ═══════════════════════════════════════════════
// 7. SOCIAL ICONS — staggered entrance on load
// ═══════════════════════════════════════════════
const initSocialEntrance = () => {
  const icons = $$('.social-icon');
  icons.forEach((icon, i) => {
    icon.style.opacity = '0';
    icon.style.transform = 'translateY(16px) scale(0.85)';
    icon.style.transition = `opacity 0.5s ease, transform 0.5s cubic-bezier(0.23,1,0.32,1)`;
    // Will be triggered after the parent reveal
    icon.dataset.entranceDelay = 600 + i * 100;
  });

  // Trigger once .social-strip becomes visible
  const strip = $('.social-strip');
  if (!strip) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    icons.forEach((icon, i) => {
      setTimeout(() => {
        icon.style.opacity   = '1';
        icon.style.transform = 'translateY(0) scale(1)';
      }, i * 110);
    });
    observer.disconnect();
  }, { threshold: 0.3 });

  observer.observe(strip);
};

// ═══════════════════════════════════════════════
// 8. SMOOTH SECTION TRANSITIONS (parallax-lite)
// ═══════════════════════════════════════════════
const initParallaxOrbs = () => {
  const orbs = $$('.home-bg-orb');
  if (!orbs.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    orbs.forEach((orb, i) => {
      const speed = (i + 1) * 0.08;
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
};

// ═══════════════════════════════════════════════
// 9. PAGE LOADER
// ═══════════════════════════════════════════════
const initPageLoad = () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
};

// ═══════════════════════════════════════════════
// INIT ALL
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initPageLoad();
  initNavbar();
  initHamburger();
  initReveal();
  initSkillBars();
  initCounters();
  initSocialEntrance();
  initParallaxOrbs();
});
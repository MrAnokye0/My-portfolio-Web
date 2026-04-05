/**
 * Edward Gyasi Anokye — Portfolio
 * assets/js/main.js
 */

(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────────────── */
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose= document.getElementById('mobileClose');
  const themeToggle= document.getElementById('themeToggle');
  const backTop    = document.getElementById('backTop');
  const navItems   = document.querySelectorAll('.nav-item');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  const revealEls  = document.querySelectorAll('.reveal');
  const contactForm= document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const jsMsg      = document.getElementById('js-msg');

  /* ── Navbar scroll ────────────────────────────────────────── */
  function onScroll() {
    // Scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Active nav link via Intersection — fallback: manual offset
    const sections = ['home','about','skills','experience','services','portfolio','education','contact'];
    let current = 'home';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 130) {
        current = id;
      }
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });

    // Scroll reveal
    revealEls.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 70) {
        // Stagger by index within parent
        const siblings = el.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, j) => { if (sib === el) delay = j * 80; });
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ── Mobile menu ──────────────────────────────────────────── */
  function openMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  });
  mobileClose.addEventListener('click', closeMenu);
  mobileNavItems.forEach(a => a.addEventListener('click', closeMenu));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });

  /* ── Back to top ──────────────────────────────────────────── */
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Client-side form validation (progressive enhancement) ── */
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        showJsMsg('⚠ Please fill in all required fields.', false);
        return;
      }
      if (!emailRx.test(email)) {
        showJsMsg('⚠ Please enter a valid email address.', false);
        return;
      }

      // Show sending state
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }

      const formData = new FormData(contactForm);
      try {
        const response = await fetch(contactForm.action, {
          method: contactForm.method,
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });
        if (response.ok) {
          showJsMsg('✅ Message sent successfully!', true);
          contactForm.reset();
        } else {
          showJsMsg('⚠ Oops! There was a problem submitting your form.', false);
        }
      } catch (error) {
        showJsMsg('⚠ Oops! There was a problem submitting your form.', false);
      } finally {
        if (submitBtn) {
          submitBtn.textContent = 'Send Message →';
          submitBtn.disabled = false;
        }
      }
    });
  }

  function showJsMsg(text, success) {
    if (!jsMsg) return;
    jsMsg.textContent = text;
    jsMsg.className = 'toast ' + (success ? 'toast-success' : 'toast-error');
    jsMsg.style.display = 'block';
    setTimeout(() => {
      jsMsg.style.display = 'none';
    }, 6000);
  }

  /* ── Smooth scroll for all anchor links ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Theme switcher ───────────────────────────────────────── */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (!themeToggle) return;
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
  }

  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      setTheme(nextTheme);
    });
  }

  /* ── Skill tag hover highlight ───────────────────────────── */
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      tag.style.borderColor = 'var(--cyan)';
      tag.style.color = 'var(--cyan)';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.borderColor = '';
      tag.style.color = '';
    });
  });

})();

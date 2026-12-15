/**
 * certifications.js — Certifications page interactions
 * Handles: hero particle stars, badge entrance animations,
 *          keyboard accessibility, hover tracking glow effect.
 */

(function () {
  'use strict';

  // ── Hero particle stars ────────────────────────────────────────────────
  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles) {
    const STAR_COUNT = 60;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < STAR_COUNT; i++) {
      const star = document.createElement('div');
      star.className = 'hero-star';
      star.style.cssText = [
        `left:${Math.random() * 100}%`,
        `top:${Math.random() * 100}%`,
        `--dur:${(2 + Math.random() * 4).toFixed(1)}s`,
        `--delay:${(Math.random() * 5).toFixed(2)}s`,
        // Vary sizes slightly
        `width:${Math.random() > 0.85 ? 3 : 2}px`,
        `height:${Math.random() > 0.85 ? 3 : 2}px`,
      ].join(';');
      fragment.appendChild(star);
    }
    heroParticles.appendChild(fragment);
  }

  // ── Intersection Observer: staggered card entrance ────────────────────
  const cards = document.querySelectorAll('.badge-card');
  if ('IntersectionObserver' in window && cards.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card, i) => {
      // Reset initial state so animation is driven by JS instead of CSS
      // only when JS is available (progressive enhancement)
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = `opacity .5s ease ${i * 0.1}s, transform .5s ease ${i * 0.1}s, box-shadow .3s, border-color .3s`;
      io.observe(card);
    });
  }

  // ── Mouse-track tilt effect on badge cards ────────────────────────────
  cards.forEach(card => {
    const link = card.querySelector('.badge-card-link');
    if (!link) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const tiltX = -(dy * 6).toFixed(2);
      const tiltY =  (dx * 6).toFixed(2);
      card.style.transform = `translateY(-6px) scale(1.015) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .4s ease, box-shadow .3s, border-color .3s';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform .1s linear, box-shadow .3s, border-color .3s';
    });
  });

  // ── Keyboard: Enter/Space on badge card opens Credly link ────────────
  cards.forEach(card => {
    const link = card.querySelector('.badge-card-link');
    if (!link) return;
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        link.click();
      }
    });
  });

  // ── Smooth scroll anchor for skip link ───────────────────────────────
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      const target = document.querySelector(skipLink.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

})();

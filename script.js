(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // 1. Progressive Reveal Choreography
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-ready');

    // Above-the-fold load animations
    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal-load').forEach((el) => {
        el.classList.add('is-visible');
      });
    });

    // Scroll-triggered reveals for leadership section
    const scrollTargets = document.querySelectorAll('.reveal-scroll');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -24px 0px' }
      );

      scrollTargets.forEach((el) => observer.observe(el));
    } else {
      scrollTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // 2. Subtle Pointer Spotlight on Executive Cards (Desktop Pointer Only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.leader-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    });
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Fade-in on scroll (Intersection Observer) ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  function initFadeElements() {
    document.querySelectorAll('.fade-in').forEach(el => {
      if (el.style.animationPlayState !== 'running') {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
      }
    });
  }

  initFadeElements();



});

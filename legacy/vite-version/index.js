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

  // --- 2. Remove Elfsight Watermark inside Shadow DOM ---
  const elfsightInterval = setInterval(() => {
    const widgetContainer = document.querySelector('[class*="elfsight-app"]');
    
    // Sometimes Elfsight places elements inside shadowRoot
    if (widgetContainer && widgetContainer.shadowRoot) {
      const badges = widgetContainer.shadowRoot.querySelectorAll('a[href*="elfsight.com"], a[href*="apps.elfsight.com"]');
      if (badges.length > 0) {
        badges.forEach(badge => {
          badge.style.setProperty('display', 'none', 'important');
          badge.style.setProperty('pointer-events', 'none', 'important');
        });
        // We can stop polling once we've successfully hidden it
        clearInterval(elfsightInterval);
      }
    } 
    // Fallback if not using shadowDOM
    else if (widgetContainer) {
      const badges = widgetContainer.querySelectorAll('a[href*="elfsight.com"], a[href*="apps.elfsight.com"]');
      if (badges.length > 0) {
        badges.forEach(badge => {
          badge.style.setProperty('display', 'none', 'important');
          badge.style.setProperty('pointer-events', 'none', 'important');
        });
        clearInterval(elfsightInterval);
      }
    }
  }, 500);

  // Stop polling after 10 seconds to avoid infinite loop if the widget fails to load
  setTimeout(() => clearInterval(elfsightInterval), 10000);

});

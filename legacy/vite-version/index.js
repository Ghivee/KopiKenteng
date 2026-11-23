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

  // --- 2. Dynamic Catalog Rendering ---
  const catalogGrid = document.getElementById('catalog-grid');
  if (catalogGrid) {
    fetch('products.json')
      .then(response => response.json())
      .then(products => {
        catalogGrid.innerHTML = '';
        products.forEach((product, index) => {
          const delayClass = index > 0 ? 'fade-in--delay-2' : '';
          const cardHTML = `
            <article class="product-card fade-in ${delayClass}">
              <div class="product-card__image-wrap">
                <img src="${product.images[0]}" loading="lazy" width="400" height="400" alt="${product.title}" />
                <div class="product-card__badge"><span>${product.badge}</span></div>
              </div>
              <div class="product-card__body">
                <h3 class="product-card__title">${product.title}</h3>
                <p class="product-card__desc">${product.description.substring(0, 150)}...</p>
                <div class="product-card__price">${product.price}</div>
                <div class="product-card__footer">
                  <a href="product.html?id=${product.id}" class="btn-outline">Lihat Detail</a>
                </div>
              </div>
            </article>
          `;
          catalogGrid.insertAdjacentHTML('beforeend', cardHTML);
        });
        // Re-init fade-in for new elements
        initFadeElements();
      })
      .catch(err => {
        console.error('Failed to load products:', err);
        catalogGrid.innerHTML = '<p>Gagal memuat katalog produk.</p>';
      });
  }
});

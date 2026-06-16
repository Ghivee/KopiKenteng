document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  const container = document.getElementById('product-container');

  if (!productId) {
    container.innerHTML = '<h2>Produk tidak ditemukan.</h2><a href="/" class="btn-outline" style="max-width: 200px">Kembali ke Beranda</a>';
    return;
  }

  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('Gagal memuat data produk');
    const productsData = await response.json();
    
    // Find the product
    const product = productsData.find(p => p.id === productId);

    if (!product) {
      container.innerHTML = '<h2>Produk tidak ditemukan.</h2><a href="/" class="btn-outline" style="max-width: 200px">Kembali ke Beranda</a>';
      return;
    }

    // Render HTML
    container.innerHTML = `
      <div class="product-carousel">
        <div class="product-carousel__track" id="carousel-track">
          ${product.images.map(img => `<div class="product-carousel__slide"><img src="${img}" alt="${product.title}"></div>`).join('')}
        </div>
        <div class="product-carousel__dots" id="carousel-dots">
          ${product.images.map((_, i) => `<div class="product-carousel__dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('')}
        </div>
      </div>
      
      <div class="product-info fade-in" style="animation-play-state: running; opacity: 1; transform: translateY(0);">
        <span class="product-info__badge">${product.badge}</span>
        <h1 class="product-info__title">${product.title}</h1>
        <div class="product-info__price">${product.price}</div>
        <p class="product-info__desc">${product.description}</p>
        
        <a href="https://wa.me/6281559649530?text=${encodeURIComponent(product.whatsappText)}" 
           class="product-info__cta" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined">shopping_cart</span>
          Beli via WhatsApp
        </a>
      </div>
    `;

    // Update page title dynamically
    document.title = `${product.title} - Kopi Kenteng`;

    // Inject Product JSON-LD schema
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": product.title,
      "image": product.images.map(img => `https://kopikenteng.vercel.app/${img}`),
      "description": product.description,
      "brand": { "@type": "Brand", "name": "Kopi Kenteng" },
      "offers": {
        "@type": "Offer",
        "price": product.price.replace(/[^0-9]/g, ''),
        "priceCurrency": "IDR",
        "availability": "https://schema.org/InStock",
        "url": `https://kopikenteng.vercel.app/product.html?id=${product.id}`
      }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    // Init Carousel Logic
    const track = document.getElementById('carousel-track');
    const dots = document.querySelectorAll('.product-carousel__dot');
    let currentIndex = 0;
    const totalSlides = product.images.length;
    let intervalId;

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach(dot => dot.classList.remove('active'));
      dots[currentIndex].classList.add('active');
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    }

    // Auto slide every 3 seconds
    intervalId = setInterval(nextSlide, 3000);

    // Manual dot click
    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        clearInterval(intervalId); // pause auto when manually clicked
        currentIndex = parseInt(e.target.getAttribute('data-index'));
        updateCarousel();
        intervalId = setInterval(nextSlide, 3000); // resume auto
      });
    });

  } catch (error) {
    console.error(error);
    container.innerHTML = '<h2>Terjadi kesalahan saat memuat produk.</h2><a href="/" class="btn-outline" style="max-width: 200px">Kembali ke Beranda</a>';
  }
});

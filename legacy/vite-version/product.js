const products = {
  arabica: {
    id: 'arabica',
    badge: 'Arabica Blend',
    title: 'Premium Arabica',
    price: 'Rp 85.000',
    description: `Nikmati kompleksitas rasa dengan notes fruity dan floral yang elegan. Tingkat keasaman yang cerah, sangat cocok untuk metode penyeduhan manual (manual brew) favorit Anda. Dipanen langsung dari dataran tinggi Banjarnegara, biji kopi Arabica kami melalui proses pasca panen yang ketat untuk memastikan tidak ada kecacatan rasa.`,
    whatsappText: 'Halo Kopi Kenteng, saya ingin memesan Premium Arabica.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDG5jyEj8Rqlp1eMl4ptqCWmOQQz_Rk9pPlddrduUMComKJdLMExTmeejhFCKMYbueK_RfcwiEJheWp-kJoYcbt3Ua-cVZOqMiRP9O2yidtiZceMosizy0-rU4tE3jV_5osowAYISB9-afdpAwTd6mN6PKCeu3hUTLQ4ba-4nESR7TiGBHg0qYQcgQ_39g9NCbZOiqwqXE9mxkI27qTZOjwLG4zpnoTg5NTgnaYJdB04QjfUQp9fUbagHDZzcVDRnD5qsoQibRc_WnL',
      'assets/arabica-2.png',
      'assets/arabica-3.png'
    ]
  },
  robusta: {
    id: 'robusta',
    badge: 'Robusta Dark',
    title: 'Classic Robusta',
    price: 'Rp 55.000',
    description: `Menawarkan body yang tebal dan karakter rasa yang bold dengan sentuhan earthy. Pilihan sempurna untuk dipadukan dengan susu, menciptakan es kopi susu yang creamy dan kuat. Dipetik dari kebun pilihan, Robusta kami di-roast pada level dark untuk mengeluarkan aroma khas yang membangkitkan semangat.`,
    whatsappText: 'Halo Kopi Kenteng, saya ingin memesan Classic Robusta.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxTkj806xbor6Rk9hebdD37O3Oiw1RGNglJ7UkmGaAzx6Un14TuDxuAutpkB2sGnWNi2jqZNtD8y2KzDwxN5p9X5IWFILWcGCGDUHUU0BN2OzzXFHx40ziKmB8IP7YzhqXwKor9d5oScio007GVxrghjHg8pStXk64cm7NQJK3PPSqLcsbANQcQxMMwT_yz2OYrLHldDsAEFJPC3sr6e5QkLJNfibf7vUWHp_TL2-3jxs48joCRhJERBWygnVCEJQLzpVljut0iqkt',
      'assets/robusta-2.png',
      'assets/robusta-3.png'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  const container = document.getElementById('product-container');

  if (!productId || !products[productId]) {
    container.innerHTML = '<h2>Produk tidak ditemukan.</h2><a href="/" class="btn-outline" style="max-width: 200px">Kembali ke Beranda</a>';
    return;
  }

  const product = products[productId];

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
      
      <a href="https://wa.me/+6282299566062?text=${encodeURIComponent(product.whatsappText)}" 
         class="product-info__cta" target="_blank" rel="noopener noreferrer">
        <span class="material-symbols-outlined">shopping_cart</span>
        Beli via WhatsApp
      </a>
    </div>
  `;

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
});

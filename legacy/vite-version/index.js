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

  // --- 2. Fetch Google Maps Reviews from Vercel Backend ---
  async function fetchGoogleReviews() {
    const reviewsContainer = document.getElementById('reviews-container');
    if (!reviewsContainer) return;

    try {
      const response = await fetch('/api/reviews');
      const data = await response.json();

      if (!response.ok) {
        console.error('Failed to fetch reviews:', data.error, data.details);
        return;
      }

      if (data.reviews && data.reviews.length > 0) {
        renderReviews(data.reviews, reviewsContainer);
      }
    } catch (error) {
      console.error('Error fetching reviews from backend:', error);
    }
  }

  function renderReviews(reviews, container) {
    // Clear container
    container.innerHTML = '';
    
    // Limit to 3 reviews (filtering 4-5 stars if possible)
    const topReviews = reviews.filter(r => r.rating >= 4).slice(0, 3);
    const reviewsToDisplay = topReviews.length > 0 ? topReviews : reviews.slice(0, 3);
    
    reviewsToDisplay.forEach((review, index) => {
      const delayClass = index === 0 ? '' : `fade-in--delay-${index}`;
      const avatarStyle = review.profile_photo_url 
        ? `background-image: url('${review.profile_photo_url}'); background-size: cover; color: transparent;` 
        : '';
      const initial = review.author_name ? review.author_name.charAt(0).toUpperCase() : 'U';
      
      const card = document.createElement('div');
      card.className = `testimonial-card fade-in ${delayClass}`;
      
      card.innerHTML = `
        <p class="testimonial-card__quote">
          "${review.text}"
        </p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar" style="${avatarStyle}">${initial}</div>
          <div>
            <p class="testimonial-card__name">${review.author_name}</p>
            <span class="testimonial-card__role">⭐ ${review.rating} / 5</span>
          </div>
        </div>
      `;
      
      container.appendChild(card);
    });

    // Re-initialize observer for dynamically added cards
    initFadeElements();
  }

  // Trigger fetch
  fetchGoogleReviews();
});

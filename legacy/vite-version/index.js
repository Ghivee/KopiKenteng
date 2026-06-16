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

    // --- 2. Google Maps Places API for Reviews ---
    function fetchGoogleReviews() {
        const reviewsContainer = document.getElementById('reviews-container');
        if (!reviewsContainer || typeof google === 'undefined') return;

        // Use a dummy div as PlacesService requires an HTML node
        const service = new google.maps.places.PlacesService(document.createElement('div'));

        // Find Kopi Kenteng Place ID
        const request = {
            query: 'Supplier Biji dan Produk Jadi Kopi Arabika Banjarnegara',
            fields: ['place_id'],
        };

        service.findPlaceFromQuery(request, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK && results && results.length > 0) {
                const placeId = results[0].place_id;

                // Get Place Details, specifically requesting reviews
                service.getDetails({
                    placeId: placeId,
                    fields: ['reviews']
                }, (place, status) => {
                    if (status === google.maps.places.PlacesServiceStatus.OK && place.reviews) {
                        renderReviews(place.reviews, reviewsContainer);
                    }
                });
            }
        });
    }

    function renderReviews(reviews, container) {
        // Clear static testimonials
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

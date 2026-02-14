document.addEventListener('DOMContentLoaded', () => {
    // Quote Slider Logic
    const slideButton = document.getElementById('slide-button');
    const sliderPhoto = document.getElementById('slider-photo');
    const sliderQuote = document.getElementById('slider-quote');

    const sliderContent = [
        { photo: 'your-slider-photo-1.jpg', quote: 'You are the most beautiful person I know, inside and out.' },
        { photo: 'your-slider-photo-2.jpg', quote: 'My love for you grows with each passing day.' },
        { photo: 'your-slider-photo-3.gif', quote: 'Every moment with you is a dream come true.' },
        { photo: 'your-slider-photo-4.jpg', quote: 'You stole my heart, and I never want it back.' },
        // Add more objects here for more photos/gifs and quotes
    ];

    let currentSlideIndex = 0;

    slideButton.addEventListener('click', () => {
        currentSlideIndex = (currentSlideIndex + 1) % sliderContent.length;
        sliderPhoto.src = sliderContent[currentSlideIndex].photo;
        sliderQuote.textContent = sliderContent[currentSlideIndex].quote;
    });

    // Animated Rose Logic
    const animatedRose = document.getElementById('animated-rose');
    const roseMessage = document.getElementById('rose-message');

    animatedRose.addEventListener('click', () => {
        roseMessage.classList.remove('hidden');

        // Reset animations for replayability
        const animatedTexts = roseMessage.querySelectorAll('.animated-text');
        const sticker = roseMessage.querySelector('.sticker');

        animatedTexts.forEach(text => {
            text.style.opacity = '0';
            text.style.transform = 'translateY(20px)';
            text.style.animation = 'none'; // Reset animation
            void text.offsetWidth; // Trigger reflow to restart animation
        });

        sticker.style.opacity = '0';
        sticker.style.transform = 'scale(0.5)';
        sticker.style.animation = 'none'; // Reset animation
        void sticker.offsetWidth; // Trigger reflow to restart animation

        // Apply animations again
        animatedTexts[0].style.animation = 'fadeIn 1.5s forwards';
        sticker.style.animation = 'popIn 0.8s forwards 1s';
        animatedTexts[1].style.animation = 'fadeIn 1.5s forwards 2s'; // For the question
        
    });
});
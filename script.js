document.addEventListener('DOMContentLoaded', () => {
    // Reveal animation for grid items on scroll
    const gridItems = document.querySelectorAll('.grid-item');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;

        gridItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;

            if (itemTop < triggerBottom) {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial state is now handled by class-based reveal or default visibility

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Subtle parallax for hero image
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px) scale(1)`;
        }
    });

    console.log('THE TAKE — Operational');
});

document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar background change on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
            // Keep "Book Now" text white when scrolled
            const bookBtn = navbar.querySelector('a[href="#contact"]');
            if(bookBtn) {
                bookBtn.classList.remove('text-gray-800');
                bookBtn.classList.add('text-white');
            }
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated to keep the state
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    fadeElements.forEach(el => observer.observe(el));
});
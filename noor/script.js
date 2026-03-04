// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only run cursor logic if it's not a touch device
if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Update dot immediately
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Update outline with slight delay using animate for smooth effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Add hover effect to links, buttons, and inputs
    const interactables = document.querySelectorAll('a, button, input');
    
    interactables.forEach(interactive => {
        interactive.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover');
        });
        
        interactive.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover');
        });
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Animations using Intersection Observer
const animationElements = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Optional: stop observing once animated
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

animationElements.forEach(el => observer.observe(el));

// Form submission prevent default (for aesthetic demo purposes)
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.innerText;
        
        btn.innerText = 'Request Sent!';
        btn.style.backgroundColor = 'var(--accent-secondary)';
        btn.style.color = '#fff';
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            form.reset();
        }, 3000);
    });
}

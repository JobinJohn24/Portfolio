// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Animate hamburger icon
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(7px, 7px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking a link
const navLinksItems = document.querySelectorAll('.nav-links a');
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe about section
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    observer.observe(aboutSection);
}

// Observe skill columns with staggered delay
const skillColumns = document.querySelectorAll('.skill-column');
skillColumns.forEach((column, index) => {
    column.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(column);
});

// Smooth scroll for anchor links (fallback for browsers without CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Don't prevent default for contact link (it's just a placeholder)
        if (href === '#contact') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add subtle parallax effect to portrait card (optional enhancement)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const portraitCard = document.querySelector('.portrait-card');

    if (portraitCard && window.innerWidth > 768) {
        const rate = scrolled * 0.1;
        portraitCard.style.transform = `translateY(${rate}px)`;
    }
});

// Log to console (for development)
console.log('Dark Portfolio - Ready');
console.log('Replace placeholder content:');
console.log('1. Update "YourNameHere" in the logo');
console.log('2. Replace "[Your Name]" in the hero eyebrow text');
console.log('3. Add your portrait image to .portrait-card');
console.log('4. Update the about section bio');
console.log('5. Modify skill columns to match your expertise');
console.log('6. Update GitHub link in the header');

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    const [top, mid, bottom] = menuToggle.querySelectorAll('span');
    top.style.transform = 'none';
    mid.style.opacity = '1';
    bottom.style.transform = 'none';
}

menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));

    const [top, mid, bottom] = menuToggle.querySelectorAll('span');
    if (isOpen) {
        top.style.transform = 'rotate(45deg) translate(5px, 5px)';
        mid.style.opacity = '0';
        bottom.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        closeMenu();
    }
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeMenu();
    });
});

// Fade sections in as they scroll into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.1}s`;
    observer.observe(el);
});

// Contact form
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Not wired up yet — say so instead of failing silently.
    if (form.action.includes('YOUR_FORM_ID')) {
        status.textContent = 'Form not connected yet. Create a free form at formspree.io and paste your ID into the form action in index.html.';
        return;
    }

    status.textContent = 'Sending...';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
        });

        if (response.ok) {
            status.textContent = 'Thanks — your message is on its way.';
            form.reset();
        } else {
            status.textContent = 'Something went wrong. Email me directly at johnjobin8294@gmail.com.';
        }
    } catch {
        status.textContent = 'Network error. Email me directly at johnjobin8294@gmail.com.';
    }
});

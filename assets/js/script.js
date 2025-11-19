const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');
const form = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const yearEl = document.getElementById('year');

const closeMenu = () => {
    navLinks.classList.remove('open');
};

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks?.addEventListener('click', (event) => {
    if (event.target.matches('.nav-link')) {
        closeMenu();
    }
});

const handleScroll = () => {
    if (window.scrollY > 40) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
};

document.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#') && targetId.length > 1) {
            event.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll('[data-animate]').forEach((section) => observer.observe(section));

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name')?.toString().trim();
    const email = formData.get('email')?.toString().trim();
    const subject = formData.get('subject')?.toString().trim();
    const message = formData.get('message')?.toString().trim();

    if (!name || !email || !subject || !message) {
        formFeedback.textContent = 'Please fill in all fields.';
        formFeedback.className = 'form-feedback error';
        return;
    }

    if (!emailRegex.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.className = 'form-feedback error';
        return;
    }

    form.reset();
    formFeedback.textContent = 'Thanks! Your message has been validated locally.';
    formFeedback.className = 'form-feedback success';
});

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

/* ===== SHADI SHUDA WEDDINGS — SCRIPT.JS ===== */

// ── 1. NAVBAR: glass-morphism on scroll + mobile toggle ──
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
    navbar.classList.toggle('nav-open');
    const open = navbar.classList.contains('nav-open');
    navToggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('nav-open');
        document.body.style.overflow = '';
    });
});

// ── 2. HERO PARALLAX ──
const heroBg = document.getElementById('heroBg');
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            if (heroBg) {
                const scrollY = window.scrollY;
                heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.22}px)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ── 3. SCROLL REVEAL (IntersectionObserver) ──
const revealEls = document.querySelectorAll('.reveal, .fade-in-up');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ── 4. TESTIMONIAL SLIDER ──
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let current = 0;
let sliderTimer = null;

function goToSlide(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

function startAutoplay() {
    sliderTimer = setInterval(() => goToSlide(current + 1), 5000);
}
function resetAutoplay() {
    clearInterval(sliderTimer);
    startAutoplay();
}

prevBtn && prevBtn.addEventListener('click', () => { goToSlide(current - 1); resetAutoplay(); });
nextBtn && nextBtn.addEventListener('click', () => { goToSlide(current + 1); resetAutoplay(); });
dots.forEach(dot => {
    dot.addEventListener('click', () => { goToSlide(+dot.dataset.idx); resetAutoplay(); });
});

startAutoplay();

// ── 5. SMOOTH SCROLL for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = navbar.offsetHeight + 16;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ── 6. WHATSAPP FLOAT: show after 3 sec ──
const waFloat = document.getElementById('whatsappFloat');
if (waFloat) {
    waFloat.style.opacity = '0';
    waFloat.style.transform = 'scale(0.6)';
    waFloat.style.transition = 'opacity .5s ease, transform .5s ease';
    setTimeout(() => {
        waFloat.style.opacity = '1';
        waFloat.style.transform = 'scale(1)';
    }, 3000);
}

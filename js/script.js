
// ===================================
// Saloni Singh - Portfolio JavaScript
// ===================================

// ===================================
// Enhanced Smooth Scroll
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (!href || href === '#') return;

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();

            const offsetTop =
                target.getBoundingClientRect().top +
                window.scrollY - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Initialize AOS
// ===================================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        delay: 0,
        disable: window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    });
}

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    updateActiveNav();
}

window.addEventListener('scroll', handleNavbarScroll, {
    passive: true
});

// ===================================
// Active Navigation Link
// ===================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

        if (window.scrollY >= sectionTop - 160) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${currentSection}`
        );
    });
}

handleNavbarScroll();

// ===================================
// Mobile Menu Toggle
// ===================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

function closeMobileMenu() {
    if (navToggle) {
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

if (navToggle && navMenu) {
    navToggle.setAttribute('aria-expanded', 'false');

    navToggle.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');

        navToggle.classList.toggle('active', isActive);
        navToggle.setAttribute('aria-expanded', String(isActive));
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeMobileMenu();
        }
    });

    document.addEventListener('click', event => {
        if (
            navMenu.classList.contains('active') &&
            !navMenu.contains(event.target) &&
            !navToggle.contains(event.target)
        ) {
            closeMobileMenu();
        }
    });
}

// ===================================
// Floating Particles Background
// ===================================
function createParticles() {
    const particlesContainer =
        document.getElementById('particles-container');

    if (!particlesContainer) return;

    // Avoid unnecessary animations on mobile or reduced motion
    if (
        window.innerWidth <= 480 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return;
    }

    const particleCount = window.innerWidth > 768 ? 35 : 15;

    particlesContainer.innerHTML = '';

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');

        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.4 + 0.2;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(56, 189, 248, ${opacity});
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            pointer-events: none;
            animation: float-particle ${duration}s infinite ease-in-out;
            animation-delay: ${delay}s;
        `;

        particlesContainer.appendChild(particle);
    }
}

// Particle animation styles
const particleStyle = document.createElement('style');

particleStyle.textContent = `
    @keyframes float-particle {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
        }
        25% {
            transform: translate(40px, -80px) scale(1.1);
            opacity: 0.6;
        }
        50% {
            transform: translate(-25px, -160px) scale(0.9);
            opacity: 0.4;
        }
        75% {
            transform: translate(60px, -120px) scale(1.05);
            opacity: 0.5;
        }
    }
`;

document.head.appendChild(particleStyle);

createParticles();

// ===================================
// 3D Card Tilt Effect
// ===================================
const card3d = document.querySelector('.card-3d');

if (
    card3d &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {
    card3d.addEventListener('mousemove', event => {
        const rect = card3d.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card3d.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale3d(1.02, 1.02, 1.02)
        `;
    });

    card3d.addEventListener('mouseleave', () => {
        card3d.style.transform =
            'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
}

// ===================================
// Portfolio Filter
// ===================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        portfolioItems.forEach((item, index) => {
            const categories = (
                item.getAttribute('data-category') || ''
            ).split(/\s+/);

            const shouldShow =
                filter === 'all' || categories.includes(filter);

            if (shouldShow) {
                item.classList.remove('hide');

                item.style.animation = 'none';

                requestAnimationFrame(() => {
                    item.style.animation =
                        'fadeInScale 0.5s ease forwards';
                });
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// Portfolio animation
const portfolioAnimStyle = document.createElement('style');

portfolioAnimStyle.textContent = `
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
`;

document.head.appendChild(portfolioAnimStyle);

// ===================================
// Skills Animation on Scroll
// ===================================
if ('IntersectionObserver' in window) {
    const skillsSection = document.querySelector('.skills');

    if (skillsSection) {
        const skillsObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const skillBars =
                            entry.target.querySelectorAll('.skill-progress');

                        skillBars.forEach((bar, index) => {
                            setTimeout(() => {
                                const progress =
                                    bar.style.getPropertyValue('--progress');

                                bar.style.width = progress || '0%';
                            }, index * 100);
                        });

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        skillsObserver.observe(skillsSection);
    }
}

// ===================================
// Counter Animation
// ===================================
function animateCounter(element, target, duration = 2000) {
    let startTime = null;

    function updateCounter(timestamp) {
        if (!startTime) startTime = timestamp;

        const progress = Math.min(
            (timestamp - startTime) / duration,
            1
        );

        const currentValue = Math.floor(progress * target);

        element.textContent = currentValue + '+';

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    }

    requestAnimationFrame(updateCounter);
}

// Animate hero statistics only once
if ('IntersectionObserver' in window) {
    const hero = document.querySelector('.hero');

    if (hero) {
        const heroObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const statNumbers =
                            hero.querySelectorAll('.stat-number');

                        statNumbers.forEach((stat, index) => {
                            const number = parseInt(
                                stat.textContent,
                                10
                            );

                            if (!isNaN(number)) {
                                setTimeout(() => {
                                    animateCounter(stat, number, 2000);
                                }, index * 200);
                            }
                        });

                        observer.unobserve(hero);
                    }
                });
            },
            { threshold: 0.5 }
        );

        heroObserver.observe(hero);
    }
}

// ===================================
// Intersection Observer for Cards
// ===================================
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    entry.target.style.animation =
                        'fadeInUp 0.6s ease forwards';

                    observer.unobserve(entry.target);
                }
            });
        },
        observerOptions
    );

    document.querySelectorAll(
        '.about-card, .timeline-item, .skill-category, .contact-card'
    ).forEach(element => {
        cardObserver.observe(element);
    });
}

// Card animation
const cardAnimStyle = document.createElement('style');

cardAnimStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(cardAnimStyle);

// ===================================
// Button Ripple Effect
// ===================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (event) {
        if (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Ripple animation
const rippleStyle = document.createElement('style');

rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

document.head.appendChild(rippleStyle);

// ===================================
// Magnetic Button Effect
// ===================================
if (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const magneticElements =
        document.querySelectorAll('.btn, .social-link');

    magneticElements.forEach(element => {
        element.addEventListener('mousemove', function (event) {
            const rect = this.getBoundingClientRect();

            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;

            this.style.transform =
                `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        element.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });
}

// ===================================
// Reduced Motion Accessibility
// ===================================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ===================================
// Page Load Handler
// ===================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});

// ===================================
// Console Branding
// ===================================
console.log(`
%c
╔═══════════════════════════════════════╗
║                                       ║
║       Portfolio by Saloni Singh      ║
║       AI & ML | Web Developer         ║
║                                       ║
║    Interested in working together?   ║
║           Let's connect!              ║
║                                       ║
╚═══════════════════════════════════════╝
`,
'color: #38bdf8; font-size: 14px; font-family: monospace;'
);

console.log(
    '%cLooking for a passionate developer? 👋',
    'color: #06b6d4; font-size: 16px; font-weight: bold;'
);

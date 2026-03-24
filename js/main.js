/* ============================================
   MOHAMMED AIMMAN - PORTFOLIO JAVASCRIPT
   Phase 2 - Multi-Page with Light/Dark Mode
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initNavbarScroll();
    initScrollReveal();
    initTimelineAnimation();
});

/* ============================================
   THEME TOGGLE
   ============================================ */
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
function initScrollReveal() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const elements = document.querySelectorAll('.card:not(.timeline-item), .project-card, .cert-card, .skill-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

/* ============================================
   TIMELINE ANIMATION
   ============================================ */
function initTimelineAnimation() {
    const timelineWrapper = document.querySelector('.timeline-wrapper');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (!timelineWrapper || !timelineItems.length) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '-5% 0px -5% 0px',
        threshold: 0.2
    };
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'active');
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
    
    // Initial animation when section comes into view
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 300);
                });
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    sectionObserver.observe(timelineWrapper);
}

/* ============================================
   VISIBLE CLASS STYLES (injected via JS)
   ============================================ */
const style = document.createElement('style');
style.textContent = `
    .card.visible:not(.timeline-item), .project-card.visible, .cert-card.visible, .skill-card.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .timeline-item.visible {
        opacity: 1 !important;
        transform: translateX(0) !important;
    }
    
    .project-card:nth-child(1) { transition-delay: 0s; }
    .project-card:nth-child(2) { transition-delay: 0.15s; }
    .project-card:nth-child(3) { transition-delay: 0.3s; }
    
    .cert-card:nth-child(1) { transition-delay: 0s; }
    .cert-card:nth-child(2) { transition-delay: 0.1s; }
    .cert-card:nth-child(3) { transition-delay: 0.2s; }
    
    .skill-card:nth-child(1) { transition-delay: 0s; }
    .skill-card:nth-child(2) { transition-delay: 0.05s; }
    .skill-card:nth-child(3) { transition-delay: 0.1s; }
    .skill-card:nth-child(4) { transition-delay: 0.15s; }
    .skill-card:nth-child(5) { transition-delay: 0.2s; }
    .skill-card:nth-child(6) { transition-delay: 0.25s; }
    .skill-card:nth-child(7) { transition-delay: 0.3s; }
    .skill-card:nth-child(8) { transition-delay: 0.35s; }
    .skill-card:nth-child(9) { transition-delay: 0.4s; }
    .skill-card:nth-child(10) { transition-delay: 0.45s; }
    .skill-card:nth-child(11) { transition-delay: 0.5s; }
`;
document.head.appendChild(style);

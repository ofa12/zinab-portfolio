// ===== Loading Screen =====
document.addEventListener('DOMContentLoaded', function() {
    // Faster loading - 1 second only
    setTimeout(function() {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.transition = 'opacity 0.5s ease, visibility 0.5s ease';
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';

        // Start animations immediately after loading
        setTimeout(initAnimations, 100);
    }, 1000);
});

// ===== Custom Cursor =====
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

if (!isTouchDevice) {
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX - 4 + 'px';
        cursorDot.style.top = mouseY - 4 + 'px';
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        cursorOutline.style.left = outlineX - 20 + 'px';
        cursorOutline.style.top = outlineY - 20 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveElements = document.querySelectorAll('a, button, .btn-luxury, .case-card, .client-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
} else {
    cursorDot.style.display = 'none';
    cursorOutline.style.display = 'none';
}

// ===== Mobile Menu =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ===== Navigation Scroll Effect =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 26, 0.95)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'rgba(10, 14, 26, 0.8)';
        navbar.style.padding = '';
    }
    lastScroll = currentScroll;
});

// ===== Hero Canvas - Particle System =====
const heroCanvas = document.getElementById('hero-canvas');
const heroCtx = heroCanvas.getContext('2d');

let heroWidth, heroHeight;
let particles = [];
const particleCount = 60; // Reduced for better performance
const connectionDistance = 150;
const mouseDistance = 200;

function resizeHeroCanvas() {
    heroWidth = window.innerWidth;
    heroHeight = window.innerHeight;
    heroCanvas.width = heroWidth;
    heroCanvas.height = heroHeight;
}

resizeHeroCanvas();
window.addEventListener('resize', resizeHeroCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * heroWidth;
        this.y = Math.random() * heroHeight;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseDistance) {
            const force = (mouseDistance - distance) / mouseDistance;
            this.vx -= (dx / distance) * force * 0.02;
            this.vy -= (dy / distance) * force * 0.02;
        }

        if (this.x < 0 || this.x > heroWidth) this.vx *= -1;
        if (this.y < 0 || this.y > heroHeight) this.vy *= -1;

        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 2) {
            this.vx = (this.vx / speed) * 2;
            this.vy = (this.vy / speed) * 2;
        }
    }

    draw() {
        heroCtx.beginPath();
        heroCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        heroCtx.fillStyle = `rgba(201, 169, 98, ${this.opacity})`;
        heroCtx.fill();
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
                const opacity = (1 - distance / connectionDistance) * 0.15;
                heroCtx.beginPath();
                heroCtx.moveTo(particles[i].x, particles[i].y);
                heroCtx.lineTo(particles[j].x, particles[j].y);
                heroCtx.strokeStyle = `rgba(201, 169, 98, ${opacity})`;
                heroCtx.lineWidth = 0.5;
                heroCtx.stroke();
            }
        }
    }
}

function animateHero() {
    heroCtx.clearRect(0, 0, heroWidth, heroHeight);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    drawConnections();
    requestAnimationFrame(animateHero);
}

animateHero();

// ===== Typing Effect =====
const typingText = document.getElementById('typing-text');
const quotes = [
    "I don't just manage accounts. I protect the work.",
    "Every brief, every revision, every deadline passes through me.",
    "The hub that connects clients to results.",
    "Bridging gaps, building trust, driving growth."
];
let quoteIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 50;

function typeEffect() {
    const currentQuote = quotes[quoteIndex];

    if (isDeleting) {
        typingText.textContent = currentQuote.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 30;
    } else {
        typingText.textContent = currentQuote.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 60;
    }

    if (!isDeleting && charIndex === currentQuote.length) {
        isDeleting = true;
        typingSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        quoteIndex = (quoteIndex + 1) % quotes.length;
        typingSpeed = 300;
    }

    setTimeout(typeEffect, typingSpeed);
}

// ===== GSAP Animations - FASTER =====
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations - faster
    gsap.to('#hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.1,
        ease: 'power3.out'
    });

    gsap.from('#hero-name-1', {
        y: 80,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out'
    });

    gsap.from('#hero-name-2', {
        y: 80,
        opacity: 0,
        duration: 0.8,
        delay: 0.35,
        ease: 'power3.out'
    });

    gsap.to('#hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Start typing effect faster
    setTimeout(typeEffect, 800);

    // Section reveals - faster and closer trigger
    const sections = document.querySelectorAll('.section-reveal');
    sections.forEach((section, index) => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 90%', // Closer to viewport
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.6, // Faster
            delay: index * 0.03, // Less stagger
            ease: 'power3.out'
        });
    });

    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: 'top 95%'
            },
            width: width + '%',
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    // Case cards stagger - faster
    gsap.from('.case-card', {
        scrollTrigger: {
            trigger: '#cases',
            start: 'top 80%'
        },
        y: 40,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out'
    });

    // Client cards stagger - faster
    gsap.from('.client-card', {
        scrollTrigger: {
            trigger: '#clients',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power3.out'
    });
}

// ===== 3D Tilt Effect for Cards =====
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    const inner = card.querySelector('.tilt-card-inner');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// ===== Hub Canvas Animation =====
const hubCanvas = document.getElementById('hub-canvas');
if (hubCanvas) {
    const hubCtx = hubCanvas.getContext('2d');
    let hubW, hubH;

    function resizeHubCanvas() {
        const container = document.getElementById('hub-container');
        hubW = container.offsetWidth;
        hubH = container.offsetHeight;
        hubCanvas.width = hubW;
        hubCanvas.height = hubH;
    }

    resizeHubCanvas();
    window.addEventListener('resize', resizeHubCanvas);

    const hubNodes = [
        { x: 0.5, y: 0.15, label: 'Client', icon: 'users' },
        { x: 0.85, y: 0.3, label: 'Content', icon: 'pen-nib' },
        { x: 0.85, y: 0.7, label: 'Design', icon: 'palette' },
        { x: 0.5, y: 0.85, label: 'Video', icon: 'video' },
        { x: 0.15, y: 0.7, label: 'Media', icon: 'bullseye' },
        { x: 0.15, y: 0.3, label: 'Web', icon: 'code' },
        { x: 0.7, y: 0.5, label: 'SEO', icon: 'search' },
        { x: 0.3, y: 0.5, label: 'PM', icon: 'tasks' }
    ];

    let hubAngle = 0;

    function drawHub() {
        hubCtx.clearRect(0, 0, hubW, hubH);
        const centerX = hubW / 2;
        const centerY = hubH / 2;
        const radius = Math.min(hubW, hubH) * 0.35;

        hubAngle += 0.002;

        hubNodes.forEach((node, i) => {
            const angle = hubAngle + (i / hubNodes.length) * Math.PI * 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;

            hubCtx.beginPath();
            hubCtx.moveTo(centerX, centerY);
            hubCtx.lineTo(x, y);
            hubCtx.strokeStyle = 'rgba(201, 169, 98, 0.15)';
            hubCtx.lineWidth = 1;
            hubCtx.stroke();

            const particlePos = (Date.now() / 2000 + i / hubNodes.length) % 1;
            const px = centerX + (x - centerX) * particlePos;
            const py = centerY + (y - centerY) * particlePos;

            hubCtx.beginPath();
            hubCtx.arc(px, py, 3, 0, Math.PI * 2);
            hubCtx.fillStyle = 'rgba(201, 169, 98, 0.6)';
            hubCtx.fill();

            hubCtx.beginPath();
            hubCtx.arc(x, y, 25, 0, Math.PI * 2);
            hubCtx.fillStyle = 'rgba(26, 35, 50, 0.9)';
            hubCtx.fill();
            hubCtx.strokeStyle = 'rgba(201, 169, 98, 0.3)';
            hubCtx.lineWidth = 1;
            hubCtx.stroke();

            hubCtx.fillStyle = '#a0a8b8';
            hubCtx.font = '10px Inter';
            hubCtx.textAlign = 'center';
            hubCtx.fillText(node.label, x, y + 35);
        });

        const gradient = hubCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 80);
        gradient.addColorStop(0, 'rgba(201, 169, 98, 0.2)');
        gradient.addColorStop(1, 'transparent');
        hubCtx.fillStyle = gradient;
        hubCtx.fillRect(centerX - 80, centerY - 80, 160, 160);

        requestAnimationFrame(drawHub);
    }

    drawHub();
}

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Glitch Effect on Hero Name =====
const heroName2 = document.getElementById('hero-name-2');

function triggerGlitch() {
    heroName2.classList.add('active');
    setTimeout(() => heroName2.classList.remove('active'), 300);
}

setInterval(() => {
    if (Math.random() > 0.7) triggerGlitch();
}, 5000);

// ===== Scroll Velocity-based Skew =====
let scrollVelocity = 0;
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    scrollVelocity = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    const skewAmount = Math.min(Math.max(scrollVelocity * 0.05, -2), 2);
    document.querySelectorAll('.case-card, .client-card').forEach(card => {
        card.style.transform = `skewY(${skewAmount}deg)`;
    });
});

let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        document.querySelectorAll('.case-card, .client-card').forEach(card => {
            card.style.transform = '';
        });
    }, 150);
});

// ===== Hero parallax =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.getElementById('hero');
    const heroContent = hero.querySelector('.hero-content');

    if (scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// ===== Button ripple effect =====
document.querySelectorAll('.btn-luxury').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(201, 169, 98, 0.3)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';

        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + 'px';
        ripple.style.top = (e.clientY - rect.top) + 'px';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to { width: 200px; height: 200px; opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// ===== Add glitch text styles =====
const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
    .glitch-text {
        position: relative;
    }
    .glitch-text::before,
    .glitch-text::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
    }
    .glitch-text.active::before {
        animation: glitch-1 0.3s ease;
        color: #ff0000;
        z-index: -1;
    }
    .glitch-text.active::after {
        animation: glitch-2 0.3s ease;
        color: #00ffff;
        z-index: -2;
    }
    @keyframes glitch-1 {
        0%, 100% { opacity: 0; transform: translate(0); }
        20% { opacity: 0.8; transform: translate(-3px, 3px); }
        40% { opacity: 0.8; transform: translate(3px, -3px); }
        60% { opacity: 0.8; transform: translate(-3px, -3px); }
        80% { opacity: 0.8; transform: translate(3px, 3px); }
    }
    @keyframes glitch-2 {
        0%, 100% { opacity: 0; transform: translate(0); }
        20% { opacity: 0.8; transform: translate(3px, -3px); }
        40% { opacity: 0.8; transform: translate(-3px, 3px); }
        60% { opacity: 0.8; transform: translate(3px, 3px); }
        80% { opacity: 0.8; transform: translate(-3px, -3px); }
    }
`;
document.head.appendChild(glitchStyle);

heroName2.setAttribute('data-text', 'ALI');
heroName2.classList.add('glitch-text');

// ===== Prefers reduced motion =====
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.marquee-content').forEach(el => el.style.animation = 'none');
    document.querySelectorAll('.float-animation').forEach(el => el.style.animation = 'none');
    document.querySelectorAll('.section-reveal').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}

console.log('Zinab Ali Portfolio - All animations initialized');
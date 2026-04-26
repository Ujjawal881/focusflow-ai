// ===============================
// 📱 MOBILE MENU TOGGLE
// ===============================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});


// ===============================
// 🔗 SMOOTH SCROLLING
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ===============================
// 📱 CLOSE MENU AFTER CLICK
// ===============================
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


// ===============================
// 🎬 SCROLL REVEAL (PRO)
// ===============================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('section, .card, .testimonial-card, .stat').forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});


// ===============================
// 🧭 ACTIVE NAV LINK HIGHLIGHT
// ===============================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
});


// ===============================
// 🌟 NAVBAR SHADOW ON SCROLL
// ===============================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


// ===============================
// ✨ BUTTON CLICK FEEDBACK
// ===============================
const buttons = document.querySelectorAll('.cta-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.innerText = "Loading...";
        setTimeout(() => {
            btn.innerText = "Started 🚀";
        }, 1000);
    });
});
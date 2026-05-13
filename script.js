/* ========================================
   Diya Anjana — Portfolio JS
   Vanilla JS · 3D tilt · parallax · reveal
======================================== */

// Loader
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hide'), 400);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Typing
const phrases = [
  'Flutter mobile apps.',
  'machine learning systems.',
  'FastAPI backends.',
  'data dashboards.',
  'things that matter.'
];
const typingEl = document.getElementById('typing');
let pIndex = 0, cIndex = 0, deleting = false;
function type() {
  const current = phrases[pIndex];
  typingEl.textContent = current.slice(0, cIndex);
  if (!deleting && cIndex < current.length) { cIndex++; setTimeout(type, 70); }
  else if (deleting && cIndex > 0) { cIndex--; setTimeout(type, 35); }
  else {
    deleting = !deleting;
    if (!deleting) pIndex = (pIndex + 1) % phrases.length;
    setTimeout(type, deleting ? 1400 : 300);
  }
}
type();

// Navbar scroll
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 30);
  toTop.classList.toggle('show', y > 500);
  const pos = y + 120;
  sections.forEach(sec => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navLinkEls.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + sec.id));
    }
  });
  // Parallax background shapes
  document.querySelectorAll('.shape').forEach((s, i) => {
    s.style.transform = `translateY(${y * (0.05 + i * 0.03)}px)`;
  });
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const saved = localStorage.getItem('theme');
if (saved === 'light') { document.documentElement.setAttribute('data-theme', 'light'); themeIcon.className = 'fa-solid fa-sun'; }
themeToggle.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  if (isLight) {
    document.documentElement.removeAttribute('data-theme');
    themeIcon.className = 'fa-solid fa-moon'; localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.className = 'fa-solid fa-sun'; localStorage.setItem('theme', 'light');
  }
});

// Back to top
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.fill').forEach(f => { f.style.width = f.dataset.pct + '%'; });
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 3D Tilt — applied to project cards, tech cards, info cards, contact cards, t-card
const tiltSelectors = '.project, .tech, .info-card, .contact-card, .t-card, .resume-card, .about-photo';
document.querySelectorAll(tiltSelectors).forEach(el => {
  el.classList.add('tilt');
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const ry = (x - 0.5) * 14;   // rotateY
    const rx = (0.5 - y) * 12;   // rotateX
    el.style.setProperty('--ry', ry + 'deg');
    el.style.setProperty('--rx', rx + 'deg');
  });
  el.addEventListener('mouseleave', () => {
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  });
});

// Hero parallax (mouse)
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroVisual.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
  });
  hero.addEventListener('mouseleave', () => {
    heroVisual.style.transform = 'rotateY(0) rotateX(0)';
  });
}

// Contact form
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (!data.get('name') || !data.get('email') || !data.get('message')) {
    note.textContent = '⚠ Please fill all fields.'; note.style.color = '#f5576c'; return;
  }
  note.textContent = '✓ Thanks! Your message has been noted. I will get back to you soon.';
  note.style.color = 'var(--accent)';
  form.reset();
});

// Project thumb mouse tracking shimmer
document.querySelectorAll('.project').forEach(p => {
  const thumb = p.querySelector('.thumb');
  if (!thumb) return;
  p.addEventListener('mousemove', (e) => {
    const r = thumb.getBoundingClientRect();
    thumb.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    thumb.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});

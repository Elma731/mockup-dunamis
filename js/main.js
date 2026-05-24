/* ================================================
   HAVEN & CO. — MAIN JS
   ================================================ */

// ─── NAVBAR SCROLL ───
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    closeMobileMenu();
  });
});

// ─── MOBILE MENU ───
const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');
const mobileClose  = document.getElementById('mobileMenuClose');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMobileMenu);
mobileClose.addEventListener('click', closeMobileMenu);

// Close on overlay click (outside nav links)
mobileMenu.addEventListener('click', (e) => {
  if (e.target === mobileMenu) closeMobileMenu();
});

// ─── SCROLL REVEAL ───
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── PARALLAX — DETAIL GRID IMAGES ───
const parallaxImgs = document.querySelectorAll('.parallax-img');

function applyParallax() {
  if (window.innerWidth < 768) return; // skip on mobile
  const scrollY = window.scrollY;

  parallaxImgs.forEach(img => {
    const wrap   = img.parentElement;
    const rect   = wrap.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const offset = (window.innerHeight / 2 - center) * 0.15;
    img.style.transform = `translateY(${offset}px)`;
  });
}

window.addEventListener('scroll', applyParallax, { passive: true });
applyParallax();

// ─── APARTMENT LISTING — Image hover already handled by CSS ───
// (scale(1.02) + color transition via CSS .apartment-item:hover rules)

// ─── SCROLL TO TOP ───
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── CONTACT FORM VALIDATION ───
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  this.querySelectorAll('[required]').forEach(field => {
    field.classList.remove('error');
    if (!field.value.trim()) {
      field.classList.add('error');
      valid = false;
    }
  });

  if (valid) {
    const btn = this.querySelector('.submit-btn');
    btn.textContent = 'Enquiry Sent';
    btn.disabled = true;
    this.querySelectorAll('input, select, textarea').forEach(f => f.disabled = true);
  }
});

// Clear error state on interaction
contactForm.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('focus', () => field.classList.remove('error'));
  field.addEventListener('change', () => field.classList.remove('error'));
});

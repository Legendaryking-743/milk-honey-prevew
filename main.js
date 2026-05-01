// Milk & Honey Grill — main.js

// Nav scroll shadow
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
    });
  });
}

// Scroll-in animations
const animateEls = document.querySelectorAll(
  '.highlight-card, .rt-card, .about-text, .about-quote, .hcp-box'
);
if ('IntersectionObserver' in window && animateEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.12 });

  animateEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(el);
  });
}

// Review form submission
const reviewForm = document.getElementById('reviewForm');
const formSuccess = document.getElementById('formSuccess');
if (reviewForm) {
  reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    // Simulate submission
    reviewForm.style.display = 'none';
    if (formSuccess) {
      formSuccess.style.display = 'block';
    }
  });
}

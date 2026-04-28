/* ============================================
   MUTHU KUMAR T — Portfolio JS
============================================ */

// ── CUSTOM CURSOR ───────────────────────────
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top  = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  dot.style.opacity = '0';
  ring.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  dot.style.opacity = '1';
  ring.style.opacity = '1';
});


// ── NAVBAR SCROLL ──────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});


// ── HAMBURGER MENU ─────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ── SCROLL REVEAL ──────────────────────────
const revealEls = document.querySelectorAll('.reveal, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');

      // Animate skill bars when skill cards are revealed
      const fill = entry.target.querySelector('.skill-fill');
      if (fill) {
        const targetW = fill.getAttribute('data-w');
        fill.style.width = targetW + '%';
      }
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));


// ── SKILL BAR ANIMATION (in case already visible) ─
document.querySelectorAll('.skill-card').forEach(card => {
  const fill = card.querySelector('.skill-fill');
  if (!fill) return;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      fill.style.width = fill.getAttribute('data-w') + '%';
      obs.disconnect();
    }
  }, { threshold: 0.3 });
  obs.observe(card);
});


// ── ACTIVE NAV LINK ON SCROLL ─────────────
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));


// ── CONTACT FORM ──────────────────────────
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const success   = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();

  // Button loading state
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  // Simulate send (replace with real form service like Formspree / EmailJS)
  setTimeout(() => {
    submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
    submitBtn.disabled = false;
    success.classList.add('show');
    form.reset();

    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1600);
});


// ── SMOOTH SCROLL FOR OLDER BROWSERS ──────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── HERO CODE CARD PARALLAX ──────────────
const codeCard = document.querySelector('.code-card');
if (codeCard) {
  document.addEventListener('mousemove', e => {
    const { innerWidth: W, innerHeight: H } = window;
    const x = (e.clientX / W - 0.5) * 10;
    const y = (e.clientY / H - 0.5) * -5;
    codeCard.style.transform = `perspective(1000px) rotateY(${-8 + x}deg) rotateX(${4 + y}deg)`;
  });
}


// ── TYPING EFFECT FOR HERO TAGLINE ────────
const taglineEl = document.querySelector('.hero-tagline');
if (taglineEl) {
  const phrases = [
    'Python Developer · AI Enthusiast · Web Developer',
    'Computer Vision Engineer · Problem Solver',
    'Fresher Software Developer · Learner',
  ];
  let pIdx = 0, cIdx = 0, deleting = false;

  function type() {
    const current = phrases[pIdx];
    if (!deleting) {
      taglineEl.textContent = current.slice(0, cIdx + 1);
      cIdx++;
      if (cIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      taglineEl.textContent = current.slice(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 40 : 70);
  }

  // Start after hero reveal
  setTimeout(type, 1200);
}


// ── PROJECT CARD TILT ─────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  });
});


// ── STAT COUNTER ANIMATION ────────────────
function animateCount(el, target, suffix = '') {
  let current = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, 30);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const val = el.textContent;
        const num = parseFloat(val);
        const suffix = val.includes('+') ? '+' : '';
        if (!isNaN(num)) animateCount(el, num, suffix);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-grid');
if (statsSection) statsObserver.observe(statsSection);

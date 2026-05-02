// ===== AOS INIT =====
AOS.init({ duration: 680, once: true, offset: 70, easing: 'ease-out-cubic' });

// ===== NAVBAR SCROLL =====
const mainNav = document.getElementById('mainNav');
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }

  if (window.scrollY > 350) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  highlightActiveNav();
});

// ===== SCROLL TO TOP =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 78;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navMenu = document.getElementById('navMenu');
    if (navMenu.classList.contains('show')) {
      document.querySelector('.navbar-toggler').click();
    }
  });
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

function highlightActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.min(Math.ceil(increment * step), target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

// ===== SWIPER =====
new Swiper('.amenitiesSwiper', {
  slidesPerView: 1,
  spaceBetween: 22,
  loop: true,
  autoplay: { delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  breakpoints: {
    576:  { slidesPerView: 2 },
    768:  { slidesPerView: 3 },
    1200: { slidesPerView: 4 }
  }
});

// ===== MATH CAPTCHA =====
let captchaCorrectAnswer = 0;

function generateCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  const useAdd = Math.random() > 0.4;

  let question, answer;
  if (useAdd) {
    question = `${a} + ${b}`;
    answer = a + b;
  } else {
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    question = `${big} − ${small}`;
    answer = big - small;
  }

  captchaCorrectAnswer = answer;
  document.getElementById('captchaQuestion').textContent = question;
  const input = document.getElementById('captchaAnswer');
  if (input) input.value = '';
  const err = document.getElementById('captchaError');
  if (err) err.classList.add('d-none');
}

function refreshCaptcha() {
  generateCaptcha();
}

// ===== HERO FORM =====
function submitHeroForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('[type="submit"]');
  const orig = btn.innerHTML;

  btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Thank You! We\'ll Call You Soon';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
      form.reset();
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 4500);
  }, 1400);
}

// ===== CONTACT FORM =====
function submitContactForm(e) {
  e.preventDefault();

  const userAnswer = parseInt(document.getElementById('captchaAnswer').value, 10);
  const errEl = document.getElementById('captchaError');

  if (isNaN(userAnswer) || userAnswer !== captchaCorrectAnswer) {
    errEl.classList.remove('d-none');
    document.getElementById('captchaAnswer').focus();
    generateCaptcha();
    return;
  }

  errEl.classList.add('d-none');

  const btn = e.target.querySelector('[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
  btn.disabled = true;

  setTimeout(() => {
    e.target.style.display = 'none';
    document.getElementById('formSuccess').classList.remove('d-none');
    generateCaptcha();
  }, 1400);
}

// ===== GALLERY LIGHTBOX =====
const galleryImageMap = {
  'gi-exterior': 'images/exterior view.jfif',
  'gi-living':   'images/living room.jfif',
  'gi-kitchen':  'images/kitchen.jfif',
  'gi-bedroom':  'images/bedroom.jfif',
  'gi-garden':   'images/landscaped garden.jfif',
  'gi-gym':      'images/fitness center.jfif',
  'gi-club':     'images/clubhouse.jfif',
  'gi-pool':     'images/pool area.jfif',
  'gi-play':     'images/kids play area.jfif',
};

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const ph = item.querySelector('.gallery-ph');
    const label = item.querySelector('.gallery-ph span')?.textContent || 'Gallery';

    const imgClass = Array.from(ph.classList).find(c => galleryImageMap[c]);
    const imgSrc = imgClass ? galleryImageMap[imgClass] : null;

    const existing = document.getElementById('simpleLightbox');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'simpleLightbox';
    modal.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;
      display:flex;align-items:center;justify-content:center;
      backdrop-filter:blur(8px);cursor:zoom-out;padding:20px;
    `;

    modal.innerHTML = imgSrc ? `
      <div style="text-align:center;max-width:900px;width:100%">
        <img src="${imgSrc}" alt="${label}"
          style="max-width:100%;max-height:80vh;border-radius:14px;
                 box-shadow:0 24px 80px rgba(0,0,0,0.6);
                 border:2px solid rgba(124,58,237,0.4);object-fit:contain;">
        <p style="color:rgba(255,255,255,0.75);margin-top:14px;font-family:'Playfair Display',serif;font-size:1.1rem;">${label}</p>
        <p style="color:rgba(255,255,255,0.35);font-size:12px;margin-top:4px;">Click anywhere to close</p>
      </div>` : `
      <div style="text-align:center;color:#fff;padding:30px">
        <p>${label}</p><p style="color:rgba(255,255,255,0.4);font-size:12px;margin-top:12px">Click to close</p>
      </div>`;

    modal.addEventListener('click', () => modal.remove());
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', esc); }
    });
    document.body.appendChild(modal);
  });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  generateCaptcha();
});

/* =============================================
   EXAUCÉ HAMELO — PORTFOLIO
   script.js — Interactions, Animations & EmailJS
   ============================================= */

/* === EMAILJS CONFIG === */
const EMAILJS_PUBLIC_KEY  = '0T2dkV0ezIND83RPz';
const EMAILJS_SERVICE_ID  = 'service_043epg8';
const EMAILJS_TEMPLATE_ID = 'template_27dw8x1';

/* === SMOOTH SCROLL & NAVBAR ACTIVE === */
const navbar = document.getElementById('navbar');

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top    = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
  navbar.style.background = scrollY > 60
    ? 'rgba(11,11,11,0.97)'
    : 'rgba(11,11,11,0.85)';
}
window.addEventListener('scroll', setActiveNav, { passive: true });

/* === MOBILE NAV TOGGLE === */
const navToggle  = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const spans  = navToggle.querySelectorAll('span');
  const isOpen = navLinksEl.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translateY(7px)'  : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translateY(-7px)' : '';
});

navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '1';
    });
  });
});

/* === INTERSECTION OBSERVER — REVEAL === */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-bar-fill').forEach(fill => {
        fill.style.width = fill.getAttribute('data-width') + '%';
      });
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));

/* === SKILL BAR ANIMATION === */
const skillFills   = document.querySelectorAll('.skill-bar-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.getAttribute('data-width') + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(el => skillObserver.observe(el));

/* === SMOOTH SCROLL pour liens ancres === */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* === HERO: fade-in au chargement === */
window.addEventListener('load', () => {
  // Initialiser EmailJS
  emailjs.init(EMAILJS_PUBLIC_KEY);

  document.querySelectorAll('#hero .reveal').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
});

/* === PROJECT CARDS: effet tilt === */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform  = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'transform 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* === CURSOR BLINK sur le titre hero === */
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.style.borderRight  = '2px solid var(--gold)';
  heroTitle.style.paddingRight = '4px';
  setTimeout(() => {
    heroTitle.style.borderRight  = 'none';
    heroTitle.style.paddingRight = '0';
  }, 3000);
}

/* === BARRE DE PROGRESSION AU SCROLL === */
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0;
  height: 2px;
  background: linear-gradient(90deg, #d4af37, #f1d06b);
  z-index: 9999; width: 0;
  transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / total * 100) + '%';
}, { passive: true });

/* === COMPTEUR ANIMÉ DES STATS === */
const statNums    = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const raw    = el.textContent;
    const num    = parseInt(raw);
    if (isNaN(num)) return;
    const suffix = raw.replace(String(num), '');
    let start    = 0;
    const step   = Math.max(30, 1200 / num);
    const timer  = setInterval(() => {
      start++;
      el.textContent = start + suffix;
      if (start >= num) clearInterval(timer);
    }, step);
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });
statNums.forEach(el => statObserver.observe(el));

/* =============================================
   EMAILJS — FORMULAIRE DE CONTACT
   ============================================= */

const contactForm    = document.getElementById('contactForm');
const submitBtn      = document.getElementById('submitBtn');
const formFeedback   = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Récupérer les valeurs
    const name    = document.getElementById('contactName').value.trim();
    const email   = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    // Validation simple
    if (!name || !email || !message) {
      showFeedback('Veuillez remplir tous les champs.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showFeedback('Veuillez entrer une adresse email valide.', 'error');
      return;
    }

    // État de chargement
    setLoading(true);

    // Envoi via EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      name:    name,
      email:   email,
      message: message
    })
    .then(() => {
      showFeedback('✅ Message envoyé avec succès ! Je vous répondrai très bientôt.', 'success');
      contactForm.reset();
      setLoading(false);
    })
    .catch((error) => {
      console.error('EmailJS error:', error);
      showFeedback('❌ Une erreur est survenue. Réessayez ou contactez-moi directement par email.', 'error');
      setLoading(false);
    });
  });
}

/* --- Helpers --- */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setLoading(isLoading) {
  if (!submitBtn) return;
  submitBtn.disabled     = isLoading;
  submitBtn.innerHTML    = isLoading
    ? '<span class="btn-spinner"></span> Envoi en cours...'
    : 'Envoyer le message <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>';
}

function showFeedback(msg, type) {
  if (!formFeedback) return;
  formFeedback.textContent  = msg;
  formFeedback.className    = 'form-feedback ' + type;
  formFeedback.style.display = 'block';
  // Masquer après 6 secondes pour les succès
  if (type === 'success') {
    setTimeout(() => { formFeedback.style.display = 'none'; }, 6000);
  }
}

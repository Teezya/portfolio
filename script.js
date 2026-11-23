const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

let language = 'ru';
const langToggle = document.getElementById('langToggle');
langToggle?.addEventListener('click', () => {
  language = language === 'ru' ? 'en' : 'ru';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-ru][data-en]').forEach(el => {
    const value = el.dataset[language];
    if (value !== undefined) el.innerHTML = value;
  });
  langToggle.textContent = language === 'ru' ? 'EN' : 'RU';
});

// Subtle pointer movement on the portrait card (disabled on touch devices).
const portrait = document.querySelector('.portrait-frame');
if (portrait && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  portrait.addEventListener('mousemove', e => {
    const r = portrait.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    portrait.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
  });
  portrait.addEventListener('mouseleave', () => portrait.style.transform = '');
}


// Premium interaction layer: staggered reveal, gentle card tilt and scroll progress.
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionOK) {
  document.querySelectorAll('.service-card, .work-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty('--pointer-x', `${px * 7}px`);
      card.style.setProperty('--pointer-y', `${py * 7}px`);
      if (card.classList.contains('service-card')) {
        card.style.transform = `translate3d(${px * 3}px, ${-8 + py * 3}px, 0)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
    });
  });

  // Gentle portrait parallax while scrolling, disabled on smaller screens.
  const heroVisual = document.querySelector('.hero-visual');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking || !heroVisual || window.innerWidth < 800) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rect = heroVisual.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight * .5 - rect.top) / (window.innerHeight + rect.height)));
      heroVisual.style.setProperty('--scroll-shift', `${progress * 18}px`);
      heroVisual.style.transform = `translate3d(0, ${progress * -10}px, 0)`;
      ticking = false;
    });
  }, { passive: true });
}

// Ensure social links are explicit and open safely.
document.querySelectorAll('.contact-actions a, .footer-socials a').forEach(link => {
  if (link.href.startsWith('https://t.me/') || link.href.includes('instagram.com/')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
});

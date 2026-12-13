// AM Technexus Labs, main.js
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mob');

  // Scroll shadow on nav
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('stuck', window.scrollY > 8);
  }, { passive: true });

  // Highlight active nav link across all pages
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isProductPage = page === 'products.html' || page === 'websites.html' || page.startsWith('nexus');
  document.querySelectorAll('.nav__links > li > a').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === page || (isProductPage && href === 'products.html')) {
      a.classList.add('active');
    }
  });

  // Hamburger toggle
  if (ham && mob) {
    ham.addEventListener('click', () => {
      const open = mob.classList.toggle('open');
      ham.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mob.classList.contains('open')) {
        mob.classList.remove('open');
        ham.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav__mob a').forEach(a => {
    a.addEventListener('click', () => {
      mob?.classList.remove('open');
      ham?.classList.remove('open');
      ham?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Fade-up on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});

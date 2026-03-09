/* ─────────────────────────────────────────────
   PACHAMAMA — Shared Components
   Injects <header> and <footer> into every page
   ───────────────────────────────────────────── */

(function () {
  'use strict';

  /* ─── Navigation links ─── */
  const NAV_LINKS = [
    { href: 'index.html',          label: 'Inicio' },
    { href: 'clean.html',          label: 'Clean' },
    { href: 'click-and-go.html',   label: 'Click & Go' },
    { href: 'pachamama-home.html', label: 'Pachamama Home' },
    { href: 'nosotros.html',       label: 'Nosotros' },
    { href: 'experiencia.html',    label: 'Experiencia' },
    { href: 'garantia-viva.html',  label: 'Garantía Viva' },
    { href: 'contacto.html',       label: 'Contacto' },
  ];

  /* ─── Footer links ─── */
  const FOOTER_LINKS = [
    { href: '#', label: 'Cobertura' },
    { href: '#', label: 'Alianzas' },
    { href: '#', label: 'Política de garantías' },
    { href: '#', label: 'Política de pagos' },
    { href: '#', label: 'Términos y condiciones' },
  ];

  /* ─── Helpers ─── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  function navItems () {
    return NAV_LINKS.map(({ href, label }) => {
      const active = href === currentPage ? ' aria-current="page"' : '';
      return `<li><a href="${href}"${active}>${label}</a></li>`;
    }).join('\n        ');
  }

  function footerItems () {
    return FOOTER_LINKS.map(({ href, label }) =>
      `<a href="${href}">${label}</a>`
    ).join('\n      ');
  }

  /* ─── Header markup ─── */
  function buildHeader () {
    const header = document.getElementById('site-header');
    if (!header) return;

    header.innerHTML = `
    <div class="container navbar">
      <a href="index.html" class="brand" aria-label="Ir al inicio">
        <img src="assets/img/logo.webp" alt="PACHAMAMA" class="nav-logo">
      </a>
      <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links">
        ${navItems()}
      </ul>
    </div>`;

    /* Hamburger toggle */
    const toggle = header.querySelector('.nav-toggle');
    const links  = header.querySelector('.nav-links');

    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    /* Dark-nav scroll behaviour (homepage only) */
    if (document.body.classList.contains('page-home')) {
      const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ─── Footer markup ─── */
  function buildFooter () {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.classList.add('footer');
    footer.innerHTML = `
    <div class="container footer-inner">
      <a href="index.html" class="footer-brand" aria-label="Inicio">
        <img src="assets/img/logo.webp" alt="PACHAMAMA" class="footer-logo">
      </a>
      <nav class="footer-links" aria-label="Links de pie de página">
        ${footerItems()}
      </nav>
    </div>`;
  }

  /* ─── Fade-in on scroll ─── */
  function initFadeIn () {
    const els = document.querySelectorAll('.fade-in');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); o.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
  }

  /* ─── Accordion ─── */
  function initAccordion () {
    document.querySelectorAll('.accordion-item').forEach(item => {
      const btn     = item.querySelector('.accordion-header');
      const content = item.querySelector('.accordion-content');
      if (!btn || !content) return;
      btn.addEventListener('click', () => {
        const active = item.classList.toggle('active');
        content.style.maxHeight = active ? content.scrollHeight + 'px' : null;
      });
    });
  }

  /* ─── Init ─── */
  document.addEventListener('DOMContentLoaded', () => {
    buildHeader();
    buildFooter();
    initFadeIn();
    initAccordion();
  });
})();

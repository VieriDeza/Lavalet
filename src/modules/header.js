import { gsap } from 'gsap';

const desktopQuery = window.matchMedia('(min-width: 64em)');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initHeader() {
  const header = document.querySelector('[data-header]');
  const toggle = header?.querySelector('[data-nav-toggle]');
  const nav = header?.querySelector('[data-nav]');
  if (!header || !toggle || !nav) return;

  const navLinks = Array.from(nav.querySelectorAll('a'));
  const focusables = [header.querySelector('.brand'), toggle, header.querySelector('.mobile-cart'), ...navLinks].filter(Boolean);
  let lastY = window.scrollY;
  let ticking = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open, { restoreFocus = true } = {}) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar men\u00FA' : 'Abrir men\u00FA');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('is-menu-locked', open);

    if (open) {
      header.classList.remove('is-hidden');
      if (!reducedMotionQuery.matches) {
        gsap.fromTo(
          navLinks,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.1, ease: 'power3.out', overwrite: true }
        );
      }
      navLinks[0]?.focus({ preventScroll: true });
    } else {
      gsap.set(navLinks, { clearProps: 'all' });
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen()) setOpen(false, { restoreFocus: false });
    });
  });
  window.addEventListener('hashchange', () => {
    if (isOpen()) setOpen(false, { restoreFocus: false });
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (event.key !== 'Tab') return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && isOpen()) setOpen(false, { restoreFocus: false });
    gsap.set(navLinks, { clearProps: 'all' });
  });

  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));

  function update() {
    ticking = false;
    const y = window.scrollY;
    const delta = y - lastY;
    header.classList.toggle('is-solid', y > 40);
    if (!isOpen() && delta !== 0) {
      if (delta > 2 && y > 240 && desktopQuery.matches) header.classList.add('is-hidden');
      else if (delta < -2 || y <= 240) header.classList.remove('is-hidden');
    }
    lastY = y;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();
}

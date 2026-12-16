import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

// Anima el contenido de una vista y devuelve la funcion que lo deshace por completo.
// Con prefers-reduced-motion no se crea ninguna animacion. Si algo falla, se revierte
// todo para que el contenido quede visible.
export function initViewAnimations(root, { intro = false } = {}) {
  const mm = gsap.matchMedia();
  let failed = false;

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    try {
      if (intro) heroIntro(root);
      revealOnScroll(root);
      revealProducts(root);
      parallax(root);
      return bottleMotion(root);
    } catch (error) {
      failed = true;
      console.error('Animaciones desactivadas:', error);
    }
  });

  if (failed) mm.revert();
  else window.requestAnimationFrame(() => ScrollTrigger.refresh());
  return () => mm.revert();
}

function heroIntro(root) {
  const image = root.querySelector('.hero__image');
  if (!image && !root.querySelector(".bottle-cutout")) return;
  const lines = root.querySelectorAll('[data-hero="line"]');
  const items = root.querySelectorAll('[data-hero="item"]');
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from(image || root.querySelector(".bottle-cutout"), { scale: .94, opacity: .25, duration: 1.5, ease: 'power2.out' }, 0)
    .from(lines, { yPercent: 110, duration: 1, stagger: 0.12 }, 0.15)
    .from(items, { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.45);
}

function revealOnScroll(root) {
  gsap.utils.toArray('[data-reveal]', root).forEach((element) => {
    gsap.from(element, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 90%', once: true },
    });
  });
}

function revealProducts(root) {
  const cards = gsap.utils.toArray('[data-featured-products] .product-card', root);
  if (cards.length === 0) return;
  gsap.set(cards, { opacity: 0, y: 36 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', overwrite: true }),
  });
}

function parallax(root) {
  const hero = root.querySelector('.hero');
  const heroImage = root.querySelector('.hero__image');
  if (hero && heroImage) {
    gsap.to(heroImage, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  gsap.utils.toArray('[data-parallax]', root).forEach((element) => {
    const amount = parseFloat(element.dataset.parallax) || 0;
    gsap.fromTo(
      element,
      { y: -amount },
      {
        y: amount,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });
}

function bottleMotion(root) {
  const stage = root.querySelector('.bottle-stage');
  if (!stage) return;
  const bottle = stage.querySelector('.bottle-cutout');
  const scroll = stage.querySelector('.bottle-scroll');
  const floating = stage.querySelector('.bottle-float');
  const shadow = stage.querySelector('.bottle-shadow');
  const halo = root.querySelector('.bottle-halo');
  const hero = root.querySelector('.hero');
  const mobile = () => window.innerWidth < 1024;
  gsap.to(scroll, {
    y: () => mobile() ? 32 : 70,
    rotation: () => mobile() ? 4 : 7,
    scale: .96, ease: 'none', invalidateOnRefresh: true,
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .8 }
  });
  // Independent layers prevent scroll, float and pointer transforms competing.
  const idle = gsap.timeline({ repeat: -1, yoyo: true, paused: true,
    defaults: { duration: 2.8, ease: 'sine.inOut' } });
  idle.fromTo(floating, { y: 5, rotation: -2 }, { y: -13, rotation: 2 }, 0)
      .fromTo(shadow, { scaleX: 1, opacity: .72 }, { scaleX: .78, opacity: .4 }, 0)
      .fromTo(halo, { opacity: .65 }, { opacity: 1 }, 0);
  let visible = false;
  const sync = () => { if (visible && !document.hidden) idle.play(); else idle.pause(); };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting; sync();
  }, { threshold: .05 });
  observer.observe(stage);
  document.addEventListener('visibilitychange', sync);
  const move = e => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    gsap.to(bottle, { rotationY: ((e.clientX-r.left)/r.width-.5)*22,
      rotationX: -((e.clientY-r.top)/r.height-.5)*12, duration: .5, overwrite: 'auto' });
  };
  const reset = () => gsap.to(bottle, { rotationY: 0, rotationX: 0, duration: .6, overwrite: 'auto' });
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerleave', reset);
  return () => {
    observer.disconnect(); document.removeEventListener('visibilitychange', sync);
    stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', reset);
    idle.kill(); gsap.killTweensOf(bottle);
  };
}

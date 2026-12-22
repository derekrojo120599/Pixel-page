import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

// 1. Lenis smooth scroll synced with GSAP ScrollTrigger
let lenis: Lenis | null = null;
if (!prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// 2. Smart navbar: hide on scroll down, reveal on scroll up + scroll progress bar
const header = document.querySelector<HTMLElement>('.site-header');
const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
let lastY = window.scrollY;

window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maxScroll))})`;
    }
    if (header) {
      if (y > 140 && y > lastY + 6) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 6 || y < 80) {
        header.classList.remove('is-hidden');
      }
      header.classList.toggle('is-scrolled', y > 24);
    }
    lastY = y;
  },
  { passive: true }
);

if (!prefersReducedMotion) {
  // 3. Hero entrance choreography (defers until the one-shot intro finishes when active)
  const heroEl = document.getElementById('top');
  const heroLines = document.querySelectorAll('#top .line-reveal');
  const heroFadeEls = document.querySelectorAll('#top [data-hero-fade]');
  const runHeroEntrance = () => {
    if (heroLines.length) {
      gsap.fromTo(
        heroLines,
        { yPercent: 112, rotate: 2.4, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        }
      );
    }
    if (heroFadeEls.length) {
      gsap.fromTo(
        heroFadeEls,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }
  };

  if (heroEl?.dataset.intro === 'playing') {
    window.addEventListener('pixel:hero-reveal', runHeroEntrance, { once: true });
  } else {
    runHeroEntrance();
  }

  // 4. Desktop subtle Hero depth scrub on scroll
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const heroInner = document.querySelector('#top .hero-content');
    const heroMark = document.querySelector('#top .hero-stage');
    if (heroInner) {
      gsap.to(heroInner, {
        y: -50,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
    if (heroMark) {
      gsap.to(heroMark, {
        y: -90,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  });

  // 5. Masked line-by-line ScrollTrigger reveals
  document.querySelectorAll<HTMLElement>('[data-lines]').forEach((group) => {
    const lines = group.querySelectorAll('.line-reveal');
    if (!lines.length) return;
    gsap.fromTo(
      lines,
      { yPercent: 112, rotate: 2.2, opacity: 0 },
      {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // 6. Staggered card/row reveals
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((container) => {
    const children = container.querySelectorAll('[data-stagger-item]');
    if (!children.length) return;
    gsap.fromTo(
      children,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      }
    );
  });

  // 7. Scroll-scrubbed kinetic marquee bridge
  document.querySelectorAll<HTMLElement>('[data-scrub-marquee]').forEach((track) => {
    gsap.fromTo(
      track,
      { xPercent: -6 },
      {
        xPercent: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: track.parentElement || track,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      }
    );
  });

  // 8. Magnetic CTA buttons on fine-pointer devices
  if (isFinePointer) {
    document.querySelectorAll<HTMLElement>('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
        gsap.to(btn, { x, y, duration: 0.35, ease: 'power3.out' });
      });
      btn.addEventListener('pointerleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }
}

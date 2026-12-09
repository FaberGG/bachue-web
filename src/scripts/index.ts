import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';
import { initLenis } from './motion/lenis';
import { fitText } from './motion/fit';
import { initMenu } from './motion/menu';
import { initBackground } from './motion/background';
import { initCursor } from './motion/cursor';
import {
  initSplit,
  initReveal,
  initParallax,
  initServices,
  initCaseStudy,
  initAccordion,
  initFooter,
  initClosing,
  initVideos,
} from './motion/sections';

gsap.registerPlugin(ScrollTrigger, SplitText);

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function boot() {
  // Fuentes listas antes de medir (fit, SplitText, pins). Máx. 2.5 s de espera.
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
  fitText();

  const lenis: Lenis | null = reduced ? null : initLenis();
  const bg = initBackground(reduced);
  initMenu(lenis);
  initAccordion();
  initVideos(reduced);
  initPause(bg);

  html.classList.add('logo-hidden');

  if (!reduced) {
    initCursor();
    initServices();
    initCaseStudy();
    initSplit();
    initReveal();
    initParallax();
    initClosing();
    initFooter();
    initHeroScroll();
  }
  // Después de los pins: así sus posiciones ya incluyen el espacio de los pin-spacers
  initNavTheme(bg);

  // Salida del loader + intro del hero
  requestAnimationFrame(() => {
    html.classList.add('is-loaded');
    if (!reduced) heroIntro();
    ScrollTrigger.refresh();
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      fitText();
      ScrollTrigger.refresh();
    }, 200);
  });
}

function heroIntro() {
  const chars = document.querySelectorAll('.hero__char > span');
  const question = document.querySelector<HTMLElement>('.hero__question');
  const tl = gsap.timeline({ delay: 0.55 });
  tl.fromTo(chars, { y: 0, yPercent: 105 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.06 });
  if (question) {
    const split = SplitText.create(question, { type: 'lines,words', linesClass: 'split-line', mask: 'lines' });
    gsap.set(split.words, { yPercent: 110 });
    tl.to(split.words, { yPercent: 0, duration: 0.75, stagger: 0.05, ease: 'power3.out', onComplete: () => split.revert() }, 0.5);
  }
  tl.from('.hero__meta, .hero__controls', { autoAlpha: 0, y: 20, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0.7);
}

/** El hero se desvanece al salir (autoAlpha 1→0, scrub .1). */
function initHeroScroll() {
  gsap.to('[data-hero-fade]', {
    autoAlpha: 0,
    yPercent: -8,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.1 },
  });
  gsap.to('.hero__controls', {
    autoAlpha: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '30% top', scrub: 0.1 },
  });
}

/** Color de la nav por sección (data-nav) + logo oculto en el hero + estado del fondo. */
function initNavTheme(bg: ReturnType<typeof initBackground>) {
  const setColor = (theme: string | undefined) =>
    html.style.setProperty('--nav-color', theme === 'dark' ? 'var(--c-ink)' : 'var(--c-paper)');

  document.querySelectorAll<HTMLElement>('[data-nav]:not(header)').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 4%',
      end: 'bottom 4%',
      onToggle: (self) => self.isActive && setColor(sec.dataset.nav),
    });
    if (sec.dataset.bgState) {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => self.isActive && bg.setState(Number(sec.dataset.bgState)),
      });
    }
  });

  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom 15%',
    onLeave: () => html.classList.remove('logo-hidden'),
    onEnterBack: () => {
      html.classList.add('logo-hidden');
      bg.setState(0);
    },
  });
}

/** Botón "Pausar animación": detiene el fondo, los loops CSS y los videos. */
function initPause(bg: ReturnType<typeof initBackground>) {
  const btn = document.querySelector<HTMLButtonElement>('[data-pause]');
  const label = btn?.querySelector('.hero__pause-label');
  if (!btn) return;
  const apply = (paused: boolean) => {
    html.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-pressed', String(paused));
    if (label) label.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
    bg.setPaused(paused);
    document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => paused && v.pause());
  };
  if (reduced) apply(true);
  btn.addEventListener('click', () => apply(btn.getAttribute('aria-pressed') !== 'true'));
}

boot();

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

const DESKTOP = '(min-width: 1025px)';

/* ------------------------------------------------------------------ */
/* Reveal tipográfico: palabras que suben desde su línea (§5.1)        */
/* ------------------------------------------------------------------ */
export function initSplit(els: HTMLElement[] = [...document.querySelectorAll<HTMLElement>('[data-split]')]) {
  els.forEach((el) => {
    if (el.closest('.hero')) return; // el hero lo anima la intro
    const split = SplitText.create(el, { type: 'lines,words', linesClass: 'split-line', mask: 'lines' });
    gsap.set(split.words, { yPercent: 110 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(split.words, {
          yPercent: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          delay: Number(el.dataset.delay ?? 0),
          onComplete: () => split.revert(), // vuelve al flujo natural (resize seguro)
        }),
    });
  });
}

/* Fades simples para párrafos y bloques ------------------------------ */
export function initReveal() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 30,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  // Escalonado de grilla (equipo): y (20 + i%3*10)% → 0 con scrub 1.2 (§5.6)
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el, i) => {
      gsap.fromTo(
        el,
        { yPercent: 20 + (i % 3) * 10 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 1.2 } },
      );
    });
  });
}

/* Parallax genérico ---------------------------------------------------- */
export function initParallax() {
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = Number(el.dataset.parallax ?? 10);
      gsap.fromTo(
        el,
        { yPercent: amount },
        { yPercent: -amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.1 } },
      );
    });
  });
}

/* ------------------------------------------------------------------ */
/* Servicios: lista pineada con efecto lupa + panel de medios (§5.3)  */
/* ------------------------------------------------------------------ */
export function initServices() {
  const stage = document.querySelector<HTMLElement>('[data-services]');
  if (!stage) return;
  const list = stage.querySelector<HTMLElement>('[data-services-list]')!;
  const head = stage.querySelector<HTMLElement>('.services__head');
  const items = [...stage.querySelectorAll<HTMLElement>('[data-services-item]')];
  const titles = items.map((it) => it.querySelector<HTMLElement>('[data-services-title]')!);
  const panels = [...stage.querySelectorAll<HTMLElement>('[data-services-panel]')];

  let active = -1;
  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    items.forEach((it, k) => it.classList.toggle('is-active', k === i));
    panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
  };

  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const MAX = 2.15;
    // style.scale (propiedad CSS individual) no choca con los transforms de GSAP
    const setters = titles.map((t) => (v: number) => (t.style.scale = v.toFixed(4)));
    const center = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2;
    const focus = () => window.innerHeight * 0.52;

    const update = () => {
      const vf = focus();
      let best = 0;
      let bestD = Infinity;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vf);
        const k = gsap.utils.clamp(0, 1, 1 - d / (r.height * 1.6));
        const eased = k * k * (3 - 2 * k); // smoothstep
        setters[i](1 + (MAX - 1) * eased);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setActive(best);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${items.length * 42}%`,
        pin: true,
        scrub: 0.1,
        invalidateOnRefresh: true,
        onRefresh: update,
      },
      onUpdate: update, // en cada frame del scrub, no solo en el evento de scroll
    });
    tl.fromTo(
      list,
      { y: () => focus() - center(items[0]) },
      { y: () => focus() - center(items[items.length - 1]), ease: 'none' },
    );
    if (head) tl.to(head, { autoAlpha: 0, y: -40, ease: 'power1.in', duration: 0.12 }, 0);

    // hover: muestra el medio del ítem
    const onEnter = (i: number) => () => setActive(i);
    items.forEach((it, i) => it.addEventListener('mouseenter', onEnter(i)));
    update();

    return () => {
      titles.forEach((t) => (t.style.scale = ''));
      items.forEach((it) => it.classList.remove('is-active'));
    };
  });
}

/* ------------------------------------------------------------------ */
/* Caso destacado: palabra gigante pineada + tarjetas en parallax (§5.5) */
/* ------------------------------------------------------------------ */
export function initCaseStudy() {
  const stage = document.querySelector<HTMLElement>('[data-case]');
  if (!stage) return;
  const cards = [...stage.querySelectorAll<HTMLElement>('[data-case-card]')];
  const word = stage.querySelector<HTMLElement>('.case__word');

  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const speeds = [1, 1.18, 0.92, 1.12, 0.96, 1.2, 1]; // parallax diferencial determinista
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${cards.length * 55}%`,
        pin: true,
        scrub: 0.1,
        invalidateOnRefresh: true,
      },
    });
    cards.forEach((card, i) => {
      const d = speeds[i % speeds.length];
      tl.fromTo(
        card,
        { y: () => window.innerHeight + 40 },
        { y: () => -card.offsetHeight - window.innerHeight * 0.1, ease: 'none', duration: d },
        i * 0.5,
      );
    });
    if (word) {
      tl.fromTo(word, { scale: 1.06 }, { scale: 0.94, ease: 'none', duration: tl.duration() }, 0);
    }
  });

  mm.add('(max-width: 1024px)', () => {
    cards.forEach((card) =>
      gsap.from(card, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%', once: true } }),
    );
  });

  // parallax interno de los medios (y ±, scrub .1)
  mm.add(DESKTOP, () => {
    stage.querySelectorAll<HTMLElement>('[data-media-parallax]').forEach((m) => {
      gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.1 } });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Acordeón del proceso (§5.7)                                          */
/* ------------------------------------------------------------------ */
export function initAccordion() {
  const phases = [...document.querySelectorAll<HTMLElement>('[data-phase]')];
  const activate = (i: number) =>
    phases.forEach((p, k) => {
      p.classList.toggle('is-active', k === i);
      p.querySelector('button')?.setAttribute('aria-expanded', String(k === i));
    });
  const fine = matchMedia('(hover: hover) and (min-width: 1025px)');
  phases.forEach((p, i) => {
    p.querySelector('button')?.addEventListener('click', () => activate(i));
    p.addEventListener('mouseenter', () => fine.matches && activate(i));
  });
}

/* ------------------------------------------------------------------ */
/* Cierre: el equipo se aleja como una tarjeta y "¿Hablamos?" crece    */
/* desde el fondo vivo. Luego el footer sube como otra tarjeta.        */
/* ------------------------------------------------------------------ */
export function initClosing() {
  const team = document.querySelector<HTMLElement>('#equipo');
  const cta = document.querySelector<HTMLElement>('#contacto');
  const title = cta?.querySelector<HTMLElement>('[data-cta-title]');
  if (!team || !cta) return;

  const mm = gsap.matchMedia();
  mm.add({ desktop: DESKTOP, mobile: '(max-width: 1024px)' }, (ctx) => {
    const { desktop } = ctx.conditions as { desktop: boolean };
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cta,
        start: 'top bottom', // cuando el final del equipo toca el borde inferior
        end: desktop ? 'top 15%' : 'top 30%',
        scrub: 0.3,
      },
    });
    // la tarjeta dorada se encoge desde arriba: su borde inferior sube y se redondea
    tl.fromTo(
      team,
      { scale: 1, borderBottomLeftRadius: '4rem', borderBottomRightRadius: '4rem' },
      {
        scale: desktop ? 0.86 : 0.93,
        borderBottomLeftRadius: '8rem',
        borderBottomRightRadius: '8rem',
        ease: 'power1.in',
      },
      0,
    );
    if (title) {
      tl.fromTo(title, { scale: 0.55, autoAlpha: 0.15, yPercent: 30 }, { scale: 1, autoAlpha: 1, yPercent: 0, ease: 'power2.out' }, 0);
    }
  });
}

export function initFooter() {
  const footer = document.querySelector<HTMLElement>('[data-footer]');
  if (!footer) return;
  const cards = footer.querySelectorAll<HTMLElement>('[data-footer-card]');
  const word = footer.querySelector<HTMLElement>('[data-footer-word]');

  // tarjetas de acción: entran escalonadas, una vez (nunca quedan tapadas)
  gsap.from(cards, {
    y: 60,
    autoAlpha: 0,
    duration: 1,
    ease: 'expo.out',
    stagger: 0.1,
    scrollTrigger: { trigger: footer, start: 'top 85%', once: true },
  });
  // palabra final: sube desde su máscara a medida que llegas al fondo
  if (word) {
    gsap.fromTo(
      word,
      { yPercent: 60 },
      { yPercent: 0, ease: 'none', scrollTrigger: { trigger: word.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: 0.25 } },
    );
  }
}

/* Videos: reproducir solo cuando se ven --------------------------------- */
export function initVideos(reduced: boolean) {
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]');
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting && !reduced && !document.documentElement.classList.contains('is-paused')) {
          v.preload = 'auto';
          v.play().catch(() => {});
        } else v.pause();
      }),
    { threshold: 0.25 },
  );
  videos.forEach((v) => io.observe(v));
}

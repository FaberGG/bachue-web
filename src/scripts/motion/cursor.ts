import { gsap } from 'gsap';

/** Cursor con inercia (solo desktop con puntero fino, como la referencia). */
export function initCursor() {
  if (!matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return;
  const root = document.querySelector<HTMLElement>('.cursor');
  const dot = root?.querySelector<HTMLElement>('.cursor__dot');
  const label = root?.querySelector<HTMLElement>('.cursor__label');
  if (!root || !dot || !label) return;

  document.documentElement.classList.add('has-cursor');
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const target = { ...pos };
  const setX = gsap.quickSetter(dot, 'x', 'px');
  const setY = gsap.quickSetter(dot, 'y', 'px');

  window.addEventListener('pointermove', (e) => {
    target.x = e.clientX;
    target.y = e.clientY;
  });
  document.addEventListener('pointerleave', () => root.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => root.classList.remove('is-hidden'));

  gsap.ticker.add(() => {
    pos.x += (target.x - pos.x) * 0.2;
    pos.y += (target.y - pos.y) * 0.2;
    setX(pos.x);
    setY(pos.y);
  });

  document.addEventListener('pointerover', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button');
    root.classList.remove('is-link', 'is-view');
    if (!el) return;
    if (el.dataset.cursor === 'view') {
      root.classList.add('is-view');
      label.textContent = el.dataset.cursorLabel ?? 'Ver';
    } else {
      root.classList.add('is-link');
    }
  });
}

import type Lenis from 'lenis';

/** Overlay del menú + scroll a anclas con Lenis. */
export function initMenu(lenis: Lenis | null) {
  const html = document.documentElement;
  const burger = document.querySelector<HTMLButtonElement>('.nav__burger');
  const menu = document.querySelector<HTMLElement>('#menu');
  const label = burger?.querySelector('.sr-only');
  const outside = [document.querySelector('main'), document.querySelector('footer')].filter(Boolean) as HTMLElement[];
  if (!burger || !menu) return;

  let closeTimer = 0;
  const setOpen = (open: boolean) => {
    window.clearTimeout(closeTimer);
    burger.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
    outside.forEach((el) => (el.inert = open));
    if (open) {
      menu.hidden = false;
      void menu.offsetHeight; // reflow para que la transición arranque
      html.classList.add('menu-open');
      lenis?.stop();
      menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    } else {
      html.classList.remove('menu-open');
      lenis?.start();
      closeTimer = window.setTimeout(() => (menu.hidden = true), 900);
    }
  };

  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && html.classList.contains('menu-open')) {
      setOpen(false);
      burger.focus();
    }
  });

  // Anclas internas: cierran el menú y hacen scroll suave
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!;
    const target = id === '#top' ? document.body : document.querySelector<HTMLElement>(id);
    if (!target) return;
    e.preventDefault();
    const wasOpen = html.classList.contains('menu-open');
    if (wasOpen) setOpen(false);
    const go = () => {
      if (lenis) lenis.scrollTo(id === '#top' ? 0 : target, { duration: 1.6 });
      else if (id === '#top') window.scrollTo({ top: 0 });
      else target.scrollIntoView();
      if (id !== '#top') {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    };
    wasOpen ? window.setTimeout(go, 350) : go();
  });
}

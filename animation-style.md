# animation-style.md: Motion DNA

> Coreografía extraída de https://betcfullsix.com/: hojas de estilo computadas, estilos inline que GSAP escribe en el DOM al hacer scroll y configuraciones de ScrollTrigger, SplitText y Lenis leídas del bundle de producción (2026-12-08).
> Lo que está marcado **[medido]** se observó en la referencia; lo marcado **[propuesta]** es la adaptación para Bachué.

---

## 1. Principios

1. **Rápido al entrar, lento al asentarse.** Casi todo usa curvas *expo/quint-out*: el elemento llega enseguida y se frena durante un tiempo largo (0.75 a 1.75 s).
2. **El scroll es el reloj.** Las animaciones grandes no son "reproducir al entrar", sino `scrub`: están atadas a la posición del scroll y son reversibles.
3. **Scrub casi rígido.** `scrub: 0.1` en la mayoría de los casos. La suavidad la aporta **Lenis**, no GSAP; así se evita el doble suavizado ("gelatina").
4. **Texto que sube desde su propia máscara.** Las palabras salen de abajo de su línea (`yPercent: 100 → 0`) dentro de un contenedor con `overflow: clip`.
5. **Solo `transform`, `opacity` y `filter`.** Nada de animar `top`, `height` ni `width` (salvo el acordeón, que anima `flex-basis` con transición CSS).
6. **Desktop y mobile coreografían distinto.** Todo pin y parallax va dentro de `gsap.matchMedia()` y solo se activa en desktop (≥1025px).

---

## 2. Curvas (`cubic-bezier`)

Frecuencia de uso en la CSS de la referencia **[medido]**:

| Token | Curva | Usos | Nombre clásico | Para qué |
|---|---|---|---|---|
| `--ease-out-expo-soft` | `cubic-bezier(0.14, 1, 0.34, 1)` | **22** | expo-out suave | Cambios de color o relleno en hover (1.2s) |
| `--ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)` | **16** | easeOutQuint | Menú, overlay, botones, fondo de la nav (0.9s) |
| `--ease-out-sine` | `cubic-bezier(0.39, 0.575, 0.565, 1)` | 12 | easeOutSine | Fades de opacidad, zoom de imagen en acordeón |
| `--ease-in-out-quad` | `cubic-bezier(0.455, 0.03, 0.515, 0.955)` | 8 | easeInOutQuad | Color del hero, opacidad del canvas |
| `--ease-out-expo` | `cubic-bezier(0.19, 1, 0.22, 1)` | 6 | easeOutExpo | Entrada del logo (1.75s), subrayados |
| `--ease-in-out-quint` | `cubic-bezier(0.86, 0, 0.07, 1)` | 4 | easeInOutQuint | Apariciones dramáticas (burbujas, indicador de scroll) |
| `--ease-out-back` | `cubic-bezier(0.175, 0.885, 0.32, 1)` | 2 | outBack suave | Pop de tooltips |
| `--ease-media` | `cubic-bezier(0.4, 0, 0.1, 1)` | 2 | — | Zoom de imagen en hover de tarjeta |
| `--ease-out-quad` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | 2 | easeOutQuad | Desplazamiento de links del footer |
| `--ease-in-quad` | `cubic-bezier(0.55, 0.085, 0.68, 0.53)` | 2 | easeInQuad | **Salidas** (ocultar logo, 0.6s) |

Equivalentes en GSAP **[medido en JS]**: `power3.out` (split-text), `expo.in` / `expo.out` (flecha), `power4` (scroller), `power1.in` (fades cortos).

```css
:root {
  --ease-out-expo-soft: cubic-bezier(0.14, 1, 0.34, 1);
  --ease-out-quint:     cubic-bezier(0.23, 1, 0.32, 1);
  --ease-out-expo:      cubic-bezier(0.19, 1, 0.22, 1);
  --ease-out-sine:      cubic-bezier(0.39, 0.575, 0.565, 1);
  --ease-in-out-quad:   cubic-bezier(0.455, 0.03, 0.515, 0.955);
  --ease-in-out-quint:  cubic-bezier(0.86, 0, 0.07, 1);
  --ease-media:         cubic-bezier(0.4, 0, 0.1, 1);
  --ease-in-quad:       cubic-bezier(0.55, 0.085, 0.68, 0.53);
}
```

---

## 3. Duraciones

Distribución medida en la CSS: el pico está en **0.2s** (micro-UI), **0.4s** (fades), **0.75-0.9s** (componentes) y **1.2s** (color o relleno en hover).

| Token | Valor | Uso |
|---|---|---|
| `--dur-micro` | 0.2s | Hover de íconos y estados de foco |
| `--dur-fast` | 0.4s | Fades, desplazamiento de links |
| `--dur-base` | 0.75s | Botones, reveal de palabras, zoom de imagen |
| `--dur-slow` | 0.9s | Menú overlay, fondo de la nav |
| `--dur-color` | 1.2s | Relleno de color en hover (lento a propósito: se "tiñe") |
| `--dur-hero` | 1.75s | Entrada del logo de la nav |
| Loops | 3s / 4.5s / 6s | Flotación de imágenes (períodos desfasados para que no se sincronicen) |

**Delays característicos:** botón 0.3s, logo 0.25s, wording del acordeón 0.25s, controles de video 1s. El delay se usa para **escalonar capas**, no para esperar.

---

## 4. Smooth scroll: Lenis

**[medido]**: `<html class="lenis lenis-smooth">`; configuración por defecto de Lenis con `lerp: 0.1`, easing `t => Math.min(1, 1.001 - 2 ** (-10 * t))` (expo-out), `wheelMultiplier: 1`, `touchMultiplier: 1` y `syncTouch: false` (en touch se usa el scroll nativo).

```ts
// src/scripts/motion/lenis.ts [propuesta]
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const lenis = new Lenis({
  lerp: 0.1,            // igual que la referencia
  smoothWheel: true,
  syncTouch: false,     // mobile: scroll nativo (mejor rendimiento y accesibilidad)
  wheelMultiplier: 1,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

- Los anclas del menú usan `lenis.scrollTo(target, { offset: 0, duration: 1.6 })`.
- Mientras el overlay del menú está abierto: `lenis.stop()`, y `lenis.start()` al cerrarlo.
- Con `prefers-reduced-motion: reduce` **no se instancia Lenis**.

---

## 5. Coreografía por patrón (ScrollTrigger)

### 5.1 Reveal tipográfico (SplitText)

**[medido]**: `SplitText(el, { type: "lines,words", linesClass: "split-line" })`. Cada línea queda `display:block; overflow:hidden`, y cada palabra `display:inline-block; overflow:clip`. El disparo lo hace un IntersectionObserver con `threshold: 0.2` y `triggerOnce: true`.

```ts
// [propuesta, valores medidos]
const split = SplitText.create(el, { type: 'lines,words', linesClass: 'split-line', mask: 'lines' });
gsap.set(split.words, { yPercent: 100 });
ScrollTrigger.create({
  trigger: el, start: 'top 80%', once: true,
  onEnter: () => gsap.to(split.words, {
    yPercent: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out', delay: Number(el.dataset.delay ?? 0),
  }),
});
```

- Se aplica a: títulos h2 (8.4rem), el título del CTA y la frase del respiro.
- Hay que esperar a `document.fonts.ready` antes de partir el texto (si no, las líneas se calculan mal).
- En `resize`, revertir y volver a partir (`split.revert()`), con un debounce de 200ms.

### 5.2 Hero

| Elemento | Animación | Config |
|---|---|---|
| Loader | Cortina de color + ícono; sale con `autoAlpha 0` | ~1s, `--ease-in-out-quint` |
| Wordmark a sangre | Entra con el loader. Fase 2: el shader de fondo cambia de estado al salir del hero. | — |
| Fade del hero al salir | `autoAlpha: 1 → 0` | **[medido]** `start: "top top", end: "bottom top", scrub: 0.1` |
| Botón pausa | `y: 100px → 0` al empezar el scroll | **[medido]** |
| Indicador de scroll | Flecha en loop: `y 0 → 50` (`expo.in`, 1.2s) y luego `y -50 → 0` (1.4s, ease-out), `repeat: -1, repeatDelay: 2` | **[medido]** |
| Pregunta sticky | `position: sticky; top: 50px`, queda anclada mientras el hero se va | **[medido]** |

### 5.3 Servicios: lista con lupa (*Shelves selector*)

**[medido]**: la sección se pinea (pin-spacer de ~230vh); el `ul` se traslada de `translateY(30vh)` a `translateY(-200vh)` con scrub; cada título escala de `scale: 1` a `scale: 3.65` al cruzar la línea de foco, mientras el índice (`1/8`) y el ícono hacen **contra-escala** (`1/scale ≈ 0.27`) para conservar su tamaño visual. El panel de medios cambia por `opacity` (`.media__active`).

```ts
// [propuesta]
const mm = gsap.matchMedia();
mm.add('(min-width: 1025px)', () => {
  const list = section.querySelector('ul');
  const MAX = 3.65;
  const focusLine = () => window.innerHeight * 0.55;   // línea de foco
  const titles = items.map((it) => it.querySelector('.item__title'));
  const setters = titles.map((t) => gsap.quickSetter(t, 'scale'));

  // La lista se mueve con transform dentro de la sección pineada, así que no
  // se usan ScrollTriggers por ítem: se calcula la escala en cada update.
  gsap.timeline({
    scrollTrigger: {
      trigger: section, start: 'top top', end: '+=200%', pin: true, scrub: 0.1,
      invalidateOnRefresh: true,
      onUpdate: () => {
        let active = 0;
        titles.forEach((t, i) => {
          const r = items[i].getBoundingClientRect();
          // pasada la línea de foco el ítem queda grande (como en la referencia)
          const p = gsap.utils.clamp(0, 1, (focusLine() - r.top) / (window.innerHeight * 0.3));
          setters[i](1 + (MAX - 1) * p);
          if (p > 0 && p < 1) active = i;
        });
        setActiveMedia(active);
      },
    },
  }).fromTo(list, { y: '30vh' }, { y: '-200vh', ease: 'none' });
});
```

- **Hover** (desktop): el ícono circular se rellena con el `--hover-color` del ítem (`fill`/`stroke` en 0.4s `--ease-out-expo-soft`) y el panel muestra su medio.
- **Mobile:** lista estática, cada ítem con reveal de opacidad y `y: 20px → 0`, y el medio debajo del ítem activo.

### 5.4 Respiro (*blank space*)

**[medido]**: un div transparente de 100vh entre secciones con fondo opaco (z-index 3) que deja ver el canvas `fixed`. Al entrar o salir de cada sección se cambia el color de la nav (`onEnter: #000`, `onLeave: #fff`) y el estado del shader (`initialState` / `secondState`).

**[propuesta]**: en el respiro aparece una frase del manifiesto con split-text, en blanco sobre el fondo vivo.

### 5.5 Caso destacado: palabra gigante con tarjetas en parallax

**[medido]**: la sección se pinea con `end: "top+=200% top", scrub: 0.1`. "NEW" (43.26vw, lh 0.8) queda fija mientras las tarjetas (`li` con `position:absolute`) suben con `fromTo(y: offsetHeight + random(50,300)*i + ~1885, → -offsetHeight…)`. Cada tarjeta recorre una distancia distinta, lo que da un **parallax diferencial** y profundidad. Al entrar, la nav se vuelve negra. Las tarjetas alternan izquierda y derecha (zigzag) y las de imagen son más anchas que las de texto.

```ts
// [propuesta]
mm.add('(min-width: 1025px)', () => {
  const st = { trigger: section, start: 'top top', end: '+=200%', pin: true, scrub: 0.1 };
  const tl = gsap.timeline({ scrollTrigger: st });
  cards.forEach((card, i) => {
    const extra = [80, 220, 140, 260, 120, 200][i % 6];   // determinista, no aleatorio
    tl.fromTo(card,
      { y: () => window.innerHeight + extra * i },
      { y: () => -card.offsetHeight - window.innerHeight * 0.2, ease: 'none' }, 0);
  });
});
```

- Las tarjetas de imagen además tienen **parallax interno** `y: 20% → -20%` (scrub 0.1) y **zoom en hover** `scale(1.1)` en 0.7s `--ease-media`.
- **Mobile:** sin pin; la palabra gigante es un título normal y las tarjetas van apiladas con reveal.

### 5.6 Parallax generales **[medido]**

| Patrón | fromTo | ScrollTrigger |
|---|---|---|
| Tarjeta en flujo | `y: "5%" → "-5%"` | `start: "top bottom", end: "bottom top", scrub: 0.1`, solo desktop |
| Medio dentro de máscara | `y: "20%" → "-20%"` | `start: "top bottom", end: "bottom top", scrub: 0.1` |
| Escalonado de lista o grilla | `y: (20 + (i % 3) * 10)% → 0` | `start: "top bottom", end: "bottom bottom", scrub: 1.2` |
| Secuencia de imágenes | `y: "10%" → "-40%"`, `duration: 3, stagger: 0.1` | En timeline |

### 5.7 Acordeón de proceso **[medido en la CSS de la referencia]**

- Las tarjetas en flex animan `flex-basis` hasta `58.2rem` en 1.4s; el fondo pasa a negro en 1s `--ease-out-quint`; el texto a blanco en 1.2s.
- El wording aparece con `opacity 0 → 1` (0.75s `--ease-out-sine`, delay 0.25s); el título pequeño se apaga en 0.25s.
- La imagen interna pasa a `scale(1.1)` en 0.75s.
- Se activa con hover y foco en desktop y con tap en mobile (`aria-expanded`).

### 5.8 Clúster flotante **[medido]**

```css
@keyframes float-big   { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-2rem) } }
@keyframes float-small { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-1rem) } }
.media--a { animation: float-big   6s   ease-in-out infinite; }
.media--b { animation: float-big   3s   ease-in-out infinite; }
.media--c { animation: float-small 4.5s ease-in-out infinite; }
```

### 5.9 Footer de cortina **[medido]**

```ts
gsap.timeline({ scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom+=50% bottom', scrub: 0.25 } })
  .fromTo(footer, { y: '-50%', filter: 'brightness(0.05)' }, { y: '0%', filter: 'brightness(1)' });
```
- Tarjetas: en hover, `flex: 1 → 1.1` (la del medio, `1.35`) en 0.65s `--ease-out-quint`.
- Link de tarjeta: subrayado `::after` con `scaleX(0 → 1)`, `transform-origin: left` y 0.7s `--ease-out-expo`.
- Links de lista: `translateX(-x → 0)` en hover, 0.4s `--ease-out-quad`.

---

## 6. Interacciones de hover y navegación

| Elemento | Comportamiento **[medido]** |
|---|---|
| Hamburguesa (2 líneas de 1px, 50px) | Hover: las líneas se separan ±0.35rem. Abierta: se cruzan (`translateY(±.45rem) rotate(±45deg)`). 0.9s `--ease-out-quint`. |
| Overlay del menú | `translateY(-100%) → 0`, 0.9s `--ease-out-quint`; fondo de la nav `rgba(23,23,25,.8)` (0.9s) |
| Ítems del menú | Ícono circular SVG: `rect` se rellena con `--hover-color` y `path` cambia de trazo; 1.2s `--ease-out-expo-soft` |
| Logo de la nav | Oculto: `translateY(-100%)` en 0.6s `--ease-in-quad` (sale rápido). Visible: 1.75s `--ease-out-expo`, delay 0.25s (entra lento). |
| Botón pill | Hover: `scale(0.95)` (se hunde en lugar de crecer), 0.75s `--ease-out-quint`, delay 0.3s |
| Flecha circular CTA | Hover: la flecha sale en diagonal (`x 150%, y -150%`, 1s `expo.in`) y vuelve desde la esquina opuesta (1.2s `expo.out`) |
| Imagen de tarjeta | `scale(1.1)` en 0.7s `--ease-media` dentro de un contenedor con `overflow: hidden` |
| Elemento que sigue al mouse | Posición interpolada con `lerp(actual, objetivo, 0.04)` en el ticker (mucha inercia) |

### Cursor custom **[medido]**

Canvas 2D a pantalla completa (`position: fixed`, z6, `pointer-events: none`) que dibuja un *bullet* de 50px que sigue al mouse con inercia y **escala al entrar en links** (`onLinkEnter` → `bullet.scale.target`). Solo se activa si `innerWidth >= 1024`.

**[propuesta]**: un círculo de 12px que crece a 64px sobre elementos `[data-cursor="view"]`, con la etiqueta "Ver" o "Abrir", y el color `--c-leaf` en `mix-blend-mode: difference`. Se implementa con un `div` y `transform` (no hace falta canvas). El cursor nativo **no** se oculta en campos ni en texto seleccionable.

---

## 7. Rendimiento: reglas para mantener 60fps

1. **Animar solo `transform` y `opacity`.** `filter: brightness` solo en el footer (una vez). Nada de animar `box-shadow`, `top`, `width` ni `clip-path` complejos en scrub.
2. **Un solo `requestAnimationFrame`:** Lenis corre dentro de `gsap.ticker`; el cursor y el WebGL se suscriben al mismo ticker.
3. **`will-change` puntual:** se agrega en `onEnter` y se quita en `onLeave` del ScrollTrigger. Nunca global.
4. **Pins con medidas estables:** declarar `aspect-ratio` en todos los medios y esperar `fonts.ready` antes de `ScrollTrigger.refresh()`.
5. **Valores funcionales** (`y: () => ...`) con `invalidateOnRefresh: true` para que el resize recalcule.
6. **`gsap.matchMedia()`** para crear y destruir toda la coreografía desktop; en mobile, cero pins.
7. **Medios:** `loading="lazy"` y `decoding="async"` en imágenes fuera del primer viewport; videos con `preload="none"` que se reproducen o pausan con IntersectionObserver; AVIF/WebP con `srcset`.
8. **WebGL (fase 2):** DPR limitado a `Math.min(devicePixelRatio, 1.5)`, pausa cuando el canvas no se ve (los respiros son los únicos momentos visibles) y botón de pausa visible, como en la referencia.
9. **SplitText:** partir solo los títulos (no los párrafos largos) y revertir después de animar si no se vuelve a usar.
10. **Presupuesto:** JS de animación < 60 KB gzip (gsap + ScrollTrigger + SplitText + lenis ≈ 50 KB); LCP < 2.5s; CLS < 0.05.

## 8. Accesibilidad del movimiento

```ts
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  // sin Lenis, sin pins, sin parallax, sin split: el contenido aparece con un fade de 0.2s
  gsap.globalTimeline.timeScale(1000);
}
```
- Botón **"Pausar animación"** visible en el hero (la referencia lo tiene) que detiene el fondo y los loops flotantes.
- Ningún contenido depende del hover: todo hover tiene su estado de foco equivalente (`:focus-visible`).
- Las cosas que se mueven o parpadean duran menos de 5s o se pueden pausar (WCAG 2.2.2).

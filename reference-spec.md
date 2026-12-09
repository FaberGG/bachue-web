# reference-spec.md: arquitectura de la landing Bachué

> Especificación técnica extraída de la home de https://betcfullsix.com/ (inspección del DOM computado, las hojas de estilo y los bundles JS el 2026-12-08, viewport de 1536×782) y adaptada al proyecto **Bachué**.
> **Regla:** se toma el *lenguaje* (grilla, ritmo, escala y coreografía), **nunca** los assets, los textos, el logo ni las tipografías comerciales de la referencia.

Documentos hermanos: [`animation-style.md`](./animation-style.md) (Motion DNA) y [`content-template.md`](./content-template.md) (contenido a completar).

---

## 1. Auditoría del proyecto actual

### 1.1 Estado del repositorio

| Elemento | Estado | Observación |
|---|---|---|
| Framework | **Astro `^7.4.14`** (único dependency) | Plantilla "Basics" sin modificar |
| `astro.config.mjs` | Vacío (`defineConfig({})`) | Sin integraciones (ni React, ni sitemap, ni adapter) |
| `tsconfig.json` | `astro/tsconfigs/strict` | Bien |
| `package.json → engines` | `node >= 22.23.4` | ⚠️ **La máquina local tiene Node `v22.20.0`**, que queda por debajo del mínimo declarado. Hay que actualizar Node o relajar `engines` antes de compilar. |
| `src/pages/index.astro` | Renderiza `<Welcome />` | Boilerplate: se reemplaza entero |
| `src/layouts/Layout.astro` | `lang="en"`, `<title>Astro Basics</title>` | Cambiar a `lang="es"`, agregar meta/OG |
| `src/components/Welcome.astro` | Boilerplate | Eliminar |
| `src/assets/` | `astro.svg`, `background.svg` | Eliminar |
| `public/` | `favicon.ico`, `favicon.svg` (de Astro) | Reemplazar por el isotipo de Bachué |
| Git | Un commit inicial; `docs/` sin versionar | Decidir qué de `docs/` se versiona: los PDF con datos personales y firmas **no** deberían subirse a un repo público |

### 1.2 Recursos disponibles (`docs/`)

| Recurso | Ruta | Uso en la landing |
|---|---|---|
| Isotipo Bachué (SVG) | `docs/bachue-logo/bachue-iso.svg` | Loader, favicon, cursor, marca de agua |
| Logo horizontal (SVG) | `docs/bachue-logo/bachue-logo-horizontal.svg` | Navegación, footer |
| Logo + descriptor (SVG/PNG) | `docs/bachue-logo/bachue-team-logo.*` | OG image, footer |
| Logos de la app La Orquídea (SVG) | `docs/app-desarrollada-branding/la-orquidea*.svg` | Caso de estudio |
| Logo del Comité (PNG) | `docs/app-desarrollada-branding/logo-comite-la-orquidea.png` | Caso de estudio (requiere permiso) |
| 16 capturas de la app (PNG de 140 KB a 2 MB) | `docs/capturas-app-desarrollada/C*.png`, `X*.png` | Tarjetas del caso de estudio |
| 5 videos (MP4 de 1 a 13 MB) | `docs/capturas-app-desarrollada/V*.mp4` | Medios de servicios y caso de estudio (hay que recomprimir) |

**Paleta del logo:** degradado verde hoja → verde azulado → azul río. Se formaliza en `content-template.md`.

### 1.3 Stack recomendado

| Capa | Recomendación | Motivo |
|---|---|---|
| Framework | **Astro 7** (mantener) | HTML estático, cero JS por defecto, ideal para una landing en Vercel. **No hace falta React.** |
| Animación | **`gsap`** (incluye **ScrollTrigger** y **SplitText**) | Es exactamente lo que usa la referencia. Desde GSAP 3.13 todos los plugins son gratuitos. |
| Smooth scroll | **`lenis`** | La referencia usa Lenis (la clase `lenis lenis-smooth` está en `<html>`) |
| WebGL (opcional, fase 2) | **`ogl`** (~25 KB) o `three` | La referencia usa Three.js para el fondo del hero. OGL alcanza para un shader de fondo y pesa mucho menos. |
| Imágenes | `astro:assets` (`<Image>`, `<Picture>` con AVIF/WebP) | Las capturas pesan hasta 2 MB |
| Video | `ffmpeg` local → MP4 H.264 + WebM, ≤ 2 MB, sin audio, con póster | `V04-reportar.mp4` pesa 13 MB |
| Fuentes | `@fontsource-variable/*` o archivos self-hosted en `public/fonts` | Ver §4.4: las fuentes de la referencia son comerciales |
| SEO | `@astrojs/sitemap` | Una sola página, pero suma |
| Deploy | Vercel (estático, sin adapter) | Decisión ya tomada en el checklist |

**No se recomienda Framer Motion:** exige React islands, duplica lo que hace GSAP y la referencia no lo usa. Si en el futuro se necesitan componentes React, se puede sumar `@astrojs/react` puntualmente.

```bash
npm i gsap lenis
npm i -D @astrojs/sitemap
# fase 2 (hero WebGL):
npm i ogl
```

---

## 2. Anatomía de la referencia (home de BETC Fullsix)

Stack detectado en producción: **Next.js (App Router) + CSS Modules + GSAP/ScrollTrigger/SplitText + Lenis + Three.js (ShaderMaterial) + Swiper + Tweakpane (panel de debug del shader)**. Usa `next/font` con 5 cortes: Aeonik 300/400/500 y Armin Grotesk 400/600.

Altura total: ~9.370 px (≈12 viewports) en 1536×782. Flujo vertical:

| # | Bloque | Alto aprox. | Comportamiento |
|---|---|---|---|
| 0 | **Loader** (fixed, z7) | 100vh | Fondo de color de marca (`#e0ab72`) + ícono centrado; sale con `opacity/visibility` |
| 1 | **Hero** (`section.header`) | 100vh | Logo SVG gigante a sangre (1456×593, `preserveAspectRatio="none"`) en blanco sobre un **canvas WebGL fijo**. Pregunta de bienvenida `sticky` abajo (40px). Botones "scroll" (izquierda) y "pausa" del WebGL (derecha), ambos a 35px de los bordes. |
| 2 | **Shelves selector**: lista de expertises | pin ~230vh | Sección blanca **pineada**; una lista de 8 ítems numerados (`1/8 … 8/8`) sube de `30vh` a `-200vh`. Cada ítem **escala de 1 a 3.65** al cruzar una línea de foco (tipografía como lupa). A la derecha, un panel de medios (1070×709) que cambia por opacidad según el ítem en hover. Flecha circular animada (115×115) arriba a la derecha. |
| 3 | **Blank space** | 100vh | Div vacío y transparente que deja ver el **canvas WebGL fijo** de fondo. Es una "ventana" que da respiro entre bloques. |
| 4 | **Highlighted news ("THAT'S / NEW")** | pin +200% | Palabra gigante **"NEW" a 43.26vw** (≈664px, lh 0.8) pineada al fondo; encima suben en zigzag **tarjetas de texto (434px)** e **imagen (590px)**, cada una a una velocidad distinta (parallax diferencial). |
| 5 | **Blank space** | 100vh | Otra ventana al canvas |
| 6 | **Talent block** | ~120vh | Fondo de color pleno (`#fa5cff`); clúster de 3 imágenes recortadas que **flotan** (keyframes infinitos de 3/4.5/6 s); título split-text 8.4rem; párrafo de 56rem; botón pill grande. |
| 7 | **Footer** (azul `#252dd0`) | ~115vh | **Reveal de cortina**: entra con `y -50% → 0` y `brightness 0.05 → 1`. Tres tarjetas que se **expanden con `flex-grow` en hover** (mail, empleo, otra), logo, 3 columnas de links en mayúsculas y LinkedIn. |
| ∞ | **Cursor** (fixed, z6, canvas 2D a pantalla completa) | — | Un "bullet" de 50px que sigue al mouse con inercia y escala al entrar en links. Solo en desktop (≥1024px). |
| ∞ | **Navegación** (fixed, z5) | — | Logo arriba a la izquierda (se oculta y reaparece) y hamburguesa de 2 líneas de 1px (50×50). El menú es un overlay blanco que **baja desde arriba** (`translateY(-100%) → 0`) con fondo oscurecido `rgba(23,23,25,.8)`. |

### Claves de diseño observadas

1. **El fondo es un actor.** Un canvas WebGL `position:fixed` vive detrás de todo; las secciones blancas (z3) lo tapan y los *blank spaces* de 100vh lo destapan. Así se crea un ritmo **lleno → vacío → lleno**.
2. **La tipografía es la imagen.** Los dos momentos más memorables (la lista que escala ×3.65 y "NEW" a 43vw) son texto puro; los medios acompañan.
3. **Pocas secciones, mucho scroll.** 5 bloques de contenido en ~12 viewports: cada idea ocupa la pantalla entera gracias al *pinning*.
4. **Color por bloque, no por elemento.** Cada sección tiene un color pleno (blanco, rosa, azul) y la navegación **cambia de color** (`#fff`/`#000`) en `onEnter/onLeave` de cada ScrollTrigger.
5. **Hover cromático.** Cada ítem de menú o lista tiene su propia variable `--hover-color` (8 colores de acento) que rellena un ícono circular (rect/path SVG).

---

## 3. Sistema de grilla

La referencia **no usa una grilla CSS de 12 columnas declarada**: compone con *gutters* fijos, flex y posicionamiento absoluto con medidas proporcionales. Para Bachué se formaliza como grilla explícita, más fácil de mantener.

### 3.1 Medidas extraídas (1536px de ancho)

| Token | Valor | Dónde |
|---|---|---|
| Base `html` | `font-size: 10px` → **1rem = 10px** | Todo el sistema de medidas |
| Gutter lateral desktop | **3.5rem (35px)** | Nav, hero, footer, wrapper de la lista |
| Gutter lateral mobile | **2rem (20px)** | `Footer_links`, `Hero_wrapper` |
| Ancho útil | `100vw - 7rem` (1456px) | Logo del hero, lista de expertises |
| Panel de medios (lista) | 1070×709 ≈ **70% del ancho, 3:2**, alineado a la derecha | Shelves |
| Tarjeta de texto | 434px ≈ **28vw** | NEW |
| Tarjeta de imagen | 590×310 ≈ **38vw, ~1.9:1** | NEW |
| Columna de párrafo | **56.1rem** máximo (~65 caracteres) | Talent description |
| Padding vertical de sección | 12rem (RSE) a 30rem (bloques de respiro) | Ritmo editorial |
| Breakpoints | **375 / 768 / 1025 / 1280 / 1536** (`min-width`) | Mobile-first |

### 3.2 Grilla propuesta para Bachué

```css
:root {
  --cols: 4;                 /* mobile */
  --gutter: 2rem;            /* margen lateral */
  --gap: 1.6rem;             /* entre columnas */
}
@media (min-width: 768px)  { :root { --cols: 8;  --gap: 2rem; } }
@media (min-width: 1025px) { :root { --cols: 12; --gutter: 3.5rem; --gap: 2.4rem; } }

.grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  column-gap: var(--gap);
  padding-inline: var(--gutter);
}
```

Equivalencias de la composición asimétrica de la referencia (en 12 columnas):

| Elemento | Columnas (desktop) | Nota |
|---|---|---|
| Wordmark del hero | 1 → 13 (todo) | A sangre dentro del gutter |
| Pregunta del hero | 1 → 10 | Alineada abajo |
| Lista de servicios | 1 → 9 | El texto escalado puede desbordar visualmente: está bien |
| Panel de medios de servicios | 5 → 13, `aspect-ratio: 3/2` | Por detrás de la lista (`z-index:-1`) |
| Tarjetas del caso, impares | Texto 4 → 7, imagen 2 → 7 | Zigzag |
| Tarjetas del caso, pares | Imagen 8 → 12 | Zigzag |
| Párrafos | 4 → 9 (centrado) o máx. 56rem | Longitud de línea 55-70 caracteres |
| Tarjetas del footer | 3 columnas flex (`1 / 1.35 / 1` en hover) | No usan la grilla: flex expandible |

---

## 4. Sistema tipográfico

### 4.1 Roles

| Rol | Familia en la referencia | Carácter |
|---|---|---|
| **Display / títulos** | Armin Grotesk Regular (400), **MAYÚSCULAS** | Grotesca de contraste bajo; en tamaños enormes se vuelve textura |
| **Cuerpo / UI** | Aeonik Regular (400) | Grotesca geométrica neutra, en minúsculas |
| Acentos | Aeonik Light / Medium | Poco uso |

Contraste clave: **display en mayúsculas con interlineado < 1** frente a **cuerpo en minúsculas con interlineado 1.35**.

### 4.2 Escala extraída (rem, con 1rem = 10px)

| Token | Mobile | ≥768px | line-height | letter-spacing | Uso |
|---|---|---|---|---|---|
| `--fs-giant` | 39.26vw | **43.26vw** (≥1025) | **0.8** | 0 | Palabra gigante pineada ("NEW") |
| `--fs-shelf-big` | 5.6rem | **14.5rem** | 0.85 → **0.8** | 0 | Ítem de lista en modo grande |
| `--fs-shelf` | 5.33vw | 3.2rem × scale 1→3.65 | 0.9-0.95 | 0 | Ítem de lista (escalado por transform) |
| `--fs-h2` | 5.2rem | **8.4rem** | 0.85 → **0.865** | 0 | Título de sección (MAYÚSCULAS) |
| `--fs-hero-q` | — | **4.07rem** (~2.65vw) | 1.25 | 0 | Pregunta del hero |
| `--fs-h3` | 2.4rem | **3.9rem** | **1.05** | 0 | Título de tarjeta o menú |
| `--fs-card` | 2rem | 3.0-3.2rem | 0.9-1.05 | 0 | Título de tarjeta del caso |
| `--fs-lead` | 1.6rem | **2.8rem** | 1.2 → 1.1 | 0 | Subtítulos o entradillas |
| `--fs-body-l` | 1.6rem | **1.9-2rem** | **1.35** | 0 | Párrafo principal |
| `--fs-body` | 1.4rem | **1.6rem** | **1.35** | **0.7px → 0.48px** | UI, botones, links (MAYÚSCULAS) |
| `--fs-caption` | 1.2rem | 1.2rem | 1.4 | 0.5px | Etiquetas, tags, asteriscos |
| `--fs-index` | 1rem | 1-1.5rem | 0.95 | 0 | Índice `1/8` (MAYÚSCULAS) |

**Reglas tipográficas que definen el estilo:**
- Los displays van en `text-transform: uppercase`, con `line-height` entre **0.8 y 0.9** y tracking 0. Las líneas casi se tocan.
- El cuerpo nunca pasa de 2rem; el contraste display/cuerpo llega a **33:1** (664px frente a 20px).
- Hay tracking positivo **solo** en textos pequeños en mayúsculas (botones, links, captions): 0.48-0.7px.
- Los índices (`1/8`) son diminutos (10px) al lado de títulos enormes: es contraste intencional.
- La unidad `vw` se usa solo para los momentos gigantes; el resto, en rem con un salto en 768px.

### 4.3 Escala propuesta para Bachué (fluida)

```css
:root {
  --fs-giant:   clamp(9rem, 40vw, 70rem);
  --fs-display: clamp(5.6rem, 9.4vw, 14.5rem);
  --fs-h2:      clamp(4.4rem, 5.5vw, 8.4rem);
  --fs-h3:      clamp(2.4rem, 2.6vw, 3.9rem);
  --fs-lead:    clamp(1.8rem, 1.9vw, 2.8rem);
  --fs-body-l:  clamp(1.6rem, 1.25vw, 2rem);
  --fs-body:    clamp(1.4rem, 1.05vw, 1.6rem);
  --fs-caption: 1.2rem;

  --lh-tight: 0.85;  --lh-display: 0.9;  --lh-snug: 1.05;  --lh-body: 1.35;
  --ls-ui: 0.048em;
}
html { font-size: 62.5%; } /* 1rem = 10px, respeta el zoom del usuario */
```

> Se usa `62.5%` en lugar de `10px` fijo, para no romper el zoom de texto del navegador.

### 4.4 Fuentes: reemplazo libre de licencia

Aeonik y Armin Grotesk son **comerciales**: no se pueden usar sin licencia. Alternativas libres con el mismo carácter (la elección final va en `content-template.md`):

| Rol | Opción A | Opción B | Opción C |
|---|---|---|---|
| Display (grotesca, MAYÚSCULAS) | **Clash Grotesk** (Fontshare, gratis) | Archivo (Google, variable con ancho) | Familjen Grotesk (Google) |
| Cuerpo (geométrica neutra) | **General Sans** (Fontshare) | Satoshi (Fontshare) | Inter Tight (Google) |

Hay que cargar solo 2 o 3 cortes, en WOFF2, con `font-display: swap` y un `<link rel="preload">` del corte display.

---

## 5. Bloques multimedia

| Patrón | Comportamiento en la referencia | Implementación |
|---|---|---|
| **Panel de swap por hover** | N `media__wrapper` apilados en `position:absolute`; solo uno tiene `opacity:1` (`.media__active`). En scroll se sincroniza con el ítem en foco. | `opacity` con transición de 0.4-0.6s; `img/video` con `object-fit: cover` |
| **Parallax interno** | El medio se mueve `y: 20% → -20%` dentro de su máscara mientras la sección cruza el viewport (`scrub .1`) | Contenedor `overflow: clip`; medio al 140% de alto |
| **Parallax de tarjeta** | Tarjeta completa `y: 5% → -5%` (solo desktop) | `gsap.matchMedia()` |
| **Zoom en hover** | `img { transform: scale(1.1) }` en 0.7s `cubic-bezier(.4,0,.1,1)` | Solo `transform` |
| **Clúster flotante** | 3 recortes con `animation: flotación 3s/4.5s/6s ease-in-out infinite` (±1 a 2rem en Y) | CSS puro; se pausa con `prefers-reduced-motion` |
| **Fondo WebGL fijo** | Canvas `fixed` 100vw×100vh detrás del contenido; los *blank spaces* lo revelan; el estado del shader cambia por scroll (`initialState / secondState`) | Fase 2: shader de ruido o gradiente con OGL. **Fallback:** gradiente CSS animado con los colores de marca |
| **Video** | Botón de pausa global en el hero; en otras páginas, play/close con fade de 0.4s y delay de 1s | `<video muted playsinline loop preload="none" poster>` + IntersectionObserver para reproducir o pausar |

**Placeholders elegantes mientras no existan los medios reales:** usar un bloque con el `aspect-ratio` final, un degradado de marca (`--c-leaf → --c-river`) al 15%, ruido SVG sutil y la etiqueta del slot (`MEDIA_3 · 3:2`) en `--fs-caption`. Así se evita el *layout shift* cuando llegue el asset real.

---

## 6. Arquitectura de secciones para Bachué

Mapeo de la anatomía de la referencia a los objetivos del checklist: **público = clientes potenciales; CTA = contactar; portafolio = repositorio + web de la app; una sola landing; se habla de servicios y se muestra lo hecho**.

```
[Loader]            isotipo + cortina de color de marca
[Nav fija]          logo horizontal · botón "Hablemos" · hamburguesa → overlay
00 HERO             wordmark BACHUÉ a sangre sobre fondo vivo (WebGL o gradiente)
                    + pregunta sticky: "¿Qué idea quieres convertir en camino?"
01 SERVICIOS        lista pineada 1/N … N/N que escala ×3.65 + panel MEDIA que cambia
   (respiro)        blank space 100vh: ventana al fondo + frase del manifiesto
02 MANIFIESTO       nombre muisca + misión: split-text grande, valores como chips
03 CASO DESTACADO   palabra gigante "ORQUÍDEA" pineada + tarjetas en zigzag
                    (texto: problema, solución, cifras · imagen: capturas/videos)
                    CTAs: ver la app · ver el repositorio
   (respiro)        blank space 100vh
04 PROCESO          acordeón de 4 tarjetas (Inicio, Elaboración, Construcción, Transición)
                    + garantía de 30 días + capacitaciones (patrón AccordionCard)
05 EQUIPO           fondo de color pleno + clúster flotante de fotos + 6 integrantes
06 CTA / CONTACTO   título split "¿HABLAMOS?" + botón pill grande
[FOOTER]            reveal de cortina · 3 tarjetas expandibles (Escríbenos · Repositorio
                    · App La Orquídea) · links · créditos Unicauca · © Bachué 2026
[Cursor]            bullet con el isotipo o círculo de 50px, solo desktop
```

### 6.1 Especificación por sección

| Sección | Altura / pin | Grilla | Fondo | Nav | Slots |
|---|---|---|---|---|---|
| Loader | 100vh fixed | centrado | `--c-leaf` | — | isotipo SVG |
| 00 Hero | 100vh | cols 1-13 | canvas fijo | clara | `MEDIA_HERO` (opcional, si no hay WebGL) |
| 01 Servicios | pin `+=200%` | lista 1-9, medios 5-13 | `--c-paper` | oscura | `MEDIA_1 … MEDIA_N` (3:2) |
| Respiro | 100vh | frase 2-11 | transparente | clara | — |
| 02 Manifiesto | auto (~120vh) | 2-12 | `--c-paper` | oscura | `MEDIA_ISO` (isotipo grande) |
| 03 Caso | pin `+=200%` | zigzag 2-7 / 8-12 | `--c-paper` | oscura | `MEDIA_CASE_1 … 6` |
| Respiro | 100vh | — | transparente | clara | — |
| 04 Proceso | auto | flex de 4 tarjetas | `--c-ink` | clara | `MEDIA_PROC_1 … 4` (opcional) |
| 05 Equipo | auto | grilla de 3×2 o 6 | color pleno (`--c-accent`) | oscura | `MEDIA_TEAM_1 … 6` (4:5) + `MEDIA_GROUP` |
| 06 CTA | ~80vh | centrado 3-11 | color pleno | oscura | clúster flotante (3 recortes) |
| Footer | ~100vh | 3 tarjetas flex + links | `--c-river` | clara | — |

### 6.2 Navegación

- **Desktop:** logo horizontal a la izquierda (oculto en el hero porque el wordmark gigante ya cumple esa función; aparece al salir del hero con `translateY` de 1.75s), **botón "Hablemos"** (pill) y hamburguesa a la derecha.
- **Overlay:** baja desde arriba (`translateY(-100%) → 0`, 0.9s `--ease-out-quint`), con fondo `rgba(ink, .8)`. Lleva links ancla a las secciones, cada uno con su `--hover-color` de la paleta de acentos, y los datos de contacto.
- **Color reactivo:** cada sección declara `data-nav="light|dark"`; un ScrollTrigger por sección cambia la variable `--nav-color`.
- **Accesibilidad:** *skip link* (existe en la referencia), `aria-expanded` en la hamburguesa, foco atrapado en el overlay, cierre con `Esc`.

### 6.3 Mobile (<1025px)

Como en la referencia (`gsap.matchMedia` con `isDesktop` / `isMobile`):
- **Sin pin** en Servicios ni en el Caso: la lista se muestra completa con reveal por ítem, y las tarjetas van en una columna con reveal individual.
- **Sin cursor custom** ni parallax de tarjetas; se mantienen el split-text y los fades.
- La palabra gigante baja a 39vw y deja de estar pineada.
- Los *blank spaces* bajan a 60vh.
- Sin WebGL en gama baja: fallback a gradiente CSS (detectar con `navigator.hardwareConcurrency <= 4` o `deviceMemory`).

---

## 7. Arquitectura de archivos propuesta (Astro)

```
src/
  layouts/Layout.astro          # <html lang="es">, meta, OG, fuentes, <Cursor/>, <Nav/>
  pages/index.astro             # compone las secciones
  components/
    Loader.astro
    Nav.astro                   # + overlay
    Cursor.astro                # canvas 2D, solo desktop
    BackgroundCanvas.astro      # WebGL (fase 2) o gradiente CSS (fase 1)
    sections/
      Hero.astro
      Services.astro            # lista pineada + MediaSwap
      Breather.astro            # blank space reutilizable
      Manifesto.astro
      CaseStudy.astro           # palabra gigante + tarjetas
      Process.astro             # acordeón
      Team.astro
      ContactCta.astro
      Footer.astro
    ui/
      SplitHeading.astro        # wrapper que marca [data-split]
      MediaSlot.astro           # placeholder con aspect-ratio → <Image>/<video>
      ButtonPill.astro
      CircleArrow.astro
  scripts/
    motion/
      lenis.ts                  # Lenis + sincronía con el ticker de GSAP
      split.ts                  # reveal de SplitText
      services.ts               # pin + escala ×3.65 + swap de medios
      case-study.ts             # pin + parallax diferencial
      nav-theme.ts              # cambio de color por sección
      footer-reveal.ts
      cursor.ts
    index.ts                    # init + matchMedia + reduced-motion
  styles/
    tokens.css                  # colores, tipografía, easings, grilla
    global.css
  content/site.ts               # TODO el texto, desde content-template.md
  assets/media/                 # medios optimizados (no usar docs/ directamente)
```

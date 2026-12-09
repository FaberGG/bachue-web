# content-template.md: identidad y contenido de la landing Bachué

> Completa los campos marcados con `✏️`. Los que ya tienen valor salen de `docs/` y del checklist (`docs/checklist-landing-bachue.md`); revísalos y corrígelos si hace falta.
> La estructura de secciones corresponde a `reference-spec.md §6`, y el movimiento a `animation-style.md`.
>
> **Leyenda:** `✏️` falta · `✅` ya definido (revisar) · `💡` sugerencia editable

---

## 0. Decisiones base

| Campo | Valor |
|---|---|
| Público principal | ✅ Clientes potenciales: organizaciones, comités y ONG ambientales |
| CTA principal | ✅ Contactar al equipo |
| CTA de portafolio | ✅ Ver el repositorio · Ver la web de la app La Orquídea |
| Alcance | ✅ Una sola landing |
| Hosting | ✅ Vercel |
| Enfoque | ✅ Servicios + caso realizado |
| Idioma | ✏️ `es` / `es + en` |
| Dominio | ✏️ (ej. `bachue.vercel.app` o un dominio propio) |

---

## 1. Propuesta de valor

| Campo | Valor |
|---|---|
| Nombre | ✅ **Bachué** (siempre con tilde) |
| Descriptor | ✅ Desarrollo de software |
| Slogan | ✅ "Conectamos ideas, creamos caminos" |
| One-liner (≤ 14 palabras) | 💡 "Software que acerca la biodiversidad a las comunidades que la protegen." ✏️ confirmar |
| Pregunta del hero (sticky, ≤ 10 palabras) | 💡 "Hola, ¿qué idea quieres convertir en camino?" ✏️ |
| Párrafo de propuesta (≤ 40 palabras) | 💡 Derivado de la misión: *"Somos un equipo de desarrollo que transforma ideas en soluciones digitales funcionales para organizaciones y comités ambientales: registrar, gestionar y divulgar la información de los ecosistemas, de forma accesible."* ✏️ |
| Meta title (≤ 60 caracteres) | ✏️ 💡 "Bachué · Desarrollo de software con propósito ambiental" |
| Meta description (≤ 155 caracteres) | ✏️ |

---

## 2. Paleta de colores

Los colores base salen del logo; **extrae los HEX exactos** de `docs/bachue-logo/bachue-iso.svg` (degradado) y completa la tabla. La referencia usa 1 tinta casi negra, 1 papel blanco, 1 color por bloque y ~8 acentos para los hovers.

| Token | Rol | HEX | Contraste mínimo |
|---|---|---|---|
| `--c-ink` | Texto principal y fondos oscuros | ✏️ 💡 `#0F1A17` (casi negro verdoso) | AA sobre papel |
| `--c-paper` | Fondo principal | ✏️ 💡 `#F6F5EF` (blanco cálido) | — |
| `--c-leaf` | Verde hoja (logo) | ✏️ | — |
| `--c-teal` | Verde azulado (logo) | ✏️ | — |
| `--c-river` | Azul río (logo); fondo del footer | ✏️ | AA con texto blanco |
| `--c-accent` | Color pleno de la sección Equipo/CTA (como el rosa de la referencia) | ✏️ 💡 un tono cálido de contraste, ej. ocre `#E0B25A` o terracota | AA con `--c-ink` |
| `--c-loader` | Fondo del loader | ✏️ 💡 `= --c-leaf` | — |
| `--hover-1 … --hover-6` | Acentos de hover, uno por servicio | ✏️ (6 HEX) | — |
| `--grad-brand` | Degradado de marca | ✏️ 💡 `linear-gradient(135deg, leaf, teal, river)` | — |

Asignación de color por sección (`data-nav` = color del texto de la nav):

| Sección | Fondo | `data-nav` |
|---|---|---|
| Hero | canvas / `--grad-brand` | `light` |
| Servicios | `--c-paper` | `dark` |
| Respiro | transparente (deja ver el canvas) | `light` |
| Manifiesto | `--c-paper` | `dark` |
| Caso | `--c-paper` | `dark` |
| Proceso | `--c-ink` | `light` |
| Equipo + CTA | `--c-accent` | `dark` |
| Footer | `--c-river` | `light` |

---

## 3. Tipografía

| Rol | Elección | Cortes | Fuente / licencia |
|---|---|---|---|
| Display (MAYÚSCULAS, lh 0.85) | ✏️ 💡 **Clash Grotesk** · alt. Archivo / Familjen Grotesk | 400 (+500 opcional) | Fontshare (gratis) / Google Fonts |
| Cuerpo / UI | ✏️ 💡 **General Sans** · alt. Satoshi / Inter Tight | 400, 500 | Fontshare / Google Fonts |
| ¿Mono para índices `1/6`? | ✏️ opcional (ej. JetBrains Mono) | 400 | Google Fonts |

> La tipografía del logo (sans geométrica en negrita) puede servir de guía. Si se conoce su nombre: ✏️ ______

---

## 4. Textos por sección

### 00 · Loader
- Isotipo: ✅ `docs/bachue-logo/bachue-iso.svg`
- Texto (opcional): ✏️

### 00 · Hero
| Campo | Valor |
|---|---|
| Wordmark a sangre | ✅ `BACHUÉ` (SVG del logotipo o texto en el display) ✏️ elegir |
| Pregunta sticky | ✏️ (ver §1) |
| Etiqueta del botón de scroll | 💡 "Bajar" |
| Etiqueta del botón de pausa | 💡 "Pausar animación" |

### 01 · Servicios (lista con lupa, 4-8 ítems)
> Ningún documento define servicios todavía; la lista de abajo es una propuesta derivada de lo construido para La Orquídea.

| # | Título (MAYÚSCULAS, 1-3 palabras por línea) | Descripción breve (≤ 20 palabras, aparece en hover/foco) | Slot |
|---|---|---|---|
| 1/6 | 💡 APPS MÓVILES / OFFLINE | ✏️ | `MEDIA_1` |
| 2/6 | 💡 FICHAS Y / DIVULGACIÓN | ✏️ | `MEDIA_2` |
| 3/6 | 💡 MAPAS / INTERACTIVOS | ✏️ | `MEDIA_3` |
| 4/6 | 💡 CÓDIGOS QR / EN TERRITORIO | ✏️ | `MEDIA_4` |
| 5/6 | 💡 PARTICIPACIÓN / CIUDADANA | ✏️ | `MEDIA_5` |
| 6/6 | 💡 PANELES DE / ADMINISTRACIÓN | ✏️ | `MEDIA_6` |

### Respiro 1 (frase sobre el fondo vivo)
- ✏️ 💡 "Bachué: en la cosmovisión muisca, origen y vida."

### 02 · Manifiesto
| Campo | Valor |
|---|---|
| Título split (≤ 6 palabras, MAYÚSCULAS) | ✏️ 💡 "TECNOLOGÍA AL SERVICIO DEL TERRITORIO" |
| Origen del nombre (≤ 45 palabras) | ✅ Conformación, p. 3 → ✏️ reescribir para web |
| Misión (versión corta) | ✅ Conformación, p. 4 → ✏️ resumir a ≤ 35 palabras |
| Visión (versión corta) | ✅ Conformación, p. 4 → ✏️ resumir a ≤ 30 palabras |
| Valores (chips) | ✅ Transparencia · Rigor · Colaboración · Compromiso ambiental · Accesibilidad · Innovación · Responsabilidad ✏️ ¿todos o 4? |

### 03 · Caso destacado: App del Humedal La Orquídea
| Campo | Valor |
|---|---|
| Palabra gigante pineada | ✏️ 💡 `ORQUÍDEA` (o `HUMEDAL`) |
| Subtítulo sobre la palabra | 💡 "PROYECTO DESTACADO" |
| Cliente | ✅ Comité Ambiental La Orquídea, Popayán |
| Permiso para usar marca y capturas | ✏️ sí / no |

Tarjetas en zigzag (texto ↔ imagen):

| # | Tipo | Contenido | Slot |
|---|---|---|---|
| C1 | Texto | **El problema:** ✅ información del humedal dispersa en papel; los visitantes sin acceso → ✏️ ≤ 30 palabras | — |
| C2 | Imagen | Captura: inicio de la app | `MEDIA_CASE_1` |
| C3 | Texto | **La solución:** ✅ fichas, mapa, QR, offline, reportes moderados → ✏️ ≤ 30 palabras | — |
| C4 | Imagen/video | Video: explorar fichas | `MEDIA_CASE_2` |
| C5 | Texto | **En cifras:** ✅ 36 especies · 6 categorías · 3 estaciones · 4 perfiles · funciona sin señal | — |
| C6 | Imagen/video | Video: mapa o reporte | `MEDIA_CASE_3` |
| C7 | Texto + CTAs | **Testimonio** ✏️ (cita + nombre + cargo, con permiso) · botones: ✅ "Ver la app" → https://orquidea-landing.vercel.app/ · ✏️ "Ver el repositorio" → URL | — |

Stack del caso (badges): ✏️ confirmar (la propuesta menciona Firebase/Firestore; ¿React Native, Expo, Flutter?)

### Respiro 2
- ✏️ frase

### 04 · Proceso (acordeón de 4 tarjetas)
| Fase | Título | Texto expandido (≤ 30 palabras) | Slot |
|---|---|---|---|
| 01 | ✅ INICIO | ✏️ 💡 idea, requisitos y alcance validados con el cliente | `MEDIA_PROC_1` (opcional) |
| 02 | ✅ ELABORACIÓN | ✏️ 💡 prototipos en Figma y primer incremento | `MEDIA_PROC_2` |
| 03 | ✅ CONSTRUCCIÓN | ✏️ 💡 sprints de 2 semanas, revisión semanal con el cliente | `MEDIA_PROC_3` |
| 04 | ✅ TRANSICIÓN | ✏️ 💡 entrega, 2 capacitaciones y 30 días de garantía | `MEDIA_PROC_4` |

Nota bajo el acordeón: 💡 "Scrum · GitHub · Figma · Reunión semanal con tu equipo" ✏️

### 05 · Equipo
| Campo | Valor |
|---|---|
| Título split | ✏️ 💡 "SEIS PERSONAS, UN MISMO CAMINO" |
| Intro (≤ 30 palabras) | ✏️ 💡 estudiantes de Ingeniería de Sistemas, Universidad del Cauca |
| Roles a mostrar | ✏️ esquema Scrum (propuesta) o esquema de conformación |

| # | Nombre a mostrar | Rol | Bio (≤ 15 palabras) | GitHub | LinkedIn | Slot (4:5) | Consentimiento |
|---|---|---|---|---|---|---|---|
| 1 | ✅ John Faber Navia Narváez | ✅ Product Owner · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_1` | ✏️ |
| 2 | ✅ Santiago Enrique Bastidas Estrada | ✅ Analista · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_2` | ✏️ |
| 3 | ✅ María Alejandra Solarte Astaiza | ✅ Analista · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_3` | ✏️ |
| 4 | ✅ Juan Alejandro Cárdenas Urbano | ✅ Scrum Master · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_4` | ✏️ |
| 5 | ✅ Juan Sebastián Latorre Pantoja | ✅ Tester · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_5` | ✏️ |
| 6 | ✅ Andrés Daniel Medina Erazo | ✅ Tester · Dev | ✏️ | ✏️ | ✏️ | `MEDIA_TEAM_6` | ✏️ |

¿Mencionar al docente acompañante (Ing. Miguel Ángel Niño)? ✏️ sí / no

### 06 · CTA / Contacto
| Campo | Valor |
|---|---|
| Título split (MAYÚSCULAS) | ✏️ 💡 "¿HABLAMOS?" |
| Texto (≤ 30 palabras) | ✏️ 💡 "Si tu organización protege un ecosistema y necesita contarlo, construyamos la herramienta juntos." |
| Botón | 💡 "ESCRÍBENOS" → `mailto:` ✏️ |
| Correo del grupo | ✏️ **(obligatorio; hoy no existe)** |
| ¿Formulario? | ✏️ no / Formspree / Web3Forms |

### Footer
| Tarjeta | Título | Subtítulo | Link |
|---|---|---|---|
| 1 | 💡 "Para escribirnos, es aquí." | ✏️ correo | `mailto:` ✏️ |
| 2 | 💡 "Mira el código." | 💡 "Repositorio en GitHub" | ✏️ URL |
| 3 | 💡 "Conoce la app La Orquídea." | 💡 "Fichas, mapa y QR del humedal" | ✅ https://orquidea-landing.vercel.app/ |

- Links de navegación: ✅ Servicios · Nosotros · Proyecto · Proceso · Equipo · Contacto
- Créditos: ✅ "Universidad del Cauca · Ingeniería de Sistemas · Proyecto I · 2026"
- Copyright: ✅ "© 2026 Bachué"
- Redes: ✏️ (GitHub org, LinkedIn, Instagram…)

---

## 5. Slots multimedia

Cada slot se renderiza como placeholder (degradado de marca al 15%, ruido sutil y la etiqueta `MEDIA_X · ratio`) hasta que exista el archivo. **Los medios finales se guardan en `src/assets/media/`**, ya optimizados.

| Slot | Sección | Ratio | Tamaño de exportación | Tipo | Fuente sugerida (en `docs/`) | Estado |
|---|---|---|---|---|---|---|
| `MEDIA_HERO` | Hero (fallback sin WebGL) | 16:9 | 2560×1440, ≤ 300 KB | imagen o video loop | foto del humedal ✏️ | ✏️ |
| `MEDIA_1` | Servicio 1 | 3:2 | 1600×1067 | video loop ≤ 2 MB | `V01-explorar-fichas.mp4` (en mockup) | ✏️ |
| `MEDIA_2` | Servicio 2 | 3:2 | 1600×1067 | imagen | `C03-ficha-barranquero.png` | ✏️ |
| `MEDIA_3` | Servicio 3 | 3:2 | 1600×1067 | video loop | `V03-mapa.mp4` | ✏️ |
| `MEDIA_4` | Servicio 4 | 3:2 | 1600×1067 | imagen | `C07-mapa-estacion.png` / foto de un QR en campo ✏️ | ✏️ |
| `MEDIA_5` | Servicio 5 | 3:2 | 1600×1067 | video loop | `V04-reportar.mp4` (recomprimir de 13 MB a ≤ 2 MB) | ✏️ |
| `MEDIA_6` | Servicio 6 | 3:2 | 1600×1067 | imagen | `C11-anuncios.png` / panel admin ✏️ | ✏️ |
| `MEDIA_ISO` | Manifiesto | 1:1 | SVG | vector | `bachue-iso.svg` | ✅ |
| `MEDIA_CASE_1` | Caso C2 | 1.9:1 (590×310) | 1180×620 | imagen | `C01-inicio.png` en mockup horizontal | ✏️ |
| `MEDIA_CASE_2` | Caso C4 | 1.9:1 | 1180×620 | video | `V01-explorar-fichas-web.mp4` | ✏️ |
| `MEDIA_CASE_3` | Caso C6 | 1.9:1 | 1180×620 | video | `V04-reportar-web.mp4` | ✏️ |
| `MEDIA_CASE_LOGO` | Caso | libre | SVG | vector | `la-orquidea.svg` (con permiso) | ✅ |
| `MEDIA_PROC_1…4` | Proceso (opcional) | 4:5 | 800×1000 | imagen | fotos de reuniones o capacitación ✏️ | ✏️ |
| `MEDIA_TEAM_1…6` | Equipo | **4:5** | 800×1000, mismo fondo y luz | foto | ✏️ | ✏️ |
| `MEDIA_GROUP` | Equipo | 16:9 | 2400×1350 | foto | foto grupal ✏️ | ✏️ |
| `MEDIA_FLOAT_A/B/C` | CTA (clúster flotante) | 1:1 · 4:3 · 1:1 recortados | 540 / 360 / 180 px | PNG sin fondo | especies del humedal ✏️ (créditos de iNaturalist si se reusan) | ✏️ |
| `MEDIA_OG` | Meta | 1200×630 | 1200×630 | imagen | logo + slogan sobre `--grad-brand` | ✏️ |
| `MEDIA_FAVICON` | Meta | 1:1 | SVG + 32/180/512 PNG | vector | `bachue-iso.svg` | ✅ |

**Reglas de medios:** imágenes en AVIF/WebP vía `astro:assets`; videos en MP4 H.264 + WebM, sin audio, ≤ 2 MB y con póster; `alt` descriptivo en español en cada imagen (✏️ escribirlos junto a cada slot).

---

## 6. Para pasar a la fase de construcción

Mínimo indispensable (lo demás puede ir con placeholder):

- [ ] **HEX de la paleta** (§2), al menos `ink`, `paper`, `leaf`, `teal`, `river` y `accent`
- [ ] **Tipografías** elegidas (§3)
- [ ] **One-liner + pregunta del hero** (§1)
- [ ] **Lista de servicios** definitiva (§4 · 01)
- [ ] **Correo de contacto** del grupo (§4 · 06)
- [ ] **URL del repositorio** (o la decisión de no mostrarlo)
- [ ] **Roles a mostrar** y consentimiento del equipo (§4 · 05)
- [ ] **Permiso del comité** para usar su marca y las capturas (§4 · 03)
- [ ] Idioma (§0)

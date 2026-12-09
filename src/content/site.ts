/**
 * Todo el texto de la landing vive aquí (fuente: content-template.md y
 * docs/checklist-landing-bachue.md). Los campos vacíos ('') se ocultan o
 * usan un fallback: completarlos antes de publicar.
 */

export const site = {
  name: 'Bachué',
  descriptor: 'Desarrollo de software',
  slogan: 'Conectamos ideas, creamos caminos',
  title: 'Bachué · Desarrollo de software con propósito ambiental',
  description:
    'Somos Bachué, un equipo de desarrollo de software de Popayán. Creamos apps, mapas y plataformas que acercan la biodiversidad a las comunidades que la protegen.',
  lang: 'es',
  heroQuestion: 'Hola, ¿qué idea quieres convertir en camino?',
  location: 'Popayán, Cauca · Colombia',
};

/**
 * Contacto: no hay un buzón único del grupo, así que "Escríbenos" abre un
 * correo dirigido a todo el equipo (correos institucionales de cada integrante,
 * ver `team`). Si algún día existe un correo común, ponerlo en `email`.
 */
export const contact = {
  email: '', // opcional: correo común del grupo, p. ej. "hola@…"
  fallbackUrl: 'https://github.com/FaberGG',
  fallbackLabel: 'GitHub del equipo',
  repoUrl: '', // TODO: repositorio público de la app (checklist §6)
  appUrl: 'https://orquidea-landing.vercel.app/',
};

export const nav = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Proyecto', href: '#proyecto' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
];

export type Service = {
  title: [string, string];
  text: string;
  /** phone: captura vertical de la app · browser: captura web · desktop: ilustración */
  kind: 'phone' | 'browser' | 'desktop';
  media?: string; // clave de src/assets/media (sin extensión)
  url?: string; // texto de la barra del navegador
  alt: string;
  color: string;
};

export const services: Service[] = [
  {
    title: ['Desarrollo', 'web'],
    text: 'Sitios y plataformas web rápidos, accesibles y fáciles de mantener, como la landing de La Orquídea.',
    kind: 'browser',
    media: 'W01-landing-orquidea',
    url: 'orquidea-landing.vercel.app',
    alt: 'Landing de la app La Orquídea, con el título «Conoce el humedal» y fichas de especies',
    color: 'var(--c-leaf)',
  },
  {
    title: ['Apps móviles', 'sin señal'],
    text: 'Aplicaciones Android e iOS que siguen funcionando en el sendero, donde no llega la cobertura.',
    kind: 'phone',
    media: 'C15-ficha-sin-conexion',
    alt: 'Ficha de especie consultada sin conexión en la app La Orquídea',
    color: 'var(--c-teal)',
  },
  {
    title: ['Software', 'de escritorio'],
    text: 'Aplicaciones para Windows, macOS y Linux cuando el trabajo necesita correr fuera del navegador.',
    kind: 'desktop',
    alt: 'Ilustración de una aplicación de escritorio',
    color: 'var(--c-river)',
  },
  {
    title: ['Mapas', 'interactivos'],
    text: 'Recorridos georreferenciados con estaciones, puntos de interés y la ubicación del visitante.',
    kind: 'phone',
    media: 'C06-mapa',
    alt: 'Mapa del sendero del humedal con sus estaciones',
    color: 'var(--c-gold)',
  },
  {
    title: ['Ciencia', 'ciudadana'],
    text: 'Reportes de avistamientos que tu equipo modera, siempre separados del censo oficial.',
    kind: 'phone',
    media: 'C13-nuevo-reporte',
    alt: 'Formulario para reportar un avistamiento con foto y clasificación',
    color: 'var(--c-orchid)',
  },
  {
    title: ['Paneles', 'de gestión'],
    text: 'Tu organización publica fichas, anuncios y contenido sin escribir una línea de código.',
    kind: 'phone',
    media: 'C11-anuncios',
    alt: 'Sección de anuncios educativos administrada por el comité',
    color: 'var(--c-coral)',
  },
];

export const manifesto = {
  label: 'Nosotros',
  title: 'Tecnología al servicio del territorio',
  origin:
    'En la cosmovisión muisca, Bachué representa el origen, la vida y la conexión con la naturaleza. Así entendemos el software: algo que nace de una idea y crece para cuidar el entorno.',
  mission:
    'Transformamos ideas en soluciones funcionales que ayudan a organizaciones y comités ambientales a registrar, gestionar y divulgar la información de los ecosistemas que protegen.',
  vision:
    'Ser un equipo referente en tecnología al servicio del medio ambiente, con herramientas accesibles que unan comunidades, organizaciones y ecosistemas.',
  values: [
    'Transparencia',
    'Rigor',
    'Colaboración',
    'Compromiso ambiental',
    'Accesibilidad',
    'Innovación',
    'Responsabilidad',
  ],
};

export const caseStudy = {
  word: 'Orquídea',
  label: 'Proyecto destacado',
  client: 'Comité Ambiental La Orquídea · Popayán',
  challenge:
    'Un humedal en recuperación con años de censos de aves y plantas guardados en papel. Quienes recorrían el sendero no tenían cómo saber qué vivía ahí.',
  solution:
    'Una app para Android e iOS con fichas de especies, mapa del sendero, códigos QR por estación, reportes ciudadanos moderados y modo sin conexión.',
  stats: [
    { value: '36', label: 'fichas de especies' },
    { value: '6', label: 'categorías' },
    { value: '3', label: 'estaciones con QR' },
    { value: '0', label: 'barras de señal necesarias' },
  ],
  closing:
    'Construida junto al comité en 14 semanas de Scrum, con una revisión semanal en cada sprint.',
};

export const breathers = {
  first: 'Cada especie tiene un nombre. Cada territorio, una historia por contar.',
  second: 'Conectamos ideas, creamos caminos.',
};

export const process = {
  title: 'Así trabajamos',
  intro: 'Entregas cortas, revisadas contigo cada semana. Sin sorpresas al final.',
  phases: [
    {
      index: '01',
      title: 'Inicio',
      text: 'Escuchamos a tu organización, levantamos requisitos y acordamos el alcance por escrito.',
    },
    {
      index: '02',
      title: 'Elaboración',
      text: 'Prototipos en Figma y un primer incremento funcional que validas en la primera revisión.',
    },
    {
      index: '03',
      title: 'Construcción',
      text: 'Sprints de dos semanas con demo al final de cada uno. Tus comentarios entran al siguiente.',
    },
    {
      index: '04',
      title: 'Transición',
      text: 'Entrega documentada, dos capacitaciones para tu equipo y 30 días de garantía.',
    },
  ],
  guarantees: ['Reunión semanal', 'Scrum', '2 capacitaciones', '30 días de garantía', 'Código Apache 2.0'],
};

export type Member = {
  name: string;
  short: string;
  role: string;
  bio: string;
  github: string;
  email?: string;
  linkedin?: string;
};

/** Roles: definidos por el equipo (dic. 2026). Bios a partir de las hojas de vida. */
export const team: Member[] = [
  {
    name: 'John Faber Navia Narváez',
    short: 'John Faber',
    role: 'Líder de proyecto · Desarrollador',
    bio: 'Full-stack con foco en arquitecturas escalables y seguridad. Coordina el proyecto y la relación con el cliente.',
    github: 'FaberGG',
    email: 'johnnavia@unicauca.edu.co',
  },
  {
    name: 'Santiago Enrique Bastidas Estrada',
    short: 'Santiago',
    role: 'Analista · Desarrollador',
    bio: 'Backend y bases de datos, con experiencia en pruebas y microservicios con Docker.',
    github: 'SantiagoBastidas04',
    email: 'santiagobastidas@unicauca.edu.co',
  },
  {
    name: 'María Alejandra Solarte Astaiza',
    short: 'María Alejandra',
    role: 'Desarrolladora frontend',
    bio: 'Construye interfaces claras y accesibles; con formación en analítica de datos e inteligencia artificial.',
    github: 'MariaAlejandraS',
    email: 'msolarteastaiza@unicauca.edu.co',
    linkedin: 'https://linkedin.com/in/maria-alejandra-solarte-astaiza',
  },
  {
    name: 'Juan Alejandro Cárdenas Urbano',
    short: 'Juan Alejandro',
    role: 'Scrum Master · Desarrollador',
    bio: 'Desarrollo web y liderazgo de equipos técnicos; organiza el NASA Space Apps Challenge en Popayán.',
    github: 'OtroMigala',
    email: 'juanalejocardenas@unicauca.edu.co',
  },
  {
    name: 'Juan Sebastián Latorre Pantoja',
    short: 'Juan Sebastián',
    role: 'Tester · Desarrollador',
    bio: 'Backend con Spring Boot y .NET, frontend en React y Angular, automatización con GitHub Actions.',
    github: 'Jansbab',
    email: 'juanlatorre@unicauca.edu.co',
  },
  {
    name: 'Andrés Daniel Medina Erazo',
    short: 'Andrés Daniel',
    role: 'Desarrollador frontend',
    bio: 'Interfaces web con foco en la experiencia de uso; también pruebas automatizadas y calidad de software.',
    github: 'DANIELMEDINA0408',
    email: 'andresdamedina@unicauca.edu.co',
  },
];

export const cta = {
  title: '¿Hablamos?',
  text: 'Si tu organización protege un ecosistema y necesita contarlo, construyamos juntos la herramienta.',
  button: 'Escríbenos',
};

export const credits = {
  university: 'Universidad del Cauca · Ingeniería de Sistemas · Proyecto I · 2026',
  photos:
    'Las fotos de especies que aparecen en las capturas provienen de observaciones de iNaturalist (CC BY, CC BY-SA y CC0); los autores se acreditan en la app.',
  copyright: `© ${new Date().getFullYear()} Bachué`,
};

/** Correos del equipo (los integrantes que tienen uno registrado). */
export const teamEmails = team.flatMap((m) => (m.email ? [m.email] : []));

/** "Escríbenos": correo común si existe; si no, un correo a todo el equipo. */
export const contactHref = contact.email
  ? `mailto:${contact.email}`
  : `mailto:${teamEmails.join(',')}?subject=${encodeURIComponent('Hola, Bachué')}`;

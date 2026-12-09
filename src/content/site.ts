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

/** Contacto: el correo del grupo aún no existe (checklist §9). */
export const contact = {
  email: '', // TODO: correo del grupo, p. ej. "hola@…"
  // Mientras no haya correo, el CTA lleva al GitHub del Product Owner,
  // punto de contacto con el cliente según la conformación del grupo.
  fallbackUrl: 'https://github.com/FaberGG',
  fallbackLabel: 'GitHub del equipo',
  repoUrl: '', // TODO: repositorio público de la app (checklist §6)
  appUrl: 'https://orquidea-landing.vercel.app/',
};

export const contactHref = contact.email ? `mailto:${contact.email}` : contact.fallbackUrl;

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
  media: string; // clave de src/assets/media
  alt: string;
  color: string;
};

export const services: Service[] = [
  {
    title: ['Apps móviles', 'sin señal'],
    text: 'Aplicaciones Android e iOS que siguen funcionando en el sendero, donde no llega la cobertura.',
    media: 'C15-ficha-sin-conexion',
    alt: 'Ficha de especie consultada sin conexión en la app La Orquídea',
    color: 'var(--c-leaf)',
  },
  {
    title: ['Fichas', 'de especies'],
    text: 'Cartillas digitales en lenguaje claro: fotos, taxonomía y el rol de cada especie en su ecosistema.',
    media: 'C03-ficha-barranquero',
    alt: 'Ficha del barranquero andino con su clasificación taxonómica',
    color: 'var(--c-teal)',
  },
  {
    title: ['Mapas', 'interactivos'],
    text: 'Recorridos georreferenciados con estaciones, puntos de interés y la ubicación del visitante.',
    media: 'C06-mapa',
    alt: 'Mapa del sendero del humedal con sus estaciones',
    color: 'var(--c-river)',
  },
  {
    title: ['Códigos QR', 'en territorio'],
    text: 'Del letrero físico a la información exacta del punto donde estás, sin escribir nada.',
    media: 'C07-mapa-estacion',
    alt: 'Estación del sendero abierta desde un código QR, con las especies que se pueden ver',
    color: 'var(--c-gold)',
  },
  {
    title: ['Ciencia', 'ciudadana'],
    text: 'Reportes de avistamientos que tu equipo modera, siempre separados del censo oficial.',
    media: 'C13-nuevo-reporte',
    alt: 'Formulario para reportar un avistamiento con foto y clasificación',
    color: 'var(--c-orchid)',
  },
  {
    title: ['Paneles', 'de gestión'],
    text: 'Tu organización publica fichas, anuncios y contenido sin escribir una línea de código.',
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
  linkedin?: string;
};

/** Roles: esquema Scrum de la propuesta v2. Bios a partir de las hojas de vida. */
export const team: Member[] = [
  {
    name: 'John Faber Navia Narváez',
    short: 'John Faber',
    role: 'Product Owner · Desarrollador',
    bio: 'Full-stack con foco en arquitecturas escalables y seguridad. Lleva la voz del cliente al backlog.',
    github: 'FaberGG',
  },
  {
    name: 'Santiago Enrique Bastidas Estrada',
    short: 'Santiago',
    role: 'Analista · Desarrollador',
    bio: 'Backend y bases de datos, con experiencia en pruebas y microservicios con Docker.',
    github: 'SantiagoBastidas04',
  },
  {
    name: 'María Alejandra Solarte Astaiza',
    short: 'María Alejandra',
    role: 'Analista · Desarrolladora',
    bio: 'Backend en Java y Spring Boot, con formación en analítica de datos e inteligencia artificial.',
    github: 'MariaAlejandraS',
    linkedin: 'https://linkedin.com/in/maria-alejandra-solarte-astaiza',
  },
  {
    name: 'Juan Alejandro Cárdenas Urbano',
    short: 'Juan Alejandro',
    role: 'Scrum Master · Desarrollador',
    bio: 'Desarrollo web y liderazgo de equipos técnicos; organiza el NASA Space Apps Challenge en Popayán.',
    github: 'OtroMigala',
  },
  {
    name: 'Juan Sebastián Latorre Pantoja',
    short: 'Juan Sebastián',
    role: 'Tester · Desarrollador',
    bio: 'Backend con Spring Boot y .NET, frontend en React y Angular, automatización con GitHub Actions.',
    github: 'Jansbab',
  },
  {
    name: 'Andrés Daniel Medina Erazo',
    short: 'Andrés Daniel',
    role: 'Tester · Desarrollador',
    bio: 'Backend con NestJS y Spring Boot; pruebas automatizadas y calidad de software.',
    github: 'DANIELMEDINA0408',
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

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  lang: 'es',
  locale: 'es_ES',
  // TODO(content): Replace with your full display name.
  authorName: 'TODO(content): Tu Nombre',
  brandHandle: 'roddorr',
  // TODO(content): Refine headline / target role title in Spanish.
  roleEyebrow: 'Desarrollo Web · QA Automation (SDET)',
  // Draft translated faithfully from your English positioning statement; refine before final release.
  positioning:
    'Ingeniero de software enfocado en desarrollo web y calidad: construyo sistemas con arquitectura clara, pruebas automatizadas y decisiones documentadas.',
  defaultTitle: 'roddorr — Portafolio de Ingeniería de Software',
  defaultDescription:
    'Portafolio de ingeniería de software enfocado en desarrollo web, arquitectura limpia y automatización de pruebas (QA / SDET).',
  cvPath: '/cv.pdf',
  contact: {
    // TODO(content): Replace with your real contact email address.
    email: 'todo-content-email@example.com',
    // TODO(content): Replace with your GitHub profile URL.
    githubUrl: 'https://github.com/TODO-content-github',
    // TODO(content): Replace with your LinkedIn profile URL.
    linkedinUrl: 'https://www.linkedin.com/in/TODO-content-linkedin',
    // TODO(content): Replace with city/country and work modality availability.
    locationAndAvailability: 'TODO(content): Ciudad, País · Disponible remoto / híbrido',
  },
  // One-line mention for Credit Scoring on /proyectos (full case-study card is out of scope for v0.1.0).
  creditScoringMention: {
    title: 'Credit Scoring',
    // TODO(content): Add concise 1-line Spanish description and real repository/demo URL.
    summary: 'TODO(content): Descripción en una línea del proyecto Credit Scoring.',
    url: 'https://github.com/TODO-content-github/credit-scoring',
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Sobre mí', href: '/sobre-mi' },
  { label: 'Contacto', href: '/contacto' },
];

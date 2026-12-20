import type { UiIconName } from '../components/Icon.astro';

export interface NavItem {
  label: string;
  href: string;
  icon: `ctp:${string}` | UiIconName;
  external?: boolean;
}

function cleanEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export const SITE = {
  lang: 'es',
  locale: 'es_ES',
  authorName: cleanEnv(import.meta.env.PUBLIC_AUTHOR_NAME) ?? 'roddorr',
  brandHandle: 'roddorr',
  roleEyebrow: 'Desarrollo Web · QA Automation (SDET)',
  positioning:
    'Ingeniero de software enfocado en desarrollo web y calidad: construyo sistemas con arquitectura clara, pruebas automatizadas y decisiones documentadas.',
  defaultTitle: 'roddorr — Portafolio de Ingeniería de Software',
  defaultDescription:
    'Portafolio de ingeniería de software enfocado en desarrollo web, arquitectura limpia y automatización de pruebas (QA / SDET).',
  cvPath: '/cv.pdf',
  contact: {
    email: cleanEnv(import.meta.env.PUBLIC_CONTACT_EMAIL),
    githubUrl: cleanEnv(import.meta.env.PUBLIC_GITHUB_URL),
    linkedinUrl: cleanEnv(import.meta.env.PUBLIC_LINKEDIN_URL),
    locationAndAvailability: cleanEnv(import.meta.env.PUBLIC_LOCATION_AVAILABILITY),
    // TODO(content): Populate optional availability, modality, and response time via `.env` / Cloudflare Pages.
    availabilityStatus: cleanEnv(import.meta.env.PUBLIC_AVAILABILITY_STATUS),
    workModality: cleanEnv(import.meta.env.PUBLIC_WORK_MODALITY),
    responseTime: cleanEnv(import.meta.env.PUBLIC_RESPONSE_TIME),
    emailSubject: 'Contacto desde tu portafolio',
  },
  creditScoringMention: {
    title: 'Credit Scoring',
    summary: 'Modelo analítico de evaluación de riesgo crediticio.',
    url: cleanEnv(import.meta.env.PUBLIC_CREDIT_SCORING_URL),
  },
  projectRepoUrls: {
    stockpulse: cleanEnv(import.meta.env.PUBLIC_STOCKPULSE_REPO_URL),
    folium: cleanEnv(import.meta.env.PUBLIC_FOLIUM_REPO_URL),
    'dental-caries-app': cleanEnv(import.meta.env.PUBLIC_DENTAL_CARIES_REPO_URL),
    'dsp-audio-engine': cleanEnv(import.meta.env.PUBLIC_DSP_REPO_URL),
  } as Record<string, string | undefined>,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', href: '/', icon: 'home' },
  { label: 'Proyectos', href: '/proyectos', icon: 'ctp:folder-app' },
  { label: 'Sobre mí', href: '/sobre-mi', icon: 'user' },
  { label: 'Contacto', href: '/contacto', icon: 'mail' },
];

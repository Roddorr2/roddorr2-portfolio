import type { UiIconName } from '../components/Icon.astro';
import { COPY_ES } from '../i18n/es';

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
  lang: COPY_ES.lang,
  locale: COPY_ES.locale,
  copy: COPY_ES,
  authorName: cleanEnv(import.meta.env.PUBLIC_AUTHOR_NAME) ?? 'Roddorr2',
  brandHandle: 'Roddorr2',
  roleEyebrow: COPY_ES.identity.eyebrow,
  positioning: COPY_ES.identity.headline,
  methodLine: COPY_ES.identity.methodLine,
  defaultTitle: COPY_ES.meta.defaultTitle,
  defaultDescription: COPY_ES.meta.defaultDescription,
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
    emailSubject: COPY_ES.contact.emailSubject,
  },
  creditScoringMention: {
    title: COPY_ES.projects.creditScoringTitle,
    summary: COPY_ES.projects.creditScoringSummary,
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
  { label: COPY_ES.nav.home, href: '/', icon: 'home' },
  { label: COPY_ES.nav.projects, href: '/proyectos', icon: 'ctp:folder-app' },
  { label: COPY_ES.nav.about, href: '/sobre-mi', icon: 'user' },
  { label: COPY_ES.nav.contact, href: '/contacto', icon: 'mail' },
];

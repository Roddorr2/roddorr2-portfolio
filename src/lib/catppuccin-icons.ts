import catppuccinSet from '@iconify-json/catppuccin/icons.json';

type IconifyData = {
  icons: Record<string, { body: string; width?: number; height?: number }>;
  width?: number;
  height?: number;
};

const iconSet = catppuccinSet as IconifyData;

// Map official Catppuccin Macchiato hex colors baked into @iconify-json/catppuccin
// onto semantic CSS custom properties so icons adapt seamlessly between Latte (light) & Mocha (dark).
const MACCHIATO_TO_CSS_VAR: Record<string, string> = {
  '#f4dbd6': 'var(--ctp-rosewater)',
  '#f0c6c6': 'var(--ctp-flamingo)',
  '#f5bde6': 'var(--ctp-pink)',
  '#c6a0f6': 'var(--ctp-mauve)',
  '#ed8796': 'var(--ctp-red)',
  '#ee99a0': 'var(--ctp-maroon)',
  '#f5a97f': 'var(--ctp-peach)',
  '#eed49f': 'var(--ctp-yellow)',
  '#df8e1d': 'var(--ctp-yellow)',
  '#a6da95': 'var(--ctp-green)',
  '#8bd5ca': 'var(--ctp-teal)',
  '#91d7e3': 'var(--ctp-sky)',
  '#7dc4e4': 'var(--ctp-sapphire)',
  '#8aadf4': 'var(--ctp-blue)',
  '#b7bdf8': 'var(--ctp-lavender)',
  '#cad3f5': 'var(--ctp-text)',
  '#8087a2': 'var(--ctp-overlay1)',
  '#fff': 'var(--ctp-text)',
  '#3700ff': 'var(--ctp-blue)',
};

const HEX_PATTERN = /#[0-9a-fA-F]{3,6}\b/g;

export function getCatppuccinIconBody(iconName: string): string | null {
  const entry = iconSet.icons[iconName];
  if (!entry) return null;

  return entry.body.replace(HEX_PATTERN, (match) => {
    const mapped = MACCHIATO_TO_CSS_VAR[match.toLowerCase()];
    return mapped ?? match;
  });
}

const TECH_ICON_MAP: Array<[RegExp, string]> = [
  [/javascript/i, 'javascript'],
  [/typescript/i, 'typescript'],
  [/\bjava\b/i, 'java'],
  [/spring/i, 'java-class'],
  [/next\.?js/i, 'next'],
  [/postgres|mysql|flyway|sql/i, 'database'],
  [/websocket|stomp/i, 'http'],
  [/testcontainers|docker/i, 'docker'],
  [/laravel/i, 'laravel'],
  [/phpunit/i, 'folder-tests'],
  [/\bphp\b/i, 'php'],
  [/vue/i, 'vue'],
  [/pinia/i, 'typescript'],
  [/tailwind/i, 'tailwind'],
  [/css3/i, 'css3'],
  [/\bcss\b/i, 'css'],
  [/python/i, 'python'],
  [/selenium/i, 'folder-tests'],
  [/beautifulsoup/i, 'html'],
  [/pandas/i, 'csv'],
  [/\bn8n\b|github actions/i, 'workflow'],
  [/apache/i, 'apache'],
  [/heroku/i, 'heroku'],
  [/cpanel/i, 'folder-server'],
  [/render|railway/i, 'folder-cloud'],
  [/scrum|crisp/i, 'config'],
  [/bdd|gherkin/i, 'cucumber'],
  [/openapi/i, 'api-blueprint'],
  [/hexagonal|ddd|cqrs/i, 'folder-core'],
  [/test matrix/i, 'folder-tests'],
  [/^go\b/i, 'go'],
  [/zero external/i, 'lock'],
  [/wav|stft|hps|audio/i, 'audio'],
  [/cli/i, 'bash'],
  [/fuzzing/i, 'benchmark'],
];

export function resolveTechIconName(techLabel: string): string | null {
  for (const [pattern, iconName] of TECH_ICON_MAP) {
    if (pattern.test(techLabel) && iconSet.icons[iconName]) {
      return iconName;
    }
  }
  return null;
}

const PROJECT_ICON_MAP: Record<string, string> = {
  stockpulse: 'java',
  folium: 'laravel',
  'dental-caries-app': 'cucumber',
  'dsp-audio-engine': 'audio',
};

export function resolveProjectIconName(slug: string): string {
  return PROJECT_ICON_MAP[slug] ?? 'folder-src';
}

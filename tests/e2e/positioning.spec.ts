import { expect, test } from '@playwright/test';

const ALL_ROUTES = [
  '/',
  '/proyectos',
  '/proyectos/stockpulse',
  '/proyectos/folium',
  '/proyectos/dental-caries-app',
  '/proyectos/dsp-audio-engine',
  '/sobre-mi',
  '/contacto',
] as const;

const FORBIDDEN_PATTERNS: ReadonlyArray<{ name: string; regex: RegExp }> = [
  {
    name: 'either/or full-stack o QA/SDET/automatización',
    regex: /\bfull-?stack\b[^.!?\n]{0,40}\bo\b[^.!?\n]{0,40}\b(qa|sdet|automatizaci[oó]n)\b/i,
  },
  {
    name: 'parallel desarrollo web separated from QA/SDET/automatización',
    regex:
      /\bdesarrollo\s+web\b[^.!?\n]{0,25}(\bo\b|[·/|])[^.!?\n]{0,25}\b(qa|sdet|automatizaci[oó]n)\b/i,
  },
  {
    name: 'slash/dot separated full-stack and QA/SDET',
    regex: /\bfull-?stack\b\s*[·/|]\s*\b(qa|sdet|automatizaci[oó]n)\b/i,
  },
  {
    name: 'QA / SDET slash split',
    regex: /\bqa\s*\/\s*sdet\b/i,
  },
  {
    name: 'English either/or discipline framing',
    regex: /\beither\b[^.!?\n]{0,40}\bor\b[^.!?\n]{0,40}\b(sdet|qa|full-?stack)\b/i,
  },
  {
    name: 'filler buzzwords (multidisciplinario, todoterreno, apasionado, me adapto a todo)',
    regex: /\b(multidisciplinari[oa]|todoterreno|apasionad[oa]|me adapto a todo)\b/i,
  },
];

const EXPECTED_HEADLINE =
  'Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas.';
const EXPECTED_METHOD_LINE =
  'Diseño, construyo y verifico sistemas completos: del requisito al pipeline.';
const EXPECTED_FOOTER_TAGLINE = 'Ingeniero de software full-stack con enfoque en calidad.';

test.describe('Positioning & copy guardrails', () => {
  for (const route of ALL_ROUTES) {
    test(`route ${route} has no forbidden either/or or filler patterns in body, title, meta, OG, or JSON-LD`, async ({
      page,
    }) => {
      await page.goto(route);

      const snapshot = await page.evaluate(() => {
        const meta = (selector: string) =>
          document.querySelector(selector)?.getAttribute('content') ?? '';
        const jsonLdScripts = [
          ...document.querySelectorAll('script[type="application/ld+json"]'),
        ].map((el) => el.textContent ?? '');

        return {
          title: document.title,
          description: meta('meta[name="description"]'),
          ogTitle: meta('meta[property="og:title"]'),
          ogDescription: meta('meta[property="og:description"]'),
          twitterTitle: meta('meta[name="twitter:title"]'),
          twitterDescription: meta('meta[name="twitter:description"]'),
          jsonLdRaw: jsonLdScripts.join('\n'),
          bodyText: document.body.innerText,
        };
      });

      const surfaces: ReadonlyArray<[string, string]> = [
        ['<title>', snapshot.title],
        ['meta[name="description"]', snapshot.description],
        ['og:title', snapshot.ogTitle],
        ['og:description', snapshot.ogDescription],
        ['twitter:title', snapshot.twitterTitle],
        ['twitter:description', snapshot.twitterDescription],
        ['JSON-LD', snapshot.jsonLdRaw],
        ['body text', snapshot.bodyText],
      ];

      for (const [surfaceName, text] of surfaces) {
        for (const pattern of FORBIDDEN_PATTERNS) {
          expect(
            text,
            `Forbidden pattern (${pattern.name}) found in ${surfaceName} on ${route}`,
          ).not.toMatch(pattern.regex);
        }
      }

      // Person JSON-LD must declare unified hybrid jobTitle and never leak email
      expect(snapshot.jsonLdRaw).not.toBe('');
      const person = JSON.parse(snapshot.jsonLdRaw) as {
        '@type'?: string;
        jobTitle?: string;
        email?: string;
      };
      expect(person['@type']).toBe('Person');
      expect(person.jobTitle).toContain('full-stack con enfoque en calidad');
      expect(person.email).toBeUndefined();
      expect(snapshot.jsonLdRaw).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    });
  }

  test('home displays unified hybrid headline, method line, footer tagline, and project constants', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('[data-positioning-headline]')).toHaveText(EXPECTED_HEADLINE);
    await expect(page.getByText(EXPECTED_METHOD_LINE)).toBeVisible();
    await expect(page.getByRole('contentinfo').getByText(EXPECTED_FOOTER_TAGLINE)).toBeVisible();

    const constants = page.locator('article:has-text("Constante:")');
    expect(await constants.count()).toBeGreaterThanOrEqual(4);
  });

  test('contact page frames Roles as a single unified hybrid line', async ({ page }) => {
    await page.goto('/contacto');

    await expect(page.getByText('Roles objetivo')).toHaveCount(0);
    await expect(
      page.getByText('Full-stack Engineer con foco en calidad (SDET, automatización de pruebas)'),
    ).toBeVisible();
  });
});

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

const CANONICAL_POSITIONING_BASE = 'Ingeniero de software full-stack con enfoque en calidad';
const CANONICAL_POSITIONING = `${CANONICAL_POSITIONING_BASE}.`;
const EXPECTED_METHOD_LINE =
  'Diseño, construyo y verifico sistemas completos: del requisito al pipeline.';
const EXPECTED_CONTACT_PROFILE = `${CANONICAL_POSITIONING_BASE} (SDET)`;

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
      expect(person.jobTitle).toBe(CANONICAL_POSITIONING);
      expect(person.email).toBeUndefined();
      expect(snapshot.jsonLdRaw).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    });
  }

  test('home displays single canonical string in hero lead and footer with no duplicate role wording', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('[data-positioning-headline]')).toHaveText(CANONICAL_POSITIONING);
    await expect(page.getByText(EXPECTED_METHOD_LINE)).toBeVisible();
    await expect(page.getByRole('contentinfo').getByText(CANONICAL_POSITIONING)).toBeVisible();

    // Kicker adds new information (location/availability), never a role restatement
    const kickerText = (await page.locator('[data-hero-kicker]').textContent())?.trim() ?? '';
    expect(kickerText.length).toBeGreaterThan(0);
    expect(kickerText).not.toMatch(/full-?stack|enfoque en calidad|sdet/i);

    // Old role variants must be absent from visible copy on Home
    const visibleBody = await page.evaluate(() => document.body.innerText);
    expect(visibleBody).not.toMatch(/y automatizaci[oó]n de pruebas/i);
    expect(visibleBody).not.toMatch(/full-?stack\s*·\s*enfoque en calidad/i);
    expect(visibleBody).not.toMatch(/\bSDET\b/);

    // Canonical string in meta/OG + SDET preserved in metadata keywords only
    const metaCheck = await page.evaluate(() => {
      const meta = (selector: string) =>
        document.querySelector(selector)?.getAttribute('content') ?? '';
      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        keywords: meta('meta[name="keywords"]'),
        ogTitle: meta('meta[property="og:title"]'),
        ogDescription: meta('meta[property="og:description"]'),
      };
    });
    expect(metaCheck.title).toContain(CANONICAL_POSITIONING_BASE);
    expect(metaCheck.description).toContain(CANONICAL_POSITIONING);
    expect(metaCheck.keywords).toContain('SDET');
    expect(metaCheck.ogTitle).toContain(CANONICAL_POSITIONING_BASE);
    expect(metaCheck.ogDescription).toContain(CANONICAL_POSITIONING);

    const constants = page.locator('article:has-text("Constante:")');
    expect(await constants.count()).toBeGreaterThanOrEqual(4);
  });

  test('canonical positioning string is identical across footer, /contacto Perfil panel, and meta tags', async ({
    page,
  }) => {
    await page.goto('/contacto');

    await expect(page.getByText('Roles objetivo')).toHaveCount(0);
    await expect(page.locator('dt', { hasText: /^Roles$/ })).toHaveCount(0);
    await expect(page.locator('dt', { hasText: /^Perfil$/ })).toBeVisible();

    const profileText = (await page.locator('[data-contact-profile="true"]').textContent())?.trim();
    const footerTagline = (
      await page.getByRole('contentinfo').getByText(CANONICAL_POSITIONING).textContent()
    )?.trim();
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    const person = JSON.parse(jsonLd ?? '{}') as { jobTitle?: string };

    expect(profileText).toBe(EXPECTED_CONTACT_PROFILE);
    expect(footerTagline).toBe(CANONICAL_POSITIONING);
    expect(person.jobTitle).toBe(CANONICAL_POSITIONING);
    expect(metaDesc).toContain(CANONICAL_POSITIONING);
    expect(ogDesc).toContain(CANONICAL_POSITIONING);
    expect(profileText).toContain(CANONICAL_POSITIONING_BASE);
  });
});

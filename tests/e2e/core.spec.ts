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

const CASE_STUDY_SECTIONS = [
  'Contexto y problema',
  'Decisiones técnicas',
  'Evidencia y resultados',
  'Qué aprendí',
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
    name: 'filler buzzwords',
    regex: /\b(multidisciplinari[oa]|todoterreno|apasionad[oa]|me adapto a todo)\b/i,
  },
];

const CANONICAL_BASE = 'Ingeniero de software full-stack con enfoque en calidad';
const CANONICAL_POSITIONING = `${CANONICAL_BASE}.`;
const METHOD_LINE = 'Diseño, construyo y verifico sistemas completos: del requisito al pipeline.';

test.describe('Core routes, content integrity & positioning guardrails', () => {
  for (const route of ALL_ROUTES) {
    test(`route ${route} renders cleanly with valid metadata, JSON-LD, and no forbidden copy`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (error) => {
        pageErrors.push(error.message);
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();

      const snapshot = await page.evaluate(() => {
        const meta = (selector: string) =>
          document.querySelector(selector)?.getAttribute('content') ?? '';
        const jsonLdScripts = [
          ...document.querySelectorAll('script[type="application/ld+json"]'),
        ].map((el) => el.textContent ?? '');
        const footerLinks = [...document.querySelectorAll('footer nav a')].map((a) =>
          (a.textContent ?? '').trim(),
        );

        return {
          title: document.title,
          description: meta('meta[name="description"]'),
          ogTitle: meta('meta[property="og:title"]'),
          ogDescription: meta('meta[property="og:description"]'),
          twitterTitle: meta('meta[name="twitter:title"]'),
          twitterDescription: meta('meta[name="twitter:description"]'),
          jsonLdRaw: jsonLdScripts.join('\n'),
          bodyText: document.body.innerText,
          footerLinks,
        };
      });

      expect(snapshot.title.length).toBeGreaterThan(5);
      expect(snapshot.bodyText).not.toMatch(/TODO\s*(\(|:)/i);
      expect(new Set(snapshot.footerLinks).size).toBe(snapshot.footerLinks.length);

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

      const person = JSON.parse(snapshot.jsonLdRaw) as {
        '@type'?: string;
        jobTitle?: string;
        email?: string;
      };
      expect(person['@type']).toBe('Person');
      expect(person.jobTitle).toBe(CANONICAL_POSITIONING);
      expect(person.email).toBeUndefined();
      expect(snapshot.jsonLdRaw).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test('home displays single canonical string, new-info kicker, nav links, and no duplicate CV in footer', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('[data-positioning-headline]')).toHaveText(CANONICAL_POSITIONING);
    await expect(page.getByText(METHOD_LINE)).toBeVisible();
    await expect(page.getByRole('contentinfo').getByText(CANONICAL_POSITIONING)).toBeVisible();

    const kickerText = (await page.locator('[data-hero-kicker]').textContent())?.trim() ?? '';
    expect(kickerText.length).toBeGreaterThan(0);
    expect(kickerText).not.toMatch(/full-?stack|enfoque en calidad|sdet/i);

    const visibleBody = await page.evaluate(() => document.body.innerText);
    expect(visibleBody).not.toMatch(/y automatizaci[oó]n de pruebas/i);
    expect(visibleBody).not.toMatch(/\bSDET\b/);

    const keywords = await page.locator('meta[name="keywords"]').getAttribute('content');
    expect(keywords).toContain('SDET');

    await expect(page.getByRole('banner').getByRole('link', { name: 'CV (PDF)' })).toHaveAttribute(
      'href',
      '/cv.pdf',
    );
    await expect(page.getByRole('contentinfo').locator('a[href="/cv.pdf"]')).toHaveCount(0);

    await page.getByRole('link', { name: 'Ver proyectos' }).first().click();
    await expect(page).toHaveURL(/\/proyectos\/?$/);
  });

  test('projects index and all four case studies render structured evidence and honest scope', async ({
    page,
  }) => {
    await page.goto('/proyectos');
    await expect(page.locator('article')).toHaveCount(4);
    await expect(page.getByText('Credit Scoring')).toBeVisible();
    expect(await page.locator('main svg[aria-hidden="true"]').count()).toBeGreaterThanOrEqual(10);

    for (const slug of ['stockpulse', 'folium', 'dental-caries-app', 'dsp-audio-engine']) {
      await page.goto(`/proyectos/${slug}`);
      for (const heading of CASE_STUDY_SECTIONS) {
        await expect(page.getByRole('heading', { name: heading, level: 2 })).toBeVisible();
      }
    }

    await page.goto('/proyectos/folium');
    await expect(page.getByText(/Meilisearch.*planificados/i)).toBeVisible();

    await page.goto('/proyectos/dental-caries-app');
    await expect(page.getByText(/No es un dispositivo médico certificado/i)).toBeVisible();
  });

  test('about page renders experience timeline, education, and sticky header pins on scroll', async ({
    page,
  }) => {
    await page.goto('/sobre-mi');
    const timeline = page.getByRole('list', { name: 'Línea de tiempo de experiencia laboral' });
    await expect(timeline.locator('> li')).toHaveCount(4);
    await expect(page.getByText('Universidad Privada del Norte')).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 600));
    const headerBox = await page.getByRole('banner').boundingBox();
    expect(headerBox?.y).toBe(0);
  });

  test('contact page protects email privacy, provides mailto + copy feedback, and aligns layout', async ({
    page,
    request,
  }) => {
    const rawResponse = await request.get('/contacto');
    expect(rawResponse.status()).toBe(200);
    const rawHtml = await rawResponse.text();
    expect(rawHtml).not.toContain('mailto:');
    expect(rawHtml).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);

    await page.goto('/contacto');

    await expect(page.locator('dt', { hasText: /^Perfil$/ })).toBeVisible();
    await expect(page.locator('[data-contact-profile="true"]')).toHaveText(
      `${CANONICAL_BASE} (SDET)`,
    );

    const mailtoLink = page.locator('main a[data-contact-mailto]');
    await expect(mailtoLink).toBeVisible();
    expect(await mailtoLink.getAttribute('href')).toMatch(
      /^mailto:[^?]+\?subject=Contacto%20desde%20tu%20portafolio$/,
    );

    const copyBtn = page.locator('[data-copy-email]');
    const status = page.locator('[data-copy-status]');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await copyBtn.click();
    await expect(status).toHaveText('Correo copiado');

    // No duplicate destinations between main content and chrome
    const linkCheck = await page.evaluate(() => {
      const normalize = (hrefVal: string) =>
        hrefVal.startsWith('mailto:')
          ? hrefVal.split('?')[0].toLowerCase()
          : new URL(hrefVal, window.location.origin).href.replace(/\/$/, '');
      const visibleLinks = (sel: string) =>
        [...document.querySelectorAll(`${sel} a[href]`)]
          .filter((a) => !a.classList.contains('skip-link') && a.getBoundingClientRect().width > 0)
          .map((a) => normalize(a.getAttribute('href') ?? ''));
      const main = visibleLinks('main');
      const chrome = [...visibleLinks('header'), ...visibleLinks('footer')];
      return {
        main,
        overlap: main.filter((href) => chrome.includes(href)),
        mailtos: [...main, ...chrome].filter((href) => href.startsWith('mailto:')),
      };
    });
    expect(linkCheck.main).toHaveLength(1);
    expect(linkCheck.overlap).toEqual([]);
    expect(linkCheck.mailtos).toHaveLength(1);

    // 1280px: top aligned, buttons <= 32px below address, intro <= 75ch
    const primaryColumn = page.locator('[data-contact-column="primary"]');
    const contextCard = page.locator('[data-contact-card="context"]');
    await page.setViewportSize({ width: 1280, height: 800 });

    const [primaryBox, contextBox, displayBox, actionsBox] = await Promise.all([
      primaryColumn.boundingBox(),
      contextCard.boundingBox(),
      page.locator('[data-contact-email-display]').boundingBox(),
      page.locator('[data-contact-actions]').boundingBox(),
    ]);
    expect(Math.abs(primaryBox!.y - contextBox!.y)).toBeLessThanOrEqual(1);
    expect(contextBox!.x).toBeGreaterThan(primaryBox!.x + primaryBox!.width - 1);
    const gap = actionsBox!.y - (displayBox!.y + displayBox!.height);
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThanOrEqual(32);

    const introWidthInCh = await page.evaluate(() => {
      const intro = document.querySelector('[data-contact-intro]');
      if (!intro) return Infinity;
      const style = window.getComputedStyle(intro);
      const probe = document.createElement('span');
      probe.style.cssText = `position:absolute;visibility:hidden;font:${style.font};letter-spacing:${style.letterSpacing};width:10ch`;
      document.body.appendChild(probe);
      const chPx = probe.getBoundingClientRect().width / 10;
      document.body.removeChild(probe);
      return intro.getBoundingClientRect().width / chPx;
    });
    expect(introWidthInCh).toBeLessThanOrEqual(75);

    // Stacked at 320px and 768px with zero horizontal overflow
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow on /contacto at ${width}px`).toBe(false);
      const [pBox, cBox] = await Promise.all([
        primaryColumn.boundingBox(),
        contextCard.boundingBox(),
      ]);
      expect(cBox!.y).toBeGreaterThanOrEqual(pBox!.y + pBox!.height - 1);
    }
  });

  test('CV PDF, SEO discovery files, and theme persistence work', async ({ page, request }) => {
    const cv = await request.get('/cv.pdf');
    expect(cv.status()).toBe(200);
    expect(cv.headers()['content-type']).toContain('application/pdf');
    expect((await cv.body()).subarray(0, 5).toString('utf8')).toBe('%PDF-');

    expect((await request.get('/robots.txt')).status()).toBe(200);
    expect((await request.get('/sitemap-index.xml')).status()).toBe(200);

    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const toggle = page.locator('[data-theme-toggle]');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.goto('/proyectos');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});

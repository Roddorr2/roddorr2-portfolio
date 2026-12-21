import { expect, test } from '@playwright/test';

const MVP_ROUTES = [
  '/',
  '/proyectos',
  '/proyectos/stockpulse',
  '/proyectos/folium',
  '/proyectos/dental-caries-app',
  '/proyectos/dsp-audio-engine',
  '/sobre-mi',
  '/contacto',
] as const;

const CASE_STUDIES = [
  { slug: 'stockpulse', title: 'StockPulse' },
  { slug: 'folium', title: 'Folium' },
  { slug: 'dental-caries-app', title: 'Dental Caries App' },
  { slug: 'dsp-audio-engine', title: 'DSP Audio Engine' },
] as const;

const REQUIRED_CASE_STUDY_SECTIONS = [
  'Problema',
  'Mi rol',
  'Decisiones técnicas clave',
  'Resultados y evidencia',
  'Qué aprendí',
  'Enlaces',
] as const;

test.describe('Smoke, landmarks, metadata & runtime errors', () => {
  for (const route of MVP_ROUTES) {
    test(`route ${route} renders cleanly without console or page errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(`console.error: ${msg.text()}`);
        }
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
      await expect(page.locator('a.skip-link')).toHaveAttribute('href', '#main-content');
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
      await expect(page.locator('main#main-content')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\//);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);

      const visibleText = await page.locator('body').innerText();
      expect(visibleText).not.toMatch(/TODO\s*\(|TODO:/i);

      const footerLinkLabels = await page
        .getByRole('contentinfo')
        .getByRole('link')
        .allInnerTexts();
      expect(new Set(footerLinkLabels).size).toBe(footerLinkLabels.length);

      expect(errors).toEqual([]);
    });
  }
});

test.describe('Navigation and core user journeys', () => {
  test('homepage CTAs and header nav links work cleanly', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute(
      'href',
      '/proyectos',
    );
    await expect(page.getByRole('link', { name: 'Contacto' }).first()).toBeVisible();

    const headerNav = page.getByRole('navigation', { name: 'Navegación principal' });
    await expect(page.getByRole('banner').getByRole('link', { name: 'CV (PDF)' })).toHaveAttribute(
      'href',
      '/cv.pdf',
    );
    await expect(page.getByRole('contentinfo').locator('a[href="/cv.pdf"]')).toHaveCount(0);
    await headerNav.getByRole('link', { name: 'Proyectos' }).click();
    await expect(page).toHaveURL(/\/proyectos\/?$/);
    await expect(headerNav.getByRole('link', { name: 'Proyectos' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await headerNav.getByRole('link', { name: 'Sobre mí' }).click();
    await expect(page).toHaveURL(/\/sobre-mi\/?$/);
    await expect(headerNav.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await headerNav.getByRole('link', { name: 'Contacto' }).click();
    await expect(page).toHaveURL(/\/contacto\/?$/);
    await expect(headerNav.getByRole('link', { name: 'Contacto' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('projects index lists 4 featured case studies and one-line Credit Scoring mention', async ({
    page,
  }) => {
    await page.goto('/proyectos');

    for (const study of CASE_STUDIES) {
      await expect(page.getByRole('heading', { name: study.title, level: 2 })).toBeVisible();
      await expect(page.locator(`a[href="/proyectos/${study.slug}"]`).first()).toBeVisible();
    }

    await expect(page.getByText('Credit Scoring')).toBeVisible();
  });

  for (const study of CASE_STUDIES) {
    test(`case study ${study.title} renders all 6 required sections`, async ({ page }) => {
      await page.goto(`/proyectos/${study.slug}`);
      await expect(page.getByRole('heading', { name: study.title, level: 1 })).toBeVisible();

      for (const section of REQUIRED_CASE_STUDY_SECTIONS) {
        await expect(page.getByRole('heading', { name: section, level: 2 })).toBeVisible();
      }
    });
  }

  test('case studies preserve explicit scope honesty disclosures', async ({ page }) => {
    await page.goto('/proyectos/folium');
    await expect(page.getByText(/Meilisearch/i).first()).toBeVisible();
    await expect(page.getByText(/no fueron entregadas|no entregados/i).first()).toBeVisible();

    await page.goto('/proyectos/dental-caries-app');
    await expect(page.getByText(/No es un dispositivo médico certificado/i).first()).toBeVisible();
  });

  test('CV endpoint responds 200 with a valid PDF document', async ({ request }) => {
    const response = await request.get('/cv.pdf');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');

    const body = await response.body();
    expect(body.subarray(0, 5).toString('utf8')).toBe('%PDF-');
  });

  test('contact page obfuscates raw email in static HTML, provides mailto with subject, copy feedback, and no duplicate destinations', async ({
    page,
    request,
  }) => {
    // Raw static HTML must not expose a raw mailto: or literal email address to scrapers
    const rawResponse = await request.get('/contacto');
    expect(rawResponse.status()).toBe(200);
    const rawHtml = await rawResponse.text();
    expect(rawHtml).not.toContain('mailto:');
    expect(rawHtml).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);

    await page.goto('/contacto');

    // Primary email CTA assembled at runtime with pre-filled subject
    const mailtoLink = page.locator('main a[data-contact-mailto]');
    await expect(mailtoLink).toBeVisible();
    const href = await mailtoLink.getAttribute('href');
    expect(href).toMatch(/^mailto:[^?]+\?subject=Contacto%20desde%20tu%20portafolio$/);

    // Copy button provides visible & aria-live accessible feedback
    const copyBtn = page.locator('[data-copy-email]');
    const status = page.locator('[data-copy-status]');
    await expect(copyBtn).toBeVisible();
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await copyBtn.click();
    await expect(status).toHaveText('Correo copiado');

    // No duplicate destinations between main content and global chrome (header/footer),
    // and no duplicate mailto: links anywhere on /contacto
    const linkCheck = await page.evaluate(() => {
      const normalize = (hrefVal: string) => {
        if (hrefVal.startsWith('mailto:')) {
          return hrefVal.split('?')[0].toLowerCase();
        }
        try {
          const url = new URL(hrefVal, window.location.origin);
          return `${url.origin}${url.pathname.replace(/\/$/, '') || '/'}`;
        } catch {
          return hrefVal;
        }
      };

      const visibleLinks = (rootSelector: string) =>
        [...document.querySelectorAll(`${rootSelector} a[href]`)]
          .filter((a) => {
            if (a.classList.contains('skip-link')) return false;
            const style = window.getComputedStyle(a);
            const rect = a.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0;
          })
          .map((a) => normalize(a.getAttribute('href') ?? ''));

      const mainLinks = visibleLinks('main');
      const chromeLinks = [...visibleLinks('header'), ...visibleLinks('footer')];
      const mainDuplicates = mainLinks.filter(
        (hrefItem, idx) => mainLinks.indexOf(hrefItem) !== idx,
      );
      const mainChromeOverlap = mainLinks.filter((hrefItem) => chromeLinks.includes(hrefItem));
      const allMailtos = [...mainLinks, ...chromeLinks].filter((hrefItem) =>
        hrefItem.startsWith('mailto:'),
      );

      return { mainLinks, mainDuplicates, mainChromeOverlap, allMailtos };
    });

    expect(linkCheck.mainLinks).toHaveLength(1);
    expect(linkCheck.mainDuplicates).toEqual([]);
    expect(linkCheck.mainChromeOverlap).toEqual([]);
    expect(linkCheck.allMailtos).toHaveLength(1);

    // Layout at 1280px: left column and right boxed context panel align at top,
    // email buttons sit within 32px below the address (no stretched gap), and intro <= 75ch
    const primaryColumn = page.locator('[data-contact-column="primary"]');
    const contextCard = page.locator('[data-contact-card="context"]');
    const emailDisplay = page.locator('[data-contact-email-display]');
    const emailActions = page.locator('[data-contact-actions]');

    await page.setViewportSize({ width: 1280, height: 800 });
    const desktopPrimaryBox = await primaryColumn.boundingBox();
    const desktopContextBox = await contextCard.boundingBox();
    const displayBox = await emailDisplay.boundingBox();
    const actionsBox = await emailActions.boundingBox();

    expect(desktopPrimaryBox).not.toBeNull();
    expect(desktopContextBox).not.toBeNull();
    expect(displayBox).not.toBeNull();
    expect(actionsBox).not.toBeNull();

    expect(Math.abs(desktopPrimaryBox!.y - desktopContextBox!.y)).toBeLessThanOrEqual(1);
    expect(desktopContextBox!.x).toBeGreaterThan(
      desktopPrimaryBox!.x + desktopPrimaryBox!.width - 1,
    );

    const addressToButtonsGap = actionsBox!.y - (displayBox!.y + displayBox!.height);
    expect(addressToButtonsGap).toBeGreaterThan(0);
    expect(addressToButtonsGap).toBeLessThanOrEqual(32);

    const introWidthInCh = await page.evaluate(() => {
      const intro = document.querySelector('[data-contact-intro]');
      if (!intro) return Infinity;
      const style = window.getComputedStyle(intro);
      const probe = document.createElement('span');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.font = style.font;
      probe.style.letterSpacing = style.letterSpacing;
      probe.style.width = '10ch';
      document.body.appendChild(probe);
      const chPx = probe.getBoundingClientRect().width / 10;
      document.body.removeChild(probe);
      return intro.getBoundingClientRect().width / chPx;
    });
    expect(introWidthInCh).toBeLessThanOrEqual(75);

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(desktopOverflow).toBe(false);

    // Stacked layout with zero horizontal overflow at 320px and 768px
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow on /contacto at ${width}px`).toBe(false);

      const stackedPrimaryBox = await primaryColumn.boundingBox();
      const stackedContextBox = await contextCard.boundingBox();
      expect(stackedPrimaryBox).not.toBeNull();
      expect(stackedContextBox).not.toBeNull();
      expect(
        stackedContextBox!.y,
        `Context panel should stack below primary column at ${width}px`,
      ).toBeGreaterThanOrEqual(stackedPrimaryBox!.y + stackedPrimaryBox!.height - 1);
    }
  });

  test('SEO discovery files robots.txt and sitemap-index.xml exist', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain('Sitemap:');

    const sitemap = await request.get('/sitemap-index.xml');
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain('<sitemapindex');
  });

  test('theme toggle switches between light and dark and persists across navigation', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');

    const toggle = page.locator('[data-theme-toggle]');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await page.goto('/proyectos');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.locator('[data-theme-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  test('Catppuccin SVG icons render cleanly as decorative graphics', async ({ page }) => {
    await page.goto('/proyectos');
    const icons = page.locator('main svg[aria-hidden="true"]');
    expect(await icons.count()).toBeGreaterThanOrEqual(10);
  });

  test('about page renders compressed experience timeline and education', async ({ page }) => {
    await page.goto('/sobre-mi');
    const timeline = page.getByRole('list', { name: 'Línea de tiempo de experiencia laboral' });
    await expect(timeline).toBeVisible();
    await expect(timeline.locator('> li')).toHaveCount(4);
    await expect(page.getByText('Universidad Privada del Norte')).toBeVisible();
  });

  test('header remains pinned at top of viewport on scroll', async ({ page }) => {
    await page.goto('/sobre-mi');
    await page.evaluate(() => window.scrollTo(0, 600));
    const headerBox = await page.getByRole('banner').boundingBox();
    expect(headerBox).not.toBeNull();
    expect(headerBox!.y).toBe(0);
  });
});

test.describe('Responsive layout (320px+)', () => {
  test.use({ viewport: { width: 320, height: 568 } });

  test('sticky header stays single-row compact at 320px and mobile menu works', async ({
    page,
  }) => {
    await page.goto('/');

    const headerBox = await page.getByRole('banner').boundingBox();
    expect(headerBox).not.toBeNull();
    expect(headerBox!.height).toBeLessThanOrEqual(76);

    const menuButton = page.locator('[data-mobile-menu-toggle]');
    const mobileNav = page.locator('#mobile-nav');
    const openIcon = menuButton.locator('[data-menu-icon="open"]');
    const closeIcon = menuButton.locator('[data-menu-icon="close"]');
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toHaveAccessibleName('Abrir menú');
    await expect(openIcon).toBeVisible();
    await expect(closeIcon).toBeHidden();
    await expect(mobileNav).toBeHidden();

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(menuButton).toHaveAccessibleName('Cerrar menú');
    await expect(openIcon).toBeHidden();
    await expect(closeIcon).toBeVisible();
    await expect(mobileNav).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(mobileNav).toBeHidden();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toHaveAccessibleName('Abrir menú');
    await expect(openIcon).toBeVisible();
    await expect(closeIcon).toBeHidden();
    await expect(menuButton).toBeFocused();

    await menuButton.click();
    await mobileNav.getByRole('link', { name: 'Proyectos' }).click();
    await expect(page).toHaveURL(/\/proyectos\/?$/);
  });

  test('at 390px mobile menu renders exactly one icon per state and zero overflow at 320/390/768', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuButton = page.locator('[data-mobile-menu-toggle]');
    const box = await menuButton.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    const countVisibleIcons = () =>
      menuButton.evaluate(
        (btn) =>
          [...btn.querySelectorAll('[data-menu-icon]')].filter((el) => {
            const style = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return style.display !== 'none' && rect.width > 0 && rect.height > 0;
          }).length,
      );

    expect(await countVisibleIcons()).toBe(1);
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toHaveAccessibleName('Abrir menú');

    await menuButton.click();
    expect(await countVisibleIcons()).toBe(1);
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(menuButton).toHaveAccessibleName('Cerrar menú');

    await page.keyboard.press('Escape');
    expect(await countVisibleIcons()).toBe(1);
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toHaveAccessibleName('Abrir menú');
    await expect(menuButton).toBeFocused();

    for (const width of [320, 390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow on / at ${width}px`).toBe(false);
    }
  });

  for (const route of ['/', '/proyectos', '/proyectos/stockpulse', '/sobre-mi', '/contacto']) {
    test(`route ${route} has no horizontal overflow at 320px`, async ({ page }) => {
      await page.goto(route);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(hasOverflow).toBe(false);
    });
  }
});

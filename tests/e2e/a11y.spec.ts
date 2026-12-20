import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const AUDIT_ROUTES = [
  '/',
  '/proyectos',
  '/proyectos/stockpulse',
  '/proyectos/folium',
  '/proyectos/dental-caries-app',
  '/proyectos/dsp-audio-engine',
  '/sobre-mi',
  '/contacto',
] as const;

const COLOR_SCHEMES = ['light', 'dark'] as const;
const VIEWPORTS = [
  { label: 'desktop', width: 1280, height: 800 },
  { label: 'mobile', width: 375, height: 812 },
] as const;

for (const vp of VIEWPORTS) {
  for (const colorScheme of COLOR_SCHEMES) {
    test.describe(`WCAG 2.1 AA + best-practice audit (${vp.label}, ${colorScheme})`, () => {
      test.use({ colorScheme, viewport: { width: vp.width, height: vp.height } });

      for (const route of AUDIT_ROUTES) {
        test(`route ${route} (${vp.label}/${colorScheme}) has zero WCAG 2.1 AA or ARIA violations`, async ({
          page,
        }) => {
          await page.goto(route);

          const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
            .analyze();

          expect(
            results.violations,
            `Axe violations on ${route} (${vp.label}/${colorScheme}):\n${JSON.stringify(results.violations, null, 2)}`,
          ).toEqual([]);
        });
      }
    });
  }
}

test.describe('ARIA integrity & keyboard navigation', () => {
  for (const route of AUDIT_ROUTES) {
    test(`route ${route} has zero dangling aria-labelledby/describedby and accessible external links`, async ({
      page,
    }) => {
      await page.goto(route);

      const danglingRefs = await page.evaluate(() => {
        const missing: string[] = [];
        for (const attr of ['aria-labelledby', 'aria-describedby']) {
          for (const el of document.querySelectorAll(`[${attr}]`)) {
            const ids = (el.getAttribute(attr) ?? '').trim().split(/\s+/).filter(Boolean);
            for (const id of ids) {
              if (!document.getElementById(id)) {
                missing.push(`${el.tagName.toLowerCase()}[${attr}="${id}"]`);
              }
            }
          }
        }
        return missing;
      });
      expect(danglingRefs).toEqual([]);

      const externalLinksWithoutHint = await page.evaluate(() => {
        const bad: string[] = [];
        for (const link of document.querySelectorAll('a[target="_blank"]')) {
          const accessibleText = `${link.getAttribute('aria-label') ?? ''} ${link.textContent ?? ''}`;
          if (!/nueva pestaña/i.test(accessibleText)) {
            bad.push(link.getAttribute('href') ?? link.outerHTML);
          }
        }
        return bad;
      });
      expect(externalLinksWithoutHint).toEqual([]);
    });
  }

  test('keyboard skip link moves focus directly to main landmark', async ({ page }) => {
    await page.goto('/');

    await page.keyboard.press('Tab');
    const skipLink = page.locator('a.skip-link');
    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(page.locator('main#main-content')).toBeFocused();
  });
});

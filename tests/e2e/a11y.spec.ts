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

for (const colorScheme of COLOR_SCHEMES) {
  test.describe(`WCAG 2.1 AA accessibility checks (${colorScheme} theme)`, () => {
    test.use({ colorScheme });

    for (const route of AUDIT_ROUTES) {
      test(`route ${route} (${colorScheme}) has zero serious or critical WCAG 2.1 AA violations`, async ({
        page,
      }) => {
        await page.goto(route);

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();

        const blockingViolations = results.violations.filter(
          (v) => v.impact === 'serious' || v.impact === 'critical',
        );

        expect(
          blockingViolations,
          `Blocking axe violations on ${route} (${colorScheme}):\n${JSON.stringify(blockingViolations, null, 2)}`,
        ).toEqual([]);
      });
    }
  });
}

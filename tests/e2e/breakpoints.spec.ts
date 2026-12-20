import { expect, test } from '@playwright/test';

const CORE_ROUTES = ['/', '/proyectos', '/proyectos/stockpulse', '/sobre-mi', '/contacto'] as const;

const BREAKPOINTS = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
] as const;

test.describe('Breakpoint reflow sweep (320px–1920px) & 200% text zoom', () => {
  for (const bp of BREAKPOINTS) {
    test(`zero horizontal overflow across core routes at ${bp.width}x${bp.height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });

      for (const route of CORE_ROUTES) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `Horizontal overflow at ${bp.width}x${bp.height} on ${route}`).toBe(false);
      }
    });
  }

  test('landscape mobile (568x320) has zero horizontal overflow on core routes', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 568, height: 320 });
    for (const route of CORE_ROUTES) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow in 568x320 landscape on ${route}`).toBe(false);
    }
  });

  test('200% root font-size zoom reflows without horizontal overflow on core routes', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const route of CORE_ROUTES) {
      await page.goto(route);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow at 200% font scale on ${route}`).toBe(false);
    }
  });
});

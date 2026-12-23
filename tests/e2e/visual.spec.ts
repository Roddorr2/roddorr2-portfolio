import { expect, test } from '@playwright/test';

const VISUAL_ROUTES = [
  { name: 'home', path: '/' },
  { name: 'projects', path: '/proyectos' },
  { name: 'case-study-stockpulse', path: '/proyectos/stockpulse' },
] as const;

const VISUAL_WIDTHS = [
  { label: 'mobile-375', width: 375, height: 812 },
  { label: 'tablet-768', width: 768, height: 1024 },
  { label: 'desktop-1280', width: 1280, height: 800 },
] as const;

test.describe('Visual regression baselines (mobile, tablet, desktop)', () => {
  test.use({ colorScheme: 'light', reducedMotion: 'reduce' });

  for (const vp of VISUAL_WIDTHS) {
    for (const route of VISUAL_ROUTES) {
      test(`${route.name} matches baseline at ${vp.label}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route.path);
        await page.evaluate(() => {
          document.documentElement.setAttribute('data-theme', 'light');
        });
        await page.waitForLoadState('networkidle');

        await expect(page).toHaveScreenshot(`${route.name}-${vp.label}.png`, {
          fullPage: true,
          animations: 'disabled',
          maxDiffPixelRatio: 0.02,
        });
      });
    }
  }
});

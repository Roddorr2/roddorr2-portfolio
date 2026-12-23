import { expect, test } from '@playwright/test';

const REVEAL_ROUTES = ['/', '/proyectos', '/sobre-mi'] as const;

test.describe('Editorial motion & reduced-motion accessibility', () => {
  test('prefers-reduced-motion: reduce keeps all content immediately visible with zero pending reveals', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const route of REVEAL_ROUTES) {
      await page.goto(route);

      const stuckCount = await page.locator('[data-reveal="pending"]').count();
      expect(stuckCount, `Pending reveals found under reduced-motion on ${route}`).toBe(0);

      const invisibleCount = await page.evaluate(() => {
        return [...document.querySelectorAll('[data-reveal]')].filter(
          (el) => Number(window.getComputedStyle(el).opacity) < 1,
        ).length;
      });
      expect(invisibleCount, `Invisible reveal elements under reduced-motion on ${route}`).toBe(0);
    }
  });

  test('normal motion keeps above-the-fold hero instant and reveals all below-the-fold blocks on scroll', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of REVEAL_ROUTES) {
      await page.goto(route);

      // Above-the-fold heading must be immediately visible (never gated behind scroll reveal)
      const h1Opacity = await page
        .locator('h1')
        .first()
        .evaluate((el) => Number(window.getComputedStyle(el).opacity));
      expect(h1Opacity, `Hero <h1> should be instant on ${route}`).toBe(1);

      // Scroll cleanly down through the page so every IntersectionObserver target enters view
      await page.evaluate(async () => {
        const step = Math.max(250, Math.floor(window.innerHeight * 0.6));
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, document.body.scrollHeight);
      });

      await expect
        .poll(
          async () =>
            page.evaluate(
              () =>
                [...document.querySelectorAll('[data-reveal]')].filter(
                  (el) => el.getAttribute('data-reveal') === 'pending',
                ).length,
            ),
          { timeout: 3000 },
        )
        .toBe(0);

      await expect
        .poll(
          async () =>
            page.evaluate(
              () =>
                [...document.querySelectorAll('[data-reveal]')].filter(
                  (el) => Number(window.getComputedStyle(el).opacity) < 0.99,
                ).length,
            ),
          { timeout: 3000 },
        )
        .toBe(0);
    }
  });

  test('sticky header isolates its view-transition layer for flicker-free route changes', async ({
    page,
  }) => {
    await page.goto('/');
    const viewTransitionName = await page
      .getByRole('banner')
      .evaluate((el) => window.getComputedStyle(el).getPropertyValue('view-transition-name'));
    expect(viewTransitionName.trim()).toBe('site-header');
  });
});

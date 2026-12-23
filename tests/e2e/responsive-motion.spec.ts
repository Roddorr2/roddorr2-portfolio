import { expect, test } from '@playwright/test';

const CORE_ROUTES = ['/', '/proyectos', '/proyectos/stockpulse', '/sobre-mi', '/contacto'] as const;

const REVEAL_ROUTES = ['/', '/proyectos', '/sobre-mi'] as const;

test.describe('Responsive layout, mobile menu & motion accessibility', () => {
  for (const route of CORE_ROUTES) {
    test(`route ${route} has no horizontal overflow or header/h1 overlap`, async ({ page }) => {
      await page.goto(route);

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow, `Horizontal overflow on ${route}`).toBe(false);

      const headerBox = await page.getByRole('banner').boundingBox();
      const h1Box = await page.locator('h1').first().boundingBox();
      expect(headerBox).not.toBeNull();
      expect(h1Box).not.toBeNull();
      expect(h1Box!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height - 1);
    });
  }

  test('navigation, single-icon mobile menu, and touch targets work cleanly', async ({ page }) => {
    const viewport = page.viewportSize();
    const isMobile = (viewport?.width ?? 1280) < 768;

    await page.goto('/');

    if (isMobile) {
      const headerBox = await page.getByRole('banner').boundingBox();
      expect(headerBox!.height).toBeLessThanOrEqual(76);

      const menuBtn = page.locator('[data-mobile-menu-toggle]');
      const mobileNav = page.locator('#mobile-nav');
      const countVisibleIcons = () =>
        menuBtn.evaluate(
          (btn) =>
            [...btn.querySelectorAll('[data-menu-icon]')].filter((el) => {
              const style = window.getComputedStyle(el);
              const rect = el.getBoundingClientRect();
              return style.display !== 'none' && rect.width > 0 && rect.height > 0;
            }).length,
        );

      expect(await countVisibleIcons()).toBe(1);
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(menuBtn).toHaveAccessibleName('Abrir menú');

      await menuBtn.click();
      expect(await countVisibleIcons()).toBe(1);
      await expect(mobileNav).toBeVisible();
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
      await expect(menuBtn).toHaveAccessibleName('Cerrar menú');

      await page.keyboard.press('Escape');
      expect(await countVisibleIcons()).toBe(1);
      await expect(mobileNav).toBeHidden();
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(menuBtn).toBeFocused();

      // Verify >= 44x44 CSS px touch targets across core routes
      for (const route of CORE_ROUTES) {
        await page.goto(route);
        const undersized = await page.evaluate(() => {
          const issues: string[] = [];
          for (const el of document.querySelectorAll(
            'header a, header button, main a, main button, footer a, footer button',
          )) {
            if (el.classList.contains('skip-link') || el.closest('.prose-editorial')) continue;
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) continue;
            if (rect.width < 43.5 || rect.height < 43.5) {
              issues.push(
                `${el.tagName.toLowerCase()} "${(el.textContent ?? el.getAttribute('aria-label') ?? '').trim().slice(0, 28)}" => ${Math.round(rect.width)}x${Math.round(rect.height)}`,
              );
            }
          }
          return issues;
        });
        expect(undersized, `Undersized touch targets on ${route}`).toEqual([]);
      }
    } else {
      await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
      // Key breakpoints reflow check (320px WCAG 1.4.10 Reflow, 390px, 768px, 1280px)
      for (const width of [320, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 844 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `Overflow on / at ${width}px`).toBe(false);
      }
    }
  });

  test('prefers-reduced-motion keeps all content immediately visible and normal scroll reveals all blocks', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of REVEAL_ROUTES) {
      await page.goto(route);
      expect(await page.locator('[data-reveal="pending"]').count()).toBe(0);
    }

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const route of REVEAL_ROUTES) {
      await page.goto(route);
      const h1Opacity = await page
        .locator('h1')
        .first()
        .evaluate((el) => Number(window.getComputedStyle(el).opacity));
      expect(h1Opacity).toBe(1);

      await page.evaluate(async () => {
        const step = Math.max(250, Math.floor(window.innerHeight * 0.6));
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 50));
        }
        window.scrollTo(0, document.body.scrollHeight);
      });

      await expect
        .poll(() => page.locator('[data-reveal="pending"]').count(), { timeout: 3000 })
        .toBe(0);
    }
  });
});

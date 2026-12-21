import { expect, test } from '@playwright/test';

const CORE_ROUTES = ['/', '/proyectos', '/proyectos/stockpulse', '/sobre-mi', '/contacto'] as const;

test.describe('Cross-device responsive integrity', () => {
  for (const route of CORE_ROUTES) {
    test(`route ${route} has no overflow, no console errors, and no critical header/h1 overlap`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);

      const headerBox = await page.getByRole('banner').boundingBox();
      const h1Box = await page.locator('h1').first().boundingBox();
      expect(headerBox).not.toBeNull();
      expect(h1Box).not.toBeNull();
      expect(headerBox!.y + headerBox!.height).toBeLessThanOrEqual(h1Box!.y + 2);

      expect(errors).toEqual([]);
    });
  }

  test('navigation and primary CTAs work on current device viewport', async ({ page }) => {
    await page.goto('/');
    const viewport = page.viewportSize();
    const isMobile = (viewport?.width ?? 1280) < 768;

    const primaryCta = page.getByRole('link', { name: 'Ver proyectos' });
    await expect(primaryCta).toBeVisible();

    if (isMobile) {
      const menuBtn = page.locator('[data-mobile-menu-toggle]');
      const mobileNav = page.locator('#mobile-nav');
      const openIcon = menuBtn.locator('[data-menu-icon="open"]');
      const closeIcon = menuBtn.locator('[data-menu-icon="close"]');

      await expect(menuBtn).toBeVisible();
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(menuBtn).toHaveAccessibleName('Abrir menú');
      await expect(openIcon).toBeVisible();
      await expect(closeIcon).toBeHidden();

      await menuBtn.click();
      await expect(mobileNav).toBeVisible();
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
      await expect(menuBtn).toHaveAccessibleName('Cerrar menú');
      await expect(openIcon).toBeHidden();
      await expect(closeIcon).toBeVisible();

      await page.keyboard.press('Escape');
      await expect(mobileNav).toBeHidden();
      await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(menuBtn).toHaveAccessibleName('Abrir menú');
      await expect(menuBtn).toBeFocused();
      await expect(openIcon).toBeVisible();
      await expect(closeIcon).toBeHidden();

      await menuBtn.click();
      await mobileNav.getByRole('link', { name: 'Contacto' }).click();
      await expect(page).toHaveURL(/\/contacto\/?$/);
    } else {
      const desktopNav = page.getByRole('navigation', { name: 'Navegación principal' });
      await expect(desktopNav).toBeVisible();
      await desktopNav.getByRole('link', { name: 'Proyectos' }).click();
      await expect(page).toHaveURL(/\/proyectos\/?$/);
    }
  });

  test('interactive touch targets meet >= 44x44 CSS px on mobile viewports', async ({ page }) => {
    const viewport = page.viewportSize();
    test.skip((viewport?.width ?? 1280) >= 768, 'Mobile touch-target check only');

    for (const route of CORE_ROUTES) {
      await page.goto(route);

      const undersized = await page.evaluate(() => {
        const issues: string[] = [];
        const controls = document.querySelectorAll(
          'header a, header button, main a, main button, footer a, footer button',
        );
        for (const el of controls) {
          if (el.classList.contains('skip-link')) continue;
          // WCAG 2.2 SC 2.5.8 exempts inline links embedded within prose sentences
          if (el.closest('.prose-editorial')) continue;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0) continue;
          if (rect.width < 43.5 || rect.height < 43.5) {
            issues.push(
              `${el.tagName.toLowerCase()} "${(el.textContent ?? el.getAttribute('aria-label') ?? '').trim().slice(0, 32)}" => ${Math.round(rect.width)}x${Math.round(rect.height)}`,
            );
          }
        }
        return issues;
      });

      expect(undersized, `Undersized touch targets on ${route}`).toEqual([]);
    }
  });
});

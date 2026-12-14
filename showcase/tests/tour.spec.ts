import { test, expect } from '@playwright/test';

for (const [width, height] of [[1440, 900], [768, 1024], [360, 800], [320, 650]]) {
  test('phone follows scrolling in both directions at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const tour = page.locator('.tour');
    const steps = page.locator('.tour-step');
    const scroll = (progress: number) => page.locator('#tour').evaluate((section, value) => {
      const travel = section.clientHeight - section.firstElementChild!.clientHeight;
      window.scrollTo({ top: section.getBoundingClientRect().top + scrollY + value * travel, behavior: 'instant' });
    }, progress);
    await expect(tour).toHaveCSS('position', 'sticky');
    for (const [index, position] of [[0, 0.1], [1, 0.5], [2, 0.9], [1, 0.45]]) {
      await scroll(position);
      await expect(steps.nth(index)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.tour-slide').nth(index)).toHaveAttribute('aria-hidden', 'false');
      const box = await tour.boundingBox();
      expect(Math.abs(box!.y)).toBeLessThan(2);
      expect(box!.height).toBeLessThanOrEqual(height + 1);
      if (position === 0.5 || position === 0.9) {
        await page.locator('.tour-display').evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(animation => animation.finished)));
        await page.screenshot({ path: 'test-results/tour-' + width + '-' + index + '.png' });
      }
    }
    await steps.last().click();
    await expect(steps.last()).toHaveAttribute('aria-pressed', 'true');
    await steps.first().click();
    await expect(steps.first()).toHaveAttribute('aria-pressed', 'true');
  });
}

test('reduced motion keeps the tour manual', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#tour');
  await expect(page.locator('.tour')).toHaveCSS('position', 'static');
  await page.locator('.tour-step').last().click();
  await page.mouse.wheel(0, 400);
  await expect(page.locator('.tour-step').last()).toHaveAttribute('aria-pressed', 'true');
  const bookings = page.locator('.tour-slide[data-position="current"] img');
  await expect(bookings).toHaveAttribute('src', '/screens/order.png');
  await expect.poll(() => bookings.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('.tour-phone')).toHaveCSS('transform', 'none');
});

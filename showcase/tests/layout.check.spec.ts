import { test, expect } from '@playwright/test';

test('responsive layouts render with all imagery and self-hosted fonts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[1440, 900], [768, 1024], [360, 800], [320, 700], [1024, 768]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, img => {
        img.loading = 'eager';
        return img.decode();
      }));
    });
    await page.screenshot({ path: 'test-results/check-' + width + '.png', fullPage: true });
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    expect(await page.evaluate(() => document.fonts.check('italic 48px "Instrument Serif"'))).toBeTruthy();
  }
});

test('mobile navigation, scenery and screen gallery', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Next landscape').click();
  await expect(page.locator('.place')).toContainText('Chefchaouen');
  await button('Previous landscape').click();
  await expect(page.locator('.place')).toContainText('Merzouga');
  await button('Menu').click();
  await page.getByRole('link', { name: 'Screens', exact: true }).click();
  await expect(page).toHaveURL(/#screens$/);
  await button('Scroll gallery right').click();
  await expect(button('Scroll gallery left')).toBeEnabled();
  await button('View Featured Stays preview at reading size').click();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#gallery-dialog-title')).toHaveText('Search');
});

import { expect, test } from '@playwright/test';

for (const width of [1440, 360, 320]) {
  test('desert night follows the system and remembers manual changes at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 800 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Desert night mode' });
    const landscape = page.locator('.landscape');
    const logo = page.getByRole('img', { name: 'DestIno', exact: true });
    await expect(logo).toHaveAttribute('src', '/images/destino-wordmark-dark.svg');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(landscape).toHaveAttribute('src', '/images/oasis-night.jpg');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(9, 19, 34)');
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, img => {
        img.loading = 'eager';
        return img.decode();
      }));
    });
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    await page.screenshot({ path: 'test-results/night-' + width + '.png', fullPage: true });
    if (width === 1440) await page.screenshot({ path: 'test-results/showcase-dark.jpg', quality: 92 });
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(logo).toHaveAttribute('src', '/images/destino-wordmark.svg');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await page.reload();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Next landscape' }).click();
    await expect(landscape).toHaveAttribute('src', '/images/chefchaouen-1600.jpg');
    await page.getByRole('button', { name: 'Previous landscape' }).click();
    await expect(landscape).toHaveAttribute('src', '/images/oasis-night.jpg');
    await toggle.focus();
    await page.keyboard.press('Space');
    await expect(landscape).toHaveAttribute('src', '/images/oasis.jpg');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });
}

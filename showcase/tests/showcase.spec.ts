import { expect, test } from '@playwright/test';

test('the complete sample journey stays consistent and prevents duplicates', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Save Desert Glamping', exact: true }).click();
  await page.getByRole('button', { name: /^Saved/ }).click();

  await expect(page.locator('.preview-stay-card')).toHaveCount(1);
  await expect(page.locator('.preview-stay-card h4')).toHaveText('Desert Glamping');
  await page.getByRole('button', { name: 'View details', exact: true }).click();
  await expect(page.getByText('Sample itinerary', { exact: true })).toBeVisible();
  await expect(page.locator('.sample-itinerary')).toContainText('Total for two: $240');
  await page.getByRole('button', { name: 'Add sample booking' }).click();
  await expect(page.locator('.sample-order')).toHaveCount(1);
  await expect(page.locator('.sample-order .pending-badge')).toHaveText('Pending');

  await page.getByRole('button', { name: 'Details', exact: true }).click();
  await page.getByRole('button', { name: 'Add sample booking' }).click();
  await expect(page.locator('.sample-order')).toHaveCount(1);
  await expect(page.getByRole('status')).toContainText('already in your sample orders');

  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Explore', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Orders', exact: true }).click();
  await expect(page.getByText('No sample bookings yet')).toBeVisible();
});

test('gallery navigation closes with Escape and restores the original trigger focus', async ({ page }) => {
  await page.goto('/');
  const homeTrigger = page.getByRole('button', { name: 'View Home preview at reading size' });
  await homeTrigger.click();
  await expect(page.locator('.screen-dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('#gallery-dialog-title')).toHaveText('Featured Stays');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.locator('#gallery-dialog-title')).toHaveText('Search');
  await page.keyboard.press('Escape');
  await expect(page.locator('.screen-dialog')).not.toBeVisible();
  await expect(homeTrigger).toBeFocused();
});

test('all five real captures load and the remaining panels are labeled illustrations', async ({ page }) => {
  await page.goto('/');
  const captures = page.locator('.gallery-image-wrap > img');
  await expect(captures).toHaveCount(5);
  await expect(page.locator('.gallery-item figcaption small').filter({ hasText: 'App capture' })).toHaveCount(5);
  await expect(page.locator('.gallery-item figcaption small').filter({ hasText: 'Illustrated preview' })).toHaveCount(2);

  for (let index = 0; index < 5; index += 1) {
    const image = captures.nth(index);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }

  const failedImages = await captures.evaluateAll((images) => images
    .filter((image) => !(image as HTMLImageElement).complete || (image as HTMLImageElement).naturalWidth === 0)
    .map((image) => (image as HTMLImageElement).src));
  expect(failedImages).toEqual([]);
});

for (const width of [360, 768, 1440]) {
  test(`layout has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 900 : 1000 });
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Try the app preview' })).toBeVisible();
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(hasOverflow).toBe(false);
  });
}

test('reduced motion is respected and no Explorer API requests are made', async ({ page }) => {
  const apiRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/v1')) {
      apiRequests.push(request.url());
    }
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const duration = await page.locator('.tour-screen-wrap').evaluate((element) => getComputedStyle(element).animationDuration);
  expect(duration).toBe('1e-05s');
  expect(apiRequests).toEqual([]);
});

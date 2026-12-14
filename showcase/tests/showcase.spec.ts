import { expect, test } from '@playwright/test';

test('showcase links lead to the app tour without a reservation flow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page).toHaveTitle(/^DestIno/);
  const logo = page.getByRole('link', { name: 'DestIno home' }).getByRole('img', { name: 'DestIno' });
  await expect(logo).toBeVisible();
  await expect(logo).toHaveJSProperty('naturalWidth', 462);
  await expect(page.locator('footer')).toContainText('“Ino” means “mine” in Amazigh');
  await expect(page.locator('main > section')).toHaveCount(4);
  await expect(page.locator('#preview, a[href="#preview"]')).toHaveCount(0);
  await page.getByRole('link', { name: 'Take the app tour', exact: true }).click();
  await expect(page.locator('#tour')).toBeInViewport();
  await page.getByRole('link', { name: 'Get the app' }).click();
  await expect(page.locator('#download')).toBeInViewport();
  await page.getByRole('link', { name: 'Back to the app tour' }).click();
  await expect(page.locator('#tour')).toBeInViewport();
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
    await expect(page.getByRole('link', { name: 'Take the app tour' })).toBeVisible();
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(hasOverflow).toBe(false);
  });
}

test('reduced motion is respected and no mobile API requests are made', async ({ page }) => {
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

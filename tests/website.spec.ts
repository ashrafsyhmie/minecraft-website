import { test, expect } from '@playwright/test';

test('navigation remains usable when JavaScript is unavailable', async ({
  browser,
  baseURL,
  isMobile,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: isMobile ? 390 : 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(baseURL!);
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Toggle navigation' }),
  ).toBeHidden();
  await nav.getByRole('link', { name: 'Gallery', exact: true }).click();
  await expect(page).toHaveURL(/#gallery$/);
  await context.close();
});

test('mobile instructions remain readable without horizontal overflow', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Mobile typography regression');
  await page.goto('/');
  for (const width of [320, 390, 600, 768]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page
        .locator('.join-card h3, .step-hint, .gallery-filters button')
        .evaluateAll((elements) =>
          elements.every(
            (element) => parseFloat(getComputedStyle(element).fontSize) >= 12,
          ),
        ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test('page, links, assets, and responsive layout', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Heartwood SMP/);
  await expect(page.locator('h1')).toHaveCount(1);
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.every((link) =>
          document.querySelector(link.getAttribute('href')!),
        ),
      ),
  ).toBe(true);
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator('img[src]')
        .evaluateAll((images) =>
          images.every(
            (image) =>
              (image as HTMLImageElement).complete &&
              (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await expect(page.locator('#server-info')).toContainText(
    'not live server data',
  );
  expect(errors).toEqual([]);
});

test('all copy buttons handle success and failure honestly', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  for (const button of await page.locator('[data-copy]').all()) {
    await button.click();
    await expect(page.locator('#copy-feedback')).toContainText(
      'address copied',
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      'mc.ashrafsyhmie.my',
    );
  }
  await page.evaluate(() =>
    Object.defineProperty(navigator.clipboard, 'writeText', {
      configurable: true,
      value: () => Promise.reject(new Error('denied')),
    }),
  );
  await page.locator('[data-copy]').first().click();
  await expect(page.locator('#copy-feedback')).toContainText(
    'Could not copy automatically',
  );
  await expect(page.locator('#copy-feedback')).toContainText(
    'mc.ashrafsyhmie.my',
  );
});

test('gallery filters, keyboard lightbox, focus restoration, and FAQ', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Nature', exact: true }).click();
  await expect(page.locator('[data-gallery]:visible')).toHaveCount(1);
  await expect(
    page.getByRole('button', { name: 'Nature', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  const card = page.getByRole('button', {
    name: 'View Cherry Grove Valley Pathway',
  });
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close image' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(card).toBeFocused();
  await card.click();
  await page.getByRole('button', { name: 'Close image' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('[data-gallery]:visible')).toHaveCount(4);
  await page.locator('summary').first().click();
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
});

test('navigation works at the current viewport', async ({ page, isMobile }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  if (isMobile) {
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  }
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Gallery', exact: true })
    .click();
  await expect(page).toHaveURL(/#gallery$/);
  if (isMobile) await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe('auto');
});

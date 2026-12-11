import { expect, test } from '@playwright/test';
import { bookingTargets, serviceSlugs } from './routes';

test.describe('Booking flow', () => {
  test('service with one artist goes straight to that artist’s booking page', async ({ page }) => {
    await page.goto('/book?service=waxing');
    const cta = page.getByRole('link', { name: /Continue to Jazzmine’s booking page/ });
    await expect(cta).toHaveAttribute('href', /backbarhq\.com\/book\/barebeautiavenue/);
  });

  test('lashes asks which artist, then hands off correctly', async ({ page }) => {
    await page.goto('/book');
    await page.getByRole('link', { name: /Lashes/ }).first().click();
    await expect(page.locator('h1')).toContainText('lashes');
    await page.getByRole('link', { name: /Jazzmine Villegas/ }).click();
    await expect(page.getByRole('link', { name: /Continue to Jazzmine’s booking page/ })).toHaveAttribute(
      'href',
      /backbarhq\.com\/book\/barebeautiavenue/,
    );
  });

  test('every artist hands off to her own platform', async ({ page }) => {
    for (const p of bookingTargets) {
      await page.goto(`/book?artist=${p.slug}`);
      const href = await page.getByRole('link', { name: new RegExp(`Continue to ${p.firstName}`) }).getAttribute('href');
      expect(new URL(href!).host).toBe(p.host);
      if (p.utm !== false) expect(href).toContain('utm_source=bronzebeautiesbeautybar.com');
    }
  });

  test('nails asks which artist and can hand off to Shaneece', async ({ page }) => {
    await page.goto('/book?service=nails&artist=shaneece');
    await expect(page.getByRole('link', { name: /Continue to Shaneece’s booking page/ })).toHaveAttribute(
      'href',
      /beauty-by-nini-105860\.square\.site/,
    );
  });

  test('an artist who doesn’t offer the service is ignored', async ({ page }) => {
    await page.goto('/book?service=waxing&artist=jennifer-wiseman');
    await expect(page.getByRole('link', { name: /Continue to Jazzmine/ })).toBeVisible();
  });

  test('Samantha’s /book page asks guests to call or text', async ({ page }) => {
    await page.goto('/book?artist=samantha-camel');
    await expect(page.getByRole('link', { name: /Continue to Samantha/ })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Text Samantha' })).toHaveAttribute('href', 'sms:+14403056066');
    await expect(page.locator('a[href*="glossgenius"]')).toHaveCount(0);
  });

  test('every service page Book CTA opens the right artist’s booking page in a new tab', async ({ page }) => {
    const expectedHost: Record<string, string> = {
      nails: 'jenniferwiseman1.glossgenius.com',
      waxing: 'backbarhq.com',
      'botox-fillers': 'kkjaesthetics.glossgenius.com',
      'hair-braiding': 'beauty-by-nini-105860.square.site',
    };
    for (const slug of serviceSlugs) {
      await page.goto(`/${slug}`);
      const cta = page.locator('[data-cta-location="service_hero"]');
      const href = await cta.getAttribute('href');
      if (expectedHost[slug]) {
        await expect(cta).toHaveAttribute('target', '_blank');
        expect(new URL(href!).host, slug).toBe(expectedHost[slug]);
      } else {
        // Samantha's services: online booking paused, the button opens the booking notice.
        expect(href, slug).toBe('/book?artist=samantha-camel');
      }
    }
  });

  test('Samantha’s service Book button opens the booking notice', async ({ page }) => {
    await page.goto('/organic-spray-tanning');
    await page.locator('[data-cta-location="service_hero"]').click();
    const notice = page.getByRole('dialog', { name: /Booking with Samantha/ });
    await expect(notice).toBeVisible();
    await expect(notice.getByRole('link', { name: 'Text Samantha' })).toHaveAttribute('href', 'sms:+14403056066');
    await expect(page).toHaveURL(/\/organic-spray-tanning$/);
    await notice.getByRole('button', { name: 'Close' }).click();
    await expect(notice).toBeHidden();
  });

  test('header Book now opens the booking notice', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Header button is checked on desktop.');
    await page.goto('/');
    await page.locator('[data-cta-location="header"]').click();
    await expect(page.getByRole('dialog', { name: /Booking with Samantha/ })).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
  });

  test('no GlossGenius link for Samantha anywhere', async ({ page }) => {
    for (const path of ['/', '/services', '/artists/samantha-camel', '/lashes', '/facials']) {
      await page.goto(path);
      await expect(page.locator('a[href*="samanthacamel"]'), path).toHaveCount(0);
    }
  });
});

test.describe('Booking notice on entry', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('opens once per visit and can be dismissed', async ({ page }) => {
    await page.goto('/');
    const notice = page.getByRole('dialog', { name: /Booking with Samantha/ });
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('other artists');
    await page.keyboard.press('Escape');
    await expect(notice).toBeHidden();
    await page.goto('/visit');
    await page.waitForTimeout(1000);
    await expect(notice).toBeHidden();
  });
});

test.describe('Mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'Mobile only.');

  test('action bar and menu work', async ({ page }) => {
    await page.goto('/');
    const bar = page.getByRole('navigation', { name: 'Quick actions' });
    await expect(bar).toBeVisible();
    await expect(bar.getByRole('link', { name: /Call/ })).toHaveAttribute('href', 'tel:+14403056066');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: 'Visit', exact: true }).click();
    await expect(page).toHaveURL(/\/visit$/);
  });

  test('lash menu button opens its eye, then closes it again', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Open menu' });
    await expect(trigger.locator('svg.lash-icon')).toHaveAttribute('data-open', 'false');
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    const close = dialog.getByRole('button', { name: 'Close menu' });
    await expect(close.locator('svg.lash-icon')).toHaveAttribute('data-open', 'true');
    await close.click();
    await expect(dialog).toBeHidden();
    await expect(trigger.locator('svg.lash-icon')).toHaveAttribute('data-open', 'false');
  });

  test('first-visit hint points at the Lash until the menu has been opened', async ({ page }) => {
    await page.goto('/');
    const hint = page.locator('.lash-hint');
    await expect(hint).toHaveAttribute('data-show', 'true');
    await expect(hint).toHaveText('Tap the eye for the menu');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(hint).toHaveAttribute('data-show', 'false');
    await page.reload();
    await page.waitForTimeout(1800);
    await expect(hint).toHaveAttribute('data-show', 'false');
  });

  test('no horizontal overflow', async ({ page }) => {
    for (const path of ['/', '/organic-spray-tanning', '/nails', '/book', '/visit', '/services']) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});

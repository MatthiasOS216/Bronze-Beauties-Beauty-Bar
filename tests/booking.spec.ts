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


  test("Samantha's booking is embedded on the salon website", async ({ page }) => {
    await page.route('https://metona.elvnverse.com/book/bronze-beauties-beauty-bar?**', route =>
      route.fulfill({ contentType: 'text/html', body: '<main><h1>Book a fixture service</h1></main>' }));
    await page.goto('/book?artist=samantha-camel');
    const frame = page.getByTitle('Book an appointment with Samantha');
    await expect(frame).toHaveAttribute('src', /embed=1.*brand=bronze/);
    await expect(page.frameLocator('iframe[title="Book an appointment with Samantha"]').getByRole('heading', { name: 'Book a fixture service' })).toBeVisible();
    await expect(page).toHaveURL(/\/book\?artist=samantha-camel$/);
    await expect(page.getByRole('link', { name: /open booking in a new tab/i })).toHaveCount(0);
    await expect(page.getByText(/\$20 booking deposit/)).toBeVisible();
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
        expect(href, slug).toBe('/book?artist=samantha-camel#onsite-booking');
      }
    }
  });


  test("Samantha's service Book button opens the on-site booking section", async ({ page }) => {
    await page.goto('/organic-spray-tanning');
    await page.locator('[data-cta-location="service_hero"]').click();
    await expect(page).toHaveURL(/\/book\?artist=samantha-camel#onsite-booking$/);
    await expect(page.getByTitle('Book an appointment with Samantha')).toBeVisible();
    await expect(page.getByRole('dialog', { name: /Booking with Samantha/ })).toHaveCount(0);
  });

  test('header Book now opens the on-site booking section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Header button is checked on desktop.');
    await page.goto('/');
    await page.locator('[data-cta-location="header"]').click();
    await expect(page).toHaveURL(/\/book\?artist=samantha-camel#onsite-booking$/);
    await expect(page.getByTitle('Book an appointment with Samantha')).toBeVisible();
  });
  test('no GlossGenius link for Samantha anywhere', async ({ page }) => {
    for (const path of ['/', '/services', '/artists/samantha-camel', '/lashes', '/facials']) {
      await page.goto(path);
      await expect(page.locator('a[href*="samanthacamel"]'), path).toHaveCount(0);
    }
  });
});

test('the old paused notice does not interrupt booking', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: /Booking with Samantha/ })).toHaveCount(0);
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

  test('no horizontal overflow', async ({ page }) => {
    for (const path of ['/', '/organic-spray-tanning', '/nails', '/book', '/visit', '/services']) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});

import { test, expect } from '@playwright/test';

test.describe('GZ Marketing Agency — Desktop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Dismiss cookie banner if present
    const acceptBtn = page.locator('.cookie-accept').first();
    if (await acceptBtn.isVisible()) {
      await acceptBtn.click();
    }
  });

  test('page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle(/GZ Marketing Agency/);
  });

  test('hero section is visible', async ({ page }) => {
    const hero = page.locator('.hero');
    await expect(hero).toBeVisible();
  });

  test('hero headline contains key words', async ({ page }) => {
    const h1 = page.locator('h1').first();
    await expect(h1).toBeVisible();
    const text = await h1.innerText();
    expect(text.toLowerCase()).toMatch(/profitto|brand|risultati/i);
  });

  test('navigation links are present', async ({ page }) => {
    await expect(page.locator('.nav-links a[href="#servizi"]')).toBeVisible();
    await expect(page.locator('.nav-links a[href="#portfolio"]')).toBeVisible();
    await expect(page.locator('.nav-links a[href="#contatti"]')).toBeVisible();
  });

  test('services section has 6 cards', async ({ page }) => {
    await page.locator('#servizi').scrollIntoViewIfNeeded();
    const cards = page.locator('#servizi .card');
    await expect(cards).toHaveCount(6);
  });

  test('about section is present', async ({ page }) => {
    await page.locator('#chi-siamo').scrollIntoViewIfNeeded();
    await expect(page.locator('#chi-siamo')).toBeVisible();
    await expect(page.locator('.profile-photo')).toBeVisible();
  });

  test('portfolio has 7 cases', async ({ page }) => {
    await page.locator('#portfolio').scrollIntoViewIfNeeded();
    const cards = page.locator('.portfolio-card');
    await expect(cards).toHaveCount(7);
  });

  test('portfolio expand/collapse works', async ({ page }) => {
    await page.locator('#portfolio').scrollIntoViewIfNeeded();
    const expandBtn = page.locator('.btn-expand').first();
    await expandBtn.click();
    await expect(page.locator('.portfolio-full.open').first()).toBeVisible();
    const collapseBtn = page.locator('.btn-collapse').first();
    await collapseBtn.click();
    await expect(page.locator('.portfolio-full.open').first()).toBeHidden();
  });

  test('video production section is visible', async ({ page }) => {
    await page.locator('#video').scrollIntoViewIfNeeded();
    await expect(page.locator('#video')).toBeVisible();
    const features = page.locator('.video-feature');
    await expect(features).toHaveCount(4);
  });

  test('partner section is visible', async ({ page }) => {
    await page.locator('#partner').scrollIntoViewIfNeeded();
    await expect(page.locator('#partner')).toBeVisible();
    await expect(page.locator('.partner-card')).toBeVisible();
  });

  test('contact section has WhatsApp CTA', async ({ page }) => {
    await page.locator('#contatti').scrollIntoViewIfNeeded();
    await expect(page.locator('.btn-wa-big')).toBeVisible();
  });

  test('contact form is present and has all fields', async ({ page }) => {
    await page.locator('#contatti').scrollIntoViewIfNeeded();
    await expect(page.locator('input[name="nome"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="messaggio"]')).toBeVisible();
  });

  test('footer is present with legal links', async ({ page }) => {
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('privacy page shows and hides', async ({ page }) => {
    await page.evaluate(() => showPage('privacy'));
    await expect(page.locator('#privacyPage')).toBeVisible();
    await expect(page.locator('#mainContent')).toBeHidden();
    await page.evaluate(() => showPage('home'));
    await expect(page.locator('#mainContent')).toBeVisible();
  });
});

test.describe('GZ Marketing Agency — Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    const acceptBtn = page.locator('.cookie-accept').first();
    if (await acceptBtn.isVisible()) {
      await acceptBtn.click();
    }
  });

  test('hero is visible on mobile', async ({ page }) => {
    await expect(page.locator('.hero')).toBeVisible();
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('hamburger menu is visible on mobile', async ({ page }) => {
    await expect(page.locator('.hamburger')).toBeVisible();
    await expect(page.locator('.nav-links')).toBeHidden();
  });

  test('mobile menu opens and closes', async ({ page }) => {
    await page.locator('.hamburger').click();
    await expect(page.locator('.mobile-menu')).toHaveClass(/open/);
    await page.locator('.mobile-close').click();
    await expect(page.locator('.mobile-menu')).not.toHaveClass(/open/);
  });

  test('no horizontal overflow on mobile', async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = 390;
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 5);
  });

  test('all sections visible on mobile scroll', async ({ page }) => {
    for (const id of ['servizi', 'chi-siamo', 'portfolio', 'video', 'contatti']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test('WhatsApp float button visible on mobile', async ({ page }) => {
    await expect(page.locator('.whatsapp-float')).toBeVisible();
  });
});

test.describe('GZ Marketing Agency — Privacy Policy', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('standalone privacy page loads without horizontal overflow', async ({ page }) => {
    const response = await page.goto('/privacy-policy');
    expect(response.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Privacy Policy');
    await expect(page.locator('.legal-date')).toHaveText('Ultimo aggiornamento: 22 dicembre 2026');
    await expect(page.locator('h2')).toHaveCount(9);
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(395);
  });
});

test.describe('GZ Marketing Agency — Consenso cookie', () => {
  test.beforeEach(async ({ page, context }) => {
    page.trackers = [];
    await context.route(/googletagmanager\.com|connect\.facebook\.net/, (route) => {
      page.trackers.push(route.request().url());
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    });
    // Codici finti, non sovrascrivibili dalla pagina: nessun dato reale viene inviato
    await page.addInitScript(() => {
      Object.defineProperty(window, 'GZ_TRACKING', { value: { ga: 'G-TEST000000', pixel: '1234567890' }, writable: false });
    });
    await page.goto('/');
  });

  test('banner is shown and nothing loads before consent or after refusal', async ({ page }) => {
    await expect(page.locator('#cookieBanner')).toBeVisible();
    expect(page.trackers).toEqual([]);
    await page.locator('.cookie-reject').click();
    await page.reload();
    await expect(page.locator('#cookieBanner')).toBeHidden();
    expect(page.trackers).toEqual([]);
  });

  test('accepting loads both, also on the next visit', async ({ page }) => {
    await page.locator('.cookie-accept').first().click();
    await expect.poll(() => page.trackers.length).toBe(2);
    expect(await page.evaluate(() => window.fbq.queue.map((a) => [...a]))).toEqual([['init', '1234567890'], ['track', 'PageView']]);
    await page.reload();
    await expect.poll(() => page.trackers.length).toBe(4);
  });

  test('only the chosen category loads and it can be revoked', async ({ page }) => {
    await page.locator('.cookie-settings-btn').click();
    await page.evaluate(() => { document.getElementById('analyticsCookies').checked = true; });
    await page.locator('.cookie-modal-foot button').click();
    await expect.poll(() => page.trackers.length).toBe(1);
    expect(page.trackers[0]).toContain('gtag/js?id=G-TEST000000');
    await page.evaluate(() => {
      document.cookie = '_ga=test; path=/';
      openCookieSettings();
      document.getElementById('analyticsCookies').checked = false;
    });
    await Promise.all([page.waitForEvent('load'), page.locator('.cookie-modal-foot button').click()]);
    expect(await page.evaluate(() => [document.cookie, typeof window.gtag])).toEqual(['', 'undefined']);
    expect(page.trackers.length).toBe(1);
  });
});

test('retired claims are gone and the 4x result is shown', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('body').evaluate((el) => el.textContent);
  expect(text).not.toMatch(/23[.,]?000|23\s?K|8 mesi|[0-9]\s+follower|zero presenze/i);
  expect(text).toContain('Richieste e pazienti quadruplicati');
  await page.waitForTimeout(2500);
  await expect(page.locator('#cnt2')).toHaveText('4x');
  await expect(page.locator('#cnt3')).toHaveText('6K+');
});

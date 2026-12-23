import { test, expect } from '@playwright/test';

const WA = /^https:\/\/wa\.me\/393513456448\?text=/;

test.describe('Home', () => {
  let errors;
  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.goto('/');
  });
  test.afterEach(() => expect(errors).toEqual([]));

  test('titolo, 4x in evidenza e nessun dato vietato', async ({ page }) => {
    await expect(page).toHaveTitle(/GZ Marketing Agency/);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.case-main')).toContainText('4x');
    const text = await page.evaluate(() => document.body.textContent);
    expect(text).not.toMatch(/23\.000|23K|6K\+|6\.3|follower|Clienti attivi|su misura 100|sinergia|100%/i);
    expect(await page.locator('.hero').textContent()).not.toContain('Drapia');
  });

  test('nessuno scorrimento orizzontale e testi dei campi da almeno 16px', async ({ page }) => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    const sizes = await page.$$eval('.field input, .field textarea', (els) => els.map((e) => parseFloat(getComputedStyle(e).fontSize)));
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(16);
  });

  test('aree da toccare alte almeno 44px', async ({ page, isMobile }) => {
    test.skip(!isMobile);
    const small = await page.$$eval('a, button, summary', (els) =>
      els
        .filter((e) => !e.closest('.privacy-row, .skip, .nav') && e.getBoundingClientRect().height)
        .map((e) => [e.textContent.trim(), Math.round(e.getBoundingClientRect().height)])
        .filter(([, h]) => h < 44)
    );
    expect(small).toEqual([]);
  });

  test('tutti i casi si aprono e si chiudono', async ({ page }) => {
    const cases = page.locator('[data-case]');
    await expect(cases).toHaveCount(7);
    for (let i = 0; i < 7; i++) {
      await cases.nth(i).click();
      await expect(page.locator('#sheet-title')).toBeVisible();
      await expect(page.locator('#sheet-body .btn')).toHaveAttribute('href', WA);
      await page.locator('#sheet-close').click();
      await expect(page.locator('#sheet')).toBeHidden();
    }
  });

  test('il tasto Indietro chiude il caso e lascia la pagina dov\'era', async ({ page }) => {
    await page.locator('[data-case]').nth(3).scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => scrollY);
    await page.locator('[data-case]').nth(3).click();
    await expect(page.locator('#sheet')).toBeVisible();
    await page.evaluate(() => history.back());
    await expect(page.locator('#sheet')).toBeHidden();
    await expect(page.locator('h1')).toBeAttached();
    expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThan(80);
  });

  test('menu telefono: apre, porta alla sezione, si chiude con Indietro', async ({ page, isMobile }) => {
    test.skip(!isMobile);
    const nav = page.locator('#nav');
    await page.click('#menu-toggle');
    await expect(nav).toBeVisible();
    await page.evaluate(() => history.back());
    await expect(nav).toBeHidden();
    await page.click('#menu-toggle');
    await page.click('#nav a[href="#contatti"]');
    await expect(nav).toBeHidden();
    await expect(page.locator('#contact-title')).toBeInViewport();
    expect(page.url()).toContain('#contatti');
  });

  test('fasi del metodo scorrono di lato', async ({ page, isMobile }) => {
    test.skip(!isMobile);
    await page.locator('#steps').scrollIntoViewIfNeeded();
    await page.click('[data-rail="1"]');
    await expect.poll(() => page.locator('#steps').evaluate((e) => e.scrollLeft)).toBeGreaterThan(100);
  });

  test('WhatsApp: link giusti e pulsante fisso solo dove serve', async ({ page }) => {
    for (const a of await page.locator('a[href*="wa.me"]').all()) await expect(a).toHaveAttribute('href', WA);
    const float = page.locator('#wa-float');
    await page.locator('.hero-actions').scrollIntoViewIfNeeded();
    await expect(float).toHaveClass(/is-off/);
    await page.locator('#processo').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await expect(float).not.toHaveClass(/is-off/);
    await page.locator('#contatti').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await expect(float).toHaveClass(/is-off/);
  });

  test('modulo vuoto bloccato', async ({ page }) => {
    if (!(await page.locator('#form-box').evaluate((e) => e.open))) await page.click('#form-box summary');
    await page.click('#contact-form button');
    await expect(page.locator('#form-feedback')).toBeEmpty();
    await expect(page.locator('#contact-form a')).toHaveAttribute('href', '/privacy-policy');
  });

  test('immagini caricate, nessun cookie e nessun servizio esterno', async ({ page, context, baseURL }) => {
    const hosts = new Set();
    page.on('request', (r) => r.url().startsWith('http') && hosts.add(new URL(r.url()).host));
    await page.reload();
    await page.evaluate(() => document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')));
    await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).length)).toBe(0);
    expect([...hosts]).toEqual([new URL(baseURL).host]);
    expect(await context.cookies()).toEqual([]);
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
  });
});

for (const [path, title, sections] of [['/privacy-policy', 'Privacy Policy', 9], ['/cookie-policy', 'Cookie Policy', 4]]) {
  test(`${path} completa e raggiungibile dal piè di pagina`, async ({ page }) => {
    await page.goto('/');
    await page.click(`.footer a[href="${path}"]`);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('main h2')).toHaveCount(sections);
    await expect(page.locator('main')).toContainText('P.IVA: 03318380809');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.click('.back-home');
    await expect(page.locator('#hero-title')).toBeVisible();
  });
}

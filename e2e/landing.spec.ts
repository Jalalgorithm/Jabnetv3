import { expect, test, type Page } from '@playwright/test';

const isMobileView = (page: Page) => (page.viewportSize()?.width ?? 1366) < 900;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders brand, title and every section', async ({ page }) => {
  await expect(page).toHaveTitle(/JABNET NIGERIA FRONTIER LTD/);
  await expect(page.getByRole('banner').getByRole('img', { name: 'JABNET NIGERIA FRONTIER LTD' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Engineering solutions built on');
  for (const id of ['about', 'services', 'capabilities', 'approach', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  // Top contact bar removed; capability photos are not reused from hero/about.
  await expect(page.getByText('Call: 0802 372 2940')).toHaveCount(0);
  const capSrcs = await page.locator('#capabilities img').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  const otherSrcs = await page.locator('main img:not(#capabilities img)').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  expect(capSrcs.filter((s) => otherSrcs.includes(s))).toEqual([]);
  // Old name must not appear anywhere.
  await expect(page.locator('body')).not.toContainText('FRONTIER LIMITED');
  await expect(page.locator('body')).not.toContainText('ENTERPRISES');
});

test('all images load', async ({ page }) => {
  // Scroll through to trigger lazy images.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  // Wait for lazy images to finish, then assert none are broken.
  await expect
    .poll(() =>
      page.$$eval('img', (imgs) => imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.src)),
    )
    .toEqual([]);
});

test('no horizontal overflow at this viewport', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('shows the six services from the company profile', async ({ page }) => {
  const cards = page.locator('#services article');
  await expect(cards).toHaveCount(6);
  for (const text of ['Transformer Supply', 'AMF Panels', 'Motor control centres', 'Feeder pillar', 'Diesel generator maintenance', 'Industrial control']) {
    await expect(page.locator('#services')).toContainText(new RegExp(text, 'i'));
  }
});

test('contact details are correct and actionable', async ({ page }) => {
  const contact = page.locator('#contact');
  await expect(contact).toContainText('74, Ijoko Road, Sango Ota, Ogun State, Nigeria');
  await expect(contact).toContainText('Adewale Tunde');
  await expect(contact.locator('a[href="tel:+2348023722940"]')).toBeVisible();
  await expect(contact.locator('a[href="tel:+2349067397518"]')).toBeVisible();
  await expect(contact.locator('a[href="mailto:jabnetnigent@gmail.com"]')).toBeVisible();
});

test('navigation works (desktop links or mobile menu)', async ({ page }) => {
  const toggle = page.getByRole('button', { name: 'Open menu' });
  if (isMobileView(page)) {
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden();
    await toggle.click();
    const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(menu).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await menu.getByRole('link', { name: 'Services' }).click();
    await expect(menu).toBeHidden(); // closes after selection
  } else {
    await expect(toggle).toBeHidden();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' }).click();
  }
  await expect(page).toHaveURL(/#services$/);
  await expect(page.getByRole('heading', { name: 'Engineering services' })).toBeInViewport();
});

test('header CTA visibility matches breakpoint', async ({ page }) => {
  const cta = page.getByRole('banner').getByRole('link', { name: 'Request a Consultation' });
  if ((page.viewportSize()?.width ?? 1366) < 640) await expect(cta).toBeHidden();
  else await expect(cta).toBeVisible();
});

test('mobile menu closes with Escape', async ({ page }) => {
  test.skip(!isMobileView(page), 'mobile only');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
});

test('enquiry form validates and opens WhatsApp with the message', async ({ page, context }) => {
  const form = page.getByRole('form', { name: 'Enquiry form' });
  await form.scrollIntoViewIfNeeded();
  await form.getByRole('button', { name: /Send via WhatsApp/ }).click();
  await expect(form.getByText('Please enter your name.')).toBeVisible();
  await expect(form.getByText('Please choose a service.')).toBeVisible();

  await form.getByLabel('Full name *').fill('Ada Obi');
  await form.getByLabel('Email address *').fill('not-an-email');
  await form.getByLabel('Service category *').selectOption({ label: 'AMF Panels & Automatic Changeover' });
  await form.getByLabel('Project scope and site location *').fill('AMF panel for 500kVA generator, Agbara.');
  await form.getByRole('button', { name: /Send via WhatsApp/ }).click();
  await expect(form.getByText('Please enter a valid email address.')).toBeVisible();

  await form.getByLabel('Email address *').fill('ada@example.com');
  await expect(form.getByText('Please enter a valid email address.')).toBeHidden();

  // Intercept wa.me so the test never hits the network.
  await context.route('https://wa.me/**', (r) => r.fulfill({ body: 'ok' }));
  const popupPromise = context.waitForEvent('page');
  await form.getByRole('button', { name: /Send via WhatsApp/ }).click();
  const popup = await popupPromise;
  const url = new URL(popup.url());
  expect(url.hostname).toBe('wa.me');
  expect(url.pathname).toBe('/2348023722940');
  const text = url.searchParams.get('text') ?? '';
  expect(text).toContain('JABNET NIGERIA FRONTIER LTD — ENQUIRY');
  expect(text).toContain('Name: Ada Obi');
  expect(text).toContain('Service: AMF Panels & Automatic Changeover');
  await expect(form.getByRole('status')).toContainText('WhatsApp has opened');
});

test('footer has social icons with the correct links', async ({ page }) => {
  const social = page.getByRole('list', { name: 'Social media' });
  await social.scrollIntoViewIfNeeded();
  await expect(social.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', 'https://www.instagram.com/jabnet_power/');
  await expect(social.getByRole('link', { name: /TikTok/ })).toHaveAttribute('href', /tiktok\.com\/@jabnetnigeria/);
  const fb = social.getByRole('link', { name: 'Facebook' });
  await expect(fb).toHaveAttribute('href', '#');
  const before = await page.evaluate(() => window.scrollY);
  await fb.click(); // clickable placeholder: must not jump to top
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
  for (const name of [/Instagram/, /TikTok/]) {
    await expect(social.getByRole('link', { name })).toHaveAttribute('target', '_blank');
    await expect(social.getByRole('link', { name })).toHaveAttribute('rel', /noopener/);
  }
});

test('floating WhatsApp and back-to-top buttons', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Chat with us on WhatsApp' })).toHaveAttribute('href', /wa\.me\/2348023722940/);
  const top = page.getByRole('button', { name: 'Back to top' });
  await expect(top).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 2000));
  await expect(top).toBeVisible();
  await top.click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 15_000 }).toBeLessThan(50);
});

test('unknown route shows the 404 page', async ({ page }) => {
  await page.goto('/does-not-exist');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('button', { name: 'Back to home' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Engineering solutions');
});

test('full-page screenshot', async ({ page }, info) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `test-results/screens/${info.project.name}.png`, fullPage: true });
});

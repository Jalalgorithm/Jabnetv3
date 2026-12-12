import { expect, test, type Page } from '@playwright/test';

const isMobileView = (page: Page) => (page.viewportSize()?.width ?? 1366) < 900;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders brand, title and every section', async ({ page }) => {
  await expect(page).toHaveTitle(/JABNET NIGERIA FRONTIER LTD/);
  const logo = page.getByRole('banner').getByRole('img', { name: 'JABNET NIGERIA FRONTIER LTD' });
  await expect(logo).toBeVisible();
  const logoBounds = (await logo.boundingBox())!;
  expect(logoBounds.height).toBe(isMobileView(page) ? 62 : 70);
  expect(logoBounds.width).toBeCloseTo(isMobileView(page) ? 216.15 : 244.05, 1);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Engineering solutions built on');
  for (const id of ['about', 'services', 'capabilities', 'approach', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  const topBar = page.getByRole('list', { name: 'Company contact information' });
  const phone = topBar.getByRole('link', { name: '0802 372 2940' });
  const email = topBar.getByRole('link', { name: 'jabnetnigent@gmail.com' });
  await expect(phone).toHaveAttribute('href', 'tel:+2348023722940');
  await expect(email).toHaveAttribute('href', 'mailto:jabnetnigent@gmail.com');
  const address = topBar.getByRole('link', { name: '74, Ijoko Road, Sango Ota, Ogun State, Nigeria' });
  await expect(address).toHaveAttribute('href', /google\.com\/maps\/search/);
  const barBounds = (await topBar.boundingBox())!;
  const addressBounds = (await address.boundingBox())!;
  expect(barBounds.y).toBeLessThan(logoBounds.y);
  expect(addressBounds.x + addressBounds.width).toBeCloseTo(barBounds.x + barBounds.width, 0);
  if ((page.viewportSize()?.width ?? 1366) < 640) {
    const phoneBounds = (await phone.boundingBox())!;
    const emailBounds = (await email.boundingBox())!;
    expect(phoneBounds.y).toBeCloseTo(emailBounds.y, 0);
    expect(phoneBounds.x + phoneBounds.width + 16).toBeLessThanOrEqual(emailBounds.x);
    expect(emailBounds.y + emailBounds.height).toBeLessThan(addressBounds.y);
    expect(phoneBounds.height).toBeGreaterThanOrEqual(32);
    expect(addressBounds.height).toBeGreaterThanOrEqual(32);
  }
  await expect(page.locator('main > div').first()).not.toContainText('Sango Ota');
  await expect(page.locator('#about')).not.toContainText('Sango Ota');
  await expect(page.getByRole('img', { name: /industrial electrical switchgear/i })).toHaveCSS('filter', /saturate\(1\.45\)/);
  await expect(page.getByRole('img', { name: /industrial mechanical equipment/i })).toHaveCSS('filter', /saturate\(1\.35\)/);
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
    await page.setViewportSize({ width: 900, height: 860 });
    await expect(toggle).toBeHidden();
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    const linkSizes = await nav.getByRole('link').evaluateAll((links) =>
      links.map((link) => link.getBoundingClientRect().height),
    );
    expect(new Set(linkSizes).size).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(900);
    await nav.getByRole('link', { name: 'Services' }).click();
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

const enquiryFields = {
  'Full name *': 'Ada Obi',
  'Company / facility *': 'Agbara Works',
  'Email address *': 'ada@example.com',
  'Phone number *': '+234 802 123 4567',
  'Project scope and site location *': 'AMF panel for 500kVA generator, Agbara.',
};

const service = 'AMF Panels & Automatic Changeover';

async function fillEnquiry(page: Page) {
  const form = page.getByRole('form', { name: 'Enquiry form' });
  for (const [label, value] of Object.entries(enquiryFields)) {
    await form.getByLabel(label).fill(value);
  }
  await form.getByLabel('Service category *').selectOption({ label: service });
  return form;
}

for (const action of ['Send via WhatsApp', 'Send by Email']) {
  test(`${action} requires all six fields and explains how to fix errors`, async ({ page, context }) => {
    const form = page.getByRole('form', { name: 'Enquiry form' });
    const button = form.getByRole('button', { name: action });
    const externalRequests: string[] = [];
    const cdp = await context.newCDPSession(page);
    await cdp.send('Page.enable');
    cdp.on('Page.frameRequestedNavigation', ({ url }) => externalRequests.push(url));

    await button.click();
    await expect(form.getByRole('alert')).toHaveText('Please check the highlighted fields before sending your enquiry.');
    for (const label of [...Object.keys(enquiryFields), 'Service category *']) {
      const input = form.getByLabel(label);
      await expect(input).toHaveAttribute('required', '');
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription(/Please /);
    }
    await expect(form.getByLabel('Full name *')).toBeFocused();

    await fillEnquiry(page);
    await form.getByLabel('Company / facility *').fill('   ');
    await form.getByLabel('Email address *').fill('not-an-email');
    await form.getByLabel('Phone number *').fill('call me');
    await button.click();
    await expect(form.getByLabel('Company / facility *')).toBeFocused();
    await expect(form.getByLabel('Email address *')).toHaveAccessibleDescription(/Enter a valid email address/);
    await expect(form.getByLabel('Phone number *')).toHaveAccessibleDescription(/Enter a valid phone number/);
    await form.getByLabel('Email address *').fill('still-invalid');
    await expect(form.getByLabel('Email address *')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.getByRole('status')).toBeEmpty();
    expect(context.pages()).toEqual([page]);
    expect(externalRequests.filter((url) => url.startsWith('mailto:'))).toEqual([]);

    await fillEnquiry(page);
    await expect(form.getByRole('alert')).toBeEmpty();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
  });
}

test('enquiry form opens WhatsApp with the full draft', async ({ page, context }) => {
  const form = await fillEnquiry(page);
  // Intercept wa.me so the test never hits the network.
  await context.route('https://wa.me/**', (r) => r.fulfill({ body: 'ok' }));
  const popupPromise = context.waitForEvent('page');
  await form.getByRole('button', { name: /Send via WhatsApp/ }).click();
  const popup = await popupPromise;
  await popup.waitForURL('https://wa.me/**');
  const url = new URL(popup.url());
  expect(url.hostname).toBe('wa.me');
  expect(url.pathname).toBe('/2348023722940');
  const text = url.searchParams.get('text') ?? '';
  expect(text).toContain('JABNET NIGERIA FRONTIER LTD — ENQUIRY');
  for (const value of [...Object.values(enquiryFields), service]) expect(text).toContain(value);
  await expect(form.getByRole('status')).toContainText('Send the prepared message in WhatsApp');
});

test('enquiry form opens a complete email draft', async ({ page, context }) => {
  const form = await fillEnquiry(page);
  const cdp = await context.newCDPSession(page);
  await cdp.send('Page.enable');
  const drafts: string[] = [];
  cdp.on('Page.frameRequestedNavigation', ({ url }) => {
    if (url.startsWith('mailto:')) drafts.push(url);
  });

  await form.getByRole('button', { name: 'Send by Email' }).click();
  await expect(form.getByRole('status')).toContainText('Send the prepared message from your email app');
  await expect.poll(() => drafts.length).toBe(1);
  const draft = new URL(drafts[0]);
  expect(draft.pathname).toBe('jabnetnigent@gmail.com');
  expect(draft.searchParams.get('subject')).toBe(`Enquiry: ${service}`);
  for (const value of [...Object.values(enquiryFields), service]) {
    expect(draft.searchParams.get('body')).toContain(value);
  }
});

test('footer has social icons with the correct links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const social = page.getByRole('list', { name: 'Social media' });
  await social.scrollIntoViewIfNeeded();
  await expect(social.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', 'https://www.instagram.com/jabnet_power/');
  await expect(social.getByRole('link', { name: /TikTok/ })).toHaveAttribute('href', /tiktok\.com\/@jabnetnigeria/);
  const fb = social.getByRole('link', { name: 'Facebook' });
  await expect(fb).toHaveAttribute('href', '#');
  await fb.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  const url = page.url();
  await fb.click(); // clickable placeholder: must not jump to top
  await expect(page).toHaveURL(url);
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

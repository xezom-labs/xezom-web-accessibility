// Browser regressions for the local pickup demo. Never contacts a service.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const pickup = pathToFileURL(resolve(__dirname, '../assets/pickup.html')).href;
const resize = (page, width) => page.setViewportSize({ width, height: 720 });

async function focusIs(page, selector) {
  const id = await page.evaluate(() => document.activeElement.outerHTML.split('>')[0]);
  assert.ok(await page.locator(selector + ':focus').count(), 'Expected ' + selector + ', found ' + id);
}

async function fits(page) {
  const overflow = await page.evaluate(() => {
    const elements = [document.documentElement, ...document.querySelectorAll('dialog[open], button, label, .error')];
    return elements.filter(el => el.scrollWidth > el.clientWidth + 1 && el.clientWidth)
      .map(el => el.id || el.tagName);
  });
  assert.deepEqual(overflow, [], 'Unexpected horizontal clipping');
}

async function navigation(page) {
  const key = k => page.keyboard.press(k);
  const toggle = page.getByRole('button', { name: 'Menu', exact: true });
  const links = page.locator('nav a');
  await page.goto(pickup);
  await key('Tab');
  await key('Tab');
  await focusIs(page, '#toggle');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  await key('Enter');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.getByRole('navigation').getByRole('link').count(), 3);
  for (const target of [toggle, ...await links.all()]) {
    const box = await target.boundingBox();
    assert.ok(box.width >= 24 && box.height >= 24);
  }
  const first = await links.first().boundingBox();
  const trigger = await toggle.boundingBox();
  assert.ok(first.y >= trigger.y + trigger.height + 7, 'Leave room for the first link’s focus ring');
  await key('Tab');
  await focusIs(page, '#links li:first-child a');
  await key('Escape');
  await focusIs(page, '#toggle');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await links.first().isVisible(), false);
  await key('Tab');
  await focusIs(page, '#show-help');
  await key('Shift+Tab');
  await resize(page, 1280);
  await toggle.waitFor({ state: 'hidden' });
  await focusIs(page, '#links li:first-child a');
  await resize(page, 320);
  await toggle.waitFor({ state: 'visible' });
  await focusIs(page, '#links li:first-child a');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await fits(page);
}

async function help(page) {
  const key = k => page.keyboard.press(k);
  await page.goto(pickup);
  await key('Tab');
  await key('Enter');
  await focusIs(page, '#main');
  await key('Tab');
  await focusIs(page, '#show-help');
  const dialog = page.getByRole('dialog', { name: 'Pickup instructions' });
  for (const dismiss of ['Escape', 'Enter']) {
    await key('Enter');
    await dialog.waitFor();
    await focusIs(page, 'dialog button');
    assert.equal(await dialog.evaluate(el => getComputedStyle(el).animationName), 'none');
    await fits(page);
    await key('Tab');
    assert.ok(await page.evaluate(() => !document.activeElement.closest('header, #pickup, #show-help, .skip')));
    await key('Shift+Tab');
    await focusIs(page, 'dialog button');
    await key(dismiss);
    await dialog.waitFor({ state: 'hidden' });
    await focusIs(page, '#show-help');
  }
}

async function recovery(page) {
  const key = k => page.keyboard.press(k);
  const name = page.getByRole('textbox', { name: 'Pickup name (required)' });
  const slot = page.getByRole('combobox', { name: 'Pickup time (required)' });
  const save = page.getByRole('button', { name: 'Save pickup' });
  const result = page.getByRole('status');
  const ready = () => page.locator('#save[aria-disabled="false"]').waitFor();
  // Count calls to the fixture operation without replacing the form behavior.
  await page.evaluate(() => {
    const original = window.demoPickup;
    window.calls = [];
    window.demoPickup = draft => {
      window.calls.push(draft.slot);
      return original(draft);
    };
  });
  await key('Tab');
  await focusIs(page, '#customer');
  await key('Enter');
  await focusIs(page, '#customer');
  assert.equal(await name.getAttribute('aria-invalid'), 'true');
  assert.equal(await slot.getAttribute('aria-describedby'), 'hint slot-error');
  await page.keyboard.type('Robin');
  assert.equal(await name.getAttribute('aria-invalid'), null);
  await key('Tab');
  await key('9');
  assert.equal(await slot.getAttribute('aria-describedby'), 'hint');
  await key('Tab');
  await focusIs(page, '#save');
  await key('Space');
  await key('Enter');
  assert.equal(await save.getAttribute('aria-disabled'), 'true');
  assert.match(await result.innerText(), /Saving/);
  await ready();
  await focusIs(page, '#slot');
  assert.equal(await name.inputValue(), 'Robin');
  assert.match(await page.locator('#slot-error').innerText(), /9 am is full/);
  assert.equal(await slot.getAttribute('aria-describedby'), 'hint slot-error');
  await fits(page);
  await key('1');
  assert.equal(await slot.inputValue(), '10 am');
  assert.equal(await slot.getAttribute('aria-invalid'), null);
  await key('Tab');
  await key('Enter');
  await result.filter({ hasText: 'Demo saved for Robin at 10 am.' }).waitFor();
  await focusIs(page, '#save');
  await key('Space');
  assert.equal(await save.getAttribute('aria-disabled'), 'true');
  assert.match(await result.innerText(), /Demo saved/);
  await slot.selectOption({ label: '11 am' });
  await save.click();
  await ready();
  assert.match(await result.innerText(), /Service unavailable/);
  assert.equal(await name.inputValue(), 'Robin');
  assert.equal(await slot.inputValue(), '11 am');
  await key('Enter');
  await result.filter({ hasText: 'Demo saved for Robin at 11 am.' }).waitFor();
  assert.deepEqual(await page.evaluate(() => window.calls), ['9 am', '10 am', '11 am', '11 am']);
  await fits(page);
}

async function run() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 720 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.route(/^https?:/, route => route.abort());
    await navigation(page);
    await help(page);
    await recovery(page);
    // A delayed field error must not steal focus from a different task.
    await page.locator('#slot').selectOption({ label: '9 am' });
    await page.locator('#save').click();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await focusIs(page, '#show-help');
    await page.getByRole('status').filter({ hasText: 'Check the pickup time' }).waitFor();
    await focusIs(page, '#show-help');
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    await fits(page);
    assert.deepEqual(errors, []);
    const plain = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
    await plain.goto(pickup);
    assert.equal(await plain.getByRole('navigation').getByRole('link').count(), 3);
    assert.ok(await plain.locator('#directions').isVisible());
    assert.ok(await plain.locator('#fallback').isVisible());
    assert.equal(await plain.getByRole('button').count(), 0);
    console.log('Pickup navigation, dialog, validation, retry, layout and fallback passed');
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });

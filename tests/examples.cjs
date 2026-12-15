// Run the shipped HTML directly. No fixture server or outbound requests needed.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

function luminance(rgb) {
  const channels = rgb.match(/\d+/g).map(Number);
  assert.equal(channels.length, 3, 'Only opaque sRGB colors are supported in this fixture');
  const [r, g, b] = channels.map(value => {
    const x = value / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b, minimum) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  assert.ok((high + 0.05) / (low + 0.05) >= minimum, a + ' against ' + b);
}

async function checkExample(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const key = k => page.keyboard.press(k);
  const role = (type, name) => page.getByRole(type, { name, exact: true });
  const tabTo = async (target, keyName = 'Tab') => {
    assert.equal(await target.count(), 1, 'Missing or ambiguous ' + target);
    await key(keyName);
    const style = await target.evaluate(el => {
      const css = getComputedStyle(el);
      return {
        active: document.activeElement === el,
        ring: css.outlineStyle, width: parseFloat(css.outlineWidth),
        outline: css.outlineColor, text: css.color, background: css.backgroundColor,
        surface: getComputedStyle(document.body).backgroundColor
      };
    });
    assert.ok(style.active, 'Unexpected focus for ' + target);
    assert.equal(style.ring, 'solid');
    assert.ok(style.width > 0);
    contrast(style.outline, style.surface, 3);
    contrast(style.text, style.background === 'rgba(0, 0, 0, 0)' ? style.surface : style.background, 4.5);
  };

  await page.goto(pathToFileURL(resolve(__dirname, '../assets/bakery.html')).href);
  for (const region of ['banner', 'navigation', 'main']) {
    assert.equal(await page.getByRole(region).count(), 1);
  }
  assert.deepEqual(await page.getByRole('heading').evaluateAll(nodes =>
    nodes.map(el => [el.tagName, el.textContent])), [
    ['H1', 'Fresh bread in Maple Hill'], ['H2', 'Opening hours'], ['H2', 'Today’s bread']
  ]);
  await tabTo(role('link', 'Opening hours'));
  await tabTo(role('link', 'Estimate bread prices'));
  await Promise.all([page.waitForURL('**/estimate.html'), key('Enter')]);
  await tabTo(role('link', 'Bakery hours and location'));
  const quantity = role('combobox', 'Number of loaves');
  await tabTo(quantity);
  assert.equal(await quantity.evaluate(el => el.labels[0].textContent), 'Number of loaves');
  await key('2');
  assert.equal(await quantity.inputValue(), '2');
  const calculate = role('button', 'Calculate price');
  await tabTo(calculate);
  assert.equal(await calculate.evaluate(el => el.tagName), 'BUTTON');
  await key('Space');
  const result = page.locator('output');
  assert.equal(await result.textContent(), 'Total for 2 loaves — $12');
  await tabTo(quantity, 'Shift+Tab');
  await key('1');
  assert.equal(await result.textContent(), '');
  await tabTo(calculate);
  await key('Enter');
  assert.equal(await result.textContent(), 'Total for 1 loaf — $6');
  // A visible label should activate the field as well as name it.
  const label = page.getByText('Number of loaves', { exact: true });
  await label.click();
  assert.ok(await quantity.evaluate(el => document.activeElement === el));
  // A stale aria-label can conceal the missing visible association.
  await label.evaluate(el => el.removeAttribute('for'));
  assert.equal(await quantity.count(), 0, 'Quantity name must come from its visible label');
  await label.evaluate(el => el.htmlFor = 'loaves');
  assert.equal(await quantity.count(), 1);
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [360, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      page.setDefaultTimeout(5000);
      await page.route(/^https?:/, route => route.abort());
      await checkExample(page);
      console.log('Chromium', browser.version(), width, 'px passed');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

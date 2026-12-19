"use strict";
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const playwright = require("playwright");
const fixture = require("./server.cjs");
const url = pathToFileURL(resolve(__dirname, "../assets/schedule.html")).href;

async function scan(page, state) {
  if (!(await page.evaluate(() => !!window.axe)))
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const { violations, incomplete } = await page.evaluate(async () => {
    const { violations, incomplete } = await axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }
    });
    const targets = rule => [rule.id, rule.nodes.map(node => node.target)];
    return { violations: violations.map(targets), incomplete: incomplete.map(targets) };
  });
  if (incomplete.length) console.log(state, "needs review", JSON.stringify(incomplete));
  assert.deepEqual(violations, [], state);
}

async function bakery(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
  for (const file of ["bakery.html", "estimate.html", "pickup.html", "schedule.html"]) {
    await page.goto(new URL(file, url).href);
    await page.addStyleTag({ content: `
      html { font-size: 200% }
      * { line-height: 1.5 !important; letter-spacing: .12em; word-spacing: .16em }
      p { margin-bottom: 2em }
    ` });
    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll("html, body, button, a, label, th, output, select")]
        .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
        .map(el => el.id || el.tagName));
    assert.deepEqual(clipped, [], file + " overflows with enlarged and spaced text");
  }
  await page.close();

  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(new URL("estimate.html", url).href);
  assert.equal(await plain.getByRole("button").count(), 0);
  assert.match(await plain.getByRole("main").innerText(), /4 loaves.*\$24/);
  await plain.close();
}

async function latePickup(browser) {
  const page = await browser.newPage();
  await page.goto(new URL("pickup.html", url).href);
  await page.locator("#customer").fill("Casey");
  await page.locator("#slot").selectOption({ label: "9 am" });
  await page.evaluate(() => {
    window.demoPickup = () => new Promise(resolve => {
      window.finish = () => resolve({ full: true });
    });
  });
  const save = page.getByRole("button", { name: "Save pickup" });
  await save.press("Enter");
  await page.locator("#show-help").focus();
  await save.focus();
  await page.evaluate(() => window.finish());
  await page.locator("#slot-error").waitFor({ state: "visible" });
  assert.equal(await page.evaluate(() => document.activeElement.id), "save");
  assert.match(await page.getByRole("status").innerText(), /Check the pickup time/);
  assert.equal(await page.locator("#slot").getAttribute("aria-describedby"), "hint slot-error");
  await scan(page, "delayed pickup error");
  await page.close();
}

async function schedule(browser, engine) {
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(url);
  assert.equal(await plain.locator("tbody tr").count(), 3);
  assert.ok(await plain.getByText(/step-free entrance/).isVisible());
  assert.equal(await plain.getByRole("button").count(), 0);
  await plain.close();

  const page = await browser.newPage();
  await page.goto(url);
  await scan(page, "classes");
  const focus = () => page.evaluate(() => document.activeElement.id);
  const press = key => page.keyboard.press(key);
  if (engine === "webkit") await page.locator("#classes").focus();
  else await press("Tab");
  assert.equal(await focus(), "classes");
  await press("ArrowRight");
  assert.equal(await focus(), "access");
  assert.equal(await page.getByRole("tab", { selected: true }).innerText(), "Classes");
  await press("Enter");
  assert.equal(await page.getByRole("tabpanel").getAttribute("id"), "visit");
  await scan(page, "access");
  await press("Home");
  await press("Space");
  if (engine === "chromium") {
    const session = await page.context().newCDPSession(page);
    const { nodes } = await session.send("Accessibility.getFullAXTree");
    const tab = nodes.find(n => n.role.value === "tab" && n.name.value === "Classes");
    assert.equal(tab.properties.find(p => p.name === "selected").value.value, true);
    await session.detach();
    await press("End");
    await press("Tab");
    assert.equal(await focus(), "schedule");
    await press("Shift+Tab");
    assert.equal(await focus(), "classes");
  }
  const sort = page.getByRole("button", { name: /Time/ });
  await sort.press("Enter");
  assert.equal(await page.locator("#sort").getAttribute("aria-sort"), "descending");
  const names = () => page.locator("tbody td:last-child").allTextContents();
  assert.deepEqual(await names(), ["Rye", "Brioche", "Sourdough"]);
  const input = page.getByRole("searchbox", { name: "Find a class" });
  await input.fill("zzz");
  assert.match(await page.getByRole("status").innerText(), /No classes/);
  await page.evaluate(() => {
    const lookup = window.findClasses;
    window.findClasses = term => term === "slow"
      ? new Promise((resolve, reject) => { window.late = () => reject(new Error("offline")); })
      : term === "old" ? new Promise(resolve => { window.late = () => resolve(lookup("rye")); })
      : lookup(term);
  });
  for (const term of ["old", "slow"]) {
    await input.fill(term);
    await input.fill("brio");
    await page.evaluate(() => window.late());
    assert.deepEqual(await names(), ["Brioche"]);
    assert.equal(await page.getByRole("status").innerText(), "Classes found: 1");
    assert.equal(await focus(), "query");
  }
  await input.fill("old");
  await page.getByRole("button", { name: "Clear" }).press("Enter");
  await page.evaluate(() => window.late());
  assert.equal((await names()).length, 3);
  await input.fill("slow");
  await page.evaluate(() => window.late());
  assert.match(await page.getByRole("status").innerText(), /Search failed/);
  await page.getByRole("button", { name: "Clear" }).press("Enter");
  assert.equal(await focus(), "query");
  assert.equal((await names()).length, 3);
  await scan(page, "sorted and cleared");
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addStyleTag({ content: "* { line-height:1.5!important;letter-spacing:.12em;word-spacing:.16em } p {margin-bottom:2em}" });
  await page.evaluate(() => {
    document.documentElement.dir = "rtl";
    document.querySelector("tbody td:last-child").textContent = "LongClassName".repeat(6);
  });
  if (engine === "chromium") await page.emulateMedia({ forcedColors: "active" });
  await page.locator("#classes").press("ArrowLeft");
  assert.equal(await focus(), "access");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  // A negative control confirms the scanner sees an unlabelled search box.
  await page.locator("label").evaluate(label => label.remove());
  assert.ok(await page.evaluate(async () =>
    (await axe.run(document, { runOnly: ["label"] })).violations.some(rule => rule.id === "label")));
  await page.close();
}

async function booking(browser, javaScriptEnabled) {
  const { server, saved } = fixture();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const page = await browser.newPage({ javaScriptEnabled });
  const submit = () => page.getByRole("button", { name: "Reserve" }).press("Enter");
  try {
    await page.goto(base);
    const name = 'Sam & "Lee" <test>';
    await page.getByLabel("Name", { exact: true }).fill(name);
    await Promise.all([page.waitForURL(base + "/book"), submit()]);
    assert.equal(saved.length, 0);
    assert.equal(await page.getByLabel("Name", { exact: true }).inputValue(), name);
    const field = page.getByLabel("Pickup time");
    assert.equal(await field.getAttribute("aria-invalid"), "true");
    assert.equal(await field.getAttribute("aria-describedby"), "error");
    assert.match(await page.locator("#error").innerText(), /Choose 10/);
    if (javaScriptEnabled) await scan(page, "rejected pickup");
    await field.selectOption("10");
    await Promise.all([page.waitForURL(base + "/receipt"), submit()]);
    assert.equal(await page.getByRole("heading").innerText(), "Pickup confirmed");
    await page.reload();
    const replay = await page.request.post(base + "/book", { form: { name, slot: "10" } });
    assert.equal(replay.url(), base + "/receipt");
    assert.deepEqual(saved, [{ name, slot: "10" }]);
  } finally {
    await page.close();
    server.close();
    server.closeAllConnections();
  }
}

(async () => {
  for (const engine of (process.argv.length > 2 ? process.argv.slice(2) : ["chromium"])) {
    const browser = await playwright[engine].launch();
    try {
      console.log(engine, browser.version(), process.platform);
      await bakery(browser);
      await latePickup(browser);
      await schedule(browser, engine);
      for (const enabled of [false, true]) await booking(browser, enabled);
      console.log("Reflow, schedule, late focus and booking recovery passed");
    } finally {
      await browser.close();
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

// Browser smoke test with all outside network blocked. Run: node tests/smoke.js (needs a global playwright)
'use strict';
const assert = require('assert');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');
const url = (f) => pathToFileURL(path.join(__dirname, '..', f)).href;

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const width of [375, 768, 1180]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.route(/^https?:/, (r) => r.abort());
    page.on('pageerror', (e) => errors.push(width + ': ' + e.message));
    page.on('dialog', (d) => d.accept());
    const noSideScroll = async (where) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), where + ' scrolls sideways at ' + width);
    const openAll = () => page.evaluate(() => document.querySelectorAll('.panel[data-collapsed=true] .panelHead').forEach((b) => b.click()));

    await page.goto(url('index.html'));
    await openAll();
    await noSideScroll('index');
    assert.strictEqual(await page.evaluate(() => BPApp.info().total), await page.evaluate(() => BP.scenarios.length));
    await page.click('[data-topic=manners]');
    await page.click('#scenarioList .item >> nth=0');
    await noSideScroll('scenario sheet');
    await page.click('#sheetClose');

    // A half-typed practice answer survives a redraw (a sync finishing).
    await page.click('#practiceStart');
    await page.fill('#practiceText', 'half an answer');
    await page.evaluate(() => BPApp.merge([], []));
    assert.strictEqual(await page.inputValue('#practiceText'), 'half an answer');
    await page.click('#practiceReveal');
    await page.click('[data-rate="2"]');
    assert.strictEqual(await page.evaluate(() => BPApp.info().practice), 1);

    // Own scenario: built, kept after reload, deleted, still deleted after reload.
    await page.fill('#ownTitle', 'Sample');
    await page.fill('#ownText', 'A sample situation.');
    await page.click('#ownForm button[type=submit]');
    await page.reload();
    assert.strictEqual(await page.evaluate(() => BPApp.info().own), 1);
    await openAll();
    await page.click('#ownList .item');
    await page.click('#ownDelete');
    await page.reload();
    assert.strictEqual(await page.evaluate(() => BPApp.info().own), 0);

    await page.click('#gear');
    await noSideScroll('settings');

    await page.goto(url('teaching.html'));
    assert.strictEqual(await page.locator('#teachList article').count(), await page.evaluate(() => BP.teach.length));
    assert.ok(!(await page.textContent('body')).includes('\\'), 'stray backslash on the manners page');
    await noSideScroll('teaching');
    await page.close();
  }
  await browser.close();
  assert.deepStrictEqual(errors, []);
  console.log('ok. smoke test at 375, 768 and 1180 px');
})().catch((e) => { console.error(e.message); process.exit(1); });

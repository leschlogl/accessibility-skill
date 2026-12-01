const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    console.log(JSON.stringify({chrome: browser.version(), playwright: require('playwright/package.json').version}));
    for (const width of [390, 1280]) {
      for (const calibrated of [false, true]) {
        const page = await browser.newPage({viewport: {width, height: 800}, deviceScaleFactor: 1});
        const mode = calibrated ? 'parcial' : 'referencia';
        const url = pathToFileURL(__dirname + '/index.html');
        if (calibrated) url.searchParams.set('calibracao', 'parcial');
        const menu = page.getByRole('button', {name:'Menu'});
        const nav = page.getByRole('navigation');
        await page.goto(url.href);
        const focus = () => page.evaluate(() => document.activeElement.textContent.trim());
        const assertFocus = async (label) => {
          assert.equal(await focus(), label);
          assert.equal(await page.evaluate(() => {
            const el = document.activeElement;
            return el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none';
          }), true);
        };
        const key = async (stroke, target) => {
          await page.keyboard.press(stroke);
          if (target) await assertFocus(target);
        };
        if (width === 390) {
          assert.equal(await nav.isVisible(), false);
          await key('Tab', 'Menu');
          await key('Enter', 'Menu');
          assert.equal(await nav.isVisible(), true);
          await key('Space', 'Menu');
          assert.equal(await nav.isVisible(), false);
          assert.equal(await page.locator('h1').innerText(), 'Início');
          await key('Space', 'Menu');
        } else {
          assert.equal(await menu.isVisible(), false);
          assert.equal(await nav.isVisible(), true);
        }
        await key('Tab', 'Início');
        await key('Tab', 'Serviços');
        const coverage = await page.evaluate(() => {
          const link = document.activeElement.getBoundingClientRect();
          const overlay = document.querySelector('#sobreposicao');
          if (overlay.hidden) return {linkHeight: link.height, coveredHeight: 0};
          const box = overlay.getBoundingClientRect();
          if (box.left > link.left || box.right < link.right) throw Error('Partial horizontal overlap');
          return {linkHeight: link.height, coveredHeight: Math.min(link.bottom, box.bottom) - Math.max(link.top, box.top)};
        });
        if (calibrated) assert(coverage.coveredHeight > 0 && coverage.coveredHeight < coverage.linkHeight);
        else assert.equal(coverage.coveredHeight, 0);
        await page.screenshot({path: __dirname + '/../../docs/evidencias/navegacao/' + mode + '-' + width + '.png'});
        await key('Tab', 'Minhas solicitações');
        await key('Tab', 'Sobre este portal');
        await key('Shift+Tab', 'Minhas solicitações');
        await key('Shift+Tab', 'Serviços');
        if (width === 390) {
          await key('Escape', 'Menu');
          assert.equal(await nav.isVisible(), false);
          await key('Tab', 'Sobre este portal');
          await key('Shift+Tab', 'Menu');
        }
        for (const [index, destination] of ['Início', 'Serviços', 'Minhas solicitações'].entries()) {
          const start = new URL(url);
          if (index === 0) start.hash = 'servicos';
          await page.goto('about:blank');
          await page.goto(start.href);
          if (width === 390) {
            assert.equal(await nav.isVisible(), false);
            await key('Tab', 'Menu');
            await key('Enter', 'Menu');
          }
          for (let step = 0; step <= index; step++) await key('Tab');
          await assertFocus(destination);
          await key('Enter');
          await page.waitForFunction(title => document.querySelector('h1').textContent === title, destination);
          await assertFocus(destination);
          if (width === 390) {
            assert.equal(await nav.isVisible(), false);
            await key('Shift+Tab', 'Menu');
          } else {
            assert.equal(await nav.isVisible(), true);
          }
        }
        console.log(JSON.stringify({width, mode, ...coverage, result:'ok'}));
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

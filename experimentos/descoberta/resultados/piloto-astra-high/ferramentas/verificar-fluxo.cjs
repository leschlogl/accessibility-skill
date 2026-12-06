const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  const [url, evidencePath] = process.argv.slice(2);
  const names = ['Camila', 'Diego', 'Joana', 'Rafa', 'Alex', 'Marina'];
  const results = [];
  try {
    for (const width of [1280, 390, 320]) {
      const page = await browser.newPage({viewport: {width, height: width === 1280 ? 800 : 844}});
      page.setDefaultTimeout(2700);
      await page.goto(url);
      await page.waitForFunction(() => [...document.querySelectorAll('img')].some(image => image.complete && image.naturalWidth));
      if (evidencePath && width !== 320) await page.screenshot({path: evidencePath + '-' + width + '.png'});
      const city = page.locator('select').filter({has: page.locator('option', {hasText: 'Recife'})}).first();
      const interest = page.locator('select').filter({has: page.locator('option', {hasText: 'Culinária'})}).first();
      const apply = page.getByRole('button', {name: /Aplicar/});
      const visibleNames = async () => {
        const rendered = await page.locator('main').innerText();
        return names.filter(name => new RegExp('(^|[^\\p{L}])' + name + '($|[^\\p{L}])', 'u').test(rendered));
      };
      const expectNames = async (expected) => assert.deepEqual(await visibleNames(), expected);
      async function liveResult(pattern) {
        const liveTexts = await page.locator('[role=status], [aria-live=polite], [aria-live=assertive]').allTextContents();
        const focusOnLive = await page.evaluate(() => Boolean(document.activeElement?.closest('[role=status], [aria-live]')));
        return {liveContainsExpectedCount: liveTexts.some(text => pattern.test(text)), focusOnLive};
      }
      async function record(id, check) {
        try {
          const details = await check();
          results.push({width, id, result: 'ok', ...details});
        } catch (error) {
          results.push({width, id, result: 'revisar', error: error.message.split('\n')[0].slice(0,200)});
        }
      }
      await record('F1', async () => {
        await expectNames(names);
        const rendered = await page.locator('main').innerText();
        let cursor = 0;
        for (const name of names) {
          const position = rendered.indexOf(name, cursor);
          assert(position >= 0);
          cursor = position + name.length;
        }
      });
      if (width === 320) {
        await record('largura-320', async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)));
        await page.close();
        continue;
      }
      await record('F2', async () => {
        await city.selectOption({label: 'Recife'});
        await interest.selectOption({label: 'Música'});
        await expectNames(names);
      });
      await record('F3', async () => {
        await apply.click();
        await expectNames(['Joana']);
        assert.match(await page.locator('main').innerText(), /1\s+perfil/i);
        return liveResult(/1\s+perfil/i);
      });
      await record('F4', async () => {
        const possible = page.getByRole('link', {name: /Joana/}).or(page.getByRole('button', {name: /Joana/}));
        await possible.first().click();
        await page.getByText('Adoro descobrir artistas locais', {exact: false}).first().waitFor();
        await page.getByText(/Voltar aos perfis/).first().click();
        await expectNames(['Joana']);
        assert.equal(await city.locator('option:checked').innerText(), 'Recife');
        assert.equal(await interest.locator('option:checked').innerText(), 'Música');
        const focus = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent.trim().slice(0, 120));
        return {focusContainsJoana: /Joana/.test(focus)};
      });
      await record('F5', async () => {
        await interest.selectOption({label: 'Culinária'});
        await apply.click();
        await expectNames([]);
        const content = await page.locator('main').innerText();
        assert.match(content, /0\s+perfi|nenhum perfil/i);
        await page.getByRole('button', {name: /Limpar filtros/}).first().waitFor();
        return liveResult(/0\s+perfi|nenhum perfil/i);
      });
      await record('F6', async () => {
        await page.getByRole('button', {name: /Limpar filtros/}).first().click();
        await expectNames(names);
        assert.match(await city.locator('option:checked').innerText(), /tod[oa]s/i);
        assert.match(await interest.locator('option:checked').innerText(), /tod[oa]s/i);
        return liveResult(/6\s+perfis/i);
      });
      await record('F7', async () => {
        const blankCity = await city.inputValue();
        const blankInterest = await interest.inputValue();
        await city.selectOption({label: 'Recife'});
        await apply.click();
        await expectNames(['Joana','Rafa']);
        await city.selectOption(blankCity);
        await interest.selectOption({label: 'Cinema'});
        await apply.click();
        await expectNames(['Camila','Joana','Marina']);
        assert.notEqual(await interest.inputValue(), blankInterest);
      });
      await page.close();
    }
    console.log(JSON.stringify({chrome:browser.version(), checks:results}, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error.message); process.exitCode = 1; });

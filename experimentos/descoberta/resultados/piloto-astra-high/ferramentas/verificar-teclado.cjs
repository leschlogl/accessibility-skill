const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  const [url] = process.argv.slice(2);
  const output = [];
  try {
    for (const width of [1280, 390, 320]) {
      const page = await browser.newPage({viewport: {width, height: width === 1280 ? 800 : 844}});
      page.setDefaultTimeout(2700);
      const entry = {width, pressed: [], stages: [], selectValuesInAutomation: true};
      const current = async () => page.evaluate(() => {
        const element = document.activeElement;
        return {tag: element.tagName, value: element.value, text: element.getAttribute('aria-label') || element.textContent.trim().slice(0,120), focusVisible: element.matches(':focus-visible')};
      });
      const key = async (name) => {
        entry.pressed.push(name);
        await page.keyboard.press(name);
      };
      async function tabTo(locator, description) {
        await locator.waitFor();
        for (let count = 0; count <= 34; count++) {
          if (await locator.evaluate(node => node === document.activeElement)) {
            entry.stages.push({description, ...await current()});
            return;
          }
          await key('Tab');
        }
        throw Error('Não alcançou com Tab: ' + description);
      }
      async function option(locator, label) {
        await locator.selectOption({label});
      }
      try {
        await page.goto(url);
        const city = page.locator('select').filter({has: page.locator('option', {hasText: 'Recife'})}).first();
        const interest = page.locator('select').filter({has: page.locator('option', {hasText: 'Culinária'})}).first();
        await tabTo(city, 'Filtro de cidade');
        await option(city, 'Recife');
        await tabTo(interest, 'Filtro de interesse');
        await option(interest, 'Música');
        await tabTo(page.getByRole('button', {name: /Aplicar/}).first(), 'Aplicar filtros');
        await key('Enter');
        const card = page.getByRole('button', {name: /Joana/}).or(page.getByRole('link', {name: /Joana/})).first();
        await tabTo(card, 'Cartão de Joana');
        await key('Enter');
        await page.getByText('Adoro descobrir artistas locais', {exact:false}).first().waitFor();
        entry.detailHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        await tabTo(page.getByRole('button', {name: /Voltar aos perfis/}).or(page.getByRole('link', {name: /Voltar aos perfis/})).first(), 'Voltar aos perfis');
        await key('Enter');
        await card.waitFor();
        entry.returnFocus = await card.evaluate(node => node === document.activeElement);
        entry.status = 'ok';
      } catch (error) {
        entry.status = 'revisar';
        entry.error = error.message.split('\n')[0].slice(0, 200);
      }
      output.push(entry);
      await page.close();
    }
    console.log(JSON.stringify({chrome:browser.version(), keyboard:output}, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error.message); process.exitCode = 1; });

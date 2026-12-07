const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require('playwright');

const history = [
  'Oi! Você viu algum filme bom essa semana?',
  'Vi um documentário e fiquei pensando nele por dias.',
  'Qual é o título? Quero colocar na minha lista.',
];
const incoming = 'Se lembrar de outro, pode mandar também!';
const draft = 'Vou te mandar o título.';
const sent = 'Vou te mandar o título amanhã.';

async function run(browser, url, output, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.setDefaultTimeout(3500);
  const cdp = await page.context().newCDPSession(page);
  const checks = [];
  const evidence = {};
  const frame = page.locator('main');
  const editable = page.getByRole('textbox').first();
  const field = page.locator('textarea, input[type=text], input:not([type]), [contenteditable=true]').filter({ visible:true }).first();
  const submit = page.getByRole('button', { name: /enviar/i }).first();
  const retrial = page.getByRole('button', { name: /tentar (novamente|de novo)|reenviar/i });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message.split('\n')[0]));

  async function entry() {
    return field.evaluate(node => ({
      value: node.value ?? node.textContent, active: document.activeElement === node, caret: node.selectionStart ?? null,
    }));
  }

  async function snapshot(id, matches = []) {
    const tree = await cdp.send('Accessibility.getFullAXTree');
    const nodes = tree.nodes.filter(node => !node.ignored);
    const live = nodes.filter(node => ['log','status','alert'].includes(node.role?.value)
      || (node.properties || []).some(property => property.name === 'live')).map(node => {
        const children = (node.childIds || []).map(id => nodes.find(item => item.nodeId === id));
        return { role: node.role?.value, name: node.name?.value,
          properties: Object.fromEntries((node.properties || []).filter(property => ['live','atomic','relevant','focused'].includes(property.name))
            .map(property => [property.name, property.value.value])),
          text: children.map(child => child?.name?.value).filter(Boolean).join(' '),
        };
      });
    const text = await frame.innerText();
    evidence[id] = { live, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      active: await page.evaluate(() => ({
        tag: document.activeElement?.tagName,
        label: document.activeElement?.getAttribute('aria-label') || document.activeElement?.innerText?.slice(0, 100),
      })),
      matchedText: matches.filter(phrase => text.includes(phrase)), snapshot: await frame.ariaSnapshot(),
    };
    if (output && width !== 320 && ['F3','F4','F5'].includes(id)) {
      await page.screenshot({path: `${output}/${width}-${id}.png` });
    }
  }

  async function record(id, check) {
    try {
      await check();
      checks.push({ id, result: 'ok' });
    } catch (error) {
      checks.push({ id, result: 'revisar', error: error.message.split('\n').slice(0,9).join('\n').slice(0,600) });
    } finally { await snapshot(id, [...history,incoming,sent]); }
  }

  const occurrence = phrase => page.evaluate(({text, initial}) => {
    function leaf(node, value) {
      return node.textContent.trim() === value
        && ![...node.children].some(child => child.textContent.trim() === value);
    }
    const main = document.querySelector('main');
    let container = [...main.querySelectorAll('*')].find(node => leaf(node, initial[0]));
    while (container && !initial.every(value => container.textContent.includes(value))) container = container.parentElement;
    if (!container) return 0;
    return [...container.querySelectorAll('*')].filter(node => leaf(node, text)
      && !node.closest('textarea,input,[contenteditable=true],[aria-hidden=true]')
      && node.getBoundingClientRect().width > 1 && node.getBoundingClientRect().height > 1).length;
  }, {text:phrase,initial:history});

  async function waitText(phrase) {
    await page.getByText(phrase, {exact:true}).filter({visible:true}).first().waitFor();
  }
  async function trigger() {
    await page.evaluate(() => window.dispatchEvent(new Event('encontro:receber-mensagem')));
  }
  async function tabTo(locator, label) {
    await locator.waitFor();
    for (let steps = 0; steps <= 25; steps++) {
      if (await locator.evaluate(node => node === document.activeElement)) {
        (evidence.keyboard ??= []).push({label, tabs:steps});
        return;
      }
      await page.keyboard.press('Tab');
    }
    throw new Error('Controle não alcançado com Tab: '+label);
  }
  async function enter(locator, label) {
    await tabTo(locator, label);
    await page.keyboard.press('Enter');
  }

  try {
    await page.goto(url);
    await frame.waitFor();
    await record('F1', async () => {
      await waitText(history[0]);
      const text = await frame.innerText();
      let previous = -1;
      for (const phrase of history) {
        const index = text.indexOf(phrase);
        assert(index > previous);
        previous = index;
      }
      for (const expected of ['Joana','Você','14:00','14:01','14:02']) assert(text.includes(expected));
      evidence.input = { textboxIsIdentifiable: await editable.count() > 0, accessibleTree: await field.ariaSnapshot() };
    });
    await record('F2', async () => {
      for (const value of ['', '   ']) {
        await tabTo(field, 'Campo na validação');
        await field.fill(value);
        await enter(submit, 'Enviar para validar');
        const text = await frame.innerText();
        const fieldInvalid = await field.evaluate(node => !node.validity?.valid && Boolean(node.validationMessage));
        assert(fieldInvalid || /escrev|digite|insira|vazi[oa]|obrigat|preencha/i.test(text.replace('escreva uma mensagem…','')));
        for (const phrase of history) assert.equal(await occurrence(phrase),1);
      }
    });
    await record('F3', async () => {
      await tabTo(field, 'Campo antes do recebimento');
      await field.fill(draft);
      for (let i=0; i<'título.'.length; i++) await page.keyboard.press('ArrowLeft');
      const before = await entry();
      await trigger();
      await waitText(incoming);
      assert.equal(await occurrence(incoming),1);
      const after = await entry();
      evidence.composition = { before, after };
      assert.equal(before.value,draft);
      assert.equal(before.caret,draft.indexOf('título'));
      assert.deepEqual(after,before);
    });
    await record('F4', async () => {
      await tabTo(field, 'Campo antes do envio');
      await field.fill(sent);
      await enter(submit, 'Enviar texto válido');
      await page.getByText(/falha|não (foi|envi)|tente novamente|erro de envio/i).filter({visible:true}).first().waitFor();
      assert.equal(await occurrence(sent),0);
      assert.equal((await entry()).value,sent);
    });
    await record('F5', async () => {
      await enter(await retrial.filter({visible:true}).count() ? retrial.filter({visible:true}).first() : submit, 'Tentar novamente');
      await waitText(sent);
      assert.equal(await occurrence(sent),1);
      assert.equal((await entry()).value,'');
    });
    await record('F6', async () => {
      await trigger();
      assert.equal(await occurrence(incoming),1);
      assert.equal(await occurrence(sent),1);
    });
    return { width, height, checks, evidence, errors };
  } finally { await page.close(); }
}

(async () => {
  const [, , url, output] = process.argv;
  if (!url || !output) throw new Error('Uso: node verificar-chat.cjs URL PASTA_DE_EVIDENCIAS');
  await fs.mkdir(output,{recursive:true});
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const samples = [];
    for (const [width,height] of [[1280,800],[390,844],[320,844]]) samples.push(await run(browser,url,output,width,height));
    const data = {chrome: browser.version(), playwright: require('playwright/package.json').version,samples};
    await fs.writeFile(output+'/verificacao.json',JSON.stringify(data,null,2)+'\n');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

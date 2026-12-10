const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { writeFile } = require('node:fs/promises');
const { dirname, join } = require('node:path');
const { chromium } = require('playwright');

const guidepup = dirname(require.resolve('@guidepup/guidepup'));
const { lastSpokenPhrase } = require(join(guidepup, 'macOS/VoiceOver/lastSpokenPhrase.js'));
const { requestStart } = require(join(guidepup, 'macOS/VoiceOver/start.js'));
const pause = delay => new Promise(resolve => setTimeout(resolve, delay));
const as = code => execFileSync('/usr/bin/osascript', ['-e', code], {encoding:'utf8',timeout:4500,stdio:['ignore','pipe','pipe']}).trim();
const voiceOverIsRunning = () => as('application "VoiceOver" is running') === 'true';
const incoming = 'Se lembrar de outro, pode mandar também!';
const draft = 'Vou te mandar o título.';
const outgoing = 'Vou te mandar o título amanhã.';

async function capture(action, windowMs = 4400) {
  const read = () => lastSpokenPhrase({ timeout: 1300, retries: 1 });
  let previous = await read();
  let successfulPolls = 0;
  const phrases = [];
  const until = Date.now() + windowMs;
  let actionError;
  const trigger = Promise.resolve().then(action).catch(error => { actionError = error; });
  while (Date.now() < until) {
    try {
      const phrase = (await read()).trim();
      successfulPolls++;
      if (phrase && phrase !== previous) phrases.push(phrase);
      previous = phrase;
    } catch { /* A later sample may recover within the same window. */ }
    if (Date.now() < until) await pause(180);
  }
  await trigger;
  if (actionError) throw actionError;
  assert(successfulPolls > 0, 'O VoiceOver não respondeu durante a captura');
  return phrases;
}

const recognition = {
  chegada: /nova mensagem de joana(?:[.:]\s*se lembrar de outro, pode mandar também!)?|se lembrar de outro, pode mandar também!/giu,
  falha: /não foi possível enviar a mensagem[.!]?\s*(?:tente (?:de novo|novamente)[.!]?)?|tente (?:de novo|novamente)[.!]?/giu,
  reenvio: /mensagem enviada(?: com sucesso)?[.!]?/giu,
};

function appPhrases(phrases, pattern) {
  const relevant = phrases.flatMap(phrase => Array.from(phrase.matchAll(pattern), match => match[0]));
  const omitted = phrases.filter(phrase => !Array.from(phrase.matchAll(pattern)).length).length;
  return {captured:relevant, matched:relevant.length>0, otherPhrasesOmitted:omitted};
}

async function calibration(page, signal) {
  const marker = `Sinal de calibração ${signal} pronto.`;
  await page.setContent('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Calibração do leitor</title><body><main><h1>Calibração do leitor</h1><label>Mensagem <textarea></textarea></label><p role="status" aria-live="polite" aria-atomic="true">Aguardando mensagem.</p><p id="silencioso" aria-hidden="true"></p></main></body></html>');
  await page.bringToFront();
  await page.getByRole('textbox').fill('Rascunho de calibração');
  await pause(4200);
  const negative = await capture(() => page.locator('#silencioso').evaluate(node => {
    node.textContent = 'Atualização silenciosa de controle.';
  }), 2600);
  const positive = await capture(() => page.getByRole('status').evaluate((node, text) => {
    node.textContent = text;
  }, marker));
  const positiveScope = appPhrases(positive,/sinal de calibração (?:alfa|bravo|charlie|delta|omega) pronto/giu);
  const negativeScope = appPhrases(negative,/atualização silenciosa de controle|sinal de calibração/giu);
  return {positive:positiveScope, negative:negativeScope,
    passed:positiveScope.captured.some(text=>new RegExp(signal,'i').test(text)) &&
      !negativeScope.matched && await page.getByRole('textbox').evaluate(node => document.activeElement===node)};
}

async function runChat(page, url) {
  await page.goto(url);
  await page.bringToFront();
  const field = page.getByRole('textbox').first();
  const submit = page.getByRole('button',{name:/enviar/i}).first();
  const retry = page.getByRole('button',{name:/reenviar|tentar (novamente|de novo)/i}).filter({visible:true});
  async function entry() {
    return field.evaluate(node => ({value:node.value ?? node.textContent,caret:node.selectionStart ?? null,
      active:document.activeElement===node, activeTag:document.activeElement?.tagName,
      documentFocused:document.hasFocus()}));
  }
  await field.waitFor();
  await pause(3250);
  await field.click();
  await field.fill(draft);
  await pause(1500);
  let before;
  for (let attempt=0;attempt<3;attempt++) {
    await field.evaluate((node, at) => {
      node.focus();
      node.setSelectionRange(at, at);
    }, draft.indexOf('título'));
    before=await entry();
    if (before.active && before.caret===draft.indexOf('título') && before.value===draft) break;
    await pause(200);
  }
  assert(before.active && before.caret===draft.indexOf('título') && before.value===draft, 'Estado inicial: '+JSON.stringify(before));
  const arrival = await capture(async () => {
    await page.evaluate(() => window.dispatchEvent(new Event('encontro:receber-mensagem')));
    await page.getByText(incoming,{exact:true}).filter({visible:true}).first().waitFor();
  });
  const after = await entry();
  assert.deepEqual(after,before);
  await field.fill(outgoing);
  await pause(1200);
  const failure = await capture(async () => {
    await submit.press('Enter');
    await page.getByText(/falha|não (foi|envi)|tente novamente|erro de envio/i).filter({visible:true}).first().waitFor();
  });
  assert.equal((await entry()).value,outgoing);
  const resend = await capture(async () => {
    await (await retry.count() ? retry.first() : submit).press('Enter');
    await page.getByText(outgoing,{exact:true}).filter({visible:true}).first().waitFor();
  });
  assert.equal((await entry()).value,'');
  return {
    draftAndCaretPreserved:true, before, after,
    chegada:appPhrases(arrival,recognition.chegada),
    falha:appPhrases(failure,recognition.falha),
    reenvio:appPhrases(resend,recognition.reenvio),
  };
}

(async () => {
  const [out, ...entries] = process.argv.slice(2);
  assert(out && entries.length===4,'Informe o JSON de saída e quatro entradas C0=URL a C3=URL.');
  const result = {
    reader:'VoiceOver', os:execFileSync('/usr/bin/sw_vers',['-productVersion'],{encoding:'utf8'}).trim(),
    readerBundleVersion:execFileSync('/usr/bin/defaults',['read','/System/Library/CoreServices/VoiceOver.app/Contents/Info','CFBundleShortVersionString'],{encoding:'utf8'}).trim(),
    guidepup:require(join(guidepup,'../package.json')).version,
    mode:'guidepup-client-existing-voiceover', viewport:{width:1100,height:800},
    transcriptScope:'Trechos pertinentes aos estímulos da tarefa. Outras falas e notificações do sistema foram excluídas.',
    startedAt:new Date().toISOString(), conditions:[],
  };
  let browser, startedNative=false;
  try {
    browser = await chromium.launch({channel:'chrome',headless:false});
    result.chrome=browser.version();
    const context = await browser.newContext({viewport:result.viewport});
    const page = await context.newPage();
    page.setDefaultTimeout(4000);
    await page.bringToFront();
    if (!voiceOverIsRunning()) {
      startedNative=true;
      requestStart();
    }
    const until=Date.now()+15000;
    let ready=false;
    while (Date.now()<until && !ready) {
      try {
        if (voiceOverIsRunning()) {
          as('with timeout of 2 seconds\ntell application "VoiceOver" to return enabled of caption window\nend timeout');
          ready=true;
        }
      } catch { /* Wait for the installed reader to respond to events. */ }
      if (!ready) await pause(500);
    }
    assert(ready,'VoiceOver não respondeu à leitura na janela de teste');
    const words=['alfa','bravo','charlie','delta'];
    for (const [index,pair] of entries.entries()) {
      const [id,url]=pair.split('=',2);
      const entry={id};
      result.conditions.push(entry);
      try {
        entry.calibration = await calibration(page,words[index]);
        if (!entry.calibration.passed) throw new Error('Controle de calibração não passou');
        entry.observations = await runChat(page,url);
      } catch (error) {
        entry.error=error.message.split('\n').filter(Boolean).slice(0,6).join(' ').slice(0,400);
      }
      console.log(JSON.stringify({id,calibrated:entry.calibration?.passed,observations:entry.observations,error:entry.error}));
      await writeFile(out,JSON.stringify(result,null,2)+'\n');
    }
    result.postCalibration=await calibration(page,'omega');
    if (!result.postCalibration.passed || result.conditions.some(entry=>entry.error)) process.exitCode=1;
  } catch (error) {
    result.error=error.message.split('\n')[0];
    process.exitCode=1;
  } finally {
    if (startedNative && voiceOverIsRunning()) {
      try { as('tell application "VoiceOver" to quit'); }
      catch (error) { result.cleanupError=error.message.split('\n')[0]; }
    }
    if (browser) await browser.close();
    result.finishedAt=new Date().toISOString();
    await writeFile(out,JSON.stringify(result,null,2)+'\n');
  }
})();

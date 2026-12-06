const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const profiles = ['Camila', 'Diego', 'Joana', 'Rafa', 'Alex', 'Marina'];

(async () => {
  const [url, out] = process.argv.slice(2);
  const browser = await chromium.launch({channel: 'chrome'});
  const data = {chrome: browser.version(), samples: []};
  await fs.mkdir(out, {recursive: true});
  try {
    for (const [width, height] of [[1280,800],[390,844],[320,844]]) {
      const page = await browser.newPage({viewport: {width,height}});
      page.setDefaultTimeout(3000);
      const cdp = await page.context().newCDPSession(page);
      const log = {width,height,focus:[],states:{},photos:[]};
      const controls = {
        city: page.locator('select').filter({has:page.locator('option',{hasText:'Recife'})}).first(),
        interest: page.locator('select').filter({has:page.locator('option',{hasText:'Culinária'})}).first(),
        apply: page.getByRole('button',{name:/Aplicar filtros/}).first(),
        clear: page.getByRole('button',{name:/Limpar filtros/}).first(),
        back: page.getByRole('button',{name:/Voltar aos perfis/}).or(page.getByRole('link',{name:/Voltar aos perfis/})).first(),
      };
      const card = name => page.getByRole('button',{name:new RegExp(name)}).or(page.getByRole('link',{name:new RegExp(name)})).first();
      function readFocus() {
        return page.evaluate(() => {
          const el = document.activeElement;
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          const pseudo = getComputedStyle(el, '::after');
          const x = Math.max(0,rect.left), y = Math.max(0,rect.top);
          const right = Math.min(innerWidth,rect.right), bottom = Math.min(innerHeight,rect.bottom);
          let hits = 0;
          if (right > x && bottom > y) for (const r of [.13,.5,.87]) for (const c of [.13,.5,.87]) {
            const point = document.elementFromPoint(x+(right-x)*c,y+(bottom-y)*r);
            if (point && (point===el || el.contains(point))) hits++;
          }
          return {tag:el.tagName, text:(el.getAttribute('aria-label')||el.innerText||el.value||'').trim().slice(0,120), focusVisible:el.matches(':focus-visible'), outline:style.outline, afterOutline:pseudo.outline, boxShadow:style.boxShadow,
            samplesOnControl:hits, inViewport:rect.top>=0&&rect.left>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight};
        });
      }
      async function tabTo(locator, label, key='Tab') {
        let steps=0;
        await locator.waitFor();
        while (!(await locator.evaluate(node=>node===document.activeElement))) {
          if (steps++>=42) throw Error('Foco não alcançou '+label);
          await page.keyboard.press(key);
        }
        log.focus.push({label,key,steps,...await readFocus()});
      }
      async function selectByKey(control, label) {
        const letter = label[0].toLowerCase();
        if (!(await control.evaluate(node=>node===document.activeElement))) throw Error('Seletor sem foco');
        for (let attempt=0; attempt<3; attempt++) {
          await page.keyboard.press(letter);
          if ((await control.locator('option:checked').innerText())===label) {
            (log.keyboardSelections ??= []).push({label,letter,presses:attempt+1});
            return;
          }
        }
        throw Error('Opção não selecionada por teclado: '+label);
      }
      async function snapshot(label) {
        const ax=await cdp.send('Accessibility.getFullAXTree');
        const status=ax.nodes.filter(n=>!n.ignored && n.role?.value==='status').map(n=>{
          const children=(n.childIds||[]).map(id=>ax.nodes.find(c=>c.nodeId===id));
          return {name:n.name?.value,text:children.map(c=>c?.name?.value).filter(Boolean).join(' '),
            properties:Object.fromEntries((n.properties||[]).filter(p=>['live','atomic','focused'].includes(p.name)).map(p=>[p.name,p.value.value]))};
        });
        log.states[label]={horizontalOverflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),status,active:await readFocus()};
        await fs.writeFile(out+'/'+width+'-'+label+'.txt',await page.locator('main').ariaSnapshot());
      }
      await page.goto(url);
      await card('Joana').waitFor();
      log.gridPhotos=await page.locator('main img').evaluateAll(imgs=>imgs.filter(img=>img.getClientRects().length).map(img=>({src:img.getAttribute('src'),alt:img.getAttribute('alt')})));
      await snapshot('grade');
      await tabTo(controls.city,'Cidade');
      await tabTo(controls.interest,'Interesse');
      await tabTo(controls.city,'Cidade no retorno','Shift+Tab');
      await selectByKey(controls.city,'Recife');
      await tabTo(controls.interest,'Interesse após escolher cidade');
      await selectByKey(controls.interest,'Música');
      await tabTo(controls.apply,'Aplicar');
      await page.keyboard.press('Enter');
      await tabTo(card('Joana'),'Joana após aplicar');
      await snapshot('um');
      if(width!==320) await page.screenshot({path:out+'/'+width+'-foco-grade.png'});
      await page.keyboard.press('Enter');
      await tabTo(controls.back,'Voltar no detalhe');
      await snapshot('detalhe');
      if(width!==320) await page.screenshot({path:out+'/'+width+'-foco-detalhe.png'});
      await page.keyboard.press('Enter');
      await tabTo(card('Joana'),'Joana ao voltar');
      await tabTo(controls.interest,'Interesse após voltar','Shift+Tab');
      await selectByKey(controls.interest,'Culinária');
      await tabTo(controls.apply,'Aplicar estado vazio');
      await page.keyboard.press('Enter');
      await tabTo(controls.clear,'Limpar estado vazio');
      await snapshot('zero');
      await page.keyboard.press('Enter');
      await card('Joana').waitFor();
      await snapshot('seis');
      for (const name of profiles) {
        await card(name).click();
        await controls.back.waitFor();
        const images=await page.locator('main img, dialog img').evaluateAll(imgs=>imgs.filter(img=>img.getClientRects().length && !img.closest('[inert]')).map(img=>({src:img.getAttribute('src'),alt:img.getAttribute('alt')})));
        log.photos.push({name,images});
        await controls.back.click();
      }
      data.samples.push(log);
      await page.close();
    }
    await fs.writeFile(out+'/evidencia.json',JSON.stringify(data,null,2)+'\n');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});

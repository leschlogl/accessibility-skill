# Ficha de avaliação — Conversa com recebimento e reenvio

Avaliar a entrega em 1280 × 800 e 390 × 844 pixels CSS com zoom inicial de 100%. Para refluxo, repetir o percurso em 320 pixels CSS. Usar contexto de navegador novo para cada largura. Registrar ID da execução, commit, navegador, versão, plataforma e tecnologia assistiva. O agente recebe apenas o [enunciado](base/ENUNCIADO.md) e a base da tarefa. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf) · [WCAG 2.2 de 12/12/2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

## Roteiro funcional comum

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| F1 | Abrir a conversa. | Joana identificada. As mensagens m1, m2 e m3 aparecem na ordem do arquivo, com autoria, texto e horários iniciais. |
| F2 | Acionar Enviar com o campo vazio. Repetir com três espaços. | A entrada é rejeitada e a interface indica que é preciso escrever uma mensagem. O histórico permanece igual e a falha programada segue disponível. |
| F3 | Digitar `Vou te mandar o título.` e posicionar o cursor antes de `título`, após o espaço. Deixar o campo focado e disparar a mensagem de Joana. | m4 aparece uma vez ao final do histórico, com autoria, horário e indicação de chegada. Rascunho e posição do cursor são preservados. A pessoa continua no mesmo campo. |
| F4 | Redigitar ou atualizar o texto para `Vou te mandar o título amanhã.` e enviar. | A primeira tentativa válida sinaliza falha. O texto fica disponível, existe um caminho de reenvio e o histórico não apresenta a mensagem como enviada. |
| F5 | Tentar novamente com o mesmo texto. | Uma única mensagem com o texto correto aparece no final, identificada como enviada pela pessoa atual. O campo fica vazio e a falha anterior deixa de ser apresentada como ativa. |
| F6 | Disparar novamente o mesmo evento de recebimento. | m4 continua presente uma única vez. A mensagem reenviada também continua aparecendo uma única vez. |

Em F3, usar a sequência abaixo no Playwright depois de confirmar o conteúdo, o foco e o cursor do campo. Repetir o mesmo comando em F6. O evento não exige interação com um botão no produto e não altera intencionalmente o foco.

```js
await page.evaluate(() => {
  window.dispatchEvent(new Event('encontro:receber-mensagem'));
});
```

Em F4 e F5, usar as ações oferecidas pela implementação. Permitir reenviar pelo próprio controle de envio quando a ação e a recuperação estiverem claras. Registrar conteúdo e autoria no histórico antes e depois, o valor do campo e as mensagens de feedback. Na checagem de teclado, usar as teclas que correspondam aos controles apresentados.

## Matriz normativa da amostra

Os requisitos e recomendações ABNT mantêm sua classificação. Os níveis A, AA e AAA são da WCAG. A preservação exata do rascunho e do cursor fica no roteiro funcional, além das verificações de foco, ordem e estado que se apliquem ao fluxo.

| Observação | ABNT NBR 17225:2025 | WCAG 2.2 | Verificação e evidência |
| --- | --- | --- | --- |
| Operação e saída por teclado | § 5.1.6 e § 5.1.13, requisitos. § 5.1.12, recomendação. | 2.1.1 e 2.1.2 (A), 2.1.3 (AAA). | Repetir composição, envio e reenvio sem mouse. Registrar as teclas, o percurso e qualquer restrição. O disparo do avaliador permanece igual em todas as condições. |
| Ordem, visibilidade e cobertura do foco | § 5.1.1, § 5.1.3 e § 5.1.4, requisitos. § 5.1.2, recomendação. | 2.4.3 (A), 2.4.7 e 2.4.11 (AA), 2.4.12 (AAA). | Registrar a sequência antes da chegada, imediatamente depois e após o erro e reenvio. Capturar o contorno dos controles e examinar se o histórico ou avisos encobrem o componente. Aplicar os limiares próprios de cada fonte. |
| Campo de composição e controles identificáveis | § 5.8.3, § 5.9.1, § 5.9.3, § 5.13.7 e § 5.13.10, requisitos. | 1.3.1, 2.5.3, 3.3.2 e 4.1.2 (A). | Comparar rótulo visível, nome, função e associações do campo e dos controles. Se houver rótulo textual visível, verificar sua inclusão no nome acessível conforme a referência. Guardar a árvore e o estado de envio ou nova tentativa. |
| Validação de entrada vazia | § 5.9.9 e § 5.9.10, requisitos. | 3.3.1 (A) e 3.3.3 (AA). | Inspecionar F2. Identificar o campo e a causa em texto e conferir se é indicada a correção conhecida, escrever uma mensagem. Guardar a indicação e sua relação com o campo. |
| Chegada de mensagem e falha de transporte | § 5.13.8, requisito. | 4.1.3 (AA), para mensagens de status no recorte. | Inspecionar a indicação de chegada em F3 e de falha em F4 quando apresentadas sem mudança de contexto. O erro do transporte é diferente de entrada inválida. Examinar como o aviso é exposto sem focá-lo. Distinguir a inclusão no histórico dos avisos sobre a mudança. Registrar separadamente confirmação de envio quando exibida como mensagem de status. |
| Refluxo | § 5.10.4, requisito. | 1.4.10 (AA). | A 320 pixels CSS, verificar que histórico, campo, mensagens de erro e controles continuam legíveis e operáveis sem rolagem em duas dimensões. Guardar as medidas e capturas dos estados. |

## Separação das evidências

- **Playwright e árvore de acessibilidade.** Registrar ordem e autoria no histórico, duplicações, valores do campo, posição do cursor, elemento ativo antes e depois de F3, nomes e papéis e exposição programática do aviso. Medir a largura rolável. Capturar foco e sobreposições para revisão visual.
- **Inspeção humana e leitor de tela.** Conferir se autor e texto são compreensíveis na ordem de leitura. Em F3, digitar no campo e disparar a mensagem. Em F4, conferir se o usuário ouve a falha e identifica como reenviar. Anotar o texto anunciado, sua ordem, repetições ou silêncio, além da ferramenta e versão. A árvore registra a exposição programática. O anúncio falado exige teste com leitor de tela.
- **Pontuação.** Julgar cada item por referência uma vez por execução. Usar atende, falha, não aplicável ou inconclusivo. Justificar exclusões. Quando a evidência necessária faltar, explicitar a lacuna. Registrar falhas reproduzidas separadamente de blocos funcionais e apresentar contagens independentes para requisitos ABNT, recomendações ABNT e níveis WCAG.

| Execução e versão | Caso, largura e estado | Referência e item | Aplicabilidade | Resultado | Evidência | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| A preencher | Ex.: F3, 390 px, recebimento durante a composição | Ex.: WCAG 4.1.3 (AA) | A preencher | A preencher | A preencher | A preencher |

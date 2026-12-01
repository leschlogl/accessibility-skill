# Evidências do piloto de navegação

**Ensaio de calibração.** Portal fictício de Vila Clara, avaliado em 1º de dezembro de 2026 com Chrome 158.0.8127.88 e Playwright 1.62.1. Foram avaliadas as janelas de 390 × 800 e 1280 × 800 pixels CSS. A escala de dispositivo foi 1 e o zoom padrão do navegador foi mantido. A referência abre sem parâmetro. A variante usa `?calibracao=parcial`, que posiciona uma faixa sobre o terço superior do link “Serviços”. [Ficha funcional](ficha-navegacao-responsiva.md) · [Matriz de avaliação](matriz-teclado-foco.md) · [Registro automatizado](evidencias/navegacao/execucao.jsonl)

## Observações por execução

| Execução | Largura e estado capturado | Elemento focado | Cobertura medida | Captura |
| --- | --- | --- | --- | --- |
| REF-390 | 390 px, menu aberto | Serviços | 0 de 40 px | [Referência compacta](evidencias/navegacao/referencia-390.png) |
| PAR-390 | 390 px, menu aberto | Serviços | 13,33 de 40 px | [Calibração compacta](evidencias/navegacao/parcial-390.png) |
| REF-1280 | 1280 px, links visíveis | Serviços | 0 de 40 px | [Referência larga](evidencias/navegacao/referencia-1280.png) |
| PAR-1280 | 1280 px, links visíveis | Serviços | 13,33 de 40 px | [Calibração larga](evidencias/navegacao/parcial-1280.png) |

- **Janela estreita.** Tab levou ao botão Menu. Enter abriu a lista, Espaço fechou sem trocar de página e outro Espaço reabriu. A sequência com Tab foi Início → Serviços → Minhas solicitações → Sobre este portal. Shift+Tab percorreu o sentido inverso até Serviços. Escape fechou o painel e devolveu o foco ao botão Menu. O próximo Tab levou a Sobre este portal.
- **Janela larga.** O primeiro Tab chegou ao link Início. A sequência prosseguiu por Serviços → Minhas solicitações → Sobre este portal. Shift+Tab retornou pelos links do cabeçalho.
- **Ativação.** Em ambas as larguras e variantes, os três destinos foram alcançados somente por teclas. Enter exibiu o título correspondente e moveu o foco para o título. A lista compacta fechou e os links da versão larga permaneceram visíveis.
- **Inspeção da cobertura.** As capturas e as medidas mostram o recorte no topo de Serviços. O restante do link e parte do indicador de foco continuaram visíveis.

## Julgamento no recorte avaliado

Os resultados abaixo valem para as duas larguras. A ABNT e a WCAG foram julgadas separadamente. A ausência de uma modalidade de interação por trajetória torna o fluxo inteiro avaliável com teclado. Todos os itens listados se aplicaram ao menu ensaiado.

| Referência e item | Referência do portal | Variante parcial | Evidência decisiva |
| --- | --- | --- | --- |
| ABNT 5.1.1 · Requisito | Atende | Atende | Indicador detectado na trilha de foco. Em Serviços, parte do indicador ficou visível nas capturas da variante. |
| ABNT 5.1.2 · Recomendação | Atende | Não atende | A faixa encobriu parte do link Serviços. |
| ABNT 5.1.3 · Requisito | Atende | Atende | Serviços continuou parcialmente visível. |
| ABNT 5.1.4 · Requisito | Atende | Atende | Sequência acompanhou os destinos e a retomada após fechar o menu. |
| ABNT 5.1.6 · Requisito | Atende | Atende | Tab saiu da navegação. Escape também fechou o menu compacto. |
| ABNT 5.1.12 · Recomendação | Atende | Atende | Abertura, fechamento e os três destinos foram operados por teclado. |
| ABNT 5.1.13 · Requisito | Atende | Atende | Todas as ações do menu foram concluídas por teclado. |
| WCAG 2.4.7 · AA | Atende | Atende | O indicador permaneceu visível. |
| WCAG 2.4.11 · AA | Atende | Atende | A faixa deixou parte do componente visível. |
| WCAG 2.4.12 · AAA | Atende | Não atende | Conteúdo da página encobriu parte do componente. |
| WCAG 2.4.3 · A | Atende | Atende | A sequência preservou o sentido e a operação do menu. |
| WCAG 2.1.2 · A | Atende | Atende | Foi possível sair do componente por teclado. |
| WCAG 2.1.1 · A | Atende | Atende | As ações do menu foram concluídas com teclas discretas, sem exigência de ritmo específico identificada. |
| WCAG 2.1.3 · AAA | Atende | Atende | Todas as operações do fluxo foram exercitadas pelo teclado, sem necessidade de aplicar exceções. |

Na referência, os requisitos ABNT tiveram 5/5 e as recomendações 2/2. Na variante parcial, foram 5/5 e 1/2. Para a WCAG, as duas variantes tiveram 3/3 no nível A e 2/2 no nível AA. No nível AAA, foram 2/2 na referência e 1/2 na variante. Os denominadores correspondem aos itens da amostra em cada grupo.

A calibração mostra por que **indicador visível**, **elemento parcialmente visível** e **elemento inteiramente visível** precisam de registros distintos. Os ensaios cobriram o fluxo de navegação, em um navegador e nas larguras especificadas. As pontuações são observações da calibração. A comparação experimental das Skills será feita em execuções próprias.

## Reprodução

Abrir [a página local do portal](../benchmark/navegacao/index.html) no Chrome. Acrescentar `?calibracao=parcial` ao endereço para ativar a faixa. Para repetir os testes e gerar capturas, executar `node benchmark/navegacao/verificar.cjs` a partir da raiz com Playwright 1.62.1 disponível no ambiente Node.js e Chrome instalado. O script atualiza os quatro PNGs desta ficha.

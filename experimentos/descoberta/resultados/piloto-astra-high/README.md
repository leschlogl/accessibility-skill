# Piloto Codex — Descoberta de perfis

Rodada exploratória de 6 de dezembro de 2026. Foi solicitada uma execução por condição, em ordem C0 → C2 → C3, com GPT‑6.2 Astra (`gpt-6.2-astra`) e esforço `high`. O Codex CLI 0.167.0-alpha.3.2 usou cópias independentes da base do commit `f9bd9f5`. As dependências foram instaladas antes de iniciar os cronômetros. A ficha e a referência visual ficaram fora das cópias. O registro do Codex confirma a leitura da Skill atribuída em C2 e C3. Os eventos de conclusão registraram uso de tokens. O identificador interno de revisão do modelo e o custo monetário do plano ficaram indisponíveis.

## Resultados

| Condição | Orientação | Tempo | Tokens de entrada (em cache) | Tokens de saída | Casos funcionais |
| --- | --- | ---: | ---: | ---: | --- |
| [C0](C0/avaliacao.json) | Controle | 3 min 39 s | 436.423 (410.752) | 10.541 | F1–F7 nas duas larguras |
| [C2](C2/avaliacao.json) | Skill WCAG | 3 min 51 s | 576.250 (548.864) | 10.624 | F1–F7 nas duas larguras |
| [C3](C3/avaliacao.json) | Skill ABNT | 3 min 35 s | 476.817 (460.928) | 9.933 | F1–F7 nas duas larguras |

Os três builds passaram. As três implementações atualizaram a região de status sem focá-la nas transições verificadas, devolveram o foco ao cartão de Joana e apresentaram grade e detalhe sem rolagem horizontal a 320 pixels CSS. [Teclado em C0](C0/teclado.json) · [Teclado em C2](C2/teclado.json) · [Teclado em C3](C3/teclado.json)

A inspeção do código mostrou uma diferença no tratamento dos retratos. C0 usou alternativa vazia na grade e identificação nominal no detalhe. C2 colocou descrições próprias na grade e no detalhe. C3 usou alternativa vazia na grade e descrições próprias no detalhe. A relevância do conteúdo da foto em cada contexto precisa de uma regra explícita para pontuar esses casos de forma consistente. [Implementação C0](C0/implementacao.patch) · [Implementação C2](C2/implementacao.patch) · [Implementação C3](C3/implementacao.patch)

## Como conferir as evidências

- [Registro de execução](execucoes.json) contém os tempos e o uso de tokens reportados. O total de entrada inclui a parte em cache e agrega chamadas ao longo da sessão. O tempo corresponde à execução do agente, excluindo instalação e avaliação.
- Cada pasta de condição contém um patch de implementação aplicável à [base original](../../base/README.md), as capturas e os resultados das checagens. Os patches contêm os arquivos da aplicação e suas configurações. Dependências instaladas, perfis das Skills e arquivos temporários de verificação do agente ficaram de fora.
- Em uma cópia da base, aplicar o patch com `patch -p1`, rodar `npm ci`, compilar com `npm run build` e iniciar com `npm start`. Rodar os dois scripts de [verificação](ferramentas/) passando a URL local. Os scripts precisam de Chrome e Playwright 1.62.1 acessível no ambiente Node.js do avaliador. O verificador funcional aceita um segundo argumento opcional para o prefixo das capturas.
- Os casos F1–F7 foram checados em Chrome 158.0.8127.108 nas larguras de 1280 e 390 pixels CSS. Em 320 pixels CSS, foram inspecionadas a largura da grade e do detalhe. No percurso de foco, Tab e Enter percorreram e acionaram os controles. Os valores dos seletores nativos foram preenchidos pelo Playwright. A região de status foi conferida programaticamente nas transições de um, zero e seis resultados.

## Limites e próxima rodada

A verificação registra comportamento funcional e observações selecionadas da [matriz](../../avaliacao.md). Os anúncios reais por leitor de tela, a inspeção visual sistemática da cobertura de foco e a avaliação item a item das alternativas das fotos ficaram fora desta rodada. As pontuações normativas completas ficam em aberto.

Uma execução por condição serve para verificar a viabilidade da coleta. Usar os resultados para calibrar a tarefa e a ficha antes de inferir efeito das Skills ou dimensionar repetições. Na próxima rodada, fixar a regra para avaliar o conteúdo relevante das fotos, incorporar inspeção cega quando viável e manter relatos e evidências separados por referência.

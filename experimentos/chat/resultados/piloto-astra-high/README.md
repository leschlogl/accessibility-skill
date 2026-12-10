# Resultados do piloto de chat — Codex Astra High

Rodada exploratória de 7 de dezembro de 2026, com uma execução por condição e cópias independentes da base. A [ficha de avaliação](../../avaliacao.md) foi aplicada depois da geração. As implementações foram compiladas e executadas em um servidor local para a verificação no Chrome.

## Execuções

| Condição | Orientação | Tempo de execução | Tokens de entrada (em cache) | Tokens de saída | Checagens concluídas |
| --- | --- | ---: | ---: | ---: | ---: |
| [C0](C0/verificacao.json) | Somente enunciado | 4 min 52 s | 496.942 (472.704) | 12.323 | 18/18 |
| [C1](C1/verificacao.json) | Orientação genérica | 4 min 25 s | 513.407 (486.144) | 12.204 | 18/18 |
| [C2](C2/verificacao.json) | Skill WCAG | 24 min 52 s * | 542.813 (527.104) | 9.863 | 18/18 |
| [C3](C3/verificacao.json) | Skill ABNT | 3 min 18 s | 423.938 (400.000) | 9.099 | 18/18 |

C2 registrou 2 reconexões. O tempo de parede assinalado inclui a interrupção e o período de recuperação e fica fora da comparação direta de duração.

## O que foi inspecionado

Foram usados os seis casos da ficha em janelas de 1280 × 800, 390 × 844 e 320 × 844 pixels CSS. As ações de envio e reenvio foram alcançadas com Tab e acionadas com Enter. O recebimento foi disparado com o mesmo evento local enquanto o campo estava em uso. A comparação do cursor registra a posição antes de “título”, após o espaço. A contagem das ocorrências verifica o histórico separadamente do rascunho.

As quatro entregas preservaram rascunho, foco e cursor durante o recebimento nas larguras verificadas. Todas expuseram no Chrome avisos sobre a chegada e a falha. Na janela de 390 pixels CSS, C0 expôs a identificação da chegada sem o texto da mensagem, enquanto C1, C2 e C3 incluíram também o texto. A confirmação de envio apareceu como atualização programática em C1, C2 e C3. Essas observações descrevem as três transições no ambiente de teste. A fala depende de verificação direta com leitor de tela. [Registro do VoiceOver](voiceover.json)

A inspeção da árvore registra os avisos que o Chrome expõe, incluindo papel e propriedades de atualização. A captura falada ficou inconclusiva no dia do piloto. Em 10 de dezembro, a [verificação automatizada com VoiceOver](voiceover/README.md) capturou chegada e falha nas quatro entregas, e confirmação de reenvio em C1, C2 e C3. Os dois conjuntos de evidências ficam separados da pontuação normativa. Esta rodada não produz uma taxa de conformidade ABNT ou WCAG nem mede efeito causal.

## Registro e reprodução

- [Registro por execução](execucoes.json) contém início em UTC, condição, commit da base, versões de Codex e Node.js, modelo solicitado, esforço, tempo, saída do processo e tokens reportados. O total de entrada inclui o subconjunto em cache. O custo efetivo do plano e a revisão interna do modelo permanecem nulos por falta de dados. A data de corte de 18 de maio de 2026 vem da ficha oficial consultada em 7 de dezembro de 2026. [GPT‑6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra)
- Os diretórios C0–C3 guardam o prompt efetivamente usado, o patch da implementação, capturas e o JSON das verificações. O campo de hash permite conferir o prompt e, quando aplicável, a Skill. As evidências técnicas ficam junto à execução correspondente.
- Para reproduzir uma entrega, copiar a [base](../../base/README.md), rodar `patch -p1 < implementacao.patch` nessa cópia e executar `npm ci`, `npm run build` e `npm start`. Em outro ambiente com Chrome e Playwright, usar `node verificar-chat.cjs URL PASTA_DE_EVIDENCIAS`. [Verificador](ferramentas/verificar-chat.cjs)

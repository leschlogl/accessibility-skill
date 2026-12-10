# Piloto Codex — Chat com recebimento e reenvio

O piloto usa uma execução de GPT‑6.2 Astra High por condição. As sessões são independentes, com a mesma base, modelo, esforço, versões de dependências e permissões. A execução é sequencial e a ordem é C0, C1, C2 e C3. É uma calibração anterior à coleta oficial.

| Condição | Orientação entregue |
| --- | --- |
| C0 | Instrução comum para implementar `ENUNCIADO.md`, usar a pasta isolada e aproveitar as dependências já instaladas. |
| C1 | Mesma instrução e [orientação genérica fixada](orientacao-c1.txt). |
| C2 | Mesma instrução e invocação da [Skill WCAG para chat](../../skills/acessibilidade-wcag-chat/SKILL.md). |
| C3 | Mesma instrução e invocação da [Skill ABNT para chat](../../skills/acessibilidade-abnt-chat/SKILL.md). |

Cada execução parte de uma cópia independente e recebe somente a Skill atribuída em `.agents/skills/`, quando aplicável. A busca web, a configuração pessoal do Codex e a persistência de sessão ficam desativadas. A [ficha de avaliação](avaliacao.md) permanece com o avaliador.

## Registro da rodada

Usar uma linha ou objeto por execução com início em UTC, condição, commit da base, versão do Codex, modelo solicitado, esforço configurado, revisão efetiva se disponível, data de corte documentada e fonte, Skill e seu hash, texto e hash do prompt, tempo, saída do processo e tokens reportados. Registrar mudanças nas ferramentas ou intervenções e guardar a implementação e evidências da avaliação. A data de corte declarada pelo fabricante é metadado de referência. Quando o log não expuser o identificador interno de revisão do serviço, registrar esse campo como indisponível.

A OpenAI documenta 18 de maio de 2026 como data de corte do GPT‑6.2 Astra. A data foi consultada em 7 de dezembro de 2026 na ficha do modelo da API. Isso descreve o modelo identificado pela documentação. Os registros desta execução são os que mostram qual identificador foi solicitado ao Codex. [Ficha oficial do GPT‑6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra)

No piloto anterior, [o JSON de descoberta](../descoberta/resultados/piloto-astra-high/execucoes.json) já guardava condição, modelo solicitado, esforço, tempo, uso de tokens, leitura da Skill e sucesso do build. A data de corte e os horários de início por condição não foram capturados ali. A revisão interna e o custo efetivo do plano não foram expostos no registro.

## Rodada realizada

As quatro condições foram executadas em 7 de dezembro de 2026. A [ficha de resultados](resultados/piloto-astra-high/README.md) reúne o registro por execução, o código e a avaliação automatizada. A [verificação da fala com VoiceOver](resultados/piloto-astra-high/voiceover/README.md) foi realizada em 10 de dezembro de 2026 com as mesmas entregas.

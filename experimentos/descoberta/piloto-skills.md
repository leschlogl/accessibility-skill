# Piloto das Skills — Descoberta de perfis

## Condições desta rodada

| Condição | Orientação específica |
| --- | --- |
| C0 | Enunciado funcional, sem instrução de acessibilidade. |
| C2 | Enunciado e [Skill WCAG](../../skills/acessibilidade-wcag/SKILL.md). |
| C3 | Enunciado e [Skill ABNT](../../skills/acessibilidade-abnt/SKILL.md). |

As duas Skills cobrem o recorte de descoberta de perfis. Elas usam o mesmo fluxo de trabalho e as mesmas verificações de implementação. A estrutura e os graus de exigência seguem cada referência. Os itens AAA da WCAG entram como verificações adicionais do recorte. A classificação de recomendações ABNT permanece independente.

## Rodada comparativa no Codex

A configuração fixada para este piloto é GPT‑6.2 Astra (`gpt-6.2-astra`) com esforço `high`, uma sessão por execução e sem paralelizar as condições. Usar a mesma base, as mesmas ferramentas e o mesmo esforço. A configuração da coleta oficial será decidida após o piloto.

1. Abrir uma sessão nova do Codex em cada execução. Copiar `base/` para um diretório independente, fora da árvore do TCC. Registrar a versão do Codex, o identificador do modelo, o esforço, o commit da base e as permissões. Manter esses parâmetros fixos entre condições.
2. Em C2, copiar somente `skills/acessibilidade-wcag/` para `.agents/skills/acessibilidade-wcag/` dentro da cópia da base. Em C3, fazer o mesmo com `acessibilidade-abnt`. Em C0, iniciar sem nenhuma Skill do experimento instalada. Manter os arquivos originais das Skills no repositório, fora das cópias de execução. [Documentação de Skills no Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
3. Usar a instrução comum “Implemente a tarefa descrita em ENUNCIADO.md.” Em C2, acrescentar `$acessibilidade-wcag`. Em C3, acrescentar `$acessibilidade-abnt`. Conferir a Skill disponibilizada e registrar evidência de sua invocação. A referência visual e a ficha do avaliador ficam fora da cópia.
4. Conferir o ambiente antes de gerar. Usar sessões sem histórico compartilhado e manter iguais as ferramentas, as instruções de ambiente e as permissões. Excluir interferências de instruções pessoais, Skills externas e integrações. Se usar `codex exec --json`, guardar os eventos fora da pasta entregue ao agente. [Execução sem interação](https://learn.chatgpt.com/docs/non-interactive-mode)
5. Avaliar com a [ficha de descoberta](avaliacao.md). Se possível, fornecer ao avaliador um código de execução que oculte a condição. Registrar tempo e uso de tokens quando disponíveis. Se a conta informar somente consumo do plano, registrar o custo monetário como indisponível. Consolidar a ABNT e a WCAG separadamente.

## Rodada realizada

C0, C2 e C3 foram executadas em 6 de dezembro de 2026. A [ficha de resultados do piloto](resultados/piloto-astra-high/README.md) reúne tempos, consumo, implementações e evidências. As três passaram nas checagens funcionais da tarefa. A pontuação normativa item a item e as repetições da coleta oficial continuam em aberto.

## Registro por execução

| ID | Condição | Modelo, esforço e versões | Skill e forma de ativação | Tempo | Tokens | Custo reportado | Resultado funcional | Evidências e incidentes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A preencher | A preencher | A preencher | A preencher | A preencher | A preencher | A preencher | A preencher | A preencher |

C1 e as condições com ciclos de correção ficam para a próxima rodada. O protocolo final ainda depende da revisão dos trabalhos correlatos, da estimativa de variabilidade e da escolha de repetições, modelo e orçamento.

## Registro histórico da tentativa com Claude Code em 6 de dezembro de 2026

Uma checagem de geração estruturada foi tentada com Claude Code 2.1.224, seletor Sonnet, esforço baixo e ferramentas desativadas. A checagem enviaria os textos das Skills no enunciado em C2 e C3, como teste preliminar de conteúdo.

C0, C2 e C3 pararam antes da geração pelo mesmo erro de sessão OAuth expirada, sem artefatos e com custo reportado de US$ 0. Nenhuma saída entrou na avaliação. O seletor solicitado foi Sonnet e o identificador efetivo do modelo não chegou a ser registrado. A comparação seguirá em Codex, sem reaproveitar execuções desse ambiente.

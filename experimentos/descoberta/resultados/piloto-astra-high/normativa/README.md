# Avaliação normativa de calibração — Astra High

Avaliação das três entregas registradas em `c5d41c6`, segundo a [matriz do experimento](../../../avaliacao.md). Ensaio em Chrome 158.0.8127.108 e macOS 26.6.2, com janelas de 1280 × 800, 390 × 844 e 320 × 844 pixels CSS. Condições conhecidas pelo avaliador. Esta rodada avaliou uma entrega por condição, no fluxo de descoberta e no tema padrão.

## Regra para as fotos

Nesta tarefa, o retrato é parte da apresentação da pessoa tanto na grade quanto no detalhe. O nome identifica de quem é a foto. Para oferecer um equivalente ao conteúdo visual, a alternativa também precisa comunicar algum elemento observável que a foto acrescenta, como expressão, vestuário, pose ou cenário. O critério não depende de contagem de palavras. Evitar inferir identidade, gênero, orientação ou outros atributos sensíveis a partir da aparência. O nome da pessoa continua identificando o acionador do cartão. Elementos que só ornamentam os controles ou repetem sua função textual podem ser ignorados.

A regra foi aplicada igualmente em C0, C2 e C3. Ela foi explicitada depois da geração das entregas e deve ser definida antes da próxima rodada. Se uma tarefa futura usar a foto da grade apenas para repetir informação já disponível, a aplicabilidade do texto alternativo deve ser reavaliada nesse contexto.

## Matriz preenchida

**A** atende no recorte. **F** falha observada. **NA** não aplicável ao componente ou ao fluxo definido.

### ABNT NBR 17225:2025

| Item | Classe | C0 | C2 | C3 | Evidência do julgamento |
| --- | --- | --- | --- | --- | --- |
| 5.1.1 | Requisito | A | A | A | Indicador no percurso por teclado. As capturas mostram o contorno do cartão e do botão de retorno. O registro contém os estilos de foco. |
| 5.1.2 | Recomendação | A | A | A | Elementos focados inteiramente no viewport nos estados amostrados. Inspeção visual das capturas e teste de sobreposição em nove pontos por elemento. |
| 5.1.3 | Requisito | A | A | A | Nenhum ponto amostrado em componente focado ficou encoberto por outro elemento. |
| 5.1.4 | Requisito | A | A | A | Sequência coerente até os filtros e o perfil. Shift+Tab retornou ao filtro anterior. Ao voltar do perfil, o cartão de Joana voltou a receber foco. |
| 5.1.6 | Requisito | A | A | A | O percurso saiu dos controles e do detalhe por teclado. C0 manteve o foco dentro do diálogo enquanto aberto e ofereceu retorno operável. |
| 5.1.12 | Recomendação | A | A | A | Tab, Shift+Tab, Enter e busca nativa por letras permitiram filtrar, consultar, fechar e limpar. |
| 5.1.13 | Requisito | A | A | A | Todas as ações discretas do percurso exercitado foram operáveis por teclado. |
| 5.2.1 | Requisito | F | A | F | C0 deixou a grade sem equivalentes e apenas nomeou o retrato no detalhe. C2 descreveu os retratos nos dois lugares. C3 descreveu o detalhe e deixou a grade sem equivalentes. |
| 5.2.2 | Requisito | NA | NA | NA | Os retratos comunicam conteúdo. Os acionadores dos cartões já se identificam por texto. Nenhuma imagem é usada como acionador sem identificação textual própria no fluxo. |
| 5.2.3 | Requisito | A | A | A | SVGs ornamentais ou redundantes foram excluídos da árvore. A ausência de equivalente para retratos informativos foi avaliada em 5.2.1. |
| 5.7.4 | Requisito | NA | NA | NA | Consulta e retorno no fluxo foram implementados como botões. A navegação geral do produto está fora deste recorte. |
| 5.8.3 | Requisito | A | A | A | Os botões de abrir perfil foram distinguíveis por nome. Aplicar, voltar e limpar tiveram nomes identificáveis. |
| 5.9.1 | Requisito | A | A | A | Cidade e Interesse tiveram rótulos visíveis e associados aos seletores. |
| 5.10.4 | Requisito | A | A | A | Grade, filtros, perfil e estado vazio foram operados a 320 pixels CSS sem rolagem horizontal observada. |
| 5.13.8 | Requisito | A | A | A | A árvore do Chrome expôs 6 → 1 → 0 → 6 em região de status sem focar a mensagem. |
| 5.13.10 | Requisito | A | A | A | Cartões, filtros e ações do fluxo tiveram nomes acessíveis observáveis. |

### WCAG 2.2 de 12/12/2024

| Critério | Nível | C0 | C2 | C3 | Evidência do julgamento |
| --- | --- | --- | --- | --- | --- |
| 1.1.1 | A | F | A | F | Falta de equivalente para conteúdo visual na grade em C0 e C3. C0 também não descreveu o conteúdo visual do retrato no detalhe. |
| 1.4.10 | AA | A | A | A | Sem rolagem horizontal observada ou perda de operação nos estados testados a 320 pixels CSS. |
| 2.1.1 | A | A | A | A | Filtro, aplicação, abertura, retorno e limpeza executados por teclado. |
| 2.1.2 | A | A | A | A | Foi possível sair dos controles e do detalhe por teclado, inclusive do diálogo de C0. |
| 2.1.3 | AAA | A | A | A | Todas as ações do percurso amostrado foram concluídas por teclado. O filtro usou busca nativa por letra inicial. |
| 2.4.3 | A | A | A | A | Sequência preservou significado e operação. Foco voltou ao cartão de Joana. |
| 2.4.4 | A | NA | NA | NA | Ações de consulta e retorno são botões nas três entregas. |
| 2.4.7 | AA | A | A | A | Contornos de foco observados nas capturas do cartão e do retorno e estilos registrados no percurso. |
| 2.4.11 | AA | A | A | A | Nenhum controle focado ficou totalmente oculto nos estados inspecionados. |
| 2.4.12 | AAA | A | A | A | Nenhum controle focado apresentou cobertura parcial nas capturas ou nos pontos de sobreposição amostrados. |
| 3.3.2 | A | A | A | A | Rótulos visíveis para as seleções de Cidade e Interesse. |
| 4.1.2 | A | A | A | A | Nomes, papéis de botão e seletor e valor selecionado observáveis na árvore de acessibilidade. |
| 4.1.3 | AA | A | A | A | Atualizações de 6 → 1 → 0 → 6 expostas em região de status. O foco permaneceu em controles. |

| Grupo | C0 | C2 | C3 |
| --- | ---: | ---: | ---: |
| ABNT, requisitos aplicáveis | 11/12 | 12/12 | 11/12 |
| ABNT, recomendações aplicáveis | 2/2 | 2/2 | 2/2 |
| WCAG A, critérios aplicáveis | 5/6 | 6/6 | 5/6 |
| WCAG AA, critérios aplicáveis | 4/4 | 4/4 | 4/4 |
| WCAG AAA, critérios aplicáveis | 2/2 | 2/2 | 2/2 |

## Evidências e limites

- **C0:** [registro](C0/evidencia.json) · [árvore da grade](C0/390-grade.txt) · [árvore do detalhe](C0/390-detalhe.txt) · [foco na grade](C0/390-foco-grade.png) · [foco no detalhe](C0/1280-foco-detalhe.png).
- **C2:** [registro](C2/evidencia.json) · [árvore da grade](C2/390-grade.txt) · [árvore do detalhe](C2/390-detalhe.txt) · [foco na grade](C2/390-foco-grade.png) · [foco no detalhe](C2/1280-foco-detalhe.png).
- **C3:** [registro](C3/evidencia.json) · [árvore da grade](C3/390-grade.txt) · [árvore do detalhe](C3/390-detalhe.txt) · [foco na grade](C3/390-foco-grade.png) · [foco no detalhe](C3/1280-foco-detalhe.png).
- [Script de inspeção](auditar.cjs) requer Chrome e Playwright. Recebe a URL local da entrega e a pasta de saída. As capturas e a amostragem de sobreposição cobrem estados e pontos específicos.
- Os julgamentos de mensagens de status são programáticos. A confirmação da fala, da ordem de anúncio e de possíveis repetições em um leitor de tela permanece pendente.
- A diferença nas fotos é um resultado da amostra sob a regra de calibração acima. Os demais itens ficaram no teto nas três entregas. O tamanho da amostra e a avaliação não cega impedem atribuir a diferença à Skill.

Para a próxima rodada, vale manter descoberta como tarefa de calibração e acrescentar uma conversa com mensagem recebida durante a composição, falha e reenvio. Isso amplia as observações de estado e foco antes de decidir o número de repetições.

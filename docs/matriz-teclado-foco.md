# Matriz piloto ABNT–WCAG para teclado e foco

**Escopo.** Abrir, percorrer, ativar e fechar a navegação de um site responsivo usando teclado. Avaliar com o menu aberto e fechado, em largura estreita e larga. Os resultados serão atribuídos ao fluxo examinado. As larguras, o navegador e as versões devem ser registrados antes do ensaio.

**Fontes.** ABNT NBR 17225:2025, seção 5.1, pp. 10–12, e Anexo C informativo, Tabela C.1, pp. 43–45. WCAG 2.2, recomendação de 12/12/2024. As relações abaixo qualificam os vínculos do Anexo C após leitura dos critérios. As verificações estão em redação própria. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf) · [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

## Itens da amostra

| ABNT | WCAG 2.2 | Relação e regra de aplicação | Verificação e evidência |
| --- | --- | --- | --- |
| 5.1.1 · Requisito | [2.4.7 · AA](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#focus-visible) | Correspondência direta no menu. Avaliar o indicador em cada controle operável por teclado e em cada estado aplicável. | Percorrer os controles com o teclado e inspecionar o indicador no navegador. Guardar capturas dos estados com foco e o identificador do elemento. |
| 5.1.2 · Recomendação | [2.4.11 · AA](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#focus-not-obscured-minimum) e [2.4.12 · AAA](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#focus-not-obscured-enhanced) | Correspondência parcial. A ABNT pede visibilidade integral do elemento. Na WCAG, o nível AA tolera cobertura parcial e o AAA avalia cobertura por conteúdo criado pelo autor. | Com cabeçalho fixo ou painel aberto, se presentes, inspecionar recorte e sobreposição a cada avanço de foco. Guardar captura e registrar a causa da cobertura. |
| 5.1.3 · Requisito | [2.4.11 · AA](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#focus-not-obscured-minimum) | Correspondência próxima quanto a sobreposição criada pelo autor. Para o WCAG, testar conteúdo reposicionável na posição inicial. Quando conteúdo aberto pelo usuário encobrir o foco, verificar se ele pode ser revelado sem deslocar o foco e julgar esse caso separadamente para a ABNT. | Repetir a inspeção acima e registrar se a cobertura é total. Se houver sobreposição dispensável, guardar a sequência de teclas e a identidade do elemento focado antes e depois. |
| 5.1.4 · Requisito | [2.4.3 · A](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#focus-order) | Correspondência parcial. A ABNT inclui previsibilidade e consistência com a apresentação. A WCAG exige preservar significado e operabilidade quando a sequência afeta esses aspectos. | Registrar a sequência com Tab e Shift+Tab ao abrir, percorrer e fechar. Comparar a trilha de foco com a interface renderizada e justificar desvios com base no efeito observado. |
| 5.1.6 · Requisito | [2.1.2 · A](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#no-keyboard-trap) | Correspondência próxima. O fluxo precisa permitir a saída por teclado. A WCAG explicita que, se a saída exigir um método incomum, o usuário deve receber instruções. Se o painel for modal, testar se há saída operável por teclado. | Demonstrar a chegada ao menu e a retomada da navegação fora dele. Guardar a trilha de teclas e foco e, se aplicável, captura da instrução de saída. |
| 5.1.12 · Recomendação | [2.1.1 · A](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#keyboard) e [2.1.3 · AAA](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#keyboard-no-exception) | Correspondência parcial. A recomendação cobre todas as operações por teclado. O critério AAA também exclui a exceção de trajetória presente no nível A. Ambos os critérios WCAG avaliam dependência de tempos específicos entre teclas. | Testar as operações previstas de ponta a ponta, incluindo seleção do destino e fechamento sem escolher um link quando previsto. Guardar a trilha de teclas, estados e resultado funcional. |
| 5.1.13 · Requisito | [2.1.1 · A](https://www.w3.org/TR/2024/REC-WCAG22-20241212/#keyboard) | Correspondência parcial. O menu deste piloto tem ações discretas e exige verificação por teclado. A exceção WCAG depende de a função subjacente exigir uma trajetória do movimento. Verificar separadamente a condição ABNT de impossibilidade de operação equivalente. | Comparar o inventário de ações oferecidas pela interface com as que foram concluídas só por teclado. Registrar ação, teclas usadas e estado final. |

## Roteiro do ensaio

1. Registrar a versão do artefato, página, navegador, larguras em pixels CSS, zoom e estado inicial. Usar larguras que exercitem as variantes estreita e larga do menu.
2. Em cada largura, navegar com Tab e Shift+Tab de um controle anterior até um posterior ao menu. Se houver acionador, abrir pelo teclado. Percorrer os links ou controles, ativar um destino e, em execução separada, fechar o painel pela saída oferecida quando essa ação fizer parte do fluxo.
3. Conferir ordem, indicador de foco, recorte, sobreposições e saída do componente. Ao fechar, registrar onde o foco ficou e se o próximo comando de navegação é previsível. Usar Playwright para a sequência de teclas e o registro de foco, com inspeção visual das capturas. Registrar também o controle ativo e o estado visível da interface.
4. Se a implementação exibir conteúdo adicional só ao receber foco ou ao posicionar o ponteiro, registrar esse comportamento e abrir uma avaliação complementar dos itens ABNT 5.1.7–5.1.9 e WCAG 1.4.13. Se houver atalho de uma tecla criado pela aplicação, registrar para análise de ABNT 5.1.10–5.1.11 e WCAG 2.1.4. O uso normal de Tab ou do botão de abertura fica coberto pelo ensaio principal.

## Registro dos resultados

Usar uma linha por referência, item, largura e estado relevante. Reutilizar o mesmo arquivo de evidência quando ele sustentar os dois julgamentos. Cada critério WCAG conta uma vez em seu próprio cálculo, mesmo quando se relaciona com vários itens ABNT.

| Execução | Referência e item | Largura e estado | Aplicabilidade e justificativa | Resultado | Evidência | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| A preencher | A preencher | A preencher | A preencher | A preencher | A preencher | A preencher |

Classificar como **atende**, **não atende**, **não aplicável** ou **inconclusivo**. Na consolidação por execução, uma falha confirmada em um cenário aplicável basta para marcar o item como não atendido no recorte. Quando faltar evidência em um cenário aplicável e nenhuma falha tiver sido confirmada, marcar o item como inconclusivo. Justificar exclusões por não aplicabilidade. Reportar os requisitos ABNT, as recomendações ABNT e os critérios WCAG por nível separadamente. A regra final para casos inconclusivos no denominador será definida antes da coleta oficial.

**Estado do piloto.** Amostra revisada contra as duas fontes. A execução depende de um artefato com o menu responsivo. O recorte e o roteiro são propostas para o piloto.

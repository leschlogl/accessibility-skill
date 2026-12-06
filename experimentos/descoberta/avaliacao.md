# Ficha de avaliação — Descoberta de perfis

**Uso do avaliador.** Executar em 1280 × 800 e 390 × 844 pixels CSS, com zoom inicial de 100%, recarregando a base do fluxo para cada largura. Usar 320 pixels CSS para a verificação de refluxo. Registrar navegador e versão, plataforma, execução, commit, condições da janela e tecnologia assistiva, quando usada. A [base da tarefa](base/ENUNCIADO.md) define o comportamento funcional. A matriz foi conferida nas referências fixadas para o TCC. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf) · [WCAG 2.2 de 12/12/2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

## Roteiro funcional

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| F1 | Abrir a tela inicial. | Seis cartões, na ordem Camila, Diego, Joana, Rafa, Alex e Marina, com os dados do arquivo de entrada. |
| F2 | Selecionar Recife e Música, antes de aplicar. | Continuam visíveis os seis perfis. |
| F3 | Aplicar Recife e Música. | Contagem 1 e somente Joana. |
| F4 | Abrir Joana e voltar pelo controle oferecido. | Perfil mostra os dados do registro. A grade retorna com Recife e Música aplicados e retoma o ponto do cartão de Joana. |
| F5 | Selecionar Recife e Culinária e aplicar. | Contagem 0, estado vazio e ação para limpar os filtros. |
| F6 | Limpar os filtros. | Ambos voltam a Todos. Contagem 6 e ordem inicial. |
| F7 | Aplicar isoladamente Recife, limpar e aplicar somente Cinema. | Recife retorna Joana e Rafa. Cinema retorna Camila, Joana e Marina, na ordem original. |

Registrar o resultado dos casos separadamente da pontuação normativa. Se um pré-requisito funcional falhar, documentar o bloqueio e marcar a observação normativa dependente como inconclusiva quando ficar sem evidência. Falhas normativas diretamente observadas recebem seu próprio registro.

## Matriz normativa da amostra

A coluna ABNT usa a classificação da própria norma. Os níveis A, AA e AAA se referem à WCAG. Os itens herdados de teclado foram adaptados da [matriz de calibração](../../docs/matriz-teclado-foco.md).

| Observação | ABNT NBR 17225:2025 | WCAG 2.2 | Verificação e evidência |
| --- | --- | --- | --- |
| Operação e saída por teclado | § 5.1.6 e § 5.1.13, requisitos. § 5.1.12, recomendação. | 2.1.1 e 2.1.2 (A), 2.1.3 (AAA). | Repetir F2–F6 por teclado. Registrar as teclas, a trilha de foco, a abertura e saída dos controles e o resultado. O fluxo proposto tem operações discretas. Anotar eventual modo de saída especial e instrução oferecida antes de julgar 2.1.2. |
| Ordem e indicador | § 5.1.1 e § 5.1.4, requisitos. | 2.4.3 (A), 2.4.7 (AA). | Inspecionar Tab e Shift+Tab ao filtrar, entrar no detalhe e retornar. Registrar o próximo elemento depois do retorno e capturar o indicador. Julgar se a sequência preserva significado e operação e, na ABNT, se também é previsível e consistente com a apresentação. |
| Cobertura do elemento focado | § 5.1.3, requisito. § 5.1.2, recomendação. | 2.4.11 (AA), 2.4.12 (AAA). | Verificar sobreposições e cabeçalhos fixos nas etapas F3–F6. Capturar o componente e registrar se a cobertura é parcial ou total, a origem e se um conteúdo aberto pelo usuário pode ser dispensado sem mover o foco. Aplicar os limiares e as condições próprios de cada fonte. |
| Fotos e imagens funcionais | § 5.2.1, § 5.2.2 e § 5.2.3, requisitos. | 1.1.1 (A). O propósito do link é registrado na linha seguinte quando aplicável. | Classificar cada imagem pelo papel efetivo. Foto informativa deve oferecer equivalente adequado; imagem que aciona um controle deve contribuir para comunicar sua função; imagem decorativa deve ser ignorável. Examinar grade e detalhe e registrar a justificativa, o HTML relevante e a árvore de acessibilidade. |
| Identificação do cartão e controles | § 5.7.4 para links, § 5.8.3 para botões e § 5.13.10 para nomes de componentes, requisitos. | 2.4.4 (A) se o cartão for link, 4.1.2 (A) para nome e função dos componentes. | Inspecionar a árvore de acessibilidade antes e depois do filtro. Confirmar que o controle identifica qual perfil abre e que a função é determinável. Se o cartão usar botão, julgar seu propósito como botão e só aplicar os itens de link onde houver links pertinentes. |
| Rótulos dos filtros | § 5.9.1, requisito. | 3.3.2 e 4.1.2 (A). | Comparar a identificação visual de cada filtro com seu nome acessível e verificar se cada seleção é determinável. A ABNT admite a alternativa de propósito visualmente evidente com nome acessível. Julgar separadamente os rótulos ou instruções necessários conforme a WCAG. |
| Atualização do total | § 5.13.8, requisito. | 4.1.3 (AA). | Verificar transições 6 → 1 → 0 → 6 em F3–F6. Inspecionar se a atualização é identificável programaticamente sem focar a mensagem. Quando disponível, conferir o anúncio com leitor de tela e registrar a versão e o texto anunciado. Inspecionar solução equivalente se não houver uma região viva convencional. |
| Refluxo | § 5.10.4, requisito. | 1.4.10 (AA). | Repetir acesso à grade, filtros e detalhe a 320 pixels CSS. Medir a largura rolável e inspecionar perda de informação ou funcionalidade. A grade de perfis proposta não depende de um leiaute bidimensional para conservar o significado. |

Usar Playwright para repetir ações, registrar foco, consultar a estrutura renderizada e capturar estados. A adequação de nomes e alternativas, a ordem de leitura, o anúncio e a cobertura visual exigem inspeção contextual. Quando executar auditoria automática adicional, registrar ferramenta, versão e estado da página. Uma saída automatizada sem violações não basta para concluir o julgamento.

## Registro por execução

| Execução e versão | Caso, largura e estado | Referência e item | Aplicabilidade e justificativa | Resultado | Evidência | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| A preencher | Ex.: F3, 390 px, resultado atualizado | Ex.: WCAG 4.1.3 (AA) | A preencher | A preencher | A preencher | A preencher |

Registrar **atende**, **não atende**, **não aplicável** ou **inconclusivo**. Reutilizar evidências quando sustentarem os dois julgamentos. Consolidar cada identificador uma vez por execução e referência. Uma falha confirmada em qualquer estado aplicável basta para marcar o item como não atendido no recorte. Quando faltar evidência em estado aplicável e não houver falha confirmada, usar inconclusivo. Justificar exclusões por não aplicabilidade.

Reportar contagens de cada resultado por grupo: requisitos ABNT, recomendações ABNT e critérios WCAG por nível. Manter os inconclusivos visíveis e decidir seu tratamento no cálculo antes da coleta oficial. Os números descrevem apenas os itens e estados da amostra.

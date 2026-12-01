# TCC de Acessibilidade

Pesquisa aplicada de Engenharia de Software sobre o uso de Agent Skills para orientar agentes de programação por IA na implementação de funcionalidades web responsivas e acessíveis. O experimento usará tarefas sintéticas em ambiente controlado e medirá atendimento aos critérios selecionados, correção funcional, custo, tempo e estabilidade entre execuções.

## Estado do projeto

O protocolo está em elaboração. A WCAG 2.2 de 12 de dezembro de 2024 está definida como referência internacional. A proposta em discussão coloca a ABNT NBR 17225:2025 como referência normativa principal e prevê duas Skills, cada uma fiel à sua referência. Os artefatos de todas as condições serão avaliados com métricas ABNT e WCAG separadas. [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

O desenho preliminar inclui C0–C4, desde o requisito funcional sem orientação explícita de acessibilidade até a Skill ABNT com auditoria e correção. C5 acrescentaria a Skill WCAG com o mesmo ciclo de correção. Quatro funcionalidades e cinco repetições por combinação compõem a referência histórica de dimensionamento. O tamanho final, a inclusão de C5 e o limite de correções serão definidos no protocolo.

## Documentos de trabalho

- [DECISIONS.md](DECISIONS.md) registra decisões consolidadas, propostas, condições experimentais e pendências.
- A [ficha de navegação responsiva](docs/ficha-navegacao-responsiva.md) descreve a primeira tarefa candidata do portal fictício e a verificação funcional.
- A [matriz de teclado e foco](docs/matriz-teclado-foco.md) define as verificações de acessibilidade para o primeiro ensaio.
- O arquivo local `CONTEXTO_TCC_ACESSIBILIDADE.md` preserva o planejamento anterior e os trabalhos correlatos já reunidos.
- A cópia local da ABNT NBR 17225:2025 é material de consulta. O texto integral está disponível para consulta no portal da Câmara dos Deputados. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf)

## Piloto da navegação

O [portal de Vila Clara em React com Next.js](benchmark/navegacao-next/README.md) é a base candidata para as próximas funcionalidades. A [reexecução da calibração](docs/evidencias-navegacao-next.md) reúne as capturas e os resultados dessa versão. O [ensaio inicial](docs/evidencias-navegacao.md) documenta a implementação estática usada para calibrar a matriz. A próxima etapa é revisar a matriz à luz dessa calibração antes de ampliar o recorte. O estudo exploratório em um projeto real fica para depois da comparação controlada.

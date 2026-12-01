# TCC de Acessibilidade

Pesquisa aplicada de Engenharia de Software sobre o uso de Agent Skills para orientar agentes de programação por IA na implementação de funcionalidades web responsivas e acessíveis. O experimento usará tarefas sintéticas em ambiente controlado e medirá atendimento aos critérios selecionados, correção funcional, custo, tempo e estabilidade entre execuções.

## Estado do projeto

O protocolo está em elaboração. A WCAG 2.2 de 12 de dezembro de 2024 está definida como referência internacional. A proposta em discussão coloca a ABNT NBR 17225:2025 como referência normativa principal e prevê duas Skills, cada uma fiel à sua referência. Os artefatos de todas as condições serão avaliados com métricas ABNT e WCAG separadas. [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

O desenho preliminar inclui C0–C4, desde o requisito funcional sem orientação explícita de acessibilidade até a Skill ABNT com auditoria e correção. C5 acrescentaria a Skill WCAG com o mesmo ciclo de correção. Quatro funcionalidades e cinco repetições por combinação compõem a referência histórica de dimensionamento. O tamanho final, a inclusão de C5 e o limite de correções serão definidos no protocolo.

## Documentos de trabalho

- [DECISIONS.md](DECISIONS.md) registra decisões consolidadas, propostas, condições experimentais e pendências.
- O arquivo local `CONTEXTO_TCC_ACESSIBILIDADE.md` preserva o planejamento anterior e os trabalhos correlatos já reunidos.
- A cópia local da ABNT NBR 17225:2025 é material de consulta. O texto integral está disponível para consulta no portal da Câmara dos Deputados. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf)

## Próximo passo — análise normativa

Começar pelo Anexo C da ABNT e conferir as correspondências na versão fixada da WCAG 2.2. Usar **teclado e foco** como primeiro recorte, pela relação direta com a funcionalidade de navegação responsiva. Para cada par ou grupo de itens, registrar o identificador e a seção de origem, a classificação ABNT ou o nível WCAG, a relação entre os itens, a aplicabilidade, as exceções, o método de verificação e a evidência esperada. Registrar também os itens sem correspondência confirmada. Redigir as regras de avaliação em linguagem própria.

A primeira entrega técnica será uma amostra revisada desse mapeamento, que servirá de base para a matriz de avaliação e para a implementação das Skills. A revisão dos trabalhos correlatos e o piloto deverão subsidiar o congelamento do protocolo.

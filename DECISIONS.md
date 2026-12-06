# Decisões do TCC de Acessibilidade

Registro inicial de 1º de dezembro de 2026. A base deste registro é o contexto local do TCC (`CONTEXTO_TCC_ACESSIBILIDADE.md`), o documento local “Projeto de Pesquisa - Acessibilidade.docx” e a conversa “Comparar WCAG ABNT”. O projeto de pesquisa descreve uma Skill e quatro condições. Esse desenho serve de referência histórica para a proposta abaixo e deverá ser conciliado com o texto acadêmico antes do congelamento do protocolo.

## Decisões consolidadas

| ID | Decisão | Implicação |
| --- | --- | --- |
| DEC-001 | Pesquisa aplicada em Engenharia de Software, com construção e avaliação experimental de um artefato. | Comparar formas de orientar o mesmo agente. A comparação entre código humano e código de IA fica fora do desenho. |
| DEC-002 | O experimento principal será em aplicações web responsivas, com funcionalidades sintéticas e sem depender de participantes humanos. | Usar requisitos funcionais padronizados e preservar código proprietário, dados pessoais e informações sigilosas. Mobile poderá ser um piloto exploratório separado. |
| DEC-004 | Adotar a WCAG 2.2, recomendação de 12 de dezembro de 2024, como referência internacional e base de comparação. | Fixar a edição nos artefatos e atualizar a referência bibliográfica do projeto. [W3C](https://www.w3.org/TR/2024/REC-WCAG22-20241212/) |
| DEC-007 | Usar Codex como ambiente do piloto e do experimento principal. | Usar a mesma configuração em todas as condições da etapa principal. A disponibilidade motivou a troca do ambiente originalmente planejado, Claude Code. O modelo e o nível de esforço ainda serão fixados. |
| DEC-008 | Usar Playwright e axe-core, com inspeção manual estruturada. | Combinar testes funcionais, auditoria automatizada e verificação contextual. Cada resultado deve ter evidência rastreável. |
| DEC-009 | Realizar repetições independentes em sessões novas. | Usar a mesma base limpa e versões fixadas das dependências. Registrar modelo, esforço, versões das Skills e ferramentas, horário, intervenções e artefatos da execução. |

## Propostas

### DEC-003 — ABNT NBR 17225:2025 como referência principal

Priorizar a norma brasileira pela aderência ao contexto do TCC e pela organização dos itens em torno de elementos e funcionalidades web. A WCAG permanece como referência internacional e base da segunda Skill. A escolha exige validar o mapeamento entre documentos, inclusive diferenças de escopo, exceções e classificação. [ABNT NBR 17225:2025, texto disponibilizado pela Câmara dos Deputados](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf)

### DEC-005 — Duas Skills fiéis às respectivas referências

Construir uma Skill ABNT e uma Skill WCAG. Cada uma representará, dentro do recorte experimental, a estrutura, o conteúdo, as exceções e o grau de exigência da sua referência. As duas terão o mesmo objetivo, fluxo de trabalho e acesso às ferramentas. A comparação avalia o efeito das duas abordagens como um todo. Diferenças observadas podem decorrer do conteúdo, da granularidade e da organização das instruções.

### DEC-006 — Matriz rastreável com métricas separadas

Avaliar todos os artefatos finais pelas duas referências, sob as mesmas regras de avaliação dentro de cada referência. Uma evidência poderá atender a itens de ambas quando a correspondência tiver sido validada.

- **ABNT NBR 17225:2025** — calcular a proporção de requisitos aplicáveis atendidos. Reportar o atendimento às recomendações aplicáveis separadamente.
- **WCAG 2.2** — calcular a proporção de critérios de sucesso aplicáveis atendidos no recorte de níveis definido no protocolo e discriminar os níveis avaliados.
- **Aplicabilidade e evidência** — excluir itens não aplicáveis dos respectivos denominadores, com justificativa. Registrar itens inconclusivos e congelar a regra de tratamento antes da coleta. Reportar numeradores e denominadores por referência. As taxas descrevem o atendimento no recorte avaliado.
- **Métricas secundárias** — correção funcional, regressões, quantidade e gravidade das violações, ciclos de correção, tokens, custo estimado, tempo, intervenções e variabilidade entre repetições.

### DEC-010 — Condições experimentais preliminares

| Condição | Orientação de acessibilidade | Ciclo adicional de auditoria e correção |
| --- | --- | --- |
| C0 | Requisito funcional sem orientação explícita de acessibilidade | Não |
| C1 | Requisito funcional com instrução genérica de acessibilidade | Não |
| C2 | Skill WCAG | Não |
| C3 | Skill ABNT | Não |
| C4 | Skill ABNT | Sim |
| C5 (opcional) | Skill WCAG | Sim |

A avaliação final será aplicada a todas as condições. C2 × C3 compara as Skills em uso simples. C3 × C4 estima o efeito do ciclo de correção com a Skill ABNT. C5 permitiria a comparação simétrica sob correção, incluindo C2 × C5 e C4 × C5. Caso entre no desenho, C4 e C5 deverão ter o mesmo limite de ciclos e procedimento de feedback.

O planejamento anterior previa quatro funcionalidades — autenticação e recuperação de acesso, formulário com validação, navegação responsiva e componente interativo complexo — e cinco repetições independentes por combinação de funcionalidade e condição. Eram 80 execuções no desenho de quatro condições. Mantidos esses parâmetros, seriam 100 com C0–C4 ou 120 com C5, excluindo piloto e análises secundárias. O número de funcionalidades e de repetições ainda será dimensionado.

### Controle de viés

Usar os mesmos requisitos funcionais, base inicial e configuração do agente entre condições. Aleatorizar ou contrabalancear a ordem e concentrar a coleta em um intervalo curto. Definir aplicabilidade, evidências, gravidade e regras de pontuação antecipadamente. Aplicar a mesma avaliação final em todos os grupos e ocultar a condição na inspeção manual quando viável. Desenvolver e ajustar as Skills com exemplos separados das tarefas da coleta oficial e congelar suas versões antes dessa coleta.

### Direitos autorais e uso de IA

Construir os catálogos, as Skills e a matriz com identificadores normativos, referências pontuais, regras operacionais em redação própria e exemplos próprios. Manter a cópia da ABNT como fonte de consulta e verificar as condições de uso e redistribuição antes de publicar trechos ou artefatos derivados. Documentar as ferramentas de IA usadas e suas funções, com revisão das saídas e referências pelo autor.

## Pendências antes do congelamento do protocolo

- [ ] Validar o mapeamento ABNT–WCAG a partir do Anexo C, incluindo correspondências parciais, diferenças de aplicabilidade e exceções.
- [ ] Revisar os trabalhos correlatos brasileiros e internacionais sobre agentes de programação, geração e reparo de código acessível, instruções especializadas e avaliação baseada em ABNT ou WCAG. Registrar bases, consultas, datas, critérios de seleção e referências verificadas. Usar os achados para revisar a justificativa e a contribuição do TCC.
- [ ] Atualizar a questão de pesquisa, os objetivos, as hipóteses e a metodologia do projeto de pesquisa conforme o desenho aprovado.
- [ ] Definir os níveis WCAG avaliados, o tratamento de recomendações ABNT e casos inconclusivos, a gravidade das violações e a estratégia de análise.
- [ ] Fixar a stack, o repositório-base, os requisitos das funcionalidades, o modelo e o nível de esforço. Confirmar o procedimento e o limite de iterações para correção.
- [ ] Dimensionar funcionalidades e repetições após o piloto, considerando variabilidade, custo e tempo. Decidir a inclusão de C5 e a viabilidade da análise secundária de esforço e do piloto móvel.

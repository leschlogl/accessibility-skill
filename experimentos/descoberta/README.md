# Pacote experimental — Descoberta de perfis

A [base Next.js e o enunciado](base/README.md) formam a entrada comum da tarefa. A [ficha de avaliação](avaliacao.md) é para uso do avaliador. A [versão visual do Encontro](../../benchmark/encontro/README.md) é referência de produto. O fluxo experimental tem um recorte próprio, com ordem fixa, dois filtros e consulta de perfil.

## Preparar uma execução

1. Copiar somente o conteúdo de `base/` para um diretório de trabalho novo, fora deste repositório, para cada execução. Usar ambiente e sessão novos. O agente deve ver apenas essa cópia e o material da condição atribuída.
2. Instalar com `npm ci` e conferir Node.js 22.21.1. Registrar o commit da base, modelo, condição e configuração da execução. Manter iguais a entrada funcional, a ferramenta e a base entre condições.
3. Fornecer o texto integral de [ENUNCIADO.md](base/ENUNCIADO.md). Para C0, fornecer esse único enunciado funcional. A orientação adicional de C1–C5 segue o [registro de decisões](../../DECISIONS.md).
4. Avaliar a entrega em outro ambiente, com a mesma ficha para todas as condições. Arquivar o código entregue e as evidências antes de iniciar outra execução.

A condição C5, as repetições, a configuração do agente e o procedimento de correção continuam sujeitos ao piloto. Este pacote permite uma verificação de ponta a ponta da montagem do ensaio. As [Skills ABNT e WCAG e o roteiro piloto](piloto-skills.md) estão preparados para a primeira rodada comparativa.

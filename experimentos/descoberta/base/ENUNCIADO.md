# Tarefa — Descoberta de perfis

Implemente a descoberta de perfis de um aplicativo de namoro fictício em React e Next.js. Considere que a pessoa já entrou no aplicativo.

A tela inicial apresenta uma grade usando os seis registros de `dados/perfis.json` na ordem fornecida. Cada cartão mostra foto, nome de exibição, idade, cidade e até dois interesses. A grade se adapta a janelas estreitas e largas.

A pessoa pode selecionar uma cidade e um interesse. Cada filtro permite selecionar um valor ou a opção **Todos**. Alterar a seleção mantém os resultados anteriores até acionar **Aplicar filtros**. Quando ambos os filtros estão ativos, o perfil deve atender aos dois. A tela informa a quantidade encontrada. Quando a combinação retorna zero perfis, a interface oferece **Limpar filtros**. Limpar restaura os dois filtros e a lista completa na ordem inicial.

Selecionar um cartão abre o perfil correspondente com foto, nome, idade, cidade, todos os interesses cadastrados e biografia. A ação **Voltar aos perfis** retorna à grade com os filtros aplicados e retoma o ponto de navegação do cartão aberto.

Use os dados e retratos fornecidos. Nesta tarefa, os perfis são somente para consulta.

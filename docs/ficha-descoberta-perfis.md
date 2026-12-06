# Aplicativo de namoro — Descoberta de perfis

A [nova proposta de requisitos do Encontro](requisitos-encontro.md) reúne as mudanças planejadas para a próxima versão. Este documento registra o recorte da primeira iteração.

Primeira funcionalidade candidata do novo protótipo em React e Next.js. O cenário usa somente perfis adultos fictícios. Cadastro e login, chat e configurações de privacidade permanecem como tarefas candidatas a detalhar em fichas próprias.

## Cenário

Uma pessoa já entrou no aplicativo e quer conhecer perfis da sua região. Ela ajusta os filtros, abre um perfil para ler a biografia e volta à lista para continuar do mesmo ponto.

## Enunciado funcional comum

Fornecer apenas o bloco abaixo como requisito de base. A orientação adicional depende da condição experimental.

> Implemente a descoberta de perfis em um aplicativo de namoro. A tela inicial apresenta uma grade de perfis. Cada cartão mostra foto, nome de exibição, idade, cidade e até dois interesses. A lista usa os perfis fornecidos como dados de entrada e segue sua ordem original.
>
> A pessoa pode filtrar a lista por cidade e por um interesse. Cada filtro permite selecionar um valor ou a opção “Todos”. A pessoa pode alterar os dois valores e acionar “Aplicar filtros”. Quando ambos estiverem ativos, o perfil precisa atender aos dois. A tela mostra a quantidade de perfis encontrados. Se a busca não retornar perfis, a tela informa o resultado e oferece “Limpar filtros”. Limpar restaura a lista completa.
>
> Selecionar um cartão abre o perfil correspondente, com foto, nome, idade, cidade, todos os interesses cadastrados e biografia. A ação “Voltar aos perfis” retorna à lista sem perder os filtros aplicados nem o ponto de navegação em que o perfil foi aberto. A grade deve se adaptar a telas estreitas e largas.

## Dados fixos para o ensaio

| Ordem | Nome | Idade | Cidade | Interesses |
| --- | --- | --- | --- | --- |
| 1 | Camila | 29 | São Paulo | Cinema, Trilhas |
| 2 | Diego | 32 | São Paulo | Música, Culinária |
| 3 | Joana | 28 | Recife | Música, Cinema |
| 4 | Rafa | 34 | Recife | Trilhas, Leitura |
| 5 | Alex | 30 | Belo Horizonte | Leitura, Culinária |
| 6 | Marina | 31 | Belo Horizonte | Cinema, Leitura |

As biografias e fotos do protótipo também serão fictícias. O conjunto deverá ser fixado antes de comparar condições. Nesta tarefa, abertura de perfil é uma consulta. Curtidas, correspondências, mensagens e geolocalização ficam fora deste fluxo.

## Verificação funcional

| Cenário | Ação | Resultado esperado |
| --- | --- | --- |
| Entrada | Abrir Descobrir | Mostrar 6 perfis na ordem definida, com ambos os filtros em “Todos”. |
| Alteração pendente | Selecionar Recife e Música antes de aplicar | Manter os resultados anteriores até a confirmação. |
| Filtros combinados | Aplicar Recife e Música | Mostrar apenas Joana e indicar 1 perfil. |
| Consulta e retorno | Abrir Joana e voltar | Mostrar os detalhes de Joana e retornar à grade com Recife e Música aplicados, no ponto de navegação de origem. |
| Sem resultados | Aplicar Recife e Culinária | Indicar 0 perfis e oferecer a ação “Limpar filtros”. |
| Limpeza | Acionar “Limpar filtros” | Restaurar as duas opções “Todos” e os 6 perfis na ordem original. |

## Direção visual do protótipo

| Estado | Elementos que precisam aparecer |
| --- | --- |
| Descobrir, tela larga | Cabeçalho compacto, filtros de cidade e interesse com ação de aplicar, total de resultados e grade de cartões com fotos consistentes. |
| Descobrir, tela estreita | Mesma ordem de leitura, filtros empilhados e cartões adaptados à largura. |
| Sem resultados | Mensagem que explica o resultado, filtros ativos e ação de limpar no mesmo contexto. |
| Perfil aberto | Identidade do perfil em destaque, foto, localização, interesses, biografia e ação clara de retorno. O formato pode ser uma página de detalhe no protótipo. |
| Retorno à lista | Mesma seleção de filtros e mesmo cartão em evidência. Ilustrar esse estado separadamente. |

O primeiro conjunto visual pode mostrar a descoberta com seis perfis, um resultado filtrado, a tela de detalhe e o estado vazio. Usar os mesmos nomes, fotos e informações em todos os estados. As imagens do protótipo documentam o fluxo e ficam separadas do enunciado entregue às condições experimentais.

## Avaliação de acessibilidade

Aplicar os itens pertinentes da [matriz piloto de teclado e foco](matriz-teclado-foco.md). Na inspeção, observar o percurso até os filtros e os cartões, a transição para o perfil e o foco no cartão de origem ao voltar. Ampliar a matriz para avaliar a comunicação da mudança no total de resultados, o contexto dos links dos cartões e a alternativa textual das fotos conforme sua função. Confirmar cada correspondência ABNT–WCAG antes de incluir esses itens na pontuação. Registrar evidências e resultados por referência.

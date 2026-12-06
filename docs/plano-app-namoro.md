# Plano funcional — Aplicativo de namoro fictício

A [nova proposta de requisitos do Encontro](requisitos-encontro.md) reúne as mudanças planejadas para a próxima versão. Este documento registra o recorte da primeira iteração.

## Escopo do protótipo

Aplicação web responsiva em React e Next.js, com seis áreas planejadas em conjunto. O cenário usa contas e perfis adultos fictícios. A descoberta mantém os seis perfis da [ficha já elaborada](ficha-descoberta-perfis.md). O protótipo terá navegação entre Descobrir, Conversas e Minha conta. Os dados e as respostas simuladas serão fixados para que cada cenário possa ser repetido.

## Funcionalidades, regras e telas

| Área | Regras de negócio propostas | Telas e estados para desenhar | O que avaliar no fluxo |
| --- | --- | --- | --- |
| **Login** | Entrar com uma conta de teste conhecida. Credenciais inválidas mantêm a pessoa na tela e exibem uma mensagem. Sair encerra a sessão simulada. | Formulário inicial, tentativa inválida e entrada bem-sucedida. | Rótulos e instruções, recuperação após erro, operação com teclado e restrições artificiais ao preenchimento ou à colagem. |
| **Cadastro** | Pedir nome de exibição, e-mail, senha e confirmação de idade adulta no cenário fictício. Validar campos no envio e conservar os valores válidos durante a correção. Após concluir, abrir Descobrir. | Formulário inicial, formulário com erros e confirmação seguida da entrada. | Identificação de erros, instruções e retomada do preenchimento. Manter a ficha de cadastro separada de login. |
| **Descoberta de perfis** | Mostrar a lista em ordem fixa. Aplicar cidade e interesse em conjunto. Indicar a quantidade encontrada e permitir limpar a seleção. | Grade ampla e compacta, resultado filtrado, nenhum resultado e retorno à posição de origem. | Percurso por teclado, identificação dos cartões, comunicação do novo total e adaptação ao tamanho da tela. |
| **Perfil de outra pessoa** | Exibir foto, nome de exibição, idade, cidade, interesses e biografia. Voltar preserva os filtros e o ponto de origem na grade. | Detalhe de perfil e retorno com o mesmo cartão em evidência. | Estrutura de leitura, alternativa textual das imagens conforme sua função, transição e retorno do foco. |
| **Chat** | Abrir uma conversa fictícia existente. Enviar texto não vazio e acrescentar a mensagem ao histórico. Uma resposta simulada pode chegar enquanto o campo contém um rascunho. O rascunho permanece disponível e o campo continua operável. | Lista de conversas, histórico, envio de mensagem e chegada de resposta com o campo em uso. | Identificação de interlocutor e mensagem, ordem de leitura, atualização dinâmica e permanência do foco durante a composição. |
| **Configurações da conta** | Alterar a visibilidade do perfil e salvar a preferência. A opção de ocultar retira o perfil da descoberta no cenário simulado. Cancelar descarta mudanças ainda não salvas. Ao reabrir, mostrar o estado salvo. | Estado inicial, mudança pendente, confirmação e preferência reaberta. | Nome e estado dos controles, comunicação do resultado, recuperação após cancelamento e persistência verificável. |

## Percursos para o protótipo visual

1. **Entrada.** Tentar entrar, corrigir um erro e chegar a Descobrir. A variante de cadastro começa com uma conta nova.
2. **Descoberta.** Aplicar um filtro combinado, abrir um perfil e voltar com a seleção preservada. Mostrar o estado vazio em uma segunda combinação.
3. **Conversa.** Abrir uma conversa existente, começar a escrever e receber uma resposta simulada, depois enviar a mensagem.
4. **Privacidade.** Mudar a visibilidade do perfil, salvar e reabrir as configurações para conferir a preferência.

Os visuais devem mostrar os estados intermediários, as mensagens e as transições em larguras estreita e larga. Os primeiros quadros serão os de Descoberta e Perfil, pois já têm dados e cenários descritos em uma ficha funcional.

## Recorte experimental provisório

| Tarefa candidata | Ponto de partida comum | Resultado verificável |
| --- | --- | --- |
| Autenticação e cadastro | Conta de teste e conjunto de entradas válidas e inválidas | A pessoa entra, cria uma conta e consegue corrigir entradas rejeitadas. A aplicação deverá permitir avaliar qual dos dois fluxos oferece maior cobertura no recorte final. |
| Descoberta e perfil | Sessão simulada ativa e seis perfis fixos | A grade é filtrada, o perfil correspondente abre e o retorno preserva o contexto. |
| Chat | Sessão ativa e conversa com histórico fixo | O envio aparece no histórico. Uma resposta simulada durante a composição mantém o rascunho. |
| Configurações | Sessão ativa e preferência inicial conhecida | Salvar e cancelar produzem os estados esperados. Reabrir mostra a preferência salva. |

O plano do produto cobre as seis áreas. As quatro tarefas candidatas são agrupamentos provisórios para o experimento. Cada tarefa terá sua ficha, seus dados iniciais e seu enunciado funcional comum. Para reduzir dependências entre tarefas, o chat começa com uma conversa existente e as áreas autenticadas recebem uma sessão simulada. A resposta do chat será disparada de forma controlada no ensaio, para que o evento ocorra enquanto a pessoa está compondo.

Antes de congelar o recorte, verificar a sobreposição entre formulários de entrada, cadastro e configurações e validar os itens aplicáveis da ABNT e da WCAG. As soluções de referência, os visuais e os testes de avaliação ficam separados da base entregue ao agente.

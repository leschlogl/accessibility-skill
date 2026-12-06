# Encontro — Requisitos do produto e recorte experimental

**Estado.** Base de requisitos para a iteração visual do Encontro. O protótipo cobre o percurso principal de descoberta, conexão e conversa e os estados de privacidade e bloqueio. A galeria e a troca de foto permanecem pendentes. As fichas experimentais serão atualizadas após a revisão deste recorte. [Protótipo local](../benchmark/encontro/README.md)

## Referências de produto

| Aplicativo | Comportamento documentado | Aplicação proposta no Encontro |
| --- | --- | --- |
| **Bumble** | A área de descoberta aproxima pessoas por interesses e objetivos. A ajuda também documenta um fluxo específico de abertura de conversa após o match. [Descoberta](https://support.bumble.com/hc/en-us/articles/28423668110621-Using-the-Discover-tab) · [Início de conversas](https://support.bumble.com/hc/en-us/articles/36679912947229-How-conversations-start-on-Bumble) | Mostrar interesses e intenção no perfil, com acesso rápido a preferências. Simplificar o início de conversa para o ensaio. |
| **Tinder** | A conversa depende de interesse mútuo. A descoberta oferece preferências de idade e distância, e pausá-la preserva as conversas existentes. [Mensagens](https://www.help.tinder.com/hc/en-us/articles/115003341183-How-do-I-message-someone) · [Preferências de descoberta](https://www.help.tinder.com/hc/en-us/articles/115003340963-Discovery-Settings) | Vincular o chat à reciprocidade e distinguir pausa de descoberta de encerramento da conta. |
| **ROMEO** | A descoberta permite explorar outras localidades. Contatos salvos permitem reencontrar perfis; a documentação também descreve campos opcionais de perfil. [Explorar localidades](https://support.romeo.com/hc/en-us/articles/360002486177-How-do-I-use-the-Travel-feature) · [Contatos](https://support.romeo.com/hc/en-us/articles/360002603218-How-do-I-manage-my-contacts) · [Dados de perfil](https://www.romeo.com/en/privacy/) | Usar cidade escolhida para a descoberta, perfis com contexto e uma área de perfis salvos. |
| **Grindr** | A grade reúne perfis e filtros. O produto documenta o controle de distância e trata bloqueio e denúncia como ações distintas. [Grade](https://help.grindr.com/hc/en-us/articles/12155355365011-The-Grid) · [Privacidade](https://help.grindr.com/hc/en-us/articles/4402749200915-In-app-privacy-features) · [Bloqueio e denúncia](https://help.grindr.com/hc/en-us/articles/1500008659902-Blocking-reporting-profiles) | Fazer da grade a tela principal e dar acesso a controles de privacidade e segurança a partir do perfil e da conversa. |

## Modelo de interação

O Encontro é um aplicativo web responsivo de namoro entre adultos. A proposta combina **descoberta por grade e proximidade** com **conversa após interesse mútuo**. O fluxo principal é descobrir → abrir perfil → demonstrar interesse → confirmar conexão recíproca → conversar. Os dois lados, os perfis e os eventos são simulados com dados fixos no protótipo.

- **Salvar perfil** é uma ação privada e reversível. O perfil aparece em Salvos e a outra pessoa não recebe aviso.
- **Curtir** registra interesse. A curtida unilateral tem estado próprio. Apenas a reciprocidade cria uma conexão e habilita o chat.
- **Desfazer conexão** encerra a possibilidade de novas mensagens. **Bloquear** impede descoberta mútua e novas interações, com gestão em Bloqueados. **Denunciar** registra um motivo na simulação e oferece bloqueio separadamente.
- Qualquer pessoa com conexão ativa pode iniciar a conversa. Limites de tempo, assinaturas, destaques pagos, algoritmos de recomendação e gestos obrigatórios ficam fora da primeira versão.

## Requisitos para o próximo protótipo

| ID | Área | Regra observável | Estados que precisam de tela |
| --- | --- | --- | --- |
| EN-01 | Entrada e sessão | Uma conta de teste pode entrar e sair. O cadastro exige nome de exibição, e-mail, senha e confirmação de maioridade. Um erro de envio preserva os valores válidos durante a correção. A descoberta exige sessão ativa. | Entrada, credenciais inválidas, cadastro com erros, sessão ativa. |
| EN-02 | Perfil próprio | A pessoa pode editar nome de exibição, cidade, bio, intenção e interesses. Pronomes são opcionais. Pode escolher a foto principal a partir de uma galeria fictícia e conferir a prévia. Salvar aplica as alterações; cancelar mantém os dados anteriores. | Perfil atual, edição, foto selecionada, erro de validação, prévia salva. |
| EN-03 | Descoberta | Mostrar uma grade centrada nas fotos, com nome, idade, cidade e distância aproximada quando disponível. Cidade, interesse e faixa de idade podem ser combinados. A ordem por proximidade usa dados fixos da cidade selecionada. Ao aplicar filtros, o total muda e o estado vazio permite limpá-los. Abrir um perfil e voltar preserva filtros, posição e cartão de origem. | Grade ampla e estreita, filtros ativos, resultado único, estado vazio, retorno. |
| EN-04 | Perfil de outra pessoa e Salvos | Exibir galeria de fotos, nome, idade, cidade, bio, intenção e interesses. Campos opcionais só aparecem quando preenchidos. Permitir salvar e remover dos Salvos sem registrar curtida. Fotos avançam e retornam por controles explícitos. | Perfil, galeria, salvo, removido, lista de Salvos vazia ou preenchida. |
| EN-05 | Curtidas e conexões | Permitir curtir a partir do perfil, com confirmação de estado. No conjunto de teste, há perfis com e sem interesse recíproco predefinido. Só uma curtida recíproca cria uma conexão; repetições da ação não duplicam a conexão. A confirmação oferece abrir conversa ou continuar na descoberta. | Sem curtida, curtida sem reciprocidade, conexão criada, conexão encerrada. |
| EN-06 | Conversas | A caixa de entrada lista conexões com última mensagem e indicação de não lidas. Uma conexão ativa permite enviar texto não vazio. Uma chegada simulada preserva o rascunho e o elemento em edição. A tela informa se o envio falhou e permite tentar de novo preservando o texto. | Caixa de entrada, conversa vazia, mensagem enviada, recebida durante edição, erro e nova tentativa. |
| EN-07 | Privacidade | Pausar o perfil retira sua exibição para novas pessoas e preserva as conversas ativas. Distância e atividade online têm controles independentes. A prévia de mensagens afeta apenas a notificação simulada. Cada alteração tem confirmação e pode ser conferida ao reabrir as configurações. | Perfil ativo ou pausado, distância e atividade ocultas, preferências salvas. |
| EN-08 | Segurança e encerramento de interação | Perfil e conversa oferecem bloquear ou denunciar. Bloquear exige confirmação, remove o perfil da descoberta e dos Salvos e impede novos envios naquele chat. Desbloquear permite voltar a descobrir o perfil, com curtidas e conexões anteriores encerradas. Denunciar pede categoria e oferece bloquear como ação adicional. A coleta usa eventos fictícios. | Confirmação de bloqueio, perfil bloqueado, gestão de bloqueados, formulário de denúncia e confirmação. |

## Recorte do TCC

As tarefas partem de estados independentes. Assim, a medição do chat não depende de o agente ter implementado o cadastro ou o match. O agente recebe o enunciado funcional e os dados iniciais da tarefa. Os visuais de referência, a matriz ABNT–WCAG e as evidências esperadas ficam com a avaliação.

| Tarefa candidata | Estado inicial fixo | Desfecho funcional | O que operacionalizar na matriz |
| --- | --- | --- | --- |
| **Descoberta e perfil** | Sessão ativa e catálogo com combinações conhecidas de cidade, idade e interesse. | Filtrar, abrir um perfil e voltar à posição de origem. | Grade e controles por teclado, foco de retorno, alternativa das fotos e comunicação dos resultados. |
| **Cadastro e edição de perfil** | Conta de teste e formulário com dados válidos e inválidos. | Corrigir erro no cadastro, editar a bio e conferir a prévia salva. | Rótulos, instruções, identificação de erro, preenchimento e evidência contextual. |
| **Conexão e conversa** | Uma curtida não recíproca, uma recíproca e uma conversa já ativa como cenário independente. | Distinguir os dois resultados da curtida; enviar e receber mensagem sem perda de rascunho. | Mensagens de estado, foco na confirmação, identificação de mensagens e recuperação de falha. |
| **Privacidade e bloqueio** | Perfil ativo e uma conexão existente. | Pausar a descoberta mantendo a conversa; em ensaio separado, bloquear e confirmar que o envio fica indisponível. | Sentido dos controles, confirmação e cancelamento, comunicação das consequências e foco após remoção. |

A separação acima é provisória. Se cadastro e edição duplicarem grande parte das verificações, o piloto pode usar um deles como tarefa principal e manter o outro no protótipo visual. A cobertura deve ser definida pelos itens aplicáveis e suas diferenças verificadas nas duas referências, com pontuação separada.

## Primeira rodada visual

Desenhar o percurso **grade → perfil → conexão → conversa**, nas variantes ampla e estreita. A grade deve priorizar fotos, posição dos filtros e acesso ao contexto do perfil. O detalhe deve deixar claras as ações **Salvar** e **Curtir**. Em seguida, representar a edição de perfil e os estados de privacidade e bloqueio. A identidade visual e as telas serão próprias do Encontro.

# Ficha funcional piloto — Navegação responsiva

**Contexto experimental.** O portal municipal fictício reúne serviços e solicitações de moradores. A navegação responsiva é a primeira tarefa candidata. Formulário de solicitação, recuperação de acesso e tabela de solicitações permanecem como possibilidades para o mesmo portal.

## Enunciado comum às condições

Entregar apenas o bloco abaixo como requisito funcional de base. A orientação adicional dependerá da condição experimental.

> Implemente a navegação principal de um portal fictício de serviços municipais. A navegação oferece três destinos: Início, Serviços e Minhas solicitações. Cada destino deve exibir uma página com o título correspondente e conteúdo fictício suficiente para identificar a página.
>
> Em uma janela de 390 pixels CSS de largura, a lista de destinos fica fechada ao carregar Início. Um controle chamado “Menu” abre a lista e permite fechá-la sem mudar de página. Selecionar um destino exibe a página correspondente e fecha a lista.
>
> Em uma janela de 1280 pixels CSS de largura, os três destinos aparecem diretamente no cabeçalho. Cada destino pode ser selecionado sem abrir um painel. Ao navegar entre páginas, o cabeçalho continua disponível.

## Verificação funcional

| Cenário | Ação | Resultado esperado |
| --- | --- | --- |
| Janela de 390 px, em Início | Carregar a página | O controle Menu está disponível e a lista está fechada. |
| Janela de 390 px, lista fechada | Acionar Menu | Os três destinos ficam disponíveis. |
| Janela de 390 px, lista aberta | Acionar Menu novamente | A lista fecha e a página atual permanece. |
| Janela de 390 px, lista aberta | Selecionar Serviços ou Minhas solicitações | A página correspondente aparece, a lista fecha e o cabeçalho continua disponível. Reabrir o menu e selecionar Início confirma o retorno. |
| Janela de 1280 px | Selecionar cada um dos três destinos | A página correspondente aparece e os três destinos continuam disponíveis no cabeçalho. |

As larguras são propostas para o piloto. O ponto de transição entre as variantes, a estrutura de rotas e o estilo visual ficam a cargo da implementação. Nesta tarefa, as páginas de destino usam conteúdo estático fictício.

## Avaliação de acessibilidade

Aplicar a matriz depois da implementação em todas as condições, mantendo a avaliação separada do enunciado comum. Usar as duas larguras da ficha, com o menu aberto e fechado quando aplicável. Registrar a sequência de teclas, o elemento focado, os estados da interface, as capturas e o julgamento por item de cada referência. [Matriz piloto de teclado e foco](matriz-teclado-foco.md)

Para calibrar a avaliação, criar uma implementação de referência e uma variação controlada com sobreposição parcial ou total do elemento focado. Conferir se as evidências permitem julgar cada item separadamente. Essas versões de calibração ficam fora das execuções oficiais.

## Etapa exploratória posterior

Após o experimento controlado, a transferência para um projeto real poderá ser examinada em ambiente de teste, com autorização de uso e dados de teste. O objetivo será observar como as Skills se comportam com componentes, convenções e fluxos existentes. A seleção do projeto e o protocolo dessa etapa ficam em aberto. Seus resultados serão apresentados separadamente dos resultados do portal fictício.

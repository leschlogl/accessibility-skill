# Tarefa — Conversa com recebimento e reenvio

Implemente a tela de uma conversa do Encontro, um aplicativo de namoro fictício, em React e Next.js. A conversa com Joana já está aberta. Use o histórico fornecido e o transporte simulado da base.

Na tela inicial, apresente a conversa com Joana, as mensagens iniciais em ordem cronológica e um campo para escrever e enviar uma mensagem. Cada mensagem deve mostrar quem a escreveu. Use o horário das mensagens quando fornecido nos dados. A interface deve funcionar em telas estreitas e largas.

O envio de uma mensagem vazia ou composta somente por espaços deve ser rejeitado, indicando que é preciso escrever uma mensagem. Uma mensagem recebida durante a composição deve aparecer uma única vez no histórico, identificada como enviada por Joana. Informe a chegada à pessoa que está escrevendo e permita que ela continue do mesmo ponto, com seu rascunho preservado.

Ao enviar um texto válido, use o transporte da base. A primeira tentativa válida falha. Informe a falha, mantenha o texto disponível e permita tentar de novo. A tentativa seguinte enviada ao transporte é bem-sucedida. Exiba então a mensagem de saída uma única vez no histórico, identifique o remetente e limpe o campo. Uma tentativa com erro não deve aparecer como mensagem enviada.

Esta tarefa trata de uma única conversa de texto. O transporte roda localmente e o evento de recebimento é disparado pelo avaliador.

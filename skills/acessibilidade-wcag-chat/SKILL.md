---
name: acessibilidade-wcag-chat
description: Orienta a implementação da conversa do Encontro pelos critérios aplicáveis da WCAG 2.2 de 12 de dezembro de 2024.
---

# Implementar a conversa com a WCAG

Leia `ENUNCIADO.md` e use o histórico e o transporte entregues. Preserve requisitos funcionais, dados, dependências e o contrato do transporte.

- **Perceptível (1.3.1 A e 1.4.10 AA).** Exponha relações necessárias do campo, de seus avisos e da autoria no histórico. Em 320 pixels CSS, mantenha histórico, campo, mensagens e recuperação utilizáveis sem perda de conteúdo nem rolagem em duas dimensões.
- **Operável (2.1.1, 2.1.2, 2.4.3 e 2.5.3 A, 2.4.7 e 2.4.11 AA).** Permita operação e saída por teclado, mantenha a sequência significativa e o indicador visível e evite que conteúdo da aplicação encubra completamente um controle focado. Inclua o rótulo visível no nome acessível cabível. Como verificações adicionais do recorte, permita todas as ações por teclado e impeça cobertura parcial criada pelo autor (2.1.3 e 2.4.12 AAA).
- **Compreensível (3.3.1 e 3.3.2 A, 3.3.3 AA).** Identifique o campo e descreva por texto a entrada vazia, com a ação conhecida para corrigir o problema. A falha do transporte é outro estado. Preserve o texto e ofereça a recuperação prevista na tarefa.
- **Robusto (4.1.2 A e 4.1.3 AA).** Exponha nomes, funções e estados aplicáveis e comunique programaticamente a chegada, a falha e outros avisos de status presentes, sem mover o foco para o aviso. Mantenha autoria e ordem no histórico. Preserve foco, cursor e rascunho quando chegar mensagem durante a composição. Evite notificações programáticas redundantes para a mesma ocorrência.

Compile e verifique o percurso disponível na base. Relate o que executou e os limites das verificações. A orientação cobre este recorte. [WCAG 2.2 de 12/12/2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

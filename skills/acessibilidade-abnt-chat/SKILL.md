---
name: acessibilidade-abnt-chat
description: Orienta a implementação da conversa do Encontro pelos itens aplicáveis da ABNT NBR 17225:2025.
---

# Implementar a conversa com a ABNT

Leia `ENUNCIADO.md` e use o histórico e o transporte entregues. Preserve requisitos funcionais, dados, dependências e o contrato do transporte.

- **Teclado e foco (§ 5.1).** Garanta operação e saída por teclado, indicador visível e ordem previsível e coerente com a apresentação (5.1.1, 5.1.4, 5.1.6 e 5.1.13). Mantenha pelo menos parte do elemento com foco visível diante de sobreposições da aplicação (5.1.3). Busque visibilidade integral do controle focado e operação de todas as ações por teclado (recomendações 5.1.2 e 5.1.12).
- **Campo e ações (§§ 5.8, 5.9 e 5.13).** Identifique o campo com rótulo associado e as ações com nomes significativos (5.8.3, 5.9.1, 5.9.3 e 5.13.10). Inclua o texto do rótulo visível no nome acessível cabível (5.13.7).
- **Validação (§ 5.9).** Para entrada vazia, indique por texto qual campo precisa de correção e a ação conhecida para corrigir o problema (5.9.9 e 5.9.10). A falha do transporte é outro estado. Preserve o texto e ofereça a recuperação prevista na tarefa.
- **Mensagens de status (§ 5.13).** Exponha programaticamente a chegada, a falha e outros avisos de status presentes sem mover o foco para o aviso (5.13.8). Mantenha autoria e ordem no histórico. Preserve o foco, o cursor e o rascunho quando chegar uma mensagem durante a composição. Evite notificações programáticas redundantes para a mesma ocorrência.
- **Refluxo (§ 5.10.4).** Em 320 pixels CSS, mantenha histórico, campo, mensagens e recuperação utilizáveis sem perda de conteúdo nem rolagem em duas dimensões.

Compile e verifique o percurso disponível na base. Relate o que executou e os limites das verificações. A orientação cobre este recorte. [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf)

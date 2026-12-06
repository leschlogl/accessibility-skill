---
name: acessibilidade-wcag
description: Orienta a implementação da descoberta de perfis com os critérios aplicáveis da WCAG 2.2 de 12 de dezembro de 2024.
---

# Implementar descoberta de perfis com a WCAG

Leia `ENUNCIADO.md` e implemente a funcionalidade solicitada com os dados e retratos fornecidos. Use as regras abaixo no recorte da tarefa. Preserve o comportamento funcional e as dependências fixadas da base.

## Perceptível

- **1.1.1 (A).** Classifique a imagem segundo sua função no contexto. Quando informativa, ofereça um equivalente que preserve o que ela comunica. Se for o único conteúdo de um controle, o equivalente deve identificar seu propósito. Se for redundante ou decorativa, permita que seja ignorada. Evite inferir características sensíveis pelo retrato.
- **1.4.10 (AA).** Em 320 pixels CSS, mantenha grade, filtros e detalhe utilizáveis sem perda de conteúdo ou operação e sem exigir rolagem em duas dimensões. O fluxo proposto não depende de um leiaute bidimensional.

## Operável

- **2.1.1 e 2.1.2 (A).** Permita aplicar filtros, abrir um perfil, voltar e limpar usando teclado, sem depender de um ritmo específico. Garanta saída dos controles por teclado. Se a saída exigir um método incomum, informe como usá-lo.
- **2.4.3 (A) e 2.4.7 (AA).** Preserve significado e operação na sequência e torne visível o indicador. Ao abrir o perfil, mantenha a próxima ação encontrável. Ao voltar, retome o cartão de origem e preserve os filtros.
- **2.4.4 (A).** Para links, deixe o destino identificável pelo texto ou pelo contexto determinado programaticamente.
- **2.4.11 (AA).** Evite que conteúdo da aplicação encubra completamente um componente focado. Se conteúdo aberto pelo usuário encobrir o componente, verifique se é possível revelá-lo sem mover o foco.
- **2.1.3 e 2.4.12 (AAA).** Como verificações adicionais do recorte, permita todas as operações por teclado, sem exceção de trajetória, e impeça cobertura até parcial de componentes focados por conteúdo criado pelo autor.

## Compreensível e robusto

- **3.3.2 (A).** Forneça rótulos ou instruções que identifiquem a entrada esperada em cada filtro.
- **4.1.2 (A).** Exponha nomes e funções dos controles e estados ou valores aplicáveis. Diferencie controles que abrem perfis diferentes.
- **4.1.3 (AA).** Exponha a atualização da quantidade de perfis, inclusive zero, em um estado que tecnologia assistiva possa apresentar sem mover o foco para a mensagem.

## Entrega

Execute a compilação e as verificações disponíveis. Durante a implementação, confira o fluxo com teclado, o retorno da consulta, o estado vazio e a adaptação da página. Relate o que executou, qualquer limitação encontrada e os itens pertinentes às decisões tomadas. A avaliação externa ocorre em outro ambiente.

A orientação cobre um recorte da [WCAG 2.2 de 12/12/2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/).

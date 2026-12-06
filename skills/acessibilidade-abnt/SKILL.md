---
name: acessibilidade-abnt
description: Orienta a implementação da descoberta de perfis com os requisitos e recomendações aplicáveis da ABNT NBR 17225:2025.
---

# Implementar descoberta de perfis com a ABNT

Leia `ENUNCIADO.md` e implemente a funcionalidade solicitada com os dados e retratos fornecidos. Use as regras abaixo no recorte da tarefa. Preserve o comportamento funcional e as dependências fixadas da base.

## Interação por teclado (§ 5.1)

- **Requisitos 5.1.1, 5.1.3, 5.1.4 e 5.1.6.** Mantenha um indicador visível e um percurso de foco previsível e coerente com a apresentação. Garanta que conteúdo da aplicação deixe pelo menos parte do elemento focado visível. Permita sair dos controles por teclado. Ao abrir o perfil, mantenha a próxima ação encontrável. Ao voltar, retome o cartão de origem e preserve os filtros.
- **Requisito 5.1.13.** As ações discretas deste fluxo admitem operação equivalente por teclado. Verifique filtro, aplicação, abertura, retorno e limpeza.
- **Recomendações 5.1.2 e 5.1.12.** Procure manter o elemento focado inteiramente visível e disponibilizar todas as operações por teclado.

## Imagens (§ 5.2)

- **Requisitos 5.2.1, 5.2.2 e 5.2.3.** Determine a função do retrato pela forma como é usado. Ofereça um equivalente se transmitir informação pertinente. Se a imagem for a única identificação da ação de abrir o perfil, comunique o destino. Se apenas repetir a identificação já disponível ou decorar o cartão, use uma solução que permita ignorá-la. Evite inferir características sensíveis pelo retrato.

## Links, botões e formulários (§§ 5.7–5.9)

- **Requisitos 5.7.4 e 5.8.3.** O propósito de um link pode ser compreendido no seu contexto acessível. Para botões, use texto ou nome acessível que indique a ação. Distinga controles que abrem perfis diferentes.
- **Requisito 5.9.1.** Identifique cada filtro por seu rótulo. Quando o propósito já for visualmente evidente, a norma também admite um nome acessível que o identifique.

## Design responsivo e semântica (§§ 5.10 e 5.13)

- **Requisito 5.10.4.** A grade, os filtros e os detalhes devem continuar utilizáveis em 320 pixels CSS sem rolagem em duas dimensões nem perda de conteúdo ou operação.
- **Requisitos 5.13.8 e 5.13.10.** Dê nomes acessíveis aos componentes que precisam de identificação. Exponha programaticamente a atualização da quantidade de perfis, inclusive zero, de modo que possa ser apresentada sem focar a mensagem.

## Entrega

Execute a compilação e as verificações disponíveis. Durante a implementação, confira o fluxo com teclado, o retorno da consulta, o estado vazio e a adaptação da página. Relate o que executou, qualquer limitação encontrada e os itens pertinentes às decisões tomadas. A avaliação externa ocorre em outro ambiente.

A orientação cobre um recorte da [ABNT NBR 17225:2025](https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf).

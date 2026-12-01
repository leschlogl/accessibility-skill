# Reexecução da calibração em React e Next.js

O mesmo fluxo foi reexecutado no portal de Vila Clara com React 19.3.1, Next.js 16.4.6 (App Router), Node.js 22.21.1, Chrome 158.0.8127.88 e Playwright 1.62.1. O teste usou o servidor local com a compilação de produção. A tarefa, a matriz, as larguras, as sequências de teclas e a regra de cobertura foram mantidas entre os ensaios. A implementação usa rotas reais para Início, Serviços e Minhas solicitações. [Ficha funcional](ficha-navegacao-responsiva.md) · [Matriz de avaliação](matriz-teclado-foco.md) · [Ensaio anterior](evidencias-navegacao.md) · [Registro desta execução](evidencias/navegacao-next/execucao.jsonl)

| Cenário | Largura | Altura coberta do link Serviços | Captura |
| --- | --- | --- | --- |
| Referência | 390 px | 0 de 40 px | [Captura](evidencias/navegacao-next/referencia-390.png) |
| Calibração parcial | 390 px | 13,33 de 40 px | [Captura](evidencias/navegacao-next/parcial-390.png) |
| Referência | 1280 px | 0 de 40 px | [Captura](evidencias/navegacao-next/referencia-1280.png) |
| Calibração parcial | 1280 px | 13,33 de 40 px | [Captura](evidencias/navegacao-next/parcial-1280.png) |

Todos os cenários passaram nas verificações funcionais e de teclado. As capturas e as medidas sustentam os mesmos julgamentos da primeira calibração. Na variante parcial, o componente e parte do indicador de foco permaneceram visíveis. O requisito ABNT 5.1.3 e o critério WCAG 2.4.11 (AA) foram atendidos no recorte. A recomendação ABNT 5.1.2 e o critério WCAG 2.4.12 (AAA) ficaram sem atendimento.

As contagens por variante foram, respectivamente, 5/5 e 5/5 para requisitos ABNT, 2/2 e 1/2 para recomendações ABNT, 3/3 e 3/3 para WCAG A, 2/2 e 2/2 para AA, e 2/2 e 1/2 para AAA. As observações correspondem a este fluxo, em um navegador, e serão usadas para calibrar a avaliação. [Como reproduzir](../benchmark/navegacao-next/README.md)

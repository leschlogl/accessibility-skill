# Encontro — Base da tarefa de conversa

Use Node.js 22.21.1. Na raiz desta pasta, rode `npm ci` e `npm run dev`. O aplicativo abre em `http://localhost:3000`. Use `npm run build` para compilar a entrega.

- `ENUNCIADO.md` descreve a funcionalidade.
- `dados/conversa.json` contém os participantes, o histórico e a mensagem recebida de teste.
- `dados/transporte.mjs` contém os estímulos comuns. Use o mesmo transporte durante toda a sessão da conversa, mantendo a instância entre renderizações.

## Contrato do transporte

Crie uma instância com `criarTransporte()` no cliente. `aoReceber(callback)` registra a função que recebe a nova mensagem e retorna a função de remoção do registro. A mensagem é entregue na primeira ocorrência do evento `encontro:receber-mensagem` no navegador. Eventos posteriores são ignorados nessa instância.

`enviar(texto)` retorna uma promessa com `{ ok: true, mensagem }` ou `{ ok: false, motivo }`. Entrada vazia retorna `mensagem-vazia` sem consumir a falha programada. A primeira tentativa com texto válido retorna `falha-temporaria`; as seguintes são aceitas. Recarregar a conversa inicia um novo ensaio. Preserve os dados, o transporte e as versões fixadas da base.

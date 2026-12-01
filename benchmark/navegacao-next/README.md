# Piloto de navegação em React e Next.js

A versão em React usa o App Router do Next.js e serve como candidata a base técnica do experimento. O portal tem três rotas com conteúdo fictício. O menu compacto abre e fecha, e a navegação leva o foco ao título do destino. A URL `/?calibracao=parcial` ativa a variação de cobertura de foco.

## Executar localmente

Usar Node.js 22, Chrome e as dependências fixadas no arquivo de versões. Nesta pasta, executar os comandos abaixo.

```sh
npm ci
npm run build
npm start
```

O portal estará disponível em `http://localhost:3000`. Em outro terminal, na mesma pasta, executar `npm run verify` para repetir os quatro cenários em Chrome. O script atualiza as capturas na pasta de evidências e imprime os resultados no terminal. Use `PORTAL_URL` para um endereço alternativo e `EVIDENCE_DIR` para salvar as capturas fora da pasta do TCC.

[Resultados da calibração](../../docs/evidencias-navegacao-next.md)

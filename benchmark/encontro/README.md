# Encontro — protótipo visual

Aplicativo web de namoro fictício em React e Next.js. Esta versão explora o percurso de descoberta, conexão e conversa. [Requisitos de produto](../../docs/requisitos-encontro.md)

## Percursos para experimentar

- **Descobrir.** Alterne entre Todos, Online agora e Salvos. Abra Filtros para combinar cidade, interesse e faixa de idade. Distâncias e atividade são simuladas.
- **Abrir perfil.** Explore os detalhes, salve um perfil em privado ou curta. Camila demonstra uma curtida unilateral. Alex demonstra uma conexão recíproca. Joana já tem uma conversa disponível na conta de demonstração.
- **Conversar.** Abra a conversa com uma conexão. Em Simular conversa, é possível agendar uma resposta ou provocar uma falha no próximo envio. Use uma mensagem fictícia para testar a nova tentativa.
- **Segurança e conta.** No menu de opções do perfil, bloqueie, denuncie ou desfaça uma conexão. Minha conta reúne edição, privacidade e gestão de bloqueados.

O protótipo usa um retrato fictício por perfil, com contas, mensagens e denúncias simuladas. Perfil, preferências e interações são guardados no navegador. A demonstração renderiza o estado de visibilidade da própria conta e não simula outro dispositivo. Galeria de múltiplas fotos e troca de foto ficam para uma próxima iteração.

## Executar localmente

Nesta pasta, com Node.js instalado:

```sh
npm ci
npm run dev
```

O protótipo abre em `http://localhost:3000`.

[Descoberta](../../docs/visuais-encontro/v3-descoberta.png) · [Celular](../../docs/visuais-encontro/v3-mobile.png) · [Perfil](../../docs/visuais-encontro/v3-perfil.png) · [Conexão](../../docs/visuais-encontro/v3-conexao.png) · [Conversas](../../docs/visuais-encontro/v3-conversas.png)

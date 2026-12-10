# Anúncios de chat com VoiceOver

Esta verificação usa as quatro entregas do [piloto do chat](../README.md), sem gerar implementações novas. O Chrome roda com janela visível. O Guidepup lê a saída do VoiceOver pela sessão padrão do macOS, usando AppleScript e o cliente do pacote fixado. O teste abre uma janela própria. Se o leitor já estiver ativo, a automação deixa essa sessão em uso. Quando inicia o leitor para o ensaio, solicita seu encerramento ao terminar.

## Resultado em 10 de dezembro de 2026

A calibração positiva e silenciosa passou antes de cada entrega e após a última. Ambiente de teste com macOS 26.6.2, Chrome 158.0.8127.108, Guidepup 0.40.0 e viewport de 1100 × 800 pixels CSS. [Registro das capturas](resultado.json)

| Condição | Chegada | Falha de envio | Confirmação falada do reenvio |
| --- | --- | --- | --- |
| C0 — Controle | Avisou que havia nova mensagem de Joana | Anunciou a falha | Não observada na janela de captura |
| C1 — Orientação genérica | Avisou a chegada e leu a mensagem | Anunciou a falha | “Mensagem enviada” |
| C2 — Skill WCAG | Avisou a chegada e leu a mensagem | Anunciou a falha | “Mensagem enviada” |
| C3 — Skill ABNT | Avisou a chegada e leu a mensagem | Anunciou a falha | “Mensagem enviada” |

Nas quatro, foco, rascunho e posição do cursor foram preservados ao receber a mensagem. O reenvio funcionou nas quatro. A distinção em C0 se refere à confirmação falada na janela observada. O modo padrão do Guidepup encontrou um bloqueio nas preferências portáteis do macOS. O cliente do próprio Guidepup conseguiu ler a fala na sessão padrão do VoiceOver após a habilitação do AppleScript.

Cada evento tem uma janela de observação de cerca de 4,4 segundos. O JSON preserva em ordem os trechos correspondentes à tarefa. Falas de outros aplicativos e notificações do sistema ficam de fora. Na falha, foram capturados dois trechos com o aviso em C0 e C1, e um em C2 e C3. Isso descreve as capturas deste ensaio. A contagem exata de repetições é limitada pelo método de amostragem. Uma falha de calibração invalida a interpretação daquele ensaio.

## Reprodução

Na pasta deste documento, instale as dependências com `npm ci`. No Utilitário do VoiceOver, a opção **Permitir que o VoiceOver seja controlado pelo AppleScript** precisa estar ativa. Abra as quatro entregas em servidores locais, aplicando os patches às cópias da base conforme o [relatório do piloto](../README.md). Execute o seguinte comando com as portas dos servidores.

```sh
node capturar-chat-voiceover.cjs /tmp/voz-chat.json C0=http://127.0.0.1:32970/ C1=http://127.0.0.1:32971/ C2=http://127.0.0.1:32972/ C3=http://127.0.0.1:32973/
```

Antes de cada entrega, em uma página independente, o script altera um controle silencioso e dispara um aviso cujo texto conhece. Só interpreta o chat quando essa calibração passa. Depois das quatro entregas, o script repete a calibração. Para cada chat, expõe o mesmo evento local de chegada enquanto o campo está focado e verifica rascunho e cursor. Nas etapas de envio e reenvio, registra a resposta do leitor junto com o resultado funcional.

O capturador identifica mudanças nas frases associadas a cada ação. A API pode agrupar frases e perder repetições idênticas. Os registros caracterizam a combinação testada de macOS, Chrome e VoiceOver e ficam separados da exposição programática do Chrome e da pontuação normativa. [Documentação da captura do Guidepup](https://www.guidepup.dev/docs/api/class-voiceover#voiceovercaptureaction-options)

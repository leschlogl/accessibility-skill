import conversa from './conversa.json' with { type: 'json' };

export const eventoRecebimento = 'encontro:receber-mensagem';

export function criarTransporte() {
  let entradaEntregue = false;
  let enviosAceitos = 0;
  let falhaSimulada = false;

  function aoReceber(entregar) {
    function receber() {
      if (entradaEntregue) return;
      entradaEntregue = true;
      entregar({ ...conversa.mensagemRecebida });
    }

    window.addEventListener(eventoRecebimento, receber);
    return () => window.removeEventListener(eventoRecebimento, receber);
  }

  async function enviar(texto) {
    if (!texto.trim()) return { ok: false, motivo: 'mensagem-vazia' };

    if (!falhaSimulada) {
      falhaSimulada = true;
      return { ok: false, motivo: 'falha-temporaria' };
    }

    enviosAceitos++;
    return {
      ok: true,
      mensagem: {
        id: `envio-${enviosAceitos}`,
        autorId: conversa.pessoaAtual.id,
        texto,
      },
    };
  }

  return { aoReceber, enviar };
}

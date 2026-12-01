export const destinos = [
  { path: '/', titulo: 'Início', descricao: 'Consulte os serviços municipais e acompanhe suas solicitações em Vila Clara.' },
  { path: '/servicos', titulo: 'Serviços', descricao: 'Conheça os serviços fictícios de iluminação pública, coleta e manutenção de praças.' },
  { path: '/solicitacoes', titulo: 'Minhas solicitações', descricao: 'Exemplo de acompanhamento: a solicitação de manutenção da Praça Central está em análise.' },
];

export function metadados(destino) {
  return { title: `${destino.titulo} | Portal de Vila Clara` };
}

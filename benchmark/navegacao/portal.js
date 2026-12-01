const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navegacao');
const heading = document.querySelector('h1');
const description = document.querySelector('#descricao');
const overlay = document.querySelector('#sobreposicao');
const serviceLink = navigation.querySelector('[href="#servicos"]');
const compact = window.matchMedia('(max-width: 44rem)');
const partialCover = new URLSearchParams(location.search).get('calibracao') === 'parcial';

const pages = new Map([
  ['#inicio', ['Início', 'Consulte os serviços municipais e acompanhe suas solicitações em Vila Clara.']],
  ['#servicos', ['Serviços', 'Conheça os serviços fictícios de iluminação pública, coleta e manutenção de praças.']],
  ['#solicitacoes', ['Minhas solicitações', 'Exemplo de acompanhamento: a solicitação de manutenção da Praça Central está em análise.']],
]);

function positionOverlay() {
  if (!partialCover) return;
  const box = serviceLink.getBoundingClientRect();
  overlay.hidden = box.height === 0;
  Object.assign(overlay.style, {
    left: `${box.left - 6}px`,
    top: `${box.top - 6}px`,
    width: `${box.width + 12}px`,
    height: `${box.height / 3 + 6}px`,
  });
}

function setExpanded(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  positionOverlay();
}

function showPage(moveFocus) {
  const route = pages.has(location.hash) ? location.hash : '#inicio';
  const [title, content] = pages.get(route);
  heading.textContent = title;
  description.textContent = content;
  document.title = `${title} | Portal de Vila Clara`;

  for (const link of navigation.querySelectorAll('a')) {
    if (link.hash === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  setExpanded(false);
  if (moveFocus) heading.focus();
}

menu.addEventListener('click', () => setExpanded(menu.getAttribute('aria-expanded') === 'false'));
document.querySelector('.cabecalho').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && compact.matches && menu.getAttribute('aria-expanded') === 'true') {
    event.preventDefault();
    menu.focus();
    setExpanded(false);
  }
});
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link?.hash === location.hash) showPage(true);
});
window.addEventListener('hashchange', () => showPage(true));
window.addEventListener('resize', positionOverlay);
compact.addEventListener('change', () => setExpanded(false));
showPage(false);

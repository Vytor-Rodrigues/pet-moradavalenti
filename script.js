/* =========================================================
   Morada Valenti — comportamento da página
   (modelo para clínicas veterinárias e pet shops)
   ========================================================= */

/* ---------- DADOS DA LOJA: edite aqui ---------- */
const LOJA = {
  // WhatsApp com DDI + DDD, só dígitos
  whatsapp: '5551998819358',
  telefone: '+5551998819358',
  // Endereço completo, usado no mapa e no link "Como chegar"
  mapa: 'Rua Rio Pardo, 139 - Teópolis, Esteio - RS, 93260-480',
  // Horário por dia da semana (0 = domingo). null = fechado.
  horario: [
    null,                                        // domingo
    [[9, 12], [13, 18]], [[9, 12], [13, 18]], [[9, 12], [13, 18]],
    [[9, 12], [13, 18]], [[9, 12], [13, 18]],    // segunda a sexta
    [[9, 18]],                                   // sábado
  ],
};

/* ---------- SERVIÇOS ---------- */
const AREAS = { estetica: 'Estética', gatos: 'Gatos', loja: 'Loja', telebusca: 'Telebusca' };
const SERVICOS = [
  { id: 'banho-tosa', nome: 'Banho e tosa', area: 'estetica', destaque: true,
    desc: 'Banho caprichado e tosa das mais variadas raças, com técnicas e acabamentos exclusivos.',
    img: 'https://images.pexels.com/photos/6816866/pexels-photo-6816866.jpeg', alt: 'Tosa em um yorkshire numa mesa de estética' },
  { id: 'telebusca', nome: 'Telebusca', area: 'telebusca', destaque: true,
    desc: 'Buscamos e levamos seu pet em automóvel com ar-condicionado, com agilidade e segurança.',
    img: 'https://images.pexels.com/photos/25372314/pexels-photo-25372314.jpeg', alt: 'Cachorro olhando pela janela do carro' },
  { id: 'loja', nome: 'Rações e medicamentos', area: 'loja', destaque: true,
    desc: 'Linha completa de rações e medicamentos das melhores marcas, na loja ou pelo iFood.',
    img: 'https://images.pexels.com/photos/2409503/pexels-photo-2409503.jpeg', alt: 'Golden retriever sentado ao ar livre' },
  { id: 'hidratacao', nome: 'Hidratação de pelos', area: 'estetica',
    desc: 'Hidratação para deixar o pelo macio, brilhante e saudável.',
    img: 'https://images.pexels.com/photos/6816860/pexels-photo-6816860.jpeg', alt: 'Cachorrinho de pelo longo sendo escovado' },
  { id: 'primeiro-banho', nome: 'Primeiro banho', area: 'estetica',
    desc: 'Cuidado especial no primeiro banho do filhote, sem estresse.',
    img: 'https://images.pexels.com/photos/6493446/pexels-photo-6493446.jpeg', alt: 'Filhote dourado segurado nas mãos' },
  { id: 'unhas', nome: 'Unhas e ouvidos', area: 'estetica',
    desc: 'Corte de unhas, limpeza de ouvidos e cuidados de higiene.',
    img: 'https://images.pexels.com/photos/12612095/pexels-photo-12612095.jpeg', alt: 'Corte de unhas de um pet' },
  { id: 'gatos', nome: 'Estética felina', area: 'gatos',
    desc: 'Serviços exclusivos para gatos, com manejo calmo e cuidadoso.',
    img: 'https://images.pexels.com/photos/7516099/pexels-photo-7516099.jpeg', alt: 'Gato de pelo longo sendo escovado' },
  { id: 'acessorios', nome: 'Acessórios', area: 'loja',
    desc: 'Brinquedos, caminhas, coleiras e tudo para o conforto do seu pet.',
    img: 'https://images.pexels.com/photos/130764/pexels-photo-130764.jpeg', alt: 'Filhote branco brincando com uma bolinha' },
  { id: 'ifood', nome: 'Pedido pelo iFood', area: 'loja',
    desc: 'Peça rações e produtos pelo iFood e receba em casa.',
    img: 'https://images.pexels.com/photos/8434727/pexels-photo-8434727.jpeg', alt: 'Cachorro comendo ração no potinho' },
];

const temWhats = Boolean(LOJA.whatsapp);
const linkContato = (msg) => temWhats
  ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`
  : LOJA.telefone ? `tel:${LOJA.telefone}` : '#contato';
const alvoLink = temWhats ? ' target="_blank" rel="noopener"' : '';
const acaoAgendar = temWhats ? 'Agendar no WhatsApp' : LOJA.telefone ? 'Ligar e agendar' : 'Agendar na clínica';

/* ---------- Cards ---------- */
const urlFoto = (s, w) => `${s.img}?auto=compress&cs=tinysrgb&w=${w}`;
const msgServico = (s) => `Olá! Gostaria de agendar ${s.nome.toLowerCase()} na Morada Valenti.`;

function cardDestaque(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span></header>
      <img src="${urlFoto(s, 600)}" alt="${s.alt}" loading="lazy">
      <footer><span class="ref">${AREAS[s.area]}</span>
        <a class="mini" href="${linkContato(msgServico(s))}"${alvoLink}>Agendar ↗</a></footer>
    </article>`;
}

function cardGrade(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span><span class="ref">${AREAS[s.area]}</span></header>
      <img src="${urlFoto(s, 800)}" alt="${s.alt}" loading="lazy">
      <p class="desc">${s.desc}</p>
      <a class="zap" href="${linkContato(msgServico(s))}"${alvoLink}>
        ${acaoAgendar} <span aria-hidden="true">↗</span>
      </a>
    </article>`;
}

document.getElementById('destaques')
  .insertAdjacentHTML('afterbegin', SERVICOS.filter((s) => s.destaque).slice(0, 3).map(cardDestaque).join(''));

/* ---------- Grade de serviços ---------- */
const grade = document.getElementById('grade');
let filtroAtual = 'todos';

function renderGrade() {
  const lista = SERVICOS.filter((s) => filtroAtual === 'todos' || s.area === filtroAtual);
  grade.innerHTML = lista.map(cardGrade).join('');
}

function aplicarFiltro(f) {
  filtroAtual = f;
  document.querySelectorAll('[data-filtro]').forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.filtro === f));
  renderGrade();
}

document.querySelectorAll('[data-filtro]').forEach((b) =>
  b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));
document.querySelectorAll('[data-filtro-link]').forEach((a) =>
  a.addEventListener('click', () => aplicarFiltro(a.dataset.filtroLink)));

/* ---------- Links de contato e mapa ---------- */
document.querySelectorAll('[data-contato]').forEach((a) => {
  a.href = linkContato(a.dataset.contato);
  if (temWhats) { a.target = '_blank'; a.rel = 'noopener'; }
});
if (temWhats) {
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Fale no WhatsApp'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Agendar no WhatsApp'; });
} else if (LOJA.telefone) {
  // sem WhatsApp: os botões ligam, então o ícone do topo vira um telefone
  document.querySelectorAll('.btn-whats svg').forEach((svg) => {
    svg.innerHTML = '<path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.8a1 1 0 0 1-.3 1.2L9.5 8.8a11 11 0 0 0 5.7 5.7l1.2-1.5a1 1 0 0 1 1.2-.3l2.8 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1.5 1.5 0 0 1-1.5 1.2C10.6 18.6 5.4 13.4 5.4 5a1.5 1.5 0 0 1 1.2-1.5z"/>';
  });
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Ligar para a clínica'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Ligar e agendar'; });
}
const comoChegar = document.getElementById('como-chegar');
if (LOJA.mapa) {
  comoChegar.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapa)}`;
  const mapa = document.querySelector('.mapa');
  mapa.querySelector('iframe').src = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapa)}&output=embed`;
  mapa.hidden = false;
} else {
  comoChegar.hidden = true;
}

/* ---------- Aberta agora? (no horário de Porto Alegre) ---------- */
const fmtHora = (h) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
};

// Devolve { aberta, texto } para um dia da semana (0 = domingo) e uma hora decimal.
function calcularStatus(dia, agora) {
  const hoje = LOJA.horario[dia] || [];
  const periodo = hoje.find(([abre, fecha]) => agora >= abre && agora < fecha);
  if (periodo) return { aberta: true, texto: `Aberta agora · até as ${fmtHora(periodo[1])}` };

  // ainda abre hoje? (antes de abrir ou na pausa do almoço)
  const proximoHoje = hoje.find(([abre]) => abre > agora);
  if (proximoHoje) {
    const jaAbriu = hoje.some(([abre]) => abre <= agora);
    return {
      aberta: false,
      texto: jaAbriu
        ? `Pausa para almoço · reabre às ${fmtHora(proximoHoje[0])}`
        : `Fechada · abre hoje às ${fmtHora(proximoHoje[0])}`,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const periodos = LOJA.horario[d];
    if (!periodos || !periodos.length) continue;
    const quando = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
    return { aberta: false, texto: `Fechada · abre ${quando} às ${fmtHora(periodos[0][0])}` };
  }
  return { aberta: false, texto: 'Fechada' };
}

// atualiza todos os selos de status (o do topo e o do contato)
function statusLoja() {
  const selos = document.querySelectorAll('[data-aberto]');
  if (!LOJA.horario.length) { document.querySelectorAll('[data-status]').forEach((el) => { el.hidden = true; }); return; }
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (t) => partes.find((p) => p.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  const agora = Number(pega('hour')) + Number(pega('minute')) / 60;
  const { aberta, texto } = calcularStatus(dia, agora);
  selos.forEach((el) => { el.classList.toggle('aberta', aberta); el.textContent = texto; });
}
statusLoja();
setInterval(statusLoja, 60000);

/* ---------- Cabeçalho: fundo ao rolar + item ativo ---------- */
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('rolado', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const linksMenu = [...document.querySelectorAll('.menu a')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${en.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- Menu no celular ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const aberto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !aberto);
  toggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('aberto');
  }
});

/* ---------- Parallax leve na foto do topo ---------- */
const fotoHero = document.querySelector('.hero-foto');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let agendado = false;
function parallax() {
  agendado = false;
  if (semMovimento.matches) return;
  const y = Math.min(window.scrollY, 900);
  fotoHero.style.setProperty('--parallax', `${(y * 0.12).toFixed(1)}px`);
}
window.addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(parallax); }
}, { passive: true });

/* ---------- Revelar ao rolar ---------- */
const obsReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visto'); obsReveal.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => obsReveal.observe(el));

/* ---------- Início ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
renderGrade();

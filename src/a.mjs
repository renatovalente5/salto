// Proposta A «Pódio»: o site todo a preto, como as páginas do estudo de identidade. A palavra SALTO desenhada enche a
// capa; os modelos em filas por tipo, em cartões escuros com o desenho a branco; letras Space Mono (a mono do estudo
// é a Cartograph, paga) e Albert Sans no texto corrido; o bege kraft só nos números e no que está escolhido.
import { livroReclamacoes } from '../legal-comum/index.mjs';
import { ANO, esc, url, icone, waUrl, WA_GERAL, waModelo, FORA, MODELOS, TIPOS, tipo, modelosDo, urlModelo, outros, numero } from './util.mjs';
import { INICIO, PAGINAS, MENU, avisoExemplos, avisoModelo, CANAIS, canalHtml, identificacaoLinha, formEncomenda, ERRO } from './conteudo.mjs';
import { desenho, marcaSvg } from './desenhos.mjs';
import { paginas } from './paginas.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const atual = (pg, id) => (pg.id === id || (id === 'modelos' && pg.id === 'modelo') ? ' aria-current="page"' : '');

function cabecalho(pg) {
  const links = MENU().filter((l) => l.id !== 'encomendar').map((l) => `<a href="${l.href}"${atual(pg, l.id)}>${esc(l.t)}</a>`).join('');
  return `<header class="topo${pg.inicio ? ' topo--capa' : ''}" data-cabecalho>
  <div class="topo__in">
    <a class="topo__marca" href="${url('/')}" aria-label="Salto — início">${marcaSvg('palavra', { classe: 'marca topo__palavra', rotulo: 'Salto' })}</a>
    <nav class="topo__nav" aria-label="Principal">${links}<a class="botao botao--pequeno" href="${url('/encomendar/')}"${atual(pg, 'encomendar')}>Pedir orçamento</a></nav>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu">${icone('menu', 'icone i-abrir')}${icone('fechar', 'icone i-fechar')}<span class="i-abrir">Menu</span><span class="i-fechar">Fechar</span></button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <nav class="menu__nav" aria-label="Menu">
      <a href="${url('/modelos/')}">Modelos</a>
      ${TIPOS.map((t) => `<a class="menu__sub" href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)}</a>`).join('')}
      <a href="${url('/encomendar/')}">Pedir orçamento</a>
      <a href="${url('/contactos/')}">Contactos</a>
    </nav>
    <a class="menu__wa" href="${waUrl(WA_GERAL)}" ${FORA}>${icone('whatsapp')}<span>WhatsApp</span></a>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__in">
    <div class="rodape__marca">
      <a href="${url('/')}" aria-label="Salto — início">${marcaSvg('logotipo', { classe: 'marca rodape__logo', rotulo: 'Salto' })}</a>
      <p>Medalhas e troféus para provas.</p>
    </div>
    <nav class="rodape__col" aria-labelledby="r-modelos">
      <h2 id="r-modelos">Modelos</h2>
      <ul>${TIPOS.map((t) => `<li><a href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)}</a></li>`).join('')}<li><a href="${url('/modelos/')}">Todos os modelos</a></li></ul>
    </nav>
    <nav class="rodape__col" aria-labelledby="r-ajuda">
      <h2 id="r-ajuda">Ajuda</h2>
      <ul><li><a href="${url('/encomendar/')}">Pedir orçamento</a></li><li><a href="${url('/contactos/')}">Contactos</a></li><li><a href="${waUrl(WA_GERAL)}" ${FORA}>WhatsApp</a></li></ul>
    </nav>
  </div>
  <div class="rodape__base" data-rodape-fim>
    <span class="rodape__copy">© ${ANO} Salto</span>
    <span class="rodape__legais"><a href="${url('/termos/')}">Termos</a><a href="${url('/privacidade/')}">Privacidade</a>${livroReclamacoes()}</span>
  </div>
  ${assinatura({ tom: 'preto' })}
</footer>`;
}

const cartao = (m, { rotulo = true } = {}) => `<li class="cartao" data-tipo="${m.tipo}">
  <a href="${urlModelo(m)}">
    <span class="cartao__arte">${desenho(m.desenho)}</span>
    <span class="cartao__texto"><span class="cartao__num">${numero(m)}</span><span class="cartao__nome">${esc(m.nome)}</span>${rotulo ? `<span class="cartao__tipo">${esc(tipo(m.tipo).um)}</span>` : ''}</span>
  </a>
</li>`;

function inicio() {
  const filas = TIPOS.map((t, i) => `<section class="seccao" aria-labelledby="t-${t.id}">
  <div class="seccao__cab">
    <h2 id="t-${t.id}">${esc(t.nome)}</h2>
    <a class="ligacao" href="${url(`/modelos/?tipo=${t.id}`)}">Ver ${t.id === 'medalhas' ? 'todas' : 'todos'} ${icone('seta')}</a>
  </div>
  ${i === 0 && avisoExemplos() ? `<p class="aviso">${avisoExemplos()}</p>` : ''}
  <ul class="cartoes" data-fila-lista>${modelosDo(t.id).map((m) => cartao(m, { rotulo: false })).join('')}</ul>
</section>`).join('\n');
  return `<section class="capa" aria-labelledby="capa-titulo">
  <div class="capa__in">
    ${marcaSvg('palavra', { classe: 'marca capa__palavra', rotulo: 'Salto' })}
    <div class="capa__base">
      <h1 class="capa__titulo" id="capa-titulo">${esc(INICIO.titulo)}</h1>
      <div class="capa__lado">
        <p class="capa__frase">${esc(INICIO.frase)}</p>
        <div class="capa__acoes">
          <a class="botao" href="${url('/modelos/')}">Ver os modelos ${icone('seta')}</a>
          <a class="botao botao--contorno" href="${url('/encomendar/')}">Pedir orçamento</a>
        </div>
      </div>
    </div>
  </div>
</section>
<div class="filas">
${filas}
</div>`;
}

const cabPagina = (p, extra = '') => `<header class="pagina__cab">
  <h1>${esc(p.titulo)}</h1>
  <p>${esc(p.frase)}</p>${extra}
</header>`;

function paginaModelos() {
  const filtros = [['', 'Todos'], ...TIPOS.map((t) => [t.id, t.nome])].map(([id, n], i) => `<button type="button" data-filtro="${id}" aria-pressed="${i === 0}">${esc(n)}</button>`).join('');
  return `<section class="pagina">
  ${cabPagina(PAGINAS.modelos)}
  <div class="filtros" role="group" aria-label="Mostrar">${filtros}</div>
  ${avisoExemplos() ? `<p class="aviso">${avisoExemplos()}</p>` : ''}
  <ul class="grelha" data-modelos>${MODELOS.map((m) => cartao(m)).join('')}</ul>
</section>`;
}

function paginaModelo(m) {
  const t = tipo(m.tipo);
  return `<article class="ficha">
  <a class="voltar" href="${url('/modelos/')}">${icone('setaEsq')}<span>Modelos</span></a>
  <div class="ficha__grelha">
    <div class="ficha__arte">${desenho(m.desenho, { rotulo: `${m.nome}: desenho de exemplo` })}</div>
    <div class="ficha__info">
      <p class="ficha__tipo">${esc(t.um)} <span>${numero(m)}</span></p>
      <h1>${esc(m.nome)}</h1>
      ${avisoModelo(m) ? `<p class="aviso">${avisoModelo(m)}</p>` : ''}
      <p class="ficha__frase">Diga-nos a prova, a data e quantas peças precisa.</p>
      <a class="botao" href="${url(`/encomendar/?modelo=${m.id}`)}">Pedir orçamento ${icone('seta')}</a>
      <a class="ficha__wa" href="${waUrl(waModelo(m))}" ${FORA}>${icone('whatsapp')}<span>Ou fale connosco pelo WhatsApp</span></a>
    </div>
  </div>
</article>
<section class="seccao seccao--mais" aria-labelledby="t-outros">
  <div class="seccao__cab"><h2 id="t-outros">Outros modelos</h2><a class="ligacao" href="${url('/modelos/')}">Ver todos ${icone('seta')}</a></div>
  <ul class="cartoes" data-fila-lista>${outros(m, 3).map((x) => cartao(x, { rotulo: false })).join('')}</ul>
</section>`;
}

const paginaEncomendar = () => `<section class="pagina pagina--pedido">
  ${cabPagina(PAGINAS.encomendar)}
  ${formEncomenda()}
</section>`;

const paginaContactos = () => `<section class="pagina pagina--contactos">
  ${cabPagina(PAGINAS.contactos)}
  <div class="canais">${CANAIS().map((c) => canalHtml(c, 'canal')).join('')}</div>
  ${identificacaoLinha()}
</section>`;

const legal = (doc) => `<section class="pagina pagina--legal">
  ${cabPagina(doc)}
  <div class="texto">${doc.html()}</div>
</section>`;

const erro = () => `<section class="pagina pagina--erro">
  ${cabPagina(ERRO)}
  <div class="capa__acoes"><a class="botao" href="${url('/')}">Início</a><a class="botao botao--contorno" href="${url('/modelos/')}">Ver os modelos</a></div>
</section>`;

export const variante = {
  nome: 'Pódio',
  tema: '#000000',
  fontes: ['space-mono-700.woff2', 'albert-sans.woff2'],
  cabecalho,
  rodape,
  paginas: () => paginas({ inicio, modelos: paginaModelos, modelo: paginaModelo, encomendar: paginaEncomendar, contactos: paginaContactos, legal, erro }),
};

// Proposta C «Molde»: branca e técnica. A capa mostra a construção do símbolo tirada do estudo de identidade (as seis
// peças e o símbolo que fazem); os modelos em fichas sobre papel quadriculado; tudo em JetBrains Mono (a mono do
// estudo é a Cartograph, paga); cabeçalho numa cápsula que flutua, com a faixa branca a desvanecer por trás.
import { livroReclamacoes } from '../legal-comum/index.mjs';
import { ANO, esc, url, icone, waUrl, WA_GERAL, waModelo, FORA, MODELOS, TIPOS, tipo, modelosDo, urlModelo, outros, numero } from './util.mjs';
import { INICIO, PAGINAS, avisoExemplos, avisoModelo, CANAIS, canalHtml, identificacaoLinha, formEncomenda, ERRO } from './conteudo.mjs';
import { desenho, marcaSvg, construcao } from './desenhos.mjs';
import { paginas } from './paginas.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const atual = (pg, id) => (pg.id === id || (id === 'modelos' && pg.id === 'modelo') ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-cabecalho>
  <div class="topo__capsula">
    <a class="topo__marca" href="${url('/')}" aria-label="Salto — início">${marcaSvg('palavra', { classe: 'marca topo__palavra', rotulo: 'Salto' })}</a>
    <nav class="topo__nav" aria-label="Principal">
      <a href="${url('/modelos/')}"${atual(pg, 'modelos')}>Modelos</a>
      <a href="${url('/contactos/')}"${atual(pg, 'contactos')}>Contactos</a>
    </nav>
    <a class="botao botao--pequeno topo__pedir" href="${url('/encomendar/')}"${atual(pg, 'encomendar')}>Pedir orçamento</a>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu">${icone('menu', 'icone i-abrir')}${icone('fechar', 'icone i-fechar')}<span class="i-abrir">Menu</span><span class="i-fechar">Fechar</span></button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <nav class="menu__nav" aria-label="Menu">
      <a href="${url('/modelos/')}"><span>01</span>Modelos</a>
      ${TIPOS.map((t) => `<a class="menu__sub" href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)}</a>`).join('')}
      <a href="${url('/encomendar/')}"><span>02</span>Pedir orçamento</a>
      <a href="${url('/contactos/')}"><span>03</span>Contactos</a>
    </nav>
    <a class="botao menu__wa" href="${waUrl(WA_GERAL)}" ${FORA}>${icone('whatsapp')}<span>Falar pelo WhatsApp</span></a>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__in">
    <div class="rodape__marca">
      <a href="${url('/')}" aria-label="Salto — início">${marcaSvg('palavra', { classe: 'marca rodape__palavra', rotulo: 'Salto' })}</a>
      <p>Medalhas e troféus para provas.</p>
    </div>
    <nav class="rodape__nav" aria-label="Rodapé">
      <a href="${url('/modelos/')}">Modelos</a>
      <a href="${url('/encomendar/')}">Pedir orçamento</a>
      <a href="${url('/contactos/')}">Contactos</a>
      <a href="${waUrl(WA_GERAL)}" ${FORA}>WhatsApp</a>
    </nav>
  </div>
  <div class="rodape__base" data-rodape-fim>
    <span class="rodape__copy">© ${ANO} Salto</span>
    <span class="rodape__legais"><a href="${url('/termos/')}">Termos</a><a href="${url('/privacidade/')}">Privacidade</a>${livroReclamacoes()}</span>
  </div>
  ${assinatura()}
</footer>`;
}

// a ficha de um modelo na grelha: o desenho sobre o papel quadriculado, o número, o nome e o tipo
const peca = (m) => `<li class="peca" data-tipo="${m.tipo}">
  <a href="${urlModelo(m)}">
    <span class="peca__arte">${desenho(m.desenho)}<span class="peca__num">${numero(m)}</span></span>
    <span class="peca__texto"><span class="peca__nome">${esc(m.nome)}</span><span class="peca__tipo">${esc(tipo(m.tipo).um)}</span></span>
  </a>
</li>`;

const contagem = (n) => String(n).padStart(2, '0');

function inicio() {
  return `<section class="capa" aria-labelledby="capa-titulo">
  <div class="capa__texto">
    <h1 class="capa__titulo" id="capa-titulo">${esc(INICIO.titulo)}</h1>
    <p class="capa__frase">${esc(INICIO.frase)}</p>
    <div class="capa__acoes">
      <a class="botao" href="${url('/modelos/')}">Ver os modelos ${icone('seta')}</a>
      <a class="botao botao--contorno" href="${url('/encomendar/')}">Pedir orçamento</a>
    </div>
  </div>
  <div class="capa__figura">${construcao({ classe: 'construcao' })}</div>
</section>
<section class="seccao" aria-labelledby="t-modelos">
  <div class="seccao__cab">
    <h2 id="t-modelos">Modelos</h2>
    <nav class="seccao__tipos" aria-label="Tipos de modelo">${TIPOS.map((t) => `<a href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)} <span>${contagem(modelosDo(t.id).length)}</span></a>`).join('')}</nav>
  </div>
  ${avisoExemplos() ? `<p class="aviso">${avisoExemplos()}</p>` : ''}
  <ul class="pecas">${MODELOS.map(peca).join('')}</ul>
</section>`;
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
  <ul class="pecas" data-modelos>${MODELOS.map(peca).join('')}</ul>
</section>`;
}

function paginaModelo(m) {
  const t = tipo(m.tipo);
  return `<article class="ficha">
  <a class="voltar" href="${url('/modelos/')}">${icone('setaEsq')}<span>Modelos</span></a>
  <div class="ficha__grelha">
    <div class="ficha__arte">${desenho(m.desenho, { rotulo: `${m.nome}: desenho de exemplo` })}<span class="peca__num">${numero(m)}</span></div>
    <div class="ficha__info">
      <p class="ficha__tipo">${esc(t.um)}</p>
      <h1>${esc(m.nome)}</h1>
      ${avisoModelo(m) ? `<p class="aviso">${avisoModelo(m)}</p>` : ''}
      <p class="ficha__frase">Diga-nos a prova, a data e quantas peças precisa.</p>
      <div class="ficha__acoes">
        <a class="botao" href="${url(`/encomendar/?modelo=${m.id}`)}">Pedir orçamento ${icone('seta')}</a>
        <a class="botao botao--contorno" href="${waUrl(waModelo(m))}" ${FORA}>${icone('whatsapp')}<span>WhatsApp</span></a>
      </div>
    </div>
  </div>
</article>
<section class="seccao seccao--mais" aria-labelledby="t-outros">
  <div class="seccao__cab"><h2 id="t-outros">Outros modelos</h2><a class="ligacao" href="${url('/modelos/')}">Ver todos ${icone('seta')}</a></div>
  <ul class="pecas pecas--tres">${outros(m, 3).map(peca).join('')}</ul>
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
  nome: 'Molde',
  tema: '#ffffff',
  fontes: ['jetbrains-mono.woff2'],
  cabecalho,
  rodape,
  paginas: () => paginas({ inicio, modelos: paginaModelos, modelo: paginaModelo, encomendar: paginaEncomendar, contactos: paginaContactos, legal, erro }),
};

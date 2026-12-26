// Proposta B «Cartão»: o papel kraft do estudo de identidade (#CFC4AF) em todo o site, o símbolo em relevo na capa e
// os modelos em etiquetas de cartão (a cor da etiqueta da garrafa do estudo, #C4AF93). Cabeçalho ao centro com o
// logótipo quadrado; títulos em Petrona (a serifa do estudo é a GZA, paga), texto em DM Sans e etiquetas em DM Mono.
import { livroReclamacoes } from '../legal-comum/index.mjs';
import { ANO, esc, url, icone, waUrl, WA_GERAL, waModelo, FORA, MODELOS, TIPOS, tipo, modelosDo, urlModelo, outros, numero } from './util.mjs';
import { INICIO, PAGINAS, MENU, avisoExemplos, avisoModelo, CANAIS, canalHtml, identificacaoLinha, formEncomenda, ERRO } from './conteudo.mjs';
import { desenho, marcaSvg } from './desenhos.mjs';
import { paginas } from './paginas.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const atual = (pg, id) => (pg.id === id || (id === 'modelos' && pg.id === 'modelo') ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-cabecalho>
  <div class="topo__in">
    <nav class="topo__nav" aria-label="Principal">
      <a href="${url('/modelos/')}"${atual(pg, 'modelos')}>Modelos</a>
      <a href="${url('/contactos/')}"${atual(pg, 'contactos')}>Contactos</a>
    </nav>
    <a class="topo__wa" href="${waUrl(WA_GERAL)}" ${FORA} aria-label="WhatsApp">${icone('whatsapp')}</a>
    <a class="topo__marca" href="${url('/')}" aria-label="Salto — início">${marcaSvg('logotipo', { classe: 'marca topo__logo', rotulo: 'Salto' })}</a>
    <a class="botao botao--contorno topo__pedir" href="${url('/encomendar/')}"${atual(pg, 'encomendar')}>Pedir orçamento</a>
    <button class="topo__menu" type="button" data-menu-botao aria-expanded="false" aria-controls="menu">${icone('menu', 'icone i-abrir')}${icone('fechar', 'icone i-fechar')}<span class="i-abrir">Menu</span><span class="i-fechar">Fechar</span></button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <nav class="menu__nav" aria-label="Menu">
      <a href="${url('/modelos/')}">Modelos</a>
      ${TIPOS.map((t) => `<a class="menu__sub" href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)}</a>`).join('')}
      <a href="${url('/encomendar/')}">Pedir orçamento</a>
      <a href="${url('/contactos/')}">Contactos</a>
    </nav>
    <a class="botao menu__wa" href="${waUrl(WA_GERAL)}" ${FORA}>${icone('whatsapp')}<span>Falar pelo WhatsApp</span></a>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__in">
    <a class="rodape__marca" href="${url('/')}" aria-label="Salto — início">${marcaSvg('logotipo', { classe: 'marca rodape__logo', rotulo: 'Salto' })}</a>
    <p class="rodape__frase">Medalhas e troféus para provas.</p>
    <nav class="rodape__nav" aria-label="Rodapé">
      ${TIPOS.map((t) => `<a href="${url(`/modelos/?tipo=${t.id}`)}">${esc(t.nome)}</a>`).join('')}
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

// a etiqueta de cartão: no computador uma etiqueta inteira com o furo; no telemóvel uma linha da lista
const etiqueta = (m) => `<li class="etiqueta" data-tipo="${m.tipo}">
  <a href="${urlModelo(m)}">
    <span class="etiqueta__arte">${desenho(m.desenho)}</span>
    <span class="etiqueta__texto"><span class="etiqueta__num">${tipo(m.tipo).um} · ${numero(m)}</span><span class="etiqueta__nome">${esc(m.nome)}</span></span>
    ${icone('seta', 'icone etiqueta__seta')}
  </a>
</li>`;

function inicio() {
  const seccoes = TIPOS.map((t, i) => `<section class="seccao" aria-labelledby="t-${t.id}">
  <div class="seccao__cab">
    <h2 id="t-${t.id}">${esc(t.nome)}</h2>
    <a class="ligacao" href="${url(`/modelos/?tipo=${t.id}`)}">Ver ${t.id === 'medalhas' ? 'todas' : 'todos'} ${icone('seta')}</a>
  </div>
  ${i === 0 && avisoExemplos() ? `<p class="aviso">${avisoExemplos()}</p>` : ''}
  <ul class="etiquetas">${modelosDo(t.id).map(etiqueta).join('')}</ul>
</section>`).join('\n');
  return `<section class="capa" aria-labelledby="capa-titulo">
  <div class="capa__selo">${marcaSvg('simbolo', { classe: 'marca capa__simbolo', rotulo: '' })}</div>
  <h1 class="capa__titulo" id="capa-titulo">${esc(INICIO.titulo)}</h1>
  <p class="capa__frase">${esc(INICIO.frase)}</p>
  <div class="capa__acoes">
    <a class="botao" href="${url('/modelos/')}">Ver os modelos</a>
    <a class="botao botao--contorno" href="${url('/encomendar/')}">Pedir orçamento</a>
  </div>
</section>
${seccoes}`;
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
  <ul class="etiquetas" data-modelos>${MODELOS.map(etiqueta).join('')}</ul>
</section>`;
}

function paginaModelo(m) {
  const t = tipo(m.tipo);
  return `<article class="ficha">
  <a class="voltar" href="${url('/modelos/')}">${icone('setaEsq')}<span>Modelos</span></a>
  <div class="ficha__grelha">
    <div class="ficha__arte"><span class="ficha__furo" aria-hidden="true"></span>${desenho(m.desenho, { rotulo: `${m.nome}: desenho de exemplo` })}</div>
    <div class="ficha__info">
      <p class="ficha__tipo">${esc(t.um)} · ${numero(m)}</p>
      <h1>${esc(m.nome)}</h1>
      ${avisoModelo(m) ? `<p class="aviso">${avisoModelo(m)}</p>` : ''}
      <p class="ficha__frase">Diga-nos a prova, a data e quantas peças precisa.</p>
      <div class="ficha__acoes">
        <a class="botao" href="${url(`/encomendar/?modelo=${m.id}`)}">Pedir orçamento</a>
        <a class="botao botao--contorno" href="${waUrl(waModelo(m))}" ${FORA}>${icone('whatsapp')}<span>WhatsApp</span></a>
      </div>
    </div>
  </div>
</article>
<section class="seccao seccao--mais" aria-labelledby="t-outros">
  <div class="seccao__cab"><h2 id="t-outros">Outros modelos</h2><a class="ligacao" href="${url('/modelos/')}">Ver todos ${icone('seta')}</a></div>
  <ul class="etiquetas">${outros(m, 3).map(etiqueta).join('')}</ul>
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
  nome: 'Cartão',
  tema: '#CFC4AF',
  fontes: ['petrona.woff2', 'dm-sans.woff2'],
  cabecalho,
  rodape,
  paginas: () => paginas({ inicio, modelos: paginaModelos, modelo: paginaModelo, encomendar: paginaEncomendar, contactos: paginaContactos, legal, erro }),
};

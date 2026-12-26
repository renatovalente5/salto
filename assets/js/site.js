/* Salto — o pouco de JavaScript que as três propostas partilham (tudo funciona sem ele, menos o pedido de orçamento,
   que sem JavaScript abre o WhatsApp com a mensagem geral). */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var menosMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var parametro = function (n) { var m = new RegExp('[?&]' + n + '=([\\w-]+)').exec(location.search); return m ? m[1] : ''; };

  /* ——— menu do telemóvel ——— */
  var botaoMenu = $('[data-menu-botao]'), menu = $('[data-menu]');
  function fecharMenu(devolverFoco) {
    if (!menu || menu.hidden) return;
    menu.hidden = true; botaoMenu.setAttribute('aria-expanded', 'false'); html.classList.remove('menu-aberto');
    if (devolverFoco) botaoMenu.focus();
  }
  if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', function () {
      if (menu.hidden) {
        menu.hidden = false; botaoMenu.setAttribute('aria-expanded', 'true'); html.classList.add('menu-aberto');
        var primeiro = $('a, button', menu); if (primeiro) primeiro.focus();
      } else fecharMenu(true);
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(true); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { fecharMenu(false); }); });
    $$('[data-menu-fechar]').forEach(function (b) { b.addEventListener('click', function () { fecharMenu(true); }); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) fecharMenu(false); });
  }

  /* ——— cabeçalho: muda quando se desce ——— */
  var cab = $('[data-cabecalho]');
  function estadoCabecalho() { if (cab) cab.classList.toggle('rolado', window.scrollY > 8); }

  /* ——— filas que deslizam (setas no computador; o dedo no telemóvel) ——— */
  $$('[data-fila]').forEach(function (fila) {
    var lista = $('[data-fila-lista]', fila), ant = $('[data-fila-ant]', fila), seg = $('[data-fila-seg]', fila);
    if (!lista) return;
    function passo() {
      var li = lista.querySelector('li'); if (!li) return lista.clientWidth * 0.85;
      var gap = parseFloat(getComputedStyle(lista).columnGap) || 0, w = li.getBoundingClientRect().width + gap;
      return Math.max(1, Math.floor((lista.clientWidth + gap) / w)) * w;
    }
    function atualizar() {
      var max = lista.scrollWidth - lista.clientWidth - 2;
      fila.classList.toggle('fila--sem-setas', max <= 0);
      if (ant) ant.disabled = lista.scrollLeft <= 2;
      if (seg) seg.disabled = lista.scrollLeft >= max;
    }
    if (ant) ant.addEventListener('click', function () { lista.scrollBy({ left: -passo(), behavior: menosMovimento ? 'auto' : 'smooth' }); });
    if (seg) seg.addEventListener('click', function () { lista.scrollBy({ left: passo(), behavior: menosMovimento ? 'auto' : 'smooth' }); });
    lista.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  });

  /* ——— filtro dos modelos (muda só a lista, a página fica onde está); ?tipo=medalhas vindo do início ——— */
  var listaModelos = $('[data-modelos]');
  if (listaModelos) {
    var botoes = $$('[data-filtro]');
    var aplicar = function (f, guardar) {
      botoes.forEach(function (x) { var sim = x.getAttribute('data-filtro') === f; x.setAttribute('aria-pressed', String(sim)); if (x.tagName === 'A') { if (sim) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); } });
      $$('[data-tipo]', listaModelos).forEach(function (li) { li.hidden = !!f && li.getAttribute('data-tipo') !== f; });
      if (guardar && history.replaceState) history.replaceState(null, '', location.pathname + (f ? '?tipo=' + f : ''));
    };
    botoes.forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); aplicar(b.getAttribute('data-filtro'), true); });
    });
    var inicial = parametro('tipo');
    if (inicial && $('[data-filtro="' + inicial + '"]')) aplicar(inicial, false);
  }

  /* ——— o pedido de orçamento: escreve a mensagem e abre o WhatsApp (nada fica guardado no site) ——— */
  var form = $('[data-pedido]');
  if (form) {
    var numero = (form.getAttribute('action').match(/wa\.me\/(\d+)/) || [])[1];
    var escolhido = parametro('modelo');
    if (escolhido) {
      var opcao = form.querySelector('option[value="' + escolhido + '"]');
      if (opcao) {
        form.modelo.value = escolhido;
        var caixa = form.querySelector('input[name="tipo"][value="' + opcao.getAttribute('data-tipo') + '"]');
        if (caixa) caixa.checked = true;
      }
    }
    // ao escolher um modelo, marca também o tipo dele
    form.modelo.addEventListener('change', function () {
      var o = form.modelo.selectedOptions && form.modelo.selectedOptions[0];
      var t = o && o.getAttribute('data-tipo');
      if (t) { var c = form.querySelector('input[name="tipo"][value="' + t + '"]'); if (c) c.checked = true; }
    });
    var aviso = doc.createElement('p'); aviso.className = 'pedido__aviso'; aviso.setAttribute('role', 'alert'); aviso.hidden = true;
    var fim = form.querySelector('[class$="__fim"]'); if (fim) fim.prepend(aviso); else form.appendChild(aviso);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var tipos = $$('input[name="tipo"]:checked', form).map(function (i) { return i.getAttribute('data-nome'); });
      var mod = form.modelo.value ? form.modelo.selectedOptions[0].textContent : '';
      var qtd = form.quantidade.value.trim(), prova = form.prova.value.trim(), data = form.data.value, local = form.local.value.trim();
      var nome = form.nome.value.trim(), notas = form.notas.value.trim();
      if (!tipos.length && !mod && !notas) {
        aviso.textContent = 'Escolha medalhas, troféus ou um modelo, ou conte-nos o que precisa.'; aviso.hidden = false;
        var p = form.querySelector('input[name="tipo"]'); if (p) p.focus(); return;
      }
      aviso.hidden = true;
      var linhas = ['Olá! Gostava de pedir um orçamento à Salto.'];
      if (tipos.length) linhas.push('• Preciso de: ' + tipos.join(' e ').toLowerCase());
      if (mod) linhas.push('• Modelo: ' + mod);
      if (qtd) linhas.push('• Quantidade: ' + qtd);
      var quando = data ? data.split('-').reverse().join('/') : '';
      var sobre = [prova, quando, local].filter(Boolean).join(', ');
      if (sobre) linhas.push('• Prova: ' + sobre);
      if (notas) linhas.push('• ' + notas);
      if (nome) linhas.push('O meu nome é ' + nome + '.');
      var destino = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(linhas.join('\n'));
      var w = window.open(destino, '_blank', 'noopener');
      if (!w) location.href = destino;
    });
  }

  /* ——— fixos em baixo (a barrinha das propostas): saem quando a última linha do rodapé lhes chega ——— */
  var fixos = $$('[data-fixo]'), fimRodape = $('[data-rodape-fim]');
  function aoRolar() {
    estadoCabecalho();
    if (!fimRodape || !fixos.length) return;
    var r = fimRodape.getBoundingClientRect();
    fixos.forEach(function (f) {
      var estilo = getComputedStyle(f), baixo = parseFloat(estilo.bottom) || 0;
      var topoDescanso = window.innerHeight - f.offsetHeight - baixo; // a posição de descanso, não a do deslize
      var fr = f.getBoundingClientRect();
      var tapa = r.top < topoDescanso + f.offsetHeight && r.left < fr.right && r.right > fr.left;
      f.classList.toggle('no-fim', tapa);
    });
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  if ('ResizeObserver' in window) new ResizeObserver(aoRolar).observe(doc.body);
  aoRolar();
})();

/* ——— assinatura-r-digital 1.1.0: vem de ~/Websites/_ferramentas/assinatura-r-digital; atualiza-se com o instalar.mjs de lá ——— */
/* No iPhone, por trás da barra do Safari via-se a cor da página, e a faixa parecia cortada. O Safari pinta essa zona com a cor do que estiver fixo no
   fundo do ecrã: quando a faixa lá chega, aparece dentro dela uma tira de 8 px da mesma cor, por baixo das letras, que não se nota, e a faixa segue
   até ao fim. O fundo da página não se muda, porque o Safari usa-o também na faixa da hora. Num rodapé em cartão, com margem aos lados, não faz nada.
   O ponto e vírgula do princípio separa-o do que o site tiver antes. */
;(function () {
  var faixa = document.querySelector('.assinatura-rd'), tira, espera = false;
  if (!faixa || !window.IntersectionObserver || !window.CSS || !CSS.supports('-webkit-touch-callout', 'none')) return;
  // a cor da faixa tal como se vê: o véu dela por cima do que tiver atrás
  function cor() {
    var soma = [0, 0, 0], falta = 1, e, c, n, k, i;
    for (e = faixa; falta > .001; e = e && e.parentElement) {
      c = e ? getComputedStyle(e).backgroundColor : 'rgb(255, 255, 255)';
      n = (c.match(/[\d.]+(?:e-?\d+)?/g) || []).map(Number); k = /^rgb/.test(c) ? 1 : /^color\(srgb /.test(c) ? 255 : 0;
      if (!k || n.length < 3) return '';
      if (n.length < 4) n[3] = 1;
      for (i = 0; i < 3; i++) soma[i] += n[i] * k * n[3] * falta;
      falta *= 1 - n[3];
    }
    return 'rgb(' + soma.map(Math.round).join(', ') + ')';
  }
  // o que está fixo no ecrã e a esbater-se: a barrinha das propostas, o aviso dos cookies, o botão do WhatsApp
  function aSair() {
    return (document.getAnimations ? document.getAnimations() : []).filter(function (a) {
      return a.transitionProperty && a.playState === 'running' && a.effect && a.effect.target && getComputedStyle(a.effect.target).position === 'fixed';
    });
  }
  function entrar() {
    var saem = aSair();
    if (!saem.length) { espera = false; ver(true); return; }
    Promise.all(saem.map(function (a) { return a.finished.catch(function () {}); })).then(function () { requestAnimationFrame(entrar); });
  }
  function ver(agora) {
    // a faixa cobre a tira e fecha a página. Não se pergunta se ela chega ao fundo do ecrã: no regresso do ressalto ainda não chegou, e a cor piscava
    var f = faixa.getBoundingClientRect(), t = tira.getBoundingClientRect(),
      quer = f.top <= t.top + .5 && f.bottom + scrollY >= document.documentElement.scrollHeight - 1 && f.width >= t.width - 1;
    if (quer === (tira.style.visibility === 'visible')) return;
    // para entrar, espera dois desenhos do ecrã e que saia o que se está a esbater: com a sombra dele por cima, o Safari ficava na cor da página e não relia
    if (quer && agora !== true) { if (!espera) { espera = true; requestAnimationFrame(function () { requestAnimationFrame(entrar); }); } return; }
    if (quer) tira.style.backgroundColor = cor();
    tira.style.visibility = quer ? 'visible' : '';
  }
  tira = document.createElement('i'); tira.className = 'assinatura-rd__tira'; tira.setAttribute('aria-hidden', 'true'); faixa.appendChild(tira);
  new IntersectionObserver(ver, { threshold: [0, .2, .4, .6, .8, 1] }).observe(faixa);
  addEventListener('scroll', ver, { passive: true }); addEventListener('resize', ver);
})();
/* ——— fim da assinatura-r-digital ——— */

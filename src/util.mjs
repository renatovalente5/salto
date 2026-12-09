// Peças pequenas que os três sites usam: caminhos, escapar texto, os modelos, ícones e as ligações de contacto.
import { readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const ler = (f) => JSON.parse(readFileSync(new URL(f, raiz), 'utf8'));

export const MARCA = ler('content/marca.json');
const CATALOGO = ler('content/modelos.json');
export const TIPOS = CATALOGO.tipos;
export const MODELOS = CATALOGO.modelos;

// A configuração da construção (src/build.mjs preenche-a a partir da linha de comandos).
export const CFG = { variante: 'a', base: '', baseImg: '', site: 'http://127.0.0.1:8981', propostas: null, previa: true, versao: '1' };

export const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Ligação dentro desta proposta: url('/modelos/') → '/salto/propostas/b/modelos/'. */
export const url = (caminho = '/') => `${CFG.base}${caminho}`;
/** Ficheiro partilhado pelas três propostas (fica na A): asset('/assets/css/a.css'). */
export const asset = (caminho) => `${CFG.baseImg}${caminho}`;
export const absoluto = (caminho) => `${CFG.site}${CFG.base}${caminho}`;
export const absolutoAsset = (caminho) => `${CFG.site}${CFG.baseImg}${caminho}`;

/** O que a marca ainda não disse: aparece assim na pré-visualização (e um teste impede que vá para o ar). */
export const porConfirmar = (o) => `<span class="por-confirmar">[por confirmar: ${esc(o)}]</span>`;

// ——— contactos ———
// WhatsApp: só a ligação, sem mostrar o número (regra do Renato).
export const waUrl = (texto) => `https://wa.me/${MARCA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const WA_GERAL = 'Olá! Vi o site da Salto e gostava de pedir um orçamento.';
export const waModelo = (m) => `Olá! Vi o site da Salto e gostava de pedir um orçamento para o modelo «${m.nome}».`;
export const instagramUrl = () => (MARCA.instagram ? `https://www.instagram.com/${MARCA.instagram}/` : '');
/** Ligação para fora: separador novo e sem passar a página de onde se vem. */
export const FORA = 'target="_blank" rel="noopener noreferrer"';

// ——— os modelos ———
export const tipo = (id) => TIPOS.find((t) => t.id === id);
export const modelo = (id) => MODELOS.find((m) => m.id === id);
export const modelosDo = (tipoId) => MODELOS.filter((m) => m.tipo === tipoId);
export const urlModelo = (m) => url(`/modelos/${m.id}/`);
/** Os outros modelos para o fim da página de um modelo: primeiro os do mesmo tipo. */
export const outros = (m, n = 4) => [...modelosDo(m.tipo), ...MODELOS.filter((x) => x.tipo !== m.tipo)].filter((x) => x.id !== m.id).slice(0, n);
/** «01», «02»… (a ordem do catálogo). */
export const numero = (m) => String(MODELOS.indexOf(m) + 1).padStart(2, '0');

// ——— ícones (traço 1,5; caixa 24) ———
const ICONES = {
  whatsapp: '<path d="M3.5 20.5l1.3-4.1A8.4 8.4 0 1 1 8 19.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.2 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .3-.1.6-.4.8-.6.4-1.4.6-2.2.4-2.6-.7-4.7-2.8-5.4-5.4-.2-.7 0-1.5.4-2.1z" fill="currentColor"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>',
  email: '<rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  setaEsq: '<path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  setaCanto: '<path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  menu: '<path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  fechar: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  mais: '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  menos: '<path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
};
export const icone = (nome, classe = 'icone') => `<svg class="${classe}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${ICONES[nome]}</svg>`;

export const ANO = 2026;

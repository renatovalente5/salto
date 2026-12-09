// Os desenhos de linhas dos modelos de EXEMPLO (até chegarem as fotografias do João): medalhas e troféus desenhados
// com as peças da marca (os quartos de círculo e as barras do símbolo). Não são fotografias nem imagens geradas:
// cada proposta pinta-os com as suas cores (currentColor = as linhas; --papel = o fundo do cartão, que tapa as linhas
// de trás onde as peças se sobrepõem; --tinta-simbolo = o símbolo cheio).
import { readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);

/** O símbolo da marca, tirado do ficheiro (assets/marca/salto-simbolo.svg): { vb, d }. */
function lerSvg(nome) {
  const s = readFileSync(new URL(`assets/marca/${nome}.svg`, raiz), 'utf8');
  return {
    vb: s.match(/viewBox="([^"]+)"/)[1],
    w: Number(s.match(/ width="([\d.]+)"/)[1]),
    h: Number(s.match(/ height="([\d.]+)"/)[1]),
    ds: [...s.matchAll(/<path d="([^"]+)"\/>/g)].map((m) => m[1]),
  };
}
export const SVG_MARCA = {
  simbolo: lerSvg('salto-simbolo'),
  logotipo: lerSvg('salto-logotipo'),
  palavra: lerSvg('salto-palavra'),
  simboloLetras: lerSvg('salto-simbolo-letras'),
};

/** O símbolo (cheio) dentro de um desenho: centrado em (cx, cy), com a altura h. */
function simbolo(cx, cy, h) {
  const s = SVG_MARCA.simbolo;
  const w = (h * s.w) / s.h;
  return `<svg x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" viewBox="${s.vb}" class="d-simbolo"><path d="${s.ds[0]}"/></svg>`;
}

// a fita das medalhas: duas faixas em V que se cruzam na argola (a da direita fica por trás)
const fita = (yArgola) => `
  <path class="d-fita" d="M176 0H140L${113} ${yArgola - 8}L131 ${yArgola - 2}Z"/>
  <path class="d-fita" d="M64 0H100L${127} ${yArgola - 8}L109 ${yArgola - 2}Z"/>
  <path class="d-risca" d="M82 0L118 ${yArgola - 5}"/>
  <circle class="d-papel" cx="120" cy="${yArgola}" r="8"/>`;

const DESENHOS = {
  redonda: () => `${fita(118)}
  <circle class="d-papel" cx="120" cy="204" r="80"/>
  <circle cx="120" cy="204" r="66"/>
  ${simbolo(120, 204, 70)}`,

  recortada: () => `${fita(126)}
  <path class="d-papel" d="M30 274V214L70 168L94 192L120 134L150 180L170 160L210 206V274Z"/>
  <path class="d-risca" d="M30 214L70 168L94 192L120 134L150 180L170 160L210 206"/>
  <path class="d-trilho" d="M48 252C76 238 98 254 120 234S168 214 192 228"/>
  <circle class="d-sol" cx="74" cy="214" r="9"/>`,

  escudo: () => `${fita(124)}
  <path class="d-papel" d="M58 132H182V202C182 242 154 270 120 286C86 270 58 242 58 202Z"/>
  <path d="M70 144H170V202C170 234 148 256 120 270C92 256 70 234 70 202Z"/>
  ${simbolo(120, 204, 62)}`,

  taca: () => `
  <path d="M70 92C42 90 38 132 80 142M170 92C198 90 202 132 160 142"/>
  <path class="d-papel" d="M66 46H174V98C174 140 150 166 120 170C90 166 66 140 66 98Z"/>
  <path class="d-risca" d="M66 62H174"/>
  <path class="d-papel" d="M108 170L112 202H128L132 170Z"/>
  <rect class="d-papel" x="98" y="202" width="44" height="10" rx="2"/>
  <rect class="d-papel" x="82" y="212" width="76" height="30"/>
  <rect class="d-papel" x="68" y="242" width="104" height="24"/>
  <rect x="100" y="220" width="40" height="14" rx="1"/>
  ${simbolo(120, 108, 40)}`,

  placa: () => `
  <path class="d-papel" d="M72 204V82A52 52 0 0 1 124 30H170V204Z"/>
  <path class="d-risca" d="M84 192V86A44 44 0 0 1 128 42H158"/>
  ${simbolo(124, 122, 74)}
  <rect class="d-papel" x="56" y="204" width="128" height="44"/>
  <rect x="86" y="216" width="68" height="20" rx="1"/>
  <path class="d-chao" d="M36 266H204"/>`,

  podio: () => `
  <path class="d-papel" d="M104 172V112A22 22 0 0 1 126 90H138V172Z"/>
  ${simbolo(121, 134, 34)}
  <path class="d-papel" d="M46 204V152A16 16 0 0 1 62 136H76V204Z"/>
  ${simbolo(61, 172, 26)}
  <path class="d-papel" d="M166 226V184A14 14 0 0 1 180 170H192V226Z"/>
  ${simbolo(179, 200, 22)}
  <rect class="d-papel" x="88" y="172" width="64" height="94"/>
  <rect class="d-papel" x="30" y="204" width="58" height="62"/>
  <rect class="d-papel" x="152" y="226" width="58" height="40"/>
  <text x="120" y="232" class="d-num">1</text><text x="59" y="248" class="d-num">2</text><text x="181" y="256" class="d-num">3</text>
  <path class="d-chao" d="M16 266H224"/>`,
};

/** O desenho de um modelo, em SVG (4:5). `rotulo` vazio = decorativo (o nome já está ao lado). */
export function desenho(nome, { classe = 'desenho', rotulo = '' } = {}) {
  const corpo = DESENHOS[nome];
  if (!corpo) throw new Error(`Desenho desconhecido: ${nome}`);
  return `<svg class="${classe}" viewBox="0 0 240 300" width="240" height="300"${rotulo ? ` role="img" aria-label="${rotulo}"` : ' aria-hidden="true" focusable="false"'}>${corpo()}</svg>`;
}

/** O logótipo inline (sem redesenhar: os contornos do ficheiro), pintado com currentColor. */
export function marcaSvg(qual, { classe = '', rotulo = 'Salto' } = {}) {
  const s = SVG_MARCA[qual];
  const leitor = rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="${classe}" viewBox="${s.vb}" width="${Math.round(s.w)}" height="${Math.round(s.h)}" ${leitor} fill="currentColor">${s.ds.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
}

/** A construção do símbolo (página 3 do estudo: as seis peças em linha e o símbolo cheio), decorativa. */
const CONSTRUCAO = readFileSync(new URL('assets/marca/salto-construcao.svg', raiz), 'utf8');
export function construcao({ classe = 'construcao' } = {}) {
  return CONSTRUCAO.trim().replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"').replace('<svg ', `<svg class="${classe}" `);
}

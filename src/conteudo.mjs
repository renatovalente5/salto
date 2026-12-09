// O conteúdo que as três propostas partilham (cada uma arruma-o à sua maneira): os textos da marca, o pedido de
// orçamento pelo WhatsApp e as páginas legais. Os factos vêm das conversas com o João (content/marca.json); o que a
// marca ainda não disse aparece «[por confirmar: …]» (só na pré-visualização; o teste não deixa ir para o ar).
// A identificação NÃO vai no rodapé: Contactos, Termos e Privacidade.
import {
  ralHtml, destinatariosHtml, DIREITOS, CNPD_URL, LIVRO_URL, GARANTIA_BENS, LIVRE_RESOLUCAO, SEM_LIVRE_RESOLUCAO_PERSONALIZADO,
} from '../legal-comum/index.mjs';
import { MARCA, TIPOS, MODELOS, esc, url, porConfirmar, waUrl, WA_GERAL, instagramUrl, icone, FORA } from './util.mjs';

const e = MARCA.empresa;

export const INICIO = {
  titulo: 'Medalhas e troféus para provas.',
  frase: 'Escolha o modelo e peça o orçamento para a sua prova.',
};

export const PAGINAS = {
  modelos: { titulo: 'Modelos', frase: 'Medalhas e troféus que já fizemos para outras provas.' },
  encomendar: { titulo: 'Pedir orçamento', frase: 'Diga-nos a prova e o que precisa. A mensagem segue pelo WhatsApp.' },
  contactos: { titulo: 'Contactos', frase: 'Fale connosco pelo WhatsApp.' },
};

/** O aviso que fica por cima dos modelos de EXEMPLO (desaparece quando chegarem as fotografias). */
export const avisoExemplos = () => (MODELOS.some((m) => m.exemplo) ? porConfirmar('as fotografias e os nomes dos modelos (estes são exemplos desenhados)') : '');
export const avisoModelo = (m) => (m.exemplo ? porConfirmar('fotografias, medidas, material e preço') : '');

/** Os canais de contacto (o WhatsApp só como ligação, sem o número). */
export const CANAIS = () => [
  { id: 'whatsapp', icone: 'whatsapp', t: 'WhatsApp', d: 'Enviar uma mensagem', href: waUrl(WA_GERAL), externo: true },
  { id: 'email', icone: 'email', t: 'Email', d: MARCA.email || '', falta: MARCA.email ? '' : 'email', href: MARCA.email ? `mailto:${MARCA.email}` : '' },
  { id: 'instagram', icone: 'instagram', t: 'Instagram', d: MARCA.instagram ? '@' + MARCA.instagram : '', falta: MARCA.instagram ? '' : 'Instagram da Salto', href: instagramUrl(), externo: true },
];

/** Um canal: ligação inteira, ou só o nome com o «por confirmar» enquanto não o há. */
export const canalHtml = (c, classe) => {
  const dentro = `<span class="${classe}__icone">${icone(c.icone)}</span>
  <span class="${classe}__texto"><strong>${esc(c.t)}</strong><span>${c.falta ? porConfirmar(c.falta) : esc(c.d)}</span></span>`;
  if (!c.href) return `<div class="${classe} ${classe}--falta">${dentro}</div>`;
  return `<a class="${classe}" href="${esc(c.href)}"${c.externo ? ' ' + FORA : ''}>${dentro}
  ${icone(c.externo ? 'setaCanto' : 'seta', `icone ${classe}__seta`)}</a>`;
};

const campo = (v, o) => (v ? esc(v) : porConfirmar(o));

/** Quem vende (a lei pede acesso fácil; o rodapé não a leva). */
export const identificacao = () => `<ul class="identificacao">
  <li><span class="identificacao__rotulo">Nome ou firma</span> ${campo(e.nome, 'nome ou firma')}</li>
  <li><span class="identificacao__rotulo">NIF</span> ${campo(e.nif, 'NIF')}</li>
  <li><span class="identificacao__rotulo">Morada</span> ${campo(e.morada, 'morada')}</li>
  <li><span class="identificacao__rotulo">Contacto</span> <a href="${waUrl(WA_GERAL)}" ${FORA}>WhatsApp</a>${MARCA.email ? ` · <a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>` : ` · ${porConfirmar('email')}`}</li>
</ul>`;

/** A linha discreta com quem vende, nos Contactos. */
export const identificacaoLinha = () => `<p class="identificacao-linha">${campo(e.nome, 'nome ou firma')} · NIF ${campo(e.nif, 'NIF')} · ${campo(e.morada, 'morada')}</p>`;

// ——— o pedido de orçamento (o site.js escreve a mensagem e abre o WhatsApp; nada fica guardado no site) ———
export function formEncomenda({ classe = 'pedido' } = {}) {
  const chips = TIPOS.map((t) => `<label class="${classe}__chip"><input type="checkbox" name="tipo" value="${t.id}" data-nome="${esc(t.nome)}"><span>${esc(t.nome)}</span></label>`).join('');
  const opcoes = TIPOS.map((t) => `<optgroup label="${esc(t.nome)}">${MODELOS.filter((m) => m.tipo === t.id).map((m) => `<option value="${m.id}" data-tipo="${t.id}">${esc(m.nome)}</option>`).join('')}</optgroup>`).join('');
  return `<form class="${classe}" data-pedido action="https://wa.me/${MARCA.whatsapp}" method="get" novalidate>
  <input type="hidden" name="text" value="${esc(WA_GERAL)}">
  <fieldset class="${classe}__grupo">
    <legend class="${classe}__rotulo">O que precisa?</legend>
    <div class="${classe}__chips">${chips}</div>
  </fieldset>
  <div class="${classe}__linha">
    <label class="${classe}__campo"><span class="${classe}__rotulo">Modelo</span><select name="modelo"><option value="">Ainda não escolhi</option>${opcoes}</select></label>
    <label class="${classe}__campo ${classe}__campo--curto"><span class="${classe}__rotulo">Quantas peças?</span><input name="quantidade" type="number" inputmode="numeric" min="1" step="1" placeholder="Ex.: 300"></label>
  </div>
  <label class="${classe}__campo"><span class="${classe}__rotulo">Nome da prova</span><input name="prova" type="text" maxlength="100" placeholder="Ex.: Trail da Serra"></label>
  <div class="${classe}__linha">
    <label class="${classe}__campo"><span class="${classe}__rotulo">Data da prova</span><input name="data" type="date"></label>
    <label class="${classe}__campo"><span class="${classe}__rotulo">Onde é?</span><input name="local" type="text" maxlength="80" autocomplete="address-level2" placeholder="Ex.: Santarém"></label>
  </div>
  <label class="${classe}__campo"><span class="${classe}__rotulo">O seu nome</span><input name="nome" type="text" autocomplete="name" maxlength="80"></label>
  <label class="${classe}__campo"><span class="${classe}__rotulo">Mais alguma coisa?</span><textarea name="notas" rows="4" maxlength="800" placeholder="Ex.: as cores da prova, as categorias do pódio"></textarea></label>
  <div class="${classe}__fim">
    <button class="${classe}__enviar" type="submit">${icone('whatsapp')}<span>Enviar pelo WhatsApp</span></button>
    <p class="${classe}__nota">Abre o WhatsApp com a mensagem escrita. Pode juntar o logótipo da prova na conversa.</p>
  </div>
</form>`;
}

// ——— páginas legais (iguais nas três; noindex) ———
export const TERMOS = {
  titulo: 'Termos e condições',
  frase: 'As condições dos orçamentos e das encomendas da Salto.',
  html: () => `
<h2>1. Quem vende</h2>
${identificacao()}
<h2>2. Orçamentos e encomendas</h2>
<p>Peça o orçamento pelo WhatsApp, com o modelo, a quantidade e a data da prova. O orçamento indica o preço com IVA, o prazo de entrega e até quando é válido. A encomenda fica feita quando o aceitar por escrito, por exemplo na mesma conversa.</p>
<p>${porConfirmar('as formas de pagamento e de entrega')}</p>
<h2>3. Desistir de uma encomenda</h2>
<p>${esc(LIVRE_RESOLUCAO)}</p>
<p>${esc(SEM_LIVRE_RESOLUCAO_PERSONALIZADO)}</p>
<h2>4. Garantia</h2>
<p>${esc(GARANTIA_BENS)}</p>
<h2>5. Litígios e reclamações</h2>
${ralHtml({ ambito: 'nacional' })}
<p>Pode também usar o <a href="${LIVRO_URL}" ${FORA}>Livro de Reclamações Eletrónico</a>.</p>`,
};

export const PRIVACIDADE = {
  titulo: 'Política de privacidade',
  frase: 'Que dados tratamos, para quê, e os seus direitos.',
  html: () => `
<h2>Quem trata os dados</h2>
${identificacao()}
<h2>Que dados e para quê</h2>
<ul>
  <li><strong>Pedidos de orçamento e mensagens:</strong> o nome, o número de telefone, os dados da prova e o que nos envia no WhatsApp, para responder e fazer o orçamento (diligências pré-contratuais). Guardamos estas mensagens até 12 meses depois da última troca.</li>
  <li><strong>Encomendas:</strong> o nome, o contacto, a morada de entrega e o NIF, para fazer e entregar a encomenda e passar a fatura (execução do contrato e obrigações fiscais). As faturas guardam-se 10 anos, como a lei fiscal obriga.</li>
  <li><strong>Este site</strong> não usa cookies nem estatísticas. O pedido de orçamento não guarda nada: só escreve a mensagem e abre o WhatsApp, onde decide se a envia.</li>
</ul>
<h2>A quem os damos</h2>
${destinatariosHtml({ alojamento: 'github-pages', whatsapp: true }, { formato: 'lista' })}
<h2>Os seus direitos</h2>
<div class="direitos">
<p>Pode exercer os seus direitos pelo <a href="${waUrl(WA_GERAL)}" ${FORA}>WhatsApp</a> ou por email (${MARCA.email ? `<a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>` : porConfirmar('email')}). Respondemos no prazo de um mês (RGPD, art. 12.º, n.º 3).</p>
<ul>${DIREITOS.map((d) => `<li><strong>${esc(d.nome)}</strong>: ${esc(d.descricao)}</li>`).join('')}</ul>
<p>Se achar que o tratamento não cumpre a lei, pode reclamar à Comissão Nacional de Proteção de Dados: <a href="${CNPD_URL}" ${FORA}>cnpd.pt</a>.</p>
</div>`,
};

export const ERRO = {
  titulo: 'Esta página não existe.',
  frase: 'Pode ter mudado de sítio. Volte ao início ou veja os modelos.',
};

/** As páginas que todas as propostas têm (cada uma faz o corpo): [id, caminho, título]. */
export const MAPA = [
  ['inicio', '/', 'Início'],
  ['modelos', '/modelos/', 'Modelos'],
  ['encomendar', '/encomendar/', 'Pedir orçamento'],
  ['contactos', '/contactos/', 'Contactos'],
  ['termos', '/termos/', 'Termos e condições'],
  ['privacidade', '/privacidade/', 'Política de privacidade'],
];

/** O menu principal (o mesmo nas três; cada uma desenha-o à sua maneira). */
export const MENU = () => [
  { id: 'modelos', t: 'Modelos', href: url('/modelos/') },
  { id: 'encomendar', t: 'Pedir orçamento', href: url('/encomendar/') },
  { id: 'contactos', t: 'Contactos', href: url('/contactos/') },
];

export { TIPOS, MODELOS };

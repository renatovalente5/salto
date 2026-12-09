// A lista de páginas, igual nas três propostas: cada proposta só dá o corpo de cada uma.
import { ldInicio, ldMigalhas } from './layout.mjs';
import { TERMOS, PRIVACIDADE, PAGINAS } from './conteudo.mjs';
import { MODELOS, tipo } from './util.mjs';

/**
 * @param {{ inicio: () => string, modelos: () => string, modelo: (m) => string, encomendar: () => string,
 *   contactos: () => string, legal: (doc) => string, erro: () => string }} r
 */
export const paginas = (r) => [
  { caminho: '/', id: 'inicio', inicio: true, corpo: r.inicio(), ld: ldInicio() },
  { caminho: '/modelos/', id: 'modelos', titulo: PAGINAS.modelos.titulo, descricao: 'Medalhas e troféus da Salto para provas: veja os modelos e peça um orçamento para a sua prova.', corpo: r.modelos(), ld: ldMigalhas(['Modelos', '/modelos/']) },
  ...MODELOS.map((m) => ({
    caminho: `/modelos/${m.id}/`, id: 'modelo', titulo: m.nome,
    descricao: `${m.nome}: ${tipo(m.tipo).um.toLowerCase()} da Salto para provas. Peça um orçamento pelo WhatsApp.`,
    corpo: r.modelo(m), ld: ldMigalhas(['Modelos', '/modelos/'], [m.nome, `/modelos/${m.id}/`]),
  })),
  { caminho: '/encomendar/', id: 'encomendar', titulo: PAGINAS.encomendar.titulo, descricao: 'Peça um orçamento de medalhas ou troféus para a sua prova. A mensagem segue pelo WhatsApp.', corpo: r.encomendar(), ld: ldMigalhas(['Pedir orçamento', '/encomendar/']) },
  { caminho: '/contactos/', id: 'contactos', titulo: PAGINAS.contactos.titulo, descricao: 'Fale com a Salto pelo WhatsApp: medalhas e troféus para provas.', corpo: r.contactos(), ld: ldMigalhas(['Contactos', '/contactos/']) },
  { caminho: '/termos/', id: 'legal', titulo: TERMOS.titulo, descricao: TERMOS.frase, corpo: r.legal(TERMOS), indexar: false },
  { caminho: '/privacidade/', id: 'legal', titulo: PRIVACIDADE.titulo, descricao: PRIVACIDADE.frase, corpo: r.legal(PRIVACIDADE), indexar: false },
  { caminho: '/404.html', id: 'erro', titulo: 'Página não encontrada', corpo: r.erro(), indexar: false },
];

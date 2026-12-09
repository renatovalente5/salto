# Salto — site

Medalhas e troféus para provas. Pré-visualização: https://renatovalente5.github.io/salto/ (noindex).

Três propostas de desenho, a partir do estudo de identidade da marca (yup visual studio, maio de 2024):

| | Proposta | Endereço |
|---|---|---|
| A | «Pódio» — preto, a palavra SALTO na capa, Space Mono + Albert Sans | `/` |
| B | «Cartão» — papel kraft, o símbolo em relevo, etiquetas, Petrona + DM Sans + DM Mono | `/propostas/b/` |
| C | «Molde» — branco, a construção do símbolo, papel quadriculado, JetBrains Mono | `/propostas/c/` |

O logótipo, a palavra e o símbolo (`assets/marca/`) são os contornos do ficheiro do estudo, não redesenhados. Os
modelos são **exemplos desenhados** até chegarem as fotografias. O pedido de orçamento escreve a mensagem e abre o
WhatsApp; o site não guarda nada.

## Trabalhar

```sh
sh scripts/construir.sh        # constrói as três em _site/
node scripts/servir.mjs 8981   # http://127.0.0.1:8981
node scripts/testar.mjs        # confere ligações, partilhas, rodapé, textos legais…
```

- Textos e contactos: `content/marca.json`, `content/modelos.json`, `src/conteudo.mjs`.
- O que falta aparece «[por confirmar: …]» (amarelo); `FINAL=1 node scripts/testar.mjs` falha enquanto houver algum.
- Textos legais: `legal-comum/` (versão em `.legal-comum.json`).
- Cada envio para a `main` publica no GitHub Pages (`.github/workflows/publicar.yml`).

## Por confirmar com a marca

Fotografias e nomes dos modelos, medidas, material e preço; email e Instagram da Salto; nome ou firma, NIF e morada
(só nos Termos, na Privacidade e nos Contactos); formas de pagamento e de entrega.

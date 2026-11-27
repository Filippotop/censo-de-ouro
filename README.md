# Censo de Ouro

App de estudo (PWA estático, sem build, pt-BR). Gerado por `tools/novo-app.mjs` a partir do motor de estudo.
Prova: 31/01/2027 · Banca: Cesgranrio · Cargo: Recenseador.

- `index.html`, `sw.js`, `pwa.js`, `merge.js`, `gist-sync.js`: o app.
- `data/base.js`: a estrutura vazia de `window.DATA`. `data/estacoes/*.js`: o conteúdo (uma estação por arquivo).
- Progresso no aparelho com a chave `censo-de-ouro-v1` e prefixo `cdo-`.

## Rodar

    npm test
    npx serve .        # ou: python -m http.server, e abra o endereço

Ao acrescentar um arquivo de runtime, inclua-o em `SHELL_FILES` no `sw.js` e mude `VER`.

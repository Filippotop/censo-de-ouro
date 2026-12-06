---
name: escrever-questoes-banca
description: Escreve, confere e publica questões de múltipla escolha e teoria no estilo da banca (Cesgranrio/FGV, Recenseador IBGE) no repositório Censo de Ouro. Use sempre que o pedido for criar, ampliar, revisar ou calibrar questões, cartões, V/F, teoria ou exemplos resolvidos de PT, MT ou CT em conteudo/*.json ou conteudo/extra/*.json, mesmo que o usuário diga só "faça mais questões", "melhore o nível" ou "veja se está no nível de banca".
---

# Escrever questões de banca no Censo de Ouro

Leia `AGENTS.md` e `PRODUCT.md` do repositório antes de mexer. O objetivo é que cada questão ensine algo certo e se pareça com a prova real. Uma questão errada ou "fácil demais de adivinhar" prejudica o aluno mais do que a falta dela.

## Fluxo

1. **Descubra a lacuna antes de escrever.** Compare o que a teoria ensina com o que as questões cobrem (`conteudo/<ID>.json` e `conteudo/extra/<ID>*.extra.json`). Escreva questões só para o que está ensinado e sem questão.
2. **Compare com prova real.** Use `fontes/provas/` (FGV 2017 em texto; Cesgranrio 2010 é OCR ruim) e `docs/PADRAO-PROVA.md`. Pesquise a banca (perfil, assuntos mais cobrados) em mais de um site confiável, e diga na resposta o que não conseguiu verificar. Não existe prova Cesgranrio de Recenseador/CT para comparar; não afirme "nível de banca" em CT.
3. **Escreva em arquivo novo** `conteudo/extra/<ID>.<tema>.extra.json` no formato `{ "qs": [ ... ] }`. Não reformate arquivos existentes (diff pequeno).
4. **Confira o conteúdo** (veja abaixo), depois rode os comandos de validação.
5. **Revisão independente** antes de declarar pronto (outro agente, outra sessão ou o usuário). Se não houve, diga isso no relatório. Não invente gabarito oficial.
6. **Commit só com `npm test` verde**; suba `VER` em `sw.js`; abra PR em rascunho.

## Formato de cada questão

`tag`, `cmd`, `alts` (5, distintas), `ans` (A–E), `ex` (explicação das 5 sem citar letras: o construtor permuta as alternativas; evite também `(a) ` e `b) ` no texto), `traps` (para cada errada: `oposto|unidade|formula|detalhe|exagero|conteudo`), `src` (obrigatório em CT; nas demais, cite fonte real), `dif` (`fácil|média|difícil`), `base` (lista de parágrafos, só PT), `ordem:true` (mantém a ordem; use em alternativas numéricas e em afirmativas I/II/III).

- Cada `ex` diz **qual erro leva àquela alternativa**; a da certa começa com "Correto:".
- Numéricas: valores próximos e em ordem crescente, cada um vindo de um erro realista (esquecer uma etapa, trocar fração, unidade). Se o erro típico só gera valor distante, não invente número próximo sem erro por trás.
- PT: texto-base original de 80 a 130 palavras, 3 a 5 questões por texto (objetivo, referente de pronome, valor de conectivo, sentido de palavra, inferência, voz verbal, regência). O enunciado deve citar entre aspas um trecho **literal** do texto ou mandar ler.
- Alternativas de PT/CT: frases completas, mesma estrutura, 10 a 25 palavras. A certa não pode ser a mais longa nem a mais curta; evite "sempre/nunca/apenas/somente" nas erradas.
- Uma só resposta defensável. Se a gramática admite duas (ex.: "a maioria … concluiu/concluíram"), não pergunte.

## Conferência de conteúdo

- Recalcule toda conta de Matemática por script antes de gravar. Exemplo resolvido na teoria entra em `contas` (`{texto, expr, valor}`; só dígitos, `+-*/().,`, `mdc()`, `mmc()`; `valor` número ou "a/b") e todo `box exemplo` de MT precisa de ao menos uma.
- Regra de gramática ou fato que você não confirmou em fonte confiável: marque `<span class="confira">…</span>` na teoria e diga no relatório que veio de memória. Confirme as arriscadas com busca em 2+ sites (gramáticas, Manual de Comunicação do Senado, TRF/EMAG, Brasil Escola, Mundo Educação).
- Fórmulas em ⟦LaTeX⟧; rode `node tools/fm.mjs` depois.

## Comandos

```
node tools/build-conteudo.mjs          # valida e gera data/estacoes/*.js (nunca edite os gerados)
node tests/vies.test.mjs               # vícios de gabarito
node tools/fm.mjs                      # SVGs das fórmulas
CHROMIUM=/opt/pw-browsers/chromium npm test
```

Se `npm test` reclamar de `mathjax-full`, rode `npm ci`.

## Relatório final

Em português, direto, sem elogio: o que foi feito, o que **não** foi feito e por quê, o que foi verificado e como, e o que ficou só de memória. O usuário quer a verdade, e o que mais pesa na aprovação é simulado cronometrado, e não mais material.

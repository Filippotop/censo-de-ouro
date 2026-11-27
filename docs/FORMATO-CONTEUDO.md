# Formato do conteúdo (Censo de Ouro)

Cada estação é um arquivo `conteudo/<ID>.json`. O construtor `node tools/build-conteudo.mjs <ID>` valida e gera `data/estacoes/<ID>.js`. **Nunca edite `data/estacoes/*.js`.** Rode `node tools/build-conteudo.mjs --check` até passar.

## Prova (fonte: Edital nº 03/2026, Fundação Cesgranrio, Recenseador do IBGE)
60 questões de múltipla escolha, 5 alternativas, uma correta: Língua Portuguesa 15, Matemática 15, Conhecimentos Técnicos 30. Aprovação: no mínimo 18 pontos (30%) no total e no mínimo 1 ponto em cada disciplina. Desempate: maior nota em Conhecimentos Técnicos, depois em Matemática. Prova em 31/01/2027, 4 horas. Nível: ensino fundamental completo. Estilo Cesgranrio: enunciado curto e direto, alternativas plausíveis, sem pegadinha de ortografia.

## Estações e linhas
| ID | line | vol | Conteúdo |
|---|---|---|---|
| CT1 a CT7 | E | EL | Conhecimentos Técnicos (apostila oficial do 12º Censo, `fontes/ct1.txt` a `ct7.txt`) |
| PT1 a PT4 | P | PT | Língua Portuguesa (Anexo III do edital) |
| MT1 a MT5 | X | MT | Matemática (Anexo III do edital) |

## Campos do JSON
```json
{
  "id": "CT1", "line": "E", "vol": "EL",
  "title": "Título curto da estação",
  "itens": "Apostila p. 3 a 10",
  "faixa": "A",
  "note": "1 ou 2 frases: por que esta estação importa na prova.",
  "html": "<section class=\"block\"><h2>…</h2><p>…</p></section>",
  "resumo": [["Título curto", "<span>texto curto</span>"]],
  "cartoes": [{"q": "pergunta curta", "a": "resposta curta"}],
  "vf": [{"s": "afirmação", "v": true, "why": "por que é verdadeira ou falsa"}],
  "qs": [{
    "tag": "assunto", "cmd": "enunciado",
    "alts": ["A", "B", "C", "D", "E"],
    "ans": "C",
    "ex": {"A": "…", "B": "…", "C": "…", "D": "…", "E": "…"},
    "traps": {"A": "oposto", "B": "detalhe", "D": "exagero", "E": "conteudo"},
    "src": "apostila p. 12"
  }]
}
```
- `faixa`: A (cai muito ou é base de outras), B, C.
- `html`: o texto de estudo da estação (didático, em português do Brasil, 400 a 1200 palavras). Use `<section class="block">`, `<h2>` (vira título), `<h3>`, `<p>`, `<ul>`, `<ol>`, `<b>`, `<em>`, `<sub>`, `<sup>`. Caixas: `<div class="box exemplo"><b class="box-t">Exemplo</b><p>…</p></div>` e `<div class="box pegadinha"><b class="box-t">Pegadinha</b><p>…</p></div>`. Sem `<script>`, sem imagens, sem estilos inline. Para Conhecimentos Técnicos: só o que está na apostila; cite a página (`apostila p. N`) no texto.
- `resumo`: 4 a 8 pares [título, html curto] para a revisão rápida.
- `cartoes`: pergunta e resposta curtas, uma ideia cada (mínimo 8).
- `vf`: afirmações de verdadeiro ou falso (mínimo 8 em CT, 6 nas outras), com verdadeiras e falsas misturadas; `why` explica.
- `qs`: mínimo 12 em CT, 10 em PT e MT. Questões originais no estilo Cesgranrio.

## Regras das questões (o validador confere as marcadas com ✔)
- ✔ Exatamente 5 alternativas, não vazias e diferentes; `ans` é uma letra de A a E. A letra correta que você escrever não importa: o construtor reordena as alternativas para equilibrar as letras.
- ✔ `ex` tem uma explicação para **cada** alternativa. Na correta, diga por que está certa; nas erradas, diga qual erro leva a ela. **Não cite letras nem posições** ("a alternativa B", "a letra C", "item A", "a)"), porque a ordem é permutada.
- ✔ `traps` para cada alternativa errada, com um destes valores: `oposto` (diz o contrário), `unidade` (unidade ou prefixo errado), `formula` (conta ou regra trocada), `detalhe` (verdadeiro, mas não responde), `exagero` (sempre, nunca, qualquer), `conteudo` (conceito errado).
- ✔ Em CT, `src` obrigatório com a página da apostila.
- ✔ Sem "todas as anteriores" nem "nenhuma das anteriores". Sem enunciados repetidos.
- Uma única alternativa correta de fato. Se a questão tiver duas defensáveis, reescreva.
- Para PT e MT: confira cada conta e cada regra gramatical duas vezes. Matemática: números "redondos" e contextualizados em campo (medidas de terreno, produção, distâncias, tabelas do censo). Português: textos curtos e originais sobre o trabalho do recenseador, sem citar texto de terceiros.
- Conhecimentos Técnicos: **nada fora da apostila.** Se a apostila não diz, não pergunte. Não invente números, siglas, prazos ou nomes de sistemas.

## Fluxo
1. Escreva `conteudo/<ID>.json`.
2. `node tools/build-conteudo.mjs <ID>` até sair `conteúdo OK`.
3. Não rode `npm test` nem mexa em `index.html`, `sw.js` ou em outras estações.

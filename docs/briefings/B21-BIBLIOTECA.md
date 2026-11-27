# Briefing de subagente

**Objetivo:** Preencher a Biblioteca e a Arena do Censo de Ouro: reescrever `data/biblioteca.js` (hoje vazio) e criar `tests/biblioteca.test.mjs` que o confere, até o teste passar.

PROJETO: app de estudos para a prova de Recenseador do IBGE (Fundação Cesgranrio, Edital 03/2026), 31/01/2027, 60 questões (Português 15, Matemática 15, Conhecimentos Técnicos 30), 4 horas, aprovação com 18 pontos e 1 ponto em cada disciplina. Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).

MODELO A IMITAR (formato e rigor): `C:/Users/User/transpetro-work/data/biblioteca.js` (helpers F, G, A, U; formulas com `sim` e 3 `erros`; `glos`; `ancoras`; `unidades`; `edital`) e `C:/Users/User/transpetro-work/tests/biblioteca.test.mjs` (adapte: tire tudo de NR-10, bancada e Elétrica). Veja como o `index.html` do censo-de-ouro usa os dados: procure por `DATA.bib`, `DATA.edital` (função perto de `DATA.edital.map`) e a Arena (`formula`, `unid`). Leia também `docs/FORMATO-CONTEUDO.md`, `docs/CALIBRACAO-PROVAS.md` e os `conteudo/*.json` para ligar cada item a uma estação existente.

VOCÊ SÓ PODE ESCREVER `data/biblioteca.js` e `tests/biblioteca.test.mjs`. Não toque em mais nada, não faça git, não rode npm test (rode só `node tests/biblioteca.test.mjs`).

ESTAÇÕES QUE EXISTEM (use só estes ids em `mod`): CT1..CT7, PT1..PT4, MT1..MT5. (CT8, PT5 e MT6 estão sendo escritas em paralelo: não use.)

O QUE ESCREVER
- `formulas` (mínimo 25, todas de Matemática, estações MT1..MT5, nenhuma de CT/PT): regra de três, porcentagem (aumento, desconto, parte), razão, divisão proporcional, média simples, MMC/MDC (como regra), perímetro e área (quadrado, retângulo, triângulo, trapézio, círculo com π≈3,14), volume (cubo, paralelepípedo), conversões (1 ha = 10.000 m², 1 km² = 100 ha, 1 m³ = 1.000 L), velocidade/tempo/distância, equação do 1º grau, escala (distância real = medida no mapa × denominador). Cada uma com nome, símbolos com unidade e TRÊS fórmulas erradas realmente tentadoras, cada uma com o erro explicado. Confira cada fórmula duas vezes.
- `glos` (mínimo 90 termos): termos do Censo Agropecuário que a apostila define (estabelecimento agropecuário, setor censitário, posto censitário, DMC, produtor sem área, recenseador, supervisor, coordenadas, endereço, logradouro, etc., com `mod` CT certo; use `fontes/apostila-12-censo-completa.txt` e `fontes/ct*.txt`; cada definição fiel à apostila; o que não estiver lá não entra) e termos de Português (oxítona, paroxítona, crase, regência, concordância, vocativo, ... com mod PT1..PT4) e de Matemática (múltiplo, divisor, razão, proporção, hectare...). Definição com 30+ caracteres, terminando em ponto.
- `ancoras` (mínimo 25): números que o estudante tem de saber de cor, cada um com estação: da prova (60 questões, 4 h, 18 pontos, 30 de CT...) e da apostila (5.569 municípios, 27 SES, 645 subdistritos, 36 mil recenseadores etc.: só o que a apostila diz, com página em `val` ou no texto) e de Matemática (1 ha, 1 m³, conversões, 100%=1).
- `unidades` (mínimo 12): pares grandeza → unidade para o jogo 'Grandeza e unidade' (área de terreno → hectare ou m², volume de tanque → litro ou m³, distância → km, massa de safra → tonelada ou saca de 60 kg só se a apostila/edital justificar; senão kg), com outras unidades suficientes como distratores.
- `edital`: o conteúdo programático do edital 03/2026 (Português I a IX, Matemática I a VIII, Conhecimentos Técnicos = apostila), cada item ligado às estações que o cobrem (veja o modelo e o consumo no index.html).
Texto entre chaves como {V} vira <var>V</var> (helper v do modelo). Sem script/eventos, sem imagens.

TESTE: `node tests/biblioteca.test.mjs` deve imprimir sucesso e checar: ids únicos, estações existentes, 3 erros por fórmula, nenhuma alternativa repetida, símbolos com unidade, glossário sem termo repetido e por estação (mínimo 4 em cada CT/PT/MT existente), âncoras com estação, unidades com 3+ distratores, edital apontando para estações que existem, e todo CT/glossário/âncora de apostila sem número que contradiga `fontes/`.
NO RELATÓRIO FINAL (curto): saída real do teste, contagens (fórmulas, termos, âncoras, unidades) e o que você não conseguiu conferir.

# Padrão das provas de Recenseador (IBGE) e como o app deve se parecer

Fontes: `fontes/provas/2017-fgv-recenseador-tipo1-branca.pdf` (2017, FGV, 40 questões, 5 alternativas, lido pelo texto) e `fontes/provas/2010-cesgranrio-recenseador-prova-branca.pdf` (2010, Cesgranrio, 50 questões, 4 alternativas, lido por OCR das páginas). A prova de 2027 (Cesgranrio) terá 60 questões de 5 alternativas: 15 Português, 15 Matemática e 30 Conhecimentos Técnicos. Estas duas provas são de outros censos; servem de **estilo e nível**, não de conteúdo.

## O que a prova faz (e as nossas questões antigas não faziam)

| Característica | Provas reais | Questões antigas do app |
|---|---|---|
| Português | texto de 8 a 60 linhas, 2 a 5 questões por texto; pergunta sobre **função** de uma palavra ou segmento, valor de "mais", o que "teriam surgido" revela, a que se refere "isso", objetivo do texto, relação (causa, finalidade, consequência) de um trecho, par que muda de sentido se invertido (grande porte / porte grande), regência com "que" precedido de preposição (as 5 frases têm a mesma estrutura), voz verbal diferente das demais, grafia pelas novas regras | enunciado mediano de 17 palavras, quase sempre um texto de 2 linhas ou nenhum |
| Matemática | 2 a 3 passos: fração de fração (192 pessoas, terça parte, depois a quarta parte), medida mista dividida (7 m 20 cm em 3), média de tabela, desconto percentual, perímetro de figura composta, regra de três, soma de idades, MDC em contexto (envelopes, equipes), divisão proporcional, mesas e lugares (várias afirmações), conjuntos (coelhos: fêmeas, marrons, brancos), troco com relação entre preços, vazão (litros por segundo), gráfico com afirmativas I, II e III | maioria de 1 passo; alternativas erradas que saem de um erro único e óbvio |
| Alternativas numéricas | 5 valores **próximos e em ordem crescente** (482, 496, 508, 512, 524); a certa fica em qualquer posição | permutadas (perdiam a ordem natural) |
| Conhecimentos Técnicos | definição que exige distinguir (recenseador x produtor x supervisor; setor x posto), **situação de campo** ("Paulo age corretamente quando…", "Jane pede ao namorado que a acompanhe"), **afirmativas I, II, III** com alternativas "somente I", "I e II"…, data de referência com casos (nascido, falecido, na data), "qual unidade deve ser recenseada" | questões de um único fato; erradas muitas vezes com "sempre/nunca" |
| Alternativas de CT e Português | frases completas de 10 a 25 palavras, todas gramaticais e plausíveis; a errada difere por **um detalhe** (um sujeito, um critério, uma exceção) | mediana de 6 a 9 palavras |
| Atualidades (2010 tinha 10) | **não existem no edital 2027** (Anexo III: Português, Matemática, Conhecimentos Técnicos) | não há |

## Regras para as questões difíceis (banco `*.dificil.extra.json`)
1. Cada questão exige **dois passos** (duas regras, duas páginas da apostila, duas contas), nunca um fato solto.
2. Alternativas erradas **verdadeiras em outro contexto** ou resultado de um erro realista de meio de caminho (esquecer de passar de cm para m, esquecer a segunda etapa). Sem "sempre", "nunca", "apenas" óbvios.
3. Alternativas de 10 a 25 palavras em CT e Português; todas com a mesma estrutura gramatical.
4. Numéricas: 5 valores próximos, em ordem crescente, marcadas com `"ordem": true` (o construtor não as reordena). Afirmativas I, II e III também usam `ordem: true`, com as 5 combinações em ordem natural.
5. Português: texto-base de 40 a 120 palavras no campo `base` (lista de parágrafos), original, sobre trabalho de campo, clima, serviços públicos, consumo, leitura, vida no interior; 2 a 4 questões sobre o mesmo texto.
6. Distribuir a letra certa entre A e E nas questões com `ordem`.
7. `dif: "difícil"` em pelo menos 7 de cada 10; as outras `média`.

## Como o app usa
- Cada questão tem `dif` (fácil, média, difícil). Questões antigas das estações = fácil; extras = 4 fáceis, 5 médias, 3 difíceis por arquivo; bancos `*.dificil.extra.json` = difíceis.
- O simulado tem "Do fácil ao difícil", "Só difíceis" e o rótulo de dificuldade na questão.
- **Critério do rótulo `dif`** (julgamento do autor, não medida de acerto): *fácil* = um passo ou um fato direto; *média* = dois passos, ou uma regra com um detalhe que muda a resposta; *difícil* = três passos ou mais, duas áreas do conteúdo juntas, ou erro realista de meio de caminho (unidade, ordem das operações, exceção). Os bancos `*.dificil.extra.json` seguem a regra 1 acima (dois passos no mínimo); por isso parte deles seria *média* pelo critério de passos, e o rótulo *difícil* quer dizer "no nível ou acima do padrão das provas lidas", e não "raro de acertar". Só os dados de acerto de quem estuda no app podem calibrar de verdade; até lá, o rótulo é uma estimativa.
- Limite desta análise: 2010 foi lido por OCR (conferido por amostragem); a dificuldade de 2027 é uma estimativa a partir de duas provas, não do caderno real.

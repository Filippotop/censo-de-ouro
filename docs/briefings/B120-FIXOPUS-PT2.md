# Briefing de subagente: PT2, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação PT2 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/PT2.json) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (PT2).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Gramática: use só regra de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo Ortográfico de 1990). Se um item do revisor for controverso, prefira simplificar o caso a insistir. Teoria (html, resumo, cartoes, vf) e questões: corrija o texto exato indicado. ATENÇÃO AO TEXTO-BASE: o banco de PT precisa manter pelo menos 50% das questões ancoradas em texto (a prova real tem quase 100%); por isso, quando o revisor disser que a pergunta não depende do texto ou que o enunciado entrega a resposta, NÃO resolva apagando o campo base: reescreva a pergunta para depender de um trecho real do texto (citado entre aspas, copiado literalmente) sem que o trecho traga a forma certa pedida, ou ajuste o texto-base. Apague o base só se for impossível, e diga qual questão foi. Quando o revisor pedir para mudar um texto-base compartilhado por várias questões, mude o MESMO texto em todas as questões que o repetem (procure o parágrafo nas questões da estação, inclusive nos arquivos extra). Depois da correção, ao rodar o teste de vícios, nenhuma linha da sua estação pode aparecer em texto-base decorativo.
ITENS DO OPUS PARA PT2:
- PT2 | html, "Acentuação: o que mais cai", oxítonas em i e u | **ERRO** | A regra está errada: oxítona terminada em i/u não leva acento (aqui, caju, tatu, Itu). *Baú, país, Piauí* levam acento pela regra do hiato. Texto novo: "Oxítonas terminadas em i ou u, seguidos ou não de s, não são acentuadas: aqui, caju, tatu. Só levam acento quando o i ou o u tônico forma hiato com a vogal anterior: baú, país, Piauí."

- PT2 | html, "Hiatos" | **AJUSTE** | Faltam as condições da regra. Acrescente: "…desde que fiquem sozinhos na sílaba ou com s (saí-da, pa-ís) e não venham antes de nh (rainha, moinho). Não se acentuam: juiz, ruim, Raul. Depois de ditongo, nas paroxítonas, também não: feiura, baiuca."

- PT2 | html, hífen, "Vogais iguais: com hífen" | **AJUSTE** | Falta a exceção que o vf 11 cobra. Acrescente: "Exceção: o prefixo co- se junta mesmo diante de o (coordenar, cooperar), e re- e pre- também (reeleger, preencher)."

- PT2 | html, hífen, "Segundo elemento começa por H: com hífen, qualquer que seja o prefixo" | **AJUSTE** | "Qualquer que seja" está forte demais. Texto novo: "…com hífen na maioria dos prefixos (anti-higiênico, super-homem, pré-história). Exceções: des- e in- perdem o h e se juntam (desumano, inábil), e co- também (coerdeiro, pelo VOLP)."

- PT2 | html, hífen, "Consoante diferente ou vogal: sem hífen" | **AJUSTE** | Faltam as exceções do Acordo. Acrescente: "Exceções: sub- leva hífen diante de r (sub-região, sub-reitor). Circum- e pan- levam hífen diante de vogal, h, m ou n (pan-americano, circum-navegação)."

- PT2 | html, "G, J, S, Z, X e CH" | **AJUSTE** | O exemplo contradiz a própria regra ("a família guia"): viajar (j) e viagem (g) são da mesma família e têm letras diferentes. Troque por "laranja e laranjeira (com j); gesso e engessar (com g)". Acrescente: "Atenção: viagem (substantivo) se escreve com g, e viajem (verbo) com j."

- PT2 | html, paroxítonas | **AJUSTE** | A lista de terminações está incompleta. Texto novo: "l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns, on(s), ei(s) e ditongo oral".

- PT2 | html, "Acentos que mudam o sentido" | **AJUSTE** | "Com o verbo ter e vir" passa a ser "Com os verbos ter e vir".

- PT2 | cartão 6 | **AJUSTE** | A pergunta está mal formulada. Texto novo: "Exceção se escreve com ç ou com ss?" Resposta: "Exceção, com xc e ç; ss é de excesso."

- PT2 | PT2.json qs[3] | **ERRO** | C ("pode concluir a visita à tarde") e E ("poderá") também se defendem: "Ontem" governa só a 1ª oração, e "à tarde" pode ser a tarde de hoje. Enunciado novo: "Assinale a alternativa que preenche corretamente a lacuna: 'Ontem, apesar da chuva, o recenseador ____ concluir a visita à tarde.'" Ajuste as 5 alternativas a esse molde. Explicação de A: "podem está no plural e no presente; não concorda com o recenseador nem com ontem."

- PT2 | PT2.json qs[5] cmd | **AJUSTE** | O enunciado entrega a resposta ("lê-se 'há duas semanas'"). Texto novo: "No texto, a equipe mediu a safra em um tempo já passado. Assinale a alternativa que completa corretamente a frase…"

- PT2 | PT2.json qs[10] | **AJUSTE** | A resposta A está copiada do texto-base ("Choveu forte…; portanto, a visita foi adiada"). Troque no base por "Choveu forte durante toda a manhã. Por isso, a visita foi adiada para a tarde". O enunciado passa a ser: "No texto, a chuva forte levou ao adiamento da visita."

- PT2 | PT2.json qs[9] | **AJUSTE** | A pergunta não depende do texto-base: as frases 1 a 4 não estão nele. Tire o "No texto, lê-se…" e o base, ou ponha as 4 frases no base.

- PT2 | PT2.dificil qs[8] | **AJUSTE** | Pista: o texto-base já traz "orientação extraoficial". No base, troque por "O supervisor deu uma orientação informal antes de a equipe partir".

- PT2 | PT2.extra qs[1] ex E | **AJUSTE** | A explicação contradiz o html, que trata "história" como paroxítona em ditongo. Texto novo: "Está errada: necessária é paroxítona terminada em ditongo crescente (-ia), terminação que exige acento."

- PT2 | PT2.extra qs[2] alt. C / ex C | **AJUSTE** | Pela norma tradicional, Recife pede artigo masculino ("ao Recife"), então a explicação "cidade sem artigo… a Recife" está imprecisa. Alt.: "Ele foi à Brasília para o treinamento…" Explicação: "Brasília não aceita artigo (venho de Brasília), por isso não há crase: a forma correta é a Brasília."

- PT2 | PT2.extra qs[3] ex D | **AJUSTE** | "vir" também é o futuro do subjuntivo de *ver*, pegadinha clássica. Texto novo: "Está errada: vir é o infinitivo de vir e também o futuro do subjuntivo de ver (quando eu vir = enxergar). Para o verbo vir, o futuro do subjuntivo é vier."

- PT2 | PT2.extra qs[9] ex A | **AJUSTE** | Em "Entregou-se o questionário", o *se* é apassivador, não reflexivo. Texto novo: "Está errada: aqui se é pronome apassivador (o questionário foi entregue) e não substitui o objeto indireto ao morador."

- PT2 | PT2.facil qs[0] alt. B | **AJUSTE** | Pista: é a única alternativa com palavra a mais ("bem"), e o enunciado cita a forma certa. Texto novo da alt.: "Os recenseadores chegaram cedo ao posto de apoio." Enunciado: "No texto, os recenseadores chegam ao posto de apoio. Assinale a alternativa com a pontuação correta."

- PT2 | PT2.facil qs[1] ex E | **AJUSTE** | "fácíl" tem dois acentos, e a explicação não diz isso. Texto novo: "Está errada: há um acento a mais, no í da última sílaba, que é átona; fácil leva só o agudo no á."

PT2 | PT2.facil.extra.json qs[0] | AJUSTE | O enunciado cita a frase já pontuada corretamente, e o gabarito B acrescenta "bem" sem motivo. Enunciado novo: "Assinale a alternativa com a pontuação correta." B nova: "Os recenseadores chegaram cedo ao posto de apoio." Ex B: "Está correta: sujeito e verbo ficam juntos, sem vírgula entre eles."

PT2 | PT2.facil.extra.json qs[3], ex C | ERRO | A sequência 3, 2, 1 começa pela visita às casas, não pela entrega. Ex novo: "Está errada: começa pela visita às casas (frase com 'Depois'), antes de conferir o mapa, o que contradiz a marca 'Primeiro' da frase 2."

PT2 | PT2.facil.extra.json qs[1], ex E | AJUSTE | "fácíl" tem dois acentos, não um acento fora do lugar. Ex novo: "Está errada: a palavra recebeu dois acentos; só a sílaba tônica 'fá' leva acento agudo."

PT2 | PT2.facil.extra.json qs[1] e qs[2] | AJUSTE | O trecho citado ("o trabalho exige cuidado", "A agente de saúde acompanhou...") não contém a palavra pedida e a questão não depende do texto. Remover o "No texto, lê-se..." e o campo base. Na qs[1], cmd novo: "Assinale a alternativa em que a palavra que significa 'simples de fazer' está acentuada corretamente."

VALIDAR: node tools/build-conteudo.mjs PT2  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (PT2): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha PT2 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

ATENÇÃO (reexecução): uma execução anterior desta tarefa foi interrompida no meio por erro de limite da API e PODE ter aplicado parte dos itens. Antes de editar cada item, leia o estado atual do arquivo: se o texto novo sugerido já estiver lá, não repita nem desfaça; aplique só o que falta. Ao final, liste item por item: já estava aplicado, aplicado agora ou recusado.

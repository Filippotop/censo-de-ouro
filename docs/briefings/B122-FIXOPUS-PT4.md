# Briefing de subagente: PT4, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação PT4 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/PT4.json) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (PT4).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Gramática: use só regra de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo Ortográfico de 1990). Se um item do revisor for controverso, prefira simplificar o caso a insistir. Teoria (html, resumo, cartoes, vf) e questões: corrija o texto exato indicado. ATENÇÃO AO TEXTO-BASE: o banco de PT precisa manter pelo menos 50% das questões ancoradas em texto (a prova real tem quase 100%); por isso, quando o revisor disser que a pergunta não depende do texto ou que o enunciado entrega a resposta, NÃO resolva apagando o campo base: reescreva a pergunta para depender de um trecho real do texto (citado entre aspas, copiado literalmente) sem que o trecho traga a forma certa pedida, ou ajuste o texto-base. Apague o base só se for impossível, e diga qual questão foi. Quando o revisor pedir para mudar um texto-base compartilhado por várias questões, mude o MESMO texto em todas as questões que o repetem (procure o parágrafo nas questões da estação, inclusive nos arquivos extra). Depois da correção, ao rodar o teste de vícios, nenhuma linha da sua estação pode aparecer em texto-base decorativo.
ITENS DO OPUS PARA PT4:
- PT4 | html, Relativos, item "Que" | ERRO | A teoria diz que "que" não vem com preposição, o que é falso (a própria dificil PT3 qs[6] usa "em que"). Novo texto: "Que: retoma pessoa ou coisa; pode ser sujeito ou objeto e pode vir precedido da preposição que o verbo exige: 'a casa de que falei', 'o assunto em que penso'."

- PT4 | html, Relativos, item "O qual" | AJUSTE | Novo texto: "O qual, a qual: podem substituir que e são preferidos depois de preposição de duas ou mais sílabas: 'a pesquisa sobre a qual falei', 'a equipe com a qual trabalho'."

- PT4 | html, Pegadinha dos verbos irregulares, e "Como revisar" | AJUSTE | Mandar conjugar o irregular por um "verbo modelo" contradiz a própria teoria. Pegadinha: "Não existe 'fazi', 'fizi' ou 'ponhou'. Os irregulares não seguem modelo: decore fiz/fez, pus/pôs, trouxe, disse, li/leu." Como revisar: "Para conjugar irregulares, use as formas decoradas."

- PT4 | html, "Atenção: pôs/pós" | AJUSTE | Novo texto: "'pôs' é o verbo; 'pós' é o plural de 'pó' ou o prefixo de 'pós-graduação'."

- PT4 | PT4.json, base de qs[1] e qs[2] e de dificil qs[1] | ERRO | "agradeci a moradora a quem entreguei" está errado: agradecer a alguém, com "a" + artigo, forma crase. Trocar por "agradeci à moradora a quem entreguei o cartão".

- PT4 | dificil qs[1], alternativas A, B, D e E | ERRO | Citam "cadastro", "região" e "pesquisa", que não estão no texto; o texto traz "questionário". Os "dados" de B vêm depois de cujo, não antes. Novas alternativas:
  - A: "questionário, substantivo que vem antes de cujo na oração."
  - B: "dados, termo que aparece logo depois na oração seguinte."
  - D: "perguntas, substantivo citado antes no parágrafo."
  - E: "moradora, pessoa mencionada no fim do parágrafo."
  
  As explicações passam a dizer o mesmo: cujo não concorda com termo anterior nem com o mais próximo, e sim com o substantivo que vem logo depois.

- PT4 | PT4.json qs[10] e dificil qs[0] e qs[8] (base comum) | AJUSTE | "o atendente atendeu-o" não tem a quem se referir. Trocar por "Na loja do bairro, o recenseador pediu informações, e o atendente atendeu-o com cordialidade…".

- PT4 | PT4.json qs[7], explicações de A e B | AJUSTE | A crase não é com "qual", e sim com o artigo de "a qual".
  - A: "Dedicar-se pede a; a preposição a + o artigo de a qual formam à qual."
  - B: "Falta a crase: a preposição a se funde com o artigo a de a qual."

- PT4 | dificil qs[8], explicações de A e B | AJUSTE | O acento vai no verbo, não no pronome.
  - A: "Os é objeto direto; depois de infinitivo, o r cai, o pronome vira -los e o verbo recebe acento: entregá-los."
  - B: "Entregar-los mantém o r; a regra manda cair o r, usar -los e acentuar o a tônico: entregá-los."

- PT4 | pista: o trecho citado no enunciado já é a resposta | AJUSTE | Vale para PT4.json qs[1], [2], [3], [4], [5], [7], [9] e [12]; extra qs[0], [3] e [7]; dificil qs[7], [8] e [9]. Correção padrão: tirar a citação do enunciado e começar direto por "Assinale a alternativa em que …", ou citar outro trecho. Exemplos:
  - qs[1]: "No texto, a casa é descrita por uma oração com cujo. Assinale a frase em que cujo está corretamente empregado."
  - qs[2]: "Qual pronome completa 'Expliquei-___ a importância do censo', referindo-se à moradora?"
  - dificil qs[9]: "No texto, os recenseadores desejam uma remuneração justa. Assinale a alternativa em que a regência de aspirar, nesse sentido, está correta."

VALIDAR: node tools/build-conteudo.mjs PT4  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (PT4): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha PT4 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

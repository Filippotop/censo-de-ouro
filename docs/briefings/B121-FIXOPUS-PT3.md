# Briefing de subagente: PT3, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação PT3 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/PT3.json) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (PT3).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Gramática: use só regra de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo Ortográfico de 1990). Se um item do revisor for controverso, prefira simplificar o caso a insistir. Teoria (html, resumo, cartoes, vf) e questões: corrija o texto exato indicado. ATENÇÃO AO TEXTO-BASE: o banco de PT precisa manter pelo menos 50% das questões ancoradas em texto (a prova real tem quase 100%); por isso, quando o revisor disser que a pergunta não depende do texto ou que o enunciado entrega a resposta, NÃO resolva apagando o campo base: reescreva a pergunta para depender de um trecho real do texto (citado entre aspas, copiado literalmente) sem que o trecho traga a forma certa pedida, ou ajuste o texto-base. Apague o base só se for impossível, e diga qual questão foi. Quando o revisor pedir para mudar um texto-base compartilhado por várias questões, mude o MESMO texto em todas as questões que o repetem (procure o parágrafo nas questões da estação, inclusive nos arquivos extra). Depois da correção, ao rodar o teste de vícios, nenhuma linha da sua estação pode aparecer em texto-base decorativo.
ITENS DO OPUS PARA PT3:
- PT3 | html, "Mais casos de concordância verbal", item "nós" | AJUSTE | "Pronome 'nós' antes de 'que': o verbo da oração iniciada por 'que' concorda com o pronome: 'fomos nós que chegamos'."

- PT3 | html, "Mais casos de concordância nominal", item "Mesmo e próprio como adjetivos" | AJUSTE | "Mesmo e próprio (pronomes de reforço) concordam com o nome a que se referem: …". Pela gramática tradicional, são pronomes demonstrativos, não adjetivos.

- PT3 | PT3.json, base das qs 0, 1, 10 e 11 | ERRO | O texto diz "reuniu as fichas e os guardou": "os" não concorda com "fichas". Trocar por "o recenseador reuniu os formulários e os guardou na pasta".

- PT3 | PT3.json, qs[10], explicação de A | ERRO, segue do anterior | "Os substitui os formulários e funciona como objeto direto de guardou: é pronome oblíquo átono."

- PT3 | PT3.json, base das qs 0, 1, 10 e 11, primeira frase | AJUSTE | "Ele" não tem a quem se referir. Trocar por "O recenseador mostrou o mapa da região…". Tirar também a redundância de "Depois, após o almoço" e deixar só "Após o almoço".

- PT3 | PT3.json qs[8], extra qs[1] e qs[4] (base comum) | ERRO | "ele respondeu todas as perguntas" está errado: responder, no sentido de dar resposta, pede "a". Trocar por "ele respondeu a todas as perguntas". O próprio PT4 já usa essa forma.

- PT3 | PT3.json qs[4] e qs[5], facil qs[2] (base comum) | AJUSTE | "muitos moradores ainda lembram da visita" é coloquial. Trocar por "muitos moradores ainda se lembram da visita".

- PT3 | PT3.json qs[4], enunciado | AJUSTE, pista | O trecho citado ("faz dez anos…") é a resposta. Trocar o enunciado por: "O texto trata do último censo da região. Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão."

- PT3 | PT3.json qs[5], enunciado | AJUSTE, pista | O texto-base mostra "Os recenseadores e a supervisora passaram", ou seja, entrega o plural. Trocar por: "Assinale a alternativa em que o verbo concorda corretamente com o sujeito."

- PT3 | PT3.json qs[8], enunciado | AJUSTE | "lemos que 'os formulários e os mapas'" não forma frase. Trocar por: "No texto, a supervisora levou à fazenda 'os formulários e os mapas da área'. Assinale a alternativa em que o verbo concorda com o sujeito posposto, de acordo com a norma."

- PT3 | PT3.json qs[6], explicação de C | AJUSTE | Diz que "muitos" pode ser numeral, o que é falso. Novo texto: "Muitos acompanha o substantivo formulários e indica quantidade imprecisa: é pronome indefinido, não advérbio."

- PT3 | extra qs[3], explicação de C | AJUSTE | Novo texto: "Uma hora é singular, e a frase está no passado: o verbo deveria ser era, não são."

- PT3 | dificil qs[0], explicação de E | AJUSTE | Diz que "quase liga termos", o que é falso. Novo texto: "Conjunção liga orações ou termos; quase não liga nada, apenas modifica o pronome todos."

- PT3 | dificil qs[1], explicação de E | AJUSTE | Novo texto: "O se de indeterminação aparece sem sujeito expresso; a oração do se tem sujeito, cada informação, e por isso o se não é esse."

- PT3 | dificil qs[1] e qs[2] | AJUSTE | As alternativas falam de "o texto", da "recenseadora ter conferido os formulários duas vezes" e da "pressa", mas essas questões não têm texto-base. Base nova: "A recenseadora conferiu os formulários duas vezes antes de sair da fazenda. Para ela, a pesquisa só teria valor se cada informação fosse registrada com cuidado, pois os dados de uma casa podem alterar o total de uma região inteira."

- PT3 | dificil qs[3] | AJUSTE | Cita um trecho ("Os moradores mais velhos, porém…") e fala em "parágrafos anteriores", mas não tem texto-base. Copiar a base de dificil qs[4].

- PT3 | dificil qs[4], campo traps | AJUSTE | Há marcação de pegadinha na alternativa correta (A). Remover "A":"conteudo".

- PT3 | dificil qs[6], alternativa B | AJUSTE, controverso | Houaiss registra "consistir de". Trocar B por "A tarefa que consiste o recenseamento exige atenção constante do recenseador em cada área.", com a explicação: "Sem preposição, falta o em que consistir exige."

PT3 | PT3.facil.extra.json qs[2], base | AJUSTE | Pela norma de Cegalla, "lembrar" com "de" é pronominal. Trocar "muitos moradores ainda lembram da visita" por "muitos moradores ainda se lembram da visita".

PT3 | PT3.facil.extra.json qs[1], qs[2], qs[3] | AJUSTE | O trecho citado é só pretexto e a pergunta não depende do texto-base. Remover o "No texto, lemos que..." ou criar uma ligação real com o texto.

VALIDAR: node tools/build-conteudo.mjs PT3  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (PT3): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha PT3 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

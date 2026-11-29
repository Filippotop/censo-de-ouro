# Briefing de subagente: PT1, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação PT1 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/PT1.json) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (PT1).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Gramática: use só regra de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo Ortográfico de 1990). Se um item do revisor for controverso, prefira simplificar o caso a insistir. Teoria (html, resumo, cartoes, vf) e questões: corrija o texto exato indicado. ATENÇÃO AO TEXTO-BASE: o banco de PT precisa manter pelo menos 50% das questões ancoradas em texto (a prova real tem quase 100%); por isso, quando o revisor disser que a pergunta não depende do texto ou que o enunciado entrega a resposta, NÃO resolva apagando o campo base: reescreva a pergunta para depender de um trecho real do texto (citado entre aspas, copiado literalmente) sem que o trecho traga a forma certa pedida, ou ajuste o texto-base. Apague o base só se for impossível, e diga qual questão foi. Quando o revisor pedir para mudar um texto-base compartilhado por várias questões, mude o MESMO texto em todas as questões que o repetem (procure o parágrafo nas questões da estação, inclusive nos arquivos extra). Depois da correção, ao rodar o teste de vícios, nenhuma linha da sua estação pode aparecer em texto-base decorativo.
ITENS DO OPUS PARA PT1:
- PT1 | html, seção "Homônimos e parônimos", homógrafos | **ERRO** | A pronúncia de *sede* está trocada. Texto novo: "sede (vontade de beber, com 'e' fechado: /sêde/) e sede (centro administrativo, com 'e' aberto: /séde/)".

- PT1 | html, mesma seção, homônimos perfeitos | **AJUSTE** | Muitos gramáticos tratam *banco* (assento/instituição) como polissemia, já que um sentido nasceu do outro. Isso contradiz o cartão 11 ("homonímia: sentidos sem relação"). Troque por "rio (curso d'água) e rio (verbo rir)" ou "são (sadio) e são (verbo ser)".

- PT1 | PT1.json qs[10] alt. D e PT1.facil qs[2] alt. E | **AJUSTE** | Pelo mesmo motivo, troque *banco* por *rio*: "O rio estava cheio, e eu rio da piada do colega." Explicação: "Rio (curso d'água) e rio (verbo rir) têm mesma grafia e mesmo som: são homônimos perfeitos, e não homófonos/parônimos."

- PT1 | PT1.extra qs[1] (referente de "Isso") | **AJUSTE** | "Isso" fecha um período que inclui "o recenseador chegou logo cedo", então a alt. C também se defende. Divida a frase no texto-base: "Em uma fazenda, o recenseador chegou logo cedo. O administrador acompanhou a visita e mostrou os galpões e os registros de produção. Isso facilitou muito o trabalho."

- PT1 | PT1.extra qs[3] alt. D | **AJUSTE** | Dá pista: é a única sem "passou a" e a única curta. Texto novo: "Assim que o supervisor deu o sinal, o recenseador passou a dar início às visitas do setor, começando pela rua principal."

- PT1 | PT1.extra qs[11] ex D | **AJUSTE** | "Informação" é feminino, então a explicação erra. Texto novo: "Informação também é feminina, mas não faz sentido dizer que a informação não usava os geradores; quem não os usava era a família."

- PT1 | PT1.dificil qs[9] alt. C | **AJUSTE** | A distinção "bom homem" (bonachão, simplório) x "homem bom" (bondoso) é registrada por gramáticos, então C pode ser lida como um segundo par que muda de sentido. Texto novo: "noite fria / fria noite: a inversão não altera o sentido, pois ambas indicam uma noite de temperatura baixa." Explicação: "Fria noite e noite fria dizem a mesma coisa; a anteposição só dá tom mais expressivo."

- PT1 | PT1.facil qs[0] cmd | **AJUSTE** | O enunciado pede "a palavra equivalente", mas as alternativas são frases. Texto novo: "Assinale a frase que mantém o sentido de 'O recenseador vai iniciar a coleta amanhã'."

## PT2

PT1 | PT1.facil.extra.json qs[0], cmd | AJUSTE | O enunciado pede uma palavra, mas as alternativas são frases. Enunciado novo: "Em qual frase a palavra que substitui 'iniciar' mantém o sentido de 'O recenseador vai iniciar a coleta amanhã'?"

PT1 | PT1.facil.extra.json qs[3], alternativa D | AJUSTE | "Zona" fica sem sentido. Alternativa nova: "O cadastro da cidade é mais antigo que o da zona rural."

VALIDAR: node tools/build-conteudo.mjs PT1  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (PT1): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha PT1 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

ATENÇÃO (reexecução): uma execução anterior desta tarefa foi interrompida no meio por erro de limite da API e PODE ter aplicado parte dos itens. Antes de editar cada item, leia o estado atual do arquivo: se o texto novo sugerido já estiver lá, não repita nem desfaça; aplique só o que falta. Ao final, liste item por item: já estava aplicado, aplicado agora ou recusado.

# Briefing de subagente: MT6, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação MT6 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (refazer a conta em Python; Anexo III do edital, Matemática) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (MT6).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Fonte de verdade das contas: refaça cada conta em Python. Marcação de fórmulas e contas: ⟦ LaTeX ⟧ como nas questões já existentes da estação; alternativas só com número ou número com unidade ficam em texto puro. Alternativas numéricas sempre em ordem crescente (ordem: true), e se trocar o valor de uma alternativa, reordene alts, ex, traps e a letra ans juntos.
ITENS DO OPUS PARA MT6:
MT6 | 2 | AJUSTE | Três problemas:
- "3h195min" é absurda e a explicação dela (⟦3 \times 60 + 195⟧) não faz sentido.
- "3h45min" vem de uma meia hora inventada.
- A explicação de "2h15min" está confusa.

Novas alts: "2h15min", "3h15min", "3h25min", "3h45min", "4h15min" (o gabarito "ans" continua B). Explicações:
- 2h15min: "conta só 2 horas cheias (120 min) e esquece uma das três que cabem em 195 min; 2h15min = 135 min."
- 3h25min: "faz ⟦195 \div 60 = 3{,}25⟧ e lê 0,25 h como 25 min; na verdade ⟦0{,}25 \times 60 = 15⟧ min."
- 3h45min: "acha o resto certo, 15 min, mas escreve o que falta para a hora seguinte: ⟦60 - 15 = 45⟧."
- 4h15min: "conta uma hora a mais: ⟦4 \times 60 + 15 = 255⟧ min."

Traps: 2h15min "detalhe", 3h25min "unidade", 3h45min "formula", 4h15min "formula".

MT6 | 3 | AJUSTE | A explicação de "25 km" ("usa 10 dias") não aponta nenhuma origem para esse valor, e o trap "unidade" não combina. Trocar a alternativa por "150 km", com a explicação: "⟦25 \times 6 = 150⟧: lê 2,5 km como 25 km, esquecendo a vírgula." Nova ordem: 8,5 / 12 / 15 / 30 / 150; o trap fica "unidade". Se fizer essa troca, a explicação de "30 km" deve dizer: "⟦15 \times 2 = 30⟧: dobra o total como se fosse ida e volta."

VALIDAR: node tools/build-conteudo.mjs MT6  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (MT6): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha MT6 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

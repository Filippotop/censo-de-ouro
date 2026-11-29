# Briefing de subagente: MT1, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação MT1 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (refazer a conta em Python; Anexo III do edital, Matemática) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (MT1).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
Fonte de verdade das contas: refaça cada conta em Python. Marcação de fórmulas e contas: ⟦ LaTeX ⟧ como nas questões já existentes da estação; alternativas só com número ou número com unidade ficam em texto puro. Alternativas numéricas sempre em ordem crescente (ordem: true), e se trocar o valor de uma alternativa, reordene alts, ex, traps e a letra ans juntos.
ITENS DO OPUS PARA MT1:
MT1 | 1 | AJUSTE | A explicação de "14" não diz que conta leva a esse valor. Texto novo: "14 conta só as caixas que somam 350 formulários (⟦25 \times 14 = 350⟧) e para antes da hora; ainda cabe mais uma, pois ⟦25 \times 15 = 375 \le 387⟧."

MT1 | 1 | AJUSTE | "10" é um distrator sem motivo (usa "250 formulários", número que não está no enunciado). Trocar a alternativa por "16" (ordem: 9, 12, 14, 15, 16), com a explicação: "16 arredonda ⟦387 \div 25 = 15{,}48⟧ para cima, mas a 16ª caixa não fica completa (⟦25 \times 16 = 400 > 387⟧)." Trap: "detalhe".

MT1 | 3 | AJUSTE | "3 visitas de 12 domicílios cada" não é pt-BR natural: uma visita é a um domicílio. Novo cmd: "Em um dia, um recenseador visitou 3 ruas com 12 domicílios cada e, depois, mais 14 domicílios avulsos. Quantos domicílios ele visitou no dia?" Nas explicações, trocar "visita" por "rua".

MT1 | 0 / MT5 | 0 | AJUSTE | As duas questões são a mesma conta (24 × 15 = 360), com as mesmas alternativas 360, 384 e 3 600. Mudar a de MT5:
- cmd: "…visitou 18 domicílios por dia durante 15 dias…"
- alts: "252 domicílios", "270 domicílios", "288 domicílios", "540 domicílios", "2.700 domicílios"; o gabarito "ans" passa de A para B.
- explicações:
  - 252: "⟦18 \times 14⟧: conta um dia a menos."
  - 270: "⟦18 \times 15 = 270⟧."
  - 288: "⟦18 \times 16⟧: conta um dia a mais."
  - 540: "⟦18 \times 30⟧: dobra os dias."
  - 2.700: "⟦18 \times 150⟧: acrescenta um zero aos 15 dias."

VALIDAR: node tools/build-conteudo.mjs MT1  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (MT1): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha MT1 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

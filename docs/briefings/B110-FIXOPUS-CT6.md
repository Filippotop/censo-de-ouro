# Briefing de subagente: CT6, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação CT6 depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte (fontes/ct6.txt e fontes/apostila-12-censo-completa.txt) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação (CT6).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
TAREFA ADICIONAL (tamanho): o teste agora também reprova a certa MUITO mais longa que as erradas (mais de 1,4x a média delas) ou muito mais curta (menos de 0,65x). Rode node tests/vies.test.mjs --relatorio e leia a seção "TAMANHO FORA DA FAIXA": cada linha da sua estação é uma questão (arquivo + posição) em que a certa foge da faixa. Para cada uma: se a certa está longa demais, ENXUGUE-A (tire repetição e enchimento, preservando fatos exigidos pela pergunta); se estiver curta demais, acrescente fato verdadeiro da apostila a ela. Nunca estufe as erradas com enchimento sem sentido. Depois confira que a certa continua entre 0,65x e 1,4x e que a distribuição "mais longa/mais curta" da estação ficou entre 10% e 30%.
ITENS DO OPUS PARA CT6:
CT6 | conteudo/CT6.json | 8 | AJUSTE | A apostila diz "criação e engorda"; "recriação" é de outro item. alt: "Nele há criação e engorda de peixes, e não só a compra de peixes já criados por outros." ex: "Correto: o pesque-pague é estabelecimento quando nele há criação e engorda de peixes, e não só compra de peixes criados (p. 56)."

CT6 | conteudo/CT6.json | 9 | AJUSTE | alt: "Café, laranja e uva, plantados uma vez no solo e produzindo frutos por muitos anos, sem replantio a cada ano."

CT6 | conteudo/extra/CT6.extra.json | 2 | AJUSTE | alt E inventa "replantio de mudas a cada vinte anos". Texto novo: "Produção de café e laranja em lavoura permanente, plantada uma vez no solo e colhida por muitos anos, sem replantio anual."

CT6 | conteudo/extra/CT6.extra.json | 3 | AJUSTE | alt B: "É atividade agropecuária desde que os animais sejam de médio porte, como coelhos criados em gaiolas para os laboratórios."

CT6 | conteudo/extra/CT6.extra.json | 9 | AJUSTE | alt certa B: "A quantidade, a qualidade ou a diversidade dos alimentos da família dependa, totalmente ou em sua maior parte, da atividade agropecuária, mesmo que parte seja vendida ou trocada." alt D se contradiz ("pouco uso" e "toda a produção exportada"). Texto novo: "A venda seja feita para o mercado externo, em grande volume, sem nenhum uso na alimentação da casa e com toda a produção exportada." ex D: "Venda em grande volume ao mercado externo, sem uso na alimentação da casa, não é subsistência (p. 53)."

CT6 | conteudo/extra/CT6.dificil.extra.json | 4 | AJUSTE | ex D: "Correto: criação de animais de pequeno porte é atividade agropecuária (p. 56), o estabelecimento produz para venda ou subsistência (p. 55), e cães e lojas ficam de fora (p. 51 e 54)."

CT6 | conteudo/extra/CT6.dificil.extra.json | 5 | AJUSTE | alt certa B: trocar "têm em conta" por "levam em conta".

CT6 | conteudo/extra/CT6.facil.extra.json | 1 | AJUSTE | cmd: "Segundo a apostila, qual das atividades abaixo é aquicultura?"

VALIDAR: node tools/build-conteudo.mjs CT6  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação (CT6): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha CT6 em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).

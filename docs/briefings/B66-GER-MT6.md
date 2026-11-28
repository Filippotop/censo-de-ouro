# Briefing de subagente: GERADORES DE QUESTÕES COM NÚMEROS NOVOS (MT6)

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).
O Treino tem a aba "Números novos": questões de conta com números sorteados na hora. Hoje só existe 1 gerador. Seu trabalho: escrever os geradores da estação MT6.

LEIA PRIMEIRO: js/gerador.js (o contrato está no comentário do topo e o código mostra o que o núcleo faz com o que você devolve), js/ger/mt4.js (um gerador-modelo completo) e tests/geradores.test.mjs (o que o teste exige). Depois leia conteudo/MT6.json (campos "itens", "html" e as questões "qs") e conteudo/extra/MT6*.json para saber o que a estação ensina e o estilo das questões e dos erros típicos. Leia também docs/PADRAO-PROVA.md (as questões da prova têm 2 a 3 passos, contexto de campo e alternativas próximas).

ARQUIVO QUE VOCÊ ESCREVE (só ele): js/ger/mt6.js (arquivo novo; copie o invólucro de js/ger/mt4.js: (function (W) { var G = W.GERADOR; ... })(typeof window !== 'undefined' ? window : globalThis);)
Escreva de 6 a 8 geradores NOVOS, de assuntos diferentes dentro de MT6, cada um com `id` único começando por 'mt6-', `mod:'MT6'`, `tag` curta, `dif` ('média' ou 'difícil'; pelo menos metade 'difícil') e `gera(r,H)`.
ASSUNTOS DE MT6: Tempo em horas e minutos, fração de fração em contexto de domicílios/setores, medidas mistas divididas (m e cm), MDC/MMC em contexto (equipes, viaturas, ciclos), média de gastos, troco com relação entre preços, divisão proporcional.

REGRAS DE CADA GERADOR
- Enunciado de 2 a 3 passos em contexto de recenseamento, escritório ou fazenda, com 25 a 60 palavras; números sorteados de listas pequenas que dão contas exatas e limpas (divisões que fecham; no máximo 2 casas decimais).
- A certa é calculada em código (nunca escrita à mão). Pelo menos 6 erradas candidatas por gerador, cada uma vinda de um erro realista de meio de caminho (esquecer converter, esquecer uma etapa, inverter a operação, usar o total em vez da parte, errar o fator de unidade, somar em vez de multiplicar...). O núcleo usa 4 delas, e escolhe a posição da certa; para a certa poder cair em letras diferentes, tenha candidatas MENORES e MAIORES que a certa (pelo menos 3 de cada lado quando possível).
- A explicação de CADA alternativa começa com o MESMO texto que a alternativa mostra (o valor formatado com a mesma quantidade de casas: use H.fmt(v, dec) com o mesmo `dec` do gerador) e mostra a conta ou o erro; a da certa começa com "Correto:" ou "Correta:", a das erradas nunca. Sem citar letras ("alternativa B"). Texto simples: sem HTML, sem ⟦ ⟧, sem LaTeX.
- Alternativas numéricas: valor v mais pre/un (por exemplo un:' m²', pre:'R$ '); para frações ou horas use `t:'3/8'` ou `t:'2h30'` em cada opção e informe v.
- Só use r() e os ajudantes H (nada de Math.random). Funções puras. Não mexa em js/gerador.js nem em outros arquivos.

VALIDAR: cd C:/Users/User/censo-de-ouro && node tests/geradores.test.mjs mt6  (deve imprimir 'geradores OK'). Ele roda 300 sorteios por gerador e confere alternativas distintas e em ordem crescente, explicações, letras, NaN. Corrija até passar (máximo 3 rodadas de correção; depois reporte o erro exato). Depois confira você mesmo, em um script temporário em C:/Users/User/AppData/Local/hermes/cache/scratch, imprimindo 3 questões de cada gerador (use GERADOR.gerar(id, 12345)) e recalculando a conta da certa à mão: conta errada = questão errada para o aluno.
Não rode git, npm, registra-estacoes nem build-conteudo. Não edite index.html.
RELATÓRIO FINAL (curto): saída real do teste; lista dos geradores (id, assunto, dif); uma questão de exemplo impressa por gerador com a conta conferida; o que não conseguiu conferir.

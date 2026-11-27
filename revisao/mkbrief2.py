import re
D='C:/Users/User/censo-de-ouro/'
d=open(D+'docs/PADRAO-PROVA.md',encoding='utf8').read()
d=d.replace('`fontes/provas/recenseador.pdf`','`fontes/provas/2017-fgv-recenseador-tipo1-branca.pdf`').replace('`fontes/provas/prova_branca_gabarito1.pdf`','`fontes/provas/2010-cesgranrio-recenseador-prova-branca.pdf`')
open(D+'docs/PADRAO-PROVA.md','w',encoding='utf8').write(d)
HEAD="""# Briefing de subagente

**Objetivo:** {obj}

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, 60 questões de 5 alternativas), 31/01/2027. Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...). 
LEIA PRIMEIRO, nesta ordem: docs/PADRAO-PROVA.md (o padrão e as regras das questões difíceis; é a sua especificação), docs/FORMATO-CONTEUDO.md (formato do JSON), e a transcrição das provas reais para sentir o estilo: C:/Users/User/AppData/Local/hermes/cache/scratch/p2017c.txt (2017, 5 alternativas) e C:/Users/User/AppData/Local/hermes/cache/scratch/p10/all10.txt (2010, OCR). Depois leia conteudo/<ID>.json de cada estação sua (para NÃO repetir assunto e saber o que a estação ensina) e os extras já existentes em conteudo/extra/<ID>.extra.json.
TAREFA: para cada estação sua, escreva SÓ conteudo/extra/<ID>.dificil.extra.json no formato {{"qs":[ ... ]}} com {n} questões novas e DIFÍCEIS, no padrão da prova real (campos de cada questão: tag, cmd, alts[5], ans, ex{{A..E}}, traps (para cada errada), src quando exigido, dif ("difícil" em pelo menos 7; "média" nas demais), e opcionalmente base (lista de parágrafos do texto-base) e ordem:true). Não escreva cartões nem V/F. NÃO edite nenhum outro arquivo, não rode npm, não faça git, não rode registra-estacoes nem ajusta-motor.
VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs <ID>  (deve imprimir 'conteúdo OK'). No máximo 3 tentativas por estação; depois reporte o erro exato. O comando também grava data/estacoes/<ID>.js (esperado).
REGRAS: exatamente UMA alternativa correta de fato; as erradas são verdadeiras em outro contexto ou saem de um erro realista de meio de caminho; nada de 'todas/nenhuma das anteriores'; a explicação de CADA alternativa sem citar letras nem posições (use o conteúdo: 'a alternativa que diz X...' é proibido; escreva 'X está errado porque...'). Em questões com ordem:true as alternativas ficam na ordem natural (números crescentes; 'somente I', 'I e II'...) e você deve variar a letra correta entre A e E. Confira cada conta duas vezes e cada regra gramatical/ da apostila. Nada fora da fonte: em CT só use o que está em fontes/ct*.txt ou fontes/apostila-12-censo-completa.txt, e escreva src com TODAS as páginas usadas ('apostila p. 21 e 57'); em MT, src 'Anexo III do edital, Matemática N'. Nada de conteúdo de outra prova.
{extra}
NO RELATÓRIO FINAL (curto): comando e saída reais do validador por estação, quantas questões escreveu, e o que NÃO conseguiu conferir.
"""
CT="TIPO CT: situações de campo e definições a distinguir, 'Fulano age corretamente quando', afirmativas I, II e III (ordem:true) com 'somente I', 'somente II', 'I e II', 'II e III', 'I, II e III' (use as 5 combinações na ordem natural; só 5 alternativas), datas de referência com casos, 'qual unidade deve ser recenseada'. Alternativas de 10 a 25 palavras."
PT="TIPO PT: texto-base original (base) de 40 a 120 palavras, 2 a 4 questões por texto (repita o mesmo base nas questões do mesmo texto); pergunte função/valor de palavra, o que uma forma verbal revela, referente de pronome, objetivo/finalidade, relação entre trechos (causa, finalidade, consequência, concessão), significado no contexto, par que muda de sentido se invertido, regência com 'que' precedido de preposição (as 5 frases com a mesma estrutura), voz verbal diferente das demais, grafia pelas novas regras, pontuação e concordância dentro do texto. Alternativas de 8 a 25 palavras."
MT="TIPO MT: 2 a 3 passos, contas sem calculadora, contexto de campo/escritório: fração de fração, medida mista dividida, média de tabela (descreva a tabela com <br>), desconto/aumento percentual, perímetro de figura composta descrita em palavras, regra de três, soma de idades, MDC/MMC em contexto, divisão proporcional, mesas e lugares com várias afirmações, conjuntos (tabela de contingência em palavras), troco com relação entre preços, vazão, tempo (horas e minutos), conversão de unidades e área em hectare. Alternativas numéricas próximas e crescentes (ordem:true), a certa em posições variadas."
B=[
('B22-DIFICIL-CT1-CT2','Escrever o banco difícil das estações CT1 e CT2.',['CT1','CT2'],CT),
('B23-DIFICIL-CT3-CT4','Escrever o banco difícil das estações CT3 e CT4.',['CT3','CT4'],CT),
('B24-DIFICIL-CT5-CT6','Escrever o banco difícil das estações CT5 e CT6.',['CT5','CT6'],CT),
('B25-DIFICIL-CT7-CT8','Escrever o banco difícil das estações CT7 e CT8 (CT8 combina duas ou mais partes da apostila).',['CT7','CT8'],CT),
('B26-DIFICIL-PT1-PT2','Escrever o banco difícil das estações PT1 e PT2.',['PT1','PT2'],PT),
('B27-DIFICIL-PT3-PT4','Escrever o banco difícil das estações PT3 e PT4.',['PT3','PT4'],PT),
('B28-DIFICIL-PT5','Escrever o banco difícil da estação PT5 (interpretação: 12 questões sobre 4 textos de 80 a 120 palavras, 3 por texto).',['PT5'],PT),
('B29-DIFICIL-MT1-MT2','Escrever o banco difícil das estações MT1 e MT2.',['MT1','MT2'],MT),
('B30-DIFICIL-MT3-MT4','Escrever o banco difícil das estações MT3 e MT4.',['MT3','MT4'],MT),
('B31-DIFICIL-MT5-MT6','Escrever o banco difícil das estações MT5 e MT6.',['MT5','MT6'],MT),
]
for n,o,ids,e in B:
    q=12 if ids==['PT5'] else 10
    arq='ARQUIVOS: '+', '.join(f'conteudo/extra/{i}.dificil.extra.json' for i in ids)
    open(D+'docs/briefings/'+n+'.md','w',encoding='utf8').write(HEAD.format(obj=o,n=q,extra=e+'\n'+arq))
print(len(B))

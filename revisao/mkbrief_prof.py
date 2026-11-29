#!/usr/bin/env python3
"""Gera os briefings da revisão de professor (docs/briefings/B73..B91)."""
import os
R = 'C:/Users/User/censo-de-ouro/'
SCR = 'C:/Users/User/AppData/Local/hermes/cache/scratch/'
PY = 'C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe'

HEAD = """# Briefing de subagente: {TITULO}

PROJETO: app de estudos para a prova de Recenseador do IBGE (Fundação Cesgranrio, Edital 03/2026, nível fundamental, 60 questões de 5 alternativas, prova em 31/01/2027). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).
CONTEXTO: um professor revisou o banco e achou vícios que deixam o aluno acertar sem saber a matéria. Você corrige a(s) estação(ões) {EST}. O usuário (Filippo, estuda sozinho, tem TDAH) precisa de questões HONESTAS: o gabarito tem que sair do conhecimento, não de pista de formato.

LEIA PRIMEIRO: docs/FORMATO-CONTEUDO.md, docs/PADRAO-PROVA.md e o arquivo de cada estação sua em conteudo/ (para não repetir assunto e saber o que ela ensina). Estilo real de prova: {SCR}p2017c.txt (2017, 5 alternativas) e {SCR}p10/all10.txt (2010, OCR com ruído).
COMO EDITAR: por script Python (grave o script com a ferramenta de escrever arquivo e rode com {PY}); carregue o JSON, altere só o que o briefing manda, grave com ensure_ascii=False, indent=1. Não use heredoc com aspas. Não rode git, npm, registra-estacoes, ajusta-motor nem fm.mjs. Os originais estão no git (git show HEAD:caminho). Os arquivos de outras estações não são seus.
VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs <ID>  (deve imprimir "conteúdo OK"; máximo 3 tentativas, depois reporte o erro exato). Depois: node tests/vies.test.mjs --relatorio  (mostra, por estação, em quantas questões a certa é a mais longa; as linhas da sua estação devem ficar abaixo do limite; as falhas das OUTRAS estações são esperadas e não são suas).
"""

TAIL = """
REGRAS GERAIS DE QUESTÃO (valem para tudo que você escrever ou reescrever)
- Exatamente UMA alternativa correta de fato, defensável pela fonte. Erradas: verdadeiras em outro contexto ou saídas de um erro realista de meio de caminho, todas com a MESMA estrutura gramatical e a MESMA forma de justificativa da certa (se a certa traz "pois ...", as erradas também trazem; se não, nenhuma traz).
- COMPRIMENTO: as 5 alternativas com tamanhos parecidos (a certa dentro de ±25% da média das erradas). Em cada grupo de 4 questões, a certa não pode ser a mais longa em mais de 1. Em ordem de grandeza, alterne: a certa às vezes a mais curta.
- SEM palavras absolutas nas erradas: sempre, nunca, somente, apenas, qualquer, todos, todas, nenhum, nenhuma, exclusivamente, sem exceção, jamais, unicamente, obrigatoriamente, necessariamente. Se a alternativa for naturalmente do tipo "só X" ou "nenhuma", reformule ("X, mas não Y"; "Ambas ficam fora do recenseamento").
- A certa NÃO pode ser cópia literal da frase da fonte enquanto as erradas são paráfrases livres: parafraseie as cinco no mesmo grau.
- ex: explicação de CADA alternativa (A..E), sem citar letras nem posições ("a alternativa B"); na certa, diga por que está certa; nas erradas, qual erro leva a ela. traps para cada errada, com um destes valores: oposto, unidade, formula, detalhe, exagero, conteudo (copie os valores já usados no arquivo).
- Sem "todas as anteriores"/"nenhuma das anteriores". Sem tabelas HTML nem imagens. Fatos só da fonte; o que não puder confirmar, não use. Português do Brasil correto, sem erro de concordância ou acentuação.
- dif: use exatamente o valor pedido em cada tarefa. Com "ordem": true as alternativas ficam na ordem escrita e "ans" é a letra FINAL; sem "ordem", o construtor permuta e "ans" vale como escrito.
RELATÓRIO FINAL (curto): saída real do validador e do teste de vícios (linhas da sua estação); quantas questões alterou/criou; o que NÃO conseguiu conferir; qualquer gabarito que você achou ERRADO (não corrija sozinho: relate o id e o motivo).
"""

def head(titulo, est):
    return HEAD.format(TITULO=titulo, EST=est, SCR=SCR, PY=PY)

# ---------------- CT ----------------
CT_TEMAS = {
 'CT1': 'IBGE e o 12º Censo (apostila p. 3 a 10)', 'CT2': 'estrutura censitária e funções', 'CT3': 'navegação em campo, setor e delimitadores',
 'CT4': 'divisão territorial', 'CT5': 'endereço e coordenadas', 'CT6': 'estabelecimento agropecuário, produtor sem área, o que é e não é recenseável',
 'CT7': 'situações especiais e coleta', 'CT8': 'simulado de revisão de CT (todas as páginas)'}

def ct(n):
    I = f'CT{n}'
    arqs = [f'conteudo/{I}.json', f'conteudo/extra/{I}.extra.json', f'conteudo/extra/{I}.dificil.extra.json']
    arqs = [a for a in arqs if os.path.exists(R + a)]
    t = head(f'{I} sem pista de formato + 4 questões fáceis', I)
    t += f"""
FONTE ÚNICA DE FATOS: fontes/ct{n}.txt (se existir; CT8 usa fontes/apostila-12-censo-completa.txt) e fontes/apostila-12-censo-completa.txt. Nada fora da apostila: todo fato, número, sigla e prazo vem dali; cada questão mantém "src" com TODAS as páginas usadas.
ASSUNTO DA ESTAÇÃO: {CT_TEMAS[I]}.

TAREFA 1: tirar a pista de formato das questões existentes. Arquivos (edite só o campo "qs", e dentro dele só alts, ex, traps e, se for indispensável para a pergunta continuar clara, cmd): {', '.join(arqs)}
Medição atual (rode o relatório do teste e leia a linha {I}): hoje a certa é a MAIS LONGA em muitas questões desta estação, e as erradas têm palavras absolutas bem mais do que as certas. Isso permite acertar sem saber. Corrija assim:
 a) Escreva um script que, para cada questão com alternativas de texto (ignore as de "somente I", "I e II" etc.), calcula o comprimento de cada alternativa e marca as questões em que a certa é a mais longa ou em que alguma errada contém palavra absoluta (lista nas regras gerais). Imprima a lista com o id da questão (posição no arquivo) para você trabalhar.
 b) Para cada marcada: reescreva as 4 erradas (e, se preciso, a certa) para ficarem do mesmo tamanho e com o mesmo tipo de justificativa, sem absolutos. Não resolva encurtando a certa até perder precisão: ALONGUE as erradas com complemento plausível (uma condição, um local, um prazo, um motivo que parece correto mas se aplica ao caso errado, tirado da apostila). Mantenha a MESMA resposta correta (mesma ideia) e a mesma letra-fonte "ans", salvo erro de gabarito (nesse caso relate e não corrija).
 c) Quando a mudança tornar a explicação de uma alternativa falsa ou vaga, reescreva o ex dela. Confira que nenhuma errada virou correta por ter ficado mais detalhada.
 d) META medida pelo teste: nesta estação, a certa mais longa em no máximo 30% das questões; absolutos em no máximo 6% das alternativas erradas.

TAREFA 2: escreva 4 questões NOVAS e FÁCEIS em conteudo/extra/{I}.facil.extra.json, formato {{"qs":[...]}}, cada uma com "dif": "fácil". Fácil = entrada no assunto: um conceito direto da apostila (definição, sigla, função, o que é ou não é), enunciado curto (até 30 palavras), um passo de raciocínio, sem afirmativas I/II/III e sem texto-base. Alternativas de 6 a 14 palavras. Assuntos diferentes entre si e diferentes dos "tag" já existentes na estação. Cada uma com src (páginas da apostila), ex de A a E e traps. Pelo menos 3 das 4 com a certa NÃO sendo a mais longa. As 4 vêm com "ordem" ausente (o construtor embaralha).
{TAIL}"""
    return t

# ---------------- PT ----------------
FATOS_HIFEN = """FATOS VERIFICADOS (Acordo Ortográfico de 1990, em vigor no Brasil desde 2009; fonte: Portal da Língua Portuguesa, Base XVI; Brasil Escola; Manual de Comunicação do Senado, https://www12.senado.leg.br/manualdecomunicacao/estilos/hifen):
- Prefixo termina em VOGAL e o 2º elemento começa por vogal DIFERENTE: sem hífen (autoescola, semiaberto, extraescolar).
- Mesma vogal: com hífen (anti-inflamatório, micro-ondas, contra-ataque; ressalva: "co-" aglutina: cooperar, coordenar).
- Prefixo termina em vogal e o 2º começa por R ou S: sem hífen e a consoante DOBRA (antirrábico, antissocial, ultrassom, semirreta, minissaia).
- Segundo elemento começa por H: com hífen (anti-higiênico, super-homem, sub-hepático, pré-história). Exceções: des- e in- perdem o H e não levam hífen (desumano, inábil).
- Prefixo termina em CONSOANTE: com hífen se o 2º começa pela MESMA consoante (hiper-requintado, inter-racial, super-resistente, sub-bibliotecário); sem hífen se começa por vogal ou outra consoante (subestimar, interestadual, supermercado, hipermercado). Prefixos ter/hiper/inter/super + R: com hífen (hiper-realista, inter-regional, super-rico).
- Sempre com hífen: ex- (ex-presidente), vice- (vice-diretor), sem- (sem-terra), recém- (recém-nascido), além-, aquém-, pré-/pós-/pró- tônicos (pré-escolar, pós-graduação, pró-reitor); mas pré/pro/pós átonos juntam (preestabelecer, pospor).
- NÃO se usa hífen em locuções (fim de semana, mão de obra, pôr do sol), com exceções consagradas (cor-de-rosa, água-de-colônia).
- Não, quase: "não fumante", "não agressão" sem hífen (VOLP).
- Ao usar uma regra, só dê exemplos que você pode conferir em um destes textos."""

FATOS_MEIO = """FATOS VERIFICADOS ("meio/meia"; fonte: Cegalla, Dicionário de Dificuldades da Língua Portuguesa, via Migalhas "Gramatigalhas", TJMG "Uma gota de gramática" e Ciberdúvidas):
- ADVÉRBIO (= "um pouco", "mais ou menos"): INVARIÁVEL. "Ela está meio cansada" (não "meia cansada"); "as portas ficaram meio abertas".
- NUMERAL / ADJETIVO (= metade): concorda com o substantivo. "meio litro", "meia garrafa", "uma hora e meia", "meio-dia e meia", "dois anos e meio".
- SUBSTANTIVO: "os meios de comunicação", "meios para chegar ao fim" (plural: meios).
- Teste prático: se dá para trocar por "um pouco", é advérbio e não varia; se dá para trocar por "metade de", varia."""

PT_TAREFAS = {
 'PT1': dict(
   tit='Compreensão de texto e vocabulário (itens I e II do Anexo III: compreensão e interpretação de texto; sinônimos, antônimos e homônimos)',
   teoria="""TEORIA A ACRESCENTAR (o que hoje falta; confira primeiro o que a estação já tem e NÃO duplique): (1) sinônimos e antônimos: o sentido depende do contexto (sinônimo perfeito é raro; teste de troca na frase); (2) HOMÔNIMOS: homófonos (mesmo som, grafia diferente: cela/sela, concerto/conserto, cesta/sexta, acento/assento), homógrafos (mesma grafia: "almoço" substantivo e verbo; "sede" de beber e "sede" da empresa; "pregar" cravar e "pregar" sermão... só use os que você pode conferir) e a diferença para PARÔNIMOS (som e grafia parecidos, sentido diferente: emergir/imergir, infligir/infringir, descrição/discrição, flagrante/fragrante, ratificar/retificar, absolver/absorver); (3) POLISSEMIA (uma palavra com vários sentidos conforme o contexto: "manga", "banco") e sentido literal x figurado; (4) como localizar a resposta no texto: informação explícita x inferência, ideia central x detalhe, título adequado, finalidade do texto, o que o texto NÃO afirma. Em cada tópico: regra curta, 2 a 4 exemplos conferidos, uma "Pegadinha" e como o tópico aparece na prova.""",
   facil_tipo='1 de sinônimo, 1 de antônimo, 1 de homônimo/parônimo (par com frase), 1 de ideia central de um texto-base de 2 ou 3 frases'),
 'PT2': dict(
   tit='Pontuação, estrutura de frases, ortografia e acentuação (itens III e IV do Anexo III)',
   teoria="""TEORIA A ACRESCENTAR (confira o que já existe e NÃO duplique):
(1) EMPREGO DO HÍFEN pelo Acordo Ortográfico (hoje a estação não ensina e há questões sobre isso). Escreva uma seção "Hífen" com as regras abaixo, em quadro de exemplos (use lista, não tabela HTML), mais "Pegadinha" e "Como decidir na prova" (passo a passo: ver como o prefixo termina e como o 2º elemento começa).
""" + FATOS_HIFEN + """
(2) Ortografia que mais cai: mal x mau, mas x mais, a x há, porque / por que / porquê / por quê, onde x aonde, afim x a fim, s/z/x/ch em palavras comuns (só as que você pode conferir), g/j; confira que a estação já não explica; se explica, só complemente.
(3) Acentuação: oxítonas, paroxítonas, proparoxítonas e hiatos que mais caem (ex.: saída, país, baú, ideia sem acento após o Acordo, "voo", "enjoo", "pelo" verbo "pelar" sem acento, "para" verbo sem acento). Só o que for confirmado pelo Acordo.""",
   facil_tipo='1 de vírgula (sujeito x verbo ou vocativo), 1 de acentuação (palavra comum), 1 de hífen ou ortografia, 1 de ordenar frases/sequência lógica de 3 frases curtas'),
 'PT3': dict(
   tit='Classes de palavras e concordância nominal e verbal (itens V e VI do Anexo III)',
   teoria="""TEORIA A ACRESCENTAR (confira o que já existe e NÃO duplique):
(1) MEIO x MEIA (concordância nominal), com os fatos abaixo, "Pegadinha" e teste prático.
""" + FATOS_MEIO + """
(2) Concordância nominal que mais cai: "anexo" e "obrigado/a" (concordam com o substantivo ou com quem fala), "mesmo/próprio" (concordam), "só" adjetivo (= sozinho) x advérbio (= apenas), "bastante" (adjetivo varia, advérbio não), "menos" nunca varia, "é proibido/necessário/bom" + substantivo sem artigo fica no masculino singular; com artigo concorda ("é proibida a entrada"). Só inclua o que você consegue confirmar em gramática normativa (Cegalla ou Bechara); regra duvidosa, deixe de fora.
(3) Concordância verbal: sujeito simples e composto (composto posposto ou anteposto), verbo antes do sujeito, "haver" e "fazer" impessoais (tempo decorrido: "faz dois anos", "há muitos anos"), "a maioria de", "mais de um", "cerca de" + número, sujeito com "que" e "quem". Já existe parte disso: complete só o que falta, sem repetir.
(4) Classes: palavras INVARIÁVEIS (preposição, conjunção, advérbio, interjeição) x VARIÁVEIS (substantivo, adjetivo, artigo, numeral, pronome, verbo): teste de flexão; uma palavra muda de classe pela função ("bem" advérbio x "bem" substantivo; "mais" advérbio x pronome). Exemplos conferidos.""",
   facil_tipo='1 de classe de palavra (identificar preposição ou advérbio numa frase curta), 1 de concordância nominal simples (adjetivo com substantivo), 1 de concordância verbal simples (sujeito plural), 1 de meio/meia'),
 'PT4': dict(
   tit='Regência, verbos e pronomes (itens VII, VIII e IX do Anexo III)',
   teoria="""TEORIA A ACRESCENTAR (confira o que já existe e NÃO duplique; a estação tem 5 menções a crase e só 563 palavras):
(1) CRASE: a fusão da preposição "a" com o artigo "a(s)" ou com o "a" de aquele/aquela/aquilo. Regra de ouro: troque a palavra feminina por uma masculina; se aparecer "ao", há crase ("vou à feira"/"vou ao mercado"). Crase ocorre antes de palavra feminina determinada que pede "a" (chegou à fazenda); NÃO ocorre antes de palavra masculina, de verbo, de pronome pessoal ou de tratamento ("a ela", "a Vossa Senhoria"), de expressão com palavra repetida ("frente a frente", "cara a cara"), de plural indeterminado sem artigo ("fui a festas"). Horas ("às oito horas", "à uma hora"), "à moda de", "à noite/à tarde/às vezes". Nomes de lugar: troque por "voltar de": "volto da" -> crase ("vou à Bahia"); "volto de" -> sem crase ("vou a Brasília", "vou a Roma"). Dê 2 a 4 exemplos por regra e confira cada um.
(2) REGÊNCIA mais cobrada (complemente o que já existe com os verbos mais comuns, só os consagrados): assistir (ver: a; auxiliar: sem preposição), obedecer/desobedecer a, preferir A a B (sem "mais do que"), visar (objetivo: a; mirar ou pôr visto: direto), aspirar a (desejar) x aspirar o ar, informar alguém de/sobre algo, chegar/ir a (não "em"), esquecer/lembrar (sem pronome: direto; com -se: de), implicar (consequência: direto), proceder (iniciar: a; ter fundamento: sem prep.). Regência nominal: "fiel a", "útil a/para", "capaz de", "apto a/para", "ansioso por/para", "preferência por". Confirme cada um em Cegalla/Bechara antes de usar; dúvida, deixe fora.
(3) PRONOMES (item IX): retos x oblíquos (átonos o/a/lhe e tônicos mim/ti/ele): "o/a" complemento direto, "lhe" complemento indireto; "entre mim e ti" (não "entre eu e ti"); "para mim fazer" é erro: "para eu fazer"; possessivos (seu/dele: ambiguidade); demonstrativos (este = perto de quem fala; esse = perto de quem ouve; aquele = longe de ambos; no texto, "este" para o que vem a seguir, "esse" para o que já foi dito); relativos (que, cujo = posse, onde = lugar, o qual/a qual com preposição). Só o que for consenso de gramática normativa; exemplos conferidos.""",
   facil_tipo='1 de crase com um exemplo simples, 1 de regência de verbo comum (assistir/obedecer/chegar), 1 de pronome (reto x oblíquo ou demonstrativo), 1 de voz verbal (ativa x passiva) em frase curta'),
 'PT5': dict(
   tit='Interpretação de textos II (relações entre ideias e conectivos)',
   teoria="""TEORIA A ACRESCENTAR (confira o que já existe e NÃO duplique): (1) conectivos e as relações que marcam: causa (porque, pois, já que, como), consequência (de modo que, tanto... que, logo), finalidade (para que, a fim de que), concessão (embora, ainda que, apesar de, mesmo que), condição (se, caso, desde que), oposição (mas, porém, contudo, no entanto, todavia), conclusão (portanto, logo, assim), tempo (quando, assim que, depois que, antes que). Teste de troca por outro conectivo da mesma relação sem mudar o sentido; "pegadinha": "como" (causa x comparação), "que" (várias funções), "mas" x "mais". (2) inferência x informação explícita x opinião; ideia central x tema; o que o texto NÃO afirma; título adequado; finalidade do texto; (3) como ler o gênero: notícia, aviso/comunicado, tabela e gráfico em texto, texto de campanha. Cada tópico com regra curta, 2 a 4 exemplos conferidos, "Pegadinha" e como cai na prova. Coesão por pronomes e referentes (a que palavra "ele/isso/aqui" retoma).""",
   facil_tipo='1 de relação de conectivo (causa ou oposição) numa frase curta, 1 de ideia central de texto-base de 2 ou 3 frases, 1 de informação explícita, 1 de inferência simples'),
}

def pt(n):
    I = f'PT{n}'; d = PT_TAREFAS[I]
    arqs = [f'conteudo/{I}.json', f'conteudo/extra/{I}.extra.json', f'conteudo/extra/{I}.dificil.extra.json']
    arqs = [a for a in arqs if os.path.exists(R + a)]
    t = head(f'{I}: teoria completa, textos-base úteis e 4 questões fáceis', I)
    t += f"""
ASSUNTO DA ESTAÇÃO: {d['tit']}. Fonte de conteúdo: Anexo III do Edital 03/2026 (Língua Portuguesa). Gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP).
REGRA DE OURO DE PORTUGUÊS: só inclua regra ou exemplo que você tem certeza que é norma culta de consenso. Se a regra tem controvérsia ou você não consegue confirmar (web_search/web_extract se tiver ferramenta), deixe de fora. Exemplo errado de gramática é pior que ausência de exemplo.

TAREFA 1: ampliar a TEORIA em conteudo/{I}.json (campos html, resumo, cartoes e vf; NÃO mexa em qs nesta tarefa; mantenha tudo que já existe e acrescente). Meta: a teoria passar de cerca de 600 para 1.300 a 1.800 palavras, com o mesmo estilo didático (seções <section class="block">, <h2>, <h3>, <p>, <ul>, <b>, "Em uma frase:", "Pegadinha", "Como resolver na prova"). Acrescente também ao menos 4 cartões novos e 3 V/F novos (verdadeiros e falsos misturados, com "why") sobre o que você ensinou. Atualize "resumo" com os pares novos. Não use tabelas HTML.
{d['teoria']}

TAREFA 2: consertar as questões existentes (arquivos: {', '.join(arqs)}; só o campo "qs"):
 a) TEXTO-BASE DECORATIVO. Hoje há questões com "base" (texto) em que nem o enunciado nem a certa dependem do texto. Para cada questão com base: se o aluno consegue responder sem ler o texto, REESCREVA a pergunta para exigir o texto (cite entre aspas um trecho do texto e pergunte sobre a palavra, a vírgula, a regência, o referente ou a relação naquele trecho; as alternativas passam a falar desse trecho) ou, se for impossível sem mudar a regra cobrada, REMOVA o campo base da questão e deixe as 5 alternativas como frases completas. Parágrafo de texto-base que nenhuma das questões do grupo usa: apague. Texto-base com informação que contradiz o gabarito: relate.
 b) Tire palavras absolutas das erradas e iguale os tamanhos das alternativas (regras gerais abaixo). Meta do teste: absolutos em até 6% das erradas.
 c) Confira cada gabarito de gramática duas vezes. Se achar duas corretas ou nenhuma, reescreva a questão. Se a explicação cita palavra que não está na alternativa (ex.: fala em "mas" quando só "sem" e "bem" estão entre aspas), corrija o ex.
 d) Questão marcada dif "média" dentro de arquivo .dificil.: está certo manter; não mude dif sem motivo.

TAREFA 3: escreva 4 questões NOVAS e FÁCEIS em conteudo/extra/{I}.facil.extra.json, formato {{"qs":[...]}}, cada uma com "dif": "fácil". Tipos: {d['facil_tipo']}. Fácil = uma regra, enunciado curto (até 30 palavras), alternativas de 4 a 14 palavras (frases completas curtas; sem "somente/apenas/sempre/nunca"), sem afirmativas I/II/III. Com "src": "Anexo III do edital, Língua Portuguesa" e a tag do assunto. Se usar texto-base, 2 ou 3 frases e a pergunta tem de depender dele. Pelo menos 3 das 4 com a certa NÃO sendo a mais longa. Sem "ordem".
{TAIL}"""
    return t

# ---------------- MT ----------------
MT_TEMAS = {
 1: 'números naturais, inteiros e racionais; MDC/MMC; frações; operações e prioridade',
 2: 'razão, proporção, regra de três, porcentagem',
 3: 'equação do 1º grau, sistema métrico (comprimento, massa, capacidade, volume), tempo',
 4: 'áreas, perímetros e volumes, hectare, escala',
 5: 'tabelas, gráficos, média, variação percentual, mapas',
 6: 'revisão: tempo, frações, medidas mistas, MDC/MMC, divisão proporcional'}

def mt(n):
    I = f'MT{n}'
    t = head(f'{I}: 4 questões fáceis (degrau de entrada)', I)
    t += f"""
ASSUNTO DA ESTAÇÃO: {MT_TEMAS[n]}. Fonte: Anexo III do edital, Matemática. NÃO reescreva questões existentes nesta tarefa.

TAREFA: escreva 4 questões NOVAS e FÁCEIS em conteudo/extra/{I}.facil.extra.json, formato {{"qs":[...]}}, cada uma com "dif": "fácil". Fácil = entrada no assunto: UMA conta (no máximo dois passos curtos), números redondos que dão contas exatas, enunciado curto (até 35 palavras) em contexto de campo (terreno, domicílios, sacas, distâncias, tabela de poucas linhas descrita em texto). Assuntos diferentes entre si e diferentes dos "tag" já usados na estação (leia conteudo/{I}.json e conteudo/extra/{I}*.json). Cada uma com "src": "Anexo III do edital, Matemática" (+ item), ex de A a E e traps.
- Todas com "ordem": true e alternativas NUMÉRICAS em ordem CRESCENTE (como a prova), com unidade quando houver. Hoje a letra E quase nunca é a certa (a certa cai no meio): faça a certa ser A em 1 questão, E em 1 questão e as outras duas em B/C/D. Para a certa ser E, as 4 erradas devem ser MENORES que ela (erros de esquecer uma etapa que reduzem o valor); para ser A, as 4 erradas maiores.
- Cada errada nasce de um erro realista (esquecer converter unidade, somar em vez de multiplicar, inverter a operação, usar o total em vez da parte, errar o fator 10/100/1000). A explicação de cada alternativa começa com o valor da alternativa e mostra a conta que leva a ele (confira cada conta em código Python antes de gravar).
- Formato das contas nos textos (ex e cmd): copie exatamente a marcação que as questões já existentes usam para contas e frações (marcação ⟦ ... ⟧ com LaTeX dentro, por exemplo ⟦9 \\\\times 20 = 180⟧; veja conteudo/extra/{I}.extra.json). Alternativas que são só número ou número com unidade ficam em texto puro, sem marcação.
- Não crie questão com duas respostas defensáveis (ex.: "quantas vezes maior" é ambíguo: use "corresponde a quantas vezes").
{TAIL}"""
    return t

out = {}
n = 73
for k in range(1, 9): out[f'B{n}-PROF-CT{k}.md'] = ct(k); n += 1
for k in range(1, 6): out[f'B{n}-PROF-PT{k}.md'] = pt(k); n += 1
for k in range(1, 7): out[f'B{n}-PROF-MT{k}.md'] = mt(k); n += 1
for nome, txt in out.items():
    open(R + 'docs/briefings/' + nome, 'w', encoding='utf8').write(txt)
print(len(out), 'briefings:', ', '.join(out)[:400])

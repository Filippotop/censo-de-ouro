#!/usr/bin/env python3
"""Briefings B100..B104: texto-base útil em PT (como a prova real: gramática ancorada em trecho citado)."""
import json, glob, os, re, subprocess
R = 'C:/Users/User/censo-de-ouro/'
SCR = 'C:/Users/User/AppData/Local/hermes/cache/scratch/'
PY = 'C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe'
MODELO = '''PADRÃO REAL (prova de 2017, {SCR}p2017c.txt, questões 1 a 15 de Português: leia as 4 primeiras páginas): TODAS as questões de Português se apoiam num texto, até as de gramática. Exemplos do estilo:
  - "\\"Todo mundo tem um sobrenome e temos de agradecer aos romanos por isso\\". (texto 3) O pronome \\"isso\\", nesse segmento do texto, se refere a(à): (A) todo mundo ter um sobrenome; (B) sobrenomes citados no início do texto; ..." (alternativas CURTAS, 3 a 12 palavras)
  - "\\"Porque o império romano crescia e eles precisavam indicar o clã a que a pessoa pertencia...\\" Nesse segmento há o emprego correto do \\"que\\" precedido da preposição \\"a\\" (verbo \\"pertencer\\"). A frase abaixo correta nesse mesmo aspecto é: (A) O prato que mais gosta é lagosta. ..." (a regra gramatical cobrada num trecho do texto e depois aplicada em frases curtas)
  - "No texto 2 há um erro de grafia ou acentuação, segundo as novas regras, que é: (A) microorganismos; (B) super-resistentes; ..."
FORMA DE CADA QUESTÃO REESCRITA: (1) campo "base": lista de 1 a 3 parágrafos de um texto ORIGINAL de 60 a 110 palavras (temas: trabalho de campo e entrevistas, clima e safra, serviços públicos, consumo, leitura, vida no interior, saúde, transporte); o mesmo texto serve a 3 ou 4 questões (repita o MESMO base em cada uma); (2) o enunciado (cmd) CITA ENTRE ASPAS, copiado literalmente do texto (mínimo 12 caracteres), o trecho sobre o qual pergunta, e pergunta sobre a regra daquela estação aplicada a esse trecho (classe da palavra, referente, concordância, regência, voz verbal, vírgula, grafia, hífen, crase, relação entre orações), OU manda aplicar a regra a frases das alternativas; (3) alternativas CURTAS como na prova (4 a 14 palavras, mesma estrutura gramatical nas cinco); (4) uma só correta.
O TESTE tests/vies.test.mjs confere: se a questão tem "base", o enunciado tem de conter um trecho entre aspas (>= 12 caracteres) que aparece literalmente no base, OU mandar ler "o texto/parágrafo/autor". Texto que a pergunta não usa dá erro.
'''
def lista_decor(I):
    out = []
    for f in sorted(glob.glob(R + f'conteudo/{I}.json') + glob.glob(R + f'conteudo/extra/{I}.*extra.json') + glob.glob(R + f'conteudo/extra/{I}.extra.json')):
        pass
    return out

COMUM = """
PROJETO: app de estudos para a prova de Recenseador do IBGE (Fundação Cesgranrio, Edital 03/2026, nível fundamental, Português 15 questões de 5 alternativas, prova em 31/01/2027). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).
CONTEXTO: um professor revisou o banco. Uma limpeza anterior apagou o texto-base de muitas questões de Português porque ele era decorativo; mas a prova real ancora TUDO em texto. Você devolve o texto às questões, desta vez de forma que o texto seja USADO.
LEIA: docs/FORMATO-CONTEUDO.md e o arquivo da estação em conteudo/. O texto-base antigo está no git: git show HEAD:conteudo/{I}.json (e extra/...) (só leitura; HEAD tem o base antigo das questões em que ele foi apagado; pode reaproveitar o texto se for bom).
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com {PY}); carregue o JSON, altere só as questões indicadas (campos cmd, base, alts, ex, traps, tag, dif; NÃO mude ordem das questões, quantidade, "ans" só se reordenar alternativas sem querer, "src" e "dif"), grave com ensure_ascii=False, indent=1. Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Arquivos de outras estações não são seus.
VALIDAR: node tools/build-conteudo.mjs {I}  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio  e procure linhas com "{I} q" (texto-base decorativo): devem sumir; as falhas de outras estações são esperadas.
REGRAS: exatamente UMA alternativa correta, com regra gramatical de consenso (Cegalla, Bechara, Houaiss/VOLP); se a regra for controversa ou você não tiver certeza, simplifique o caso ou troque o exemplo. Nada de "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente" como pista. A certa NÃO pode ser sempre a mais longa nem a mais curta: alterne (em 5 questões seguidas, a certa é a mais longa em no máximo 1 e a mais curta em no máximo 1). ex de A a E sem citar letras; traps para cada errada (valores já usados no arquivo). Sem tabelas/imagens. Português correto.
RELATÓRIO FINAL (curto): saída real do validador e do teste (linhas da sua estação); quantas questões reescreveu; o que NÃO conseguiu conferir; gabarito que ache errado (relate, não corrija sozinho).
"""

def dec_lista(I, ids):
    return ids

# PT1 e PT5: decorativas listadas por posição
DEC = {
 'PT1': 'as questões marcadas "texto-base decorativo" no teste (rode: node tests/vies.test.mjs | grep "PT1 q"; o número é a posição 1-based dentro da estação, contando conteudo/PT1.json e depois os extras em ordem alfabética dos nomes de arquivo)',
 'PT5': 'as questões marcadas "texto-base decorativo" no teste (rode: node tests/vies.test.mjs | grep "PT5 q"; o número é a posição 1-based dentro da estação, contando conteudo/PT5.json e depois os extras em ordem alfabética dos nomes de arquivo)'}

def fix(I, n):
    t = f"# Briefing de subagente: {I}, texto-base útil nas questões decorativas\n" + COMUM.format(I=I, PY=PY)
    t += f"\nTAREFA: corrija {DEC[I]}. Para cada uma: reescreva o enunciado para CITAR entre aspas um trecho do texto-base (copiado literalmente) e perguntar sobre ele (ou 'Segundo o texto, ...' quando a pergunta for de compreensão). Mantenha a mesma ideia e o mesmo gabarito; ajuste as alternativas e o ex ao novo enunciado. Se o texto for ruim, melhore-o (60 a 110 palavras).\n\n" + MODELO.format(SCR=SCR)
    return t

def restaura(I, n, alvo, regras):
    t = f"# Briefing de subagente: {I}, devolver texto-base útil à gramática\n" + COMUM.format(I=I, PY=PY)
    t += f"\nTAREFA: hoje {I} tem quase nenhuma questão com texto-base. Converta {alvo} questões da estação (as que cobram {regras}; escolha as que se prestam a ser aplicadas a um trecho de texto) para o padrão real. A conversão é NO LUGAR: a questão na mesma posição, mesma tag e mesma regra gramatical, agora com 'base' e trecho citado. Agrupe por texto: crie {max(alvo//3,6)} textos originais e ligue 3 a 4 questões a cada um (as questões do mesmo texto podem ficar em posições diferentes; repita o mesmo base). As demais questões ficam como estão.\n\n" + MODELO.format(SCR=SCR)
    return t

alvos = {'PT2': ('pontuação (vírgula, dois-pontos, ponto e vírgula), estrutura e sequência de frases, ortografia, acentuação e hífen', 22),
         'PT3': ('classes de palavras, concordância nominal e verbal e meio/meia', 22),
         'PT4': ('regência, crase, verbos, vozes e pronomes', 22)}
arqs = {}
arqs['B100-TEXTO-PT1.md'] = fix('PT1', 1)
arqs['B101-TEXTO-PT5.md'] = fix('PT5', 5)
for k, (I, (reg, alvo)) in enumerate(alvos.items()):
    arqs[f'B{102 + k}-TEXTO-{I}.md'] = restaura(I, 0, alvo, reg)
for nome, txt in arqs.items():
    open(R + 'docs/briefings/' + nome, 'w', encoding='utf8').write(txt)
print(list(arqs))

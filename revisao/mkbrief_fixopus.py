#!/usr/bin/env python3
"""Briefings B105..: aplicar o relatório do Opus (pós-correção) por estação, conferindo cada achado."""
import re, sys
R = 'C:/Users/User/censo-de-ouro/'
PY = 'C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe'
INICIO = re.compile(r'^[\s\-\*]*((CT|MT|PT)\d)\b[^|\n]*\|')

def blocos(arq):
    """Divide o relatório do Opus em blocos que começam numa linha 'IDx | ...'."""
    try: linhas = open(R + 'revisao/' + arq, encoding='utf8').read().split('\n')
    except FileNotFoundError: return []
    out, atual = [], None
    for l in linhas:
        if INICIO.match(l):
            if atual: out.append(atual)
            atual = [l]
        elif atual is not None:
            if re.match(r'^\s*(\*\*|ESTA|N[ÃA]O CONFERI|Um padr|Dividi)', l): out.append(atual); atual = None
            elif l.strip() == '' and len(atual) > 0 and not re.match(r'^\s*[-•]', (atual[-1] if atual else '')):
                # linha em branco encerra bloco simples, mas MT usa bullets: só encerra se a próxima não for continuação
                atual.append(l)
            else: atual.append(l)
    if atual: out.append(atual)
    return ['\n'.join(b).rstrip() for b in out]

def do_station(blks, I):
    mine = []
    for b in blks:
        primeira = b.split('\n')[0]
        if re.search(r'(^|[\s/\-\*])' + I + r'\s*\|', primeira): mine.append(b)
    return mine

CAB = """# Briefing de subagente: {I}, aplicar a revisão do Opus
PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, nível fundamental). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
CONTEXTO: o revisor forte (Opus) leu a estação {I} depois de uma rodada de correções e achou os problemas abaixo. VOCÊ NÃO DEVE CONFIAR CEGAMENTE: o revisor também erra. Para CADA item: (1) vá ao arquivo e à posição indicados (posição 0-based dentro de "qs" do arquivo; a questão é identificada também pela descrição); (2) confira a alegação na fonte ({FONTE}) ou refazendo a conta em Python; (3) se confirmada, aplique a correção sugerida (pode melhorar a redação, mas mantenha o sentido e os fatos); se não confirmada, NÃO aplique e explique no relatório.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com {PY}); carregue o JSON, altere só o necessário (alts, ex, traps, cmd, src, base conforme o item), grave com ensure_ascii=False, indent=1; preserve o fim de linha do arquivo (CRLF se já for). Não rode git (exceto git show de leitura), npm, registra-estacoes, fm.mjs. Só arquivos da sua estação ({I}).
REGRAS QUE CONTINUAM VALENDO: uma só alternativa correta de fato; erradas plausíveis e com a mesma estrutura da certa, sem "sempre/nunca/somente/apenas/todos/nenhum/qualquer/exclusivamente/necessariamente/obrigatoriamente" como pista; ex de cada alternativa diz a verdade e descreve a conta ou o erro que leva a ela, sem citar letras; traps coerentes (oposto, unidade, formula, detalhe, exagero, conteudo: "exagero" é só para afirmações absolutas). Português correto.
{EXTRA}
ITENS DO OPUS PARA {I}:
{ITENS}

VALIDAR: node tools/build-conteudo.mjs {I}  ("conteúdo OK", máx. 3 tentativas). Depois node tests/vies.test.mjs --relatorio e olhe as linhas da sua estação ({I}): a certa mais longa e mais curta cada uma entre 10% e 30% e nenhuma linha {I} em "TAMANHO FORA DA FAIXA" (certa entre 0,65x e 1,4x do tamanho médio das erradas).
RELATÓRIO FINAL (curto): saída real do validador e do teste; itens aplicados e itens recusados (com o motivo e a prova); qualquer gabarito que ache errado (relate).
"""

EXTRA_CT = """TAREFA ADICIONAL (tamanho): o teste agora também reprova a certa MUITO mais longa que as erradas (mais de 1,4x a média delas) ou muito mais curta (menos de 0,65x). Rode node tests/vies.test.mjs --relatorio e leia a seção "TAMANHO FORA DA FAIXA": cada linha da sua estação é uma questão (arquivo + posição) em que a certa foge da faixa. Para cada uma: se a certa está longa demais, ENXUGUE-A (tire repetição e enchimento, preservando fatos exigidos pela pergunta); se estiver curta demais, acrescente fato verdadeiro da apostila a ela. Nunca estufe as erradas com enchimento sem sentido. Depois confira que a certa continua entre 0,65x e 1,4x e que a distribuição "mais longa/mais curta" da estação ficou entre 10% e 30%."""
EXTRA_MT = "Fonte de verdade das contas: refaça cada conta em Python. Marcação de fórmulas e contas: ⟦ LaTeX ⟧ como nas questões já existentes da estação; alternativas só com número ou número com unidade ficam em texto puro. Alternativas numéricas sempre em ordem crescente (ordem: true), e se trocar o valor de uma alternativa, reordene alts, ex, traps e a letra ans juntos."
EXTRA_PT = "Gramática: use só regra de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo Ortográfico de 1990). Se um item do revisor for controverso, prefira simplificar o caso a insistir. Teoria (html, resumo, cartoes, vf) e questões: corrija o texto exato indicado. ATENÇÃO AO TEXTO-BASE: o banco de PT precisa manter pelo menos 50% das questões ancoradas em texto (a prova real tem quase 100%); por isso, quando o revisor disser que a pergunta não depende do texto ou que o enunciado entrega a resposta, NÃO resolva apagando o campo base: reescreva a pergunta para depender de um trecho real do texto (citado entre aspas, copiado literalmente) sem que o trecho traga a forma certa pedida, ou ajuste o texto-base. Apague o base só se for impossível, e diga qual questão foi. Quando o revisor pedir para mudar um texto-base compartilhado por várias questões, mude o MESMO texto em todas as questões que o repetem (procure o parágrafo nas questões da estação, inclusive nos arquivos extra). Depois da correção, ao rodar o teste de vícios, nenhuma linha da sua estação pode aparecer em texto-base decorativo."

def gera(I, arqs, fonte, extra, nome):
    itens = []
    for a in arqs: itens += do_station(blocos(a), I)
    txt = '\n\n'.join(itens) if itens else '(o Opus não apontou problema nesta estação; rode apenas a TAREFA ADICIONAL, se houver.)'
    t = CAB.format(I=I, FONTE=fonte, PY=PY, EXTRA=extra, ITENS=txt)
    open(R + 'docs/briefings/' + nome, 'w', encoding='utf8').write(t)
    return len(itens)

if __name__ == '__main__':
    n = 105
    for k in range(1, 9):
        I = f'CT{k}'
        fonte = 'fontes/apostila-12-censo-completa.txt' if k == 8 else f'fontes/ct{k}.txt e fontes/apostila-12-censo-completa.txt'
        c = gera(I, ['o_pc1.txt', 'o_pc2.txt'], fonte, EXTRA_CT, f'B{n}-FIXOPUS-{I}.md'); print(I, c, 'itens'); n += 1
    for k in range(1, 7):
        I = f'MT{k}'
        c = gera(I, ['o_pm.txt'], 'refazer a conta em Python; Anexo III do edital, Matemática', EXTRA_MT, f'B{n}-FIXOPUS-{I}.md'); print(I, c, 'itens'); n += 1
    if len(sys.argv) > 1 and sys.argv[1] == 'pt':
        for k in range(1, 6):
            I = f'PT{k}'
            c = gera(I, ['o_pp1.txt', 'o_pp2.txt', 'o_pp3.txt'], 'gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/' + I + '.json', EXTRA_PT, f'B{n}-FIXOPUS-{I}.md'); print(I, c, 'itens'); n += 1

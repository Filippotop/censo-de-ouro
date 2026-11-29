#!/usr/bin/env python3
"""Rebalanceia o tamanho da alternativa certa em CT (briefings B92..B99).
Escolhe, por script e com semente fixa, quais questões o subagente deve alongar na CERTA."""
import json, glob, re, os, random
R = 'C:/Users/User/censo-de-ouro/'
PY = 'C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe'
strip = lambda s: re.sub(r'<[^>]+>|⟦|⟧', '', str(s)).strip()

def arquivos(i):
    base = [f'conteudo/CT{i}.json']
    ex = sorted(os.path.relpath(g, R).replace('\\', '/') for g in glob.glob(R + f'conteudo/extra/CT{i}.*extra.json') + glob.glob(R + f'conteudo/extra/CT{i}.extra.json'))
    return base + sorted(set(ex))

def carrega(i):
    out = []
    for f in arquivos(i):
        d = json.load(open(R + f, encoding='utf8'))
        for n, q in enumerate(d.get('qs', [])):
            out.append((f, n, q))
    return out

TEXTO = """# Briefing de subagente: CT{I}, ajustar o TAMANHO da alternativa certa

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
PROBLEMA: uma revisão anterior alongou as alternativas ERRADAS para a certa deixar de ser a mais longa e exagerou: hoje, em CT{I}, a certa é a MAIS CURTA em {S0}% das questões e a mais longa em {L0}% (o acaso é 20% para cada). O aluno passou a acertar descartando a mais longa. Seu trabalho: ALONGAR a alternativa CERTA nas questões listadas abaixo, até o tamanho ficar sem pista nos dois sentidos.
FONTE DE FATOS: fontes/ct{I}.txt (CT8: fontes/apostila-12-censo-completa.txt). Só fatos da apostila.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com {PY}); carregue cada JSON, edite SÓ a alternativa certa (alts[ans], onde ans é a letra-fonte A..E) e o ex dessa mesma letra das questões da lista, grave com ensure_ascii=False, indent=1. Não toque em mais nada, em outros arquivos, em git, npm, registra-estacoes, fm.mjs. Os originais estão no git (git show HEAD:caminho).
LISTA (arquivo, posição 0-based dentro do campo "qs" do arquivo, assunto, o que fazer):
{LISTA}
O QUE FAZER EM CADA UMA
- "MAIS LONGA": reescreva a certa acrescentando um complemento VERDADEIRO e específico da apostila (condição, local, motivo, prazo, exemplo), de modo que ela fique ESTRITAMENTE mais longa que as 4 erradas (pelo menos 12% a mais que a segunda mais longa).
- "NO MEIO": alongue a certa até ela ficar mais longa que pelo menos 2 das 4 erradas, mas NÃO a mais longa (para a certa ficar em 2º ou 3º lugar em tamanho).
- Regras: o complemento precisa ser fato da apostila (confira em fontes/); não pode tornar uma errada defensável nem repetir palavra-chave que denuncie a certa; mantenha o mesmo estilo de justificativa das erradas (se as erradas têm "pois ...", a certa também). Reescreva o ex da certa para refletir o complemento (sem citar letras). Nunca mude o sentido ou a letra-fonte.
- Se não achar complemento verdadeiro e específico na apostila para uma questão, deixe-a como está e diga qual.
VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs CT{I}  ("conteúdo OK", máx. 3 tentativas). Depois: node tests/vies.test.mjs --relatorio | grep "^CT{I}:"  e leia o resultado: meta para esta estação: certa mais longa entre 12% e 30% e mais curta entre 10% e 30%. Se ficou fora, ajuste mais itens da lista.
RELATÓRIO FINAL (curto): saída real do validador e da linha CT{I}; quantas alterou; as que deixou de lado e por quê; qualquer gabarito que ache errado.
"""

def metricas(qs):
    n = lo = sh = 0
    for f, i, q in qs:
        if len(q['alts']) != 5: continue
        L = [len(strip(a)) for a in q['alts']]
        if max(L) < 30: continue
        c = L['ABCDE'.index(q['ans'])]
        n += 1; lo += all(x < c for j, x in enumerate(L) if j != 'ABCDE'.index(q['ans'])); sh += all(x > c for j, x in enumerate(L) if j != 'ABCDE'.index(q['ans']))
    return n, lo, sh

random.seed(20261129)
out = {}
for I in range(1, 9):
    qs = carrega(I); n, lo, sh = metricas(qs)
    t_long = round(0.19 * n); t_short = round(0.19 * n)
    shortest, others = [], []
    for f, i, q in qs:
        if len(q['alts']) != 5: continue
        L = [len(strip(a)) for a in q['alts']]
        if max(L) < 30: continue
        k = 'ABCDE'.index(q['ans']); c = L[k]
        isl = all(x < c for j, x in enumerate(L) if j != k); iss = all(x > c for j, x in enumerate(L) if j != k)
        rank = sum(1 for j, x in enumerate(L) if j != k and x > c) + 1
        item = (f, i, q.get('tag', ''), rank)
        if iss: shortest.append(item)
        elif not isl and rank in (2, 3, 4): others.append(item)
    random.shuffle(shortest); random.shuffle(others)
    need_long = max(0, t_long - lo)            # quantas devem virar a MAIS LONGA
    need_unshort = max(0, sh - t_short)         # quantas das mais curtas devem sair do fundo
    sel = []
    # a MAIS LONGA sai de questões com a certa em 2º (depois 3º) lugar: pouco esforço e sem esvaziar as "mais curtas" abaixo do acaso
    cand = sorted([o for o in others if o[3] in (2, 3)], key=lambda o: o[3])
    sel += [(a, b, c, 'MAIS LONGA') for a, b, c, d in cand[:need_long]]
    # as "mais curtas" em excesso sobem para o meio
    sel += [(a, b, c, 'NO MEIO') for a, b, c, d in shortest[:need_unshort]]
    lista = '\n'.join(f'- {f} | posição {i} | {t or "(sem tag)"} | {acao}' for f, i, t, acao in sel) or '- (nenhuma: a estação já está equilibrada)'
    out[I] = (n, lo, sh, len(sel))
    open(R + f'docs/briefings/B{91 + I}-REBAL-CT{I}.md', 'w', encoding='utf8').write(
        TEXTO.format(I=I, S0=round(100 * sh / n), L0=round(100 * lo / n), LISTA=lista, PY=PY))
for I, (n, lo, sh, k) in out.items():
    print(f'CT{I}: n={n} longa={lo} curta={sh} -> {k} questões na lista')

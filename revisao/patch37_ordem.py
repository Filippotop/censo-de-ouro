"""Tira 'ordem' de ~80 questões de MT com certa no meio (C, B, D) para o builder equilibrar as letras."""
import json, glob, random, os
R = 'C:/Users/User/censo-de-ouro/conteudo/'
arqs = sorted(glob.glob(R + 'MT?.json') + glob.glob(R + 'extra/MT?*.json'))
cand = {'C': [], 'B': [], 'D': []}
dados = {}
for a in arqs:
    raw = open(a, 'rb').read().decode('utf8')
    crlf = '\r\n' in raw
    j = json.loads(raw)
    # confere que reescrever reproduz o arquivo (senão não mexe)
    esc = json.dumps(j, ensure_ascii=False, indent=1)
    if crlf: esc = esc.replace('\n', '\r\n')
    qs = j['qs'] if isinstance(j, dict) else j
    if esc.strip() != raw.strip():
        print('formato diferente, pulando', os.path.basename(a)); continue
    dados[a] = (j, crlf)
    for i, q in enumerate(qs):
        if q.get('ordem') and q['ans'] in cand: cand[q['ans']].append((a, i))
random.seed(37)
alvo = {'C': 45, 'B': 20, 'D': 15}
sel = []
for k, n in alvo.items():
    random.shuffle(cand[k]); sel += cand[k][:n]
for a, i in sel:
    j, _ = dados[a]
    qs = j['qs'] if isinstance(j, dict) else j
    del qs[i]['ordem']
for a, (j, crlf) in dados.items():
    s = json.dumps(j, ensure_ascii=False, indent=1)
    if crlf: s = s.replace('\n', '\r\n')
    open(a, 'wb').write(s.encode('utf8'))
print('desordenadas', len(sel), {k: len(v) for k, v in cand.items()}, 'arquivos', len(dados), 'de', len(arqs))

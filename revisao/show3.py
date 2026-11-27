import json,sys
D='C:/Users/User/censo-de-ouro/conteudo/'
def path(i): return D+('extra/'+i[:-1]+'.extra.json' if i.endswith('x') else i+'.json')
for spec in sys.argv[1:]:
    a,b=spec.split(':'); c=json.load(open(path(a),encoding='utf8'))
    q=c['qs'][int(b)-1]
    print(f'## {a} q{b} ans={q["ans"]} | {q["cmd"][:420]}')
    for i,t in enumerate(q['alts']):
        L='ABCDE'[i]; print(f'  {L}{"*" if L==q["ans"] else " "} {t[:90]} || {q["ex"][L][:170]}')

import json,sys
D='C:/Users/User/censo-de-ouro/conteudo/'
def load(i,x):
    return json.load(open(D+('extra/'+i+'.extra.json' if x else i+'.json'),encoding='utf8'))
for spec in sys.argv[1:]:
    i,x,n=spec.split(':'); n=int(n); c=load(i,x=='x'); q=c['qs'][n-1]
    print(f'## {i}{x} q{n} ans={q["ans"]} ordem={q.get("ordem")} src={q.get("src")}\n CMD: {q["cmd"]}')
    for k,t in enumerate(q['alts']):
        L='ABCDE'[k]; print(f'  {L}{"*" if L==q["ans"] else " "} {t} || {q["ex"][L]}')

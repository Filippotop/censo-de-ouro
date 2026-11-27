import json,sys
def show(id_, n=None, key=None):
    c=json.load(open(f'C:/Users/User/censo-de-ouro/conteudo/{id_}.json',encoding='utf8'))
    if key:
        v=c[key]; print(json.dumps(v if n is None else v[n-1],ensure_ascii=False,indent=1)); return
    q=c['qs'][n-1]
    print(f'--- {id_} q{n} ans={q["ans"]} src={q.get("src")}')
    print('CMD:',q['cmd'])
    for i,a in enumerate(q['alts']):
        L='ABCDE'[i]; print(f' {L}{"*" if L==q["ans"] else " "} {a}\n      ex: {q["ex"][L]}  [{q["traps"].get(L,"-")}]')
for spec in sys.argv[1:]:
    a,b=spec.split(':'); show(a,int(b))

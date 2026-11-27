import json,sys
D='C:/Users/User/censo-de-ouro/conteudo/extra/'
for spec in sys.argv[1:]:
    a,b=spec.split(':'); c=json.load(open(D+a+'.dificil.extra.json',encoding='utf8'))
    q=c['qs'][int(b)-1]
    print(f'## {a} q{b} ans={q["ans"]} ordem={q.get("ordem")} dif={q.get("dif")} | base={"S" if q.get("base") else "-"} | {q["cmd"][:700]}')
    for i,t in enumerate(q['alts']):
        L='ABCDE'[i]; print(f'  {L}{"*" if L==q["ans"] else " "} {t[:130]} || {q["ex"][L][:230]} [{q["traps"].get(L,"-")}]')

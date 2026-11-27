import json,sys
for spec in sys.argv[1:]:
    a,b=spec.split(':'); c=json.load(open(f'C:/Users/User/censo-de-ouro/conteudo/{a}.json',encoding='utf8'))
    q=c['qs'][int(b)-1]
    print(f'## {a} q{b} ans={q["ans"]} | {q["cmd"][:150]}')
    for i,t in enumerate(q['alts']):
        L='ABCDE'[i]; print(f'  {L}{"*" if L==q["ans"] else " "} {t[:75]} || {q["ex"][L][:130]} [{q["traps"].get(L,"-")}]')

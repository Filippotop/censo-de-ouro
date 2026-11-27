import json,glob,re
bad=[]
for f in sorted(glob.glob('C:/Users/User/censo-de-ouro/conteudo/*.json')):
    c=json.load(open(f,encoding='utf8'))
    for n,q in enumerate(c['qs'],1):
        marcas={L:bool(re.match(r'\s*(Correta?\b|Certa\b|Esta é a (resposta )?(correta|afirmação incorreta|alternativa correta)|Esta é a (única )?(incorreta|correta))',q['ex'][L],re.I)) for L in 'ABCDE'}
        pos=[L for L,v in marcas.items() if v]
        if pos!=[q['ans']]:
            bad.append((c['id'],n,q['ans'],pos))
for b in bad: print(b)
print(len(bad),'divergências')

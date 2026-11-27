import json
p='C:/Users/User/censo-de-ouro/conteudo/PT5.json'
d=json.load(open(p,encoding='utf8'))
old2='Os profissionais estarão identificados com crachá. Em caso de dúvida, procure a unidade local do IBGE. Por isso, a preparação é tão importante quanto a própria entrevista.'
n=0
for q in d['qs']:
    b=q.get('base')
    if b and len(b)==2 and b[1]==old2:
        q['base']=[b[0]+' Por isso, a preparação é tão importante quanto a própria entrevista.','Os profissionais estarão identificados com crachá. Em caso de dúvida, procure a unidade local do IBGE.']; n+=1
s=json.dumps(d,ensure_ascii=False)
a='Passo 1: leia a pergunta antes do texto'
assert s.count(a)==1
s=s.replace(a,'Passo 1: leia a pergunta e, depois, o texto inteiro')
open(p,'w',encoding='utf8',newline='').write(json.dumps(json.loads(s),ensure_ascii=False,indent=1).replace('\n','\r\n')+'\r\n')
print(n)

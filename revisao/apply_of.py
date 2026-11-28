import re,json,ast
R='C:/Users/User/censo-de-ouro/'
n=0;bad=[]
cache={}
for i in (1,2,3):
    t=open(R+f'revisao/of_{i}.txt',encoding='utf8').read()
    for par in re.split(r'\n\s*\n',t):
        par=par.strip()
        m=re.match(r"(conteudo/\S+\.json)\s+(\[.*?\])\s+->\s+(.*)$",par,re.S)
        if not m: continue
        f,path,rest=m.groups()
        parts=rest.split(' -> ')
        if len(parts)<2: bad.append(par[:100]); continue
        text=parts[-1].strip().strip('`')
        if '⟦' not in text and '\\' in text: bad.append('sem marcador: '+par[:100])
        path=ast.literal_eval(path)
        d=cache.get(f) or json.load(open(R+f,encoding='utf8',newline=''))
        cache[f]=d
        o=d
        for k in path[:-1]: o=o[k]
        print(f.split('/')[-1],path,'\n  OLD:',str(o[path[-1]])[:150],'\n  NEW:',text[:150])
        o[path[-1]]=text; n+=1
for f,d in cache.items():
    raw=open(R+f,encoding='utf8',newline='').read()
    crlf='\r\n' in raw
    s=json.dumps(d,ensure_ascii=False,indent=1)
    open(R+f,'w',encoding='utf8',newline='').write((s.replace('\n','\r\n') if crlf else s)+('\r\n' if crlf else '\n'))
print('aplicados',n,'problemas',bad)

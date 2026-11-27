import json,sys
D='C:/Users/User/censo-de-ouro/conteudo/'
falhas=[]
def path(i): return D+('extra/'+i[:-1]+'.extra.json' if i.endswith('x') else i+'.json')
def vfset(i,k,s,v,why):
    load(i)['vf'][k-1]={'s':s,'v':v,'why':why}

cache={}
def load(i):
    if i not in cache: cache[i]=json.load(open(path(i),encoding='utf8'))
    return cache[i]
def Q(i,n): return load(i)['qs'][n-1]
def ex(i,n,L,t): Q(i,n)['ex'][L]=t
def alt(i,n,L,t): Q(i,n)['alts']['ABCDE'.index(L)]=t
def cmd(i,n,t): Q(i,n)['cmd']=t
def ans(i,n,L): Q(i,n)['ans']=L
def trap(i,n,L,v):
    if v is None: Q(i,n)['traps'].pop(L,None)
    else: Q(i,n)['traps'][L]=v
def src(i,n,t): Q(i,n)['src']=t
def card(i,k,q=None,a=None):
    c=load(i)['cartoes'][k-1]
    if q: c['q']=q
    if a: c['a']=a
def sub(i,key,old,new):
    c=load(i)
    if key in ('html','note'):
        if c[key].count(old)!=1: falhas.append(f'{i}.{key}: "{old[:50]}" achado {c[key].count(old)}x'); return
        c[key]=c[key].replace(old,new)
    elif key=='resumo':
        n=0
        for r in c['resumo']:
            if old in r[1]: r[1]=r[1].replace(old,new); n+=1
        if n!=1: falhas.append(f'{i}.resumo "{old[:40]}" {n}x')
    elif key=='vf':
        n=0
        for v in c['vf']:
            for k in ('s','why'):
                if old in v[k]: v[k]=v[k].replace(old,new); n+=1
        if n!=1: falhas.append(f'{i}.vf "{old[:40]}" {n}x')
    elif key=='cartoes':
        n=0
        for v in c['cartoes']:
            for k in ('q','a'):
                if old in v[k]: v[k]=v[k].replace(old,new); n+=1
        if n!=1: falhas.append(f'{i}.cartoes "{old[:40]}" {n}x')
def save():
    for i,c in cache.items(): open(path(i),'w',encoding='utf8').write(json.dumps(c,ensure_ascii=False,indent=1)+'\n')

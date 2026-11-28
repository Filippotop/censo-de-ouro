import json,subprocess,re,glob,os,sys
R='C:/Users/User/censo-de-ouro/'
RE=re.compile(r'⟦!?([\s\S]+?)⟧')
def nums(s): return re.findall(r'\d+(?:[.,]\d+)?',s)
def plain(s): return RE.sub(lambda m:' '+m.group(1)+' ',s)
def walk(a,b,path,out):
    if isinstance(a,str) and isinstance(b,str):
        if a!=b:
            pb=plain(b)
            na,nb=nums(a),nums(re.sub(r'\\text\{[^}]*\}','',pb).replace('{,}',',').replace('\\,','').replace('{.}','.'))
            # normalizar milhares 10.000 vs 10000
            f=lambda L:[x.replace('.','') if re.fullmatch(r'\d{1,3}(\.\d{3})+',x) else x for x in L]
            if f(na)!=f(nb): out.append((path,a[:200],b[:200]))
    elif isinstance(a,list) and isinstance(b,list):
        if len(a)!=len(b): out.append((path,'len',''))
        else:
            for i,(x,y) in enumerate(zip(a,b)): walk(x,y,path+[i],out)
    elif isinstance(a,dict) and isinstance(b,dict):
        if a.keys()!=b.keys(): out.append((path,'keys',''))
        for k in a:
            if k in b: walk(a[k],b[k],path+[k],out)
    elif a!=b: out.append((path,str(a)[:80],str(b)[:80]))
tot=0
for f in sorted(glob.glob(R+'conteudo/*.json')+glob.glob(R+'conteudo/extra/*.json')):
    rel=os.path.relpath(f,R).replace('\\','/')
    try: old=json.loads(subprocess.run(['git','show','HEAD:'+rel],cwd=R,capture_output=True).stdout.decode('utf8'))
    except Exception: continue
    new=json.load(open(f,encoding='utf8')); out=[]
    walk(old,new,[],out)
    # campos que nao podem mudar
    for o in out: print(rel,o[0],'\n  A:',o[1],'\n  B:',o[2]); tot+=1
print('divergências:',tot)

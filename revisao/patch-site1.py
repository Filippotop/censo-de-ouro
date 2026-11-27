p='C:/Users/User/censo-de-ouro/index.html'
raw=open(p,encoding='utf8',newline='').read(); crlf='\r\n' in raw; s=raw.replace('\r\n','\n')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("['formulas','Formulário'],['contas','Contas passo a passo'],['anc','Números-âncora'],['simb','Simbologia'],['glos','Glossário'],['metodo','Método']","['formulas','Formulário'],['anc','Números-âncora'],['glos','Glossário'],['metodo','Método']")
rep("t.k==='sim') return ()=>{ SIM=null; go('treino',{s:'sim',foco:t.a,n:/30/.test(t.t)?30:20}); };","t.k==='sim') return ()=>{ SIM=null; go('treino',{s:'sim',foco:t.a,n:/60 questões/.test(t.t)?60:/30/.test(t.t)?30:20}); };")
i=s.index('function planFase(d){'); j=s.index('\n',i)
s=s[:i]+"function planFase(d){ const p=DATA.plan.find(x=>x.d===d); return p&&p.fase?p.fase:'plano'; }"+s[j:]
open(p,'w',encoding='utf8',newline='').write(s.replace('\n','\r\n') if crlf else s); print('ok',crlf)

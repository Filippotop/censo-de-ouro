p='C:/Users/User/censo-de-ouro/index.html'
s=open(p,encoding='utf8',newline='').read()
a="""<p class=\"empty\">O app não tem provas anteriores. A Cesgranrio divulga o caderno e o gabarito preliminar depois da prova de 31/01/2027.</p>'}"""
assert s.count(a)==1
b="""<div class=\"panel\"><p class=\"empty\">O app não tem a prova do Recenseador Agropecuário. A Cesgranrio divulga o caderno e o gabarito preliminar depois da prova de 31/01/2027.</p><h3 style=\"font-size:17px;font-weight:800;margin-top:12px\">Para treinar no papel (outros censos)</h3><p class=\"muted\">Servem de estilo e de nível, não de conteúdo: o edital de 2027 é o que vale.</p><ul style=\"margin:8px 0 0 18px;line-height:1.9\"><li>Censo Demográfico 2010, Cesgranrio (50 questões, 4 alternativas): <a href=\"fontes/provas/2010-cesgranrio-recenseador-prova-branca.pdf\" target=\"_blank\" rel=\"noopener\">prova</a> · <a href=\"fontes/provas/2010-cesgranrio-gabarito-prova-branca.pdf\" target=\"_blank\" rel=\"noopener\">gabarito</a></li><li>Censo Agropecuário 2017, FGV (40 questões, 5 alternativas): <a href=\"fontes/provas/2017-fgv-recenseador-tipo1-branca.pdf\" target=\"_blank\" rel=\"noopener\">prova</a> · <a href=\"fontes/provas/2017-fgv-gabaritos-definitivos.pdf\" target=\"_blank\" rel=\"noopener\">gabarito</a></li></ul></div>'}"""
s=s.replace(a,b)
open(p,'w',encoding='utf8',newline='').write(s)

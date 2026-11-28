import re
p='C:/Users/User/censo-de-ouro/index.html'
s=open(p,encoding='utf8',newline='').read()
def sub(a,b,count=1):
    global s
    assert s.count(a)==count,(s.count(a),a[:70])
    s=s.replace(a,b)
# 1. áreas por prova
i=s.index('const AREAS = {P:'); j=s.index('\n',i)
linha=s[i:j]
s=s.replace(linha,linha.replace('const AREAS = ','const AREAS0 = '))
sub("const FULL_AREAS = 'PME';","let AREAS = AREAS0, FULL_AREAS = 'PME', CURX = null;\n/* Cada prova tem os seus blocos (e.areas) e a sua duração (e.dur, em minutos): useExam(id) liga a prova antes de qualquer conta. */\nfunction useExam(id){ CURX = EX[id] || null; AREAS = (CURX && CURX.areas) || AREAS0; FULL_AREAS = Object.keys(AREAS).join(''); }")
# 2. tempo por questão
sub("function runLimit(areas){ return areaNums(areas).length*4; }","function runLimit(areas){ const q=CURX&&CURX.dur?CURX.dur/(CURX.last-CURX.first+1):4; return Math.round(areaNums(areas).length*q); }")
# 3. pontos de entrada
sub("function scoreRun(ex,run){\n  const e=EX[ex],","function scoreRun(ex,run){\n  useExam(ex); const e=EX[ex],")
sub("const card=id=>{ const e=EX[id]; const runs=allRuns(id);","const card=id=>{ useExam(id); const e=EX[id]; const runs=allRuns(id);")
sub("function vPapel(){\n  const id=param.id, e=EX[id]; if(!e){ go('provas'); return; }","function vPapel(){\n  const id=param.id, e=EX[id]; if(!e){ go('provas'); return; } useExam(id);")
sub("const id=param.id, e=EX[id]; if(!e){ go('provas'); return; } const st=pvState(id), run=st.runs[param.run];","const id=param.id, e=EX[id]; if(!e){ go('provas'); return; } useExam(id); const st=pvState(id), run=st.runs[param.run];")
sub("function vProvaRes(){\n  const id=param.id, e=EX[id]; if(!e){ go('provas'); return; }","function vProvaRes(){\n  const id=param.id, e=EX[id]; if(!e){ go('provas'); return; } useExam(id);")
sub("function startRun(id,areas,mode){\n","function startRun(id,areas,mode){\n  useExam(id);\n")
# 4. corte: critério do edital 03/2026 (item 11.1), em proporção ao total da prova
i=s.index('/* Corte do edital (7.1.4.3)'); j=s.index('function pts(v)')
s=s[:i]+"""/* Critério do edital 03/2026 (item 11.1): aprovado quem faz 30% dos pontos (18 de 60) e ao menos 1 ponto em cada disciplina.
   Nas provas anteriores (outros censos) o mesmo critério é aplicado em proporção ao total de questões que a tentativa cobriu. */
function cutRun(sc){
  const A=sc.areas, why=[], ok=Object.values(A).reduce((x,v)=>x+v.ok,0), n=Object.values(A).reduce((x,v)=>x+v.n,0), cut=Math.ceil(n*0.3);
  const blocks=[{k:'T',name:'Total da tentativa',ok,n,cut,pass:ok>=cut}]; if(ok<cut) why.push(`menos de 30% no total (${ok} de ${n}; o corte é ${cut})`);
  Object.keys(A).forEach(a=>{ if(A[a].n&&A[a].ok===0) why.push(`zero em ${AREAS[a].name}`); });
  return {blocks,why,elim:why.length>0,full:Object.keys(A).length===Object.keys(AREAS).length};
}
"""+s[j:]
# 5. botões de início e de lançar no papel
sub("const opts=[[`${id}|${FULL_AREAS}|prova`,'Prova inteira · 4h'],[`${id}|E|prova`,'Só específicas · 2h40'],[`${id}|PM|prova`,'Só gerais · 1h20']];",
"const fmt=m=>m>=60?`${Math.floor(m/60)}h${m%60?String(m%60).padStart(2,'0'):''}`:`${m} min`; useExam(id);\n  const opts=[[`${id}|${FULL_AREAS}|prova`,`Prova inteira · ${fmt(runLimit(FULL_AREAS))}`],...Object.keys(AREAS).map(a=>[`${id}|${a}|prova`,`Só ${AREAS[a].short} · ${fmt(runLimit(a))}`])];")
sub("const opts=[[FULL_AREAS,'Prova inteira'],['E','Só específicas'],['PM','Só gerais']];","const opts=[[FULL_AREAS,'Prova inteira'],...Object.keys(AREAS).map(a=>[a,'Só '+AREAS[a].short])];")
# 6. resultado
sub("""aria-label=\\"${pct(b.ok,b.n)}% dos pontos; o corte é 50%\\"><i style=\\"width:${pct(b.ok,b.n)}%\\"></i><span class=\\"cut\\"></span></div><span class=\\"mono muted\\" style=\\"font-size:12px\\">${pct(b.ok,b.n)}% · corte: ${b.n/2} (50%) · ${b.pass?(b.ok*2===b.n?'no corte (50% passa)':'acima do corte'):'abaixo do corte'}</span>""".replace('\\"','"'),
"""aria-label="${pct(b.ok,b.n)}% dos pontos; o corte é ${b.cut}"><i style="width:${pct(b.ok,b.n)}%"></i><span class="cut"></span></div><span class="mono muted" style="font-size:12px">${pct(b.ok,b.n)}% · corte: ${b.cut} (30%) · ${b.pass?'no corte ou acima':'abaixo do corte'}</span>""")
sub("filter(([a])=>a!=='E'||!cut.blocks.length).map(","map(")
sub("${v.ok===0&&a!=='E'?' · zero elimina':''}","${v.n&&v.ok===0?' · zero elimina':''}")
sub("${cut.elim?'Eliminado pelo corte':'Passou do corte'}${cut.full?'':' nos blocos feitos'}.</b> <span>${cut.elim?cut.why.join('; ')+'.':'50% ou mais em cada bloco e nenhum zero em Português ou Matemática.'} Regra do edital de 2026 (7.1.4.3).",
"${cut.elim?'Abaixo do critério do edital':'Dentro do critério do edital'}${cut.full?'':' nos blocos feitos'}.</b> <span>${cut.elim?cut.why.join('; ')+'.':'30% dos pontos no total e ao menos 1 ponto em cada disciplina.'} Critério do edital 03/2026 (item 11.1: 18 de 60), aplicado em proporção ao tamanho desta prova.")
sub("Corte: 50% em cada bloco.</p>","Critério: 30% no total e ao menos 1 ponto por disciplina.</p>")
# 7. textos da lista
sub("provas anteriores da Cesgranrio</div><h1>Provas</h1><p class=\"lede\">A prova de verdade, questão por questão, com cartão-resposta, cronômetro (4 h para 60 questões) e correção pelo gabarito oficial. As imagens são recortes do caderno original.</p>",
"provas anteriores de outros censos</div><h1>Provas</h1><p class=\"lede\">Provas reais de Recenseador do IBGE (Censo 2010 e Censo Agropecuário 2017), questão por questão, com cartão-resposta, cronômetro e correção pelo gabarito oficial. As imagens são recortes do caderno original. Servem de estilo e de nível: a prova de 2027 tem 60 questões de 5 alternativas e o conteúdo é o do edital 03/2026.")
sub("Faça para saber onde você está em cada bloco: o corte é 50% em cada um.","Faça inteira e cronometrada para ver onde você está em cada bloco.")
open(p,'w',encoding='utf8',newline='').write(s)
print('ok')

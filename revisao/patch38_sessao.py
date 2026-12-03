p = 'C:/Users/User/censo-de-ouro/index.html'
s = open(p, encoding='utf8', newline='').read()

# 1) botão "estranha" nas ferramentas da questão
a = """${S.marks[q.id]?'★ marcada para revisar':'☆ revisar depois'}</button>"""
assert s.count(a) == 1
s = s.replace(a, a + """${isGen(q.id)?'':`<button class="chipbtn fl" aria-pressed="${!!flagGet()[q.id]}" title="Marque se o enunciado, o gabarito ou uma explicação parecer errado">${flagGet()[q.id]?'⚑ marcada como estranha':'⚑ essa questão está estranha'}</button>`}""")
b = "const ch=fbz.querySelector('.ch');"
assert s.count(b) == 1
s = s.replace(b, "const fl=fbz.querySelector('.fl'); if(fl) fl.onclick=()=>{ const F=flagGet(); if(F[q.id]) delete F[q.id]; else F[q.id]={t:Date.now(),note:''}; flagSet(F); paint(); };\n      " + b)

# 2) subabas do Treino
c = "const s=(param&&param.s)||'sim';"
assert s.count(c) == 1
s = s.replace(c, "const s=(param&&param.s)||'sessao';")
d = "subtabs([['sim','Simulado'],"
assert s.count(d) == 1
s = s.replace(d, "subtabs([['sessao','Sessão curta'],['sim','Simulado'],")
e = "['marcadas',`Revisar depois (${Object.keys(S.marks).filter(id=>Q[id]).length})`]]"
assert s.count(e) == 1
s = s.replace(e, e[:-1] + ",['estranhas',`Estranhas (${Object.keys(flagGet()).filter(id=>Q[id]).length})`]]")
f = "({sim:vSim,"
assert s.count(f) == 1
s = s.replace(f, "({sessao:vSessao,estranhas:vEstranhas,sim:vSim,")

# 3) funções novas, antes de vMarcadas
g = "function vMarcadas(){"
assert s.count(g) == 1
novo = r"""/* ---- Questões estranhas: marca local (cdo-flags), fora do S para não mexer na sincronização ---- */
function flagGet(){ try{ return JSON.parse(localStorage.getItem('cdo-flags')||'{}')||{}; }catch(e){ return {}; } }
function flagSet(F){ lsSet('cdo-flags',F); }
function vEstranhas(){
  const F=flagGet(), ids=Object.keys(F).filter(id=>Q[id]);
  if(!ids.length){ host().innerHTML='<p class="empty">Nenhuma questão marcada como estranha. Depois de responder, se o enunciado, o gabarito ou uma explicação parecer errado, toque em "essa questão está estranha". Marcar não muda a sua estatística.</p>'; return; }
  const texto=()=>ids.map(id=>{ const q=Q[id]; return `${id} | ${q.mod||q.vol} | ${String(q.cmd).replace(/<[^>]+>/g,'').slice(0,160)} | gabarito do app: ${q.ans}${F[id].note?' | nota: '+F[id].note:''}`; }).join('\n');
  host().innerHTML=`<p style="font-family:var(--read);font-size:16px;margin-top:0;max-width:68ch">Questões em que você desconfiou do enunciado, do gabarito ou de uma explicação. Escreva em uma frase o que achou estranho e use <strong>Copiar a lista</strong> para me mandar: eu confiro cada uma na fonte.</p>
    <div class="row" style="margin-bottom:12px"><button class="btn primary" id="fcp">Copiar a lista (${ids.length})</button></div><div id="fl"></div>`;
  $('#fcp').onclick=()=>{ const t=texto(); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Lista copiada.'),()=>{ prompt('Copie a lista:',t); }); };
  const fl=$('#fl'); ids.forEach(id=>{ const q=Q[id]; const d=document.createElement('div'); d.className='panel'; d.style.marginBottom='10px';
    d.innerHTML=`<div class="eyebrow">${esc(id)} · ${esc(q.tag||'')}</div><p class="cmd" style="margin:6px 0">${q.cmd}</p><label class="eyebrow" for="fn-${esc(id)}">o que parece estranho</label><textarea id="fn-${esc(id)}" style="width:100%;min-height:48px" placeholder="Ex.: acho que duas alternativas estão certas"></textarea><div class="row" style="margin-top:8px"><button class="btn rm">Tirar a marca</button></div>`;
    const ta=d.querySelector('textarea'); ta.value=F[id].note||''; let tm; ta.addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(()=>{ const G=flagGet(); if(G[id]){ G[id].note=ta.value.trim(); flagSet(G); } },500); });
    d.querySelector('.rm').onclick=()=>{ const G=flagGet(); delete G[id]; flagSet(G); vTreino(); };
    fl.appendChild(d); });
}
/* ---- Sessão curta: 12 questões escolhidas pelo app, com começo, fim e parada garantidos ---- */
function sessaoMonta(n=12){
  const ok=id=>Q[id]&&!isGen(id); const pool=DATA.questions.filter(q=>ok(q.id));
  const erros=shuffle(errList().map(([id])=>id).filter(id=>ok(id)&&(!S.redo[id]||!S.redo[id].ok))).slice(0,5);
  const fracas=new Set(DATA.modules.filter(m=>!m.emBreve).filter(m=>{ const st=modStats(m.id); return st.done>=3&&st.ok/st.done<0.67; }).map(m=>m.id));
  const novas=pool.filter(q=>!S.ans[q.id]);
  const emFraca=shuffle(novas.filter(q=>fracas.has(q.mod))).map(q=>q.id).slice(0,4);
  const pick=[...erros,...emFraca]; const ja=new Set(pick);
  /* completa até n com questões novas, nunca deixando Matemática e Português de fora (o corte exige 1 ponto em cada disciplina) */
  for(const vol of ['MT','PT']){ if(pick.filter(id=>Q[id].vol===vol).length<3){ shuffle(novas.filter(q=>q.vol===vol&&!ja.has(q.id))).slice(0,3-pick.filter(id=>Q[id].vol===vol).length).forEach(q=>{ pick.push(q.id); ja.add(q.id); }); } }
  shuffle(novas.filter(q=>!ja.has(q.id))).forEach(q=>{ if(pick.length<n){ pick.push(q.id); ja.add(q.id); } });
  shuffle(pool.filter(q=>!ja.has(q.id))).forEach(q=>{ if(pick.length<n){ pick.push(q.id); ja.add(q.id); } });
  /* ordem: fácil para o difícil, para começar sem atrito */
  const r={'fácil':0,'média':1,'difícil':2}; return shuffle(pick.slice(0,n)).sort((a,b)=>(r[Q[a].dif]??1)-(r[Q[b].dif]??1));
}
function vSessao(){
  let st=param&&param.sess; const dia=isoToday(); let feitas={}; try{ feitas=JSON.parse(localStorage.getItem('cdo-sessoes')||'{}')||{}; }catch(e){}
  if(!st){
    const due=dueCards().length, ne=errList().filter(([id])=>Q[id]&&(!S.redo[id]||!S.redo[id].ok)).length;
    host().innerHTML=`<div class="panel" style="max-width:640px"><div class="eyebrow">sessão curta</div><div class="big">12 questões · uns 25 minutos</div>
      <p style="font-family:var(--read)">O app escolhe por você: erros que ainda não superou (${ne}), questões novas das estações mais fracas e pelo menos 3 de Matemática e 3 de Português, do mais fácil ao mais difícil. Tem começo e fim: ao terminar, é para parar.</p>
      <div class="row"><button class="btn gold" id="sgo">Começar</button><span class="muted">${feitas[dia]?`hoje: ${plural(feitas[dia],'sessão feita','sessões feitas')}`:'nenhuma sessão hoje'}</span></div>
      ${due?`<p class="muted" style="margin-bottom:0">${plural(due,'cartão vencido','cartões vencidos')}: revise na Arena depois da sessão.</p>`:''}</div>`;
    $('#sgo').onclick=()=>{ param=Object.assign(param||{},{sess:{ids:sessaoMonta(12),i:0,certas:0}}); vSessao(); };
    return;
  }
  if(st.i>=st.ids.length){
    feitas[dia]=(feitas[dia]||0)+1; try{ localStorage.setItem('cdo-sessoes',JSON.stringify(feitas)); }catch(e){}
    host().innerHTML=`<div class="panel" style="text-align:center;max-width:560px"><div class="eyebrow">sessão concluída</div><div class="big">${st.certas}/${st.ids.length}</div><p class="muted">certas de primeira. Está feito: se quiser parar agora, pode.</p><div class="row" style="justify-content:center"><button class="btn" id="sagain">Fazer outra sessão</button><button class="btn" id="serr">Ver caderno de erros</button></div></div>`;
    $('#sagain').onclick=()=>{ param.sess=null; vSessao(); }; $('#serr').onclick=()=>{ param.s='erros'; param.sess=null; vTreino(); };
    return;
  }
  const id=st.ids[st.i]; const eraErro=!!(S.ans[id]&&!S.ans[id].ok);
  host().innerHTML=`<div class="score"><span>questão ${st.i+1} de ${st.ids.length}</span><span class="track2" style="flex:1;margin:0 12px"><i style="width:${Math.round(100*st.i/st.ids.length)}%"></i></span><span>${st.certas} certas</span></div><div id="sq"></div><div class="row" id="sn" hidden style="margin-top:12px"><button class="btn primary" id="snx">${st.i+1<st.ids.length?'Próxima →':'Terminar'}</button></div>`;
  questionCard($('#sq'),Q[id],{resume:false,showPrev:false,src:'sessao',onDone:(ok)=>{ if(ok) st.certas++; if(eraErro){ S.redo[id]={ok,t:Date.now()}; bump(); save(); } $('#sn').hidden=false; $('#snx').focus(); }});
  $('#snx').onclick=()=>{ st.i++; vSessao(); window.scrollTo({top:0}); };
}
"""
s = s.replace(g, novo + g)
open(p, 'w', encoding='utf8', newline='').write(s)
print('ok')

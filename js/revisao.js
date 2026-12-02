/* Revisão de hoje (Início): uma fila só com tudo que vence hoje: cartões, erros, questões marcadas, grifos e seções para testar de
   memória. Nada é gravado: tudo é contado do que o app já guarda (S.cards, S.ans, S.redo, S.marks, cdo-grifos, cdo-recall).
   Inspirado na revisão espaçada do "Passo Estratégico" (Estratégia) e no Gerenciador do Gran: a revisão vem antes da matéria nova. */
(function(){
  'use strict';
  const MIN={cartoes:.25,erros:1.2,marcadas:1,grifos:.5,secoes:4}; /* minutos estimados por item, para dar uma ideia do tempo */
  function counts(){
    const now=Date.now(), t=typeof today==='function'?today():null; let c=0,e=0,m=0,g=0,s=0;
    try{ c=Object.entries(S.cards||{}).filter(([id,x])=>x&&x.due<=t&&DATA.cards.some(k=>k.id===id)).length; }catch(_){}
    try{ e=errList().filter(([id])=>!S.redo[id]||!S.redo[id].ok).length; }catch(_){}
    try{ m=Object.keys(S.marks||{}).filter(id=>Q[id]).length; }catch(_){}
    try{ const a=JSON.parse(localStorage.getItem('cdo-grifos')||'{}'); if(a&&typeof a==='object') Object.values(a).forEach(l=>Array.isArray(l)&&l.forEach(it=>{ if(it&&(it.due||0)<=now) g++; })); }catch(_){}
    try{ const r=JSON.parse(localStorage.getItem('cdo-recall')||'{}'); if(r&&typeof r==='object') s=Object.values(r).filter(x=>x&&x.due&&x.due<=now).length; }catch(_){}
    return {cartoes:c,erros:e,marcadas:m,grifos:g,secoes:s};
  }
  const ITENS=[
    ['cartoes','cartão','cartões','já vistos, para revisar',()=>go('game',{g:'cards'})],
    ['erros','erro','erros','para refazer',()=>go('treino',{s:'refazer'})],
    ['marcadas','questão marcada','questões marcadas','para rever',()=>go('treino',{s:'marcadas'})],
    ['grifos','grifo','grifos','para lembrar',()=>window.grifo&&grifo.review(null)],
    ['secoes','seção','seções','para testar de memória',()=>{ try{ const r=Object.values(JSON.parse(localStorage.getItem('cdo-recall')||'{}')).filter(x=>x&&x.due&&x.due<=Date.now()&&x.mod).sort((a,b)=>a.due-b.due)[0]; if(r) go('mod',{id:r.mod,tab:'teoria'}); }catch(_){} }]
  ];
  const plural=(n,a,b)=>n+' '+(n===1?a:b);
  function draw(){
    const app=document.getElementById('app'), hero=app&&app.querySelector('.hero'); let box=app&&app.querySelector('.rv-hoje');
    if(!hero){ if(box) box.remove(); return; }
    const c=counts(), total=Object.values(c).reduce((a,b)=>a+b,0);
    const old=app.querySelector('.gr-due'); if(old) old.remove();
    if(!total){ if(box) box.remove(); return; }
    const sig=JSON.stringify(c); if(box&&box.dataset.sig===sig) return; /* só mexe no DOM se mudou */
    if(!box){ box=document.createElement('section'); box.className='rv-hoje'; box.setAttribute('aria-label','Revisão de hoje'); hero.after(box); }
    box.dataset.sig=sig;
    const min=Math.max(1,Math.round(Object.keys(c).reduce((a,k)=>a+Math.min(c[k]*MIN[k],15),0))); /* teto de 15 min por tipo: pendências acumuladas não prometem horas */
    const vivos=ITENS.filter(i=>c[i[0]]>0), prim=vivos[0];
    box.innerHTML=`<div class="rv-top"><div><span class="eyebrow">Revisão de hoje</span><h3>${plural(total,'item','itens')} · ${min>=45?'mais de 45':'cerca de '+min} min</h3><p>Revise antes de estudar matéria nova: é o que mais segura o que você já viu.</p></div><button type="button" class="btn primary" data-rv="${prim[0]}">Começar: ${prim[2]}</button></div>
      <div class="rv-chips">${vivos.map(i=>`<button type="button" class="rv-chip" data-rv="${i[0]}"><b>${c[i[0]]}</b> ${c[i[0]]===1?i[1]:i[2]}<small>${i[3]}</small></button>`).join('')}</div>`;
    box.querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>{ const it=ITENS.find(i=>i[0]===b.dataset.rv); if(it) it[4](); });
  }
  window.revisaoHoje={draw,counts};
})();

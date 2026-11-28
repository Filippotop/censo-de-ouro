/* Estudo ativo na Teoria: sublinhar o essencial, testar de memória cada seção e revisar com espaçamento.
   Nada aqui muda o texto da teoria: os grifos são <u class="gr"> por cima, guardados só neste aparelho (chaves cdo-grifos,
   cdo-recall, cdo-grifo-ui; não entram na sincronização). Base: Dunlosky et al. 2013 (Psychol. Sci. Public Interest) e
   Miyatsu et al. 2018 — grifar sozinho rende pouco; rende quando é seletivo, feito depois de ler e vira autoteste. */
(function(){
  'use strict';
  const app=document.getElementById('app'); if(!app) return;
  const K={g:'cdo-grifos',r:'cdo-recall',u:'cdo-grifo-ui'}, DAY=86400000, STEPS=[1,3,7,14,30], MAXQ=280, WARN=.12;
  const get=(k,d)=>{ try{ const v=localStorage.getItem(k); if(!v) return d; const j=JSON.parse(v); if(!j||typeof j!=='object'||Array.isArray(j)!==Array.isArray(d)) return d;
    if(k===K.g) Object.keys(j).forEach(m=>{ if(!Array.isArray(j[m])) delete j[m]; else j[m]=j[m].filter(x=>x&&typeof x.q==='string'); }); return j; }catch(e){ return d; } };
  const put=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } };
  const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say=t=>{ const el=document.getElementById('toast'); if(!el) return; el.textContent=t; el.hidden=false; clearTimeout(say.t); say.t=setTimeout(()=>el.hidden=true,2600); };
  const NOGO='.eq,.exs,svg,textarea,input,button,select,.gr-head,.gr-recall,.toc-m,[data-calc]';
  let ui=get(K.u,{show:true}), mod=null, prose=null, saved=null;

  /* ---------- texto da teoria: mapa nó -> posição, para ancorar o grifo por citação + contexto ---------- */
  function nodes(){ const out=[], w=document.createTreeWalker(prose,NodeFilter.SHOW_TEXT); let n,pos=0; while((n=w.nextNode())){ if(n.parentElement&&n.parentElement.closest('.toc-m,.gr-head,.gr-recall,script,style')) continue; out.push({n,s:pos,e:pos+n.data.length}); pos+=n.data.length; } return {list:out,txt:out.map(o=>o.n.data).join('')}; }
  function find(txt,q,pre,suf){ let i=-1,hit=[]; while((i=txt.indexOf(q,i+1))>=0) hit.push(i); if(!hit.length) return -1; if(hit.length===1) return hit[0];
    return hit.find(h=>txt.slice(Math.max(0,h-pre.length),h)===pre&&txt.slice(h+q.length,h+q.length+suf.length)===suf) ?? hit.find(h=>txt.slice(Math.max(0,h-pre.length),h)===pre) ?? -1; }
  function wrap(list,a,b,id){ /* envolve os trechos de texto entre a e b em <u class="gr"> */
    list.forEach(o=>{ const s=Math.max(a,o.s), e=Math.min(b,o.e); if(e<=s) return; let n=o.n; const txt=n.data.slice(s-o.s,e-o.s); if(!txt.trim()) return;
      if(n.parentElement.closest(NOGO)) return;
      let t=n; if(s>o.s) t=n.splitText(s-o.s); if(e<o.e) t.splitText(e-s);
      const u=document.createElement('u'); u.className='gr'; u.dataset.g=id; t.parentNode.insertBefore(u,t); u.appendChild(t); }); }
  function unwrap(u){ const p=u.parentNode; while(u.firstChild) p.insertBefore(u.firstChild,u); p.removeChild(u); p.normalize(); }
  function ctxOf(el,q){ /* a frase em volta do trecho, para o cartão de lacuna */
    const blk=el.closest('p,li,td,th,dd,h2,h3,h4,.box,section')||el; const t=blk.textContent.replace(/\s+/g,' ').trim(); const i=t.indexOf(q.replace(/\s+/g,' ').trim()); if(i<0) return t.slice(0,300);
    let a=Math.max(...['. ','? ','! '].map(x=>{ const j=t.lastIndexOf(x,i); return j<0?0:j+2; })), b=i+q.length, e=t.slice(b).search(/[.?!](\s|$)/); e=e<0?t.length:b+e+1; return t.slice(a,Math.min(e,a+420)); }

  /* ---------- armazenamento ---------- */
  const all=()=>get(K.g,{}), mine=()=>all()[mod]||[];
  function setMine(arr){ const a=all(); if(arr.length) a[mod]=arr; else delete a[mod]; if(!put(K.g,a)) say('Não deu para salvar o grifo neste aparelho.'); }
  const due=(it,now)=>(it.due||0)<=now;
  const gap=b=>STEPS[Math.max(0,Math.min(b,STEPS.length)-1)]*DAY; /* caixa 0 = errou: volta amanhã; 1..5 = 1, 3, 7, 14, 30 dias */
  const next=(it,ok)=>{ const venceu=due(it,Date.now()); if(!ok) it.box=0; else if(venceu) it.box=Math.min(STEPS.length,(it.box||0)+1); /* praticar antes do prazo não sobe a caixa */
    if(!ok||venceu) it.due=Date.now()+gap(it.box); it.seen=Date.now(); return it; };

  /* ---------- aplicar grifos salvos ---------- */
  function applySaved(){ mine().forEach(it=>{ const {list,txt}=nodes(); /* recalcula: o splitText do grifo anterior troca os nós */ const i=find(txt,it.q,it.pre||'',it.suf||''); if(i>=0) wrap(list,i,i+it.q.length,it.id); }); }

  /* ---------- barra de seleção ---------- */
  let bar=null;
  function mkBar(){ bar=document.createElement('div'); bar.className='gr-bar'; bar.hidden=true; bar.setAttribute('role','toolbar'); bar.setAttribute('aria-label','Grifar a seleção');
    bar.innerHTML='<button type="button" class="btn primary" data-a="add">Sublinhar</button><button type="button" class="btn" data-a="del" hidden>Tirar sublinhado</button>';
    bar.addEventListener('pointerdown',e=>e.preventDefault()); /* não perder a seleção ao tocar */
    bar.addEventListener('click',e=>{ const a=e.target.closest('button'); if(!a) return; (a.dataset.a==='add'?addMark:delMark)(); });
    document.body.appendChild(bar); }
  function selRange(){ const s=getSelection(); if(!s||s.rangeCount===0||s.isCollapsed||!prose||!prose.isConnected) return null; const r=s.getRangeAt(0);
    if(!prose.contains(r.commonAncestorContainer)) return null; const c=r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentElement; if(c.closest(NOGO)) return null; return r; }
  function overlapping(r){ return $$('u.gr',prose).filter(u=>r.intersectsNode(u)); }
  let selT=0;
  document.addEventListener('selectionchange',()=>{ clearTimeout(selT); selT=setTimeout(()=>{ if(!bar) return; const r=selRange(); if(!r){ if(!document.activeElement||!bar.contains(document.activeElement)) bar.hidden=true; return; }
    saved=r.cloneRange(); bar.hidden=false; $('[data-a=del]',bar).hidden=!overlapping(r).length; },120); });
  function addMark(){ const r=saved||selRange(); if(!r) return; const {list,txt}=nodes();
    const off=(c,o)=>{ if(c.nodeType===3){ const x=list.find(z=>z.n===c); if(x) return x.s+o; }
      const t=document.createRange(); t.setStart(c,o); t.collapse(true); const x=list.find(z=>t.comparePoint(z.n,0)>=0); return x?x.s:txt.length; };
    let a=off(r.startContainer,r.startOffset), b=off(r.endContainer,r.endOffset); if(a<0||b<=a) return;
    while(a<b&&/\s/.test(txt[a])) a++; while(b>a&&/\s/.test(txt[b-1])) b--; if(b<=a) return;
    const BLK='p,li,td,th,dd,dt,h2,h3,h4,h5,.box,figcaption'; const eb=n=>(n.nodeType===1?n:n.parentElement).closest(BLK);
    if(eb(r.startContainer)!==eb(r.endContainer)){ say('Grife dentro de um único parágrafo ou item de lista.'); return; }
    if(b-a>MAXQ){ say('Grife trechos curtos (até '+MAXQ+' caracteres): se tudo é importante, nada é.'); return; }
    overlapping(r).forEach(u=>{ const g=u.dataset.g; $$('u.gr[data-g="'+g+'"]',prose).forEach(unwrap); setMine(mine().filter(x=>x.id!==g)); });
    const nd=nodes(); const q=nd.txt.slice(a,b), id='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    wrap(nd.list,a,b,id); const first=$('u.gr[data-g="'+id+'"]',prose); if(!first) return;
    const it={id,q,pre:nd.txt.slice(Math.max(0,a-24),a),suf:nd.txt.slice(b,b+24),ctx:ctxOf(first,q),sec:(first.closest('section')&&$('h2',first.closest('section'))||{}).textContent||'',box:0,due:Date.now()+DAY,t:Date.now()};
    setMine(mine().concat(it)); getSelection().removeAllRanges(); bar.hidden=true; saved=null; head(); }
  function delMark(){ const r=saved||selRange(); if(!r) return; const ids=new Set(overlapping(r).map(u=>u.dataset.g)); ids.forEach(g=>{ $$('u.gr[data-g="'+g+'"]',prose).forEach(unwrap); }); setMine(mine().filter(x=>!ids.has(x.id)));
    getSelection().removeAllRanges(); bar.hidden=true; saved=null; head(); }
  document.addEventListener('click',e=>{ const u=e.target.closest&&e.target.closest('u.gr'); if(u&&prose&&prose.contains(u)&&getSelection().isCollapsed){ const r=document.createRange(); r.selectNodeContents(u); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r); } });
  document.addEventListener('keydown',e=>{ if(e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==='KeyG'&&selRange()){ e.preventDefault(); saved=selRange().cloneRange(); addMark(); } });

  /* ---------- faixa de estudo ativo (topo da teoria) ---------- */
  function head(){ if(!prose) return; let h=$('.gr-head',prose); const items=mine(), now=Date.now();
    const chars=items.reduce((n,x)=>n+x.q.length,0), tot=Math.max(1,nodes().txt.length), pct=chars/tot, dueN=items.filter(x=>due(x,now)).length;
    const html=`<div class="gr-row"><b class="gr-t">Estudo ativo</b>
      <label class="gr-sw"><input type="checkbox" id="grOn" ${ui.show?'checked':''}> Mostrar sublinhados</label>
      <button type="button" class="btn" id="grRev" ${items.length?'':'disabled'}>Revisar grifos${dueN?` (${dueN} para hoje)`:items.length?` (${items.length})`:''}</button></div>
      <p class="gr-how">1) Leia a seção inteira. 2) Selecione só o essencial e toque em <b>Sublinhar</b> (ou Alt+G). 3) No fim da seção, use <b>Testar de memória</b>. <span class="gr-key gr-key-b">azul</span> = termo em negrito do texto · <span class="gr-key gr-key-g">dourado</span> = seu grifo.</p>
      <p class="gr-dose" ${pct>WARN?'':'hidden'}>Você sublinhou ${Math.round(pct*100)}% do texto. Regra prática: acima de ~${Math.round(WARN*100)}% o sublinhado deixa de separar o essencial do resto; apague o que não for indispensável.</p>`;
    if(!h){ h=document.createElement('div'); h.className='gr-head'; const t=$('.toc-m',prose); if(t) t.after(h); else prose.prepend(h); }
    h.innerHTML=html; prose.classList.toggle('gr-off',!ui.show);
    $('#grOn',h).onchange=e=>{ ui.show=e.target.checked; put(K.u,ui); prose.classList.toggle('gr-off',!ui.show); };
    $('#grRev',h).onclick=()=>review(mod); }

  /* ---------- testar de memória (por seção) ---------- */
  const PROMPTS=['Explique com as suas palavras, como se fosse para um colega.','Por que isso é assim? Escreva o motivo, não só o fato.','Dê um exemplo seu para cada ideia da seção.','O que cairia na prova aqui, e qual seria a pegadinha?'];
  const rk=i=>mod+'|'+i, rec=()=>get(K.r,{});
  function recallBars(){ $$('section.block',prose).forEach((sec,i)=>{ if(sec.querySelector('.gr-recall')) return; const f=document.createElement('div'); f.className='gr-recall'; sec.appendChild(f); paintRecall(sec,f,i); }); }
  function paintRecall(sec,f,i){ const r=rec()[rk(i)];
    const st=r?`<span class="gr-st">${r.last?'Testada em '+new Date(r.last).toLocaleDateString('pt-BR'):''}${r.due?' · revisar '+(r.due<=Date.now()?'hoje':'em '+Math.max(1,Math.round((r.due-Date.now())/DAY))+' d'):''}</span>`:'';
    f.innerHTML=`<button type="button" class="btn" data-a="go">Testar de memória</button>${st}`; $('[data-a=go]',f).onclick=()=>testStart(sec,f,i); }
  function testStart(sec,f,i){ [...sec.children].forEach(c=>{ if(c!==f&&c.tagName!=='H2'){ c.setAttribute('inert',''); c.classList.add('gr-veil'); } });
    f.innerHTML=`<label class="gr-q" for="grT${i}">${esc(PROMPTS[i%PROMPTS.length])}</label><textarea id="grT${i}" rows="4" placeholder="O texto da seção está escondido. Escreva o que você lembra."></textarea>
      <div class="gr-act"><button type="button" class="btn primary" data-a="cmp">Comparar com o texto</button><button type="button" class="btn" data-a="x">Cancelar</button></div>`;
    const ta=$('textarea',f); ta.focus(); $('[data-a=x]',f).onclick=()=>{ open(sec); paintRecall(sec,f,i); $('[data-a=go]',f).focus(); };
    $('[data-a=cmp]',f).onclick=()=>{ const v=ta.value.trim(); open(sec); f.innerHTML=`${v?`<div class="gr-mine"><b>O que você lembrou</b><p>${esc(v).replace(/\n/g,'<br>')}</p></div>`:''}
      <p class="gr-q">Compare com o texto acima. Quanto você lembrou?</p><div class="gr-act"><button type="button" class="btn" data-k="0">Quase nada</button><button type="button" class="btn" data-k="1">Parte</button><button type="button" class="btn primary" data-k="2">Quase tudo</button></div>`;
      $('[data-k]',f).focus(); /* o innerHTML recriou os botões: devolve o foco */
      $$('[data-k]',f).forEach(b=>b.onclick=()=>{ const all=rec(), old=all[rk(i)]||{box:0}, k=+b.dataset.k, box=k===2?Math.min(STEPS.length,(old.box||0)+1):k===1?old.box||0:0;
        all[rk(i)]={box,last:Date.now(),due:Date.now()+gap(box),mod,i,title:($('h2',sec)||{}).textContent||'',txt:v.slice(0,600)}; put(K.r,all); paintRecall(sec,f,i); head(); const g=$('.gr-recall [data-a=go]',sec); if(g) g.focus(); }); }; }
  const open=sec=>$$('.gr-veil',sec).forEach(c=>{ c.removeAttribute('inert'); c.classList.remove('gr-veil'); });

  /* ---------- revisão com espaçamento (lacunas dos grifos) ---------- */
  function review(only){ const now=Date.now(), a=all(); let q=[];
    Object.keys(a).forEach(m=>{ if(only&&m!==only) return; a[m].forEach(it=>{ if(due(it,now)||only) q.push({m,it}); }); });
    if(!q.length){ say('Nenhum grifo para revisar agora.'); return; } q.sort((x,y)=>(x.it.due||0)-(y.it.due||0)); const total=q.length; let n=0, ok=0, d=$('#grDlg');
    if(!d){ d=document.createElement('dialog'); d.id='grDlg'; d.className='gr-dlg'; document.body.appendChild(d); d.addEventListener('close',()=>{ d.innerHTML=''; if(prose&&prose.isConnected) head(); dueNote(); }); }
    const show=()=>{ if(n>=q.length){ d.innerHTML=`<h3>Revisão concluída</h3><p>Você lembrou ${ok} de ${total}. Os que errou voltam amanhã; os que acertou voltam em intervalos maiores (1, 3, 7, 14, 30 dias).</p><div class="gr-act"><button class="btn primary" data-x>Fechar</button></div>`; $('[data-x]',d).onclick=()=>d.close(); $('[data-x]',d).focus(); return; }
      const {m,it}=q[n], txt=esc(it.ctx||it.q), qn=esc(it.q.replace(/\s+/g,' ').trim()), cl=(txt.includes(qn)?txt.split(qn).join('<span class="gr-blank" aria-label="lacuna">__________</span>'):txt+' <span class="gr-blank" aria-label="lacuna">__________</span>');
      d.innerHTML=`<div class="gr-meta">${n+1} de ${total} · ${esc(m)}${it.sec?' · '+esc(it.sec):''}</div><p class="gr-cloze">${cl}</p><p class="gr-ans" hidden><b>Era:</b> <u class="gr">${esc(it.q)}</u></p>
        <div class="gr-act"><button class="btn primary" data-s>Mostrar</button><span data-g hidden><button class="btn" data-k="0">Não lembrei</button> <button class="btn primary" data-k="1">Lembrei</button></span><button class="btn" data-x>Sair</button></div>`;
      $('[data-s]',d).onclick=()=>{ $('.gr-ans',d).hidden=false; $('[data-g]',d).hidden=false; $('[data-s]',d).hidden=true; $('[data-k="1"]',d).focus(); };
      $$('[data-k]',d).forEach(b=>b.onclick=()=>{ const good=b.dataset.k==='1'; if(good) ok++; const all2=all(); const t=(all2[m]||[]).find(x=>x.id===it.id); if(t){ next(t,good); put(K.g,all2); } n++; show(); });
      $('[data-x]',d).onclick=()=>d.close(); $('[data-s]',d).focus(); };
    show(); d.showModal(); }
  function dueNote(){ /* aviso na Início: quantos itens vencem hoje */ const now=Date.now(); let n=0; const a=all(); Object.values(a).forEach(l=>l.forEach(it=>{ if(due(it,now)) n++; })); const r=Object.values(rec()).filter(x=>x.due&&x.due<=now).length;
    const hero=$('.hero',app); let c=$('.gr-due',app); if(!hero||!(n||r)){ if(c) c.remove(); return; }
    const sig=n+'|'+r; if(c&&c.dataset.sig===sig) return; /* só mexe no DOM se mudou: senão o observer chama de novo, sem fim */
    if(!c){ c=document.createElement('div'); c.className='gr-due'; hero.after(c); } c.dataset.sig=sig;
    c.innerHTML=`<span><b>Revisão ativa:</b> ${n?`${n} grifo${n>1?'s':''} para revisar`:''}${n&&r?' · ':''}${r?`${r} seç${r>1?'ões':'ão'} para testar de memória`:''}.</span>${n?'<button type="button" class="btn primary" id="grGo">Revisar agora</button>':''}`; const b=$('#grGo',c); if(b) b.onclick=()=>review(null); }

  /* ---------- montagem a cada tela ---------- */
  function mount(){ const p=document.getElementById('prose');
    if(!p){ if(!$('.hero',app)){ const b=document.querySelector('.gr-due'); if(b) b.remove(); } else dueNote(); if(bar) bar.hidden=true; prose=null; return; }
    if(p.dataset.gr) return; if(bar) bar.hidden=true; saved=null; const id=(typeof param!=='undefined'&&param&&param.id)||(get('cdo-last',null)||{}).id; if(!id) return; p.dataset.gr=id; prose=p; mod=id; if(!bar) mkBar();
    applySaved(); head(); recallBars(); }
  new MutationObserver(()=>{ if(mount.q) return; mount.q=true; queueMicrotask(()=>{ mount.q=false; mount(); }); }).observe(app,{childList:true,subtree:true});
  mount();
})();

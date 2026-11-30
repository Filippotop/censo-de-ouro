/* Selos de estado "de humor" (inspirado em Moody Status Badges, recent.design/i/eaj2ae4): uma pílula com um rostinho cujo
   olho, boca e anel mudam com o estado da estação, cor pastel por estado e transição de largura + texto ao mudar.
   Tudo é derivado do que o app já sabe (modStats): nenhum texto de conteúdo, dado ou chave de localStorage é criado.
   API: moody.html(estado, {p, sm, mod}) devolve o HTML; moody.set(el, estado, p) anima a troca; moody.refresh() relê as
   estações visíveis (chamado quando o progresso muda). O JS (aqui) gera e anima o selo; index.html só o chama. */
(function(){
  'use strict';
  const ST={
    novo:     {l:'Ainda não iniciada', s:'Novo'},
    lido:     {l:'Teoria lida',        s:'Lida'},
    treino:   {l:'Treinando',          s:'Treino'},
    revisar:  {l:'Para revisar',       s:'Revisar'},
    concluida:{l:'Concluída',          s:'Concluída'},
    dominada: {l:'Dominada',           s:'Dominada'},
    soon:     {l:'Em breve',           s:'Em breve'}
  };
  const label=(s,sm,p)=>{ const t=ST[s]||ST.novo; return sm?t.s:(s==='treino'&&p!=null?t.l+' · '+Math.round(p*100)+'%':t.l); };
  const FACE='<svg class="mb-f" viewBox="0 0 20 20" aria-hidden="true" focusable="false">'
    +'<circle class="mb-ring" cx="10" cy="10" r="8.2" pathLength="100"/>'
    +'<g class="mb-eyes">'
      +'<g class="ey ey-dot"><circle cx="7.2" cy="8.3" r="1.15"/><circle cx="12.8" cy="8.3" r="1.15"/></g>'
      +'<g class="ey ey-side"><circle cx="8.2" cy="8.3" r="1.15"/><circle cx="13.8" cy="8.3" r="1.15"/></g>'
      +'<g class="ey ey-line"><path d="M5.8 8.6h2.8M11.4 8.6h2.8"/></g>'
      +'<g class="ey ey-arc"><path d="M5.8 9.2q1.4-2.2 2.8 0M11.4 9.2q1.4-2.2 2.8 0"/></g>'
      +'<g class="ey ey-worry"><circle cx="7.2" cy="9" r="1.1"/><circle cx="12.8" cy="9" r="1.1"/><path class="brow" d="M5.6 6.2l3-.9M14.4 6.2l-3-.9"/></g>'
    +'</g>'
    +'<g class="mb-mouths">'
      +'<path class="mo mo-flat" d="M7.6 13.6h4.8"/>'
      +'<circle class="mo mo-o" cx="10" cy="13.6" r="1.05"/>'
      +'<path class="mo mo-slant" d="M7.6 14q2.6-1 4.8-.4"/>'
      +'<path class="mo mo-frown" d="M7.2 14.6q2.8-2.8 5.6 0"/>'
      +'<path class="mo mo-smile" d="M7 12.6q3 3.4 6 0"/>'
      +'<path class="mo mo-big" d="M6.7 12.3h6.6q-.2 3.7-3.3 3.7t-3.3-3.7z"/>'
    +'</g>'
    +'<g class="mb-sp"><path d="M16.6 2.2v2.4M15.4 3.4h2.4"/><path d="M3.2 15.4v1.8M2.3 16.3h1.8"/></g>'
  +'</svg>';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function html(s,o){ o=o||{}; if(!ST[s]) s='novo'; const p=o.p!=null?Math.max(0,Math.min(1,o.p)):null;
    return '<span class="mb'+(o.sm?' sm':'')+(o.big?' big':'')+'" data-s="'+s+'"'+(p!=null?' style="--p:'+Math.round(p*100)+'"':'')+(o.mod?' data-mod="'+esc(o.mod)+'"':'')+(o.sm?' data-sm="1"':'')+'>'
      +FACE+'<span class="mb-w"><span class="mb-l">'+esc(label(s,o.sm,p))+'</span></span></span>'; }

  const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.fx==='off';
  function set(el,s,p){ if(!el||!ST[s]) return; const sm=el.dataset.sm==='1', pp=p!=null?Math.max(0,Math.min(1,p)):null, txt=label(s,sm,pp);
    const w=el.querySelector('.mb-w'); if(!w) return; let cur=w.querySelector('.mb-l:not(.out):not(.in)')||w.querySelector('.mb-l:not(.out)');
    if(pp!=null) el.style.setProperty('--p',Math.round(pp*100)); else el.style.removeProperty('--p');
    if(el.dataset.s===s&&cur&&cur.textContent===txt) return;
    clearTimeout(el._mbT); w.querySelectorAll('.mb-l.out').forEach(x=>x.remove()); /* uma troca por vez: limpa o que sobrou da anterior */
    if(reduce()||!cur){ w.querySelectorAll('.mb-l').forEach((x,i)=>{ if(i) x.remove(); }); const c=w.querySelector('.mb-l'); if(c){ c.className='mb-l'; c.textContent=txt; } el.dataset.s=s; w.style.width=''; return; }
    const from=w.getBoundingClientRect().width, nx=document.createElement('span'); nx.className='mb-l in'; nx.textContent=txt;
    cur.classList.add('out'); cur.setAttribute('aria-hidden','true'); w.appendChild(nx); /* o antigo sai da grade antes de medir: a largura-alvo é só a do novo */
    const to=nx.getBoundingClientRect().width; w.style.width=from+'px';
    el.dataset.s=s; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ w.style.width=to+'px'; nx.classList.remove('in'); }));
    el._mbT=setTimeout(()=>{ w.querySelectorAll('.mb-l.out').forEach(x=>x.remove()); w.style.width=''; el.classList.remove('pop'); },520); }
  function refresh(){ if(typeof window.modStatus!=='function') return; const pv=(window.__mbPrev=window.__mbPrev||{}); document.querySelectorAll('.mb[data-mod]').forEach(el=>{ const r=window.modStatus(el.dataset.mod); if(r){ set(el,r.s,r.p); if(el.classList.contains('big')) pv[el.dataset.mod]=r; } }); }
  window.moody={html,set,refresh,labels:ST};
})();

/* Coreografia (js/choreo.js): transições entre telas com direção/origem e títulos que entram palavra por palavra.
   Nunca anima ação de teclado, respeita prefers-reduced-motion e data-fx="off", e não esconde conteúdo se o GSAP falhar. */
(function(){
  const root=document.documentElement, app=document.getElementById('app'), tabs=document.getElementById('tabs');
  if(!app||!tabs) return;
  const RM=matchMedia('(prefers-reduced-motion:reduce)');
  const on=()=>{ const f=root.dataset.fx; return !!f&&f!=='off'&&!RM.matches; };
  const clear=()=>{ delete root.dataset.vt; };

  /* 1. Abas: a tela entra pelo lado para onde a aba está (esquerda→direita = avança). Só mouse/toque. */
  tabs.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b||e.detail===0||!on()) return;
    const bs=[...tabs.querySelectorAll('button')], from=bs.findIndex(x=>x.getAttribute('aria-current')==='true'), to=bs.indexOf(b);
    const v=to>from?'fwd':to<from?'back':''; root.dataset.vt=v; setTimeout(()=>{ if(root.dataset.vt===v) clear(); },900);
  },true);

  /* 2. Abrir estação, tarefa ou "próximo passo": a nova tela se revela em círculo a partir do ponto tocado. */
  const DRILL='.st:not(.soon),.next,.task,.ptk';
  let re=false;
  app.addEventListener('click',e=>{
    if(re||e.detail===0||!document.startViewTransition||!on()) return;
    const el=e.target.closest(DRILL); if(!el||el.disabled) return;
    /* o clique re-disparado chega aos ouvintes com detail=0 e clientX=0: ninguém no app lê isso */
    e.stopPropagation(); e.preventDefault();
    root.style.setProperty('--vx',e.clientX+'px'); root.style.setProperty('--vy',e.clientY+'px'); root.dataset.vt='reveal';
    const vt=document.startViewTransition(()=>{ re=true; try{ el.click(); }finally{ re=false; } });
    vt.finished.then(clear,clear);
  },true);

  /* 3. Títulos: cada palavra sobe de uma máscara, uma vez por tela e por sessão. O texto não muda (só ganha spans). */
  const seen=new Set();
  function split(h){
    const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT), nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n=>{
      if(!n.nodeValue.trim()) return;
      const f=document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(p=>{
        if(!p) return;
        if(/^\s+$/.test(p)){ f.appendChild(document.createTextNode(p)); return; }
        const o=document.createElement('span'), i=document.createElement('span'); o.className='sw'; i.className='swi'; i.textContent=p; o.appendChild(i); f.appendChild(o);
      });
      n.replaceWith(f);
    });
    return h.querySelectorAll('.swi');
  }
  function titles(){
    if(!on()||!window.gsap) return;
    const key=document.body.dataset.view||'';
    if(seen.has(key)) return;
    const hs=[...app.querySelectorAll('.mission h2,.pagehead h1')].slice(0,1); if(!hs.length) return;
    seen.add(key);
    hs.forEach(h=>{ const txt=h.textContent; h.setAttribute('aria-label',txt); const ws=split(h); if(!ws.length) return;
      gsap.from(ws,{yPercent:115,duration:.9,ease:'expo.out',stagger:.05,delay:.05,clearProps:'transform',
        onComplete:()=>{ h.querySelectorAll('.sw').forEach(o=>o.style.overflow='visible'); }}); });
  }
  new MutationObserver(titles).observe(app,{childList:true});
  titles();
})();

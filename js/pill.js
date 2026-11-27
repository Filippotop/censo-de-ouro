/* Pílula deslizante das abas (desktop). Um único elemento atrás das abas; a posição vai por translate e a largura por width
   (elemento absoluto, sem reflow do resto; exceção consciente à regra "só transform"). Interrompível: clicar em outra aba
   no meio do caminho vira a pílula de onde ela está. Sem script, a aba ativa desenha o próprio fundo (bento.css). */
(function(){
  const nav=document.getElementById('tabs'); if(!nav) return;
  const wide=matchMedia('(min-width:1100px)');
  const pill=document.createElement('i'); pill.className='tabpill'; pill.setAttribute('aria-hidden','true'); nav.prepend(pill);
  function place(){
    const on=wide.matches, a=nav.querySelector('button[aria-current="true"]');
    nav.classList.toggle('has-pill',!!(on&&a));
    if(!on||!a) return;
    pill.style.width=a.offsetWidth+'px'; pill.style.height=a.offsetHeight+'px';
    pill.style.translate=a.offsetLeft+'px '+a.offsetTop+'px';
  }
  new MutationObserver(place).observe(nav,{attributes:true,attributeFilter:['aria-current'],subtree:true});
  if(window.ResizeObserver){ const ro=new ResizeObserver(place); ro.observe(nav); nav.querySelectorAll('button').forEach(b=>ro.observe(b)); }
  wide.addEventListener('change',place);
  place();
  /* só liga a transição depois das fontes: a pílula nasce no lugar certo, sem deslizar no carregamento */
  const ready=()=>{ place(); requestAnimationFrame(()=>pill.classList.add('ready')); };
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(ready);
})();

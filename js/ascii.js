/* Palco ASCII (Início): o mapa do Brasil montado com teclas de caracteres que "contam" (onda de densidade), como na referência
   "Keycap ASCII Fish" (recent.design/i/s2zrpka). As teclas douradas são o seu progresso: a fração de estações concluídas.
   Decorativo (aria-hidden): não carrega informação que não esteja no resto da tela. Pausa fora da tela/aba oculta; com
   reduzir movimento ou animações desligadas desenha um único quadro. Contorno do Brasil: Natural Earth via johan/world.geo.json, simplificado (119 pontos). */
(function(){
  const BRA=[[-57.6,-30.2],[-55.2,-27.9],[-53.6,-26.9],[-53.6,-26.1],[-54.1,-25.5],[-54.6,-25.7],[-54.3,-24.0],[-55.4,-24.0],[-55.8,-22.4],[-56.5,-22.1],[-56.9,-22.3],[-57.9,-22.1],[-57.9,-20.7],[-58.2,-20.2],[-57.9,-20.0],[-57.9,-19.4],[-57.5,-18.2],[-57.7,-17.6],[-58.3,-17.3],[-58.2,-16.3],[-60.2,-16.3],[-60.5,-15.1],[-60.3,-15.1],[-60.5,-13.8],[-61.7,-13.5],[-63.2,-12.6],[-64.3,-12.5],[-65.4,-11.6],[-65.3,-9.8],[-66.6,-9.9],[-68.3,-11.0],[-70.5,-11.0],[-70.5,-9.5],[-71.3,-10.1],[-72.2,-10.1],[-72.6,-9.5],[-73.2,-9.5],[-73.0,-9.0],[-74.0,-7.5],[-73.7,-6.9],[-73.1,-6.6],[-73.2,-6.1],[-72.9,-5.3],[-70.8,-4.3],[-69.9,-4.3],[-69.4,-1.1],[-70.0,-0.2],[-70.0,0.5],[-69.3,0.6],[-69.2,1.0],[-69.8,1.1],[-69.8,1.7],[-67.9,1.7],[-67.5,2.0],[-67.1,1.1],[-66.9,1.3],[-66.3,0.7],[-65.5,0.8],[-63.4,2.2],[-63.4,2.4],[-64.3,2.5],[-64.4,3.8],[-64.8,4.1],[-63.1,3.8],[-61.0,4.5],[-60.6,4.9],[-60.7,5.2],[-60.2,5.2],[-60.0,5.0],[-60.1,4.6],[-59.5,4.0],[-60.0,2.8],[-59.6,1.8],[-58.5,1.3],[-57.3,1.9],[-56.0,1.8],[-56.0,2.5],[-52.9,2.1],[-51.7,4.2],[-51.3,4.2],[-50.5,1.9],[-50.0,1.7],[-49.9,1.0],[-50.7,0.2],[-50.4,-0.1],[-48.6,-0.2],[-48.6,-1.2],[-47.8,-0.6],[-44.9,-1.6],[-44.4,-2.1],[-44.6,-2.7],[-43.4,-2.4],[-41.5,-2.9],[-40.0,-2.9],[-37.2,-4.8],[-35.6,-5.1],[-35.2,-5.5],[-34.7,-7.3],[-35.1,-9.0],[-38.7,-13.1],[-39.0,-13.8],[-38.9,-15.7],[-39.3,-17.9],[-39.6,-18.3],[-39.8,-19.6],[-40.8,-20.9],[-40.9,-21.9],[-41.8,-22.4],[-42.0,-23.0],[-44.6,-23.4],[-47.6,-24.9],[-48.5,-25.9],[-48.5,-27.2],[-48.9,-28.7],[-53.4,-33.8],[-53.7,-33.2],[-53.2,-32.7],[-53.8,-32.0],[-57.0,-30.1]];
  const app=document.getElementById('app'); if(!app) return;
  const root=document.documentElement, RM=matchMedia('(prefers-reduced-motion:reduce)');
  const RAMP=' .:-=+*#%@8';
  const animated=()=>{ const f=root.dataset.fx; return !!f&&f!=='off'&&!RM.matches; };
  const hash=(a,b,c)=>{ let h=(Math.imul(a,374761393)+Math.imul(b,668265263)+Math.imul(c||0,2147483647))|0; h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967295; };
  let live=null;

  function build(host){
    const cv=host.querySelector('canvas'), ctx=cv.getContext('2d');
    const S={host,cv,ctx,cols:0,rows:0,cell:13,mask:null,p:+host.dataset.p||0,mx:-99,my:-99,pulses:[],quietUntil:0,run:false,visible:true,last:0,raf:0,dpr:1};
    function fit(){
      const w=host.clientWidth, h=host.clientHeight; if(!w||!h) return;
      S.dpr=Math.min(devicePixelRatio||1,1.75); cv.width=w*S.dpr; cv.height=h*S.dpr;
      S.cell=w<560?9:10; S.cols=Math.floor(w/S.cell); S.rows=Math.floor(h/S.cell);
      /* máscara: o polígono rasterizado na grade (alfa = quanto da célula é Brasil) */
      const m=document.createElement('canvas'); m.width=S.cols; m.height=S.rows; const g=m.getContext('2d');
      const k=Math.cos(15*Math.PI/180), W=38.0*k, H=39.0, sc=Math.min(S.rows*.96/H, S.cols*.7/W);
      const ox=(w<560?S.cols/2:S.cols*.64)-W*sc/2, oy=(S.rows-H*sc)/2;
      g.fillStyle='#fff'; g.beginPath(); BRA.forEach(([lo,la],i)=>{ const x=ox+(lo+74)*k*sc, y=oy+(5.2-la)*sc; i?g.lineTo(x,y):g.moveTo(x,y); }); g.closePath(); g.fill();
      const d=g.getImageData(0,0,S.cols,S.rows).data; S.mask=new Float32Array(S.cols*S.rows); for(let i=0;i<S.mask.length;i++) S.mask[i]=d[i*4+3]/255;
      frame(S.last||2000);
    }
    if(document.fonts&&document.fonts.load) document.fonts.load('700 10px "Geist Mono"').then(()=>{ if(S.host.isConnected) frame(S.last||2000); }).catch(()=>{});
    /* Teclas pré-desenhadas (sprites): cada tecla é um drawImage de um bitmap pequeno em cache, em vez de montar strings rgba,
       roundRect, fill, stroke e fillText por célula a cada quadro. Chave: tipo|glifo|nível de brilho. Cache invalida ao mudar tamanho/DPR. */
    const KIND={
      done:{f:[232,181,62],s:[232,181,62],i:[255,226,150]},
      pink:{f:[242,123,180],s:[242,123,180],i:[255,170,210]},
      blue:{f:[122,147,255],s:[122,147,255],i:[170,190,255]},
      base:{f:[150,170,215],s:[170,190,230],i:[214,224,244]},
      dust:{f:[150,170,215],s:[170,190,230],i:[214,224,244]}
    };
    const LV=[.35,.55,.78,1];
    let cache=new Map(), cacheKey='';
    function sprite(kind,ch,lvl){
      const key=kind+'|'+ch+'|'+lvl, hit=cache.get(key); if(hit) return hit;
      const px=Math.max(2,Math.round(S.cell*S.dpr)), c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d');
      const K=KIND[kind], a=LV[lvl], dust=kind==='dust', pad=px*.1, sz=px-pad*2;
      const fa=dust?.04:(kind==='done'?.16+.1*lvl:(kind==='base'?.06+.05*lvl:.16)), sa=dust?.18:(kind==='done'?.55+.1*lvl:(kind==='base'?.24+.08*lvl:.5));
      g.fillStyle='rgba('+K.f+','+fa+')'; g.strokeStyle='rgba('+K.s+','+sa+')'; g.lineWidth=Math.max(1,S.dpr);
      g.beginPath(); if(g.roundRect) g.roundRect(pad,pad,sz,sz,sz*.22); else g.rect(pad,pad,sz,sz); g.fill(); g.stroke();
      g.fillStyle='rgba('+K.i+','+(dust?.35:a)+')'; g.font='700 '+(px*.72)+'px "Geist Mono",ui-monospace,Menlo,monospace'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(ch,px/2,px/2+.5);
      cache.set(key,c); return c;
    }
    function frame(ts){
      const t=ts/1000, cv=S.cv, ctx=S.ctx, cols=S.cols, rows=S.rows, cell=S.cell, mask=S.mask, dpr=S.dpr; if(!mask) return;
      const ck=cell+'|'+dpr+'|'+(document.fonts&&document.fonts.check('700 10px "Geist Mono"')?1:0); if(ck!==cacheKey){ cache=new Map(); cacheKey=ck; }
      ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height); ctx.setTransform(dpr,0,0,dpr,0,0);
      S.pulses=S.pulses.filter(p=>t-p.t<2.2);
      const near=S.pulses.length>0||S.mx>-50, pr=S.p, mxp=S.mx, myp=S.my, R=cell*6;
      for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){
        const m=mask[r*cols+c], hh=hash(c,r), cx=c*cell+cell/2, cy=r*cell+cell/2;
        if(m<.2&&!near&&hash(c,r,Math.floor(t*1.6+hh*9))>=.016) continue; /* fora do mapa e longe do mouse: só a poeira rara */
        let x=cx, y=cy, scale=1, glow=0;
        const wave=.5+.5*Math.sin(c*.33-t*1.5+Math.sin(r*.41+t*.7)*1.6);
        let v=m*(.30+.70*wave);
        if(Math.sin(c*.17+r*.11-t*2.1)>.93){ scale*=.8; glow+=.25; }          /* tecla afundando: faixa que atravessa o mapa */
        if(mxp>-50){ const dx=cx-mxp, dy=cy-myp, dd=Math.hypot(dx,dy);          /* ponteiro afasta e afunda as vizinhas */
          if(dd<R){ const f=1-dd/R; x+=dx/(dd||1)*f*cell*.9; y+=dy/(dd||1)*f*cell*.9; scale*=1-.25*f; glow+=f*.8; v=Math.max(v,f*.9); } }
        for(const p of S.pulses){ const rr=(t-p.t)*cell*16, e=Math.abs(Math.hypot(cx-p.x,cy-p.y)-rr);   /* clique: onda circular */
          if(e<cell*1.6){ const f=(1-e/(cell*1.6))*(1-(t-p.t)/2.2); scale*=1-.3*f; glow+=f; v=Math.max(v,f); } }
        const show=v>.16&&m>.35; let poeira=false;
        if(!show){ if(m<.2&&hash(c,r,Math.floor(t*1.6+hh*9))<.016) poeira=true; else if(glow<.3) continue; }
        const done=m>.35&&hh<pr;
        const gi=poeira?Math.floor(hash(c,r,7)*3):Math.min(RAMP.length-1,Math.floor(Math.min(1,v+glow*.4)*RAMP.length));
        let ch=poeira?'.o:'[gi]:RAMP[gi]; if(ch===' '){ if(!done) continue; ch='.'; }
        const lvl=poeira?0:Math.min(3,Math.floor(Math.min(1,.45+v*.6+glow*.4)*4));
        const kind=poeira?'dust':done?'done':hh>.93?'pink':hh>.86?'blue':'base';
        const sw=cell*scale;
        ctx.drawImage(sprite(kind,ch,lvl),x-sw/2,y-sw/2,sw,sw);
      }
    }
    function loop(ts){ S.raf=requestAnimationFrame(loop); if(ts<S.quietUntil) return; if(!S.host.isConnected){ destroy(); return; } if(!animated()){ stop(); frame(S.last||2000); return; } if(ts-S.last<42) return; S.last=ts; frame(ts); }
    function start(){ if(S.run||!animated()||!S.visible||document.hidden) return; S.run=true; S.raf=requestAnimationFrame(loop); }
    function stop(){ S.run=false; cancelAnimationFrame(S.raf); }
    const ac=new AbortController(), sig={signal:ac.signal}; let io,ro;
    function destroy(){ stop(); ac.abort(); if(io) io.disconnect(); if(ro) ro.disconnect(); }
    S.start=start; S.stop=stop; S.destroy=destroy;
    const rect=()=>S.host.getBoundingClientRect();
    host.addEventListener('pointermove',e=>{ if(!animated()) return; const r=rect(); S.mx=e.clientX-r.left; S.my=e.clientY-r.top; start(); },sig);
    host.addEventListener('pointerleave',()=>{ S.mx=S.my=-99; },sig);
    host.addEventListener('pointerdown',e=>{ if(!animated()) return; const r=rect(); S.pulses.push({x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()/1000}); start(); },sig);
    io=new IntersectionObserver(es=>{ S.visible=es[0].isIntersecting; if(S.visible) start(); else stop(); }); io.observe(host);
    /* rolando a página, o palco congela (sem custo de desenho); volta 160 ms depois de parar */
    addEventListener('scroll',()=>{ S.quietUntil=performance.now()+160; },{passive:true,signal:ac.signal});
    document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); else start(); },sig);
    /* animações ligadas/desligadas ou reduzir movimento mudam com o palco montado */
    const re=()=>{ if(animated()) start(); else { stop(); frame(S.last||2000); } };
    new MutationObserver(re).observe(root,{attributes:true,attributeFilter:['data-fx']}); if(RM.addEventListener) RM.addEventListener('change',re,sig);
    ro=new ResizeObserver(fit); ro.observe(host);
    fit(); start();
    return S;
  }

  function mount(){
    if(document.body.dataset.view!=='linhas') return;
    if(app.querySelector('.ascii-stage')) return;
    const anchor=app.querySelector('.sec-title'); if(!anchor) return;
    const all=app.querySelectorAll('.st:not(.soon)'), done=app.querySelectorAll('.st.done');
    const p=all.length?done.length/all.length:0;
    const host=document.createElement('div'); host.className='ascii-stage'; host.dataset.p=p.toFixed(3);
    if(!all.length) return;
    host.innerHTML='<canvas aria-hidden="true"></canvas><span class="ascii-cap">'+done.length+'/'+all.length+' estações concluídas</span>';
    if(!window.__asciiSeen){ window.__asciiSeen=1; host.classList.add('first'); }
    anchor.before(host);
    if(live&&live.destroy) live.destroy();
    live=build(host);
  }
  new MutationObserver(mount).observe(app,{childList:true}); /* síncrono: o palco já entra no mesmo quadro da tela (sem empurrar o conteúdo depois) */
  window.addEventListener('load',mount); mount();
})();

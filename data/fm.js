/* GERADO por tools/fm.mjs: não edite. Metadados das imagens de fórmulas (img/fm/*.svg) e o aplicador que troca ⟦tex⟧ por <img>. */
window.FM_META={};
/* Troca ⟦tex⟧ por <img> em todo texto de DATA (conteúdo das estações e da Biblioteca). */
(function(){
  var M=window.FM_META, RE=/⟦(!?)([\s\S]+?)⟧/g;
  function h(s){var x=0x811c9dc5;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0;}return ('00000000'+x.toString(16)).slice(-8);}
  function img(_,b,t){t=t.trim();var k=h((b?'B':'I')+t),m=M[k];if(!m)return t;var q=function(s){return s.replace(/"/g,'&quot;');};
    return '<img class="fm'+(b?' fm-b':'')+'" src="img/fm/'+k+'.svg" alt="'+q(m.a)+'" width="'+m.w+'ex" height="'+m.h+'ex" style="width:'+m.w+'ex;height:'+m.h+'ex;vertical-align:'+m.v+'ex" loading="lazy" decoding="async">';}
  function f(s){return s.indexOf('⟦')<0?s:s.replace(RE,img);}
  function walk(o){ if(!o||typeof o!=='object') return; for(var k in o){ var v=o[k]; if(typeof v==='string') o[k]=f(v); else if(v&&typeof v==='object') walk(v); } }
  window.FM_TEXT=f; walk(window.DATA);
})();

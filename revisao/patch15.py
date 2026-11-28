import re
p='C:/Users/User/censo-de-ouro/index.html'
s=open(p,encoding='utf8').read()
a="""  host().innerHTML=gerais.length||mods.length?`<div style="display:grid;gap:14px">"""
assert s.count(a)==1
new="""  const BF=(DATA.bib&&DATA.bib.formulas||[]).filter(f=>!so||f.mod===so);
  if(!gerais.length&&!mods.length&&BF.length){
    const ids=[...new Set(BF.map(f=>f.mod))]; const tit=id=>{const m=DATA.modules.find(x=>x.id===id); return m?`${id} · ${esc(m.title)}`:id;};
    host().innerHTML=`<div style="display:grid;gap:14px">${ids.map(id=>`<div class="panel"><div class="row" style="justify-content:space-between"><h3 style="font-size:19px;font-weight:800">${tit(id)}</h3><span>${stationBtn(id)}</span></div>${BF.filter(f=>f.mod===id).map(f=>`<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line,#3333)"><p><b>${f.nome}</b></p><p class="mono" style="font-size:1.15em;margin:6px 0">${f.f}</p><table class="tbl" style="width:100%;font-size:.92em"><tbody>${(f.sim||[]).map(r=>`<tr><td class="mono">${r[0]}</td><td>${r[1]}</td><td class="muted">${r[2]}</td></tr>`).join('')}</tbody></table><details style="margin-top:6px"><summary class="muted">erros comuns</summary>${(f.erros||[]).map(e=>`<p style="margin:6px 0"><span class="mono">${e[0]}</span><br><span class="muted">${e[1]}</span></p>`).join('')}</details></div>`).join('')}</div>`).join('')}</div>`;
    bindStations(host()); return;
  }
"""
s=s.replace(a,new+a)
b='<button class="at" data-at="ct">${atIc(\'ct\')}Contas passo a passo${window.CONTAS&&CONTAS.devidas().length?\' (\'+CONTAS.devidas().length+\' para revisar)\':\'\'}</button>'
assert s.count(b)==1
s=s.replace(b,'')
open(p,'w',encoding='utf8',newline='').write(s)
print('ok')

p='C:/Users/User/censo-de-ouro/tools/build-conteudo.mjs'
s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a[:50]; s=s.replace(a,b)
# vários extras: ID.extra.json, ID.dificil.extra.json ...
rep("""  const xf = path.join(DIR, 'extra', id + '.extra.json');
  if (fs.existsSync(xf)) { try { const x = JSON.parse(fs.readFileSync(xf, 'utf8')); c.qs = (c.qs || []).concat(x.qs || []); c.cartoes = (c.cartoes || []).concat(x.cartoes || []); c.vf = (c.vf || []).concat(x.vf || []); } catch (e) { err(id, 'extra inválido: ' + e.message); continue; } }
""","""  const xdir = path.join(DIR, 'extra');
  const xfs = fs.existsSync(xdir) ? fs.readdirSync(xdir).filter(f => f === id + '.extra.json' || (f.startsWith(id + '.') && f.endsWith('.extra.json'))).sort() : [];
  let xerr = false;
  for (const f of xfs) { try { const x = JSON.parse(fs.readFileSync(path.join(xdir, f), 'utf8')); c.qs = (c.qs || []).concat(x.qs || []); c.cartoes = (c.cartoes || []).concat(x.cartoes || []); c.vf = (c.vf || []).concat(x.vf || []); } catch (e) { err(id, f + ' inválido: ' + e.message); xerr = true; } }
  if (xerr) continue;
""")
rep("    if (!LETRAS.includes(q.ans)) err(w, 'ans deve ser A a E');","    if (!LETRAS.includes(q.ans)) err(w, 'ans deve ser A a E');\n    if (q.dif !== undefined && !['fácil', 'média', 'difícil'].includes(q.dif)) err(w, 'dif deve ser fácil, média ou difícil');\n    if (q.ordem !== undefined && q.ordem !== true) err(w, 'ordem, se existir, deve ser true (alternativas em ordem natural, sem permutar)');")
rep("    const p = permuta(q, alvo, LETRAS.indexOf(q.ans));","    const p = q.ordem ? { ...q } : permuta(q, alvo, LETRAS.indexOf(q.ans));")
rep("tag: p.tag, base: [], cmd: p.cmd,","tag: p.tag, dif: p.dif || 'média', base: [], cmd: p.cmd,")
open(p,'w',encoding='utf8').write(s)
p='C:/Users/User/censo-de-ouro/index.html'
raw=open(p,encoding='utf8',newline='').read(); crlf='\r\n' in raw; h=raw.replace('\r\n','\n')
a="const Q = Object.fromEntries(DATA.questions.map(q=>[q.id,q]));"
assert h.count(a)==1
h=h.replace(a,"/* q.hab: subitem do edital que a estação cobre (usado nas estatísticas por item e no rótulo da questão). */\nDATA.questions.forEach(q=>{ if(!q.hab){ const e=(DATA.edital||[]).flatMap(i=>i.sub).find(s=>s.mods&&s.mods.includes(q.mod)); q.hab=e?e.id:'—'; } });\n"+a)
open(p,'w',encoding='utf8',newline='').write(h.replace('\n','\r\n') if crlf else h)
p='C:/Users/User/censo-de-ouro/data/biblioteca.js'
b=open(p,encoding='utf8').read()
import re
print(re.findall(r"s\('(?:Mat I|Mat II|Mat V|Port I|Port II|CT\d?[^']*)'[^\n]*",b)[:12])

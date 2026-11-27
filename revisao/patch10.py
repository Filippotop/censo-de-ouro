p='C:/Users/User/censo-de-ouro/tools/build-conteudo.mjs'
s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
rep("  for (const f of xfs) { try { const x = JSON.parse(fs.readFileSync(path.join(xdir, f), 'utf8')); c.qs = (c.qs || []).concat(x.qs || []);",
"""  (c.qs || []).forEach(q => { if (q.dif === undefined) q.dif = 'fácil'; });
  for (const f of xfs) { try { const x = JSON.parse(fs.readFileSync(path.join(xdir, f), 'utf8'));
    /* dificuldade: extras comuns vêm em ordem crescente (4 fáceis, 5 médias, o resto difíceis); arquivos .dificil. são difíceis por padrão */
    (x.qs || []).forEach((q, i) => { if (q.dif === undefined) q.dif = f.includes('.dificil.') ? 'difícil' : (i < 4 ? 'fácil' : i < 9 ? 'média' : 'difícil'); });
    c.qs = (c.qs || []).concat(x.qs || []);""")
rep("    if (q.ordem !== undefined","    if (q.base !== undefined && (!Array.isArray(q.base) || q.base.some(b => !txt(b)))) err(w, 'base deve ser uma lista de parágrafos (texto-base)');\n    if (q.ordem !== undefined")
rep("dif: p.dif || 'média', base: [],","dif: p.dif || 'média', base: p.base || [],")
open(p,'w',encoding='utf8').write(s)

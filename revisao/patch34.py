p='tests/vies.test.mjs'; s=open(p,encoding='utf8').read()
a="  const pl = Math.round(100 * longa / n), pcurta"
assert a in s
# razão certa / média das erradas
s=s.replace("  let n = 0, longa = 0, curta = 0, nErr","  let n = 0, longa = 0, curta = 0, fora = 0, nErr")
a2="      ne++; if (L.every("
assert a2 in s
s=s.replace(a2,"      { const med = (L.reduce((x, y) => x + y, 0) - L[i]) / 4, r = L[i] / med; if (r > 1.4 || r < 0.65) { fora++; foraLista.push(`${id} pos${ne}: certa=${L[i]} car., média das erradas=${Math.round(med)}`); } }\n"+a2)
s=s.replace("const erros = [], rel = [];","const erros = [], rel = [], foraLista = [];")
a3="  rel.push(`== ${area}: certa mais longa"
assert a3 in s
s=s.replace(a3,"  const pf = +(100 * fora / n).toFixed(1); rel.push(`== ${area}: certa fora de 0,65x a 1,4x da média das erradas em ${pf}% (limite 6%)`);\n  if (pf > 6) erros.push(`${area}: a certa tem tamanho muito diferente do das erradas em ${pf}% das questões (limite 6%): ${foraLista.filter(x => x.startsWith(area)).slice(0, 6).join('; ')}`);\n"+a3)
open(p,'w',encoding='utf8').write(s)

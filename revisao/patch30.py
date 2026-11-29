p='tests/vies.test.mjs'; s=open(p,encoding='utf8').read()
a="""      ne++; if (L[i] === Math.max(...L) && L.filter(x => x === L[i]).length === 1) le++;"""
assert a in s
s=s.replace(a,"""      ne++; if (!L.some(x => x > L[i])) le++; if (!L.some(x => x < L[i])) sh++;""")
s=s.replace("    let ne = 0, le = 0;","    let ne = 0, le = 0, sh = 0;")
s=s.replace("  let n = 0, longa = 0, nErr","  let n = 0, longa = 0, curta = 0, nErr")
s=s.replace("    n += ne; longa += le;","    n += ne; longa += le; curta += sh;")
a="""    const p = ne ? Math.round(100 * le / ne) : 0; rel.push(`${id}: certa mais longa ${le}/${ne} = ${p}%`);
    if (p > 40) erros.push(`${id}: a certa é a mais longa em ${p}% (limite 40%)`);"""
assert a in s
s=s.replace(a,"""    const p = ne ? Math.round(100 * le / ne) : 0, ps = ne ? Math.round(100 * sh / ne) : 0; rel.push(`${id}: certa mais longa ${le}/${ne} = ${p}%, mais curta ${ps}%`);
    if (p > 40) erros.push(`${id}: a certa é a mais longa em ${p}% (limite 40%)`);
    if (ps > 40) erros.push(`${id}: a certa é a mais curta em ${ps}% (limite 40%)`);""")
a="""  const pl = Math.round(100 * longa / n), pe"""
assert a in s
s=s.replace(a,"""  const pl = Math.round(100 * longa / n), pcurta = Math.round(100 * curta / n), pe""")
s=s.replace("rel.push(`== ${area}: certa mais longa ${pl}% (limite 30%);","rel.push(`== ${area}: certa mais longa ${pl}% e mais curta ${pcurta}% (cada uma entre 12% e 30%; acaso 20%);")
a="""  if (pl > 30) erros.push(`${area}: a certa é a mais longa em ${pl}% das questões (limite 30%; acaso 20%)`);"""
assert a in s
s=s.replace(a,a+"""
  if (pl < 12) erros.push(`${area}: a certa é a mais longa em só ${pl}% (mínimo 12%): "descarte a mais longa" virou pista`);
  if (pcurta > 30) erros.push(`${area}: a certa é a mais curta em ${pcurta}% (máximo 30%): "escolha a mais curta" virou pista`);
  if (pcurta < 12) erros.push(`${area}: a certa é a mais curta em só ${pcurta}% (mínimo 12%): "descarte a mais curta" virou pista`);""")
s=s.replace("1. A certa NÃO pode ser a mais longa mais vezes do que o acaso permite: <= 30% por área e <= 40% por estação (acaso = 20%).","1. Tamanho da certa sem pista nos DOIS sentidos: a mais longa e a mais curta, cada uma entre 12% e 30% por área e <= 40% por estação (acaso = 20%). Corrigir só um lado cria a pista inversa.")
open(p,'w',encoding='utf8').write(s)

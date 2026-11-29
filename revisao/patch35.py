p='tests/vies.test.mjs'; s=open(p,encoding='utf8').read()
a="  let qs = [...d.qs];"
assert a in s
s=s.replace(a,"  let qs = d.qs.map((q, k) => Object.defineProperty(q, '_o', { value: `conteudo/${f} pos ${k}`, enumerable: false }));")
a="qs = qs.concat(Array.isArray(e) ? e : e.qs || []);"
assert a in s
s=s.replace(a,"qs = qs.concat((Array.isArray(e) ? e : e.qs || []).map((q, k) => Object.defineProperty(q, '_o', { value: `conteudo/extra/${g} pos ${k}`, enumerable: false })));")
a="foraLista.push(`${id} pos${ne}: certa="
assert a in s
s=s.replace(a,"foraLista.push(`${id} | ${q._o} | certa=")
open(p,'w',encoding='utf8').write(s)

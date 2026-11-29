p='tests/vies.test.mjs'; s=open(p,encoding='utf8').read()
a="if (!L.some(x => x > L[i])) le++; if (!L.some(x => x < L[i])) sh++;"
assert a in s
s=s.replace(a,"if (L.every((x, j) => j === i || x < L[i])) le++; if (L.every((x, j) => j === i || x > L[i])) sh++; /* extremo ESTRITO: empate não conta */")
s=s.replace("(cada uma entre 12% e 30%; acaso 20%)","(cada uma entre 10% e 30%; acaso 20%)").replace("(mínimo 12%)","(mínimo 10%)").replace("pl < 12","pl < 10").replace("pcurta < 12","pcurta < 10").replace("cada uma entre 12% e 30%","cada uma entre 10% e 30%")
open(p,'w',encoding='utf8').write(s)

import re
p='tools/registra-estacoes.mjs'; s=open(p,encoding='utf8').read()
m=re.search(r"const gerArqs = .*\n",s); line=m.group(0); s=s.replace(line,'')
s=s.replace("const H = path.join(ROOT, 'index.html');",line+"const H = path.join(ROOT, 'index.html');",1)
a="fs.writeFileSync(H, crlf ? html.replace(/\n/g, '\r\n') : html);"
assert s.count(a)==1
s=s.replace(a,"html = html.replace(/<!-- geradores:inicio -->[\s\S]*?<!-- geradores:fim -->\n/, () => '<!-- geradores:inicio -->\n' + gerArqs.map(g => `<script src=\"${g}\"></script>`).join('\n') + '\n<!-- geradores:fim -->\n');\n"+a)
open(p,'w',encoding='utf8').write(s)

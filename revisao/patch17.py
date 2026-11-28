import re,os,glob
R='C:/Users/User/censo-de-ouro/'
def rw(p,f):
    s=open(R+p,encoding='utf8',newline='').read(); n=f(s); assert n!=s,p; open(R+p,'w',encoding='utf8',newline='').write(n)
# registra: svgs e fm.js no shell do SW
rw('tools/registra-estacoes.mjs',lambda s:s.replace(
"const lista = JSON.parse(m[1]).filter(f => !/^data\\/(estacoes\\/|peso\\.js|plano\\.js)/.test(f)).concat(arquivos).sort();",
"const fmDir = path.join(ROOT, 'img', 'fm');\nconst fmArqs = [...(fs.existsSync(path.join(ROOT, 'data', 'fm.js')) ? ['data/fm.js'] : []), ...(fs.existsSync(fmDir) ? fs.readdirSync(fmDir).filter(f => f.endsWith('.svg')).map(f => 'img/fm/' + f) : [])];\nconst lista = JSON.parse(m[1]).filter(f => !/^data\\/(estacoes\\/|peso\\.js|plano\\.js|fm\\.js)|^img\\/fm\\//.test(f)).concat(arquivos, fmArqs).sort();"))
# index.html: script do aplicador depois da biblioteca
rw('index.html',lambda s:s.replace('<script src="data/biblioteca.js"></script>\n','<script src="data/biblioteca.js"></script>\n<script src="data/fm.js"></script>\n',1))
# css
css="""
/* Fórmulas e contas em imagem (img/fm, gerado por tools/fm.mjs). As imagens são pretas: no tema escuro invertem. */
.fm{display:inline-block;max-width:100%;vertical-align:middle}
.fm-b{display:block;margin:10px 0;max-width:100%}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .fm{filter:invert(1)}}
:root[data-theme="dark"] .fm{filter:invert(1)}
"""
rw('css/estacao.css',lambda s:s.rstrip('\n')+'\n'+css)
# package.json
rw('package.json',lambda s:s.replace('node tools/build-conteudo.mjs --check &&','node tools/build-conteudo.mjs --check && node tools/fm.mjs --check &&'))
# alt: setas
rw('tools/fm.mjs',lambda s:s.replace(".replace(/\\\\pi/g, 'π')",".replace(/\\\\(Right|right|long)arrow/g, '→').replace(/\\\\pi/g, 'π')"))
print('ok')

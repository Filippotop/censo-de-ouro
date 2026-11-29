p='revisao/mkbrief_rebal.py'; s=open(p,encoding='utf8').read()
i=s.index("    need_long = max(0, t_long - lo)"); j=s.index("    lista = '\n'.join")
new='''    need_long = max(0, t_long - lo)            # quantas devem virar a MAIS LONGA (saem de 2º/3º lugar)
    need_unshort = max(0, sh - t_short)         # quantas das mais curtas devem subir para o meio
    sel = []
    # a certa em 2º lugar vira a mais longa com o menor esforço; depois as em 3º
    cand = sorted(others, key=lambda o: o[3])[:]
    cand = [o for o in cand if o[3] in (2, 3)]
    sel += [(a, b, c, 'MAIS LONGA') for a, b, c, d in cand[:need_long]]
    sel += [(a, b, c, 'NO MEIO') for a, b, c, d in shortest[:need_unshort]]
'''
s=s[:i]+new+s[j:]
s=s.replace("B{91 + I}-REBAL","B{91 + I}-REBAL")
open(p,'w',encoding='utf8').write(s)

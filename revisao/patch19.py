import json
R='C:/Users/User/censo-de-ouro/conteudo/'
C={}
def L(f):
    if f not in C: C[f]=json.load(open(R+f,encoding='utf8',newline=''))
    return C[f]
def setp(f,path,text):
    o=L(f)
    for k in path[:-1]: o=o[k]
    o[path[-1]]=text
def rep(f,path,old,new):
    o=L(f)
    for k in path[:-1]: o=o[k]
    assert o[path[-1]].count(old)==1,(f,path,old[:50])
    o[path[-1]]=o[path[-1]].replace(old,new)
setp('extra/MT5.dificil.extra.json',['qs',2,'ex','C'],r'Correto: ⟦2\text{ cm} \times 25.000 = 50.000\text{ cm} = 500\text{ m}⟧ e ⟦3\text{ cm} \times 25.000 = 75.000\text{ cm} = 750\text{ m}⟧; ⟦500 \times 750 = 375.000\text{ m}^2 = 37{,}5\text{ ha}⟧.')
setp('extra/MT6.dificil.extra.json',['qs',5,'ex','B'],r'R$ 12,70 resulta de um erro de soma: o total correto é ⟦12{,}50 + 15{,}00 + 9{,}80 + 13{,}70 = 51{,}00⟧ reais, e não R$ 50,80, que dá ⟦50{,}80 \div 4 = 12{,}70⟧.')
setp('MT3.json',['qs',3,'ex','B'],r'2.435 m divide 850 por 10 antes de somar (⟦850 \div 10 = 85⟧): ⟦2.350 + 85 = 2.435⟧ m.')
setp('MT2.json',['qs',4,'ex','D'],r'Correto: ⟦20\% \text{ de } 1\,800 = 360⟧ vazios; ocupados ⟦1\,800 - 360 = 1\,440⟧; ⟦\frac{1}{3} \text{ de } 1\,440 = 480⟧ recusaram; aceitaram ⟦1\,440 - 480 = 960⟧.')
setp('MT2.json',['qs',11,'ex','B'],r'33,3% inverte a razão: ocupados ÷ desocupados, ⟦1\,250 \div 3\,750 \approx 33{,}3\%⟧.')
setp('MT3.json',['qs',6,'ex','A'],r'0,9 L converte o tanque para m³ (⟦1.500\text{ L} = 1{,}5\text{ m}^3⟧) e faz ⟦2{,}4 - 1{,}5 = 0{,}9⟧. Mas esse 0,9 está em m³ e foi marcado como litros: ⟦0{,}9\text{ m}^3 = 900\text{ L}⟧.')
setp('MT3.json',['qs',6,'ex','B'],r'Correta: ⟦1\text{ m}^3 = 1.000\text{ L}⟧, então ⟦2{,}4\text{ m}^3 = 2.400\text{ L}⟧; ⟦2.400 - 1.500 = 900\text{ L}⟧.')
rep('MT6.json',['html'],r'⟦24 \times 0{,}35 = 24 \times 35 = 840\text{ centavos}⟧ = ⟦\text{R\$ }8{,}40⟧',r'em ⟦24 \times 0{,}35⟧, calcule ⟦24 \times 35 = 840⟧ centavos, ou seja, ⟦\text{R\$ }8{,}40⟧')
setp('MT6.json',['qs',13,'ex','E'],r'5h00min soma 2h15min de deslocamento com 2h45min de entrevistas (⟦2\text{h}15 + 2\text{h}45 = 5\text{h}00⟧), valor de entrevistas que o enunciado não tem: são 1h50min.')
setp('MT4.json',['qs',10,'ex','A'],r'600 m² usa ⟦1\text{ ha} = 1.000\text{ m}^2⟧: ⟦0{,}6\text{ ha} \times 1.000 = 600\text{ m}^2⟧. Um hectare tem 10.000 m².')
setp('MT6.json',['qs',0,'ex','D'],r'300 é a metade de 600 (⟦\frac{1}{2} \times 600 = 300⟧), fração que o enunciado não usa.')
setp('MT6.json',['qs',4,'ex','C'],r'12 é ⟦\text{MMC}(4, 6) = 12⟧, de outros ciclos, 4 e 6, que não aparecem no enunciado.')
setp('MT6.json',['qs',4,'ex','D'],r'15 é a soma ⟦6 + 9 = 15⟧, operação que não trata da coincidência das voltas.')
setp('MT6.json',['qs',5,'ex','B'],r'120 é um sexto de 720 (⟦\frac{1}{6} \times 720 = 120⟧), fração que o enunciado não usa.')
setp('MT6.json',['qs',5,'ex','C'],r'210 é a metade de 420 (⟦\frac{1}{2} \times 420 = 210⟧), e não a quarta parte do que faltava.')
for f,d in C.items():
    raw=open(R+f,encoding='utf8',newline='').read(); crlf='\r\n' in raw
    s=json.dumps(d,ensure_ascii=False,indent=1)
    open(R+f,'w',encoding='utf8',newline='').write((s.replace('\n','\r\n') if crlf else s)+('\r\n' if crlf else '\n'))
print('ok',len(C))

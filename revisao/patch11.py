import json
D='C:/Users/User/censo-de-ouro/conteudo/extra/'
C={}
def Q(i,n):
    if i not in C: C[i]=json.load(open(D+i+'.dificil.extra.json',encoding='utf8'))
    return C[i]['qs'][n-1]
def ex(i,n,L,t): Q(i,n)['ex']['ABCDE'.index(L)and L or L]=t
# MT4
q=Q('MT4',4); q['cmd']='Uma sala retangular de 4 m por 5 m será coberta com placas quadradas de 40 cm de lado. Sem considerar perdas, quantas placas são necessárias?'
q['ex']['E']='1.250 placas usa 2.000.000 cm² como área da sala: multiplicou 20 m² por 100.000 em vez de 10.000. O certo é 200.000 cm².'
q['ex']['C']='100 placas usa 0,2 m² por placa (0,4 × 0,5), como se a placa tivesse 40 cm por 50 cm.'
Q('MT4',5)['ex']['D']='42 m² é o dobro da área correta (2 × 21): a faixa foi contada duas vezes.'
# MT5 q3: gabarito é C (37,5 ha)
q=Q('MT5',3); old=dict(q['ex'])
q['ans']='C'
q['ex']['B']='3,75 ha divide 375.000 m² por 100.000; 1 hectare são 10.000 m².'
q['ex']['C']=old['B']
q['ex']['D']=old['C']
q['ex']['E']=old['D']
q['traps']={'A':'unidade','B':'unidade','D':'formula','E':'unidade'}
# MT5 q1 D
q=Q('MT5',1); q['alts'][3]='23,8%'; q['ex']['D']='23,8% divide 125 por 525 (400 + 125): soma a agricultura familiar ao total de 2023 em vez de aplicar o crescimento de 25%.'
# MT5 q4
q=Q('MT5',4); q['alts']=['30','120','240','480','720']; q['ans']='C'
q['ex']={'A':'30 é a diferença em pontos percentuais (60 − 30). Falta aplicar 30% sobre 800.','B':'120 é a metade da diferença correta (240 ÷ 2), como se a diferença fosse dividida ao meio sem motivo.','C':'Correto: lavoura = 60% de 800 = 480; pecuária = 30% de 800 = 240; 480 − 240 = 240.','D':'480 é só a lavoura. A pergunta pede a diferença entre lavoura e pecuária, e não o número da lavoura.','E':'720 soma lavoura e pecuária (480 + 240) em vez de subtrair.'}
q['traps']={'A':'formula','B':'formula','D':'detalhe','E':'formula'}
# MT6
Q('MT6',4)['ex']['C']='6 caixas por kit corresponde a 6 kits (com 8 pacotes cada). 6 é um divisor comum, mas não o maior; o MDC é 12.'
Q('MT6',5)['ex']['E']='21h30 soma 14 horas (840 min), que não é múltiplo comum de 80 e 90; o MMC é 720 min = 12 h.'
Q('MT6',8)['ex']['C']='R$ 11,20 usa R$ 3,80 para os dois sucos (15,00 + 3,80 = 18,80) em vez de R$ 4,80.'
q=Q('MT6',1); i=q['alts'].index('1h10min'); q['alts'][i]='1h30min'
q['ex']['A']='1h30min são 90 minutos: dividiu os 1.500 litros por 15 e leu 100 minutos como 1h30, como se 1 hora tivesse 100 minutos.'
for i,c in C.items(): open(D+i+'.dificil.extra.json','w',encoding='utf8').write(json.dumps(c,ensure_ascii=False,indent=1)+'\n')
print('ok')

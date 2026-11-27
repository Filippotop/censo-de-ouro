import json,re,sys
D='C:/Users/User/censo-de-ouro/conteudo/'
C={}; LOG=[]
def F(i,x):
    k=(i,x)
    if k not in C: C[k]=json.load(open(D+('extra/'+i+'.extra.json' if x else i+'.json'),encoding='utf8'))
    return C[k]
def Q(i,x,n): return F(i,x)['qs'][n-1]
def tag(i,x,n): return f'{i}{"x" if x else ""} q{n}'
def ex(i,x,n,L,t):
    q=Q(i,x,n); LOG.append(f'{tag(i,x,n)} ex{L}: {q["ex"][L][:70]!r}'); q['ex'][L]=t
def alt(i,x,n,L,t):
    q=Q(i,x,n); k='ABCDE'.index(L); LOG.append(f'{tag(i,x,n)} alt{L}: {q["alts"][k][:70]!r}'); q['alts'][k]=t
def cmdadd(i,x,n,t):
    q=Q(i,x,n); q['cmd']=q['cmd'].rstrip()+' '+t
def rep(i,x,n,old,new):
    q=Q(i,x,n); c=0
    def r(s):
        nonlocal c
        if isinstance(s,str) and old in s: c+=s.count(old); return s.replace(old,new)
        return s
    q['cmd']=r(q['cmd']); q['alts']=[r(a) for a in q['alts']]; q['ex']={k:r(v) for k,v in q['ex'].items()}
    if 'base' in q: q['base']=[r(b) for b in q['base']]
    if c==0: LOG.append(f'!!! rep falhou {tag(i,x,n)}: {old}')
def whole(i,x,old,new):
    f=F(i,x); s=json.dumps(f,ensure_ascii=False)
    if s.count(json.dumps(old,ensure_ascii=False)[1:-1])!=1: LOG.append(f'!!! whole falhou {i}: {old[:50]}'); return
    C[(i,x)]=json.loads(s.replace(json.dumps(old,ensure_ascii=False)[1:-1],json.dumps(new,ensure_ascii=False)[1:-1]))
def setq(i,x,n,alts,ans,exs,traps=None):
    q=Q(i,x,n); q['alts']=alts; q['ans']=ans; q['ex']=dict(zip('ABCDE',exs))
    if traps is not None: q['traps']=traps
# ===== CT1
alt('CT1',0,3,'D','Relativo às atividades de cultivo de lavouras e de criação de gado em pastagens, sem relação com o meio aquático.')
ex('CT1',0,3,'D','Descreve só lavoura e pecuária em terra; a criação de peixes em tanques é aquícola (p. 7).')
ex('CT1',0,3,'B',"Inventa a exigência de 'terra firme sem contato com a água'; a apostila define agropecuário apenas como produção vegetal e criação de animais (p. 7).")
ex('CT1',0,5,'D','Inclui a II, falsa (o censo seguinte a 1990 foi em 1996, e não em 1995), e a III, falsa (1996 é do século XX; os do século XXI foram 2007 e 2017) (p. 8).')
ex('CT1',1,1,'D','Recurso de apoio à coleta (p. 21), e não a definição de pesquisa censitária (p. 6).')
# ===== CT2
ex('CT2',0,4,'D','Correto: não é atribuição do recenseador. A apostila dá ao ACR "monitorar a cobertura e cronograma" e ao ACS "controlar o cronograma da coleta" (p. 16 e 17).')
cmdadd('CT2',0,7,'Segundo a apostila, o que ele deve fazer?')
alt('CT2',0,11,'D','Cerca de 38 mil profissionais temporários, contratados em 2027 por meio de processos seletivos simplificados.')
# ===== CT3
alt('CT3',0,2,'D','Dois quilômetros, pois os 2 cm devem ser multiplicados por 100.000, como se a escala fosse 1:100.000.')
cmdadd('CT3',0,7,'Qual é essa distância?')
alt('CT3',0,14,'E','O acesso ao setor é feito por via aérea, e o recenseador deve aguardar transporte em helicóptero fornecido pela FUNAI.')
ex('CT3',0,14,'E','A restrição citada é fluvial, e não aérea; a apostila não menciona FUNAI nesse item (p. 31).')
cmdadd('CT3',1,4,'Qual exemplo é esse?')
F('CT3',1)['vf'][1]['s']='A apostila não admite estimar distâncias medindo com os dedos sobre a escala gráfica.'
# ===== CT4
Q('CT4',0,3)['tag']='Subdistritos'
alt('CT4',1,3,'C','Ministério da Educação (MEC), que seleciona intérpretes entre professores das escolas indígenas.')
ex('CT4',1,3,'C','O MEC não é citado; o apoio à indicação é da FUNAI e da SESAI (p. 42).')
# ===== CT5
alt('CT5',1,7,'C','Estrada Buriti, usada para identificar a via de acesso comum às unidades do prédio.')
alt('CT5',1,7,'B','Gleba, citada pela apostila ao lado de lote, casa e fundos.')
alt('CT5',0,3,'E','Ponto de referência, descrevendo um ponto fixo e estável, como “ao lado da igreja” ou “próximo à caixa d’água”.')
alt('CT5',0,6,'C','A uma localidade, a um logradouro, a um trecho do logradouro ou, em casos muito particulares, a uma única edificação.')
# ===== CT6
ex('CT6',1,7,'B','Indica só a II, mas a III também é verdadeira, e deixá-la de fora torna a resposta incompleta (p. 53).')
ex('CT6',1,7,'A','Indica só a I, que é falsa: a apostila manda registrar os efetivos, as culturas e os produtos (p. 53).')
alt('CT6',0,9,'C','Oferece aos visitantes, além da pesca, restaurante e área de lazer, mesmo sem criação de peixes.')
ex('CT6',0,9,'C','Estrutura de lazer não caracteriza o estabelecimento; o que conta é a criação e engorda de peixes (p. 56).')
ex('CT6',0,13,'E','Correto: as três são verdadeiras; atividade sem área própria, coleta em matas e produtor que já não estava nas terras arrendadas na data de referência são casos do conceito (p. 57).')
ex('CT6',1,10,'D','Venda em grande volume ao mercado externo, sem uso na alimentação da casa, não é subsistência (p. 53).')
Q('CT6',1,12)['src']='apostila p. 51 e 56'
Q('CT6',0,8)['src']='apostila p. 53 a 55'
ex('CT6',0,8,'E','Inclui a II e a III, que são falsas (p. 54 e 55).')
ex('CT6',1,8,'E','Inclui a II e a III, que são falsas (p. 51 e 55).')
# ===== CT7
alt('CT7',0,4,'D','No setor 2, registrando só os 10 ha desse setor, e os 80 ha do setor 1 em outro questionário.')
ex('CT7',0,4,'D','Errado: o estabelecimento é um só e é recenseado inteiro no setor da sede; a parte do setor 1 não vira outro questionário (p. 61).')
alt('CT7',0,9,'A','Somam-se só as áreas de 22 ha e 12 ha do município X, o que dá 34 ha no total do estabelecimento.')
ex('CT7',0,11,'B',Q('CT7',0,11)['ex']['B'].replace('p. 64','p. 65'))
ex('CT7',0,16,'C',Q('CT7',0,16)['ex']['C'].replace('p. 67','p. 59'))
# ===== CT8
ex('CT8',0,2,'A','Somar as medidas do mapa sem multiplicar pelo fator 50.000 da escala dá um valor sem sentido no terreno (p. 24).')
ex('CT8',0,4,'D','Deixa de fora a I, que é verdadeira, e inclui a II e a III, falsas: a II fere o sigilo e a III é uso redundante (p. 47).')
# ===== PT1
ex('PT1',1,2,'E','"Isso" retoma o acompanhamento do administrador, que mostrou os galpões e os registros, o que facilitou o trabalho.')
ex('PT1',1,2,'B','O texto não fala em escolha de registros; quem os mostrou foi o administrador.')
alt('PT1',0,2,'E','provar à moradora que os golpes da região são comuns e que todos os vizinhos já foram enganados.')
alt('PT1',0,11,'E','O recenseador anotou o peso da saca e o preço do quilo na mesma folha.')
ex('PT1',0,11,'E','Peso e preço não têm o mesmo som nem a mesma grafia; não são homófonos.')
alt('PT1',1,4,'D','Assim que o supervisor deu o sinal, o recenseador começou as visitas do setor.')
# ===== PT2
alt('PT2',0,1,'D','O morador respondeu às perguntas e o recenseador anotou tudo com cuidado.')
Q('PT2',0,1)['cmd']='Assinale a alternativa em que a pontuação está INCORRETA.'
Q('PT2',0,6)['cmd']='Assinale a alternativa em que a palavra destacada indica corretamente tempo passado.'
ex('PT2',1,5,'A','Está errada: aos é a + os, com artigo masculino; normas é feminino e pede às.')
alt('PT2',1,12,'C','Devem haver alguns erros no cadastro da área, por isso a conferência é feita duas vezes.')
ex('PT2',1,12,'C','Está errada: haver no sentido de existir é impessoal e passa a impessoalidade ao auxiliar; o certo é deve haver alguns erros.')
whole('PT2',0,'Saiu e não disse por quê.”.','Saiu e não disse por quê.”')
# ===== PT3
alt('PT3',0,9,'C','Chegou à fazenda, depois do almoço, os mapas e um formulário que a supervisora separou.')
ex('PT3',0,9,'C','O núcleo mais próximo, os mapas, é plural; o verbo deveria ser chegaram.')
alt('PT3',0,11,'A','pronome pessoal oblíquo átono, que retoma “o crachá e os documentos” e funciona como objeto direto do verbo “guardou”.')
ex('PT3',0,11,'A','Os retoma o crachá e os documentos, objeto direto de guardou: é pronome oblíquo átono.')
rep('PT3',0,11,'formulários','documentos')
ex('PT3',1,10,'A','Integrante introduz oração que completa um termo e não retoma antecedente; aqui que retoma “a casa”.')
whole('PT3',0,'Quando um adjetivo se refere a dois substantivos de gêneros diferentes, vai ao masculino plural: “a casa e o terreno estavam anotados”.','Quando um adjetivo predicativo se refere a dois substantivos de gêneros diferentes, vai ao masculino plural: “a casa e o terreno estavam anotados”. Anteposto, o adjetivo concorda com o mais próximo: “velhas casas e terrenos”.')
# ===== PT4
ex('PT4',0,8,'C','Está errada: que não admite artigo, por isso não há crase; o correto seria a que (ou à qual).')
# ===== PT5
alt('PT5',0,10,'A','Aviso de visita: por que a coleta no campo exige mais tempo.')
alt('PT5',0,1,'B','A preparação antes da visita tem a mesma importância da entrevista, porque sem ela a visita pode ser adiada.')
whole('PT5',0,'Mais da metade das questões de Língua Portuguesa pede que você entenda o que o texto diz, o que ele sugere e por que foi escrito de determinada forma.','<span class="confira">Mais da metade das questões de Língua Portuguesa pede que você entenda o que o texto diz, o que ele sugere e por que foi escrito de determinada forma.</span>')
# ===== MT1
ex('MT1',0,7,'B','8 ignora os parênteses: 20 − 2 × 3 − 8 + 6 ÷ 3 = 20 − 6 − 8 + 2 = 8.')
ex('MT1',1,5,'E','105 é o total já recenseado (90 + 15), e não o que falta.')
ex('MT1',1,9,'E','540 é o total já recenseado (240 + 300), e não o que falta.')
rep('MT1',1,1,'2/5 do que restava','1/5 do que restava')
setq('MT1',1,1,['96','180','240','300','384'],'C',['96 é 1/5 de 480, aplicado ao total e não ao que restou depois da primeira semana.','180 é o que foi recenseado na primeira semana, e não o que falta.','Correto: 3/8 de 480 = 180, e restam 300. 1/5 de 300 = 60; faltam 300 − 60 = 240.','300 é o que restou depois da primeira semana; esquece a segunda.','384 é 480 − 96: tira só a segunda etapa do total e esquece a primeira.'],{'A':'formula','B':'detalhe','D':'detalhe','E':'formula'})
# ===== MT2
ex('MT2',0,13,'C','450 é 90 × 5: trata as 90 entrevistas do grupo como se fossem de cada recenseador e ainda esquece os 4 dias.')
ex('MT2',1,1,'E','18 000 m divide 180 000 cm por 10 em vez de 100 e ainda esquece de tomar 2/3.')
setq('MT2',1,4,['25%','37,5%','62,5%','75%','87,5%'],'D',['25% é 120 ÷ 480: lê só a segunda semana, e como 1/4 do total, sem somar a primeira.','37,5% é só a primeira semana: 3/8 de 480 = 180, sem somar a segunda.','62,5% soma 3/8 e 1/4 do total, tratando os 180 da segunda semana como 120.','Correto: 3/8 de 480 = 180 na primeira semana; mais 180 na segunda dá 360; 360 ÷ 480 = 75%.','87,5% soma 3/8 com 180 ÷ 360: compara a segunda semana com o que já foi feito, e não com o total previsto.'],{'A':'detalhe','B':'detalhe','C':'formula','E':'formula'})
# ===== MT3
ex('MT3',0,10,'C','Usa o fator 1.000, que é o das unidades de volume (m³, dm³, cm³), e não o de comprimento. Entre unidades vizinhas de comprimento o fator é 10, e 1 decâmetro vale 10 metros.')
ex('MT3',0,7,'A','0,9 L converte o tanque para m³ (1.500 L = 1,5 m³) e faz 2,4 − 1,5 = 0,9. Mas esse 0,9 está em m³ e foi marcado como litros: 0,9 m³ = 900 L.')
ex('MT3',1,11,'D','44 ignora as constantes −4 e +8 na soma: 4x = 96, x = 24, e o 2º dia daria 2 × 24 − 4 = 44.')
Q('MT3',0,2)['src']='Anexo III do edital, Matemática IV (equações do 1º grau)'
setq('MT3',0,14,['8','9,6','12','21','48'],'C',['8 soma as duas vazões (25 + 5 = 30) em vez de subtrair a saída: 240 ÷ 30 = 8.','9,6 ignora o cano: divide 240 litros pela vazão da bomba, 25 L por minuto, sem descontar a saída.','Correta: a variação líquida é 25 − 5 = 20 litros por minuto. Então 180 + 20m = 420, 20m = 240 e m = 12 minutos. Confere: 180 + 20 × 12 = 420.','21 parte de zero e não do volume inicial: 420 ÷ 20.','48 divide os 240 L pela vazão do cano, 5 L/min, e ignora a bomba.'],{'A':'formula','B':'detalhe','D':'detalhe','E':'formula'})
f=F('MT3',0)
for v in f['vf']:
    if v['s']=='O litro é uma unidade de volume.': v['why']='O litro mede volume (capacidade); 1 litro equivale a 1 dm³.'
# ===== MT4
ex('MT4',0,13,'A','1.800 litros multiplica 18 m³ por 100 em vez de por 1.000: erro de unidade.')
ex('MT4',0,13,'E','180.000 litros multiplica 18 m³ por 10.000 em vez de por 1.000: erro de unidade.')
ex('MT4',1,10,'A','4.800 litros multiplica 48 m³ por 100 em vez de por 1.000: erro de unidade.')
ex('MT4',0,11,'A','600 m² usa 1 hectare = 1.000 m²: 0,6 ha × 1.000. Um hectare tem 10.000 m².')
ex('MT4',0,11,'B','1.200 m² usa 1 hectare = 1.000 m² e ainda esquece de tomar a metade.')
ex('MT4',0,11,'E','60.000 m² usa 1 hectare = 100.000 m²: 0,6 × 100.000.')
ex('MT4',1,5,'C','20 m² usa só a base maior, como se fosse um triângulo: 10 × 4 ÷ 2.')
setq('MT4',0,6,['7,5 m²','8,5 m²','9 m²','10 m²','11,5 m²'],'B',['7,5 m² desconta uma faixa de 1 m em toda a altura da parede (1 × 2,5 = 2,5 m²), e não só a janela.','Correta: parede = 4 × 2,5 = 10 m²; janela = 1 × 1,5 = 1,5 m²; pintada = 10 − 1,5 = 8,5 m².','9 m² desconta só a largura da janela (1 m) da parede, e não a área dela.','10 m² é a parede inteira. Não desconta a janela, que não é pintada.','11,5 m² soma a janela à parede, em vez de subtraí-la.'],{'A':'formula','C':'detalhe','D':'detalhe','E':'oposto'})
setq('MT4',0,8,['2 m³','3 m³','6 m³','8 m³','12 m³'],'C',['2 m³ toma um quarto em vez de três quartos: 8 ÷ 4.','3 m³ usa só duas arestas: 2 × 2 × 0,75, como se o depósito fosse uma área.','Correta: volume do cubo = 2 × 2 × 2 = 8 m³; três quartos de 8 m³ dão 6 m³.','8 m³ é o volume total do depósito. Não considera que ele está cheio só até três quartos.','12 m³ multiplica o volume por 1,5, em vez de por 0,75: troca a fração pelo número errado.'],{'A':'formula','B':'formula','D':'detalhe','E':'formula'})
rep('MT4',1,2,'Um quadrado de lote tem 7 m de lado','Um lote quadrado tem 7 m de lado')
# ===== MT5
alt('MT5',1,3,'E','25.800 m'); ex('MT5',1,3,'E','25.800 m usa 1 km = 10.000 m: 2,5 × 10.000 + 800.')
Q('MT5',0,2)['cmd']='Quatro municípios de uma região têm, nesta ordem, 120, 80, 250 e 150 estabelecimentos agropecuários. Qual é a média de estabelecimentos por município nessa região?'
F('MT5',0)['cartoes'][0]['a']='Somam-se todos os valores e divide-se a soma pelo número de valores.'
F('MT5',0)['vf'][0]['s']='Para calcular a média de n valores, somam-se todos e divide-se a soma por n.'
# ===== MT6
for t in ('54 recenseados novos','72 recenseados experientes'): pass
q=Q('MT6',0,11)
for old,new in (('recenseados novos','recenseadores novos'),('recenseados experientes','recenseadores experientes')): rep('MT6',0,11,old,new)
rep('MT6',0,14,'2,25 hora ','2,25 horas '); rep('MT6',0,14,'2,25 hora.','2,25 horas.'); rep('MT6',0,14,'2,25 hora,','2,25 horas,')
for (i,x),c in C.items():
    open(D+('extra/'+i+'.extra.json' if x else i+'.json'),'w',encoding='utf8',newline='').write(json.dumps(c,ensure_ascii=False,indent=1).replace('\n','\r\n')+'\r\n')
print('\n'.join(l for l in LOG if l.startswith('!!!')))
open('C:/Users/User/censo-de-ouro/revisao/patch13.log','w',encoding='utf8').write('\n'.join(LOG))

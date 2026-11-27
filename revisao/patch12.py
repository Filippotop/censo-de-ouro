import json,re
D='C:/Users/User/censo-de-ouro/conteudo/extra/'
C={}; F=[]
def Q(i,n):
    if i not in C: C[i]=json.load(open(D+i+'.dificil.extra.json',encoding='utf8'))
    return C[i]['qs'][n-1]
def ex(i,n,L,t): Q(i,n)['ex'][L]=t
def alt(i,n,L,t): Q(i,n)['alts']['ABCDE'.index(L)]=t
def cmd(i,n,t): Q(i,n)['cmd']=t
def sub(i,n,old,new,field='cmd'):
    q=Q(i,n)
    if old not in q[field]: F.append(f'{i} q{n} {field}: "{old[:40]}"'); return
    q[field]=q[field].replace(old,new)
# ---- CT1
for L,t in zip('ABCDE',['Avicultura.','Sericicultura.','Extração de minério em jazidas.','Criação de abelhas.','Silvicultura.']): alt('CT1',7,L,t)
ex('CT1',3,'A','Esse valor sai de errar a subtração 1936 − 1920 (por exemplo, 1936 − 1923). O intervalo é de 16 anos (p. 4 e 8).')
# ---- CT2
cmd('CT2',2,'O Centro Estadual de Qualidade (CEQ) de uma SES envia uma solicitação ao posto censitário. Segundo a apostila, quem gerencia as solicitações do CEQ no posto?')
alt('CT2',5,'D','Dos Agentes Censitários de Qualidade Nacionais, que supervisionam a qualidade dos dados em âmbito nacional e repassam as demandas ao analista estadual.')
ex('CT2',5,'D','O ACQ Nacional supervisiona a qualidade em âmbito nacional, mas a apostila diz que o analista estadual atua conforme os analistas censitários nacionais do CNQ (p. 14 e 15).')
alt('CT2',6,'A','O ACS, que supervisiona o trabalho dos recenseadores e gerencia as solicitações do CEQ, sendo o elo entre a coleta e a gerência do posto.')
ex('CT2',6,'A','A solução de pendências da Supervisão de Qualidade está na lista de atribuições do ACR, que gerencia o trabalho dos ACS (p. 16 e 17).')
alt('CT2',8,'D','A Superintendência Estadual (SES), que, junto com a Sede, é ligada diretamente à presidência do IBGE.')
cmd('CT2',9,'Para executar o censo, o que acontece com a estrutura organizacional permanente do IBGE, segundo a apostila?')
# ---- CT3
alt('CT3',4,'D','A estrada municipal só é delimitador se for estadual ou federal, e a linha seca é um caminho de terra usado para acessar a propriedade.')
ex('CT3',6,'E','Errado porque 3,6 km soma os trechos (3,6 cm) em vez de subtrair e ainda usa 1 cm = 1 km. Na escala 1:50.000, 1 cm vale 500 m (p. 24).')
ex('CT3',3,'E','Errado porque a apostila não prevê adiar a coleta; ela manda comunicar sempre o Supervisor ao mudar o ponto inicial, e o setor excluído não é coletado por você (p. 28 e 30).')
# ---- CT4
alt('CT4',5,'A','O acesso é negociado previamente com lideranças, associações e órgãos parceiros; no DMC, aparecem perguntas específicas para a área.')
sub('CT4',5,'o que deve ser feito quanto ao acesso e o que aparece no DMC?','o que a apostila diz sobre o acesso e o que aparece no DMC?')
alt('CT4',7,'B',"A massa d'água é área de coleta, e a área urbana de baixa densidade só tem estabelecimentos agropecuários quando é núcleo urbano.")
# ---- CT5
ex('CT5',4,'E','Latitude negativa indica sul, e não norte: P fica ao sul de Q. A diferença de 44,652° entre as latitudes existe, mas não faz de P um ponto ao norte (p. 48 e 49).')
sub('CT5',5,'depois da ponte','é a primeira depois da ponte')
ex('CT5',6,'D',Q('CT5',6)['ex']['D'].replace('p. 47 e 48','p. 47'))
ex('CT5',10,'B','A apostila define localidade como o nome pelo qual o local é conhecido e recomenda perguntá-lo à população local (p. 44).')
# ---- CT6
alt('CT6',4,'B','Recenseável somente se a empresa tiver registro de produtor rural, pois a forma jurídica define o estabelecimento.')
ex('CT6',4,'B','A caracterização independe da forma jurídica (p. 55).')
sub('CT6',10,'grande parte','a maior parte')
# ---- CT7
ex('CT7',2,'D',"Errado pelo 'somente': o censo investiga toda a parte ligada à atividade agropecuária, incluindo os 200 animais; só os dados da atividade industrial ficam para outras pesquisas (p. 59).")
ex('CT7',5,'E','Soma 15 + 30 = 45 ha, misturando a área de Y com só uma das áreas de X. A área de Y não é descartada: é outro estabelecimento, com contato ao supervisor (p. 62 e 63).')
sub('CT7',8,'Segundo a apostila,','Segundo as páginas finais da apostila (p. 67 e 68),')
ex('CT7',10,'E','Não há divisão da produção por setor: o estabelecimento inteiro é recenseado no setor da sede (p. 61).')
# ---- CT8
sub('CT8',1,'em linha reta, considerando os dois trechos','somando os dois trechos (cada um medido em linha reta)')
for L in 'BCDE':
    q=Q('CT8',8)
    q['alts']['ABCDE'.index(L)]=q['alts']['ABCDE'.index(L)].replace('Recensea ','Recenseia ').replace('Recensea,','Recenseia,')
# ---- PT1
alt('PT1',4,'B','receio: temor antecipado de que algo ruim aconteça durante a visita ao domicílio.')
alt('PT1',7,'D','costura: a costureira refez cada ponto da barra do vestido com bastante cuidado.')
alt('PT1',10,'A','lindo dia / dia lindo: as duas formas dizem a mesma coisa, sem mudança relevante de significado.')
ex('PT1',10,'A','Nesse par, a inversão não muda o significado: lindo dia e dia lindo designam a mesma coisa.')
ex('PT1',1,'D','Consequência apresentaria o percurso como resultado do cronograma; a oração não traz um efeito, e sim um obstáculo que não impede o percurso.')
# ---- PT2: base só onde o texto-base é usado
for n in range(1,11):
    q=Q('PT2',n)
    if 'texto' not in q['cmd'].lower() and 'base' in q: del q['base']
ex('PT2',8,'C','Correto: sequência leva circunflexo no ê, c sem cedilha e não tem mais o trema.')
ex('PT2',8,'D','Diante de i não se usa ç; a forma é sequência, com c.')
ex('PT2',10,'E','Guarda ficou no singular e noturnas está no feminino; o plural correto é guardas-noturnos.')
# ---- PT3
Q('PT3',9)['dif']='média'
# ---- PT4
alt('PT4',8,'E','Os recenseadores tinham vido as casas vazias antes da chuva que chegou à tarde.')
ex('PT4',8,'E','Vido não existe; o particípio de ver é visto (vindo é de vir).')
ex('PT4',8,'D',"Vindo é particípio de vir, que não aceita objeto direto ('as casas'); o sentido pede ver.")
cmd('PT4',7,'Assinale a frase em que o acento indicativo de crase está correto.')
ex('PT4',7,'A',"Casa, especificada por 'da supervisora', admite artigo; voltar pede a; logo a + a = à. Sem especificação (voltou a casa = ao próprio lar) não haveria crase.")
ex('PT4',9,'C','Falta o acento: no infinitivo o r cai e o a final, tônico, é acentuado: entregá-los.')
alt('PT4',10,'E','Os recenseadores aspiram em uma remuneração justa pelo trabalho de campo na região rural.')
ex('PT4',10,'E','Em não é a preposição de aspirar; o verbo pede a, no sentido de desejar.')
# ---- PT5
for n in range(1,13):
    q=Q('PT5',n)
    if q['cmd'].startswith('Pergunta: '): r=q['cmd'][10:]; q['cmd']=r[0].upper()+r[1:]
    if 'base' in q: q['base']=[b.replace('respondeu as perguntas','respondeu às perguntas').replace('Por isso, antes da coleta','Além disso, antes da coleta') for b in q['base']]
alt('PT5',9,'D','Fazem dois anos que a unidade não recebia os formulários de papel da região onde ele trabalha.')
ex('PT5',9,'D','Fazer, indicando tempo decorrido, é impessoal; o correto é "faz" ou "fez dois anos".')
ex('PT5',11,'A','"Frequência" mantém o acento circunflexo, o trema caiu com o acordo, e "linguagem" não tem acento nem trema.')
ex('PT5',11,'C','"Frequência" tem acento circunflexo no "ê", e a grafia sem acento está incorreta.')
ex('PT5',11,'E','"Formulários" leva só o acento em "á" (paroxítona terminada em ditongo); não existe acento no "ú".')
# ---- MT1
q=Q('MT1',7); q['alts']=['5','6','10','12','20']; q['ans']='A'
q['ex']={'A':'Correto: 5/6 ÷ 1/12 = 10 lotes; metade reservada, sobram 5.','B':'6 usa 1 hectare inteiro (12 lotes) em vez de 5/6 e depois tira a metade.','C':'10 é o total de lotes; falta tirar a metade reservada.','D':'12 é 1 ÷ 1/12: ignora que a área é 5/6 de hectare.','E':'20 dobra os 10 lotes em vez de tomar a metade.'}
q['traps']={'B':'formula','C':'detalhe','D':'formula','E':'formula'}
ex('MT1',2,'C','60 ignora o saldo inicial: faz só 300 − 240 = 60, como se o caixa começasse em zero.')
ex('MT1',6,'E','12 °C soma a queda à temperatura inicial (6 + 6) e esquece a subida final de 3 °C.')
ex('MT1',8,'E','1 800 m multiplica pelos 2 km duas vezes: 0,45 × 2 = 0,9 e 0,9 × 2 = 1,8 km.')
# ---- MT2
q=Q('MT2',2); q['cmd']='Um recenseador faz 36 entrevistas em 3 horas, sempre no mesmo ritmo. Quantas entrevistas fará em 6 horas e 30 minutos?'
q['alts']=['72','78','84','90','96']; q['ans']='B'
q['ex']={'A':'72 usa só 6 horas e deixa de fora os 30 minutos.','B':'Correto: 36 ÷ 3 = 12 por hora; 12 × 6,5 = 78.','C':'84 arredonda para 7 horas.','D':'90 lê 6 h 30 min como 7,5 h.','E':'96 usa 8 horas.'}
q['traps']={'A':'detalhe','C':'formula','D':'unidade','E':'formula'}
q=Q('MT2',4); q['alts']=['6','12','18','24','30']; q['ans']='D'
q['ex']={'A':'6 usa proporção direta: menos dias, menos pessoas.','B':'12 mantém a equipe original.','C':'18 aumenta a equipe em 50%, quando o prazo caiu à metade.','D':'Correto: 12 × 20 = 240 recenseadores-dia, e a coleta é a mesma. Para 10 dias: 240 ÷ 10 = 24 recenseadores.','E':'30 soma os prazos (20 + 10).'}
q['traps']={'A':'formula','B':'detalhe','C':'formula','E':'formula'}
sub('MT2',6,'pagou, depois, um desconto de 10% sobre o próprio valor','teve, depois, 10% do próprio valor descontados')
ex('MT2',10,'A','270 divide 900 por 10 e multiplica por 3: soma as partes errado (10 em vez de 5) e usa as 3 partes do feijão.')
# ---- MT3
alt('MT3',3,'C','3,4 ha'); ex('MT3',3,'C','3,4 ha converte 14.000 m² em 1,4 ha, mas esquece os 3.500 m² do primeiro talhão (2 + 1,4).')
q=Q('MT3',4); q['alts']=['220 min','260 min','320 min','330 min','400 min']; q['ans']='B'
q['ex']={'A':'220 lê 1 h 10 min como 110 min.','B':'Correta: 5 h 30 min = 330 min; 330 − 70 = 260.','C':'320 subtrai horas e minutos separadamente (13 − 7 = 6 h; 50 − 20 = 30 min) e chega a 6 h 30 min.','D':'330 não desconta o intervalo.','E':'400 soma o intervalo em vez de descontar.'}
q['traps']={'A':'unidade','C':'formula','D':'detalhe','E':'oposto'}
alt('MT3',5,'C','36 sacas'); ex('MT3',5,'C','36 sacas divide 180 por 5, como se 7.500 m² fossem 1/5 de 3 ha (o certo é 1/4).')
alt('MT3',10,'E','2 h 40 min'); ex('MT3',10,'E','2 h 40 min divide os 4.000 litros por 25 = 160 min e ignora os 1.150 litros que já estavam no tanque.')
for i,c in C.items(): open(D+i+'.dificil.extra.json','w',encoding='utf8').write(json.dumps(c,ensure_ascii=False,indent=1)+'\n')
print('falhas:',F)

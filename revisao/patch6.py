import sys; sys.path.insert(0,'C:/Users/User/censo-de-ouro/revisao')
from ed import *
OLD='Em seguida, registra cada domicílio visitado'; NEW='Em seguida, entrevista os moradores e preenche um questionário para cada domicílio'
c=load('PT2')
c['qs'][9]['cmd']=c['qs'][9]['cmd'].replace(OLD,NEW)
n=c['html'].count(OLD); c['html']=c['html'].replace(OLD,NEW)
ex('PT2',10,'A','Está correta: percorre a área, entrevista e preenche os questionários, confere os questionários e entrega o material.')
ex('PT2',10,'C','Está errada: a frase 1 fala em “depois da coleta”, e a coleta (entrevistar e preencher os questionários) só é apresentada na frase 4.')
print('html',n, 'cmd',c['qs'][9]['cmd'][-200:])
save()

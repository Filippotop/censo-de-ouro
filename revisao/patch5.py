import sys; sys.path.insert(0,'C:/Users/User/censo-de-ouro/revisao')
from ed import *
sub('MT5','html','Ela não é o maior valor, nem o menor, nem o valor do meio.','Em geral ela não é o maior valor, nem o menor, nem o valor do meio, embora possa coincidir com algum deles.')
sub('MT3','html','divide-se os dois lados','dividem-se os dois lados')
c=load('MT3')
for v in c['vf']: v['s']=v['s'].replace('divide-se os dois lados','dividem-se os dois lados'); v['why']=v['why'].replace('divide-se os dois lados','dividem-se os dois lados')
c['resumo']=[[t,h.replace('divide-se os dois lados','dividem-se os dois lados')] for t,h in c['resumo']]
if falhas: print('FALHAS:\n'+'\n'.join(falhas)); sys.exit(1)
save(); print('ok')

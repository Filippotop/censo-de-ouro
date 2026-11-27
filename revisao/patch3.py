import sys; sys.path.insert(0,'C:/Users/User/censo-de-ouro/revisao')
from ed import *
ex('PT2',1,'A','Está correta: as duas vírgulas isolam a oração explicativa, e o sujeito continua ligado ao verbo depois dela.')
card('PT2',1,'Pode haver vírgula entre sujeito e verbo?','Em regra, não. A vírgula não separa o sujeito do verbo, salvo quando há um termo intercalado entre duas vírgulas: “O recenseador, em geral, chega cedo”.')
sub('PT2','vf','Não se usa vírgula para separar o sujeito do verbo.','Em regra, não se usa vírgula para separar o sujeito do verbo.')
sub('PT2','vf','A vírgula não pode separar um termo que deve ficar unido ao verbo, como o sujeito.','A vírgula isolada não pode separar o sujeito do verbo; só há vírgulas aí quando um termo é intercalado entre duas delas.')
if falhas: print('FALHAS:\n'+'\n'.join(falhas)); sys.exit(1)
save(); print('PT2 ok')

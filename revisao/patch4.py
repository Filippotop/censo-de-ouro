import sys,re,json; sys.path.insert(0,'C:/Users/User/censo-de-ouro/revisao')
from ed import *
# AOR: a apostila diz "Assistente", o edital diz "Agente"
card('CT2',2,'Qual cargo gere o posto censitário?','O AOR (a apostila escreve “Assistente Operacional Regional”; o edital escreve “Agente Operacional Regional”) (p. 15).')
c=load('CT2')
c['html']=c['html'].replace('Agente Operacional Regional','Assistente Operacional Regional')
for v in c['vf']: v['s']=v['s'].replace('Agente Operacional Regional','Assistente Operacional Regional')
c['note']=c['note']+' Atenção à sigla AOR: a apostila escreve “Assistente Operacional Regional” e o edital, “Agente Operacional Regional”; é o mesmo cargo.'
ex('CT2',11,'A','3,6 mil é dez vezes menor que o número da apostila, que informa cerca de 36 mil (p. 11).')
ex('CT2',11,'C','360 mil é dez vezes o número da apostila, que informa cerca de 36 mil (p. 11).')
ex('CT2',13,'E','O Manual do Recenseador é material de treinamento e consulta, e não um recurso de mapa do DMC (p. 22).')
ex('CT3',2,'D','Erro de unidade: 10.000 m sai de dividir 100.000 cm por 10 em vez de 100. O certo é 1.000 m.')
# CT4
cmd('CT4',3,'Segundo a apostila, quantos subdistritos existem aproximadamente no Brasil?')
q=Q('CT4',3); q['alts']=['27','645','5.569','6.450','64,5']; q['ans']='B'; q['src']='apostila p. 33'
q['ex']={'A':'27 são as Unidades da Federação (26 estados e o Distrito Federal), e não os subdistritos (p. 32).','B':'Correto: a apostila informa cerca de 645 subdistritos no Brasil; a maior parte dos municípios não os possui (p. 33).','C':'5.569 é o número de municípios, e não de subdistritos (p. 32).','D':'6.450 é dez vezes o valor da apostila: erro de casa decimal (p. 33).','E':'64,5 é dez vezes menor que o valor da apostila: erro de casa decimal (p. 33).'}
q['traps']={'A':'conteudo','C':'conteudo','D':'unidade','E':'unidade'}
for n,Ls in ((2,'ABCD'),(4,'ABCE')):
    for L in Ls:
        t=Q('CT4',n)['ex'][L]
        if t.startswith('Correto:'): Q('CT4',n)['ex'][L]='Essa afirmação está correta:'+t[len('Correto:'):]
ex('CT4',15,'E','Massa d’água é uma classificação possível do setor (grande porção de água que não é área de coleta), e não um dos dois códigos, situação e tipo (p. 35 e 36).')
sub('CT4','html','<section class="block"><h2>','<section class="block"><h2>') if False else None
# CT5, CT6, CT7
ex('CT5',3,'C','O complemento diferencia unidades na mesma posição do logradouro; o enunciado já diz que a sede não tem complemento que a localize, então ele não resolve o caso.')
ex('CT5',7,'B','A apostila diz que número e modificador podem não existir. A expressão “sem exceção” torna a alternativa incorreta (p. 46).')
ex('CT5',16,'C','A apostila apresenta o planejamento da rota no computador do Posto como uma possibilidade (p. 49), e não como um erro.')
alt('CT6',14,'A','Horticultor, pois o mel é produto de horta.')
ex('CT6',14,'A','Horticultura é a produção de legumes, verduras, plantas medicinais, condimentares e cogumelos (p. 56). O produtor de mel com colmeias em matas é exemplo de produtor sem área (p. 57).')
ex('CT7',11,'D','Arrendamento é uma forma de acesso à terra (p. 57 e 63), e não o conceito de partilha.')
cmd('CT7',17,'Uma única propriedade rural tem dois produtores explorando partes distintas, cada um com sua própria produção. Segundo a apostila, como esses estabelecimentos devem ser considerados?')
ex('CT7',17,'D','Falsa: nem toda propriedade é estabelecimento, mas uma propriedade pode abrigar um ou mais estabelecimentos (p. 60).')
# PT
sub('PT1','html','x','x') if False else None
cmd('PT1',8,Q('PT1',8)['cmd'].replace('A chuva forte atrasou o trabalho de Seu Antônio.','A chuva forte impediu a visita à casa de Seu Antônio.'))
sub('PT2','vf','Por quê fica no fim da frase, em pergunta','Por quê aparece no fim da frase ou antes de pausa forte, em pergunta ou em afirmação')
ex('PT2',2,'E','Está errada: falta a vírgula do vocativo depois de “Recenseador”, e as vírgulas em torno de “o manual” separam o verbo do seu complemento.')
ex('PT3',13,'D','O sujeito, muitas explicações, é feminino plural: verbo e adjetivo vão ao plural, “Estavam necessárias muitas explicações”.')
ex('PT3',3,'A','Informações é feminino plural, e o adjetivo que se refere a elas vai para o feminino plural: corretas.')
sub('PT3','html','Quando um adjetivo','Quando um adjetivo predicativo') if False else None
# MT
ex('MT1',4,'B','400 divide 1 200 por 3, usando o numerador como divisor; é o denominador 4 que indica em quantas partes o terreno foi dividido.')
alt('MT2',1,'E','1/240'); ex('MT2',1,'E','1/240 põe 1 no numerador e esquece que são 6 recenseadores; o correto é 6/240 = 1/40.'); trap('MT2',1,'E','formula')
ex('MT2',1,'C','1/246 soma recenseadores e domicílios (6 + 240) no denominador, como se a razão fosse com o total.')
alt('MT2',2,'C','24'); ex('MT2',2,'C','24 divide 120 por 5 em vez de dividir pelo total de partes (3 + 5 = 8).'); trap('MT2',2,'C','formula')
alt('MT2',5,'C','65'); ex('MT2',5,'C','65 é 10% de 650; o cálculo parou em 10% e esqueceu de dobrar para chegar a 20%.')
alt('MT2',10,'D','R$ 840,00'); ex('MT2',10,'D','R$ 840,00 multiplica 120 por 7, tratando R$ 120,00 como o preço de um saco, e não de 3.'); trap('MT2',10,'D','formula')
ex('MT3',1,'D','12 faz 18 − 6, passando o −6 sem trocar o sinal (4x = 12), e ainda esquece de dividir por 4.')
ex('MT3',13,'D','Correta: o litro mede volume (capacidade), e não massa.')
for i in range(1,15):
    qq=Q('MT3',i)
    h=qq['cmd']
    qq['src']='Anexo III do edital, Matemática V (sistema métrico decimal e tempo)' if re.search(r'metro|km|litro|hectare|minuto|hora|m²|m³|tonelada|massa|quilo|grama|cm',h+' '.join(qq['alts'])) else 'Anexo III do edital, Matemática IV (equações do 1º grau)'
ex('MT4',8,'A','4 é a área de uma face, 2 × 2 = 4 cm². O volume usa as três arestas: 2 × 2 × 2 = 8 cm³.')
ex('MT4',8,'B','6 cm³ soma as três arestas, 2 + 2 + 2, em vez de multiplicá-las. O volume é 2 × 2 × 2 = 8 cm³.')
cmd('MT4',3,'Um triângulo tem base de 10 m e altura de 8 m. Qual é a sua área, em m²?')
trap('MT4',11,'D','unidade')
ex('MT5',1,'D','1.700 acrescenta um zero indevido ao resultado; a conta correta é 250 − 80 = 170.')
sub('MT5','html','a média não é o valor do meio','a média não é o valor do meio') if False else None
if falhas: print('FALHAS:\n'+'\n'.join(falhas)); sys.exit(1)
save(); print('round2 ok')

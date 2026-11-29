import sys
sys.path.insert(0,'revisao')
import mkbrief_fixopus as m
n=124
for k in range(1,6):
    I=f'PT{k}'
    c=m.gera(I,['o_pr1.txt','o_pr2.txt'],'gramática normativa de consenso (Cegalla, Bechara, Houaiss/VOLP, Acordo de 1990); conteudo/'+I+'.json',m.EXTRA_PT+' REGRA EXTRA DESTA RODADA: quando o texto-base trouxer a frase da alternativa certa (o texto entrega a resposta), mude o TEXTO-BASE ou a alternativa certa de modo que a certa NÃO seja cópia do texto, mantendo a pergunta ancorada num trecho do texto. Se o mesmo texto-base é repetido em várias questões, altere todas as cópias iguais.',f'B{n}-FIXOPUS2-{I}.md')
    print(I,c); n+=1

D='C:/Users/User/censo-de-ouro/'
HEAD="""# Briefing de subagente: FÓRMULAS, EQUAÇÕES E CONTAS EM IMAGEM ({ALVO})

PROJETO: app de estudos para a prova de Recenseador do IBGE. Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).

PEDIDO DO USUÁRIO: "as fórmulas de equações e contas de matemática quero tudo em imagem". O app agora tem uma ferramenta que transforma LaTeX em imagem SVG (tools/fm.mjs, MathJax). Você marca cada fórmula, equação e conta no texto; o app mostra como imagem.

SINTAXE: no texto de qualquer campo, escreva ⟦ LaTeX ⟧ (colchetes matemáticos Unicode U+27E6 e U+27E7) para imagem na linha, ou ⟦! LaTeX ⟧ para imagem em bloco (uma fórmula grande sozinha, como em "Fórmula:" ou em destaque). Exemplos reais:
- "3/8 de 480 = 180" vira "⟦\\frac{{3}}{{8}}\\times 480 = 180⟧"
- "x + 2x = 90, logo 3x = 90 e x = 30" vira "⟦x + 2x = 90⟧, logo ⟦3x = 90⟧ e ⟦x = 30⟧"
- "Área = base × altura ÷ 2" vira "⟦!\\text{{Área}} = \\frac{{b \\times h}}{{2}}⟧"
- "20 − 2 × 3 − 8 + 6 ÷ 3 = 8" vira "⟦20 - 2 \\times 3 - 8 + 6 \\div 3 = 8⟧"
- decimal com vírgula: 2{{,}}5 (assim não abre espaço); porcentagem: 37{{,}}5\\%; unidade: 12\\text{{ m}}^2, 1\\text{{ ha}} = 10.000\\text{{ m}}^2; texto dentro da fórmula: \\text{{ ... }}; raiz: \\sqrt{{81}}; potência: x^2; fração mista: 2\\tfrac{{1}}{{2}}.
IMPORTANTE: o LaTeX não pode conter o caractere ⟧ nem quebra de linha.

O QUE MARCAR (somente matemática):
- equações, expressões e contas com operadores, frações, potências, raízes, porcentagens com conta, conversões com "=" (1 ha = 10.000 m²), proporções, regra de três, fórmulas de área/perímetro/volume/média/MMC/MDC.
- em cada campo: html da estação (teoria, exemplos, caixas Exemplo/Pegadinha), cartões (q e a), V/F (s e why), e de cada questão: cmd, base, alts e ex (a explicação de CADA alternativa, em especial a conta da certa e a conta do erro que leva a cada errada).
O QUE NÃO MARCAR:
- palavras comuns, números soltos ("480", "37,5%", "R$ 11,20", datas, anos, "3 km"), valores com unidade que não são conta, texto de Português.
- uma alternativa que é só um número, número com unidade ou porcentagem simples continua texto. Alternativa que é fração ou expressão ("3/8", "2x + 4") vira imagem. Alternativas com "ordem": true mantêm a ordem; só troque o texto de cada uma.
- moeda: deixe "R$ 11,20" em texto quando for só valor; dentro de fórmula use \\text{{R\\$ }}.
- não mude o sentido, os números, a ordem das alternativas, o gabarito (ans), os traps nem os campos src, tag, dif, ordem. Só envolva trechos com ⟦ ⟧. Nada de HTML dentro do ⟦ ⟧ (sem <b>, <var>, <sup>: escreva em LaTeX).
- não use ⟦ ⟧ em src, tag, id, title.
- uma conta longa pode virar uma só imagem; contas curtas dentro de uma frase, imagem pequena na linha. Evite LaTeX com mais de uns 60 caracteres: quebre em duas imagens.

COMO TRABALHAR: faça por script Python que carrega o JSON, percorre os campos e aplica as trocas. Não use heredoc com aspas complicadas: grave o script com a ferramenta de escrever arquivo (Python: C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe) e rode. Escreva os tex em string raw (r'...') e grave o JSON com json.dumps(..., ensure_ascii=False, indent=1) com o mesmo fim de linha do arquivo (CRLF se o original tiver \\r\\n; abra com newline=''). Troque trecho por trecho (tabela de substituições por campo, com assert de que o trecho existe); nunca regex genérica em todo o texto.
{ARQ}

VALIDAR (nesta ordem):
1. cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs {IDS}  (deve imprimir 'conteúdo OK'; se o validador reclamar de letra em explicação, enunciado repetido ou alternativas, ajuste o texto de fora do ⟦ ⟧ sem mudar o sentido). Máximo 3 tentativas por estação.
2. node tools/fm.mjs   (renderiza os SVG; se imprimir 'FALHA ao renderizar' com um LaTeX, corrija esse LaTeX). Depois: node tools/fm.mjs --lista | grep -E "{GREP}" para conferir o que foi marcado.
Não rode git, npm test, registra-estacoes nem ajusta-motor. Não edite index.html, css, js nem tools. Não crie SVG à mão.

RELATÓRIO FINAL (curto): saída real do build e do fm; quantas fórmulas marcou; o que deixou sem marcar e por quê; qualquer conta do texto que parecia ERRADA (diga onde, não corrija sozinho).
"""
def arq(ids,extra=''):
    L=[]
    for i in ids:
        L+= [f'conteudo/{i}.json', f'conteudo/extra/{i}.extra.json (se existir)', f'conteudo/extra/{i}.dificil.extra.json (se existir)']
    return 'ARQUIVOS QUE VOCÊ EDITA (todos os campos de texto, conforme as regras): '+', '.join(L)+'. '+extra
B=[('B51-FM-MT1','MT1',['MT1']),('B52-FM-MT2','MT2',['MT2']),('B53-FM-MT3','MT3',['MT3']),('B54-FM-MT4','MT4',['MT4']),('B55-FM-MT5','MT5',['MT5']),('B56-FM-MT6','MT6',['MT6'])]
for n,al,ids in B:
    open(D+f'docs/briefings/{n}.md','w',encoding='utf8').write(HEAD.format(ALVO=al,ARQ=arq(ids),IDS=' '.join(ids),GREP='conteudo/'+ids[0]))
open(D+'docs/briefings/B57-FM-CT.md','w',encoding='utf8').write(HEAD.format(ALVO='CT3, CT5, CT7, CT8: contas de escala, área e soma',
 ARQ=arq(['CT3','CT5','CT7','CT8'],'Aqui só marque CONTAS e expressões numéricas (escala 1:50.000 e multiplicações como 3 cm × 50.000 = 150.000 cm = 1,5 km; somas de áreas). Texto de regras, definições e coordenadas fica sem marca.'),IDS='CT3 CT5 CT7 CT8',GREP='conteudo/CT'))
BIB=('ARQUIVOS QUE VOCÊ EDITA: data/biblioteca.js (JavaScript escrito à mão, com window.DATA.bib.formulas: 30 fórmulas com nome, f (a fórmula, hoje em HTML com <var>), sim (tabela símbolo/significado/unidade), erros (fórmulas erradas e o porquê)) e tests/biblioteca.test.mjs (ajuste só o necessário). '
 'Em cada fórmula: f vira UMA imagem em bloco (⟦! … ⟧), com os símbolos em LaTeX (os <var>x</var> viram x); cada erros[i][0] (fórmula errada) vira imagem na linha (⟦ … ⟧); o primeiro item de cada linha de sim (o símbolo) vira imagem na linha quando for letra ou expressão; as contas dentro das explicações de erros (segundo item) viram imagem na linha quando forem contas (ex.: "4·6·2 daria 48"). '
 'Confira que a notação bate com a das estações MT1 a MT6 (conteudo/MT*.json), sem mudar o significado. O teste tests/biblioteca.test.mjs compara texto: faça-o ignorar os marcadores (tire ⟦, ⟧ e o ! de abertura antes de comparar) e rode: node tests/biblioteca.test.mjs. No comentário no topo de data/biblioteca.js, que diz que {V} vira <var>V</var>, documente o novo uso de ⟦ ⟧ em f e erros. Não troque nomes, ids, mod nem o conjunto de erros. Nesta tarefa, o passo 1 da validação é rodar node tests/biblioteca.test.mjs.')
open(D+'docs/briefings/B58-FM-BIB.md','w',encoding='utf8').write(HEAD.format(ALVO='Biblioteca: fórmulas',ARQ=BIB,IDS='MT1 (só para conferir que nada quebrou)',GREP='biblioteca'))
print('ok')

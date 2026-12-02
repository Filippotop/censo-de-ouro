/* Censo de Ouro: dados da Biblioteca e da Arena (DATA.bib) e o conteúdo programático do edital 03/2026 (DATA.edital).
   - bib.formulas: fórmulas de Matemática (estações MT1 a MT5). Cada uma traz o nome, o símbolo com a unidade (sim) e
     três fórmulas erradas com o erro que leva a elas (erros), que o jogo "Qual é a fórmula?" usa como alternativas.
   - bib.glos: glossário. Termos de CT (fonte: apostila 12º Censo, fontes/), PT e MT, cada um ligado a uma estação.
   - bib.ancoras: números que o estudante deve saber de cor. src: 'edital' (prova e edital), 'apostila' (conferido por
     tests/biblioteca.test.mjs contra fontes/) ou 'mat' (conversões e constantes de Matemática).
   - bib.unidades: pares grandeza → unidade do jogo "Grandeza e unidade"; fam agrupa os distratores.
   - bib.casos: situações de campo do jogo "Entra no Censo?" (apostila p. 51 a 65).
   - edital: Anexo III do edital 03/2026 (Português I–IX, Matemática I–VIII) e a apostila (CT1–CT7), cada subitem
     ligado às estações que o cobrem (mods).
   Texto entre chaves, como {V}, vira <var>V</var>. Em bib.formulas (f, sim e erros) a matemática vai entre ⟦ ⟧ em LaTeX
     (⟦! … ⟧ para fórmula em bloco, ⟦ … ⟧ na linha): tools/fm.mjs renderiza cada trecho como SVG (img/fm/), e v() não mexe nele.
     Conferido por tests/biblioteca.test.mjs. */
window.DATA = window.DATA || {};
(function (D) {
  var v = function (s) { return String(s).split(/(⟦[\s\S]*?⟧)/).map(function (p, i) {
    return i % 2 ? p : p.replace(/\{([^{}]+)\}/g, '<var>$1</var>'); }).join(''); };

  /* F(id, estação, nome, fórmula, [[símbolo, nome, unidade]…], [[fórmula errada, por que está errada]×3]) */
  var F = function (id, mod, nome, f, sim, erros) {
    return { id: id, mod: mod, nome: v(nome), f: v(f), sim: sim.map(function (s) { return [v(s[0]), v(s[1]), v(s[2])]; }), erros: erros.map(function (e) { return [v(e[0]), v(e[1])]; }) };
  };
  var ADI = 'adimensional (número puro)';
  var formulas = [
    /* ---- MT1: números naturais, inteiros e racionais; múltiplos e divisores ---- */
    F('mt1-mmc', 'MT1', 'MMC e MDC de dois números', '⟦!\\text{MMC}(a, b) = \\frac{a \\cdot b}{\\text{MDC}(a, b)}⟧',
      [['⟦\\text{MMC}(a, b)⟧', 'menor múltiplo comum de a e b', ADI], ['⟦\\text{MDC}(a, b)⟧', 'maior divisor comum de a e b', ADI], ['⟦a, b⟧', 'os dois números naturais', ADI]],
      [['⟦\\text{MMC}(a, b) = a \\cdot b \\cdot \\text{MDC}(a, b)⟧', 'O MDC divide o produto, e não multiplica: com 4 e 6, o MMC é 12 e ⟦4 \\cdot 6 \\cdot 2⟧ daria 48.'],
       ['⟦\\text{MMC}(a, b) = \\frac{a + b}{\\text{MDC}(a, b)}⟧', 'Somou em vez de multiplicar: ⟦\\frac{4 + 6}{2} = 5⟧, que nem é múltiplo de 4.'],
       ['⟦\\text{MMC}(a, b) = \\frac{\\text{MDC}(a, b)}{a \\cdot b}⟧', 'Inverteu: o MMC é um múltiplo, e esta conta daria uma fração menor que 1.']]),
    F('mt1-div', 'MT1', 'Divisão com resto (algoritmo da divisão)', '⟦!D = d \\cdot q + r, \\text{ com } 0 \\le r \\lt d⟧',
      [['⟦D⟧', 'dividendo', ADI], ['⟦d⟧', 'divisor', ADI], ['⟦q⟧', 'quociente', ADI], ['⟦r⟧', 'resto', ADI]],
      [['⟦D = d + q \\cdot r⟧', 'Trocou o papel do divisor e do resto: com 47 por 5, dá ⟦5 + 9 \\cdot 2 = 23⟧, e não 47.'],
       ['⟦D = d \\cdot q⟧', 'Esqueceu o resto: ⟦5 \\cdot 9 = 45⟧, e a divisão de 47 por 5 deixa 2.'],
       ['⟦D = d \\cdot r + q⟧', 'Multiplicou o divisor pelo resto e somou o quociente: ⟦5 \\cdot 2 + 9 = 19⟧.']]),
    F('mt1-frac', 'MT1', 'Soma de duas frações', '⟦!\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\cdot d + b \\cdot c}{b \\cdot d}⟧',
      [['⟦a, c⟧', 'numeradores', ADI], ['⟦b, d⟧', 'denominadores (diferentes de zero)', ADI]],
      [['⟦\\frac{a}{b} + \\frac{c}{d} = \\frac{a + c}{b + d}⟧', 'Somou numeradores com numeradores e denominadores com denominadores: ⟦\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}⟧, e não ⟦\\frac{5}{6}⟧.'],
       ['⟦\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}⟧', 'Isso é o produto das frações, e não a soma: ⟦\\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6}⟧.'],
       ['⟦\\frac{a}{b} + \\frac{c}{d} = \\frac{a + c}{b \\cdot d}⟧', 'Somou só os numeradores sem igualar os denominadores: daria ⟦\\frac{2}{6}⟧, que é ⟦\\frac{1}{3}⟧.']]),

    /* ---- MT2: razão, proporção, regra de três, porcentagem, divisão proporcional ---- */
    F('mt2-r3', 'MT2', 'Regra de três simples (grandezas diretamente proporcionais)', '⟦!\\frac{a}{b} = \\frac{c}{x}, \\text{ logo } x = \\frac{b \\cdot c}{a}⟧',
      [['⟦a⟧', 'primeira grandeza, valor inicial', 'unidade da grandeza 1'], ['⟦b⟧', 'valor correspondente de a, na grandeza 2', 'unidade da grandeza 2'], ['⟦c⟧', 'segundo valor da grandeza 1', 'unidade da grandeza 1'], ['⟦x⟧', 'valor da grandeza 2 correspondente a c (a calcular)', 'unidade da grandeza 2']],
      [['⟦x = \\frac{a \\cdot c}{b}⟧', 'Inverteu a razão: a e b trocaram de lugar. Com 3 caixas por 12 reais, 5 caixas dariam ⟦\\frac{3 \\cdot 5}{12} = 1{,}25⟧ reais.'],
       ['⟦x = \\frac{a \\cdot b}{c}⟧', 'Multiplicou a e b e dividiu por c, o que não corresponde a nenhuma proporção: daria ⟦\\frac{3 \\cdot 12}{5} = 7{,}2⟧ reais.'],
       ['⟦x = a \\cdot b \\cdot c⟧', 'Multiplicou os três valores: a regra de três divide por a, e não multiplica.']]),
    F('mt2-aum', 'MT2', 'Aumento percentual: valor final', '⟦!V_f = V \\cdot \\left(1 + \\frac{p}{100}\\right)⟧',
      [['⟦V_f⟧', 'valor depois do aumento', 'mesma unidade de V'], ['⟦V⟧', 'valor inicial', 'unidade do valor (R$, kg etc.)'], ['⟦p⟧', 'taxa do aumento', '%']],
      [['⟦V_f = V + p⟧', 'Somou a taxa como se fosse um valor em reais: ⟦200 + 15 = 215⟧, e o aumento de 15% sobre 200 é 30.'],
       ['⟦V_f = \\frac{V \\cdot p}{100}⟧', 'Calculou só a parte de p% do valor, e não o valor com o aumento: daria 30, e não 230.'],
       ['⟦V_f = V \\cdot \\left(1 - \\frac{p}{100}\\right)⟧', 'Usou o sinal de desconto: o aumento de 15% sobre 200 leva a 230, e não a 170.']]),
    F('mt2-desc', 'MT2', 'Desconto percentual: valor final', '⟦!V_f = V \\cdot \\left(1 - \\frac{p}{100}\\right)⟧',
      [['⟦V_f⟧', 'valor depois do desconto', 'mesma unidade de V'], ['⟦V⟧', 'valor inicial', 'unidade do valor (R$, kg etc.)'], ['⟦p⟧', 'taxa do desconto', '%']],
      [['⟦V_f = V - p⟧', 'Subtraiu a taxa como se fosse um valor em reais: ⟦80 - 25 = 55⟧, e o desconto de 25% dá 60.'],
       ['⟦V_f = V \\cdot \\left(1 + \\frac{p}{100}\\right)⟧', 'Usou o sinal de aumento: um desconto de 25% sobre 80 leva a 60, e não a 100.'],
       ['⟦V_f = \\frac{V \\cdot p}{100}⟧', 'Calculou só a parte de p% do valor (20), e não o que sobra depois do desconto (60).']]),
    F('mt2-parte', 'MT2', 'Porcentagem: parte de um total', '⟦!\\text{parte} = \\frac{p}{100} \\cdot T⟧',
      [['parte', 'quantidade que corresponde à porcentagem', 'mesma unidade de T'], ['⟦p⟧', 'porcentagem', '%'], ['⟦T⟧', 'total', 'unidade do total']],
      [['⟦\\text{parte} = T \\cdot p⟧', 'Esqueceu de dividir a porcentagem por 100: ⟦350 \\cdot 40 = 14.000⟧, muito maior que o total.'],
       ['⟦\\text{parte} = \\frac{T}{\\frac{p}{100}}⟧', 'Inverteu: a parte é menor que o total, e esta conta daria 875.'],
       ['⟦\\text{parte} = \\frac{p}{100 \\cdot T}⟧', 'Inverteu a relação entre parte e total: a parte cresce com o total, e não diminui.']]),
    F('mt2-razao', 'MT2', 'Razão entre duas grandezas', '⟦!a : b = \\frac{a}{b}, \\text{ com } b \\ne 0⟧',
      [['⟦a, b⟧', 'as duas grandezas, na mesma unidade ou não', 'unidade de a e de b'], ['⟦a : b⟧', 'razão, lida como "a para b"', 'adimensional se a e b têm a mesma unidade; senão, unidade de a por unidade de b (ex.: km/h)']],
      [['⟦\\frac{b}{a}⟧', 'Inverteu: a razão de a para b é ⟦\\frac{a}{b}⟧, e não ⟦\\frac{b}{a}⟧.'],
       ['⟦a - b⟧', 'Isso é a diferença entre as grandezas, e não uma razão.'],
       ['⟦a \\cdot b⟧', 'Isso é o produto, e a razão é um quociente.']]),
    F('mt2-prop', 'MT2', 'Propriedade fundamental da proporção', '⟦!\\frac{a}{b} = \\frac{c}{d}, \\text{ se e somente se } a \\cdot d = b \\cdot c⟧',
      [['⟦a, b, c, d⟧', 'os quatro termos da proporção (b e d diferentes de zero)', ADI]],
      [['⟦a \\cdot c = b \\cdot d⟧', 'Multiplicou os termos de mesmo número de ordem: com ⟦\\frac{2}{3} = \\frac{4}{6}⟧ daria ⟦8 = 18⟧, o que é falso.'],
       ['⟦a + d = b + c⟧', 'Somou os extremos e os meios: ⟦2 + 6 = 8⟧ e ⟦3 + 4 = 7⟧, o que é falso.'],
       ['⟦\\frac{a}{d} = \\frac{b}{c}⟧', 'Trocou c e d de lugar na comparação: ⟦\\frac{2}{6}⟧ é diferente de ⟦\\frac{3}{4}⟧.']]),
    F('mt2-divprop', 'MT2', 'Divisão proporcional: parte de cada um', '⟦!P_i = \\frac{T \\cdot a_i}{a_1 + \\cdots + a_n}⟧',
      [['⟦P_i⟧', 'parte que cabe ao item i', 'unidade do total'], ['⟦T⟧', 'total a repartir', 'unidade do total'], ['⟦a_i⟧', 'número que mede a participação do item i', ADI], ['⟦n⟧', 'número de partes', ADI]],
      [['⟦P_i = T \\cdot \\frac{a_1 + \\cdots + a_n}{a_i}⟧', 'Inverteu a fração: dividir 120 em ⟦2 : 3⟧ com essa conta daria 300 para a primeira parte.'],
       ['⟦P_i = \\frac{T}{n}⟧', 'Dividiu igualmente, sem considerar os números de proporção: 120 em ⟦2 : 3⟧ daria 60 e 60, e não 48 e 72.'],
       ['⟦P_i = \\frac{a_i}{T}⟧', 'Dividiu a proporção pelo total, e não o total pela soma das proporções: daria uma fração, e não a parte.']]),

    /* ---- MT3: equações do 1º grau, medidas, velocidade, escala ---- */
    F('mt3-eq1', 'MT3', 'Equação do 1º grau: isolar a incógnita', '⟦!a \\cdot x + b = c, \\text{ logo } x = \\frac{c - b}{a}⟧',
      [['⟦a⟧', 'coeficiente de x (diferente de zero)', ADI], ['⟦x⟧', 'incógnita (valor a determinar)', 'unidade da grandeza procurada'], ['⟦b⟧', 'termo somado a ax', 'mesma unidade de c'], ['⟦c⟧', 'resultado da equação', 'mesma unidade de b']],
      [['⟦x = \\frac{c + b}{a}⟧', 'Somou b em vez de subtrair: com ⟦3x + 4 = 19⟧, daria ⟦\\frac{23}{3}⟧, e não 5.'],
       ['⟦x = c \\cdot a - b⟧', 'Multiplicou em vez de dividir por a: ⟦19 \\cdot 3 - 4 = 53⟧, o que não resolve a equação.'],
       ['⟦x = \\frac{b - c}{a}⟧', 'Trocou o sinal: subtraiu c de b, o que daria ⟦\\frac{4 - 19}{3} = -5⟧, e não 5.']]),
    F('mt3-vel', 'MT3', 'Velocidade média', '⟦!v = \\frac{d}{t}⟧',
      [['⟦v⟧', 'velocidade média', 'km/h (se d em km e t em h)'], ['⟦d⟧', 'distância percorrida', 'km'], ['⟦t⟧', 'tempo gasto', 'h']],
      [['⟦v = d \\cdot t⟧', 'Multiplicou: ⟦120 \\cdot 2 = 240⟧, mas a velocidade é 60 km/h. Multiplicar dá km·h, que não é velocidade; distância é ⟦d = v \\cdot t⟧.'],
       ['⟦v = \\frac{t}{d}⟧', 'Inverteu: ⟦\\frac{2}{120}⟧ não é velocidade.'],
       ['⟦v = d - t⟧', 'Subtraiu distância e tempo, que são grandezas diferentes.']]),
    F('mt3-tempo', 'MT3', 'Tempo de deslocamento', '⟦!t = \\frac{d}{v}⟧',
      [['⟦t⟧', 'tempo gasto', 'h'], ['⟦d⟧', 'distância a percorrer', 'km'], ['⟦v⟧', 'velocidade média', 'km/h']],
      [['⟦t = d \\cdot v⟧', 'Multiplicou: ⟦120 \\cdot 60 = 7.200⟧ não são horas; ⟦d \\cdot v⟧ dá km²/h, que não é tempo.'],
       ['⟦t = \\frac{v}{d}⟧', 'Inverteu: com 120 km e 60 km/h, daria ⟦\\frac{60}{120} = 0{,}5⟧, e o tempo é 2 h.'],
       ['⟦t = d - v⟧', 'Subtraiu distância e velocidade, que não têm como se subtrair.']]),
    F('mt3-escala', 'MT3', 'Distância real a partir da escala', '⟦!D = d \\cdot E⟧',
      [['⟦D⟧', 'distância real no terreno', 'mesma unidade de d (cm, m, km)'], ['⟦d⟧', 'distância medida no mapa', 'cm'], ['⟦E⟧', 'denominador da escala (escala 1:E)', ADI]],
      [['⟦D = \\frac{d}{E}⟧', 'Dividiu: no mapa de 1:50.000, ⟦3 \\cdot 50.000 = 150.000⟧ cm no terreno, e não ⟦\\frac{3}{50.000} = 0{,}00006⟧ cm.'],
       ['⟦D = \\frac{E}{d}⟧', 'Inverteu: daria ⟦\\frac{50.000}{3} \\approx 16.667⟧, e a distância real é 150.000 cm.'],
       ['⟦D = d \\cdot E \\cdot 100⟧', 'Fator de 100 sem motivo: 150.000 cm já é a medida em centímetros; para metros, divide-se por 100.']]),
    F('mt3-ha', 'MT3', 'Conversão de hectare para metro quadrado', '⟦!A_{\\text{m}^2} = 10.000 \\cdot A_{\\text{ha}}⟧',
      [['⟦A_{\\text{m}^2}⟧', 'área em metros quadrados', 'm²'], ['⟦A_{\\text{ha}}⟧', 'área em hectares', 'ha']],
      [['⟦A_{\\text{m}^2} = \\frac{A_{\\text{ha}}}{10.000}⟧', 'Dividiu: 1 ha é 10.000 m², e o hectare é a unidade maior.'],
       ['⟦A_{\\text{m}^2} = 100 \\cdot A_{\\text{ha}}⟧', 'Usou 100, que é a conversão de km² para ha, e não de ha para m².'],
       ['⟦A_{\\text{m}^2} = 1.000 \\cdot A_{\\text{ha}}⟧', 'Usou 1.000, que é a conversão de m³ para litros: 2 ha são 20.000 m².']]),
    F('mt3-km2', 'MT3', 'Conversão de quilômetro quadrado para hectare', '⟦!A_{\\text{ha}} = 100 \\cdot A_{\\text{km}^2}⟧',
      [['⟦A_{\\text{ha}}⟧', 'área em hectares', 'ha'], ['⟦A_{\\text{km}^2}⟧', 'área em quilômetros quadrados', 'km²']],
      [['⟦A_{\\text{ha}} = \\frac{A_{\\text{km}^2}}{100}⟧', 'Dividiu: 1 km² é maior que 1 ha, e a conversão multiplica por 100.'],
       ['⟦A_{\\text{ha}} = 10.000 \\cdot A_{\\text{km}^2}⟧', 'Usou 10.000, que é a conversão de ha para m²; 3 km² são 300 ha.'],
       ['⟦A_{\\text{ha}} = A_{\\text{km}^2} + 100⟧', 'Somou 100 em vez de multiplicar: 3 km² daria ⟦3 + 100 = 103⟧ ha, e não 300.']]),
    F('mt3-litro', 'MT3', 'Conversão de metro cúbico para litro', '⟦!V_{\\text{L}} = 1.000 \\cdot V_{\\text{m}^3}⟧',
      [['⟦V_{\\text{L}}⟧', 'volume em litros', 'L'], ['⟦V_{\\text{m}^3}⟧', 'volume em metros cúbicos', 'm³']],
      [['⟦V_{\\text{L}} = \\frac{V_{\\text{m}^3}}{1.000}⟧', 'Dividiu: o litro é a unidade menor, e 1 m³ são 1.000 L.'],
       ['⟦V_{\\text{L}} = 100 \\cdot V_{\\text{m}^3}⟧', 'Usou 100, que não é a conversão de m³ para litros.'],
       ['⟦V_{\\text{L}} = 10 \\cdot V_{\\text{m}^3}⟧', 'Usou 10, que é a relação entre metro e decímetro; o volume tem três dimensões, e ⟦1\\text{ m}^3 = 1.000\\text{ dm}^3⟧.']]),

    /* ---- MT4: áreas, perímetros e volumes ---- */
    F('mt4-quad-per', 'MT4', 'Perímetro do quadrado', '⟦!P = 4 \\cdot l⟧',
      [['⟦P⟧', 'perímetro', 'mesma unidade de l'], ['⟦l⟧', 'lado do quadrado', 'm (ou outra unidade de comprimento)']],
      [['⟦P = l^2⟧', 'Isso é a área do quadrado, e não o perímetro (unidade m²).'],
       ['⟦P = 2 \\cdot l⟧', 'Só dois lados: um quadrado tem quatro lados iguais.'],
       ['⟦P = 4 + l⟧', 'Somou em vez de multiplicar: com lado 5, daria ⟦4 + 5 = 9⟧, e o perímetro é 20.']]),
    F('mt4-quad-area', 'MT4', 'Área do quadrado', '⟦!A = l^2⟧',
      [['⟦A⟧', 'área', 'm²'], ['⟦l⟧', 'lado do quadrado', 'm']],
      [['⟦A = 4 \\cdot l⟧', 'Isso é o perímetro (unidade m), e não a área (m²).'],
       ['⟦A = 2 \\cdot l⟧', 'Isso é metade do perímetro, e não uma área.'],
       ['⟦A = l^3⟧', 'Elevou ao cubo: isso é o volume de um cubo, em m³.']]),
    F('mt4-ret', 'MT4', 'Área do retângulo', '⟦!A = b \\cdot h⟧',
      [['⟦A⟧', 'área', 'm²'], ['⟦b⟧', 'base', 'm'], ['⟦h⟧', 'altura', 'm']],
      [['⟦A = 2 \\cdot (b + h)⟧', 'Isso é o perímetro do retângulo, e não a área.'],
       ['⟦A = \\frac{b \\cdot h}{2}⟧', 'Esse é o triângulo de mesma base e altura: o retângulo não tem a metade.'],
       ['⟦A = b + h⟧', 'Somou base e altura: isso não é área, e com 6 e 4 daria ⟦6 + 4 = 10⟧, e não 24.']]),
    F('mt4-tri', 'MT4', 'Área do triângulo', '⟦!A = \\frac{b \\cdot h}{2}⟧',
      [['⟦A⟧', 'área', 'm²'], ['⟦b⟧', 'base', 'm'], ['⟦h⟧', 'altura relativa à base', 'm']],
      [['⟦A = b \\cdot h⟧', 'Esqueceu a metade: essa é a área do retângulo de mesma base e altura.'],
       ['⟦A = \\frac{b + h}{2}⟧', 'Somou base e altura em vez de multiplicar.'],
       ['⟦A = \\frac{b \\cdot h^2}{2}⟧', 'A altura não aparece ao quadrado.']]),
    F('mt4-trap', 'MT4', 'Área do trapézio', '⟦!A = \\frac{(B + b) \\cdot h}{2}⟧',
      [['⟦A⟧', 'área', 'm²'], ['⟦B, b⟧', 'bases maior e menor, paralelas', 'm'], ['⟦h⟧', 'altura (distância entre as bases)', 'm']],
      [['⟦A = (B + b) \\cdot h⟧', 'Esqueceu a divisão por 2: a conta daria o dobro da área.'],
       ['⟦A = \\frac{B \\cdot b \\cdot h}{2}⟧', 'Multiplicou as bases: as bases se somam, e não se multiplicam.'],
       ['⟦A = \\frac{B + b}{2 \\cdot h}⟧', 'Dividiu pela altura em vez de multiplicar por ela.']]),
    F('mt4-circ-a', 'MT4', 'Área do círculo (π ≈ 3,14)', '⟦!A = \\pi \\cdot r^2⟧',
      [['⟦A⟧', 'área do círculo', 'm²'], ['⟦r⟧', 'raio', 'm'], ['⟦\\pi⟧', 'razão entre a circunferência e o diâmetro (≈ 3,14)', ADI]],
      [['⟦A = 2 \\cdot \\pi \\cdot r⟧', 'Isso é o comprimento da circunferência, em metros, e não a área.'],
       ['⟦A = \\pi \\cdot d⟧', 'Isso é um comprimento (π vezes o diâmetro), e não área.'],
       ['⟦A = \\pi \\cdot r^3⟧', 'Elevou o raio ao cubo: o resultado sai em m³, unidade de volume, e não de área.']]),
    F('mt4-circ-c', 'MT4', 'Comprimento da circunferência (π ≈ 3,14)', '⟦!C = 2 \\cdot \\pi \\cdot r⟧',
      [['⟦C⟧', 'comprimento da circunferência', 'm'], ['⟦r⟧', 'raio', 'm'], ['⟦\\pi⟧', 'razão entre a circunferência e o diâmetro (≈ 3,14)', ADI]],
      [['⟦C = \\pi \\cdot r^2⟧', 'Isso é a área do círculo, em m².'],
       ['⟦C = \\pi \\cdot r⟧', 'Falta o 2: π·r é metade da circunferência.'],
       ['⟦C = 2 \\cdot r⟧', 'Isso é o diâmetro, e não o comprimento da circunferência.']]),
    F('mt4-cubo', 'MT4', 'Volume do cubo', '⟦!V = a^3⟧',
      [['⟦V⟧', 'volume', 'm³'], ['⟦a⟧', 'aresta', 'm']],
      [['⟦V = 6 \\cdot a^2⟧', 'Isso é a área total das seis faces, em m².'],
       ['⟦V = a^2⟧', 'Isso é a área de uma face, em m².'],
       ['⟦V = 3 \\cdot a⟧', 'Isso é a soma de três arestas, uma medida de comprimento.']]),
    F('mt4-par', 'MT4', 'Volume do paralelepípedo', '⟦!V = a \\cdot b \\cdot c⟧',
      [['⟦V⟧', 'volume', 'm³'], ['⟦a, b, c⟧', 'as três arestas', 'm']],
      [['⟦V = 2 \\cdot (a \\cdot b + b \\cdot c + a \\cdot c)⟧', 'Isso é a área total do sólido, em m²; volume é o produto das três arestas.'],
       ['⟦V = a + b + c⟧', 'Somou as arestas: isso é um comprimento, e não um volume.'],
       ['⟦V = a \\cdot b⟧', 'Isso é a área da base, em m², e falta a altura c.']]),
    F('mt4-cil', 'MT4', 'Volume do cilindro circular reto (π ≈ 3,14)', '⟦!V = \\pi \\cdot r^2 \\cdot h⟧',
      [['⟦V⟧', 'volume', 'm³'], ['⟦r⟧', 'raio da base', 'm'], ['⟦h⟧', 'altura', 'm'], ['⟦\\pi⟧', 'razão entre a circunferência e o diâmetro (≈ 3,14)', ADI]],
      [['⟦V = \\pi \\cdot r^2⟧', 'É a área da base, em m²: falta multiplicar pela altura.'],
       ['⟦V = \\pi \\cdot r \\cdot h⟧', 'Tem só um raio: ⟦\\pi \\cdot r \\cdot h⟧ dá m², e não m³.'],
       ['⟦V = 2 \\cdot \\pi \\cdot r \\cdot h⟧', 'Isso é a área lateral do cilindro, em m².']]),

    /* ---- MT5: tabelas, gráficos e mapas ---- */
    F('mt5-media', 'MT5', 'Média aritmética simples', '⟦!\\bar{x} = \\frac{\\sum x}{n}⟧',
      [['⟦\\bar{x}⟧', 'média', 'unidade dos dados'], ['⟦\\sum x⟧', 'soma de todos os valores', 'unidade dos dados'], ['⟦n⟧', 'quantidade de valores', ADI]],
      [['⟦\\bar{x} = \\sum x \\cdot n⟧', 'Multiplicou a soma pela quantidade: 2, 4 e 9 dariam ⟦15 \\cdot 3 = 45⟧, e a média é 5.'],
       ['⟦\\bar{x} = \\frac{\\text{maior} + \\text{menor}}{2}⟧', 'É a média entre os extremos, e não a média de todos os valores: 2 e 9 dariam ⟦\\frac{2 + 9}{2} = 5{,}5⟧.'],
       ['⟦\\bar{x} = \\frac{\\sum x}{n + 1}⟧', 'Somou 1 ao número de valores: ⟦\\frac{15}{4} = 3{,}75⟧, e a média é 5.']]),
    F('mt5-perc', 'MT5', 'Percentual de uma contagem em uma tabela', '⟦!p \\, (\\%) = \\frac{100 \\cdot f}{n}⟧',
      [['⟦p⟧', 'percentual da categoria', '%'], ['⟦f⟧', 'frequência absoluta da categoria', ADI], ['⟦n⟧', 'total de respostas ou de dados', ADI]],
      [['⟦p = \\frac{100 \\cdot n}{f}⟧', 'Inverteu: ⟦\\frac{100 \\cdot 40}{12}⟧ daria 333%, e a categoria é 30% do total.'],
       ['⟦p = 100 + \\frac{f}{n}⟧', 'Somou 100 ao quociente: a porcentagem é uma fração do total vezes 100, sem somar.'],
       ['⟦p = \\frac{f}{100 \\cdot n}⟧', 'Dividiu por 100 em vez de multiplicar: daria 0,003, que é uma fração muito pequena.']]),
    F('mt5-dens', 'MT5', 'Densidade demográfica', '⟦!D = \\frac{P}{A}⟧',
      [['⟦D⟧', 'densidade demográfica', 'hab/km²'], ['⟦P⟧', 'número de habitantes', 'hab'], ['⟦A⟧', 'área do território', 'km²']],
      [['⟦D = \\frac{A}{P}⟧', 'Inverteu: ⟦\\frac{12}{3.000}⟧ não é densidade; ela é habitantes por km².'],
       ['⟦D = P \\cdot A⟧', 'Multiplicou: ⟦3.000 \\cdot 12 = 36.000⟧ não tem significado de densidade.'],
       ['⟦D = P - A⟧', 'Subtraiu: habitantes menos km² não têm sentido nessa conta.']])
  ];

  /* Glossário: termo, definição (terminada em ponto), estação. As definições de CT seguem a apostila 12º Censo
     (fontes/apostila-12-censo-completa.txt); a página entre parênteses é a impressa no PDF. */
  var G = function (t, d, mod) { return { t: t, d: d, mod: mod }; };
  var glos = [
    /* ---- CT1: IBGE e 12º Censo (apostila p. 3 a 10) ---- */
    G('IBGE', 'Instituto Brasileiro de Geografia e Estatística, órgão coordenador e produtor de informações estatísticas e geográficas do País, fundado em 1936 (apostila p. 4 e 8).', 'CT1'),
    G('Censo Agropecuário, Florestal e Aquícola', 'Pesquisa censitária sobre a estrutura e a produção agropecuária do País, que investiga todos os estabelecimentos agropecuários situados no território nacional (apostila p. 6).', 'CT1'),
    G('Pesquisa censitária', 'Levantamento que coleta dados de toda a população de um universo determinado (apostila p. 6).', 'CT1'),
    G('Agropecuário', 'Relativo às atividades de agricultura e pecuária, ou seja, à produção vegetal e à criação de animais (apostila p. 7).', 'CT1'),
    G('Florestal', 'Relativo às atividades de cultivo, manejo ou exploração de florestas e matas, nativas ou plantadas, e ao extrativismo florestal (apostila p. 7).', 'CT1'),
    G('Aquícola', 'Relativo à criação e à multiplicação de plantas e animais cujo ciclo de vida se dá, total ou parcialmente, em meio aquático (apostila p. 7).', 'CT1'),
    G('Pronaf', 'Programa que fomenta o desenvolvimento sustentável do meio rural por meio de ações que ampliam a capacidade produtiva e a renda dos agricultores familiares (apostila p. 10).', 'CT1'),
    G('Estrutura permanente', 'Parte do IBGE distribuída na Sede, onde ficam as diretorias e coordenações-gerais, e nas Superintendências Estaduais (SES), ambas ligadas diretamente à presidência (apostila p. 12).', 'CT1'),
    G('Estrutura temporária', 'Departamentos e funções adicionais de caráter temporário, criados para a operação censitária, como o CNQ, os CEQ e os postos censitários (apostila p. 11 a 14).', 'CT1'),
    G('CNQ', 'Centro Nacional de Qualidade, vinculado à Sede, que monitora a qualidade dos dados coletados no censo e orienta os Centros Estaduais de Qualidade (apostila p. 12).', 'CT1'),
    G('CEQ', 'Centro Estadual de Qualidade, vinculado às SES, responsável em nível estadual pelo monitoramento da qualidade dos dados coletados (apostila p. 13).', 'CT1'),
    G('SES', 'Superintendência Estadual do IBGE: são 27, sendo 26 nas capitais e 1 no Distrito Federal (apostila p. 5).', 'CT1'),

    /* ---- CT2: estrutura censitária e instrumentos de trabalho (apostila p. 11 a 22) ---- */
    G('Posto censitário', 'Unidade de apoio temporária, vinculada às SES e às Agências, que atende a um município ou a um conjunto de municípios e serve de base para a supervisão e os recenseadores (apostila p. 13 e 19).', 'CT2'),
    G('AOR', 'Assistente Operacional Regional, que gerencia o posto censitário e garante que as instruções operacionais, técnicas e administrativas sejam observadas (apostila p. 13 e 15).', 'CT2'),
    G('ACI', 'Agente Censitário de Informática, que presta apoio em tecnologia da informação ao AOR (apostila p. 15).', 'CT2'),
    G('ACR', 'Agente Censitário Regional, que supervisiona os recenseadores, faz o treinamento e acompanha o desempenho, a cobertura territorial e os prazos (apostila p. 15 e 16).', 'CT2'),
    G('ACS', 'Agente Censitário Supervisor, que supervisiona o trabalho dos recenseadores, ministra o treinamento deles e faz o elo com o posto censitário (apostila p. 17).', 'CT2'),
    G('Recenseador', 'Responsável pela coleta presencial das informações do censo, em rotas diárias definidas, sob a supervisão de um ACS (apostila p. 15 e 17).', 'CT2'),
    G('Setor censitário', 'Menor área geográfica definida pelo IBGE e unidade territorial de coleta do censo, prioritariamente rural; é a área de trabalho do recenseador (apostila p. 20).', 'CT2'),
    G('Mapa do setor censitário', 'Representação gráfica da área a ser recenseada, que traz no verso a descrição dos seus limites (apostila p. 20).', 'CT2'),
    G('Descritivo do setor', 'Texto que define todo o contorno do setor e orienta o reconhecimento dos limites da área de coleta (apostila p. 20 e 28).', 'CT2'),
    G('Mapa Municipal Estatístico (MME)', 'Mapa com a visão geral de todos os setores censitários do município e de suas vias de acesso, fixado no posto de coleta (apostila p. 20).', 'CT2'),
    G('DMC', 'Dispositivo Móvel de Coleta: tablet usado para registrar e armazenar as informações coletadas em campo (apostila p. 21).', 'CT2'),
    G('Lista de endereços', 'Também chamada de lista prévia: endereços de pesquisas anteriores, enriquecidos com registros administrativos, que o recenseador confirma, inclui ou exclui no DMC (apostila p. 21).', 'CT2'),
    G('Questionário', 'Instrumento usado para registrar as informações sobre os estabelecimentos agropecuários (apostila p. 21).', 'CT2'),
    G('Manual do Recenseador', 'Reúne as orientações para compreender os conceitos, aplicar os procedimentos e usar os sistemas do trabalho de coleta (apostila p. 22).', 'CT2'),

    /* ---- CT3: navegação em campo (apostila p. 23 a 31) ---- */
    G('Legenda', 'Relaciona os símbolos e as cores do mapa aos elementos representados, como estradas, rios, vegetação e construções; deve ser consultada antes de interpretar qualquer símbolo (apostila p. 23 e 24).', 'CT3'),
    G('Escala do mapa', 'Relação de proporção entre a distância no mapa e a distância real no terreno: na escala 1:50.000, 1 cm no mapa equivale a 500 m no terreno (apostila p. 24 e 25).', 'CT3'),
    G('Escala gráfica', 'Escala desenhada no mapa, usada para medir uma distância com os dedos (polegar e indicador) e transferir essa medida para o trecho desejado (apostila p. 25).', 'CT3'),
    G('Imagem de satélite', 'Imagem real do terreno vista de cima, que ajuda a reconhecer rios, estradas, plantações e galpões e a se orientar em campo (apostila p. 26).', 'CT3'),
    G('Interpretação de imagem de satélite', 'Observar forma, tamanho, localização e cor dos elementos: rotatórias aparecem como círculos e a pastagem tem tons de verde (apostila p. 26 e 27).', 'CT3'),
    G('Perímetro do setor', 'Texto que descreve todo o limite do setor a partir das linhas que o delimitam, como rios, córregos e estradas (apostila p. 28 e 29).', 'CT3'),
    G('Linha seca', 'Reta que define um limite de setor sem materialização no terreno: liga um ponto de referência visível a outro ou fica a uma distância fixa de um elemento visível (apostila p. 29).', 'CT3'),

    /* ---- CT4: divisão territorial e estruturas territoriais (apostila p. 32 a 42) ---- */
    G('Estado (UF)', 'Unidade federativa autônoma de maior abrangência territorial na organização político-administrativa do Brasil; o Distrito Federal é a UF onde fica a sede do Governo Federal (apostila p. 32).', 'CT4'),
    G('Município', 'Unidade federativa autônoma de caráter local, que divide integralmente os estados; o Brasil tem 5.569 municípios (apostila p. 32).', 'CT4'),
    G('Distrito', 'Área que divide integralmente os municípios, criada por lei municipal para organizar a administração e o planejamento; não tem autonomia administrativa (apostila p. 32).', 'CT4'),
    G('Subdistrito', 'Subdivisão de distritos de grandes cidades; existem cerca de 645 no Brasil, e a maior parte dos municípios não os possui (apostila p. 33).', 'CT4'),
    G('Geocódigo do setor', 'Código que identifica cada setor censitário de forma única, reunindo UF, município, distrito, subdistrito e número do setor (apostila p. 34).', 'CT4'),
    G('Aglomerado rural', 'Conjunto de domicílios normalmente distantes entre si não mais de 50 m e separados de franjas de cidades e vilas por mais de 1 km, exceto os núcleos urbanos (apostila p. 36).', 'CT4'),
    G('Quartel e base militar', 'Setor de instalação administrada por comando das forças armadas, quando tem pelo menos 50 habitantes permanentes há mais de um ano (apostila p. 37).', 'CT4'),
    G('Agrovila', 'Setor com mais de 50 domicílios associados a projetos de assentamento, com concentração de estabelecimentos agropecuários (apostila p. 38).', 'CT4'),
    G('Agrupamento indígena', 'Setor com 15 ou mais indivíduos indígenas em moradias contíguas, unidos por vínculos familiares ou comunitários (apostila p. 37).', 'CT4'),
    G('Agrupamento quilombola', 'Setor com 15 ou mais indivíduos autodeclarados quilombolas em moradias contíguas, unidos por vínculos familiares ou comunitários (apostila p. 38).', 'CT4'),
    G('Unidade prisional', 'Setor relacionado às unidades prisionais que abrigam mais de 50 presos permanentes (apostila p. 37).', 'CT4'),
    G('Área de Interesse Operacional (AIO)', 'Recorte independente dos setores que indica a presença efetiva ou potencial de povos e comunidades tradicionais; pode ser menor, maior ou cobrir um município inteiro (apostila p. 41).', 'CT4'),
    G('Povos e Comunidades Tradicionais (PCTs)', 'Grupos culturalmente diferenciados, que se reconhecem como tais e usam territórios e recursos naturais como condição para a sua reprodução cultural, social e econômica (apostila p. 39).', 'CT4'),
    G('Pertencimento étnico', 'Autodeclaratório: a identificação é registrada com base na declaração do próprio informante, sem questionamentos, julgamentos ou tentativas de correção (apostila p. 40).', 'CT4'),

    /* ---- CT5: endereço e coordenadas geográficas (apostila p. 43 a 50) ---- */
    G('Endereço', 'Texto que identifica de forma adequada uma unidade construída ou em construção dentro de um município, seguindo o padrão do CNEFE (apostila p. 43).', 'CT5'),
    G('Logradouro', 'Área pública de circulação de pessoas, veículos e mercadorias, reconhecida pela comunidade, como uma estrada, rodovia, travessa, acesso ou rio (apostila p. 43 e 44).', 'CT5'),
    G('Localidade', 'Nome pelo qual é conhecido o local ou a região do endereço; nas áreas rurais, indica povoados, lugarejos, assentamentos e comunidades (apostila p. 44).', 'CT5'),
    G('CEP', 'Código de Endereçamento Postal, cadastro dos Correios formado por oito dígitos, atribuído a uma área de endereçamento (apostila p. 45).', 'CT5'),
    G('Número e modificador', 'O número indica a posição da edificação no logradouro; o modificador é alfanumérico e diferencia posições com a mesma numeração (apostila p. 46).', 'CT5'),
    G('Complemento', 'Informação que diferencia unidades com a mesma posição no logradouro, como lote, gleba, casa, sala, sobrado ou andar (apostila p. 46).', 'CT5'),
    G('Ponto de referência', 'Descrição de pontos fixos e estáveis, precedida de expressões como "ao lado do" ou "em frente a"; é obrigatória quando o endereço não tem número nem complemento (apostila p. 46 e 47).', 'CT5'),
    G('Sigilo estatístico', 'Obrigação legal do IBGE de preservar as informações; por isso não se pode identificar pessoas nos componentes do endereço (apostila p. 47).', 'CT5'),
    G('Coordenadas geográficas', 'Sistema de latitude e longitude que permite localizar qualquer ponto da superfície terrestre; nas áreas rurais, a captura é feita manualmente com o DMC (apostila p. 48 e 49).', 'CT5'),
    G('Latitude', 'Afastamento, em graus, da linha do Equador, de 0° a 90°, para norte ou para sul (apostila p. 48).', 'CT5'),
    G('Longitude', 'Afastamento, em graus, do meridiano de Greenwich, de 0° a 180°, para leste ou para oeste (apostila p. 48).', 'CT5'),
    G('Captura de coordenadas em área rural', 'O recenseador posiciona o DMC no local correto e registra o ponto na entrada da edificação que representa a sede do estabelecimento, caso haja (apostila p. 49).', 'CT5'),

    /* ---- CT6: estabelecimento agropecuário e produtores sem área (apostila p. 51 a 58) ---- */
    G('Estabelecimento agropecuário', 'Toda unidade de produção ou exploração dedicada, total ou parcialmente, a atividades agropecuárias, florestais e aquícolas, independentemente de tamanho, forma jurídica, localização ou valor da produção (apostila p. 55).', 'CT6'),
    G('Unidade recenseável', 'Unidade com produção ou exploração, total ou parcial, dedicada à atividade agropecuária, florestal ou aquícola; só ela tem as informações recenseadas (apostila p. 51 e 52).', 'CT6'),
    G('Produção de subsistência', 'Produção voltada a atender às necessidades vitais do produtor e de sua família; se parte dela é vendida ou trocada, o objetivo continua sendo o sustento (apostila p. 53).', 'CT6'),
    G('Data de referência', 'Momento específico ao qual as informações coletadas devem se referir (apostila p. 51).', 'CT6'),
    G('Período de referência', 'Intervalo de tempo considerado para o levantamento de determinadas informações, como o ano de 2025 (apostila p. 51).', 'CT6'),
    G('Sede do estabelecimento', 'Local destinado à administração dos trabalhos do estabelecimento, que deve estar na área dele; em muitos casos é a residência do produtor (apostila p. 61).', 'CT6'),
    G('Áreas não contínuas', 'Áreas separadas que formam um único estabelecimento se estiverem no mesmo município, usarem os mesmos recursos técnicos e humanos e tiverem uma única administração (apostila p. 61 e 62).', 'CT6'),
    G('Produtor sem área', 'Produtor que desenvolve uma atividade sem área própria ou espaço delimitado, usando recursos naturais ou áreas disponíveis temporariamente, como o extrativista e o produtor de mel em matas (apostila p. 57).', 'CT6'),
    G('Aquicultura', 'Criação de peixes, camarões, moluscos, jacarés e rãs (apostila p. 56).', 'CT6'),
    G('Pesque-pague', 'É estabelecimento agropecuário quando nele há criação e engorda de peixes; apenas a compra de peixes já criados não o caracteriza (apostila p. 56).', 'CT6'),
    G('Atividades não recenseáveis', 'Criação de pássaros, cães e gatos, e de animais para experimentos de laboratório, produção de soros e vacinas, não é atividade agropecuária, florestal ou aquícola (apostila p. 54).', 'CT6'),
    G('Lavoura temporária', 'Plantação que nasce, cresce e é colhida no mesmo ano, como milho, feijão, arroz e soja (apostila p. 55).', 'CT6'),
    G('Lavoura permanente', 'Plantação que é plantada uma vez e continua dando frutos por muitos anos, como café, laranja e uva (apostila p. 56).', 'CT6'),
    G('Horticultura', 'Produção de legumes, verduras, plantas medicinais, condimentares e cogumelos (apostila p. 56).', 'CT6'),

    /* ---- CT7: situações especiais e encerramento (apostila p. 59 a 68) ---- */
    G('Sucessão', 'Transmissão de direitos, obrigações e bens de uma pessoa para outra depois da sua morte (apostila p. 64).', 'CT7'),
    G('Partilha', 'Divisão de bens, de herança ou de lucros (apostila p. 65).', 'CT7'),
    G('Litígio', 'Disputa, pendência ou questão judicial (apostila p. 65).', 'CT7'),
    G('Exploração comunitária', 'Área usada coletivamente por diferentes produtores: se as famílias dividem a produção, preenche-se um questionário; se cada família decide a sua produção, um para cada família (apostila p. 66).', 'CT7'),
    G('Estabelecimento de indústria', 'Quando a atividade principal é a indústria, investiga-se só a parte ligada à atividade agropecuária, florestal ou aquícola; os dados industriais vêm de outras pesquisas do IBGE (apostila p. 59).', 'CT7'),
    G('Boitel (confinamento de gado)', 'A unidade só é estabelecimento agropecuário se tiver animais próprios ou outra atividade agropecuária; os animais de terceiros são contados no estabelecimento do proprietário (apostila p. 59).', 'CT7'),
    G('Propriedade rural e estabelecimento', 'Nem toda propriedade rural é estabelecimento agropecuário: sítios de lazer e unidades produtoras de vacinas, por exemplo, não o são (apostila p. 60).', 'CT7'),
    G('Estabelecimento novo ou sem produção', 'Deve ser recenseado se existia na data de referência, mesmo sem produção no período, como no caso de perda de produção por razões climáticas (apostila p. 65 e 66).', 'CT7'),

    /* ---- PT1: compreensão de texto e vocabulário ---- */
    G('Sinônimo', 'Palavra de sentido igual ou muito próximo ao de outra, que pode substituí-la no contexto sem alterar o sentido do texto.', 'PT1'),
    G('Antônimo', 'Palavra de sentido oposto ao de outra, como claro e escuro, ou alto e baixo.', 'PT1'),
    G('Homônimo', 'Palavra igual a outra na pronúncia e/ou na escrita, mas de sentido diferente (homógrafas, homófonas ou perfeitas), como manga (fruta) e manga (de camisa).', 'PT1'),
    G('Parônimo', 'Palavra parecida com outra na escrita ou na pronúncia, mas de sentido diferente, como retificar (corrigir) e ratificar (confirmar).', 'PT1'),
    G('Polissemia', 'Propriedade de uma palavra ter mais de um sentido, definido pelo contexto, como cabo de ferramenta e cabo militar.', 'PT1'),
    G('Anáfora', 'Retomada de um termo já citado no texto, feita por pronome ou sinônimo; a catáfora faz o contrário e anuncia o que vem depois.', 'PT1'),
    G('Coesão textual', 'Recursos que ligam as partes do texto, como pronomes, conectivos e sinônimos, retomando o que já foi dito.', 'PT1'),

    /* ---- PT2: pontuação, ortografia e acentuação ---- */
    G('Ponto e vírgula', 'Sinal que separa itens de uma enumeração complexa e orações coordenadas longas, com pausa maior que a da vírgula e menor que a do ponto.', 'PT2'),
    G('Dois-pontos', 'Sinal que introduz uma fala, uma enumeração ou uma explicação sobre o que foi dito antes.', 'PT2'),
    G('Paroxítona', 'Palavra cuja sílaba tônica é a penúltima; leva acento gráfico só nas terminações previstas, como l, n, r, x, ps, ã, ão, ei(s), on(s), i, um, us e ditongo oral (história).', 'PT2'),
    G('Oxítona', 'Palavra cuja sílaba tônica é a última; leva acento quando termina em a(s), e(s), o(s), em ou ens, como avó, café e também.', 'PT2'),
    G('Trema', 'Sinal que não se usa mais em palavras portuguesas desde o Acordo Ortográfico (de 1990, em vigor no Brasil desde 2009): escreve-se frequente e linguiça. Continua em nomes estrangeiros e derivados, como Müller e mülleriano.', 'PT2'),
    G('Hífen', 'Sinal usado depois de prefixo quando a palavra começa por h (anti-higiênico, super-homem; exceto co- e re-: coerdeiro, reeleição) ou quando o prefixo termina na mesma vogal que inicia a palavra (micro-ondas).', 'PT2'),

    /* ---- PT3: classes de palavras e concordância ---- */
    G('Substantivo', 'Palavra que nomeia seres, coisas, lugares e sentimentos; pode ser comum ou próprio.', 'PT3'),
    G('Adjetivo', 'Palavra que caracteriza um substantivo e concorda com ele em gênero e número.', 'PT3'),
    G('Advérbio', 'Palavra que modifica um verbo, um adjetivo ou outro advérbio, indicando circunstância de modo, tempo, lugar ou intensidade.', 'PT3'),
    G('Conjunção', 'Palavra que liga orações ou termos de mesma função, como e, mas, porque e embora.', 'PT3'),
    G('Concordância verbal', 'Acordo do verbo com o núcleo do sujeito em pessoa e número: "Os testes chegaram", e não "chegou".', 'PT3'),
    G('Concordância nominal', 'Acordo, em gênero e número, entre o substantivo e as palavras que se referem a ele, como artigo, adjetivo, pronome e numeral.', 'PT3'),

    /* ---- PT4: regência, verbos e pronomes ---- */
    G('Regência verbal', 'Relação entre o verbo e seus complementos, que pode exigir preposição: obedecer a alguém e assistir ao jogo.', 'PT4'),
    G('Regência nominal', 'Relação entre um nome e seu complemento, que exige preposição: necessário a, ansioso por e leal a.', 'PT4'),
    G('Crase', 'Fusão da preposição a com o artigo feminino a(s) ou com aquele(s), aquela(s) e aquilo, marcada pelo acento grave (à, às).', 'PT4'),
    G('Vozes do verbo', 'Ativa: o sujeito pratica a ação; passiva: o sujeito sofre a ação; reflexiva: o sujeito pratica e sofre a ação.', 'PT4'),
    G('Verbo regular e irregular', 'O verbo regular segue o modelo da sua conjugação, como cantar e vender; o irregular muda o radical ou as terminações, como ser, ter e fazer.', 'PT4'),
    G('Pronome relativo', 'Pronome que retoma um antecedente e inicia uma oração adjetiva, como que, quem, o qual e cujo.', 'PT4'),
    G('Pronome oblíquo', 'Pronome que completa o sentido do verbo na função de complemento, como me, te, lhe, o, a, nos e lhes.', 'PT4'),

    /* ---- MT1: números naturais, inteiros e racionais ---- */
    G('Múltiplo', 'Produto de um número natural por outro número natural; zero é múltiplo de qualquer número.', 'MT1'),
    G('Divisor', 'Número que divide outro exatamente, ou seja, com resto zero.', 'MT1'),
    G('Número primo', 'Número natural maior que 1 que tem exatamente dois divisores positivos, 1 e ele mesmo, como 2, 3, 5 e 7.', 'MT1'),
    G('Número inteiro', 'Número natural, seus opostos e o zero: ..., −2, −1, 0, 1, 2, ...', 'MT1'),
    G('Número racional', 'Número que pode ser escrito como fração de dois inteiros, com denominador diferente de zero, como 3/4 ou 0,5.', 'MT1'),
    G('MMC', 'Menor múltiplo comum positivo de dois ou mais números; serve para somar frações com denominadores diferentes.', 'MT1'),
    G('MDC', 'Maior divisor comum de dois ou mais números; serve para repartir quantidades em grupos iguais e o maior possível.', 'MT1'),

    /* ---- MT2: razão, proporção, regra de três, porcentagem ---- */
    G('Razão', 'Quociente de dois números ou grandezas, escrito a/b com b diferente de zero; compara as duas quantidades.', 'MT2'),
    G('Proporção', 'Igualdade entre duas razões, a/b = c/d; nela, o produto dos extremos é igual ao produto dos meios (a·d = b·c).', 'MT2'),
    G('Grandezas diretamente proporcionais', 'Duas grandezas em que, ao dobrar uma, a outra também dobra; a razão entre os valores correspondentes é constante.', 'MT2'),
    G('Grandezas inversamente proporcionais', 'Duas grandezas em que, ao dobrar uma, a outra cai à metade; o produto dos valores correspondentes é constante.', 'MT2'),
    G('Regra de três simples', 'Método para achar um valor desconhecido a partir de três valores conhecidos de duas grandezas proporcionais.', 'MT2'),
    G('Porcentagem', 'Razão de centésimo: 25% é o mesmo que 25/100 ou 0,25; 100% é o total inteiro, igual a 1.', 'MT2'),
    G('Divisão proporcional', 'Repartição de uma quantidade em partes proporcionais a números dados: 120 em 2 : 3 dá 48 e 72.', 'MT2'),

    /* ---- MT3: equações do 1º grau e medidas ---- */
    G('Equação do 1º grau', 'Igualdade com uma incógnita de expoente 1, como 3x + 4 = 19, resolvida com operações inversas que isolam a incógnita.', 'MT3'),
    G('Incógnita', 'Letra que representa o valor desconhecido em uma equação, a ser determinado pela resolução.', 'MT3'),
    G('Sistema métrico decimal', 'Sistema de unidades decimais. Nas medidas de comprimento, cada unidade vale 10 vezes a menor seguinte: 1 m = 10 dm = 100 cm = 1.000 mm.', 'MT3'),
    G('Hectare (ha)', 'Unidade de área igual a 10.000 m²; 1 km² equivale a 100 ha.', 'MT3'),
    G('Litro (L)', 'Unidade de capacidade igual a 1 dm³; 1 m³ equivale a 1.000 L.', 'MT3'),
    G('Velocidade média', 'Distância percorrida dividida pelo tempo gasto: v = d/t, em km/h quando d está em km e t em h.', 'MT3'),
    G('Conversão de medidas', 'Troca de unidade feita por multiplicação ou divisão pelo fator de conversão, como 2 ha = 20.000 m².', 'MT3'),

    /* ---- MT4: áreas, perímetros e volumes ---- */
    G('Perímetro', 'Soma das medidas dos lados de uma figura plana, isto é, o comprimento do seu contorno.', 'MT4'),
    G('Área', 'Medida da superfície de uma figura plana, expressa em unidades quadradas, como m² ou ha.', 'MT4'),
    G('Volume', 'Medida do espaço ocupado por um sólido, expressa em unidades cúbicas, como m³; 1 m³ equivale a 1.000 L.', 'MT4'),
    G('Trapézio', 'Quadrilátero com dois lados paralelos (bases B e b) e altura h; sua área é (B + b)·h/2.', 'MT4'),
    G('Círculo', 'Figura plana de raio r; sua área é π·r² e o comprimento da circunferência é 2·π·r, com π ≈ 3,14.', 'MT4'),
    G('Cubo', 'Sólido de seis faces quadradas iguais, com aresta a; volume a³ e área total 6·a².', 'MT4'),
    G('Paralelepípedo retângulo (bloco retangular)', 'Sólido de seis faces retangulares, duas a duas iguais, com arestas a, b e c; volume a·b·c.', 'MT4'),

    /* ---- MT5: tabelas, gráficos e mapas ---- */
    G('Escala numérica', 'Razão entre a distância no mapa e a distância real; a escala 1:50.000 significa que 1 cm no mapa equivale a 50.000 cm no terreno.', 'MT5'),
    G('Frequência absoluta', 'Quantidade de vezes que um valor aparece em um conjunto de dados ou em uma tabela.', 'MT5'),
    G('Frequência relativa', 'Frequência absoluta dividida pelo total de dados; em porcentagem, multiplica-se o resultado por 100.', 'MT5'),
    G('Média aritmética simples', 'Soma dos valores dividida pela quantidade deles; para 2, 4 e 9, a média é 5.', 'MT5'),
    G('Densidade demográfica', 'Número de habitantes dividido pela área, em habitantes por km²; mostra quantas pessoas há em cada km².', 'MT5'),
    G('Gráfico de barras', 'Gráfico em que o comprimento ou a altura de cada barra é proporcional ao valor que ela representa.', 'MT5'),
    G('Croqui', 'Desenho simples, sem escala exata, que mostra a posição relativa de lugares, vias e referências.', 'MT5')
  ];

  /* Grandeza e unidade: [grandeza, unidade correta, estação, família]. Os distratores saem de outras unidades,
     de preferência da mesma família. */
  var U = function (g, u, mod, fam, nota) { return { g: g, u: u, mod: mod, fam: fam, nota: nota || '' }; };
  var unidades = [
    U('área total de uma fazenda', 'hectare (ha)', 'MT3', 'area', '1 ha = 10.000 m².'),
    U('área de uma sala', 'metro quadrado (m²)', 'MT4', 'area'),
    U('área de um estado', 'quilômetro quadrado (km²)', 'MT3', 'area', '1 km² = 100 ha.'),
    U('capacidade de um tanque de combustível', 'litro (L)', 'MT3', 'vol', '1 m³ = 1.000 L.'),
    U('volume de uma cisterna', 'metro cúbico (m³)', 'MT4', 'vol'),
    U('distância entre duas cidades', 'quilômetro (km)', 'MT3', 'comp', '1 km = 1.000 m.'),
    U('comprimento de uma cerca', 'metro (m)', 'MT4', 'comp'),
    U('massa de feijão colhido por um produtor', 'quilograma (kg)', 'MT3', 'massa'),
    U('duração de uma entrevista', 'minuto (min)', 'MT3', 'tempo', '1 h = 60 min.'),
    U('tempo de deslocamento até o setor', 'hora (h)', 'MT3', 'tempo'),
    U('velocidade de um veículo na estrada', 'quilômetro por hora (km/h)', 'MT3', 'vel'),
    U('latitude de um ponto', 'grau (°)', 'CT5', 'ang', 'Vai de 0° a 90°.'),
    U('densidade demográfica de um município', 'habitante por quilômetro quadrado (hab/km²)', 'MT5', 'dens'),
    U('porcentagem de uma parte do total', 'por cento (%)', 'MT2', 'prop', 'A porcentagem compara a parte com 100 partes do total.'),
    U('razão entre duas medidas na mesma unidade', 'adimensional (não tem unidade)', 'MT2', 'ad', 'Com a mesma unidade, as unidades se cancelam.'),
    U('escala de um mapa 1:50.000', 'adimensional (não tem unidade)', 'CT3', 'ad', 'A escala é uma razão: 1 cm no mapa equivale a 50.000 cm no terreno.')
  ];

  /* Números-âncora. src: 'edital' (prova e edital), 'apostila' (conferido por fontes/) ou 'mat' (conversões). */
  var A = function (g, n, t, mod, src) { return { g: g, n: n, t: t, mod: mod, src: src }; };
  var ancoras = [
    A('Prova', '60 questões', 'objetivas: 15 de Língua Portuguesa, 15 de Matemática e 30 de Conhecimentos Técnicos (Edital 03/2026, item 10).', 'CT1', 'edital'),
    A('Prova', '4 horas', 'de duração da prova objetiva, aplicada em 31/01/2027.', 'CT1', 'edital'),
    A('Prova', '18 pontos', 'no mínimo no total (30%) para ser aprovado, com pelo menos 1 ponto em cada disciplina (item 11 do edital).', 'CT1', 'edital'),
    A('Prova', '30 de 60', 'questões são de Conhecimentos Técnicos: é a metade da prova e o primeiro critério de desempate.', 'CT1', 'edital'),
    A('Recenseador', '27.279 vagas', 'no edital 03/2026 (item 1.1), para a função de Recenseador.', 'CT1', 'edital'),
    A('Recenseador', 'Ensino fundamental completo', 'é o pré-requisito de escolaridade (item 3.2).', 'CT1', 'edital'),
    A('Recenseador', '40 horas semanais', 'é a jornada de trabalho do recenseador (item 3.3).', 'CT1', 'edital'),
    A('Recenseador', '18 anos', 'é a idade mínima na contratação (item 3.8, letra e).', 'CT1', 'edital'),
    A('Censo', '1920', 'ano do primeiro Censo Agropecuário do Brasil (apostila p. 8).', 'CT1', 'apostila'),
    A('Censo', '1936', 'ano em que foi fundado o IBGE (apostila p. 8).', 'CT1', 'apostila'),
    A('Censo', '2027', 'ano da coleta do 12º Censo Agropecuário, Florestal e Aquícola, com dados de referência de 2026 (apostila p. 9).', 'CT1', 'apostila'),
    A('IBGE', '27 SES', 'Superintendências Estaduais: 26 nas capitais e 1 no Distrito Federal (apostila p. 5).', 'CT1', 'apostila'),
    A('IBGE', '566 agências', 'municipais, ligadas à Presidência do IBGE (apostila p. 5).', 'CT1', 'apostila'),
    A('Censo', '36 mil', 'profissionais temporários a serem contratados por processos seletivos simplificados (apostila p. 11).', 'CT2', 'apostila'),
    A('Censo', '5,1 milhões', 'de estabelecimentos agropecuários que o censo investiga (apostila p. 9).', 'CT6', 'apostila'),
    A('Divisão', '5.569', 'municípios brasileiros (apostila p. 32).', 'CT4', 'apostila'),
    A('Divisão', '645', 'subdistritos, aproximadamente, no Brasil (apostila p. 33).', 'CT4', 'apostila'),
    A('Setor', '50 m', 'é a distância máxima que separa os domicílios de um aglomerado rural (apostila p. 36).', 'CT4', 'apostila'),
    A('Setor', '1 km', 'é a separação de mais de 1 km de cidades e vilas que caracteriza um aglomerado rural, salvo núcleos urbanos (apostila p. 36).', 'CT4', 'apostila'),
    A('Setor', '15 indivíduos', 'é o mínimo para um agrupamento indígena ou quilombola (apostila p. 37 e 38).', 'CT4', 'apostila'),
    A('Setor', '50 habitantes', 'permanentes há mais de um ano: mínimo para quartel e para acampamento (apostila p. 37).', 'CT4', 'apostila'),
    A('Setor', 'mais de 50 domicílios', 'é o critério da agrovila (apostila p. 38).', 'CT4', 'apostila'),
    A('Endereço', 'oito dígitos', 'do CEP, código de endereçamento postal dos Correios (apostila p. 45).', 'CT5', 'apostila'),
    A('Coordenadas', '0° a 90°', 'é a faixa da latitude, para norte ou para sul da linha do Equador (apostila p. 48).', 'CT5', 'apostila'),
    A('Coordenadas', '0° a 180°', 'é a faixa da longitude, para leste ou para oeste do meridiano de Greenwich (apostila p. 48).', 'CT5', 'apostila'),
    A('Escala', '1:50.000', 'significa 1 cm no mapa = 50.000 cm no terreno, isto é, 500 m (apostila p. 24).', 'CT3', 'apostila'),
    A('Estabelecimento', 'quatro condições', 'para áreas não contínuas formarem um só estabelecimento: mesmo município, mesmos recursos técnicos e humanos e uma única administração (apostila p. 61 e 62).', 'CT6', 'apostila'),
    A('Conversão', '1 ha = 10.000 m²', 'o hectare tem 10.000 metros quadrados.', 'MT3', 'mat'),
    A('Conversão', '1 km² = 100 ha', 'um quilômetro quadrado tem 100 hectares.', 'MT3', 'mat'),
    A('Conversão', '1 m³ = 1.000 L', 'um metro cúbico tem 1.000 litros.', 'MT3', 'mat'),
    A('Conversão', '1 km = 1.000 m', 'um quilômetro tem 1.000 metros.', 'MT3', 'mat'),
    A('Conversão', '1 m² = 10.000 cm²', 'porque 100 × 100 = 10.000.', 'MT3', 'mat'),
    A('Conversão', '1 h = 60 min', 'e 1 min = 60 s.', 'MT3', 'mat'),
    A('Porcentagem', '100% = 1', 'é o total inteiro, usado como fator; 50% = 0,5 = 1/2.', 'MT2', 'mat'),
    A('Geometria', 'π ≈ 3,14', 'é o valor usado nas contas de círculo deste app.', 'MT4', 'mat')
  ];

  /* Conteúdo programático do edital 03/2026 (Anexo III). Os textos são os do edital, e os subitens são as partes dele. */
  var s = function (id, t, mods) { return { id: id, t: t, mods: mods }; };
  var edital = [
    { n: 'Port', titulo: 'Língua Portuguesa', sub: [
      s('Port I', 'Compreensão de texto', ['PT1', 'PT5']),
      s('Port II', 'Significação das palavras: sinônimos, antônimos e homônimos', ['PT1', 'PT5']),
      s('Port III', 'Pontuação. Estrutura e sequência lógica de frases e parágrafos', ['PT1', 'PT2']),
      s('Port IV', 'Ortografia oficial. Acentuação gráfica', ['PT2']),
      s('Port V', 'Classes das palavras', ['PT3']),
      s('Port VI', 'Concordância nominal e verbal', ['PT3']),
      s('Port VII', 'Regência nominal e verbal', ['PT4']),
      s('Port VIII', 'Emprego dos verbos regulares e irregulares. Vozes dos verbos', ['PT4']),
      s('Port IX', 'Emprego dos pronomes', ['PT4'])
    ] },
    { n: 'Mat', titulo: 'Matemática', sub: [
      s('Mat I', 'Números naturais: operações e propriedades. Múltiplos e divisores', ['MT1', 'MT6']),
      s('Mat II', 'Números inteiros e racionais: operações e propriedades', ['MT1', 'MT6']),
      s('Mat III', 'Números e grandezas proporcionais. Razão e proporção. Divisão proporcional. Regra de três simples. Porcentagem', ['MT2']),
      s('Mat IV', 'Equações do 1º grau', ['MT3']),
      s('Mat V', 'Medidas de comprimento, superfície, volume, massa e tempo. Conversão de medidas. Sistema métrico decimal', ['MT3', 'MT6']),
      s('Mat VI', 'Cálculo de áreas, perímetros e volumes', ['MT4']),
      s('Mat VII', 'Leitura e interpretação de tabelas, gráficos e quadros informativos', ['MT5']),
      s('Mat VIII', 'Leitura e interpretação de mapas, croquis, esquemas e representações gráficas', ['MT5'])
    ] },
    { n: 'CT', titulo: 'Conhecimentos Técnicos (apostila do 12º Censo)', sub: [
      s('CT1', 'IBGE e 12º Censo Agropecuário (apostila p. 3 a 10)', ['CT1', 'CT8']),
      s('CT2', 'Estrutura censitária e instrumentos de trabalho (apostila p. 11 a 22)', ['CT2']),
      s('CT3', 'Navegação em campo (apostila p. 23 a 31)', ['CT3']),
      s('CT4', 'Divisão territorial e estruturas territoriais (apostila p. 32 a 42)', ['CT4']),
      s('CT5', 'Endereço e coordenadas geográficas (apostila p. 43 a 50)', ['CT5']),
      s('CT6', 'Estabelecimento agropecuário e produtores sem área (apostila p. 51 a 58)', ['CT6']),
      s('CT7', 'Situações especiais e encerramento (apostila p. 59 a 68)', ['CT7'])
    ] }
  ];

  /* Jogo "Entra no Censo?": v = o recenseador coleta; p = página da apostila; fonte = trecho literal conferido pelo teste. */
  var casos = [
    {"mod":"CT6","s":"Casa com quintal: horta, galinhas e frutas só para o lazer dos moradores.","v":false,"why":"Produção só para lazer ou passatempo não é coletada.","p":53,"fonte":"apenas produção para lazer ou passatempo"},
    {"mod":"CT6","s":"Família que depende do que planta para comer e às vezes vende uma sobra.","v":true,"why":"Produção de subsistência é investigada, mesmo com venda eventual.","p":53,"fonte":"Produção de subsistência"},
    {"mod":"CT6","s":"Canil que cria cães para vender.","v":false,"why":"Criação de cães não é atividade agropecuária, mesmo com venda.","p":54,"fonte":"Atividades de criação de pássaros, cães, gatos e de animais"},
    {"mod":"CT6","s":"Criatório comercial de pássaros.","v":false,"why":"Criação de pássaros não é atividade agropecuária.","p":54,"fonte":"Atividades de criação de pássaros, cães, gatos e de animais"},
    {"mod":"CT6","s":"Biotério que cria animais para experiências de laboratório.","v":false,"why":"Animais para laboratório ficam de fora.","p":54,"fonte":"destinados a experiências de laboratórios"},
    {"mod":"CT6","s":"Unidade que cria animais para produzir soros e vacinas.","v":false,"why":"Produção de soros e vacinas fica de fora.","p":54,"fonte":"à produção de soros"},
    {"mod":"CT6","s":"Escola rural em um terreno grande, sem exploração agropecuária.","v":false,"why":"Lojas, escolas, hospitais e igrejas sem exploração agropecuária não são unidades recenseáveis.","p":51,"fonte":"como lojas, escolas"},
    {"mod":"CT6","s":"Horta em área urbana que vende verduras na feira.","v":true,"why":"A localização, rural ou urbana, não importa.","p":55,"fonte":"Localização (área rural ou urbana)"},
    {"mod":"CT6","s":"Sítio bem pequeno, com produção de baixo valor destinada à venda.","v":true,"why":"Tamanho do estabelecimento e valor da produção não importam.","p":55,"fonte":"Valor da produção."},
    {"mod":"CT6","s":"Cultivo comercial de cogumelos.","v":true,"why":"Cogumelos fazem parte da horticultura.","p":56,"fonte":"condimentares e cogumelos"},
    {"mod":"CT6","s":"Alface produzida para venda em hidroponia, sem solo.","v":true,"why":"Cultivo em outros meios, como hidroponia, é atividade agropecuária.","p":56,"fonte":"Tais como a hidroponia"},
    {"mod":"CT6","s":"Apiário que cria abelhas para vender mel.","v":true,"why":"Abelhas são criação de animais.","p":56,"fonte":"galinhas, abelhas etc."},
    {"mod":"CT6","s":"Criação de jacarés para venda.","v":true,"why":"Jacarés fazem parte da aquicultura.","p":56,"fonte":"Criação de peixes, camarões, moluscos, jacarés e rãs"},
    {"mod":"CT6","s":"Criação de rãs para venda.","v":true,"why":"Rãs fazem parte da aquicultura.","p":56,"fonte":"Criação de peixes, camarões, moluscos, jacarés e rãs"},
    {"mod":"CT6","s":"Pesque-pague que cria e engorda os próprios peixes.","v":true,"why":"Com criação e engorda, o pesque-pague é estabelecimento agropecuário.","p":56,"fonte":"O pesque-pague é considerado estabelecimento agropecuário"},
    {"mod":"CT6","s":"Pesque-pague que só compra peixes já criados.","v":false,"why":"Somente compra de peixes criados não conta.","p":56,"fonte":"somente compra de peixes criados, não deve ser considerado"},
    {"mod":"CT6","s":"Coleta de açaí em mata nativa para venda.","v":true,"why":"Exploração de matas nativas, com coleta de frutos, é investigada.","p":56,"fonte":"babaçu, açaí, buriti"},
    {"mod":"CT6","s":"Apicultor sem área própria nem arrendada que instala colmeias na mata para vender mel.","v":true,"why":"É produtor sem área: registra a atividade e aplica o questionário.","p":57,"fonte":"Produtor de mel que instala colmeias em matas"},
    {"mod":"CT6","s":"Criador que mantém bois na beira de uma estrada e os vende.","v":true,"why":"Criador em beira de estrada é produtor sem área.","p":57,"fonte":"Criador de animais em beira de estradas"},
    {"mod":"CT7","s":"Confinamento (boitel) só com gado de terceiros e nenhuma outra atividade agropecuária.","v":false,"why":"Sem animais próprios nem outra atividade, não é estabelecimento; o gado conta no estabelecimento do dono.","p":59,"fonte":"só serão consideradas estabelecimentos agropecuários se"},
    {"mod":"CT7","s":"Confinamento (boitel) que também tem gado próprio.","v":true,"why":"Com animais próprios, é estabelecimento; os de terceiros contam no do dono.","p":59,"fonte":"possuírem animais próprios"},
    {"mod":"CT7","s":"Sítio usado somente para lazer, sem atividade que deva ser recenseada.","v":false,"why":"Nem toda propriedade rural é estabelecimento agropecuário.","p":60,"fonte":"sítios de lazer ou unidades produtoras de vacinas"},
    {"mod":"CT7","s":"Estabelecimento que já existia na data de referência, com pomar para venda ainda sem idade de produzir.","v":true,"why":"Estabelecimento novo é recenseado mesmo sem produção.","p":65,"fonte":"Estabelecimento novo apresentando pés"},
    {"mod":"CT7","s":"Estabelecimento que perdeu toda a produção do ano por causa do clima.","v":true,"why":"Perda de produção por razões climáticas não tira o estabelecimento do Censo.","p":65,"fonte":"Estabelecimento com perda de produção por razões climáticas"}
  ];

  D.bib = { formulas: formulas, glos: glos, ancoras: ancoras, unidades: unidades, casos: casos };
  D.edital = edital;
})(window.DATA);

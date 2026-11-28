/* Censo de Ouro: geradores de números novos de MT4 (áreas, perímetros, volumes). Modelo para os outros arquivos de js/ger/. */
(function (W) {
  var G = W.GERADOR;
  /* Terreno retangular em hectares: converte m² em ha. */
  G.def({ id: 'mt4-ha', mod: 'MT4', tag: 'Hectare', dif: 'média', gera: function (r, H) {
    var a, b;
    do { a = H.pick([120, 150, 180, 200, 240, 250, 300, 400]); b = H.pick([50, 60, 75, 80, 100, 125, 150, 200]); } while ((a * b) % 100);
    var m2 = a * b, ha = m2 / 10000;
    return {
      cmd: 'Um terreno retangular mede ' + H.fmt(a) + ' m por ' + H.fmt(b) + ' m. Qual é a área desse terreno, em hectares?',
      certa: { v: ha, ex: 'Correto: ' + H.fmt(a) + ' × ' + H.fmt(b) + ' = ' + H.fmt(m2) + ' m², e 1 ha = 10.000 m², então ' + H.fmt(m2) + ' ÷ 10.000 = ' + H.fmt(ha, 2) + ' ha.' },
      erradas: [
        { v: m2 / 1000, trap: 'unidade', ex: H.fmt(m2 / 1000, 2) + ' ha divide por 1.000 em vez de 10.000: 1 hectare tem 10.000 m².' },
        { v: m2 / 100000, trap: 'unidade', ex: H.fmt(m2 / 100000, 2) + ' ha divide por 100.000 em vez de 10.000.' },
        { v: m2, trap: 'unidade', ex: H.fmt(m2, 2) + ' ha é a área em m², sem converter para hectares.' },
        { v: (a + b) / 10000 * 2, trap: 'formula', ex: H.fmt((a + b) * 2 / 10000, 2) + ' ha usa o perímetro (' + H.fmt((a + b) * 2) + ' m) como se fosse a área.' },
        { v: (a + b) / 10000, trap: 'formula', ex: H.fmt((a + b) / 10000, 2) + ' ha soma os lados (' + H.fmt(a + b) + ' m) em vez de multiplicar para achar a área.' },
        { v: m2 / 100, trap: 'unidade', ex: H.fmt(m2 / 100, 2) + ' ha divide por 100: faltam dois zeros na conversão.' },
        { v: m2 / 10, trap: 'unidade', ex: H.fmt(m2 / 10, 1) + ' ha divide só por 10: faltam três zeros na conversão.' }
      ], dec: 2, un: ' ha' }; } });

  /* Cerca de arame em volta de terreno retangular, com portão descontado, custo em R$. */
  G.def({ id: 'mt4-cerca', mod: 'MT4', tag: 'Cerca com portão', dif: 'difícil', gera: function (r, H) {
    var a = H.pick([20, 25, 30, 40, 50]), b = H.pick([15, 20, 25, 30]), g = H.pick([3, 4, 5]), p = H.pick([6, 8, 10, 12]);
    var pre = 'R$ ', un = '', dec = 2;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var P = 2 * (a + b), m = P - g, v = m * p;
    return {
      cmd: 'Uma cerca de arame será colocada em volta de um terreno retangular de ' + a + ' m por ' + b + ' m. O portão de ' + g + ' m não recebe arame. Cada metro de arame custa R$ ' + H.fmt(p, 2) + '. Quanto custará o arame da cerca?',
      certa: { v: v, ex: 'Correta: o perímetro é 2 × (' + a + ' + ' + b + ') = ' + P + ' m; tirando o portão, ' + P + ' − ' + g + ' = ' + m + ' m; ' + m + ' m × R$ ' + H.fmt(p, 2) + ' = ' + t(v) + '.' },
      erradas: [
        { v: P * p, trap: 'detalhe', ex: t(P * p) + ' usa o perímetro inteiro e ignora o desconto do portão.' },
        { v: (a + b) * p, trap: 'formula', ex: t((a + b) * p) + ' usa só metade do perímetro: a cerca dá a volta completa, então é preciso dobrar.' },
        { v: (P - 2 * g) * p, trap: 'formula', ex: t((P - 2 * g) * p) + ' desconta o portão duas vezes.' },
        { v: (P + g) * p, trap: 'formula', ex: t((P + g) * p) + ' soma o portão ao perímetro, em vez de descontá-lo.' },
        { v: m * (p + 2), trap: 'detalhe', ex: t(m * (p + 2)) + ' usa o preço de R$ ' + H.fmt(p + 2, 2) + ' por metro, que não está no enunciado.' },
        { v: 2 * m * p, trap: 'formula', ex: t(2 * m * p) + ' cobra o arame em dobro, como se a cerca tivesse dois fios.' },
        { v: m * (p - 2), trap: 'detalhe', ex: t(m * (p - 2)) + ' usa o preço de R$ ' + H.fmt(p - 2, 2) + ' por metro, que não está no enunciado.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Canteiro circular com π = 3: área do círculo e custo por m². */
  G.def({ id: 'mt4-circulo', mod: 'MT4', tag: 'Canteiro circular', dif: 'difícil', gera: function (r, H) {
    var R = H.pick([3, 4, 5, 6, 8, 10]), p = H.pick([5, 6, 8, 10, 12, 15]);
    var pre = 'R$ ', un = '', dec = 2;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var A = 3 * R * R, v = A * p;
    return {
      cmd: 'Um canteiro circular tem raio de ' + R + ' m. Para os cálculos, use π = 3. Cada metro quadrado do canteiro recebe adubo que custa R$ ' + H.fmt(p, 2) + '. Quanto custará o adubo para cobrir todo o canteiro?',
      certa: { v: v, ex: 'Correta: a área é π × raio² = 3 × ' + R + ' × ' + R + ' = ' + A + ' m²; ' + A + ' m² × R$ ' + H.fmt(p, 2) + ' = ' + t(v) + '.' },
      erradas: [
        { v: 6 * R * p, trap: 'formula', ex: t(6 * R * p) + ' usa a circunferência (2 × π × raio), que é um comprimento, e não a área.' },
        { v: 3 * R * p, trap: 'formula', ex: t(3 * R * p) + ' esquece de elevar o raio ao quadrado.' },
        { v: 1.5 * R * R * p, trap: 'formula', ex: t(1.5 * R * R * p) + ' usa metade da área, como se o canteiro fosse semicircular.' },
        { v: 6 * R * R * p, trap: 'formula', ex: t(6 * R * R * p) + ' dobra a área (2 × π × raio²), misturando a fórmula da área com a do comprimento 2 × π × raio.' },
        { v: 12 * R * R * p, trap: 'detalhe', ex: t(12 * R * R * p) + ' usa o diâmetro no lugar do raio: (2 × raio)² é quatro vezes a área.' },
        { v: 3.14 * R * R * p, trap: 'detalhe', ex: t(3.14 * R * R * p) + ' usa π = 3,14, mas o enunciado manda usar π = 3.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Trapézio menos uma casa retangular: área livre em m². */
  G.def({ id: 'mt4-trapezio', mod: 'MT4', tag: 'Trapézio', dif: 'média', gera: function (r, H) {
    var B = H.pick([30, 40]), b = H.pick([10, 16, 20]), h = H.pick([8, 10, 12]), c = H.pick([4, 5, 6, 8]), d = H.pick([5, 6, 8, 10]);
    var pre = '', un = ' m²', dec = 0;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var T = (B + b) * h / 2, C = c * d, v = T - C;
    return {
      cmd: 'Um lote tem a forma de trapézio, com base maior de ' + B + ' m, base menor de ' + b + ' m e altura de ' + h + ' m. Dentro dele há uma casa de ' + c + ' m por ' + d + ' m. Quantos metros quadrados do lote ficam livres, sem a casa?',
      certa: { v: v, ex: 'Correta: a área do trapézio é (' + B + ' + ' + b + ') × ' + h + ' ÷ 2 = ' + t(T) + '; tirando a casa, ' + T + ' − ' + C + ' = ' + t(v) + ' livres.' },
      erradas: [
        { v: (B + b) * h - C, trap: 'formula', ex: t((B + b) * h - C) + ' esquece de dividir o trapézio por 2: usa a área de um retângulo com a mesma base e altura.' },
        { v: T, trap: 'detalhe', ex: t(T) + ' não desconta a casa, que ocupa parte do lote.' },
        { v: B * h / 2 - C, trap: 'formula', ex: t(B * h / 2 - C) + ' usa só a base maior, esquecendo a base menor.' },
        { v: T + C, trap: 'formula', ex: t(T + C) + ' soma a área da casa em vez de tirá-la.' },
        { v: T / 2 - C, trap: 'formula', ex: t(T / 2 - C) + ' divide a área do trapézio por 2 antes de tirar a casa.' },
        { v: T - c - d, trap: 'formula', ex: t(T - c - d) + ' subtrai as medidas da casa em vez de calcular a área dela.' },
        { v: T - 2 * (c + d), trap: 'formula', ex: t(T - 2 * (c + d)) + ' desconta o perímetro da casa em vez da área.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Caixa-d'água em bloco retangular: volume em m³ convertido para litros. */
  G.def({ id: 'mt4-caixa', mod: 'MT4', tag: 'Caixa-d’água em litros', dif: 'difícil', gera: function (r, H) {
    var a = H.pick([1, 2, 3]), b = H.pick([2, 3, 4]), c = H.pick([2, 3, 4]);
    var pre = '', un = ' litros', dec = 0;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var m3 = a * b * c, v = m3 * 1000;
    return {
      cmd: 'Uma caixa-d’água tem a forma de bloco retangular: ' + a + ' m de comprimento, ' + b + ' m de largura e ' + c + ' m de altura. Quantos litros de água ela comporta quando está cheia? Use 1 m³ = 1.000 litros.',
      certa: { v: v, ex: 'Correta: o volume é ' + a + ' × ' + b + ' × ' + c + ' = ' + m3 + ' m³; cada m³ tem 1.000 litros, então ' + t(v) + '.' },
      erradas: [
        { v: m3, trap: 'unidade', ex: t(m3) + ' é o volume em m³ tratado como litros: esquece de converter.' },
        { v: m3 * 100, trap: 'unidade', ex: t(m3 * 100) + ' usa 100 litros por m³, em vez de 1.000.' },
        { v: a * b * 1000, trap: 'formula', ex: t(a * b * 1000) + ' usa só a área da base, sem multiplicar pela altura.' },
        { v: v / 2, trap: 'detalhe', ex: t(v / 2) + ' considera a caixa cheia só até a metade.' },
        { v: m3 * 10000, trap: 'unidade', ex: t(m3 * 10000) + ' usa 10.000 litros por m³.' },
        { v: v * 2, trap: 'detalhe', ex: t(v * 2) + ' dobra o volume.' },
        { v: m3 * 1000 * c, trap: 'formula', ex: t(m3 * 1000 * c) + ' multiplica a altura duas vezes.' },
        { v: 2 * (a * b + b * c + c * a) * 1000, trap: 'conteudo', ex: t(2 * (a * b + b * c + c * a) * 1000) + ' usa a área total das faces, em m², no lugar do volume.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Escala 1:500: área real em m² a partir de medidas do mapa em cm. */
  G.def({ id: 'mt4-escala', mod: 'MT4', tag: 'Escala 1:500', dif: 'difícil', gera: function (r, H) {
    var a = H.pick([3, 4, 5, 6, 8]), b = H.pick([2, 3, 4, 5, 6]);
    var pre = '', un = ' m²', dec = 0;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var A = 25 * a * b;
    return {
      cmd: 'Um terreno aparece num mapa na escala 1:500 como um retângulo de ' + a + ' cm por ' + b + ' cm. Na escala 1:500, 1 cm do mapa representa 500 cm reais. Qual é a área real do terreno, em metros quadrados?',
      certa: { v: A, ex: 'Correta: 1 cm no mapa são 5 m reais, então os lados medem ' + 5 * a + ' m por ' + 5 * b + ' m, e a área é ' + 5 * a + ' × ' + 5 * b + ' = ' + t(A) + '.' },
      erradas: [
        { v: 5 * a * b, trap: 'unidade', ex: t(5 * a * b) + ' converte só um dos lados para metros e deixa o outro em centímetros.' },
        { v: 10 * (a + b), trap: 'conteudo', ex: t(10 * (a + b)) + ' é o perímetro em metros, e a questão pede a área.' },
        { v: 5 * (a + b), trap: 'formula', ex: t(5 * (a + b)) + ' soma as medidas convertidas em vez de multiplicar.' },
        { v: 50 * a * b, trap: 'unidade', ex: t(50 * a * b) + ' converte um lado com 10 m por cm em vez de 5 m.' },
        { v: 250 * a * b, trap: 'unidade', ex: t(250 * a * b) + ' divide a área em cm² por 1.000, em vez de 10.000 para chegar a m².' },
        { v: 500 * a * b, trap: 'formula', ex: t(500 * a * b) + ' multiplica a área do mapa por 500, e não pelo quadrado da escala.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Sala retangular menos armário quadrado: piso em m² e custo em R$. */
  G.def({ id: 'mt4-composta', mod: 'MT4', tag: 'Sala com armário', dif: 'difícil', gera: function (r, H) {
    var a = H.pick([5, 6, 8, 10]), b = H.pick([4, 5, 6, 8]), c = H.pick([1, 2, 3]), p = H.pick([30, 40, 50]);
    var pre = 'R$ ', un = '', dec = 2;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var AB = a * b, S = AB - c * c, v = S * p;
    return {
      cmd: 'Uma sala retangular mede ' + a + ' m por ' + b + ' m. Um armário quadrado de ' + c + ' m por ' + c + ' m ocupa parte do chão e não recebe piso. O piso custa R$ ' + H.fmt(p, 2) + ' por metro quadrado. Quanto custará o piso da sala?',
      certa: { v: v, ex: 'Correta: a sala tem ' + a + ' × ' + b + ' = ' + AB + ' m²; tirando o armário, ' + AB + ' − ' + c * c + ' = ' + S + ' m² de piso; ' + S + ' m² × R$ ' + H.fmt(p, 2) + ' = ' + t(v) + '.' },
      erradas: [
        { v: AB * p, trap: 'detalhe', ex: t(AB * p) + ' ignora o armário e cobre a sala inteira.' },
        { v: (AB + c * c) * p, trap: 'formula', ex: t((AB + c * c) * p) + ' soma a área do armário em vez de tirá-la.' },
        { v: (AB - c) * p, trap: 'formula', ex: t((AB - c) * p) + ' tira só ' + c + ' m² do armário: esquece de elevar o lado ao quadrado.' },
        { v: (AB - 4 * c) * p, trap: 'formula', ex: t((AB - 4 * c) * p) + ' tira o perímetro do armário, em metros, em vez da área.' },
        { v: S * (p - 10), trap: 'detalhe', ex: t(S * (p - 10)) + ' usa o preço de R$ ' + H.fmt(p - 10, 2) + ' por m², que não está no enunciado.' },
        { v: 2 * (a + b) * p, trap: 'conteudo', ex: t(2 * (a + b) * p) + ' usa o perímetro da sala, em metros, e não a área do piso.' }
      ], dec: dec, pre: pre, un: un };
  } });

  /* Terreno com açude: metade da área restante em hectares (1 ha = 10.000 m²). */
  G.def({ id: 'mt4-pasto', mod: 'MT4', tag: 'Pasto com açude', dif: 'média', gera: function (r, H) {
    var a, b, c, d, k = 0;
    do {
      a = H.pick([400, 500, 600, 800]); b = H.pick([250, 300, 400, 500]);
      c = H.pick([20, 30, 40, 50]); d = H.pick([20, 25, 40, 50]); k++;
    } while ((a * b - c * d) % 200 !== 0 && k < 50);
    if ((a * b - c * d) % 200 !== 0) { a = 400; b = 250; c = 20; d = 20; }
    var pre = '', un = ' ha', dec = 2;
    function t(x) { return pre + H.fmt(x, dec) + un; }
    var AB = a * b, CD = c * d, R = AB - CD, v = R / 20000;
    return {
      cmd: 'Uma fazenda tem um terreno retangular de ' + a + ' m por ' + b + ' m. Um açude retangular de ' + c + ' m por ' + d + ' m ocupa parte dele. Metade da área restante será usada para pasto. Quantos hectares serão de pasto? Use 1 ha = 10.000 m².',
      certa: { v: v, ex: 'Correta: o terreno tem ' + H.fmt(AB) + ' m²; tirando o açude de ' + H.fmt(CD) + ' m², sobram ' + H.fmt(R) + ' m²; a metade é ' + H.fmt(R / 2) + ' m²; dividindo por 10.000, dá ' + t(v) + '.' },
      erradas: [
        { v: R / 40000, trap: 'formula', ex: t(R / 40000) + ' divide por 4 em vez de 2.' },
        { v: R / 200000, trap: 'unidade', ex: t(R / 200000) + ' divide por 100.000 em vez de 10.000, depois da metade.' },
        { v: R / 30000, trap: 'formula', ex: t(R / 30000) + ' divide por 3 em vez de 2.' },
        { v: R / 10000, trap: 'formula', ex: t(R / 10000) + ' esquece de tirar a metade e usa a área inteira que sobra.' },
        { v: R / 2, trap: 'unidade', ex: t(R / 2) + ' é a metade em m², sem converter para hectares.' },
        { v: (AB + CD) / 20000, trap: 'detalhe', ex: t((AB + CD) / 20000) + ' soma o açude em vez de descontá-lo.' },
        { v: AB / 20000, trap: 'detalhe', ex: t(AB / 20000) + ' não desconta o açude.' }
      ], dec: dec, pre: pre, un: un };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

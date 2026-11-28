/* Censo de Ouro: geradores de números novos de MT5 (tabelas, gráficos e mapas descritos em texto: média, falta para a média, variação, participação, razão e escala). */
(function (W) {
  var G = W.GERADOR;

  /* Média de quatro municípios. */
  G.def({ id: 'mt5-media', mod: 'MT5', tag: 'Média de municípios', dif: 'média', gera: function (r, H) {
    var dec = 2, un = ' estabelecimentos';
    function T(x) { return H.fmt(x, dec) + un; }
    var v = H.shuffle([60, 75, 90, 120, 135, 150, 180, 210, 240, 250, 300]).slice(0, 4);
    var S = v[0] + v[1] + v[2] + v[3], m = S / 4, mx = Math.max(v[0], v[1], v[2], v[3]);
    return {
      cmd: 'Uma região tem quatro municípios com estes números de estabelecimentos agropecuários: ' + v[0] + ', ' + v[1] + ', ' + v[2] + ' e ' + v[3] + ', nesta ordem. Qual é a média de estabelecimentos por município nessa região?',
      certa: { v: m, ex: 'Correto: ' + T(m) + '. A soma dos quatro é ' + S + ', e ' + S + ' ÷ 4 = ' + H.fmt(m, dec) + '.' },
      erradas: [
        { v: S, trap: 'formula', ex: T(S) + ' é a soma dos quatro valores. A média precisa dividir essa soma por 4.' },
        { v: S / 2, trap: 'formula', ex: T(S / 2) + ' divide a soma por dois, como se fossem dois municípios.' },
        { v: S / 3, trap: 'formula', ex: T(S / 3) + ' divide a soma por três, como se um dos municípios não contasse.' },
        { v: S / 5, trap: 'formula', ex: T(S / 5) + ' divide a soma por cinco, quando são quatro municípios.' },
        { v: (v[0] + v[1] + v[2]) / 3, trap: 'detalhe', ex: T((v[0] + v[1] + v[2]) / 3) + ' deixa de fora o quarto município e divide a soma dos três primeiros por três.' },
        { v: (S - v[3]) / 4, trap: 'detalhe', ex: T((S - v[3]) / 4) + ' esquece de somar o quarto valor (' + v[3] + ') e ainda divide por quatro.' },
        { v: (S - mx) / 3, trap: 'detalhe', ex: T((S - mx) / 3) + ' tira o maior valor da conta e divide por três; a média de quatro usa todos.' }
      ], dec: dec, un: un };
  } });

  /* Valor que falta para atingir uma média em quatro meses. */
  G.def({ id: 'mt5-falta', mod: 'MT5', tag: 'Valor que falta para a média', dif: 'difícil', gera: function (r, H) {
    var dec = 0, un = ' sacas';
    function T(x) { return H.fmt(x, dec) + un; }
    var M = H.pick([100, 120, 150, 180, 200]);
    var a = H.pick([60, 80, 90, 110]), b = H.pick([60, 80, 90, 110]), c = H.pick([60, 80, 90, 110]);
    var s3 = a + b + c, x = 4 * M - s3;
    return {
      cmd: 'Nos três primeiros meses da safra, uma fazenda colheu ' + a + ', ' + b + ' e ' + c + ' sacas de café. Para que a média mensal nos quatro meses seja de ' + M + ' sacas, quantas sacas ela precisa colher no quarto mês?',
      certa: { v: x, ex: 'Correto: ' + T(x) + '. A média de quatro meses ' + M + ' exige 4 × ' + M + ' = ' + (4 * M) + ' sacas no total; ' + (4 * M) + ' - ' + s3 + ' = ' + x + '.' },
      erradas: [
        { v: M, trap: 'conteudo', ex: T(M) + ' é a média que se quer, e não a produção do quarto mês.' },
        { v: s3, trap: 'formula', ex: T(s3) + ' é a soma dos três meses; ela não diz o que falta para completar a média.' },
        { v: 3 * M - s3, trap: 'formula', ex: T(3 * M - s3) + ' usa a média de três meses (3 × ' + M + ') em vez de quatro.' },
        { v: 4 * M - a - b, trap: 'detalhe', ex: T(4 * M - a - b) + ' esquece a colheita do terceiro mês (' + c + ') ao calcular o total.' },
        { v: 4 * M + s3, trap: 'formula', ex: T(4 * M + s3) + ' soma a colheita dos três meses ao total, em vez de subtrair.' },
        { v: x + M, trap: 'formula', ex: T(x + M) + ' soma a média ao que falta, em vez de tirar a colheita do total.' },
        { v: x + a, trap: 'detalhe', ex: T(x + a) + ' soma de novo a colheita do primeiro mês ao que falta.' }
      ], dec: dec, un: un };
  } });

  /* Variação percentual entre 2022 e 2024, com um crescimento e uma queda. */
  G.def({ id: 'mt5-variacao', mod: 'MT5', tag: 'Variação percentual em dois anos', dif: 'difícil', gera: function (r, H) {
    var dec = 2, un = '%';
    function T(x) { return H.fmt(x, dec) + un; }
    var B, p1, D, mid, fin, tries = 0;
    do { B = H.pick([200, 400, 500]); p1 = H.pick([10, 20, 25, 50]); mid = B * (100 + p1) / 100; D = H.pick([25, 50, 75, 100, 125]); fin = mid - D; } while (fin <= B && ++tries < 40);
    if (fin <= B) { B = 200; p1 = 50; mid = 300; D = 25; fin = 275; }
    var V = (fin - B) / B * 100;
    return {
      cmd: 'Em 2022, um município colheu ' + B + ' sacas de café. Em 2023, a produção cresceu ' + p1 + '% em relação a 2022. Em 2024, caiu ' + D + ' sacas em relação a 2023. Qual foi a variação percentual da produção de 2022 para 2024?',
      certa: { v: V, ex: 'Correto: ' + T(V) + '. Em 2024 são ' + fin + ' sacas; de ' + B + ' para ' + fin + ' a diferença é ' + (fin - B) + ', e ' + (fin - B) + ' ÷ ' + B + ' × 100 = ' + H.fmt(V, dec) + '%.' },
      erradas: [
        { v: (fin - B) / fin * 100, trap: 'formula', ex: T((fin - B) / fin * 100) + ' divide a variação pelo valor final, e não pelo valor inicial de 2022.' },
        { v: p1, trap: 'detalhe', ex: T(p1) + ' é só o crescimento de 2022 para 2023; a pergunta vai até 2024.' },
        { v: (mid - fin) / mid * 100, trap: 'detalhe', ex: T((mid - fin) / mid * 100) + ' mede só a queda de 2023 para 2024 e ignora o ano de 2022.' },
        { v: p1 - D / mid * 100, trap: 'formula', ex: T(p1 - D / mid * 100) + ' soma as duas variações, +' + p1 + '% e −' + H.fmt(D / mid * 100, 2) + '%, em vez de aplicar a segunda sobre o valor de 2023 e comparar com 2022.' },
        { v: fin / B * 100, trap: 'conteudo', ex: T(fin / B * 100) + ' é o valor de 2024 em relação ao de 2022; a variação é o que resta depois de tirar 100%.' },
        { v: V / 100, t: H.fmt(V / 100, 2) + '%', trap: 'unidade', ex: H.fmt(V / 100, 2) + '% é a fração sem multiplicar por 100: a variação em percentual é esse número vezes 100.' }
      ], dec: dec, un: un };
  } });

  /* Participação percentual de um município no total de uma região. */
  G.def({ id: 'mt5-participacao', mod: 'MT5', tag: 'Participação percentual', dif: 'difícil', gera: function (r, H) {
    var dec = 1, un = '%';
    function T(x) { return H.fmt(x, dec) + un; }
    var TT = H.pick([200, 250, 400, 500]), P = H.pick([40, 60, 80]), a = H.pick([20, 30, 40, 50]), b = H.pick([20, 30, 40, 50]);
    var c = TT - P - a - b, V = P * 100 / TT;
    return {
      cmd: 'Uma região tem quatro municípios com estes números de estabelecimentos agropecuários: Alfa, ' + a + '; Beta, ' + b + '; Gama, ' + c + '; Delta, ' + P + '. Qual é a participação de Delta no total de estabelecimentos da região, em percentual?',
      certa: { v: V, ex: 'Correto: ' + T(V) + '. O total da região é ' + a + ' + ' + b + ' + ' + c + ' + ' + P + ' = ' + TT + '; ' + P + ' ÷ ' + TT + ' × 100 = ' + H.fmt(V, dec) + '%.' },
      erradas: [
        { v: P * 100 / (TT - P), trap: 'formula', ex: T(P * 100 / (TT - P)) + ' compara Delta com os outros três municípios, e não com o total da região.' },
        { v: P * 100 / c, trap: 'detalhe', ex: T(P * 100 / c) + ' usa Gama como total, em vez da soma dos quatro municípios.' },
        { v: (TT - P) * 100 / TT, trap: 'conteudo', ex: T((TT - P) * 100 / TT) + ' é a participação dos outros três municípios, e não a de Delta.' },
        { v: V / 2, trap: 'detalhe', ex: T(V / 2) + ' usa o dobro do total da região (' + (2 * TT) + ') e divide a parte de Delta por ele.' },
        { v: (P + a) * 100 / TT, trap: 'detalhe', ex: T((P + a) * 100 / TT) + ' soma Alfa (' + a + ') à parte de Delta antes de dividir pelo total.' },
        { v: (P + b) * 100 / TT, trap: 'detalhe', ex: T((P + b) * 100 / TT) + ' soma Beta (' + b + ') à parte de Delta antes de dividir pelo total.' },
        { v: 100 * TT / P, trap: 'formula', ex: T(100 * TT / P) + ' inverte a divisão: mede quanto o total vale em relação a Delta, e não a parte de Delta.' },
        { v: P * 100 / (TT + P), trap: 'formula', ex: T(P * 100 / (TT + P)) + ' soma Delta ao total uma segunda vez no denominador.' },
        { v: P * 100 / (TT - c), trap: 'formula', ex: T(P * 100 / (TT - c)) + ' deixa Gama de fora do total da região.' },
        { v: P / TT, t: H.fmt(P / TT, 2) + '%', trap: 'unidade', ex: H.fmt(P / TT, 2) + '% é a fração de Delta sem multiplicar por 100.' },
        { v: a * 100 / TT, trap: 'detalhe', ex: T(a * 100 / TT) + ' é a participação de Alfa, e não a de Delta.' }
      ], dec: dec, un: un };
  } });

  /* Razão entre dois totais: quantas vezes um é o outro. */
  G.def({ id: 'mt5-razao', mod: 'MT5', tag: 'Quantas vezes um total é outro', dif: 'média', gera: function (r, H) {
    var dec = 2, un = ' vezes';
    function T(x) { return H.fmt(x, dec) + un; }
    var q = H.pick([1.5, 2, 2.5, 3]), b = H.pick([40, 60, 80, 100, 120]), a = q * b, y = 20, x = a - y, Q = a / b;
    return {
      cmd: 'O município A tem ' + x + ' estabelecimentos de agricultura familiar e ' + y + ' de outros tipos. O município B tem ' + b + ' estabelecimentos ao todo. O total de A corresponde a quantas vezes o total de B?',
      certa: { v: Q, ex: 'Correto: ' + T(Q) + '. O total de A é ' + x + ' + ' + y + ' = ' + a + ' estabelecimentos; ' + a + ' ÷ ' + b + ' = ' + H.fmt(Q, dec) + '.' },
      erradas: [
        { v: b / a, trap: 'formula', ex: T(b / a) + ' inverte a divisão e mede quanto B é de A.' },
        { v: a - b, t: H.fmt(a - b, 2) + ' estabelecimentos', trap: 'conteudo', ex: H.fmt(a - b, 2) + ' estabelecimentos é a diferença entre A e B, e não quantas vezes.' },
        { v: a / (a + b), trap: 'formula', ex: T(a / (a + b)) + ' compara A com a soma dos dois, em vez de comparar A com B.' },
        { v: Q - 1, trap: 'formula', ex: T(Q - 1) + ' mede quanto A passa de B, e não quantas vezes.' },
        { v: Q + 1, trap: 'formula', ex: T(Q + 1) + ' soma um à razão, como se B fosse contado duas vezes.' },
        { v: 2 * Q, trap: 'formula', ex: T(2 * Q) + ' divide o total de A pela metade do total de B, como se B tivesse metade dos estabelecimentos.' },
        { v: Q / 2, trap: 'formula', ex: T(Q / 2) + ' conta como se B tivesse o dobro de estabelecimentos (' + (2 * b) + ').' },
        { v: x / b, trap: 'detalhe', ex: T(x / b) + ' usa só a agricultura familiar de A (' + x + ') e deixa de fora os outros tipos.' },
        { v: (a + y) / b, trap: 'detalhe', ex: T((a + y) / b) + ' soma de novo os ' + y + ' de outros tipos de A ao total.' },
        { v: Q * 100, t: H.fmt(Q * 100, 2) + '%', trap: 'unidade', ex: H.fmt(Q * 100, 2) + '% multiplica por 100 e troca vezes por percentual; a pergunta pede vezes.' }
      ], dec: dec, un: un };
  } });

  /* Área real de um terreno num mapa com escala, em hectares. */
  G.def({ id: 'mt5-escala', mod: 'MT5', tag: 'Área real em mapa com escala', dif: 'difícil', gera: function (r, H) {
    var dec = 2, un = ' ha';
    function T(x) { return H.fmt(x, dec) + un; }
    var E = H.pick([5000, 10000, 20000, 25000, 50000]), a = H.pick([2, 3, 4, 5]), b = H.pick([2, 3, 4, 6]);
    var fr = a * E / 100, fu = b * E / 100, m2 = fr * fu, ha = m2 / 10000;
    return {
      cmd: 'Em um mapa na escala 1:' + H.fmt(E) + ', um terreno retangular aparece com ' + a + ' cm de frente e ' + b + ' cm de fundo. Qual é a área real do terreno, em hectares? (1 hectare = 10.000 m²)',
      certa: { v: ha, ex: 'Correto: ' + T(ha) + '. Frente: ' + a + ' × ' + H.fmt(E) + ' = ' + H.fmt(a * E) + ' cm = ' + H.fmt(fr) + ' m; fundo: ' + b + ' × ' + H.fmt(E) + ' = ' + H.fmt(b * E) + ' cm = ' + H.fmt(fu) + ' m; área: ' + H.fmt(fr) + ' × ' + H.fmt(fu) + ' = ' + H.fmt(m2) + ' m²; ' + H.fmt(m2) + ' ÷ 10.000 = ' + H.fmt(ha, dec) + ' ha.' },
      erradas: [
        { v: m2, trap: 'unidade', ex: T(m2) + ' é a área em m², sem converter para hectares.' },
        { v: m2 / 100, trap: 'unidade', ex: T(m2 / 100) + ' divide por 100 em vez de 10.000.' },
        { v: ha * 10, trap: 'unidade', ex: T(ha * 10) + ' usa 1 ha = 1.000 m² em vez de 10.000 m².' },
        { v: fr * b / 10000, trap: 'detalhe', ex: T(fr * b / 10000) + ' converte só a frente e deixa o fundo em centímetros.' },
        { v: 2 * (fr + fu) / 10000, trap: 'formula', ex: T(2 * (fr + fu) / 10000) + ' usa o perímetro em vez da área.' },
        { v: a * b * E / 10000, trap: 'formula', ex: T(a * b * E / 10000) + ' usa a escala uma vez só; a área depende do quadrado da escala.' }
      ], dec: dec, un: un };
  } });

  /* Diferença do total de estabelecimentos entre dois anos de uma tabela. */
  G.def({ id: 'mt5-tabela', mod: 'MT5', tag: 'Aumento do total entre dois anos', dif: 'difícil', gera: function (r, H) {
    var dec = 0, un = ' estabelecimentos';
    function T(x) { return H.fmt(x, dec) + un; }
    var L = [120, 150, 180, 200, 240, 260, 300, 320, 360, 400, 420, 480];
    var F1 = H.pick(L), P1 = H.pick(L), dF = H.pick([40, 60, 80, 120]), dP = H.pick([-30, 20, 40]);
    var F2 = F1 + dF, P2 = P1 + dP, T1 = F1 + P1, T2 = F2 + P2, D = T2 - T1;
    return {
      cmd: 'Em 2023, um município registrou ' + F1 + ' estabelecimentos de agricultura familiar e ' + P1 + ' de outros tipos. Em 2024, esses números foram ' + F2 + ' e ' + P2 + '. Quanto o total de estabelecimentos aumentou de 2023 para 2024?',
      certa: { v: D, ex: 'Correto: ' + T(D) + '. Em 2023 o total é ' + F1 + ' + ' + P1 + ' = ' + T1 + '; em 2024 é ' + F2 + ' + ' + P2 + ' = ' + T2 + '; ' + T2 + ' - ' + T1 + ' = ' + D + '.' },
      erradas: [
        { v: dF, trap: 'detalhe', ex: T(dF) + ' considera só a agricultura familiar e deixa de fora a variação dos outros tipos.' },
        { v: T2, trap: 'conteudo', ex: T(T2) + ' é o total de 2024, e não o aumento em relação a 2023.' },
        { v: T1, trap: 'conteudo', ex: T(T1) + ' é o total de 2023, e não a diferença entre os anos.' },
        { v: T1 + T2, trap: 'formula', ex: T(T1 + T2) + ' soma os totais dos dois anos, em vez de subtrair.' },
        { v: Math.abs(dF - dP), trap: 'formula', ex: T(Math.abs(dF - dP)) + ' subtrai as variações das duas categorias, em vez de somá-las.' },
        { v: D / T1 * 100, t: H.fmt(D / T1 * 100, 1) + '%', trap: 'conteudo', ex: H.fmt(D / T1 * 100, 1) + '% é a variação percentual, e a pergunta pede a quantidade.' }
      ], dec: dec, un: un };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

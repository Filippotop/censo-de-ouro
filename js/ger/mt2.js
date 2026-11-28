/* Censo de Ouro: geradores de números novos de MT2 (razão, proporção, regra de três, porcentagem, grandezas, divisão proporcional). */
(function (W) {
  var G = W.GERADOR;

  /* Regra de três simples: sacas por viagem e dois terços de uma safra. */
  G.def({ id: 'mt2-r3', mod: 'MT2', tag: 'Regra de três', dif: 'média', gera: function (r, H) {
    var c = H.pick([30, 36, 40, 45, 48, 50, 60]), k = H.int(8, 30), S = 3 * c * k, v = 2 * k;
    var A = function (x) { return H.fmt(x, 0) + ' viagens'; };
    return {
      cmd: 'Um caminhão leva ' + H.fmt(c, 0) + ' sacas em cada viagem, sempre com a mesma carga. Para levar dois terços de uma safra de ' + H.fmt(S, 0) + ' sacas ao armazém, quantas viagens são necessárias?',
      certa: { v: v, ex: 'Correto: dois terços de ' + H.fmt(S, 0) + ' dão ' + H.fmt(2 * c * k, 0) + ' sacas; ' + H.fmt(2 * c * k, 0) + ' ÷ ' + H.fmt(c, 0) + ' = ' + A(v) + '.' },
      erradas: [
        { v: k, trap: 'formula', ex: A(k) + ' leva só um terço da safra (' + H.fmt(S, 0) + ' ÷ 3 ÷ ' + c + '), e não dois terços.' },
        { v: 2 * k - 1, trap: 'detalhe', ex: A(2 * k - 1) + ' tira uma viagem do resultado, como se a última carga já tivesse sido entregue.' },
        { v: 3 * k, trap: 'formula', ex: A(3 * k) + ' usa a safra inteira, ' + H.fmt(S, 0) + ' ÷ ' + H.fmt(c, 0) + ', esquecendo os dois terços.' },
        { v: 4 * k, trap: 'formula', ex: A(4 * k) + ' dobra o resultado: 2 × ' + H.fmt(2 * k, 0) + '.' },
        { v: 6 * k, trap: 'formula', ex: A(6 * k) + ' multiplica a safra inteira por 2 e esquece de dividir por 3.' },
        { v: 2 * c * k, trap: 'unidade', ex: H.fmt(2 * c * k, 0) + ' viagens é o número de sacas levadas, e não o de viagens.' }
      ], dec: 0, un: ' viagens', pre: '' };
  } });

  /* Regra de três composta: descobre o ritmo (entrevistas por recenseador-hora) e aplica a nova equipe. */
  G.def({ id: 'mt2-r3c', mod: 'MT2', tag: 'Regra de três composta', dif: 'difícil', gera: function (r, H) {
    var n1 = H.pick([4, 5, 6]), d1 = H.pick([4, 5, 6]), h1 = H.pick([4, 5]), q = H.pick([2, 3, 4, 5]);
    var n2 = H.pick([8, 9, 10, 12]), d2 = H.pick([2, 3, 8, 10]), h2 = H.pick([3, 6, 8]);
    var T = n1 * d1 * h1 * q, v = n2 * d2 * h2 * q;
    var E = function (x) { return H.fmt(x, 0) + ' entrevistas'; };
    return {
      cmd: 'Em ' + d1 + ' dias de ' + h1 + ' horas por dia, ' + n1 + ' recenseadores fizeram ' + H.fmt(T, 0) + ' entrevistas. Mantido o mesmo ritmo de trabalho, quantas entrevistas farão ' + n2 + ' recenseadores em ' + d2 + ' dias de ' + h2 + ' horas por dia?',
      certa: { v: v, ex: 'Correto: ' + H.fmt(T, 0) + ' ÷ (' + n1 + ' × ' + d1 + ' × ' + h1 + ') = ' + q + ' entrevistas por recenseador-hora; ' + n2 + ' × ' + d2 + ' × ' + h2 + ' × ' + q + ' = ' + E(v) + '.' },
      erradas: [
        { v: n2 * d2 * q, trap: 'formula', ex: E(n2 * d2 * q) + ' esquece as ' + h2 + ' horas por dia de trabalho.' },
        { v: n2 * h2 * q, trap: 'formula', ex: E(n2 * h2 * q) + ' esquece os ' + d2 + ' dias.' },
        { v: n2 * d2 * h2, trap: 'conteudo', ex: E(n2 * d2 * h2) + ' ignora o ritmo de ' + q + ' entrevistas por recenseador-hora.' },
        { v: n2 * d1 * h2 * q, trap: 'formula', ex: E(n2 * d1 * h2 * q) + ' usa os ' + d1 + ' dias da primeira etapa no lugar de ' + d2 + '.' },
        { v: n1 * d2 * h2 * q, trap: 'formula', ex: E(n1 * d2 * h2 * q) + ' usa os ' + n1 + ' recenseadores da primeira etapa no lugar de ' + n2 + '.' },
        { v: T, trap: 'detalhe', ex: E(T) + ' repete a produção da primeira etapa, sem fazer a comparação.' },
        { v: 2 * v, trap: 'exagero', ex: E(2 * v) + ' dobra o resultado correto.' }
      ], dec: 0, un: ' entrevistas', pre: '' };
  } });

  /* Grandezas inversamente proporcionais: o produto recenseadores × dias é constante. */
  G.def({ id: 'mt2-inversa', mod: 'MT2', tag: 'Grandezas inversamente proporcionais', dif: 'difícil', gera: function (r, H) {
    var n1 = H.pick([4, 6, 8, 10, 12]), d1 = H.pick([12, 15, 20, 24, 30, 36]), P = n1 * d1;
    var opts = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20].filter(function (x) { return P % x === 0 && x !== n1; });
    var n2 = H.pick(opts), v = P / n2;
    var D = function (x) { return H.fmt(x, 0) + ' dias'; };
    return {
      cmd: 'Uma equipe de ' + n1 + ' recenseadores termina uma coleta em ' + d1 + ' dias, sempre no mesmo ritmo de trabalho. Em quantos dias a mesma coleta ficaria pronta com ' + n2 + ' recenseadores, mantido o mesmo ritmo?',
      certa: { v: v, ex: 'Correto: ' + n1 + ' × ' + d1 + ' = ' + H.fmt(P, 0) + ' (o produto fica constante); ' + H.fmt(P, 0) + ' ÷ ' + n2 + ' = ' + D(v) + '.' },
      erradas: [
        { v: d1, trap: 'conteudo', ex: D(d1) + ' mantém o prazo original e ignora a mudança no número de recenseadores.' },
        { v: P, trap: 'oposto', ex: D(P) + ' multiplica as duas grandezas, quando deveria dividir.' },
        { v: d1 * n2 / n1, trap: 'oposto', ex: D(d1 * n2 / n1) + ' trata as grandezas como diretamente proporcionais.' },
        { v: n2, trap: 'unidade', ex: D(n2) + ' confunde o número de recenseadores com o de dias.' },
        { v: d1 + v, trap: 'formula', ex: D(d1 + v) + ' soma os dois prazos, em vez de usar a proporção inversa.' },
        { v: 2 * v, trap: 'exagero', ex: D(2 * v) + ' dobra o prazo correto.' }
      ], dec: 0, un: ' dias', pre: '' };
  } });

  /* Desconto e aumento sucessivos: a base do aumento é o preço já reduzido. */
  G.def({ id: 'mt2-desc-aumento', mod: 'MT2', tag: 'Desconto e aumento sucessivos', dif: 'difícil', gera: function (r, H) {
    var p = H.pick([200, 300, 400, 500, 800]), d = H.pick([10, 20, 25, 30, 40]), a = H.pick([10, 15, 20, 25, 50]);
    var P1 = p * (100 - d) / 100, v = p * (100 - d) * (100 + a) / 10000;
    var M = function (x) { return 'R$ ' + H.fmt(x, 2); };
    return {
      cmd: 'Um produto custava R$ ' + H.fmt(p, 2) + '. Recebeu um desconto de ' + d + '% e, em seguida, um aumento de ' + a + '% sobre o novo preço. Qual é o preço final, em reais?',
      certa: { v: v, ex: 'Correto: ' + M(P1) + ' depois do desconto de ' + d + '%; ' + M(P1) + ' com mais ' + a + '% = ' + M(v) + '.' },
      erradas: [
        { v: p * (100 - d + a) / 100, trap: 'formula', ex: M(p * (100 - d + a) / 100) + ' soma os percentuais e aplica o total uma vez só sobre o preço original.' },
        { v: P1, trap: 'formula', ex: M(P1) + ' é o preço só depois do desconto, sem o aumento de ' + a + '%.' },
        { v: P1 + a, trap: 'unidade', ex: M(P1 + a) + ' soma ' + a + ' reais ao preço reduzido, como se o aumento fosse fixo e não de ' + a + '%.' },
        { v: p, trap: 'conteudo', ex: M(p) + ' supõe que desconto e aumento se anulam, mas a base do aumento é o preço já reduzido.' },
        { v: p * (100 + a) / 100, trap: 'formula', ex: M(p * (100 + a) / 100) + ' aplica só o aumento sobre o preço original, esquecendo o desconto.' },
        { v: P1 * (100 - a) / 100, trap: 'oposto', ex: M(P1 * (100 - a) / 100) + ' usa o ' + a + '% como desconto, e não como aumento.' }
      ], dec: 2, un: '', pre: 'R$ ' };
  } });

  /* Percentual de um total em duas visitas: fechados na primeira, depois parte do que restou. */
  G.def({ id: 'mt2-percentual', mod: 'MT2', tag: 'Percentual de um total', dif: 'média', gera: function (r, H) {
    var T = H.pick([200, 400, 500, 800, 1000]), a = H.pick([10, 20, 30, 40]), b = H.pick([60, 70, 80]);
    var fech = T * a / 100, resto = T - fech, v = resto * b / 100;
    var D = function (x) { return H.fmt(x, 0) + ' domicílios'; };
    return {
      cmd: 'Um setor tem ' + H.fmt(T, 0) + ' domicílios. ' + a + '% deles estavam fechados. Dos demais, ' + b + '% foram recenseados na primeira semana. Quantos domicílios foram recenseados nessa semana?',
      certa: { v: v, ex: 'Correto: ' + D(resto) + ' não estavam fechados; ' + b + '% de ' + H.fmt(resto, 0) + ' = ' + D(v) + '.' },
      erradas: [
        { v: T * b / 100, trap: 'conteudo', ex: D(T * b / 100) + ' aplica os ' + b + '% sobre o total do setor, esquecendo os fechados.' },
        { v: fech, trap: 'oposto', ex: D(fech) + ' é o número de domicílios fechados na primeira visita, e não os recenseados.' },
        { v: resto, trap: 'formula', ex: D(resto) + ' é o número de domicílios que não estavam fechados, antes de aplicar os ' + b + '%.' },
        { v: T * (100 - b) / 100, trap: 'oposto', ex: D(T * (100 - b) / 100) + ' usa o percentual que não foi recenseado sobre o total do setor.' },
        { v: resto * (100 - b) / 100, trap: 'oposto', ex: D(resto * (100 - b) / 100) + ' conta os que não foram recenseados nessa semana.' },
        { v: fech + v, trap: 'formula', ex: D(fech + v) + ' soma os fechados aos recenseados.' },
        { v: T * a * b / 10000, trap: 'formula', ex: D(T * a * b / 10000) + ' aplica os ' + b + '% sobre os fechados, e não sobre os domicílios que restaram.' }
      ], dec: 0, un: ' domicílios', pre: '' };
  } });

  /* Divisão proporcional: a ajuda de custo é dividida em partes proporcionais aos dias trabalhados. */
  G.def({ id: 'mt2-divprop', mod: 'MT2', tag: 'Divisão proporcional', dif: 'difícil', gera: function (r, H) {
    var u = H.pick([12, 18, 24, 30, 60, 90]), p = H.shuffle([2, 3, 4, 5, 6]).slice(0, 3);
    var k = p[0] + p[1] + p[2], S = k * u, x = H.int(0, 2), px = p[x], v = px * u;
    var R = function (t) { return 'R$ ' + H.fmt(t, 0); };
    return {
      cmd: 'Um órgão vai dividir ' + R(S) + ' de ajuda de custo entre três recenseadores, em partes diretamente proporcionais aos dias trabalhados: ' + p[0] + ', ' + p[1] + ' e ' + p[2] + ' dias. Quanto recebe o recenseador que trabalhou ' + px + ' dias?',
      certa: { v: v, ex: 'Correto: ' + k + ' partes ao todo; ' + R(S) + ' ÷ ' + k + ' = ' + R(u) + ' por parte; ' + px + ' × ' + R(u) + ' = ' + R(v) + '.' },
      erradas: [
        { v: S / 3, trap: 'conteudo', ex: R(S / 3) + ' divide a ajuda igualmente entre os três, sem considerar os dias trabalhados.' },
        { v: u, trap: 'formula', ex: R(u) + ' é o valor de uma parte, e não o da parte de ' + px + ' dias.' },
        { v: (k - px) * u, trap: 'oposto', ex: R((k - px) * u) + ' entrega a parte correspondente aos dias dos outros dois.' },
        { v: (px + 1) * u, trap: 'detalhe', ex: R((px + 1) * u) + ' conta um dia a mais no tempo trabalhado.' },
        { v: 2 * v, trap: 'exagero', ex: R(2 * v) + ' dobra a parte por engano.' },
        { v: S * px, trap: 'formula', ex: R(S * px) + ' multiplica o total pelos dias, quando deveria dividir.' }
      ], dec: 0, un: '', pre: 'R$ ' };
  } });

  /* Sacas em toneladas: sacas de 60 kg, da produção de uma fazenda. */
  G.def({ id: 'mt2-toneladas', mod: 'MT2', tag: 'Sacas em toneladas', dif: 'média', gera: function (r, H) {
    var A = H.pick([20, 35, 40, 50, 80]), S = H.pick([40, 60, 70, 90, 120]), N = A * S, v = N * 60 / 1000;
    var K = function (x) { return H.fmt(x, 2) + ' t'; };
    return {
      cmd: 'Uma fazenda tem ' + A + ' hectares de milho e colhe ' + S + ' sacas por hectare. Cada saca pesa 60 kg. Quantas toneladas de milho foram colhidas? Use 1 tonelada = 1.000 kg.',
      certa: { v: v, ex: 'Correto: ' + A + ' × ' + S + ' = ' + H.fmt(N, 0) + ' sacas; ' + H.fmt(N, 0) + ' × 60 kg = ' + H.fmt(N * 60, 0) + ' kg; ' + H.fmt(N * 60, 0) + ' kg ÷ 1.000 = ' + K(v) + '.' },
      erradas: [
        { v: N, trap: 'unidade', ex: K(N) + ' é o total em sacas: a conta parou antes de converter para quilos e toneladas.' },
        { v: N * 60, trap: 'unidade', ex: K(N * 60) + ' é o peso em quilos, e não em toneladas: falta dividir por 1.000.' },
        { v: N * 600 / 1000, trap: 'unidade', ex: K(N * 600 / 1000) + ' usa 600 kg por saca, dez vezes o peso correto.' },
        { v: N * 40 / 1000, trap: 'unidade', ex: K(N * 40 / 1000) + ' usa 40 kg por saca, peso que não corresponde ao informado.' },
        { v: N * 30 / 1000, trap: 'unidade', ex: K(N * 30 / 1000) + ' usa 30 kg por saca, metade do peso correto.' },
        { v: N * 6 / 1000, trap: 'unidade', ex: K(N * 6 / 1000) + ' usa 6 kg por saca, dez vezes menos que o peso correto.' }
      ], dec: 2, un: ' t', pre: '' };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

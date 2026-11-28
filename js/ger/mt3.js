/* Censo de Ouro: geradores de números novos de MT3 (equação do 1º grau, sistema métrico, horas, vazão). */
(function (W) {
  var G = W.GERADOR;
  /* Só entram distratores com valor limpo nas casas decimais pedidas (o núcleo exibe com essas casas). */
  function ok(v, dec) { var p = Math.pow(10, dec); return isFinite(v) && v > 0 && Math.abs(v * p - Math.round(v * p)) < 1e-6; }
  function filt(cand, dec) { return cand.filter(function (c) { return ok(c.v, dec); }); }

  /* Idade: o pai tem k vezes a idade do filho, menos c anos; as duas idades somam S. */
  G.def({ id: 'mt3-idade', mod: 'MT3', tag: 'Idade', dif: 'difícil', gera: function (r, H) {
    var k = H.pick([2, 3, 4]), c = H.pick([2, 4, 6, 8]), lo = Math.max(9, Math.ceil((c + 18) / (k - 1))), x = H.int(lo, lo + 11), S = (k + 1) * x - c;
    var T = function (v) { return H.fmt(v, 0) + ' anos'; };
    var cand = [
      { v: S, trap: 'conteudo', ex: T(S) + ' é a soma das duas idades, e a pergunta pede só a do filho.' },
      { v: S - x, trap: 'conteudo', ex: T(S - x) + ' é a idade do pai, não a do filho.' },
      { v: x - c, trap: 'formula', ex: T(x - c) + ' subtrai o ' + c + ' da idade do filho, sem montar a equação.' },
      { v: k * x, trap: 'formula', ex: T(k * x) + ' multiplica a idade do filho por ' + k + ' e esquece de subtrair o ' + c + ' do pai.' },
      { v: (S - c) / (k + 1), trap: 'formula', ex: T((S - c) / (k + 1)) + ' troca o sinal do ' + c + ' ao isolar a idade do filho.' },
      { v: (S + c) / k, trap: 'formula', ex: T((S + c) / k) + ' divide por ' + k + ' em vez de ' + (k + 1) + ', que é o número de idades somadas.' },
      { v: S / (k + 1), trap: 'formula', ex: T(S / (k + 1)) + ' divide a soma por ' + (k + 1) + ' e esquece de ajustar o ' + c + '.' }
    ];
    return {
      cmd: 'Em uma ficha de domicílio, a idade do pai é ' + k + ' vezes a idade do filho, menos ' + c + ' anos. Juntas, as duas idades somam ' + S + ' anos. Qual é a idade do filho, em anos?',
      certa: { v: x, ex: 'Correto: chamando a idade do filho de x, o pai tem ' + k + 'x − ' + c + '. A soma (' + (k + 1) + 'x − ' + c + ') dá ' + S + ', então ' + (k + 1) + 'x = ' + (S + c) + ' e a idade do filho é ' + T(x) + '.' },
      erradas: filt(cand, 0), dec: 0, un: ' anos', pre: ''
    };
  } });

  /* Duas entregas: no segundo dia foram d sacas a mais que no primeiro; o total é T0. */
  G.def({ id: 'mt3-entregas', mod: 'MT3', tag: 'Duas entregas', dif: 'difícil', gera: function (r, H) {
    var x = H.int(20, 60), d = H.pick([6, 8, 10, 12, 14]), T0 = 2 * x + d, y = x + d;
    var U = function (v) { return H.fmt(v, 0) + ' sacas'; };
    var cand = [
      { v: T0 / 2, trap: 'formula', ex: U(T0 / 2) + ' divide o total ao meio e ignora a diferença de ' + d + ' sacas entre os dias.' },
      { v: x, trap: 'conteudo', ex: U(x) + ' é a quantidade do primeiro dia, e a pergunta pede a do segundo.' },
      { v: T0, trap: 'conteudo', ex: U(T0) + ' é o total das duas entregas, não a do segundo dia.' },
      { v: T0 - d, trap: 'formula', ex: U(T0 - d) + ' tira a diferença do total e para aí, sem dividir por 2.' },
      { v: T0 + d, trap: 'formula', ex: U(T0 + d) + ' soma a diferença ao total em vez de subtrair.' },
      { v: d, trap: 'conteudo', ex: U(d) + ' é só a diferença entre os dois dias.' }
    ];
    return {
      cmd: 'Uma cooperativa levou sacas de milho em dois dias. No segundo dia foram ' + d + ' sacas a mais que no primeiro. Ao todo, foram ' + T0 + ' sacas nos dois dias. Quantas sacas foram levadas no segundo dia?',
      certa: { v: y, ex: 'Correto: se o primeiro dia foi x, o total é 2x + ' + d + ' = ' + T0 + ', então 2x = ' + (T0 - d) + ' e x = ' + x + '. O segundo dia foi x + ' + d + ', ou seja, ' + U(y) + '.' },
      erradas: filt(cand, 0), dec: 0, un: ' sacas', pre: ''
    };
  } });

  /* Preço por caixa: a nota soma a taxa fixa f mais o preço p de cada uma das n caixas. */
  G.def({ id: 'mt3-preco', mod: 'MT3', tag: 'Preço por caixa', dif: 'difícil', gera: function (r, H) {
    var n = H.pick([4, 5, 8, 10]), p = H.pick([8, 10, 12, 15, 20, 25, 30]), f = n * H.pick([2, 3, 4, 5]);
    var T0 = f + p * n;
    var R = function (v) { return 'R$ ' + H.fmt(v, 2); };
    var cand = [
      { v: T0 / n, trap: 'formula', ex: R(T0 / n) + ' divide a nota inteira pelas caixas, deixando a taxa dentro do preço.' },
      { v: (T0 + f) / n, trap: 'formula', ex: R((T0 + f) / n) + ' soma a taxa em vez de tirá-la do total.' },
      { v: T0 - f, trap: 'conteudo', ex: R(T0 - f) + ' é o gasto com as caixas inteiras, não o preço de uma.' },
      { v: T0, trap: 'conteudo', ex: R(T0) + ' é o total da nota, com a taxa.' },
      { v: f, trap: 'conteudo', ex: R(f) + ' é só a taxa fixa de entrega.' },
      { v: p + f, trap: 'formula', ex: R(p + f) + ' soma a taxa ao preço de uma caixa, em vez de tirar a taxa do total.' },
      { v: p / 10, trap: 'unidade', ex: R(p / 10) + ' erra a casa decimal ao dividir o preço por 10.' },
      { v: p * 10, trap: 'unidade', ex: R(p * 10) + ' erra a casa decimal ao multiplicar o preço por 10.' }
    ];
    return {
      cmd: 'Um escritório comprou ' + n + ' caixas de material de campo. A nota fiscal somou ' + R(T0) + ', valor que inclui uma taxa fixa de entrega de ' + R(f) + '. Quanto custou cada caixa, sem contar a taxa?',
      certa: { v: p, ex: 'Correto: (' + R(T0) + ' − ' + R(f) + ') ÷ ' + n + ' = ' + R(T0 - f) + ' ÷ ' + n + ' = ' + R(p) + ' por caixa.' },
      erradas: filt(cand, 2), dec: 2, un: '', pre: 'R$ '
    };
  } });

  /* Comprimento: r rolos de m metros; corta c centímetros. Resposta em metros. */
  G.def({ id: 'mt3-comprimento', mod: 'MT3', tag: 'Comprimento de fio', dif: 'média', gera: function (r, H) {
    var rl = H.pick([2, 3, 4]), m = H.pick([20, 25, 30, 40, 50]), c = H.pick([150, 200, 250, 300, 450, 500, 650, 750]);
    var tot = rl * m * 100, sobra = (tot - c) / 100;
    var M = function (v) { return H.fmt(v, 2) + ' m'; };
    var cand = [
      { v: tot - c, trap: 'unidade', ex: M(tot - c) + ' subtrai o corte direto do total em centímetros, sem voltar para metros.' },
      { v: (tot - c) / 10, trap: 'unidade', ex: M((tot - c) / 10) + ' divide por 10 em vez de 100 ao converter centímetros em metros.' },
      { v: rl * m, trap: 'detalhe', ex: M(rl * m) + ' é o comprimento dos rolos, sem contar o corte.' },
      { v: rl * m + c / 100, trap: 'formula', ex: M(rl * m + c / 100) + ' soma o corte ao comprimento em vez de subtrair.' },
      { v: rl + m, trap: 'formula', ex: M(rl + m) + ' soma o número de rolos ao comprimento de cada um, em vez de multiplicar.' },
      { v: c / 100, trap: 'detalhe', ex: M(c / 100) + ' é só o corte, e a pergunta pede o que sobrou.' },
      { v: m - c / 100, trap: 'detalhe', ex: M(m - c / 100) + ' considera só um rolo e ignora os outros.' }
    ];
    return {
      cmd: 'Uma equipe comprou ' + rl + ' rolos de fio de ' + m + ' m cada. Para uma emenda, cortou ' + c + ' cm de um dos rolos e guardou o resto. Quantos metros de fio sobraram no total?',
      certa: { v: sobra, ex: 'Correto: ' + rl + ' rolos de ' + m + ' m dão ' + H.fmt(tot, 0) + ' cm. Tirando ' + c + ' cm, sobram ' + H.fmt(tot - c, 0) + ' cm, ou seja, ' + M(sobra) + '.' },
      erradas: filt(cand, 2), dec: 2, un: ' m', pre: ''
    };
  } });

  /* Massa: a sacas de b kg mais uma carga avulsa de c kg; resposta em toneladas (1 t = 1.000 kg). */
  G.def({ id: 'mt3-massa', mod: 'MT3', tag: 'Massa em toneladas', dif: 'média', gera: function (r, H) {
    var a = H.pick([20, 30, 36, 40, 45, 50]), b = H.pick([50, 60]), c = H.pick([150, 250, 350, 450, 650, 850]);
    var kg = a * b + c, t = kg / 1000;
    var TN = function (v) { return H.fmt(v, 2) + ' t'; };
    var cand = [
      { v: kg, trap: 'unidade', ex: TN(kg) + ' é o peso em quilos: falta converter para toneladas.' },
      { v: kg / 100, trap: 'unidade', ex: TN(kg / 100) + ' divide por 100 em vez de 1.000.' },
      { v: a * b / 1000, trap: 'detalhe', ex: TN(a * b / 1000) + ' esquece a carga avulsa de ' + c + ' kg.' },
      { v: c / 1000, trap: 'detalhe', ex: TN(c / 1000) + ' considera só a carga avulsa.' },
      { v: (a + c) * b / 1000, trap: 'formula', ex: TN((a + c) * b / 1000) + ' soma sacas e quilos antes de multiplicar.' },
      { v: a * b / 1000 + c, trap: 'unidade', ex: TN(a * b / 1000 + c) + ' soma quilos às toneladas sem converter.' }
    ];
    return {
      cmd: 'Uma cooperativa recebeu ' + a + ' sacas de café de ' + b + ' kg cada e, além delas, uma carga avulsa de ' + c + ' kg. Qual é o peso total recebido, em toneladas? (1 t = 1.000 kg)',
      certa: { v: t, ex: 'Correto: ' + a + ' sacas × ' + b + ' kg = ' + H.fmt(a * b, 0) + ' kg; somando ' + c + ' kg, dá ' + H.fmt(kg, 0) + ' kg, ou ' + TN(t) + '.' },
      erradas: filt(cand, 2), dec: 2, un: ' t', pre: ''
    };
  } });

  /* Volume: reservatório de V m³ menos D litros retirados; resposta em litros (1 m³ = 1.000 L). */
  G.def({ id: 'mt3-volume', mod: 'MT3', tag: 'Volume em litros', dif: 'média', gera: function (r, H) {
    var V = H.pick([2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5]), D = H.pick([50, 100, 150, 200]);
    var L = Math.round(V * 1000), sobra = L - D;
    var LT = function (v) { return H.fmt(v, 0) + ' L'; };
    var cand = [
      { v: Math.round(V * 100) - D, trap: 'unidade', ex: LT(Math.round(V * 100) - D) + ' converte o volume com fator 100 em vez de 1.000.' },
      { v: sobra / 10, trap: 'unidade', ex: LT(sobra / 10) + ' divide por 10 e erra o fator da conversão.' },
      { v: L, trap: 'detalhe', ex: LT(L) + ' é o volume total, sem contar a retirada.' },
      { v: L + D, trap: 'formula', ex: LT(L + D) + ' soma a retirada em vez de subtrair.' },
      { v: sobra * 10, trap: 'unidade', ex: LT(sobra * 10) + ' multiplica por 10 e erra o fator da conversão.' },
      { v: D, trap: 'conteudo', ex: LT(D) + ' é só o que foi retirado.' }
    ];
    return {
      cmd: 'Após a limpeza do reservatório de uma escola, foram retirados ' + D + ' litros de água. Antes da retirada, havia ' + H.fmt(V, 1) + ' m³ de água no reservatório. Quantos litros restaram? (1 m³ = 1.000 litros)',
      certa: { v: sobra, ex: 'Correto: ' + H.fmt(V, 1) + ' m³ = ' + H.fmt(L, 0) + ' L. Tirando ' + D + ' L, restam ' + LT(sobra) + '.' },
      erradas: filt(cand, 0), dec: 0, un: ' L', pre: ''
    };
  } });

  /* Horas de campo: n entrevistas de m minutos, mais D minutos de deslocamento; resposta em horas. */
  G.def({ id: 'mt3-horas', mod: 'MT3', tag: 'Horas de campo', dif: 'difícil', gera: function (r, H) {
    var n = H.int(2, 7), m = H.pick([15, 30, 45, 60]), D = H.pick([15, 30, 45, 60]);
    var min = n * m + D, h = min / 60;
    var HR = function (v) { return H.fmt(v, 2) + ' h'; };
    var cand = [
      { v: min, trap: 'unidade', ex: HR(min) + ' é o total em minutos, e a pergunta pede horas.' },
      { v: n * m / 60, trap: 'detalhe', ex: HR(n * m / 60) + ' esquece os ' + D + ' minutos de deslocamento.' },
      { v: min / 100, trap: 'unidade', ex: HR(min / 100) + ' trata 100 minutos como se fosse 1 hora.' },
      { v: n * m / 60 + D, trap: 'formula', ex: HR(n * m / 60 + D) + ' soma os minutos de deslocamento às horas, sem converter.' },
      { v: min / 6, trap: 'formula', ex: HR(min / 6) + ' divide por 6 em vez de 60.' },
      { v: (n + m + D) / 60, trap: 'formula', ex: HR((n + m + D) / 60) + ' soma os números em vez de multiplicar o número de entrevistas pelos minutos.' }
    ];
    return {
      cmd: 'Um recenseador fez ' + n + ' entrevistas de ' + m + ' minutos cada e gastou ' + D + ' minutos de deslocamento entre elas. Quanto tempo de trabalho de campo ele teve no total, em horas?',
      certa: { v: h, ex: 'Correto: ' + n + ' × ' + m + ' min = ' + (n * m) + ' min; somando ' + D + ' min de deslocamento, dá ' + min + ' min. Dividindo por 60, são ' + HR(h) + '.' },
      erradas: filt(cand, 2), dec: 2, un: ' h', pre: ''
    };
  } });

  /* Vazão: bomba de q litros por minuto, funcionando (60h + mi) minutos por dia, durante d dias; resposta em m³. */
  G.def({ id: 'mt3-vazao', mod: 'MT3', tag: 'Vazão de bomba', dif: 'difícil', gera: function (r, H) {
    var q = H.pick([60, 80, 90, 120, 150, 240]), h = H.int(1, 4), mi = H.pick([0, 15, 30, 45]), d = H.int(2, 6);
    var min = 60 * h + mi, L = q * min * d, m3 = L / 1000;
    var M3 = function (v) { return H.fmt(v, 2) + ' m³'; };
    var cand = [
      { v: L, trap: 'unidade', ex: M3(L) + ' é o total em litros, sem converter para metros cúbicos.' },
      { v: L / 100, trap: 'unidade', ex: M3(L / 100) + ' divide por 100 em vez de 1.000.' },
      { v: L / 60, trap: 'formula', ex: M3(L / 60) + ' divide os litros por 60, como se a conta fosse de horas.' },
      { v: q * min / 1000, trap: 'detalhe', ex: M3(q * min / 1000) + ' considera só um dia de funcionamento.' },
      { v: q * h * d / 1000, trap: 'detalhe', ex: M3(q * h * d / 1000) + ' multiplica a vazão por ' + h + ' como se fossem minutos, em vez de ' + min + ' min por dia.' },
      { v: q * (h + mi) * d / 1000, trap: 'formula', ex: M3(q * (h + mi) * d / 1000) + ' soma horas e minutos antes de multiplicar.' }
    ];
    return {
      cmd: 'Uma bomba retira ' + q + ' litros de água por minuto de um poço. Ela funciona ' + h + ' h' + (mi ? ' e ' + mi + ' min' : '') + ' por dia. Quantos metros cúbicos de água ela retira em ' + d + ' dias? (1 m³ = 1.000 litros)',
      certa: { v: m3, ex: 'Correto: ' + q + ' L/min × ' + min + ' min = ' + H.fmt(q * min, 0) + ' L por dia; em ' + d + ' dias, ' + H.fmt(L, 0) + ' L, ou ' + M3(m3) + '.' },
      erradas: filt(cand, 2), dec: 2, un: ' m³', pre: ''
    };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

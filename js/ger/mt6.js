/* Censo de Ouro: geradores de números novos de MT6 (horário de volta, fração de fração em setores, medida mista dividida, MDC em kits, média de gastos, troco com relação de preços, divisão proporcional). Modelo: js/ger/mt4.js. */
(function (W) {
  var G = W.GERADOR;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* Minutos (ou duração) no formato da prova: 14h05min. */
  function hm(min) { return Math.floor(min / 60) + 'h' + pad(min % 60) + 'min'; }
  function inteiro(v) { return isFinite(v) && Math.floor(v) === v; }
  function gcd(p, q) { return q ? gcd(q, p % q) : p; }

  /* 1. Horário de volta ao posto: ida, visitas e volta (horas e minutos, 3 etapas). */
  G.def({ id: 'mt6-tempo-volta', mod: 'MT6', tag: 'Horário de volta', dif: 'difícil', gera: function (r, H) {
    var ini = H.pick([7 * 60 + 35, 8 * 60 + 10, 7 * 60 + 50, 8 * 60 + 25, 6 * 60 + 45]);
    var ida = H.pick([[1, 10], [0, 50], [1, 25], [0, 40], [1, 5]]);
    var vis = H.pick([[3, 45], [2, 40], [4, 20], [1, 55], [2, 15]]);
    var volta = H.pick([[1, 25], [1, 40], [0, 50], [1, 10], [0, 45]]);
    var vI = ida[0] * 60 + ida[1], vV = vis[0] * 60 + vis[1], vT = volta[0] * 60 + volta[1];
    var fim = ini + vI + vV + vT;
    var lidoDec = volta[0] * 60 + Math.round(volta[1] * 0.6);
    var decTxt = volta[0] + ',' + pad(volta[1]) + (volta[0] >= 1 ? ' horas' : ' hora');
    return {
      cmd: 'Um recenseador saiu do posto às ' + hm(ini) + '. A viagem de ida até a área de trabalho durou ' + hm(vI) + '. Ele fez visitas durante ' + hm(vV) + ' e voltou ao posto com ' + hm(vT) + ' de viagem. Em que horário chegou de volta ao posto?',
      certa: { v: fim, t: hm(fim), ex: 'Correto: ' + hm(ini) + ' + ' + hm(vI) + ' de ida + ' + hm(vV) + ' de visitas + ' + hm(vT) + ' de volta dá ' + hm(fim) + '.' },
      erradas: [
        { v: fim - vI, t: hm(fim - vI), trap: 'detalhe', ex: hm(fim - vI) + ' esquece a viagem de ida (' + hm(vI) + ').' },
        { v: fim - vT, t: hm(fim - vT), trap: 'detalhe', ex: hm(fim - vT) + ' esquece a viagem de volta (' + hm(vT) + ').' },
        { v: fim - vis[1], t: hm(fim - vis[1]), trap: 'detalhe', ex: hm(fim - vis[1]) + ' ignora os ' + vis[1] + ' minutos das visitas.' },
        { v: ini + vI + vV + lidoDec, t: hm(ini + vI + vV + lidoDec), trap: 'unidade', ex: hm(ini + vI + vV + lidoDec) + ' converte a volta como se fosse ' + decTxt + ', que dá ' + hm(lidoDec) + ', em vez de ' + hm(vT) + '.' },
        { v: fim + vI, t: hm(fim + vI), trap: 'formula', ex: hm(fim + vI) + ' soma a viagem de ida duas vezes.' },
        { v: fim + vT, t: hm(fim + vT), trap: 'formula', ex: hm(fim + vT) + ' soma a viagem de volta duas vezes.' },
        { v: fim + vV, t: hm(fim + vV), trap: 'formula', ex: hm(fim + vV) + ' soma o tempo de visitas duas vezes.' },
        { v: vI + vV + vT, t: hm(vI + vV + vT), trap: 'conteudo', ex: hm(vI + vV + vT) + ' é o tempo gasto em viagem e visitas, e não o horário em que ele chegou ao posto.' }
      ],
      dec: 0, un: '', pre: ''
    };
  } });

  /* 2. Fração de fração de um setor (duas semanas de recenseamento). */
  G.def({ id: 'mt6-fracao-setor', mod: 'MT6', tag: 'Fração de fração do setor', dif: 'difícil', gera: function (r, H) {
    var F = [[3, 8], [1, 3], [2, 5], [1, 4], [1, 2], [2, 3], [3, 4], [1, 6]], TS = [240, 360, 480, 600, 720, 960, 1200];
    var T = 240, a = 3, b = 8, c = 1, d = 3, ok = false;
    for (var n = 0; n < 60 && !ok; n++) {
      var f1 = H.pick(F), f2 = H.pick(F), tt = H.pick(TS);
      if (f1[0] >= f1[1] || f2[0] >= f2[1] || tt % f1[1]) continue;
      if ((tt / f1[1] * (f1[1] - f1[0])) % f2[1]) continue;
      T = tt; a = f1[0]; b = f1[1]; c = f2[0]; d = f2[1]; ok = true;
    }
    var f0 = function (x) { return H.fmt(x, 0); };
    var E1 = T / b * a, R1 = T / b * (b - a), V2 = R1 / d * c, R2 = R1 / d * (d - c);
    var erradas = [
      { v: R1, trap: 'detalhe', ex: f0(R1) + ' domicílios: a conta para depois da primeira semana e esquece a segunda.' },
      { v: E1, trap: 'oposto', ex: f0(E1) + ' domicílios são os recenseados na primeira semana, e não os que faltaram.' },
      { v: V2, trap: 'oposto', ex: f0(V2) + ' domicílios são os visitados na segunda semana, e não os que sobraram.' },
      { v: T - R2, trap: 'oposto', ex: f0(T - R2) + ' domicílios são os visitados até o fim da segunda semana, e não os que faltavam.' },
      { v: R1 / d, trap: 'detalhe', ex: f0(R1 / d) + ' domicílios é só uma das ' + d + ' partes dos que faltavam; a conta pede ' + (d - c) + ' delas.' },
      { v: T / b, trap: 'detalhe', ex: f0(T / b) + ' domicílios é só uma das ' + b + ' partes do setor, sem aplicar o numerador ' + a + '.' },
      { v: R1 * (d - c), trap: 'formula', ex: f0(R1 * (d - c)) + ' domicílios multiplica o restante por ' + (d - c) + ' em vez de calcular ' + (d - c) + '/' + d + ' dele.' },
      { v: T * (d - c) / d, trap: 'formula', ex: f0(T * (d - c) / d) + ' domicílios aplica a segunda fração ao setor inteiro, e não aos que faltavam.' }
    ].filter(function (o) { return inteiro(o.v); });
    return {
      cmd: 'Um setor tem ' + f0(T) + ' domicílios. ' + a + '/' + b + ' deles foram recenseados na primeira semana. Na segunda semana, ' + c + '/' + d + ' dos domicílios que ainda faltavam foram recenseados. Quantos domicílios faltavam depois da segunda semana?',
      certa: { v: R2, ex: 'Correto: ' + f0(E1) + ' foram recenseados na primeira semana, e ' + f0(R1) + ' ficaram. Na segunda, ' + c + '/' + d + ' de ' + f0(R1) + ' são ' + f0(V2) + ', e ' + f0(R2) + ' domicílios faltavam.' },
      erradas: erradas,
      dec: 0, un: ' domicílios', pre: ''
    };
  } });

  /* 3. Cabo de medida mista cortado em partes e emendado (cm). */
  G.def({ id: 'mt6-cabo-mista', mod: 'MT6', tag: 'Medida mista dividida', dif: 'difícil', gera: function (r, H) {
    var k = 6, j = 2, m = 15, cm = 30, ok = false;
    for (var n = 0; n < 60 && !ok; n++) {
      var kk = H.pick([3, 4, 5, 6]), jj = H.pick([2, 3]), mm = H.int(6, 20), cc = H.pick([10, 20, 30, 40, 50, 60, 70, 80, 90]);
      if (jj >= kk || (mm * 100 + cc) % kk) continue;
      k = kk; j = jj; m = mm; cm = cc; ok = true;
    }
    var f0 = function (x) { return H.fmt(x, 0); };
    var tot = m * 100 + cm, part = tot / k, cer = part * j;
    var erradas = [
      { v: part, trap: 'conteudo', ex: f0(part) + ' cm é uma parte só: a emenda das ' + j + ' partes não entrou na conta.' },
      { v: tot, trap: 'conteudo', ex: f0(tot) + ' cm é o cabo inteiro, antes do corte.' },
      { v: part * (j + 1), trap: 'detalhe', ex: f0(part * (j + 1)) + ' cm emenda uma parte a mais do que o enunciado pede.' },
      { v: part * (k - j), trap: 'detalhe', ex: f0(part * (k - j)) + ' cm emenda as partes que sobraram, e não as ' + j + ' pedidas.' },
      { v: part * (k - 1), trap: 'detalhe', ex: f0(part * (k - 1)) + ' cm tira só uma parte do cabo, sem considerar as emendas.' },
      { v: tot / j, trap: 'formula', ex: f0(tot / j) + ' cm divide o cabo pelo número de partes emendadas, em vez de pelo número de partes do corte (' + k + ').' },
      { v: (m * 100 / k) * j, trap: 'detalhe', ex: f0((m * 100 / k) * j) + ' cm ignora os ' + cm + ' cm do cabo e converte só os metros.' },
      { v: (m + cm) * j / k, trap: 'unidade', ex: f0((m + cm) * j / k) + ' cm soma metros e centímetros como se fossem da mesma unidade.' }
    ].filter(function (o) { return inteiro(o.v); });
    return {
      cmd: 'Um cabo de ' + m + ' m ' + cm + ' cm foi cortado em ' + k + ' partes iguais. Depois, o recenseador emendou ' + j + ' dessas partes para formar um único trecho. Qual é o comprimento desse trecho emendado, em centímetros?',
      certa: { v: cer, ex: 'Correto: ' + m + ' m ' + cm + ' cm = ' + f0(tot) + ' cm; ' + f0(tot) + ' ÷ ' + k + ' = ' + f0(part) + ' cm por parte; ' + j + ' × ' + f0(part) + ' = ' + f0(cer) + ' cm.' },
      erradas: erradas,
      dec: 0, un: ' cm', pre: ''
    };
  } });

  /* 4. MDC em kits: quantos kits iguais, sem sobra, com dois tipos de questionário. */
  G.def({ id: 'mt6-mdc-kits', mod: 'MT6', tag: 'MDC em kits', dif: 'média', gera: function (r, H) {
    var g = 12, x = 2, y = 3, ok = false;
    for (var n = 0; n < 60 && !ok; n++) {
      var gg = H.pick([12, 15, 18, 20, 24, 30]), xx = H.pick([2, 3, 4, 5]), yy = H.pick([3, 5, 7]);
      if (xx === yy || gcd(xx, yy) !== 1) continue;
      g = gg; x = xx; y = yy; ok = true;
    }
    var f0 = function (v) { return H.fmt(v, 0); };
    var a = g * x, b = g * y, mmc = g * x * y;
    return {
      cmd: 'Um supervisor tem ' + f0(a) + ' questionários de capa azul e ' + f0(b) + ' de capa verde. Ele quer montar o maior número possível de kits iguais, sem sobrar nenhum questionário. Quantos kits serão montados?',
      certa: { v: g, ex: 'Correto: o MDC de ' + f0(a) + ' e ' + f0(b) + ' é ' + f0(g) + ', então são ' + f0(g) + ' kits, cada um com ' + x + ' azuis e ' + y + ' verdes.' },
      erradas: [
        { v: x, trap: 'conteudo', ex: f0(x) + ' kits: é a quantidade de azuis em cada kit, e não o número de kits.' },
        { v: y, trap: 'conteudo', ex: f0(y) + ' kits: é a quantidade de verdes em cada kit, e não o número de kits.' },
        { v: x + y, trap: 'formula', ex: f0(x + y) + ' kits: soma ' + x + ' e ' + y + ' em vez de achar o maior divisor comum de ' + f0(a) + ' e ' + f0(b) + '.' },
        { v: a, trap: 'conteudo', ex: f0(a) + ' kits: é o total de azuis, sem dividir pelo tamanho dos kits.' },
        { v: b, trap: 'conteudo', ex: f0(b) + ' kits: é o total de verdes, sem dividir pelo tamanho dos kits.' },
        { v: mmc, trap: 'formula', ex: f0(mmc) + ' kits: usa o MMC (menor múltiplo comum) no lugar do MDC.' },
        { v: 2 * g, trap: 'exagero', ex: f0(2 * g) + ' kits: dobra o MDC sem motivo, e a conta não fecha sem sobra.' }
      ],
      dec: 0, un: ' kits', pre: ''
    };
  } });

  /* 5. Média semanal de gastos com transporte (quatro valores em reais). */
  G.def({ id: 'mt6-media-gastos', mod: 'MT6', tag: 'Média de gastos', dif: 'média', gera: function (r, H) {
    var v = [], i, S = 0;
    for (i = 0; i < 4; i++) { v.push(40 * H.int(100, 300)); S += v[i]; } /* centavos, múltiplos de 40: a média fecha em centavos */
    var f2 = function (x) { return H.fmt(x, 2); };
    var v3 = v[3];
    return {
      cmd: 'Um recenseador do setor norte registrou, nas quatro semanas de trabalho de campo, os gastos com transporte: ' + H.brl(v[0] / 100) + ', ' + H.brl(v[1] / 100) + ', ' + H.brl(v[2] / 100) + ' e ' + H.brl(v3 / 100) + '. Como cada semana tem o mesmo peso no relatório, qual foi a média semanal desses gastos?',
      certa: { v: S / 400, ex: 'Correto: a soma das quatro semanas é R$ ' + f2(S / 100) + '; dividida por 4 dá R$ ' + f2(S / 400) + ' por semana.' },
      erradas: [
        { v: S / 100, trap: 'conteudo', ex: 'R$ ' + f2(S / 100) + ' é a soma das quatro semanas, e não a média.' },
        { v: S / 200, trap: 'formula', ex: 'R$ ' + f2(S / 200) + ' divide o total por 2 em vez de por 4 semanas.' },
        { v: S / 500, trap: 'formula', ex: 'R$ ' + f2(S / 500) + ' divide o total por 5, uma semana a mais que as quatro.' },
        { v: S / 800, trap: 'formula', ex: 'R$ ' + f2(S / 800) + ' divide o total por 8, como se o trabalho tivesse o dobro de semanas.' },
        { v: (S + v3) / 400, trap: 'detalhe', ex: 'R$ ' + f2((S + v3) / 400) + ' conta o gasto da quarta semana duas vezes antes de dividir por 4.' },
        { v: (S - v3) / 400, trap: 'detalhe', ex: 'R$ ' + f2((S - v3) / 400) + ' esquece a quarta semana, mas ainda divide por 4.' }
      ],
      dec: 2, un: '', pre: 'R$ '
    };
  } });

  /* 6. Troco com relação entre preços (caneta é a metade da prancheta). */
  G.def({ id: 'mt6-troco-precos', mod: 'MT6', tag: 'Troco com relação de preços', dif: 'difícil', gera: function (r, H) {
    var P = 12, a = 2, b = 3, C = 100, ok = false;
    for (var n = 0; n < 60 && !ok; n++) {
      var pp = H.pick([12, 16, 20, 24, 28, 36]), aa = H.int(1, 3), bb = H.int(2, 4), cc = H.pick([100, 200]);
      if (cc > aa * pp + bb * pp / 2) { P = pp; a = aa; b = bb; C = cc; ok = true; }
    }
    var f2 = function (x) { return H.fmt(x, 2); };
    var tot = a * P + b * P / 2;
    return {
      cmd: 'Uma prancheta custa ' + H.brl(P) + ' e uma caneta custa a metade do preço da prancheta. Um recenseador comprou ' + (a === 1 ? 'uma prancheta' : a + ' pranchetas') + ' e ' + (b === 1 ? 'uma caneta' : b + ' canetas') + ' e pagou com uma nota de ' + H.brl(C) + '. Quanto ele recebeu de troco?',
      certa: { v: C - tot, ex: 'Correto: cada caneta custa R$ ' + f2(P / 2) + '; a compra soma R$ ' + f2(tot) + ' e, de R$ ' + f2(C) + ', sobram R$ ' + f2(C - tot) + ' de troco.' },
      erradas: [
        { v: C - (a * P + b * P), trap: 'formula', ex: 'R$ ' + f2(C - (a * P + b * P)) + ' cobra as canetas pelo preço da prancheta, e não pela metade.' },
        { v: C - a * P, trap: 'detalhe', ex: 'R$ ' + f2(C - a * P) + ' esquece as canetas na conta.' },
        { v: tot, trap: 'conteudo', ex: 'R$ ' + f2(tot) + ' é o total pago pelas compras, e não o troco.' },
        { v: C - (a + b) * P / 2, trap: 'formula', ex: 'R$ ' + f2(C - (a + b) * P / 2) + ' aplica a metade a todos os itens, inclusive às pranchetas.' },
        { v: C - (a * P / 2 + b * P), trap: 'formula', ex: 'R$ ' + f2(C - (a * P / 2 + b * P)) + ' inverte a relação: aplica a metade às pranchetas e dobra o preço das canetas.' },
        { v: C - b * P / 2, trap: 'detalhe', ex: 'R$ ' + f2(C - b * P / 2) + ' esquece as pranchetas e conta só as canetas.' },
        { v: C - tot - P, trap: 'detalhe', ex: 'R$ ' + f2(C - tot - P) + ' desconta mais uma prancheta do troco.' },
        { v: C - a * P - b * P / 4, trap: 'formula', ex: 'R$ ' + f2(C - a * P - b * P / 4) + ' calcula a caneta com um quarto do preço da prancheta, e não a metade.' }
      ],
      dec: 2, un: '', pre: 'R$ '
    };
  } });

  /* 7. Divisão proporcional de questionários entre três áreas. */
  G.def({ id: 'mt6-proporcional', mod: 'MT6', tag: 'Divisão proporcional', dif: 'difícil', gera: function (r, H) {
    var Wl = [[2, 3, 5], [1, 2, 3], [3, 4, 5], [2, 5, 3], [1, 3, 4], [3, 5, 7], [1, 4, 5], [2, 3, 4]];
    var Wt = H.pick(Wl), S = Wt[0] + Wt[1] + Wt[2], k = H.pick([12, 15, 20, 25, 30, 40]);
    var T = S * k, i = H.int(0, 2), j = (i + 1) % 3, wi = Wt[i], wj = Wt[j], cer = k * wi;
    var NOM = ['A', 'B', 'C'];
    var f0 = function (x) { return H.fmt(x, 0); };
    var erradas = [
      { v: T / 3, trap: 'conteudo', ex: f0(T / 3) + ' questionários divide tudo igualmente entre as três áreas, sem considerar o tamanho de cada uma.' },
      { v: T, trap: 'conteudo', ex: f0(T) + ' questionários é o lote inteiro, e não a parte da área ' + NOM[i] + '.' },
      { v: k * wj, trap: 'detalhe', ex: f0(k * wj) + ' questionários é a parte da área ' + NOM[j] + ', e não da área ' + NOM[i] + '.' },
      { v: T - cer, trap: 'oposto', ex: f0(T - cer) + ' questionários são os das outras duas áreas juntas.' },
      { v: k, trap: 'formula', ex: f0(k) + ' questionários é uma parte por mil domicílios, sem multiplicar pelo tamanho da área.' },
      { v: T * wi, trap: 'formula', ex: f0(T * wi) + ' questionários multiplica o lote pelo número de mil domicílios, em vez de dividir pelo total de mil.' },
      { v: k * (wi + 1), trap: 'detalhe', ex: f0(k * (wi + 1)) + ' questionários soma uma unidade ao número de mil domicílios da área.' },
      { v: k * (wi - 1), trap: 'detalhe', ex: f0(k * (wi - 1)) + ' questionários tira uma unidade do número de mil domicílios da área.' }
    ].filter(function (o) { return inteiro(o.v); });
    return {
      cmd: 'Um supervisor vai dividir ' + f0(T) + ' questionários entre as áreas A, B e C, em proporção ao número de domicílios de cada uma. A área A tem ' + Wt[0] + ' mil domicílios, a área B tem ' + Wt[1] + ' mil e a área C tem ' + Wt[2] + ' mil. Quantos questionários recebe a área ' + NOM[i] + '?',
      certa: { v: cer, ex: 'Correto: a soma é ' + S + ' mil domicílios; ' + f0(T) + ' ÷ ' + S + ' = ' + k + ' questionários por mil domicílios; ' + k + ' × ' + wi + ' = ' + f0(cer) + ' questionários para a área ' + NOM[i] + '.' },
      erradas: erradas,
      dec: 0, un: ' questionários', pre: ''
    };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

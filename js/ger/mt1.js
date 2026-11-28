/* Censo de Ouro: geradores de números novos de MT1 (números naturais, inteiros e racionais). */
(function (W) {
  var G = W.GERADOR;
  /* Máximo divisor comum (algoritmo de Euclides). */
  function mdc(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  /* Texto de uma alternativa errada: pre + valor + un + explicação que começa com o mesmo texto. */
  function C(H, v, dec, pre, un, trap, txt) {
    return { v: v, trap: trap, ex: pre + H.fmt(v, dec) + un + ' ' + txt };
  }
  /* Mantém só alternativas positivas e exatas com `dec` casas (sem arredondamento escondido). */
  function V(list, dec) {
    var f = Math.pow(10, dec);
    return list.filter(function (c) {
      return c && c.v > 0 && Math.abs(c.v * f - Math.round(c.v * f)) < 1e-6;
    });
  }

  /* 1. MDC em contexto: pacotes iguais de feijão e milho. */
  G.def({ id: 'mt1-mdc', mod: 'MT1', tag: 'MDC em contexto', dif: 'média', gera: function (r, H) {
    var par = H.pick([[48, 36], [60, 84], [72, 54], [96, 56], [120, 90], [84, 63], [108, 72], [144, 90]]);
    var a = par[0], b = par[1], g = mdc(a, b), fa = a / g, fb = b / g, l = a * b / g;
    var P = ' pacotes';
    return {
      cmd: 'Uma cooperativa reúne ' + H.fmt(a) + ' sacas de feijão e ' + H.fmt(b) + ' sacas de milho para montar pacotes iguais, todos com a mesma composição, sem sobrar nenhuma saca e com o maior número possível de pacotes. Quantos pacotes podem ser montados?',
      certa: { v: g, ex: 'Correto: ' + H.fmt(g) + P + '. MDC(' + H.fmt(a) + ', ' + H.fmt(b) + ') = ' + H.fmt(g) + ', e cada pacote leva ' + H.fmt(fa) + ' sacas de feijão e ' + H.fmt(fb) + ' de milho, sem sobra.' },
      erradas: V([
        C(H, fa, 0, '', P, 'detalhe', 'é só o feijão por pacote (' + H.fmt(a) + ' ÷ ' + H.fmt(g) + '); o milho fica fora da conta.'),
        C(H, fb, 0, '', P, 'detalhe', 'é só o milho por pacote (' + H.fmt(b) + ' ÷ ' + H.fmt(g) + '); o feijão fica fora da conta.'),
        C(H, g / 2, 0, '', P, 'formula', 'divide o MDC ao meio sem motivo na conta.'),
        C(H, g * 2, 0, '', P, 'formula', 'dobra o MDC; com o dobro de pacotes sobraria saca.'),
        C(H, g * 3, 0, '', P, 'formula', 'triplica o MDC, o que deixa sobra de sacas em algum pacote.'),
        C(H, l, 0, '', P, 'conteudo', 'é o MMC de ' + H.fmt(a) + ' e ' + H.fmt(b) + ', que mede repetição de ciclos, e não o maior número de pacotes.'),
        C(H, a + b, 0, '', P, 'formula', 'soma as sacas e não divide nenhuma das duas quantidades.'),
        C(H, fa + fb, 0, '', P, 'detalhe', 'soma as sacas de feijão e de milho de cada pacote; o número de pacotes é o MDC.')
      ], 0)
    };
  } });

  /* 2. Fração de fração: duas equipes cobrem partes de um setor. */
  G.def({ id: 'mt1-frac-frac', mod: 'MT1', tag: 'Fração de fração', dif: 'difícil', gera: function (r, H) {
    var N = H.pick([120, 240, 360, 480, 600, 720, 960]);
    var p1, q1, p2, q2, t1, rest1, ok = false;
    for (var k = 0; k < 60 && !ok; k++) {
      q1 = H.pick([2, 3, 4, 5, 6, 8]); p1 = H.pick([1, 2, 3, 5].filter(function (x) { return x < q1; }));
      q2 = H.pick([2, 3, 4, 5]); p2 = H.pick([1, 2, 3].filter(function (x) { return x < q2; }));
      if ((N * p1) % q1 === 0) { t1 = N * p1 / q1; rest1 = N - t1; if (rest1 > 0 && rest1 % q2 === 0) ok = true; }
    }
    if (!ok) { q1 = 2; p1 = 1; q2 = 2; p2 = 1; t1 = N / 2; rest1 = N - t1; }
    var s2 = rest1 / q2 * p2, fin = rest1 - s2;
    var P = ' pessoas';
    return {
      cmd: 'Um setor tem ' + H.fmt(N) + ' pessoas recenseáveis. A primeira equipe cobriu a fração ' + p1 + '/' + q1 + ' delas. Na etapa seguinte, a segunda equipe cobriu a fração ' + p2 + '/' + q2 + ' do que restava. Quantas pessoas ainda não foram cobertas?',
      certa: { v: fin, ex: 'Correto: ' + H.fmt(fin) + P + '. Depois da primeira equipe restam ' + H.fmt(rest1) + '; a segunda cobre ' + H.fmt(s2) + ', e ' + H.fmt(rest1) + ' − ' + H.fmt(s2) + ' = ' + H.fmt(fin) + '.' },
      erradas: V([
        C(H, t1, 0, '', P, 'formula', 'é só a parte coberta pela primeira equipe; a pergunta quer o que ainda falta.'),
        C(H, s2, 0, '', P, 'conteudo', 'é a parte coberta pela segunda equipe, e não o que falta.'),
        C(H, N - s2, 0, '', P, 'formula', 'tira só a segunda parte do total e esquece a primeira etapa.'),
        C(H, rest1, 0, '', P, 'formula', 'é o que restou depois da primeira etapa; esquece a segunda.'),
        C(H, t1 + s2, 0, '', P, 'oposto', 'soma as partes cobertas; o que falta é o complemento delas.'),
        C(H, N * p2 / q2, 0, '', P, 'formula', 'aplica a segunda fração ao total, e não ao que restava.'),
        C(H, N * (q2 - p2) / q2, 0, '', P, 'formula', 'aplica a fração restante ao total, sem descontar a primeira etapa.'),
        C(H, fin * 2, 0, '', P, 'exagero', 'é o dobro do que falta, como se a conta tivesse sido feita duas vezes.')
      ], 0)
    };
  } });

  /* 3. Operações com sinais: saldo de cooperativa com entrada e conta paga. */
  G.def({ id: 'mt1-saldo', mod: 'MT1', tag: 'Saldo com sinais', dif: 'difícil', gera: function (r, H) {
    var S0 = -H.pick([220, 310, 420, 480, 560]), C0 = H.pick([150, 240, 330, 500]), R = H.pick([90, 140, 210, 260, 380, 450]);
    var E = R - S0 + C0;
    var U = ' reais';
    return {
      cmd: 'A cooperativa fechou janeiro com saldo negativo de ' + H.fmt(-S0) + ' reais. Em fevereiro entraram ' + H.fmt(E) + ' reais em vendas e foi paga uma conta de ' + H.fmt(C0) + ' reais. Qual foi o saldo, em reais, ao fim de fevereiro?',
      certa: { v: R, ex: 'Correto: ' + H.fmt(S0) + ' + ' + H.fmt(E) + ' − ' + H.fmt(C0) + ' = ' + H.fmt(R) + U + '. A entrada soma, a conta subtrai, e o saldo final fica positivo.' },
      erradas: V([
        C(H, -S0 + E - C0, 0, '', U, 'oposto', 'troca o sinal do saldo de janeiro e trata a dívida como saldo positivo.'),
        C(H, E - C0, 0, '', U, 'conteudo', 'ignora o saldo de janeiro e considera só a entrada menos a conta.'),
        C(H, S0 + E + C0, 0, '', U, 'formula', 'soma a conta paga em vez de subtrair.'),
        C(H, E + S0, 0, '', U, 'detalhe', 'esquece a conta de ' + H.fmt(C0) + ' reais.'),
        C(H, E - S0, 0, '', U, 'formula', 'troca o sinal do saldo de janeiro e esquece a conta de ' + H.fmt(C0) + ' reais.'),
        C(H, -S0 + E + C0, 0, '', U, 'oposto', 'inverte o sinal do saldo inicial e soma a conta.'),
        C(H, R - C0, 0, '', U, 'formula', 'desconta a conta de ' + H.fmt(C0) + ' reais duas vezes no saldo final.'),
        C(H, R + S0, 0, '', U, 'oposto', 'desconta a dívida de janeiro duas vezes.')
      ], 0)
    };
  } });

  /* 4. Expressão numérica com prioridade das operações. */
  G.def({ id: 'mt1-expr', mod: 'MT1', tag: 'Prioridade das operações', dif: 'difícil', gera: function (r, H) {
    var a = 20, b = 2, c = 3, e = 2, k = 3, ok = false;
    for (var i = 0; i < 60 && !ok; i++) {
      a = H.pick([8, 12, 14, 18, 20, 25, 30]); b = H.pick([2, 3, 4, 5, 6, 7]); c = H.pick([3, 4, 5, 6, 7, 9]);
      e = H.pick([2, 3, 4, 5, 6, 8]); k = H.pick([3, 4, 5, 6, 7, 9, 10, 12]);
      if (a + b * c - k > 0) ok = true;
    }
    if (!ok) { a = 20; b = 2; c = 3; e = 2; k = 3; }
    var d = e * k, bc = b * c, val = a + bc - k;
    var P = '';
    return {
      cmd: 'Na conferência mensal, um fiscal anotou a conta ' + H.fmt(a) + ' + ' + H.fmt(b) + ' × ' + H.fmt(c) + ' − ' + H.fmt(d) + ' ÷ ' + H.fmt(e) + ' para apurar o total de questionários válidos. Qual é o resultado dessa conta, seguindo a ordem correta das operações?',
      certa: { v: val, ex: 'Correto: ' + H.fmt(val) + '. Primeiro ' + H.fmt(b) + ' × ' + H.fmt(c) + ' = ' + H.fmt(bc) + '; depois ' + H.fmt(d) + ' ÷ ' + H.fmt(e) + ' = ' + H.fmt(k) + '; por fim ' + H.fmt(a) + ' + ' + H.fmt(bc) + ' − ' + H.fmt(k) + ' = ' + H.fmt(val) + '.' },
      erradas: V([
        C(H, ((a + b) * c - d) / e, 0, '', P, 'formula', 'faz as operações da esquerda para a direita, somando antes de multiplicar.'),
        C(H, (a + bc - d) / e, 0, '', P, 'formula', 'divide toda a soma pelo ' + H.fmt(e) + ', e não só a parte ' + H.fmt(d) + '.'),
        C(H, a + bc - d, 0, '', P, 'formula', 'subtrai ' + H.fmt(d) + ' inteiro e esquece a divisão por ' + H.fmt(e) + '.'),
        C(H, (a + b) * c - k, 0, '', P, 'formula', 'soma ' + H.fmt(a) + ' com ' + H.fmt(b) + ' antes de multiplicar pelo ' + H.fmt(c) + '.'),
        C(H, a + bc + k, 0, '', P, 'formula', 'troca o sinal da subtração por soma.'),
        C(H, a + b + c - k, 0, '', P, 'formula', 'soma os fatores em vez de multiplicar ' + H.fmt(b) + ' por ' + H.fmt(c) + '.'),
        C(H, a + bc - e, 0, '', P, 'detalhe', 'desconta o divisor ' + H.fmt(e) + ' em vez do quociente da divisão.')
      ], 0)
    };
  } });

  /* 5. Divisão com resto: visitas em dias completos. */
  G.def({ id: 'mt1-resto', mod: 'MT1', tag: 'Divisão com resto', dif: 'média', gera: function (r, H) {
    var k = H.pick([4, 5, 6, 7, 8, 9, 10, 12]), q = H.int(8, 40), rr = H.int(1, k - 1), T = k * q + rr;
    var U = ' domicílios';
    return {
      cmd: 'Um setor tem ' + H.fmt(T) + ' domicílios. Um recenseador visita ' + H.fmt(k) + ' domicílios por dia. Depois de todos os dias completos possíveis, quantos domicílios sobram para um último dia?',
      certa: { v: rr, ex: 'Correto: ' + H.fmt(rr) + U + '. ' + H.fmt(T) + ' ÷ ' + H.fmt(k) + ' dá ' + H.fmt(q) + ' dias completos; ' + H.fmt(q) + ' × ' + H.fmt(k) + ' = ' + H.fmt(q * k) + ' visitados, e ' + H.fmt(T) + ' − ' + H.fmt(q * k) + ' = ' + H.fmt(rr) + '.' },
      erradas: V([
        C(H, q, 0, '', U, 'unidade', 'é o número de dias completos, e não de domicílios.'),
        C(H, q + 1, 0, '', U, 'unidade', 'arredonda o quociente para cima e conta um dia a mais.'),
        C(H, k - rr, 0, '', U, 'formula', 'é o que falta para completar o próximo dia, e não o que sobra.'),
        C(H, T, 0, '', U, 'conteudo', 'é o total do setor, sem descontar as visitas feitas.'),
        C(H, k, 0, '', U, 'detalhe', 'é o número de visitas por dia, e não o resto.'),
        C(H, q * k, 0, '', U, 'conteudo', 'é o que foi visitado nos dias completos, e não o que sobra.'),
        C(H, rr + k, 0, '', U, 'formula', 'soma o divisor ao resto.'),
        C(H, rr + 1, 0, '', U, 'detalhe', 'conta um domicílio a mais do que o resto.'),
        C(H, rr - 1, 0, '', U, 'detalhe', 'conta um domicílio a menos do que o resto.')
      ], 0)
    };
  } });

  /* 6. Decimais e troco: quilos a preço de quilo, pago com nota. */
  G.def({ id: 'mt1-troco', mod: 'MT1', tag: 'Troco com decimais', dif: 'difícil', gera: function (r, H) {
    var kg = H.pick([0.5, 0.75, 1.5, 2.5, 3.2]), p = H.pick([4.8, 6.4, 8.4, 12, 3.6, 10]);
    var total = Math.round(kg * p * 100) / 100, nota = H.pick([50, 100]);
    var troco = Math.round((nota - total) * 100) / 100;
    var PRE = 'R$ ';
    return {
      cmd: 'Um fiscal comprou ' + H.num(kg) + ' kg de um produto de pesquisa, a R$ ' + H.num(p) + ' o quilo, e pagou com uma nota de R$ ' + H.fmt(nota) + ',00. Qual é o troco, em reais?',
      certa: { v: troco, ex: 'Correto: R$ ' + H.num(troco) + ' é o troco. ' + H.num(kg) + ' × ' + H.num(p) + ' = ' + H.num(total) + ' reais, e ' + H.fmt(nota) + ' − ' + H.num(total) + ' = ' + H.num(troco) + '.' },
      erradas: V([
        C(H, total, 2, PRE, '', 'conteudo', 'é o total da compra, e não o troco: esquece a nota paga.'),
        C(H, nota - p, 2, PRE, '', 'formula', 'usa o preço de um quilo em vez do total da compra.'),
        C(H, nota - total * 2, 2, PRE, '', 'formula', 'desconta o total duas vezes.'),
        C(H, nota + total, 2, PRE, '', 'formula', 'soma o total em vez de subtrair.'),
        C(H, nota - kg, 2, PRE, '', 'unidade', 'subtrai a quantidade em quilos, que não é dinheiro.'),
        C(H, troco + p, 2, PRE, '', 'detalhe', 'soma o preço de um quilo ao troco certo.'),
        C(H, troco - p, 2, PRE, '', 'detalhe', 'desconta o preço de um quilo do troco certo.'),
        C(H, nota - total / 10, 2, PRE, '', 'unidade', 'divide o total por 10 por erro de vírgula.')
      ], 2)
    };
  } });

  /* 7. MMC em rondas: encontro de duas rondas no mesmo dia. */
  G.def({ id: 'mt1-mmc', mod: 'MT1', tag: 'MMC em rondas', dif: 'média', gera: function (r, H) {
    var par = H.pick([[6, 8], [4, 10], [9, 12], [8, 12], [10, 15], [12, 18], [6, 9], [15, 20]]);
    var a = par[0], b = par[1], d = mdc(a, b), l = a * b / d;
    var U = ' dias';
    return {
      cmd: 'Um recenseador faz rondas em dois setores. Ele visita o setor Norte a cada ' + H.fmt(a) + ' dias e o setor Sul a cada ' + H.fmt(b) + ' dias. No dia 1, ele visitou os dois setores. Depois de quantos dias ele volta a visitar os dois setores no mesmo dia?',
      certa: { v: l, ex: 'Correto: ' + H.fmt(l) + U + '. MMC(' + H.fmt(a) + ', ' + H.fmt(b) + ') = ' + H.fmt(l) + ' é o menor número de dias que é múltiplo dos dois ciclos.' },
      erradas: V([
        C(H, d, 0, '', U, 'conteudo', 'é o MDC, que mede o maior divisor comum, e não o próximo encontro.'),
        C(H, a, 0, '', U, 'detalhe', 'é só o ciclo do setor Norte; ignora o Sul.'),
        C(H, b, 0, '', U, 'detalhe', 'é só o ciclo do setor Sul; ignora o Norte.'),
        C(H, a + b, 0, '', U, 'formula', 'soma os dois ciclos em vez de achar o primeiro múltiplo comum.'),
        C(H, a * b, 0, '', U, 'formula', 'multiplica os ciclos; como têm divisor comum, o produto passa do primeiro encontro.'),
        C(H, l / 2, 0, '', U, 'detalhe', 'divide o encontro ao meio, como se ele voltasse antes do ciclo completo.'),
        C(H, l * 2, 0, '', U, 'exagero', 'pula um encontro e conta o segundo.')
      ], 0)
    };
  } });
})(typeof window !== 'undefined' ? window : globalThis);

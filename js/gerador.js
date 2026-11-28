/* Censo de Ouro: questões de conta com números novos (Treino → "Números novos" e o botão na aba Questões das estações de Matemática).
   Núcleo + registro. Os geradores ficam em js/ger/mt*.js e se registram com GERADOR.def(...).
   Contrato de um gerador (feito para o teste tests/geradores.test.mjs pegar o que estiver errado):
     GERADOR.def({ id:'mt4-ha', mod:'MT4', tag:'Hectare', dif:'média', gera(r,H){ ... return {
         cmd: 'enunciado em texto simples (sem HTML, sem ⟦ ⟧; os números já formatados com H.fmt/H.num)',
         certa:   { v: 3,   ex: 'Correto: ... (a explicação cita o valor da alternativa)' },
         erradas: [ { v: 30, ex: '30 ... (começa pelo valor da alternativa e mostra o erro que leva a ele)', trap: 'formula' }, ... 4 ou mais ],
         dec: 0, un: ' ha', pre: '' } } })
   - r() sorteia em [0,1): use SÓ r() e os ajudantes H (H.int(a,b), H.pick(lista), H.shuffle(lista), H.fmt(x,casas), H.num(x), H.brl(x));
     nada de Math.random: o id G2:<gerador>:<semente> reconstrói a mesma questão (o caderno de erros guarda só o id).
   - v é o valor numérico de cada alternativa; o texto da alternativa é pre + H.fmt(v,dec) + un (ou t:'3/8' se o valor for fração ou hora).
     Com t, informe também v para a ordem crescente.
   - o núcleo escolhe 4 erradas distintas entre as que você devolve (positivas, diferentes da certa e entre si no texto exibido),
     ordena as 5 do menor para o maior (como na prova) e põe a letra da certa onde cair.
   - trap: um de conteudo, formula, unidade, detalhe, oposto, exagero.
   window.GERADOR = { def, lista(), gerar(id, semente), porId('G2:id:semente'), daEstacao(mod) } */
(function (W) {
  'use strict';
  var DEFS = {}, ORDEM = [], LET = 'ABCDE';
  function RNG(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function fmt(x, d) { return Number(x).toLocaleString('pt-BR', { minimumFractionDigits: d || 0, maximumFractionDigits: d == null ? 2 : d }); }
  function ajudantes(r) {
    return {
      int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      pick: function (l) { return l[Math.floor(r() * l.length)]; },
      shuffle: function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; },
      fmt: fmt,
      num: function (x) { return fmt(x, 2); },
      brl: function (x) { return 'R$ ' + fmt(x, 2).replace(/^(-?[\d.]+)$/, function (m) { return m.indexOf(',') < 0 ? m + ',00' : m; }); }
    };
  }
  function def(d) { if (DEFS[d.id]) throw new Error('gerador repetido: ' + d.id); DEFS[d.id] = d; ORDEM.push(d.id); }
  function texto(o, q) { return o.t != null ? o.t : (q.pre || '') + fmt(o.v, q.dec) + (q.un || ''); }
  function monta(d, seed) {
    var r = RNG(seed), H = ajudantes(r), q = d.gera(r, H);
    /* O valor mostrado tem de ser o valor exato (sem arredondar escondido): senão a conta do aluno não bate com a alternativa. */
    var exato = function (v) { if (q.t != null) return true; var f = Math.pow(10, q.dec == null ? 2 : q.dec); return Math.abs(Math.round(v * f) / f - v) < 1e-9 * Math.max(1, Math.abs(v)); };
    if (q.certa.t == null && !exato(q.certa.v)) return null;
    var certa = { v: q.certa.v, t: texto(q.certa, q), ex: q.certa.ex, ok: true }, vistos = {}, vv = [certa.v];
    vistos[certa.t] = 1;
    var cand = [];
    H.shuffle(q.erradas).forEach(function (e) {
      var t = texto(e, q); if (!isFinite(e.v) || e.v <= 0 || vistos[t] || (e.t == null && !exato(e.v))) return;
      vistos[t] = 1; cand.push({ v: e.v, t: t, ex: e.ex, trap: e.trap || 'formula', ok: false });
    });
    var abaixo = cand.filter(function (o) { return o.v < certa.v; }), acima = cand.filter(function (o) { return o.v > certa.v; });
    if (abaixo.length + acima.length < 4) return null;
    /* A letra da certa é sorteada de A a E entre as posições viáveis (k erradas menores que ela). */
    var viaveis = []; for (var k = 0; k <= 4; k++) if (abaixo.length >= k && acima.length >= 4 - k) viaveis.push(k);
    if (!viaveis.length) return null;
    var alvo = Math.floor(r() * 5), kk = viaveis.indexOf(alvo) >= 0 ? alvo : viaveis[Math.floor(r() * viaveis.length)];
    var outras = abaixo.slice(0, kk).concat(acima.slice(0, 4 - kk));
    var todas = outras.concat([certa]).sort(function (a, b) { return a.v - b.v; });
    var ex = {}, traps = {}, ans = '';
    todas.forEach(function (o, i) { var L = LET[i]; ex[L] = o.ex; if (o.ok) ans = L; else traps[L] = o.trap; });
    return { id: 'G2:' + d.id + ':' + seed, vol: 'MT', mod: d.mod, n: 'nova', kind: 'gerada', tag: d.tag, base: [], cmd: q.cmd, alts: todas.map(function (o) { return o.t; }), ans: ans, ex: ex, traps: traps, dif: d.dif || 'média', ordem: true, src: 'Números novos: ' + d.tag };
  }
  function gerar(id, seed) {
    var d = DEFS[id]; if (!d) return null;
    for (var k = 0; k < 40; k++) { var s = (seed == null ? Math.floor(Math.random() * 1e9) : seed) + k * 7919; var q = monta(d, s); if (q) return q; if (seed != null && k === 0) { /* semente fixa: tenta as vizinhas de forma determinística */ } }
    return null;
  }
  W.GERADOR = {
    def: def,
    lista: function () { return ORDEM.map(function (id) { var d = DEFS[id]; return { id: id, mod: d.mod, tag: d.tag, dif: d.dif || 'média' }; }); },
    gerar: gerar,
    porId: function (id) { var m = /^G2:([^:]+):(\d+)$/.exec(String(id)); if (!m || !DEFS[m[1]]) return null; var q = monta(DEFS[m[1]], +m[2]); return q; },
    daEstacao: function (mod) { return ORDEM.filter(function (id) { return DEFS[id].mod === mod; }).map(function (id) { return { id: id, tag: DEFS[id].tag }; }); },
    _monta: function (id, seed) { return monta(DEFS[id], seed); },
    _defs: DEFS
  };
})(typeof window !== 'undefined' ? window : globalThis);

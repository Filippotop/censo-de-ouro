/* Teste dos geradores de números novos (js/gerador.js + js/ger/*.js): 300 sorteios por gerador. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {}, console }; ctx.globalThis = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
run('js/gerador.js');
const dir = path.join(ROOT, 'js', 'ger');
const SO = process.argv[2] ? process.argv[2].toLowerCase() + '.js' : null; /* node tests/geradores.test.mjs mt3: só js/ger/mt3.js */
const arqs = (fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort() : []).filter(f => !SO || f === SO);
for (const f of arqs) run('js/ger/' + f);
const G = ctx.window.GERADOR || ctx.GERADOR;
const erros = [];
const MODS = /^MT[1-6]$/;
const TRAPS = ['conteudo', 'formula', 'unidade', 'detalhe', 'oposto', 'exagero'];
const lista = G.lista();
const norm = s => String(s).replace(/(\d),(\d*?)0+(?!\d)/g, (m, a, b) => b ? a + ',' + b : a);
const num = t => parseFloat(String(t).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
for (const g of lista) {
  if (!MODS.test(g.mod)) erros.push(`${g.id}: mod inválido ${g.mod}`);
  const letras = {};
  let falhas = 0;
  for (let s = 1; s <= 300; s++) {
    const q = G.gerar(g.id, s * 104729);
    const ond = `${g.id} semente ${s * 104729}`;
    if (!q) { falhas++; if (falhas < 3) erros.push(`${ond}: não gerou questão válida`); continue; }
    const re = G.porId(q.id);
    if (!re || JSON.stringify(re) !== JSON.stringify(q)) { erros.push(`${ond}: porId não reconstrói a mesma questão`); break; }
    const todo = JSON.stringify([q.cmd, q.alts, q.ex]);
    if (/undefined|NaN|Infinity|\[object|null/.test(todo)) { erros.push(`${ond}: texto com undefined/NaN: ${todo.slice(0, 160)}`); break; }
    if (/⟦|⟧|<[a-z]|\\\\/.test(todo)) { erros.push(`${ond}: texto com marca de imagem, HTML ou LaTeX`); break; }
    if (q.alts.length !== 5 || new Set(q.alts).size !== 5) { erros.push(`${ond}: alternativas repetidas ou != 5: ${q.alts}`); break; }
    const ns = q.alts.map(num);
    if (ns.some(x => !isFinite(x))) { erros.push(`${ond}: alternativa não numérica ${q.alts}`); break; }
    for (let i = 1; i < 5; i++) if (!(ns[i] > ns[i - 1])) { erros.push(`${ond}: alternativas fora de ordem crescente: ${q.alts}`); i = 9; }
    if (!'ABCDE'.includes(q.ans)) { erros.push(`${ond}: ans inválido`); break; }
    letras[q.ans] = (letras[q.ans] || 0) + 1;
    'ABCDE'.split('').forEach((L, i) => {
      const e = q.ex[L];
      if (!e || e.length < 12) erros.push(`${ond}: explicação curta/ausente em ${L}`);
      else if (/\b(alternativa|letra)\s+[A-E]\b/i.test(e)) erros.push(`${ond}: explicação cita letra em ${L}: ${e}`);
      else if (!norm(e).includes(norm(q.alts[i].trim()))) erros.push(`${ond}: a explicação de ${L} não cita o valor da alternativa (${q.alts[i]}): ${e}`);
      if (L !== q.ans && !TRAPS.includes(q.traps[L])) erros.push(`${ond}: trap inválido em ${L}`);
      if (L === q.ans && !/^Corret/i.test(e)) erros.push(`${ond}: a explicação da certa deve começar com "Correto" ou "Correta"`);
      if (L !== q.ans && /^Corret/i.test(e)) erros.push(`${ond}: explicação de errada começa com "Correto"`);
    });
    if (q.cmd.length < 40) erros.push(`${ond}: enunciado curto demais`);
    if (erros.length > 40) break;
  }
  if (falhas > 15) erros.push(`${g.id}: ${falhas} de 300 sorteios sem 4 distratores válidos`);
  const usadas = Object.keys(letras).length;
  if (usadas < 3) erros.push(`${g.id}: a letra certa só cai em ${Object.keys(letras).join('')}`);
  if (erros.length > 40) break;
}
const porMod = {}; lista.forEach(g => porMod[g.mod] = (porMod[g.mod] || 0) + 1);
if (erros.length) { console.error('geradores: ' + erros.length + ' problema(s)\n' + erros.slice(0, 40).join('\n')); process.exit(1); }
console.log(`geradores OK: ${lista.length} tipos de conta (${Object.entries(porMod).map(([k, v]) => k + ' ' + v).join(', ')}), 300 sorteios cada`);

/* Constrói data/estacoes/<ID>.js a partir de conteudo/<ID>.json e valida o conteúdo.
   Uso: node tools/build-conteudo.mjs            (todas as estações em conteudo/)
        node tools/build-conteudo.mjs CT1 PT2    (só essas)
        node tools/build-conteudo.mjs --check    (só valida, não escreve)
   Formato: docs/FORMATO-CONTEUDO.md. Nunca edite data/estacoes/<ID>.js à mão. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'conteudo');
const OUT = path.join(ROOT, 'data', 'estacoes');
const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const TRAPS = ['oposto', 'unidade', 'formula', 'detalhe', 'exagero', 'conteudo'];
const LINHAS = { E: 'EL', X: 'MT', P: 'PT' };
const MIN = { E: { qs: 12, cartoes: 8, vf: 8, resumo: 4 }, X: { qs: 10, cartoes: 8, vf: 6, resumo: 4 }, P: { qs: 10, cartoes: 8, vf: 6, resumo: 4 } };
const args = process.argv.slice(2);
const SO_CHECA = args.includes('--check');
const ids = args.filter(a => !a.startsWith('--'));

const erros = [];
const err = (id, m) => erros.push(`${id}: ${m}`);
const txt = s => typeof s === 'string' && s.trim().length > 0;
const semTags = s => String(s).replace(/<[^>]*>/g, ' ');

/* Letra correta determinística e equilibrada: a ordem das alternativas é permutada (alts, ex e traps juntos) para que a certa
   caia na letra do ciclo. Por isso as explicações não podem citar letras (validado abaixo). */
const CICLO = [2, 0, 4, 1, 3, 4, 2, 0, 3, 1, 1, 3, 0, 4, 2, 3, 1, 2, 4, 0];
function permuta(q, alvo, de) {
  if (de === alvo) return q;
  const alts = q.alts.slice(), ex = {}, traps = {};
  const mov = (i) => (i === de ? alvo : i === alvo ? de : i);
  q.alts.forEach((a, i) => { alts[mov(i)] = a; });
  LETRAS.forEach((L, i) => { ex[LETRAS[mov(i)]] = q.ex[L]; });
  Object.entries(q.traps || {}).forEach(([L, t]) => { traps[LETRAS[mov(LETRAS.indexOf(L))]] = t; });
  return { ...q, alts, ex, traps, ans: LETRAS[alvo] };
}

/* Contas dos exemplos resolvidos (AGENTS.md: "toda conta de exemplo resolvido entra em contas e é recalculada por teste").
   Cada item de `contas` na estação: {"texto": trecho que aparece no html, "expr": aritmética pura (ou mdc(a,b), mmc(a,b)), "valor": número ou "a/b"}.
   O --check recalcula `expr`, compara com `valor` e confere que `texto` está no html. Em Matemática, todo
   <div class="box exemplo"> precisa conter o `texto` de ao menos uma conta registrada. */
const mdc = (a, b) => (b ? mdc(b, a % b) : a), mmc = (a, b) => (a / mdc(a, b)) * b;
const calcula = e => {
  if (typeof e !== 'string' || !/^[0-9+\-*/().,\s]+$/.test(e.replace(/\b(?:mdc|mmc)\(/g, '('))) return NaN; /* só números, + - * / ( ) e as funções mdc(a,b) e mmc(a,b) */
  try { return Function('mdc', 'mmc', '"use strict"; return (' + e + ')')(mdc, mmc); } catch { return NaN; }
};
const igual = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
const sem = s => String(s).replace(/\s+/g, ' ').trim();
function validaContas(c, id) {
  if (c.contas !== undefined && !Array.isArray(c.contas)) return err(id, 'contas deve ser uma lista');
  const lista = c.contas || [], html = sem(c.html || ''), plano = sem(semTags(c.html || ''));
  lista.forEach((k, i) => {
    const w = `contas[${i}]`;
    if (!k || !txt(k.texto) || !txt(k.expr) || !(typeof k.valor === 'number' || (typeof k.valor === 'string' && txt(k.valor)))) return err(id, `${w}: precisa de texto, expr e valor`);
    const v = calcula(k.expr), esperado = typeof k.valor === 'number' ? k.valor : calcula(k.valor);
    if (!igual(v, esperado)) err(id, `${w}: "${k.expr}" dá ${v}, e o texto registra ${k.valor}`);
    if (!html.includes(sem(k.texto)) && !plano.includes(sem(k.texto))) err(id, `${w}: o trecho "${k.texto}" não aparece no html da estação`);
  });
  if (c.line === 'X') {
    const caixas = [...(c.html || '').matchAll(/<div class="box exemplo">([\s\S]*?)<\/div>/g)].map(m => sem(m[1]));
    caixas.forEach((b, i) => { if (!lista.some(k => txt(k && k.texto) && (b.includes(sem(k.texto)) || sem(semTags(b)).includes(sem(k.texto))))) err(id, `exemplo ${i + 1} ("${sem(semTags(b)).slice(0, 50)}…") sem conta registrada em contas`); });
  }
}

function valida(c, id) {
  const L = c.line;
  if (!LINHAS[L]) return err(id, `line deve ser E, X ou P (veio ${c.line})`);
  if (c.vol !== LINHAS[L]) err(id, `vol deve ser ${LINHAS[L]} para line ${L}`);
  if (!/^[A-Z]{2}\d$/.test(c.id)) err(id, 'id deve ser duas letras e um dígito (CT1, PT2, MT3)');
  ['title', 'itens', 'note', 'html'].forEach(k => { if (!txt(c[k])) err(id, `campo ${k} vazio`); });
  if (!['A', 'B', 'C'].includes(c.faixa)) err(id, 'faixa deve ser A, B ou C');
  if (/<script|<iframe|javascript:|onerror=|onclick=/i.test(c.html || '')) err(id, 'html com script ou evento');
  if ((semTags(c.html || '').match(/\S+/g) || []).length < 250) err(id, 'html curto demais (mínimo 250 palavras)');
  validaContas(c, id);
  const m = MIN[L];
  if (!Array.isArray(c.resumo) || c.resumo.length < m.resumo || c.resumo.some(r => !Array.isArray(r) || r.length !== 2 || !txt(r[0]) || !txt(r[1]))) err(id, `resumo: ao menos ${m.resumo} pares [título, html]`);
  if (!Array.isArray(c.cartoes) || c.cartoes.length < m.cartoes || c.cartoes.some(x => !txt(x.q) || !txt(x.a))) err(id, `cartoes: ao menos ${m.cartoes} com q e a`);
  if (!Array.isArray(c.vf) || c.vf.length < m.vf || c.vf.some(x => !txt(x.s) || typeof x.v !== 'boolean' || !txt(x.why))) err(id, `vf: ao menos ${m.vf} com s, v (booleano) e why`);
  if (Array.isArray(c.vf)) {
    const vv = c.vf.filter(x => x.v).length;
    if (c.vf.length >= 4 && (vv === 0 || vv === c.vf.length)) err(id, 'vf: precisa ter verdadeiras e falsas');
  }
  if (!Array.isArray(c.qs) || c.qs.length < m.qs) return err(id, `qs: ao menos ${m.qs} questões`);
  const vistos = new Set();
  c.qs.forEach((q, i) => {
    const w = `${id} questão ${i + 1}`;
    if (!txt(q.cmd) || !txt(q.tag)) err(w, 'cmd e tag obrigatórios');
    if (!Array.isArray(q.alts) || q.alts.length !== 5 || q.alts.some(a => !txt(a))) return err(w, 'exatamente 5 alternativas não vazias');
    if (new Set(q.alts.map(a => semTags(a).trim().toLowerCase())).size !== 5) err(w, 'alternativas repetidas');
    if (!LETRAS.includes(q.ans)) err(w, 'ans deve ser A a E');
    if (q.dif !== undefined && !['fácil', 'média', 'difícil'].includes(q.dif)) err(w, 'dif deve ser fácil, média ou difícil');
    if (q.base !== undefined && (!Array.isArray(q.base) || q.base.some(b => !txt(b)))) err(w, 'base deve ser uma lista de parágrafos (texto-base)');
    if (q.ordem !== undefined && q.ordem !== true) err(w, 'ordem, se existir, deve ser true (alternativas em ordem natural, sem permutar)');
    if (!q.ex || LETRAS.some(k => !txt(q.ex[k]))) err(w, 'ex precisa de explicação para as 5 alternativas');
    else if (LETRAS.some(k => /\b(alternativas?|letras?|itens?)\s+[A-E]\b/i.test(q.ex[k]) || /\b(a|b|c|d|e)\)\s/i.test(q.ex[k]))) err(w, 'explicação cita letra de alternativa (a ordem é permutada)');
    LETRAS.forEach(k => { if (k !== q.ans && !(q.traps && TRAPS.includes(q.traps[k]))) err(w, `traps.${k} deve ser um de ${TRAPS.join('/')}`); });
    if (L === 'E' && !txt(q.src)) err(w, 'src (página da apostila, ex.: "apostila p. 12") é obrigatório em Conhecimentos Técnicos');
    const k = semTags(q.cmd).trim().toLowerCase();
    if (vistos.has(k)) err(w, 'enunciado repetido'); vistos.add(k);
    if (/todas as anteriores|nenhuma das anteriores/i.test(q.alts.join(' '))) err(w, 'sem "todas/nenhuma das anteriores"');
    if (/\bnão\b[^.?]*\?\s*$/i.test(semTags(q.cmd)) && !/<b>|<strong>|NÃO|EXCETO/.test(q.cmd)) { /* aviso brando: negativa sem destaque */ }
  });
}

function monta(c) {
  const mod = c.id;
  const qs = c.qs.map((q, i) => {
    const alvo = CICLO[(c.id.charCodeAt(0) + c.id.charCodeAt(1) + c.id.charCodeAt(2) + i) % CICLO.length];
    const p = q.ordem ? { ...q } : permuta(q, alvo, LETRAS.indexOf(q.ans));
    return { id: `${mod}-q${i + 1}`, n: i + 1, vol: c.vol, mod, tag: p.tag, dif: p.dif || 'média', base: p.base || [], cmd: p.cmd, alts: p.alts, ans: p.ans, ex: p.ex, traps: p.traps, ...(p.src ? { src: p.src } : {}) };
  });
  const m = { id: mod, vol: c.vol, line: c.line, title: c.title, itens: c.itens, faixa: c.faixa, peso2023: 0, note: c.note, html: c.html, resumo: c.resumo, formulas: c.formulas || [], qs: qs.map(q => q.id), contas: (c.contas || []).map(k => ({ expr: k.expr, valor: k.valor, onde: k.texto })), cartoes: [] };
  const cards = c.cartoes.map((x, i) => ({ id: `${mod}-c${i + 1}`, vol: c.vol, q: x.q, a: x.a }));
  const vf = c.vf.map((x, i) => ({ id: `vf-${mod}-${i + 1}`, mod, s: x.s, v: x.v, why: x.why }));
  return `/* ${mod} · ${c.title}\n   Gerado por tools/build-conteudo.mjs a partir de conteudo/${mod}.json. Não edite à mão: mude o JSON e gere de novo. */\n(function (D) {\n  var m = ${JSON.stringify(m)};\n  var i = D.modules.findIndex(function (x) { return x.id === m.id; });\n  if (i >= 0) D.modules[i] = m; else D.modules.push(m);\n  var qs = ${JSON.stringify(qs)};\n  D.questions = D.questions.filter(function (q) { return qs.every(function (n) { return n.id !== q.id; }); }).concat(qs);\n  D.cards = D.cards.filter(function (c) { return c.id.indexOf(m.id + '-c') !== 0; }).concat(${JSON.stringify(cards)});\n  D.vf = D.vf.filter(function (v) { return v.mod !== m.id; }).concat(${JSON.stringify(vf)});\n})(window.DATA);\n`;
}

const arquivos = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => /^[A-Z]{2}\d\.json$/.test(f)) : [];
const alvo = ids.length ? arquivos.filter(f => ids.includes(f.replace('.json', ''))) : arquivos;
if (ids.length && alvo.length !== ids.length) { console.error('estação não encontrada em conteudo/: ' + ids.filter(i => !arquivos.includes(i + '.json')).join(', ')); process.exit(2); }
const feitos = [];
for (const f of alvo) {
  const id = f.replace('.json', '');
  let c;
  try { c = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { err(id, 'JSON inválido: ' + e.message); continue; }
  const xdir = path.join(DIR, 'extra');
  const xfs = fs.existsSync(xdir) ? fs.readdirSync(xdir).filter(f => f === id + '.extra.json' || (f.startsWith(id + '.') && f.endsWith('.extra.json'))).sort() : [];
  let xerr = false;
  (c.qs || []).forEach(q => { if (q.dif === undefined) q.dif = 'fácil'; });
  for (const f of xfs) { try { const x = JSON.parse(fs.readFileSync(path.join(xdir, f), 'utf8'));
    /* dificuldade: extras comuns vêm em ordem crescente (4 fáceis, 5 médias, o resto difíceis); arquivos .dificil. são difíceis por padrão */
    (x.qs || []).forEach((q, i) => { if (q.dif === undefined) q.dif = f.includes('.dificil.') ? 'difícil' : (i < 4 ? 'fácil' : i < 9 ? 'média' : 'difícil'); });
    c.qs = (c.qs || []).concat(x.qs || []); c.cartoes = (c.cartoes || []).concat(x.cartoes || []); c.vf = (c.vf || []).concat(x.vf || []); } catch (e) { err(id, f + ' inválido: ' + e.message); xerr = true; } }
  if (xerr) continue;
  if (c.id !== id) err(id, `o campo id (${c.id}) difere do nome do arquivo`);
  const antes = erros.length;
  valida(c, id);
  if (erros.length === antes && !SO_CHECA) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, id + '.js'), monta(c)); feitos.push(`${id} (${c.qs.length} q)`); }
  else if (erros.length === antes) feitos.push(`${id} ok (${c.qs.length} q)`);
}
if (erros.length) { console.error(`FALHOU (${erros.length}):\n- ` + erros.join('\n- ')); process.exit(1); }
console.log(`conteúdo OK: ${feitos.join(', ') || 'nenhuma estação ainda'}`);

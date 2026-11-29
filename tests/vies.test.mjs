/* Vícios de gabarito que deixam o aluno acertar sem saber (revisão de professor, 28/11/2026).
   Lê conteudo/*.json + conteudo/extra/*.json (a fonte; o app embaralha as alternativas das questões sem "ordem").
   Regras (CT e PT; MT tem alternativas numéricas em ordem crescente e fica de fora):
   1. Tamanho da certa sem pista nos DOIS sentidos: a mais longa e a mais curta, cada uma entre 10% e 30% por área e <= 40% por estação (acaso = 20%). Corrigir só um lado cria a pista inversa.
   2. Palavras absolutas (sempre, nunca, somente, apenas...) nas erradas: <= 8% das alternativas erradas por área
      (e nunca mais frequentes nas erradas do que nas certas + 4 pontos: não pode virar pista de "elimine o absoluto").
   3. Cada estação precisa de >= 3 questões fáceis e >= 4 médias (a rampa fácil -> difícil precisa de degrau de entrada).
   4. Questão com texto-base ("base"): o enunciado tem de citar entre aspas um trecho que está no texto OU mandar ler o texto; e >= 50% das questões de PT têm texto-base.
   Uso: node tests/vies.test.mjs [--relatorio] */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strip = s => String(s).replace(/<[^>]+>/g, ' ').replace(/[⟦⟧]/g, '').replace(/\\[a-z]+/g, ' ').replace(/\s+/g, ' ').trim();
const ABS = /\b(sempre|nunca|somente|apenas|qualquer|todos|todas|nenhum[a]?|exclusivamente|sem exceç\w+|jamais|unicamente|em hipótese alguma|obrigatoriamente|necessariamente)\b/i;
const est = {};
for (const f of fs.readdirSync(path.join(ROOT, 'conteudo')).filter(f => /^[CPM]T\d\.json$/.test(f))) {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'conteudo', f), 'utf8'));
  let qs = d.qs.map((q, k) => Object.defineProperty(q, '_o', { value: `conteudo/${f} pos ${k}`, enumerable: false }));
  const dx = path.join(ROOT, 'conteudo', 'extra');
  for (const g of fs.readdirSync(dx).filter(g => g.startsWith(d.id + '.') && g.endsWith('.json'))) {
    const e = JSON.parse(fs.readFileSync(path.join(dx, g), 'utf8')); qs = qs.concat((Array.isArray(e) ? e : e.qs || []).map((q, k) => Object.defineProperty(q, '_o', { value: `conteudo/extra/${g} pos ${k}`, enumerable: false })));
  }
  est[d.id] = qs;
}
const idx = q => 'ABCDE'.indexOf(q.ans);
const texto = q => q.alts.length === 5 && Math.max(...q.alts.map(a => strip(a).length)) >= 30; // afirmativas "somente I" ficam de fora
const erros = [], rel = [], foraLista = [];
for (const area of ['CT', 'PT']) {
  let n = 0, longa = 0, curta = 0, fora = 0, nErr = 0, absErr = 0, nCer = 0, absCer = 0;
  for (const [id, qs] of Object.entries(est)) {
    if (!id.startsWith(area)) continue;
    let ne = 0, le = 0, sh = 0;
    for (const q of qs) {
      if (!texto(q)) continue;
      const L = q.alts.map(a => strip(a).length), i = idx(q);
      { const med = (L.reduce((x, y) => x + y, 0) - L[i]) / 4, r = L[i] / med; if (r > 1.4 || r < 0.65) { fora++; foraLista.push(`${id} | ${q._o} | certa=${L[i]} car., média das erradas=${Math.round(med)}`); } }
      ne++; if (L.every((x, j) => j === i || x < L[i])) le++; if (L.every((x, j) => j === i || x > L[i])) sh++; /* extremo ESTRITO: empate não conta */
      q.alts.forEach((a, j) => { if (j === i) { nCer++; absCer += ABS.test(strip(a)) ? 1 : 0; } else { nErr++; absErr += ABS.test(strip(a)) ? 1 : 0; } });
    }
    n += ne; longa += le; curta += sh;
    const p = ne ? Math.round(100 * le / ne) : 0, ps = ne ? Math.round(100 * sh / ne) : 0; rel.push(`${id}: certa mais longa ${le}/${ne} = ${p}%, mais curta ${ps}%`);
    if (p > 40) erros.push(`${id}: a certa é a mais longa em ${p}% (limite 40%)`);
    if (ps > 40) erros.push(`${id}: a certa é a mais curta em ${ps}% (limite 40%)`);
  }
  const pl = Math.round(100 * longa / n), pcurta = Math.round(100 * curta / n), pe = +(100 * absErr / nErr).toFixed(1), pc = +(100 * absCer / nCer).toFixed(1);
  const pf = +(100 * fora / n).toFixed(1); rel.push(`== ${area}: certa fora de 0,65x a 1,4x da média das erradas em ${pf}% (limite 6%)`);
  if (pf > 6) erros.push(`${area}: a certa tem tamanho muito diferente do das erradas em ${pf}% das questões (limite 6%): ${foraLista.filter(x => x.startsWith(area)).slice(0, 6).join('; ')}`);
  rel.push(`== ${area}: certa mais longa ${pl}% e mais curta ${pcurta}% (cada uma entre 10% e 30%; acaso 20%); absolutos nas erradas ${pe}% (limite 8%), nas certas ${pc}%`);
  if (pl > 30) erros.push(`${area}: a certa é a mais longa em ${pl}% das questões (limite 30%; acaso 20%)`);
  if (pl < 10) erros.push(`${area}: a certa é a mais longa em só ${pl}% (mínimo 10%): "descarte a mais longa" virou pista`);
  if (pcurta > 30) erros.push(`${area}: a certa é a mais curta em ${pcurta}% (máximo 30%): "escolha a mais curta" virou pista`);
  if (pcurta < 10) erros.push(`${area}: a certa é a mais curta em só ${pcurta}% (mínimo 10%): "descarte a mais curta" virou pista`);
  if (pe > 8) erros.push(`${area}: palavras absolutas em ${pe}% das alternativas erradas (limite 8%)`);
  if (pe > pc + 4) erros.push(`${area}: absolutos mais comuns nas erradas (${pe}%) que nas certas (${pc}%): vira pista`);
}
const dif = {};
for (const [id, qs] of Object.entries(est)) {
  const c = { 'fácil': 0, 'média': 0, 'difícil': 0 };
  qs.forEach(q => { c[q.dif || 'fácil']++; });
  dif[id] = c;
  if (c['fácil'] < 3) erros.push(`${id}: só ${c['fácil']} questão(ões) fácil(eis) (mínimo 3)`);
  if (c['média'] < 4) erros.push(`${id}: só ${c['média']} média(s) (mínimo 4)`);
}
// Texto-base (a prova real de 2017 tem 100% das questões de Português ancoradas em texto, até as de gramática: citam um trecho).
// Regra: questão com "base" precisa citar entre aspas, no enunciado, um trecho (>= 12 caracteres) que está NO texto-base,
// ou mandar ler o texto ("texto", "parágrafo", "autor"). Texto-base que a pergunta não usa é decorativo = erro.
const norm = t => strip(t).toLowerCase().replace(/[“”"«»‘’']/g, '"').replace(/\s+/g, ' ');
const aspas = t => [...String(t).matchAll(/[“"«]([^”"»]{12,}?)[”"»]/g)].map(m => norm(m[1]));
let comBase = 0, totalPT = 0;
for (const [id, qs] of Object.entries(est)) {
  if (!id.startsWith('PT')) continue;
  qs.forEach((q, n) => {
    totalPT++;
    if (!q.base || !q.base.length) return;
    comBase++;
    const corpo = norm(q.base.join(' '));
    const cita = aspas(q.cmd).some(a => corpo.includes(a.replace(/\.\.\.|…/g, '').trim()));
    const manda = /\b(texto|parágrafo|autor|autora)\b/i.test(strip(q.cmd));
    if (!cita && !manda) erros.push(`${id} q${n + 1}: texto-base decorativo (o enunciado não cita trecho do texto nem manda ler o texto)`);
  });
}
const pb = Math.round(100 * comBase / totalPT);
rel.push(`== PT: ${comBase}/${totalPT} = ${pb}% das questões ancoradas em texto-base (mínimo 50%)`);
if (pb < 50) erros.push(`PT: só ${pb}% das questões têm texto-base (mínimo 50%; a prova real tem quase 100%)`);
if (process.argv.includes('--relatorio')) { console.log(rel.join('\n')); console.log('TAMANHO FORA DA FAIXA:\n' + foraLista.join('\n')); console.log(JSON.stringify(dif)); }
if (erros.length) { console.error('vícios de gabarito: ' + erros.length + ' problema(s)\n' + erros.slice(0, 40).join('\n') + (erros.length > 40 ? '\n... +' + (erros.length - 40) : '')); process.exit(1); }
console.log('vícios OK: certa não é a mais longa, sem absolutos como pista, degrau fácil/médio/difícil em cada estação, texto-base útil');

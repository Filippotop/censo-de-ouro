/* Revisão de hoje (js/revisao.js) e plano com início em 07/12. Uso: CHROMIUM=... node tests/revisao.mjs */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const CHROME = process.env.CHROMIUM || process.env.CHROME;
if (!CHROME) { console.error('defina CHROMIUM com o caminho do Chrome'); process.exit(2); }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${server.address().port}/`;

const falhas = [];
const falha = m => { falhas.push(m); };
const browser = await chromium.launch({ executablePath: CHROME });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' })).newPage();
page.on('pageerror', e => falha('erro de página: ' + String(e.message).slice(0, 160)));
page.on('console', m => { if (m.type() === 'error') falha('console: ' + m.text().slice(0, 160)); });
await page.goto(URL_); await page.waitForTimeout(500);

/* nada vencido: o bloco não aparece */
await page.evaluate(() => { S.cards = {}; S.ans = {}; S.marks = {}; S.redo = {}; localStorage.removeItem('cdo-grifos'); localStorage.removeItem('cdo-recall'); render(); });
await page.waitForTimeout(300);
if (await page.$('.rv-hoje')) falha('bloco apareceu sem nada para revisar');

/* semeia: 5 cartões vencidos, 2 erros, 1 marcada, 1 grifo e 1 seção vencidos; só estes 5 tipos contam */
const n = await page.evaluate(() => {
  DATA.cards.slice(0, 5).forEach(c => { S.cards[c.id] = { box: 1, due: 20000101 }; });
  const m = M['CT1']; m.qs.slice(0, 2).forEach(q => { S.ans[q] = { ok: false, first: 'A', t: Date.now() }; }); S.marks[m.qs[2]] = true;
  localStorage.setItem('cdo-grifos', JSON.stringify({ CT1: [{ id: 'a', q: 'x', due: 1 }] }));
  localStorage.setItem('cdo-recall', JSON.stringify({ 'CT1|0': { mod: 'CT1', i: 0, due: 1 } }));
  save(); render(); return revisaoHoje.counts();
});
await page.waitForTimeout(400);
if (JSON.stringify(n) !== JSON.stringify({ cartoes: 5, erros: 2, marcadas: 1, grifos: 1, secoes: 1 })) falha('contagem: ' + JSON.stringify(n));
if (!(await page.$('.rv-hoje'))) falha('bloco não apareceu');
if (await page.$('.gr-due')) falha('aviso antigo .gr-due continua');
const chips = await page.$$eval('.rv-chip', c => c.length); if (chips !== 5) falha('chips: ' + chips);

/* o botão de seções abre a estação da seção vencida (antes dizia "nenhum grifo") */
await page.click('.rv-chip[data-rv=secoes]'); await page.waitForTimeout(400);
const v = await page.evaluate(() => ({ view: document.body.dataset.view, id: param && param.id }));
if (v.view !== 'mod' || v.id !== 'CT1') falha('botão de seções: ' + JSON.stringify(v));

/* sem laço: parada na Início, o DOM do bloco não muda */
await page.evaluate(() => go('linhas')); await page.waitForTimeout(400);
const mut = await page.evaluate(() => new Promise(r => { let k = 0; const o = new MutationObserver(l => { k += l.length; }); o.observe(document.getElementById('app'), { childList: true, subtree: true, attributes: true }); setTimeout(() => { o.disconnect(); r(k); }, 1500); }));
if (mut > 5) falha('DOM da Início mudou ' + mut + ' vezes parado (laço?)');

/* plano: pausa até 06/12, primeira passada a partir de 07/12, 19 estações uma vez cada na fase 1 */
const pl = await page.evaluate(() => { const f = d => (DATA.plan.find(p => p.d === d) || {}).fase; const ids = DATA.plan.filter(p => /fase 1/.test(p.fase)).flatMap(p => p.tasks.filter(t => t.k === 'mod').map(t => t.a));
  return { a: f('2026-12-05'), b: f('2026-12-06'), c: f('2026-12-07'), d: f('2027-01-30'), u: new Set(ids).size, n: ids.length, dias: DATA.plan.length }; });
if (!/^pausa/.test(pl.a) || !/^pausa/.test(pl.b) || !/fase 1/.test(pl.c) || !/fase 4/.test(pl.d)) falha('fases do plano: ' + JSON.stringify(pl));
if (pl.u !== 19 || pl.n !== 19) falha('estações na fase 1: ' + JSON.stringify(pl));

await browser.close(); server.close();
if (falhas.length) { console.error('FALHOU (' + falhas.length + '):' + String.fromCharCode(10) + '- ' + [...new Set(falhas)].join(String.fromCharCode(10) + '- ')); process.exit(1); }
console.log('revisão OK: contagem, bloco, botão de seções, sem laço e plano com início em 07/12.');

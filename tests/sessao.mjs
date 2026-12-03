/* Sessão curta e questões estranhas no Chrome real. Uso: CHROMIUM=... node tests/sessao.mjs */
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
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
const page = await ctx.newPage();
page.on('pageerror', e => falha('erro de página: ' + String(e.message).slice(0, 160)));
page.on('console', m => { if (m.type() === 'error') falha('console: ' + m.text().slice(0, 160)); });
await page.goto(URL_); await page.waitForTimeout(500);
await page.evaluate(() => { localStorage.removeItem('cdo-flags'); localStorage.removeItem('cdo-sessoes'); go('treino'); });
await page.waitForTimeout(300);
if (!(await page.$('#sgo'))) falha('Treino não abre na Sessão curta');
await page.evaluate(() => document.getElementById('sgo').click()); await page.waitForTimeout(200);
const ids = await page.evaluate(() => param.sess.ids);
if (!(await page.$eval('#sesq .alt', e => e.getBoundingClientRect().height > 0).catch(() => false))) falha('a questão da sessão não está visível (id duplicado?)');
if (ids.length !== 12 || new Set(ids).size !== 12) falha('sessão deve ter 12 questões distintas, veio ' + ids.length);
const vols = await page.evaluate(() => param.sess.ids.map(id => Q[id].vol));
if (vols.filter(v => v === 'MT').length < 3 || vols.filter(v => v === 'PT').length < 3) falha('sessão sem 3 de MT e 3 de PT');
for (let i = 0; i < 12; i++) {
  for (let t = 0; t < 2; t++) { await page.evaluate(() => { const b = document.querySelector('#sesq .alt:not(:disabled)'); if (b && document.getElementById('sn').hidden) b.click(); }); await page.waitForTimeout(80); }
  if (await page.$eval('#sn', e => e.hidden)) falha('botão Próxima não apareceu na questão ' + (i + 1));
  if (i === 2) { await page.evaluate(() => document.querySelector('#sesq .fl').click()); await page.waitForTimeout(100); }
  await page.evaluate(() => document.getElementById('snx').click()); await page.waitForTimeout(120);
}
const fim = await page.evaluate(() => document.getElementById('app').innerText);
if (!/SESSÃO CONCLUÍDA/i.test(fim)) falha('sessão não terminou');
if (await page.evaluate(() => JSON.parse(localStorage.getItem('cdo-sessoes') || '{}')[isoToday()]) !== 1) falha('sessão do dia não foi contada');
const flags = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('cdo-flags') || '{}')));
if (flags.length !== 1) falha('marca estranha não gravou');
await page.evaluate(() => { param.s = 'estranhas'; vTreino(); }); await page.waitForTimeout(200);
if (!(await page.$('#fcp'))) falha('lista de estranhas sem botão copiar');
await page.evaluate(() => document.querySelector('.rm').click()); await page.waitForTimeout(200);
if (await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('cdo-flags') || '{}')).length) !== 0) falha('tirar a marca não funcionou');
const chavesS = await page.evaluate(() => 'flags' in S);
if (chavesS) falha('flags não devem ir para o S (sincronização)');
await browser.close(); server.close();
if (falhas.length) { console.error('sessão FALHOU: ' + falhas.join(' | ')); process.exit(1); }
console.log('sessão OK: 12 questões com 3+ de MT e 3+ de PT, fim garantido, contagem do dia, marca estranha gravar, listar e tirar.');

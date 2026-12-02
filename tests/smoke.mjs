/* Teste no navegador (Chrome real, 390×844): o app abre sem erro, todas as abas e as estações abrem, uma questão pode ser
   respondida, e nenhum texto de outra matéria aparece. Uso: CHROMIUM="C:/Program Files/Google/Chrome/Application/chrome.exe" node tests/smoke.mjs */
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
const PROIBIDO = /Elétrica|Eletrica|Transpetro|NR-10|prova de 2023|em 2023|Humanas|ENEM|50%[^"']{0,40}(bloco|corte)|7\.1\.4\.3/i;

const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
const page = await ctx.newPage();
page.on('pageerror', e => falha('erro de página: ' + String(e.stack || e.message).split('\n').slice(0, 3).join(' | ')));
page.on('console', m => { if (m.type() === 'error') falha('console: ' + m.text().slice(0, 160)); });
page.on('requestfailed', r => falha('requisição falhou: ' + r.url()));
page.on('response', r => { if (r.status() >= 400) falha(`HTTP ${r.status()}: ${r.url()}`); });

await page.goto(URL_); await page.waitForTimeout(600);
const meta = await page.evaluate(() => ({ mods: DATA.modules.map(m => m.id), nq: DATA.questions.length, nc: DATA.cards.length, nv: DATA.vf.length }));
console.log('estações:', meta.mods.join(' '), '| questões', meta.nq, '| cartões', meta.nc, '| V/F', meta.nv);
if (!meta.mods.length) falha('nenhuma estação carregada');

const tabs = await page.$$eval('#tabs button', bs => bs.map(b => b.dataset.v));
for (const t of tabs) {
  await page.click(`#tabs button[data-v="${t}"]`); await page.waitForTimeout(250);
  const txt = await page.evaluate(() => document.body.innerText);
  const m = txt.match(PROIBIDO); if (m) falha(`aba ${t}: texto de outra prova: "${m[0]}"`);
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (sw[0] > sw[1] + 1) falha(`aba ${t}: rolagem horizontal (${sw[0]} > ${sw[1]})`);
}
for (const id of meta.mods) {
  await page.evaluate(i => { location.hash = ''; go('mod', { id: i, tab: 'teoria' }); }, id); await page.waitForTimeout(200);
  const txt = await page.evaluate(() => document.body.innerText);
  if (txt.length < 800) falha(`estação ${id}: página quase vazia`);
  const m = txt.match(PROIBIDO); if (m) falha(`estação ${id}: texto de outra prova: "${m[0]}"`);
}
/* responde uma questão do treino e confere o feedback */
if (meta.nq) {
  const q = await page.evaluate(() => DATA.questions[0].id);
  await page.evaluate(id => go('mod', { id: DATA.questions.find(x => x.id === id).mod, tab: 'q' }), q); await page.waitForTimeout(300);
  const alts = await page.$$('.alt'); if (!alts.length) falha('aba Questões sem alternativas');
  else { let ex = null; for (let k = 0; k < 3 && !ex; k++) { const a = (await page.$$('.alt'))[k]; if (!a) break; await a.click(); await page.waitForTimeout(250); ex = await page.$('.ex'); } if (!ex) falha('sem explicação depois de responder'); }
}
/* Regras do edital 03/2026: proporção do simulado, veredito, jogo "Entra no Censo?" e checklist. */
const cotas = await page.evaluate(() => [10, 15, 20, 30, 60].map(n => { const r = { n, CT: 0, PT: 0, MT: 0 }; simCotas(DATA.questions.slice(), n, 'tudo').forEach(([id, k]) => r[id.slice(0, 2)] += k); return r; }));
const esperado = { 10: [5, 2, 3], 15: [8, 3, 4], 20: [10, 5, 5], 30: [15, 7, 8], 60: [30, 15, 15] };
for (const c of cotas) if (String([c.CT, c.PT, c.MT]) !== String(esperado[c.n])) falha(`simulado de ${c.n}: CT/PT/MT ${c.CT}/${c.PT}/${c.MT}, esperado ${esperado[c.n].join('/')}`);
for (const n of [30, 60]) { const k = await page.evaluate(n => simCotas(DATA.questions.slice(), n, 'tudo').length, n); if (k !== 19) falha(`simulado de ${n} cobre só ${k} estações`); }
await page.evaluate(() => endGame('censo', 0, '', [stationBtn('CT7')]));
await page.click('[data-go="CT7"]');
if (await page.evaluate(() => document.body.dataset.view) !== 'mod') falha('botão de estação no fim do jogo não abre a estação');
await page.evaluate(() => { SIM = null; S.simcfg = { n: 60, foco: 'tudo', nivel: 'misto' }; go('treino', { s: 'sim' }); });
await page.click('#start');
const sim = await page.evaluate(() => { const r = { n: SIM.qs.length, min: SIM.limit / 60000 }; simFinish(); r.ver = document.querySelector('#simver')?.textContent || ''; return r; });
if (sim.n !== 60 || sim.min !== 240) falha(`simulado completo: ${sim.n} questões em ${sim.min} min`);
if (!/Abaixo do critério/.test(sim.ver)) falha('simulado em branco sem veredito de eliminação: ' + sim.ver);
await page.evaluate(() => go('game', { g: 'censo' }));
await page.click('#rd button.opt');
if (!/apostila p\. \d+/.test(await page.innerText('#rd'))) falha('jogo Entra no Censo sem a regra na resposta');
const sem = await page.evaluate(() => { const d = window.daysLeft; window.daysLeft = () => 3; go('linhas'); const t = document.querySelector('.tmin')?.innerText || ''; window.daysLeft = d; return t; });
if (!/26\/01/.test(sem) || /01\/12|8\.18/.test(sem)) falha('checklist da semana da prova com regra de outro edital: ' + sem.slice(0, 120));

await browser.close(); server.close();
if (falhas.length) { console.error(`FALHOU (${falhas.length}):\n- ` + [...new Set(falhas)].join('\n- ')); process.exit(1); }
console.log(`smoke OK: ${tabs.length} abas, ${meta.mods.length} estações, sem erros de console nem texto de outra prova.`);

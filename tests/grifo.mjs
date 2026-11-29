/* Estudo ativo (js/grifo.js) no Chrome real, 1280×900: sublinhar, persistir, limite de tamanho, testar de memória, revisão
   e apagar; o texto da teoria não pode mudar. Uso: CHROMIUM="C:/Program Files/Google/Chrome/Application/chrome.exe" node tests/grifo.mjs */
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
const abrir = async () => { await page.evaluate(() => go('mod', { id: 'CT1', tab: 'teoria' })); await page.waitForTimeout(300); };
await abrir();
const original = await page.evaluate(() => { const c = document.getElementById('prose').cloneNode(true); c.querySelectorAll('.gr-head,.gr-recall').forEach(e => e.remove()); return c.textContent; });
if (!(await page.$('.gr-head'))) falha('faixa Estudo ativo não apareceu');
const secoes = await page.$$eval('section.block', s => s.length), barras = await page.$$eval('.gr-recall', s => s.length);
if (secoes !== barras) falha(`seções ${secoes} ≠ botões de teste ${barras}`);

/* sublinhar: selecionar um trecho e tocar em Sublinhar; o texto da teoria não muda */
const sel = () => page.evaluate(() => { const p = [...document.querySelectorAll('#prose section p')][1], n = [...p.childNodes].find(x => x.nodeType === 3 && x.data.length > 60);
  const r = document.createRange(); r.setStart(n, 5); r.setEnd(n, 30); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return n.data.slice(5, 30); });
const q = await sel(); await page.waitForTimeout(300);
if (await page.$eval('.gr-bar', b => b.hidden)) falha('barra Sublinhar não apareceu com texto selecionado');
await page.click('.gr-bar [data-a=add]'); await page.waitForTimeout(150);
const marcado = await page.$$eval('#prose u.gr', us => us.map(u => u.textContent).join(''));
if (marcado !== q) falha(`grifo "${marcado}" ≠ seleção "${q}"`);
const depois = await page.evaluate(() => { const c = document.getElementById('prose').cloneNode(true); c.querySelectorAll('.gr-head,.gr-recall').forEach(e => e.remove()); return c.textContent; });
if (depois !== original) falha('o grifo alterou o texto da teoria');

/* o grifo volta depois de recarregar */
await page.reload(); await page.waitForTimeout(500); await abrir();
const volta = await page.$$eval('#prose u.gr', us => us.map(u => u.textContent).join(''));
if (volta !== q) falha(`grifo não voltou após recarregar ("${volta}")`);

/* trecho longo demais é recusado */
await page.evaluate(() => { const ps = [...document.querySelectorAll('#prose section p')], r = document.createRange(); r.setStart(ps[0].firstChild, 0); r.setEnd(ps[4].lastChild, 0); const s = getSelection(); s.removeAllRanges(); s.addRange(r); });
await page.waitForTimeout(300); await page.click('.gr-bar [data-a=add]');
if ((await page.$$('#prose u.gr')).length !== 1) falha('trecho acima do limite foi grifado');

/* testar de memória: esconde a seção, compara, grava a nota */
await page.click('.gr-recall [data-a=go]'); await page.waitForTimeout(150);
if (!(await page.$('.gr-recall textarea'))) falha('Testar de memória não abriu o campo');
await page.fill('.gr-recall textarea', 'meu resumo'); await page.click('.gr-recall [data-a=cmp]'); await page.waitForTimeout(100);
if ((await page.$$('[inert]')).length) falha('seção continuou escondida depois de comparar');
await page.click('.gr-recall [data-k="2"]'); await page.waitForTimeout(100);
const rec = await page.evaluate(() => JSON.parse(localStorage.getItem('cdo-recall') || '{}'));
if (!Object.values(rec).some(r => r.mod === 'CT1' && r.box === 1)) falha('nota do teste de memória não foi gravada');

/* revisão: vence hoje, abre o cartão de lacuna, "Lembrei" empurra o próximo prazo */
await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('cdo-grifos')); Object.values(a).flat().forEach(i => i.due = Date.now() - 1000); localStorage.setItem('cdo-grifos', JSON.stringify(a)); });
await page.click('#grRev'); await page.waitForTimeout(150);
if (!(await page.$eval('#grDlg', d => d.open))) falha('revisão não abriu');
await page.click('#grDlg [data-s]'); await page.click('#grDlg [data-k="1"]'); await page.waitForTimeout(100);
const it = await page.evaluate(() => JSON.parse(localStorage.getItem('cdo-grifos')).CT1[0]);
if (!(it.box === 1 && it.due > Date.now())) falha('prazo do grifo não avançou após "Lembrei"');
await page.click('#grDlg [data-x]');

/* apagar o grifo */
await page.evaluate(() => { const u = document.querySelector('#prose u.gr'), r = document.createRange(); r.selectNodeContents(u); const s = getSelection(); s.removeAllRanges(); s.addRange(r); });
await page.waitForTimeout(300); await page.click('.gr-bar [data-a=del]');
if ((await page.$$('#prose u.gr')).length) falha('grifo não foi apagado');
if (await page.evaluate(() => JSON.parse(localStorage.getItem('cdo-grifos') || '{}').CT1)) falha('grifo apagado continua salvo');


/* dois grifos no mesmo nó de texto sobrevivem ao recarregar (bug de splitText) */
await page.evaluate(() => localStorage.removeItem('cdo-grifos')); await page.reload(); await page.waitForTimeout(500); await abrir();
/* trechos escolhidos no próprio texto (o conteúdo das estações muda): dois pedaços do mesmo nó de texto, sem se tocarem */
const alvo = await page.evaluate(() => { const ps = [...document.querySelectorAll('#prose section p')];
  for (let i = 0; i < ps.length; i++) { const n = [...ps[i].childNodes].find(x => x.nodeType === 3 && x.data.length > 90 && /\S/.test(x.data.slice(5, 25)) && /\S/.test(x.data.slice(45, 65))); if (n) return { i, t1: n.data.slice(5, 25), t2: n.data.slice(45, 65) }; } return null; });
if (!alvo) { falha('nenhum parágrafo longo para testar'); }
const dois = alvo ? [alvo.t1, alvo.t2] : [];
for (const t of dois) {
  await page.evaluate(({ T, A }) => { const p = [...document.querySelectorAll('#prose section p')][A], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const i = n.data.indexOf(T); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + T.length); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return; } } }, { T: t, A: alvo.i });
  await page.waitForTimeout(300); await page.click('.gr-bar [data-a=add]'); await page.waitForTimeout(100);
}
await page.reload(); await page.waitForTimeout(500); await abrir();
const rec2 = await page.$$eval('#prose u.gr', us => us.map(u => u.textContent));
if (rec2.length !== 2) falha(`2 grifos no mesmo parágrafo: voltaram ${rec2.length} (${rec2.join(' | ')})`);

/* seleção que atravessa itens/parágrafos é recusada (o cartão de lacuna ficaria sem lacuna) */
await page.evaluate(() => { const tx = [...document.querySelectorAll('#prose section p')].map(p => [...p.childNodes].find(x => x.nodeType === 3 && x.data.length > 12)).filter(Boolean), r = document.createRange(); r.setStart(tx[1], 0); r.setEnd(tx[2], 10); const s = getSelection(); s.removeAllRanges(); s.addRange(r); });
await page.waitForTimeout(300); await page.click('.gr-bar [data-a=add]');
if ((await page.$$('#prose u.gr')).length !== 2) falha('seleção entre dois parágrafos foi grifada');

/* o cartão de lacuna tem a lacuna e o trecho some do enunciado */
await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('cdo-grifos')); Object.values(a).flat().forEach(i => i.due = Date.now() - 1000); localStorage.setItem('cdo-grifos', JSON.stringify(a)); });
await page.click('#grRev'); await page.waitForTimeout(150);
const cloze = await page.$eval('#grDlg .gr-cloze', e => ({ t: e.textContent, b: e.querySelectorAll('.gr-blank').length }));
if (!cloze.b) falha('cartão de lacuna sem lacuna');
await page.click('#grDlg [data-x]');

/* JSON com formato errado não derruba o recurso */
for (const bad of ['null', '{"CT1":{}}', '{"CT1":[null,1]}', '[]']) {
  await page.evaluate(b => localStorage.setItem('cdo-grifos', b), bad); await page.reload(); await page.waitForTimeout(400); await abrir();
  if (!(await page.$('.gr-head'))) falha(`cdo-grifos=${bad} derrubou a faixa de estudo ativo`);
}

await browser.close(); server.close();
if (falhas.length) { console.error(`FALHOU (${falhas.length}):\n- ` + [...new Set(falhas)].join('\n- ')); process.exit(1); }
console.log('grifo OK: sublinhar, persistir, limite, testar de memória, revisão e apagar.');

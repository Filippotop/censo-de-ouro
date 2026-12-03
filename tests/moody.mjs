/* Selos de humor (js/moody.js): estado derivado de modStatus, selo em cada estação, legenda, troca animada. Uso: CHROMIUM=... node tests/moody.mjs */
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

/* os seis estados saem de modStats, sem gravar nada */
const est = await page.evaluate(() => {
  const ids = DATA.modules.filter(m => !m.emBreve).map(m => m.id); S.read = {}; S.ans = {};
  const fill = (id, n, ok) => M[id].qs.forEach((q, i) => { if (i < n) S.ans[q] = { ok: i < ok, first: 'A', t: 1 }; });
  const a = ids[0], b = ids[1], c = ids[2], d = ids[3], e = ids[4], f = ids[5], N = id => M[id].qs.length;
  S.read[b] = 1; fill(c, 3, 3); fill(d, N(d), N(d)); fill(e, N(e), Math.floor(N(e) * .5)); fill(f, N(f), Math.round(N(f) * .85));
  const chaves = Object.keys(localStorage).sort().join(',');
  const r = ['novo', 'lido', 'treino', 'dominada', 'revisar', 'concluida'].map((_, i) => modStatus(ids[i]).s);
  return { r, antes: chaves, depois: Object.keys(localStorage).sort().join(',') };
});
const esp = ['novo', 'lido', 'treino', 'dominada', 'revisar', 'concluida'];
if (est.r.join() !== esp.join()) falha(`estados: ${est.r.join()} ≠ ${esp.join()}`);
if (est.antes !== est.depois) falha('modStatus gravou chave no localStorage');

await page.evaluate(() => render()); await page.waitForTimeout(300);
const tiles = await page.$$eval('.st', ts => ts.map(t => !!t.querySelector('.mb')));
if (tiles.some(x => !x)) falha('estação sem selo');
const leg = await page.$$eval('.mb-leg .mb', xs => xs.map(x => x.dataset.s));
if (leg.join() !== 'novo,lido,treino,revisar,concluida,dominada') falha('legenda: ' + leg.join());

/* troca animada: o selo do cabeçalho vai de treino para dominada e o texto antigo sai */
await page.evaluate(() => go('mod', { id: DATA.modules.filter(m => !m.emBreve)[2].id, tab: 'teoria' })); await page.waitForTimeout(300);
const antes = await page.$eval('.mb-row .mb', e => e.dataset.s);
await page.evaluate(() => { const m = M[DATA.modules.filter(x => !x.emBreve)[2].id]; m.qs.forEach(q => { S.ans[q] = { ok: true, first: 'A', t: 1 }; }); save(); });
await page.waitForTimeout(150);
const meio = await page.$eval('.mb-row .mb', e => ({ s: e.dataset.s, out: !!e.querySelector('.mb-l.out') }));
await page.waitForTimeout(900);
const fim = await page.$eval('.mb-row .mb', e => ({ s: e.dataset.s, n: e.querySelectorAll('.mb-l').length, t: e.textContent.trim() }));
if (antes !== 'treino' || meio.s !== 'dominada' || fim.s !== 'dominada' || fim.n !== 1 || fim.t !== 'Dominada') falha(`troca: ${antes} → ${JSON.stringify(meio)} → ${JSON.stringify(fim)}`);

/* troca que ENCOLHE: a largura-alvo é a do rótulo novo, não a do maior; duas trocas seguidas não acumulam rótulos; o que sai fica aria-hidden */
const enc = await page.evaluate(async () => {
  const e = document.querySelector('.mb-row .mb'); moody.set(e, 'treino', .5); await new Promise(r => setTimeout(r, 700));
  moody.set(e, 'lido'); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const w = e.querySelector('.mb-w'), alvo = parseFloat(w.style.width), out = e.querySelector('.mb-l.out'), ah = out && out.getAttribute('aria-hidden');
  const rg = document.createRange(); rg.selectNodeContents(e.querySelector('.mb-l:not(.out)')); const nxLarg = rg.getBoundingClientRect().width; /* largura do texto novo, sem esticar na grade */
  moody.set(e, 'revisar'); moody.set(e, 'concluida'); const n = e.querySelectorAll('.mb-l').length;
  await new Promise(r => setTimeout(r, 800));
  return { alvo, nxLarg, ah, n, fim: e.querySelectorAll('.mb-l').length, t: e.textContent.trim() };
});
if (Math.abs(enc.alvo - enc.nxLarg) > 4) falha(`largura-alvo ${enc.alvo} ≠ largura do rótulo novo ${enc.nxLarg}`);
if (enc.ah !== 'true') falha('rótulo que sai não ficou aria-hidden');
if (enc.n > 2 || enc.fim !== 1 || enc.t !== 'Concluída') falha('duas trocas seguidas: ' + JSON.stringify(enc));

/* voltar de uma subaba depois de salvar não repete a animação do selo grande */
await page.evaluate(() => { const id = DATA.modules.filter(m => !m.emBreve)[3].id; go('mod', { id, tab: 'teoria' }); });
await page.waitForTimeout(300);
await page.evaluate(() => { const id = DATA.modules.filter(m => !m.emBreve)[3].id; M[id].qs.slice(0, 2).forEach(q => { S.ans[q] = { ok: true, first: 'A', t: 1 }; }); save(); });
await page.waitForTimeout(900);
await page.evaluate(() => { const id = DATA.modules.filter(m => !m.emBreve)[3].id; go('mod', { id, tab: 'resumo' }); }); await page.waitForTimeout(80);
const sub = await page.$eval('.mb-row .mb', e => ({ s: e.dataset.s, n: e.querySelectorAll('.mb-l').length }));
if (sub.s === 'novo' || sub.n !== 1) falha('subaba depois do save voltou ao estado antigo ou animou de novo: ' + JSON.stringify(sub));

/* sem movimento: troca imediata, sem rótulo "out" */
await page.emulateMedia({ reducedMotion: 'reduce' });
const rm = await page.evaluate(() => { const e = document.querySelector('.mb-row .mb'); moody.set(e, 'novo'); return { s: e.dataset.s, n: e.querySelectorAll('.mb-l').length }; });
if (rm.s !== 'novo' || rm.n !== 1) falha('movimento reduzido: ' + JSON.stringify(rm));

await browser.close(); server.close();
if (falhas.length) { console.error('FALHOU (' + falhas.length + '):'+'\n- ' + [...new Set(falhas)].join('\n- ')); process.exit(1); }
console.log('moody OK: 6 estados derivados, selo em toda estação, legenda, troca animada e movimento reduzido.');

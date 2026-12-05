/* Rodada 2 (estrutural) no Chrome real a 390×844: estação com uma questão por vez, foco depois de errar, cabeçalho curto,
   topo e barra escondidos no simulado, Treino com 3 subabas + Mais, Início sem repetição. Uso: CHROMIUM=... node tests/estrutura.mjs */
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

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.woff2': 'font/woff2' };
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
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage();
page.on('pageerror', e => falha('erro de página: ' + String(e.message).slice(0, 160)));
page.on('console', m => { if (m.type() === 'error') falha('console: ' + m.text().slice(0, 160)); });
await page.goto(URL_); await page.waitForTimeout(500);
await page.evaluate(() => { localStorage.clear(); });
await page.reload(); await page.waitForTimeout(500);

/* ---- G1: Estação › Questões, uma por vez ---- */
await page.evaluate(() => go('mod', { id: 'CT1', tab: 'q' })); await page.waitForTimeout(250);
const g1 = await page.evaluate(() => ({ q: document.querySelectorAll('#modbody .q').length, nav: document.querySelectorAll('.qnav button').length, n: M.CT1.qs.length, pos: document.getElementById('qpos').textContent, pv: document.getElementById('qpv').disabled }));
if (g1.q !== 1) falha(`estação mostra ${g1.q} questões de uma vez (esperado 1)`);
if (g1.nav !== g1.n) falha(`grade com ${g1.nav} botões para ${g1.n} questões`);
if (!/Questão 1 de/.test(g1.pos) || !g1.pv) falha('abre fora da 1ª questão ou com "anterior" ativo: ' + g1.pos);
/* erro com tentativa restante: foco na 1ª alternativa ativa da MESMA questão e retorno na região viva */
const e1 = await page.evaluate(async () => { const id = document.getElementById('qslot').dataset.qid, q = Q[id]; const w = 'ABCDE'.split('').find(k => k !== q.ans);
  document.querySelector(`#qslot .alt[data-k="${w}"]`).click(); await new Promise(r => setTimeout(r, 150));
  const a = document.activeElement; return { id, mesma: document.getElementById('qslot').contains(a) && a.classList.contains('alt') && !a.disabled, k: a.dataset.k, primeira: document.querySelector('#qslot .alt:not(:disabled)') === a, live: document.getElementById('qlive').textContent }; });
if (!e1.mesma || !e1.primeira) falha('depois do 1º erro o foco não foi para a 1ª alternativa ativa da mesma questão: ' + JSON.stringify(e1));
if (!e1.live) falha('retorno do 1º erro não foi para a região viva');
/* 2ª tentativa encerra: foco no retorno, grade marca errada, "próxima" vira principal */
const e2 = await page.evaluate(() => { const id = document.getElementById('qslot').dataset.qid; document.querySelector(`#qslot .alt[data-k="${Q[id].ans}"]`).click();
  return { fb: document.activeElement.classList.contains('fb'), cls: document.querySelector('.qnav button[data-i="0"]').className, nx: document.getElementById('qnx').classList.contains('primary'), salvo: !!S.ans[id] }; });
if (!e2.fb || !/\bw\b/.test(e2.cls) || !e2.nx || !e2.salvo) falha('depois de encerrar a questão: ' + JSON.stringify(e2));
/* próxima pelo teclado (seta) e resposta pela letra */
await page.evaluate(() => document.activeElement.blur());
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
const p2 = await page.evaluate(() => ({ pos: document.getElementById('qpos').textContent, id: document.getElementById('qslot').dataset.qid, foco: document.activeElement.classList.contains('q') }));
if (!/Questão 2 de/.test(p2.pos) || !p2.foco) falha('seta → não levou à questão 2 com o foco nela: ' + JSON.stringify(p2));
const letra = await page.evaluate(() => Q[document.getElementById('qslot').dataset.qid].ans.toLowerCase());
await page.keyboard.press(letra); await page.waitForTimeout(150);
const p3 = await page.evaluate(id => ({ ok: S.ans[id] && S.ans[id].ok, cls: document.querySelector('.qnav button[data-i="1"]').className }), p2.id);
if (!p3.ok || !/\br\b/.test(p3.cls)) falha('resposta pela letra não gravou/pintou a grade: ' + JSON.stringify(p3));
/* trocar de subaba e voltar mantém a posição; respostas antigas reaparecem resolvidas */
await page.click('.subtabs button[data-t="teoria"]'); await page.waitForTimeout(150);
await page.click('.subtabs button[data-t="q"]'); await page.waitForTimeout(150);
if (!/Questão 2 de/.test(await page.textContent('#qpos'))) falha('voltar à subaba Questões perdeu a posição');
await page.click('.qnav button[data-i="0"]'); await page.waitForTimeout(150);
if (!(await page.$('#qslot .ex'))) falha('questão já respondida não reabre resolvida');
/* reabrir a estação começa na 1ª sem resposta */
await page.evaluate(() => go('mod', { id: 'CT1', tab: 'q' })); await page.waitForTimeout(150);
if (!/Questão 3 de/.test(await page.textContent('#qpos'))) falha('reabrir não começou na 1ª questão sem resposta');
const rol = await page.evaluate(() => document.documentElement.scrollHeight);
if (rol > 6000) falha(`aba Questões ainda rola ${rol}px`);

/* ---- G2: cabeçalho curto, subabas numa linha, foco volta à subaba, texto dos itens ---- */
const g2 = await page.evaluate(() => { go('mod', { id: 'CT1', tab: 'q' }); scrollTo(0, 0); const h = document.querySelector('.mod-head').getBoundingClientRect(), t = document.querySelector('.subtabs').getBoundingClientRect();
  return { h: Math.round(h.height), sub: Math.round(t.height), corpo: Math.round(document.getElementById('modbody').getBoundingClientRect().top) }; });
if (g2.h > 120) falha(`.mod-head com ${g2.h}px na aba Questões`);
if (g2.sub > 60) falha(`subabas em mais de uma linha (${g2.sub}px)`);
if (g2.corpo > 400) falha(`a questão só começa em y=${g2.corpo}`);
await page.click('.subtabs button[data-t="vf"]'); await page.waitForTimeout(150);
const foco = await page.evaluate(() => ({ t: document.activeElement.dataset.t, cur: document.activeElement.getAttribute('aria-current') }));
if (foco.t !== 'vf' || foco.cur !== 'true') falha('depois de clicar na subaba o foco não voltou ao botão ativo: ' + JSON.stringify(foco));
const itens = await page.evaluate(() => DATA.modules.filter(m => !m.emBreve).map(m => { go('mod', { id: m.id, tab: 'teoria' }); return document.getElementById('app').innerText; }).join(' '));
if (/Itens Apostila|Itens Anexo/i.test(itens)) falha('texto "Itens Apostila/Anexo ... do edital" ainda aparece');
await page.evaluate(() => { param = { s: 'erros' }; go('treino', { s: 'erros' }); });
await page.click('.subtabs button[data-t="sim"]'); await page.waitForTimeout(150);
if (await page.evaluate(() => document.activeElement.dataset.t) !== 'sim') falha('Treino: foco não voltou à subaba clicada');

/* ---- G3: topo numa linha só; simulado sem topo nem barra; barra do simulado não começa cheia ---- */
const g3 = await page.evaluate(() => { go('linhas'); const h = document.querySelector('header.top').getBoundingClientRect(), t = document.querySelector('nav.tabs').getBoundingClientRect();
  const vis = [...document.querySelectorAll('header .bar > *')].filter(e => e.getBoundingClientRect().width > 0).map(e => Math.round(e.getBoundingClientRect().top));
  return { h: Math.round(h.height), tabs: Math.round(t.height), linhas: new Set(vis.map(y => Math.round(y / 20))).size, mais: !!document.getElementById('moreBtn').offsetParent, abas: [...document.querySelectorAll('#tabs button')].filter(b => b.offsetParent).length }; });
if (g3.h > 60) falha(`topo com ${g3.h}px (esperado ≤ 60, uma linha)`);
if (g3.abas !== 7) falha(`fora do simulado aparecem ${g3.abas} abas (esperado 7)`);
if (!g3.mais) falha('botão ⋯ não aparece no celular');
await page.click('#moreBtn'); await page.waitForTimeout(100);
if ((await page.$$('#pop .morel [data-k]')).length !== 3) falha('⋯ não lista Meta, Foco e Aa');
await page.click('#pop [data-k="pomo"]'); await page.waitForTimeout(100);
await page.keyboard.press('Escape'); await page.waitForTimeout(100);
if (await page.evaluate(() => document.activeElement.id) !== 'moreBtn') falha('Esc não devolveu o foco ao ⋯');
await page.evaluate(() => { SIM = null; localStorage.removeItem('cdo-sim'); S.simcfg = { n: 10, foco: 'tudo', nivel: 'misto' }; go('treino', { s: 'sim' }); });
await page.click('#start'); await page.waitForTimeout(200); await page.evaluate(() => scrollTo(0, 0));
const sim = await page.evaluate(() => { const d = s => { const e = document.querySelector(s); return !e || getComputedStyle(e).display === 'none' || !e.getBoundingClientRect().height; };
  return { topo: d('header.top'), abas: d('nav.tabs'), sub: d('#app>.subtabs'), barra: document.querySelector('.timer i').style.width, q: Math.round(document.querySelector('.stage .q').getBoundingClientRect().top) }; });
if (!sim.topo || !sim.abas || !sim.sub) falha('simulado em andamento ainda mostra topo/abas/subabas: ' + JSON.stringify(sim));
if (sim.barra !== '0%') falha('barra do simulado começa em ' + sim.barra + ' (parece progresso)');
await page.evaluate(() => { simFinish(); });
const fim = await page.evaluate(() => ({ topo: getComputedStyle(document.querySelector('header.top')).display !== 'none', abas: [...document.querySelectorAll('#tabs button')].filter(b => b.offsetParent).length }));
if (!fim.topo || fim.abas !== 7) falha('depois de entregar o simulado o topo/abas não voltaram: ' + JSON.stringify(fim));
await page.evaluate(() => { SIM = null; go('linhas'); });

/* ---- G4: Treino com 3 subabas à vista + Mais; nada some ---- */
await page.evaluate(() => { SIM = null; param = null; go('treino'); });
const g4 = await page.evaluate(() => ({ abas: [...document.querySelectorAll('.tsub button')].map(b => b.dataset.t), mais: document.getElementById('tmais').hidden }));
if (g4.abas.join() !== 'sessao,sim,erros,mais' || !g4.mais) falha('subabas do Treino: ' + JSON.stringify(g4));
await page.click('.tsub [data-t="mais"]'); await page.waitForTimeout(80);
const itensMais = await page.$$eval('#tmais [data-m]', b => b.map(x => x.dataset.m).join());
if (itensMais !== 'novos,marcadas,estranhas') falha('Mais lista: ' + itensMais);
for (const [k, sel] of [['novos', '#gq .alt'], ['marcadas', '#host'], ['estranhas', '#host']]) {
  await page.click(`#tmais [data-m="${k}"]`); await page.waitForTimeout(120);
  const r = await page.evaluate(([k, sel]) => ({ s: param.s, ok: !!document.querySelector(sel), mais: document.querySelector('.tsub [data-t="mais"]').getAttribute('aria-current'), foco: document.activeElement.dataset.m }), [k, sel]);
  if (r.s !== k || !r.ok || r.mais !== 'true' || r.foco !== k) falha(`Mais › ${k}: ` + JSON.stringify(r));
}
await page.click('.tsub [data-t="erros"]'); await page.waitForTimeout(120);
await page.click('.tseg [data-e="refazer"]'); await page.waitForTimeout(120);
const rf = await page.evaluate(() => ({ s: param.s, cur: document.querySelector('.tsub [aria-current="true"]').dataset.t }));
if (rf.s !== 'refazer' || rf.cur !== 'erros') falha('Refazer erros dentro de Erros: ' + JSON.stringify(rf));
for (const k of ['refazer', 'marcadas', 'estranhas', 'novos', 'recal']) { /* links antigos (Revisão de hoje, Início) continuam abrindo */
  const ok = await page.evaluate(k => { go('treino', { s: k }); return document.getElementById('host').innerHTML.length > 40; }, k);
  if (!ok) falha('go(treino,{s:' + k + '}) abriu vazio');
}

/* ---- G5: Início com um só resumo de progresso; números no Painel; checklist antes do plano na semana da prova ---- */
const g5 = await page.evaluate(() => { go('linhas'); const q = s => document.querySelectorAll('#app ' + s).length;
  return { countdown: q('.countdown'), atalhos: q('.atalhos'), stats: q('.stats'), ritmo: q('.ritmo'), pct: q('.line-head .pct'), rings: q('.rings'), tarefas: q('.tlist .task'), acoes: q('.mission [data-nx]'),
    fundo: getComputedStyle(document.querySelector('.tlist .task')).backgroundColor, corte: document.querySelector('.corte').innerText }; });
if (g5.countdown || g5.atalhos || g5.stats || g5.ritmo || g5.pct || g5.rings !== 1) falha('Início ainda repete progresso/atalhos: ' + JSON.stringify(g5));
if (g5.acoes !== 1) falha('Início com ' + g5.acoes + ' botões principais');
if (!/rgba\(0, 0, 0, 0\)|transparent/.test(g5.fundo)) falha('tarefas secundárias ainda são cartões: ' + g5.fundo);
if (!/31\/01/.test(g5.corte)) falha('data da prova sumiu do Início');
const pn = await page.evaluate(() => { go('painel'); return { stats: document.querySelectorAll('.pstats .stat').length, ritmo: !!document.querySelector('.week') }; });
if (pn.stats !== 4 || !pn.ritmo) falha('Painel sem os números que saíram do Início: ' + JSON.stringify(pn));
const sp = await page.evaluate(() => { const d = window.daysLeft; window.daysLeft = () => 5; go('linhas'); const t = document.querySelector('.tmin'), h = document.querySelector('.hoje');
  const r = { tem: !!t, antes: !!(t && h && (t.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING)) || (t && !h), titulo: t ? t.querySelector('.hb').textContent : '' }; window.daysLeft = d; go('linhas'); return r; });
if (!sp.tem || !sp.antes || !/de \d+ conferidos/.test(sp.titulo)) falha('semana da prova: ' + JSON.stringify(sp));

/* ---- opcional (item 8): chips de 44 px e Começar visível sem rolar ---- */
const g8 = await page.evaluate(() => { SIM = null; localStorage.removeItem('cdo-sim'); go('treino', { s: 'sim' }); scrollTo(0, 0); const b = document.getElementById('start').getBoundingClientRect();
  return { fundo: Math.round(b.bottom), barra: Math.round(document.querySelector('nav.tabs').getBoundingClientRect().top), alvo: document.elementFromPoint(b.left + 8, b.top + 8) === document.getElementById('start'), chips: Math.min(...[...document.querySelectorAll('#cn button,#cf button,#cv button')].map(x => x.getBoundingClientRect().height)) }; });
if (g8.fundo > g8.barra || !g8.alvo) falha('Começar fora da primeira tela ou coberto: ' + JSON.stringify(g8));
if (g8.chips < 44) falha('chips do simulado com ' + g8.chips + 'px');

/* ---- lacunas achadas na revisão: sair do simulado, atalhos desligados, setas em campo de texto ---- */
const rv = await page.evaluate(async () => {
  const w = ms => new Promise(r => setTimeout(r, ms)); const out = {};
  go('treino', { s: 'sim' }); await w(150);
  const start = document.getElementById('start'); if (start) { start.click(); await w(250); }
  const sx = document.getElementById('simexit'); out.temSair = !!sx; if (sx) { sx.click(); await w(250); } out.viewDepoisSair = view;
  out.abasVisiveis = getComputedStyle(document.querySelector('nav.tabs')).display !== 'none';
  go('mod', { id: 'CT1', tab: 'q' }); await w(250);
  prefs.keys = false; const antes = Object.keys(S.ans).length;
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true })); await w(100);
  out.atalhoOff = Object.keys(S.ans).length === antes; prefs.keys = true;
  const pos = () => (document.getElementById('qpos') || {}).textContent || ''; const pos0 = pos();
  const inp = document.createElement('input'); inp.type = 'text'; document.body.appendChild(inp); inp.focus();
  inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await w(100);
  out.setaEmCampo = pos() === pos0; inp.remove();
  return out; });
if (!rv.temSair || rv.viewDepoisSair === 'treino' || !rv.abasVisiveis) falha('sair do simulado não leva ao Início com as abas de volta: ' + JSON.stringify(rv));
if (!rv.atalhoOff) falha('atalho de uma tecla respondeu com os atalhos desligados em Aa');
if (!rv.setaEmCampo) falha('seta dentro de campo de texto trocou a questão');

await browser.close(); server.close();
if (falhas.length) { console.error('estrutura FALHOU (' + falhas.length + '):' + String.fromCharCode(10) + '- ' + [...new Set(falhas)].join(String.fromCharCode(10) + '- ')); process.exit(1); }
console.log(`estrutura OK: uma questão por vez (rolagem ${rol}px), foco depois do erro, teclado e posição mantida; cabeçalho ${g2.h}px e subabas em 1 linha; topo ${g3.h}px; simulado sem moldura (questão em y=${sim.q}); Treino com 3 subabas + Mais; Início sem repetição.`);

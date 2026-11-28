/* Registra as estações geradas: lista as de data/estacoes/ em index.html (entre marcadores) e em SHELL_FILES do sw.js, e gera
   data/peso.js (estimativa de quantas das 60 questões caem em cada estação). Rode depois de tools/build-conteudo.mjs.
   Uso: node tools/registra-estacoes.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORDEM = ['CT1', 'CT2', 'CT3', 'CT4', 'CT5', 'CT6', 'CT7', 'CT8', 'PT1', 'PT2', 'PT3', 'PT4', 'PT5', 'MT1', 'MT2', 'MT3', 'MT4', 'MT5', 'MT6'];
/* Estimativa, não oficial: Conhecimentos Técnicos (30 questões) proporcional às páginas da apostila; Português (15) e Matemática (15)
   calibradas com as provas de 2010 e 2017 (docs/CALIBRACAO-PROVAS.md). O edital não informa quantas questões caem em cada assunto. */
const PESO = { CT1: 3, CT2: 4, CT3: 3, CT4: 4, CT5: 3, CT6: 4, CT7: 4, CT8: 5, PT1: 5, PT2: 2, PT3: 2, PT4: 3, PT5: 3, MT1: 3, MT2: 4, MT3: 2, MT4: 2, MT5: 2, MT6: 2 };

const dir = path.join(ROOT, 'data', 'estacoes');
const feitas = ORDEM.filter(id => fs.existsSync(path.join(dir, id + '.js')));
const extras = fs.readdirSync(dir).map(f => f.replace('.js', '')).filter(id => !ORDEM.includes(id));
if (extras.length) { console.error('arquivo(s) em data/estacoes fora da lista: ' + extras.join(', ')); process.exit(1); }

/* peso.js: só estações existentes entram no mapa; o mapa associa o nº da questão (1..60) a uma estação. */
let n = 0; const mapa = {};
feitas.forEach(id => { for (let i = 0; i < PESO[id]; i++) mapa[++n] = id; });
fs.writeFileSync(path.join(ROOT, 'data', 'peso.js'), `/* Gerado por tools/registra-estacoes.mjs. ESTIMATIVA (não oficial) de quantas questões da prova caem em cada estação. */\nwindow.DATA = window.DATA || {};\nwindow.DATA.mapa2023 = ${JSON.stringify(mapa)};\n`);

const arquivos = ['data/peso.js', ...(fs.existsSync(path.join(ROOT, 'data', 'plano.js')) ? ['data/plano.js'] : []), ...feitas.map(id => `data/estacoes/${id}.js`), ...(fs.existsSync(path.join(ROOT, 'data', 'provas')) ? fs.readdirSync(path.join(ROOT, 'data', 'provas')).filter(f => f.endsWith('.js')).sort().map(f => `data/provas/${f}`) : [])];

const gerArqs = ['js/gerador.js', ...(fs.existsSync(path.join(ROOT, 'js', 'ger')) ? fs.readdirSync(path.join(ROOT, 'js', 'ger')).filter(f => f.endsWith('.js')).sort().map(f => 'js/ger/' + f) : [])];
const H = path.join(ROOT, 'index.html');
let html = fs.readFileSync(H, 'utf8'); const crlf = html.includes('\r\n'); html = html.replace(/\r\n/g, '\n');
const bloco = '<!-- estacoes:inicio -->\n' + arquivos.map(a => `<script src="${a}"></script>`).join('\n') + '\n<!-- estacoes:fim -->\n';
if (html.includes('<!-- estacoes:inicio -->')) html = html.replace(/<!-- estacoes:inicio -->[\s\S]*?<!-- estacoes:fim -->\n/, () => bloco);
else {
  const tag = '<script src="data/base.js"></script>\n';
  if (!html.includes(tag)) { console.error('index.html sem data/base.js'); process.exit(1); }
  html = html.replace(tag, () => tag + bloco);
}
html = html.replace(/<!-- geradores:inicio -->[\s\S]*?<!-- geradores:fim -->\n/, () => '<!-- geradores:inicio -->\n' + gerArqs.map(g => `<script src="${g}"></script>`).join('\n') + '\n<!-- geradores:fim -->\n');
fs.writeFileSync(H, crlf ? html.replace(/\n/g, '\r\n') : html);

const S = path.join(ROOT, 'sw.js');
let sw = fs.readFileSync(S, 'utf8');
const m = sw.match(/const SHELL_FILES=(\[[\s\S]*?\]);/);
if (!m) { console.error('sw.js sem SHELL_FILES'); process.exit(1); }
const fmDir = path.join(ROOT, 'img', 'fm');
const fmArqs = fs.existsSync(path.join(ROOT, 'data', 'fm.js')) ? ['data/fm.js'] : [];
const fmSvgs = fs.existsSync(fmDir) ? fs.readdirSync(fmDir).filter(f => f.endsWith('.svg')).sort().map(f => 'img/fm/' + f) : [];
const lista = JSON.parse(m[1]).filter(f => !/^data\/(estacoes\/|provas\/|peso\.js|plano\.js|fm\.js)|^js\/gerador\.js$|^js\/ger\/|^img\/fm\//.test(f)).concat(arquivos, fmArqs, gerArqs).sort();
sw = sw.replace(/const SHELL_FILES=\[[\s\S]*?\];/, () => `const SHELL_FILES=${JSON.stringify(lista)};`);
sw = sw.replace(/const FM_FILES=\[[\s\S]*?\];/, () => `const FM_FILES=${JSON.stringify(fmSvgs)};`);
fs.writeFileSync(S, sw);
console.log(`registradas ${feitas.length} estação(ões): ${feitas.join(', ') || '(nenhuma)'}; ${n} questões no mapa de pesos`);

/* Fórmulas e contas como imagem (SVG).
   Texto do conteúdo (conteudo/*.json, data/biblioteca.js): ⟦ LaTeX ⟧ vira uma imagem inline; ⟦! LaTeX ⟧ vira imagem em bloco.
   `node tools/fm.mjs`          renderiza o que falta em img/fm/ e regrava data/fm.js (metadados + aplicador no navegador)
   `node tools/fm.mjs --check`  falha se algum ⟦…⟧ não tem SVG, se sobrou SVG sem uso ou se data/fm.js está velho
   `node tools/fm.mjs --lista`  imprime cada fórmula encontrada (tex, onde, quantas vezes)
   Os SVG são gerados (MathJax, caminhos vetoriais, sem fonte externa): não edite à mão. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'img', 'fm');
const META = path.join(ROOT, 'data', 'fm.js');
export const RE = /⟦(!?)([\s\S]+?)⟧/g;

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const doc = mathjax.document('', { InputJax: new TeX({ packages: AllPackages }), OutputJax: new SVG({ fontCache: 'none' }) });

export function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
export const key = (bloco, tex) => fnv((bloco ? 'B' : 'I') + tex.trim());

/* Texto alternativo legível a partir do LaTeX (leitor de tela e busca). */
export function alt(tex) {
  let t = tex.trim();
  for (let i = 0; i < 4; i++) t = t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
  t = t.replace(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)').replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±').replace(/\\le(q)?\b/g, '≤').replace(/\\ge(q)?\b/g, '≥').replace(/\\neq?/g, '≠').replace(/\\approx/g, '≈')
    .replace(/\\(Right|right|long)arrow/g, '→').replace(/\\pi/g, 'π').replace(/\\%/g, '%').replace(/\\text\s*\{([^{}]*)\}/g, '$1').replace(/\\(mathrm|mathbf|textbf)\s*\{([^{}]*)\}/g, '$2')
    .replace(/\\(,|;|:|!|quad|qquad)/g, ' ').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\^\{([^{}]*)\}/g, '^$1').replace(/_\{([^{}]*)\}/g, '_$1')
    .replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
  return t;
}

export function render(tex, bloco) {
  const node = doc.convert(tex.trim(), { display: true });
  let svg = adaptor.innerHTML(node);
  if (/merror|data-mjx-error/.test(svg)) throw new Error('LaTeX inválido');
  svg = svg.replace(/^<mjx-container[^>]*>/, '').replace(/<\/mjx-container>$/, '');
  const m = svg.match(/<svg[^>]*>/)[0];
  const w = parseFloat(m.match(/width="([\d.]+)ex"/)[1]), h = parseFloat(m.match(/height="([\d.]+)ex"/)[1]);
  const v = parseFloat((m.match(/vertical-align:\s*(-?[\d.]+)ex/) || [0, 0])[1]);
  const vb = m.match(/viewBox="([^"]+)"/)[1];
  const body = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1).replace(/<\/svg>$/, '').replace(/currentColor/g, '#111');
  const file = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}ex" height="${h}ex" viewBox="${vb}" role="img" aria-label="${alt(tex).replace(/"/g, '&quot;')}">${body}</svg>\n`;
  return { file, meta: { w, h, v, a: alt(tex), b: bloco ? 1 : 0 } };
}

function strings(o, out, where) {
  if (typeof o === 'string') out.push([o, where]);
  else if (Array.isArray(o)) o.forEach((x, i) => strings(x, out, where));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) strings(o[k], out, where);
}

export function colhe() {
  const achados = new Map(); // key -> {tex, bloco, onde:Set, n}
  const add = (s, onde) => { for (const m of s.matchAll(RE)) { const bloco = m[1] === '!', tex = m[2].trim(); const k = key(bloco, tex); const a = achados.get(k) || { tex, bloco, onde: new Set(), n: 0 }; a.onde.add(onde); a.n++; achados.set(k, a); } };
  const walk = dir => { for (const f of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.json')) { const lista = []; strings(JSON.parse(fs.readFileSync(p, 'utf8')), lista); lista.forEach(([s]) => add(s, path.relative(ROOT, p).replace(/\\/g, '/'))); } } };
  walk(path.join(ROOT, 'conteudo'));
  const bib = path.join(ROOT, 'data', 'biblioteca.js');
  if (fs.existsSync(bib)) { const ctx = { window: { DATA: {} } }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(bib, 'utf8'), ctx); const lista = []; strings(JSON.parse(JSON.stringify(ctx.window.DATA.bib || {})), lista); strings(JSON.parse(JSON.stringify(ctx.window.DATA.edital || {})), lista); lista.forEach(([s]) => add(s, 'data/biblioteca.js')); }
  return achados;
}

const APLICADOR = `
/* Troca ⟦tex⟧ por <img> em todo texto de DATA (conteúdo das estações e da Biblioteca). */
(function(){
  var M=window.FM_META, RE=/⟦(!?)([\\s\\S]+?)⟧/g;
  function h(s){var x=0x811c9dc5;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0;}return ('00000000'+x.toString(16)).slice(-8);}
  function img(_,b,t){t=t.trim();var k=h((b?'B':'I')+t),m=M[k];if(!m)return t;var q=function(s){return s.replace(/"/g,'&quot;');};
    return '<img class="fm'+(b?' fm-b':'')+'" src="img/fm/'+k+'.svg" alt="'+q(m.a)+'" width="'+m.w+'ex" height="'+m.h+'ex" style="width:'+m.w+'ex;height:'+m.h+'ex;vertical-align:'+m.v+'ex" loading="lazy" decoding="async">';}
  function f(s){return s.indexOf('⟦')<0?s:s.replace(RE,img);}
  function walk(o){ if(!o||typeof o!=='object') return; for(var k in o){ var v=o[k]; if(typeof v==='string') o[k]=f(v); else if(v&&typeof v==='object') walk(v); } }
  window.FM_TEXT=f; walk(window.DATA);
})();
`;

function principal() {
  const modo = process.argv[2] || '';
  const achados = colhe();
  if (modo === '--lista') { for (const [k, a] of achados) console.log(k, a.bloco ? '!' : ' ', a.n + 'x', [...a.onde].join(','), '|', a.tex); console.log(achados.size, 'fórmulas'); return; }
  fs.mkdirSync(OUT, { recursive: true });
  const meta = {}; const falta = []; const usados = new Set();
  for (const [k, a] of [...achados].sort()) {
    usados.add(k + '.svg');
    const arq = path.join(OUT, k + '.svg');
    let r;
    try { r = render(a.tex, a.bloco); } catch (e) { console.error('FALHA ao renderizar', JSON.stringify(a.tex), e.message); process.exitCode = 1; continue; }
    meta[k] = r.meta;
    if (!fs.existsSync(arq) || fs.readFileSync(arq, 'utf8').replace(/\r\n/g, '\n') !== r.file) { if (modo === '--check') falta.push(k + ' ' + a.tex); else fs.writeFileSync(arq, r.file); }
  }
  const sobras = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => f.endsWith('.svg') && !usados.has(f)) : [];
  const js = `/* GERADO por tools/fm.mjs: não edite. Metadados das imagens de fórmulas (img/fm/*.svg) e o aplicador que troca ⟦tex⟧ por <img>. */\nwindow.FM_META=${JSON.stringify(meta)};${APLICADOR}`;
  if (modo === '--check') {
    const velho = !fs.existsSync(META) || fs.readFileSync(META, 'utf8').replace(/\r\n/g, '\n') !== js;
    if (falta.length || sobras.length || velho) { console.error('fm: desatualizado.', falta.length ? 'SVG faltando/velho: ' + falta.slice(0, 5).join(' | ') : '', sobras.length ? 'sobras: ' + sobras.slice(0, 5).join(',') : '', velho ? 'data/fm.js velho' : ''); process.exit(1); }
    console.log(`fm OK: ${achados.size} fórmulas em imagem`); return;
  }
  for (const s of sobras) fs.unlinkSync(path.join(OUT, s));
  fs.writeFileSync(META, js);
  console.log(`fm: ${achados.size} fórmulas, ${sobras.length} SVG removidos`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) principal();

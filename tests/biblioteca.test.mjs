/* Censo de Ouro: testes dos dados da Biblioteca e da Arena (sem navegador): fórmulas, glossário, números-âncora,
   unidades e o Anexo III do edital. Rodar: node tests/biblioteca.test.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); };
/* Os marcadores ⟦ ⟧ (e o ! de abertura) são do fm.mjs: somem antes de comparar o texto. */
const norm = s => String(s).replace(/⟦!?|⟧/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* Estações que existem para esta biblioteca: CT1..CT7, PT1..PT4, MT1..MT5 (conteudo/*.json). CT8, PT5 e MT6 estão sendo
   escritas em paralelo e ficam de fora até o briefing mandar incluí-las. */
const EXISTENTES = /^(CT[1-8]|PT[1-5]|MT[1-6])$/;
const stationIds = new Set(
  fs.readdirSync(path.join(ROOT, 'conteudo')).filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'conteudo', f), 'utf8')).id)
    .filter(id => EXISTENTES.test(id))
);
const built = [...stationIds];

/* Anexo III do edital 03/2026 (Cesgranrio, Recenseador do IBGE), texto do PDF oficial em ftp.ibge.gov.br. */
const ANEXO3_PT = 'I - Compreensão de texto. II - Significação das palavras: sinônimos, antônimos e homônimos. III - Pontuação. Estrutura e sequência lógica de frases e parágrafos. IV - Ortografia oficial. Acentuação gráfica. V - Classes das palavras. VI - Concordância nominal e verbal. VII - Regência nominal e verbal. VIII - Emprego dos verbos regulares e irregulares. Vozes dos verbos. IX – Emprego dos pronomes.';
const ANEXO3_MAT = 'I - Números naturais: operações e propriedades. Múltiplos e divisores. Problemas. II - Números inteiros e racionais: operações e propriedades. Problemas. III - Números e grandezas proporcionais. Razão e proporção. Divisão proporcional. Regra de três simples. Porcentagem. IV - Equações do 1º grau. Problemas. V - Medidas de comprimento, superfície, volume, massa e tempo. Conversão de medidas. Sistema métrico decimal. VI - Cálculo de áreas, perímetros e volumes. VII - Leitura e interpretação de tabelas, gráficos e quadros informativos. VIII - Leitura e interpretação de mapas, croquis, esquemas e representações gráficas.';

/* Fontes da apostila (CT): usadas para conferir os números de CT e das âncoras de apostila. */
const fontesTxt = ['apostila-12-censo-completa.txt', 'ct1.txt', 'ct2.txt', 'ct3.txt', 'ct4.txt', 'ct5.txt', 'ct6.txt', 'ct7.txt']
  .map(f => fs.readFileSync(path.join(ROOT, 'fontes', f), 'utf8')).join('\n')
  .replace(/\s+/g, ' ').replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* Números de uma frase de apostila, sem as referências de página ("p. 36 e 37") e sem o separador de milhar. */
const numeros = s => (norm(s).replace(/p\.\s*\d[\d\s,e–-]*/g, '').match(/\d+(?:[.,]\d+)*/g) || [])
  .map(t => t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1'));
const naFonte = tok => new RegExp(`(?<![\\d,.])${esc(tok)}(?![\\d])`).test(fontesTxt);

/* ---- carregar data/biblioteca.js num contexto isolado, como o index.html faz ---- */
const ctx = vm.createContext({ window: {} });
const src = fs.readFileSync(path.join(ROOT, 'data', 'biblioteca.js'), 'utf8');
vm.runInContext(src, ctx, { filename: 'data/biblioteca.js' });
const D = ctx.window.DATA;
const B = D && D.bib;
check(B && Array.isArray(B.formulas) && Array.isArray(B.glos) && Array.isArray(B.ancoras) && Array.isArray(B.unidades), 'biblioteca: DATA.bib não carregou');
check(D && Array.isArray(D.edital), 'edital: DATA.edital não carregou');

if (B && D && Array.isArray(D.edital)) {
  /* ---- Fórmulas ---- */
  check(B.formulas.length >= 25, `fórmulas: ${B.formulas.length} (mínimo 25)`);
  const ids = new Set();
  for (const f of B.formulas) {
    check(!ids.has(f.id), `fórmula ${f.id}: id repetido`); ids.add(f.id);
    check(/^MT\d$/.test(f.mod) && stationIds.has(f.mod), `fórmula ${f.id}: estação ${f.mod} não é de Matemática ou não existe`);
    check(f.nome && f.nome.length > 5 && f.f && f.f.length > 2, `fórmula ${f.id}: falta nome ou fórmula`);
    check(f.sim.length > 0 && f.sim.every(s => s[0] && s[1] && s[2] && s[2] !== '—'), `fórmula ${f.id}: todo símbolo precisa de nome e unidade`);
    check(Array.isArray(f.erros) && f.erros.length === 3, `fórmula ${f.id}: precisa de exatamente 3 fórmulas erradas`);
    for (const e of f.erros) check(e[0] && e[1] && e[1].length >= 20 && /\.$/.test(norm(e[1])), `fórmula ${f.id}: erro sem explicação clara (\"${norm(e[0])}\")`);
    const alt = [f.f, ...f.erros.map(e => e[0])].map(norm);
    check(new Set(alt).size === 4, `fórmula ${f.id}: alternativas repetidas`);
    /* Chaves são permitidas dentro de ⟦ ⟧ (LaTeX); fora deles, chave sobrando é {V} sem converter. */
    check(!/[{}]/.test([f.f, ...f.erros.map(e => e[0]), ...f.sim.map(s => s[0])].join('').replace(/⟦[\s\S]*?⟧/g, '')), `fórmula ${f.id}: chave sem converter`);
  }
  for (const id of built.filter(i => i.startsWith('MT') && i !== 'MT6')) check(B.formulas.some(f => f.mod === id), `fórmulas: nenhuma fórmula da estação ${id}`);

  /* ---- Glossário ---- */
  check(B.glos.length >= 90, `glossário: ${B.glos.length} termos (mínimo 90)`);
  const termos = new Set();
  for (const g of B.glos) {
    const t = norm(g.t).toLowerCase();
    check(!termos.has(t), `glossário: termo repetido \"${g.t}\"`); termos.add(t);
    check(stationIds.has(g.mod), `glossário \"${g.t}\": estação ${g.mod} não existe`);
    const d = norm(g.d);
    check(d.length >= 30 && /\.$/.test(d), `glossário \"${g.t}\": definição curta ou sem ponto final`);
    /* CT: a definição é da apostila, então cada número tem de estar nas fontes/. */
    if (/^CT\d$/.test(g.mod)) for (const n of numeros(g.t + ' ' + g.d)) check(naFonte(n), `glossário \"${g.t}\": número ${n} não aparece em fontes/`);
  }
  const porEstacao = {}; B.glos.forEach(g => { porEstacao[g.mod] = (porEstacao[g.mod] || 0) + 1; });
  for (const id of built.filter(i => !['CT8', 'PT5', 'MT6'].includes(i))) check((porEstacao[id] || 0) >= 4, `glossário: a estação ${id} tem só ${porEstacao[id] || 0} termos (mínimo 4)`);

  /* ---- Números-âncora ---- */
  check(B.ancoras.length >= 25, `âncoras: ${B.ancoras.length} (mínimo 25)`);
  for (const a of B.ancoras) {
    check(a.g && a.n && a.t, `âncora \"${a.n}\": falta grupo, número ou texto`);
    check(stationIds.has(a.mod), `âncora \"${a.n}\": estação ${a.mod} não existe`);
    check(['edital', 'apostila', 'mat'].includes(a.src), `âncora \"${a.n}\": src deve ser edital, apostila ou mat`);
    if (a.src === 'apostila') {
      check(/^CT\d$/.test(a.mod), `âncora \"${a.n}\": é da apostila, mas a estação é ${a.mod}`);
      for (const n of numeros(a.n + ' ' + a.t)) check(naFonte(n), `âncora \"${a.n}\": número ${n} não aparece em fontes/`);
    }
  }

  /* ---- Unidades ---- */
  check(B.unidades.length >= 12, `unidades: ${B.unidades.length} pares (mínimo 12)`);
  for (const u of B.unidades) {
    check(stationIds.has(u.mod), `unidade \"${u.g}\": estação ${u.mod} não existe`);
    check(u.fam && u.g && u.u, `unidade \"${u.g}\": falta grandeza, unidade ou família`);
    const outras = new Set(B.unidades.filter(x => x.u !== u.u).map(x => x.u));
    check(outras.size >= 3, `unidade \"${u.g}\": faltam alternativas`);
    /* Rótulo com nota ou texto extra (ou um \"adimensional\" diferente do padrão) vira distrator também correto no jogo. */
    check(!/;/.test(u.u) && (!/adimensional/.test(u.u) || u.u === 'adimensional (não tem unidade)'), `unidade \"${u.u}\": rótulo que serviria de resposta a outra grandeza`);
  }

  /* ---- Casos do "Entra no Censo?": regra com trecho literal da apostila ---- */
  const apostila = fs.readFileSync(path.join(ROOT, 'fontes', 'apostila-12-censo-completa.txt'), 'utf8').replace(/\s+/g, ' ');
  check(B.casos.length >= 20, 'casos: menos de 20');
  check(B.casos.some(c => c.v) && B.casos.some(c => !c.v), 'casos: faltam os dois tipos de resposta');
  for (const c of B.casos) {
    check(stationIds.has(c.mod) && typeof c.v === 'boolean' && c.s && c.why && c.p >= 1 && c.p <= 68, `caso "${c.s}": campos incompletos`);
    check(apostila.includes(c.fonte), `caso "${c.s}": o trecho "${c.fonte}" não está na apostila`);
  }

  /* ---- Edital: Anexo III (Português e Matemática) e apostila (CT) ---- */
  const ed = D.edital;
  check(ed.length === 3, 'edital: precisa de três blocos (Português, Matemática e Conhecimentos Técnicos)');
  const subIds = ed.flatMap(i => i.sub.map(s => s.id));
  check(new Set(subIds).size === subIds.length, 'edital: subitem repetido');
  const bloco = n => ed.find(i => i.n === n);
  const port = bloco('Port'), mat = bloco('Mat'), ct = bloco('CT');
  check(port && port.sub.length === 9, 'edital: Língua Portuguesa precisa dos itens I a IX do Anexo III');
  check(mat && mat.sub.length === 8, 'edital: Matemática precisa dos itens I a VIII do Anexo III');
  check(ct && ct.sub.length === 7, 'edital: Conhecimentos Técnicos precisa das sete partes da apostila (CT1 a CT7)');
  for (const s of (port ? port.sub : [])) check(ANEXO3_PT.includes(norm(s.t)), `edital ${s.id}: \"${s.t}\" não está no Anexo III (Português)`);
  for (const s of (mat ? mat.sub : [])) check(ANEXO3_MAT.includes(norm(s.t)), `edital ${s.id}: \"${s.t}\" não está no Anexo III (Matemática)`);
  for (const s of ed.flatMap(i => i.sub)) {
    check(Array.isArray(s.mods) && s.mods.length > 0, `edital ${s.id}: sem estação`);
    for (const m of s.mods) check(stationIds.has(m), `edital ${s.id}: aponta para ${m}, que não existe`);
  }
  for (const s of (ct ? ct.sub : [])) check(s.mods.includes(s.id), `edital ${s.id}: deve apontar para a própria estação`);
  /* Cada estação de Português e Matemática existente tem de ser coberta por algum subitem do Anexo III. */
  const cobertas = new Set(ed.flatMap(i => i.sub.flatMap(s => s.mods)));
  for (const id of built.filter(i => !i.startsWith('CT'))) check(cobertas.has(id), `edital: a estação ${id} não cobre nenhum subitem do Anexo III`);
}

if (fails.length) { console.error(`FALHOU (${fails.length}):\n- ` + fails.join('\n- ')); process.exit(1); }
console.log(`biblioteca OK: ${B.formulas.length} fórmulas, ${B.glos.length} termos, ${B.ancoras.length} números-âncora, ${B.unidades.length} unidades, edital com ${D.edital.reduce((n, i) => n + i.sub.length, 0)} subitens (Anexo III + apostila)`);

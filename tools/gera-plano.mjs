/* Gera data/plano.js (DATA.plan): plano de 28/11/2026 a 30/01/2027 para a prova de 31/01/2027.
   Uso: node tools/gera-plano.mjs   (depois, node tools/registra-estacoes.mjs). Nunca edite data/plano.js à mão.
   Tarefa: {k, a, t}. k = mod (estação a, marca sozinha), rev (reabrir a estação a na aba Questões), game (jogo a), sim (foco a),
   erros, refazer, novos, painel, bib (aba a), out (fora do app). Fases: 1 primeira passada, 2 segunda passada, 3 simulados, 4 véspera. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const existe = id => fs.existsSync(path.join(ROOT, 'data', 'estacoes', id + '.js'));
const PESO = { CT1: 3, CT2: 4, CT3: 3, CT4: 4, CT5: 3, CT6: 4, CT7: 4, CT8: 5, PT1: 5, PT2: 2, PT3: 2, PT4: 3, PT5: 3, MT1: 3, MT2: 4, MT3: 2, MT4: 2, MT5: 2, MT6: 2 };
const TITULO = {};
for (const id of Object.keys(PESO)) if (existe(id)) { const m = fs.readFileSync(path.join(ROOT, 'data', 'estacoes', id + '.js'), 'utf8').match(/"title":\s*"([^"]+)"/); TITULO[id] = m ? m[1] : id; }
const ids = Object.keys(TITULO);

/* INICIO: dia em que a primeira passada começa (padrão 07/12/2026, depois da outra prova do estudante em 06/12). Antes dele, só manutenção leve. */
const INICIO = process.env.INICIO || '2026-12-07';
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const dias = [];
for (let d = new Date('2026-11-28T12:00:00Z'); d <= new Date('2027-01-30T12:00:00Z'); d = new Date(d.getTime() + 864e5)) dias.push(new Date(d));
const iso = d => d.toISOString().slice(0, 10);
const rot = d => `${SEMANA[d.getUTCDay()]} ${iso(d).slice(8)}/${iso(d).slice(5, 7)}`;

/* Fase 1: primeira passada, intercalando as três linhas (CT, PT, MT) para não passar dias seguidos só em uma. */
const ct = ids.filter(i => i.startsWith('CT')), pt = ids.filter(i => i.startsWith('PT')), mt = ids.filter(i => i.startsWith('MT'));
const ordem1 = [];
for (let i = 0; i < Math.max(ct.length, pt.length, mt.length); i++) for (const l of [ct, pt, mt]) if (l[i]) ordem1.push(l[i]);
/* Integração (CT8) e as de mais peso ficam no fim da primeira passada: vêm depois das teorias que costuram. */
const fase1 = [...ordem1.filter(i => i !== 'CT8'), ...(ids.includes('CT8') ? ['CT8'] : [])];
const porPeso = ids.slice().sort((a, b) => PESO[b] - PESO[a]);

const M = a => ({ k: 'mod', a });
const R = (a, t) => ({ k: 'rev', a, t });
const T = (k, a, t) => (t ? { k, a, t } : { k, a });
const O = t => ({ k: 'out', t });
const leve = d => ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'].includes(iso(d));

const provasReais = [['p17:PME', 'Recenseador 2017 (FGV, 40 questões)'], ['p10:PMAE', 'Recenseador 2010 (Cesgranrio, 50 questões)']];
const plano = [];
const n1 = fase1.length;
let seg = 0, jogos = 0;
const i0 = Math.max(0, dias.findIndex(d => iso(d) >= INICIO));
dias.forEach((d, idx0) => {
  const di = iso(d), fim = di >= '2027-01-25', f3 = di >= '2027-01-11', idx = idx0 - i0, f2 = idx >= n1 + 2;
  let foco, tasks = [], fase;
  if (idx < 0) {
    fase = 'pausa · manutenção';
    if (di === '2026-12-06') { foco = 'Dia de outra prova: sem estudo do IBGE'; tasks = [O('Descansar e fazer a outra prova. O plano do IBGE começa amanhã.')]; }
    else { foco = 'Manutenção leve (a outra prova vem primeiro)'; tasks = [T('game', 'cards', 'Cartões vencidos: 10 minutos, só para não esquecer')]; }
  } else if (idx < n1 + 2 && !f2) {
    fase = 'fase 1 · primeira passada';
    if (idx < n1) {
      const id = fase1[idx], ant = idx > 0 ? fase1[idx - 1] : null;
      foco = `${id} · ${TITULO[id]}`;
      tasks.push(M(id));
      if (ant) tasks.push(R(ant, `Refazer as questões que errou em ${ant}`));
      tasks.push(T('game', ['cards', 'vf', 'formula', 'unid', 'traps'][jogos++ % 5], 'Arena: um jogo curto para fixar'));
      if (leve(d)) tasks.pop();
    } else {
      foco = 'Biblioteca e pontos fracos';
      tasks = [T('bib', 'formulas', 'Biblioteca: formulário e números-âncora'), T('erros', null, 'Caderno de erros'), T('game', 'cards', 'Cartões de véspera')];
    }
  } else if (!f3) {
    fase = 'fase 2 · segunda passada';
    const id = porPeso[seg++ % porPeso.length];
    const linha = id.slice(0, 2) === 'CT' ? 'EL' : id.slice(0, 2) === 'MT' ? 'MT' : 'PT';
    foco = `Reforço: ${id} · ${TITULO[id]}`;
    tasks = [R(id, `Questões de ${id}: refazer sem consultar a teoria`), T('sim', linha, `Simulado de 20 questões (${linha === 'EL' ? 'Conhecimentos Técnicos' : linha === 'MT' ? 'Matemática' : 'Português'})`), T('erros', null, 'Caderno de erros')];
    if (leve(d)) tasks = tasks.slice(0, 2);
  } else if (!fim) {
    fase = 'fase 3 · simulados completos';
    const dow = d.getUTCDay();
    if (dow === 0 && provasReais.length) { const pr = provasReais.shift(); foco = `Prova real: ${pr[1]}`; tasks = [T('prova', pr[0], `Prova real de ${pr[1]}: inteira, cronometrada, sem consulta`), T('erros', null, 'Caderno de erros da prova'), T('refazer', null, 'Refazer os erros')]; }
    else if (dow === 0 || dow === 3) { foco = 'Simulado completo (60 questões, 4 horas)'; tasks = [T('sim', 'tudo', 'Simulado completo: 60 questões, 4 horas, sem pausa'), T('erros', null, 'Caderno de erros do simulado'), T('refazer', null, 'Refazer os erros')]; }
    else { const id = porPeso[seg++ % porPeso.length]; foco = `Pontos fracos e ${id}`; tasks = [T('sim', 'fracos', 'Meus pontos fracos: 20 questões'), R(id, `Revisar ${id}`), T('game', ['cards', 'vf', 'traps'][seg % 3], 'Arena: cartões ou V/F')]; }
  } else if (di < '2027-01-30') {
    fase = 'fase 4 · véspera';
    foco = 'Revisão leve: só reler';
    tasks = [T('game', 'cards', 'Cartões de véspera'), T('bib', 'anc', 'Biblioteca: números-âncora'), T('erros', null, 'Caderno de erros (só ler)')];
  } else {
    fase = 'fase 4 · véspera';
    foco = 'Véspera: descansar';
    tasks = [O('Conferir documento com foto, caneta preta, local e horário do comprovante'), T('bib', 'anc', 'Números-âncora (só ler, 15 minutos)'), O('Dormir cedo')];
  }
  plano.push({ d: di, l: rot(d), foco, fase, tasks });
});

const js = `/* Gerado por tools/gera-plano.mjs. Não edite à mão: mude o gerador e rode de novo. Plano de 28/11/2026 a 30/01/2027 (primeira passada a partir de ${INICIO.slice(8)}/${INICIO.slice(5, 7)}); prova em 31/01/2027 (domingo).
   Datas e regras da prova: Edital 03/2026 (Cesgranrio). Os pesos por estação são estimativa (docs/CALIBRACAO-PROVAS.md). */
(function (D) { D.plan = ${JSON.stringify(plano)}; })(window.DATA);
`;
fs.writeFileSync(path.join(ROOT, 'data', 'plano.js'), js);
console.log(`plano: ${plano.length} dias, ${plano.reduce((a, p) => a + p.tasks.length, 0)} tarefas, estações: ${ids.length}`);

/* Ajusta o motor copiado do Elétrica de Ouro às regras da prova de Recenseador do IBGE (Edital 03/2026, Cesgranrio).
   Cada troca exige a contagem exata de ocorrências; rode uma vez depois de gerar o app (idempotente: marca em index.html).
   O motor continua com a estrutura do Elétrica (blocos, simulado, painel); aqui só se corrigem linhas, nomes, regras e textos
   que ficariam falsos para esta prova. Plano completo de parametrização: docs/BASE-REUTILIZAVEL.md do repo do motor. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = path.join(ROOT, 'index.html');
let s = fs.readFileSync(F, 'utf8');
const crlf = s.includes('\r\n');
s = s.replace(/\r\n/g, '\n');

const falhas = [];
const troca = (de, para, n = 1) => {
  const c = s.split(de).length - 1;
  if (c === 0 && n > 0 && s.includes(para)) return; /* já aplicada */
  if (c !== n) { falhas.push(`${n} esperado, ${c} achado: ${de.slice(0, 90)}`); return; }
  s = s.split(de).join(para);
};
/* troca por expressão regular (uma ocorrência) */
const trocaRe = (re, para, desc) => { if (s.includes(para)) return; const m = s.match(re); if (!m) { falhas.push('não achei: ' + desc); return; } s = s.replace(re, () => para); };

/* Linhas e blocos: CT = Conhecimentos Técnicos (vol EL, linha E), Português (P), Matemática (X). */
troca("const STUDY_LINES = ['E'];", "const STUDY_LINES = ['E','P','X']; /* ajusta-motor: ibge */");
troca("const LINES = {E:{name:'Conteúdo',vol:'EL'}};", "const LINES = {E:{name:'Conhecimentos Técnicos',vol:'EL'},P:{name:'Português',vol:'PT'},X:{name:'Matemática',vol:'MT'}};");
troca("/* Blocos da prova: 40 específicas (vol EL) e 20 gerais, 10 de Matemática (vol MT) e 10 de Português (vol PT). Corte: 50% em cada bloco; zerar Português ou Matemática elimina. */",
      "/* Blocos da prova (Edital 03/2026): 30 de Conhecimentos Técnicos (vol EL), 15 de Português (PT) e 15 de Matemática (MT). Aprovação: 18 de 60 pontos (30%) e ao menos 1 ponto em cada disciplina. */");
troca("EL:{name:'Específicas',lines:['E','M','I','A','N']}", "EL:{name:'Conhecimentos Técnicos',lines:['E']}");
troca("EL:{name:'Específicas',lines:['E']}", "EL:{name:'Conhecimentos Técnicos',lines:['E']}", 0);
troca("if(!PESO23.P1) PESO23.P1=10; /* questões 1 a 10 de 2023 são de Português; ficam null no mapa para não mexer na ordem do Plano */\n", '');

/* Rótulos "Específicas" */
troca("c.vol==='PT'?'Português':'Específicas'}", "c.vol==='PT'?'Português':'Conhecimentos Técnicos'}");
troca("q.vol==='PT'?'Português':'Específicas'; }", "q.vol==='PT'?'Português':'Conhecimentos Técnicos'; }");
troca("['EL','Específicas']", "['EL','Conhecimentos Técnicos']");
troca('Revisar as específicas', 'Revisar Conhecimentos Técnicos');
troca("ring('ESP','Específicas'", "ring('CT','Técnicos'");
troca('<div class="l">Específicas</div>', '<div class="l">Técnicos</div>');

/* Regras de aprovação */
troca('<b>Corte: 50% em cada bloco</b><small>específicas ≥ 20/40 · gerais ≥ 10/20 · zerar Português ou Matemática elimina</small>',
      '<b>Aprovação: 18 de 60 pontos (30%)</b><small>e ao menos 1 ponto em cada disciplina · desempate: Conhecimentos Técnicos, depois Matemática</small>');
troca('Na prova, é eliminado quem fizer menos de 50% em cada bloco (específicas e gerais) ou zerar Português ou Matemática.',
      'Na prova, é eliminado quem fizer menos de 18 pontos no total (30%) ou não pontuar em alguma disciplina (edital 03/2026, item 11.1). Não há desconto por erro: marque sempre uma alternativa.');
troca('(o corte é 50% em cada um)', '(a aprovação é 18 de 60 pontos no total, com ao menos 1 ponto em cada disciplina)');
troca('A linha preta marca o corte: 50% em cada bloco. A barra é o seu acerto de primeira aqui.', 'A aprovação vale 18 de 60 pontos (30%) no total, com ao menos 1 ponto em cada disciplina. A barra é o seu acerto de primeira aqui.');
troca('O que ranqueia é a nota das 40 questões específicas, então não adianta passar no corte de Português e Matemática e ficar fraco em Censo.',
      'Conhecimentos Técnicos vale 30 das 60 questões e é o primeiro critério de desempate, então não adianta ir bem em Português e Matemática e ficar fraco no Censo.');
trocaRe(/function chanceCortes\(\)\{[\s\S]*?\n\}\n/, `function chanceCortes(){
  const el=volStats('EL'), mt=volStats('MT'), pt=volStats('PT'), P=s=>(s.ok+2)/(s.done+4);
  if(el.done<15||mt.done<8||pt.done<8) return null;
  const a=binom(30,P(el)), b=binom(15,P(mt)), c=binom(15,P(pt)); let t=0;
  a.forEach((x,i)=>b.forEach((y,j)=>c.forEach((z,k)=>{ if(i+j+k>=18&&i>=1&&j>=1&&k>=1) t+=x*y*z; })));
  return {t};
}
`, 'chanceCortes');
troca('<b>Específicas (20 de 40) ${Math.round(c.e*100)}%</b> · <b>Gerais (10 de 20, sem zerar nenhuma) ${Math.round(c.g*100)}%</b>', '<b>Aprovação (18 de 60 e ao menos 1 em cada disciplina) ${Math.round(c.t*100)}%</b>');
troca('Chance estimada de passar nos cortes, se a prova fosse', 'Chance estimada de passar, se a prova fosse');
troca('responda pelo menos 15 questões específicas e 8 de cada geral', 'responda pelo menos 15 questões de Conhecimentos Técnicos e 8 de cada uma das outras');
troca("{ok:bl.every(b=>b.done>=20&&b.ok/b.done>=0.6), t:'Acerto de primeira em 60% ou mais nos três blocos (margem de 10 pontos sobre o corte de 50%), com pelo menos 20 respostas em cada'",
      "{ok:bl.every(b=>b.done>=20&&b.ok/b.done>=0.6), t:'Acerto de primeira em 60% ou mais nas três disciplinas (a aprovação pede 30% no total; a margem é de folga), com pelo menos 20 respostas em cada'");

/* Textos presos à prova de 2023 do Elétrica */
troca("'Comece pela estação que mais pesou na prova de 2023.'", "'Comece pela estação que mais pesa na prova.'");
troca('A missão escolhe as estações pelo peso de cada item do edital na prova de 2023 e pelo que você errou aqui. Itens que caíram mais vêm primeiro.',
      'A missão escolhe as estações pelo peso estimado de cada assunto na prova (Conhecimentos Técnicos vale 30 das 60 questões) e pelo que você errou aqui.');
troca("${plural(PESO23[m.id]||0,'questão','questões')} em 2023", "${plural(PESO23[m.id]||0,'questão','questões')} na prova (estimativa)", 2);
troca("['recal','Recalibração'],", '');
troca('em que cada item do edital caiu na prova de 2023, com pelo menos', 'estimada de cada assunto na prova, com pelo menos');
troca('A linha preta é o seu acerto no mesmo item na prova de 2023.', 'A linha preta é o seu acerto no mesmo item na última prova completa.');
troca('Faça a prova de 2023 (aba Provas) para ganhar a linha de referência de cada item.', 'Este painel mostra seu acerto por item do edital.');
troca(' Entre parênteses, quantas questões o item teve em 2023.', '');
troca('Primeira passada (16 a 24/11): as estações vêm na ordem do peso de cada estação na prova de 2023. Depois, simulado, pontos fracos e provas reais; a véspera é só para reler. A nota que ranqueia é a das 40 questões específicas (a de Português e Matemática soma depois e só elimina abaixo de 50%).',
      'As estações vêm na ordem do peso de cada assunto na prova. Depois, simulado e pontos fracos; a véspera é só para reler. A prova soma 60 pontos (aprovação: 18, com ao menos 1 em cada disciplina) e o desempate começa por Conhecimentos Técnicos.');
troca('A prova IBGE 2023 (Recenseador) entra aqui em breve, recortada por questão e com o gabarito oficial.', 'O app não tem provas anteriores. A Cesgranrio divulga o caderno e o gabarito preliminar depois da prova de 31/01/2027.');
troca('Cada questão vale 1,0 ponto (capa do caderno): 20 nas Gerais (Português + Matemática) e 40 nas Específicas. Pelo edital de 2026 (7.1.4.3), é eliminado quem fizer menos de 50% dos pontos nas Específicas ou nas Gerais, ou zerar Português ou Matemática. Questão anulada vale ponto para todos (9.1.4).',
      'Cada questão vale 1,0 ponto: 15 de Português, 15 de Matemática e 30 de Conhecimentos Técnicos. Pelo edital 03/2026 (item 11.1), é aprovado quem fizer ao menos 18 pontos no total e ao menos 1 ponto em cada disciplina. Questão anulada vale ponto para todos (item 10.39.8).');
troca('Na Cesgranrio toda questão vale o mesmo: as fáceis são os pontos mais baratos', 'Na prova toda questão vale 1 ponto: as fáceis são os pontos mais baratos');
troca('prova do IBGE (Cesgranrio, nível médio, Recenseador)', 'prova do IBGE (Cesgranrio, nível fundamental, Recenseador)', 2);

troca('pesou mais em 2023', 'pesa mais na prova');
troca('ela já escolhe a próxima estação pelo peso na prova de 2023.', 'ela já escolhe a próxima estação pelo peso na prova.');
/* O motor usa a armadilha 'conteudo' como padrão (ansRec), mas TRAPS não a define: sem isto, errar uma alternativa dessas trava a tela. */
troca("const TRAPS = {\n  oposto:", "const TRAPS = {\n  conteudo:{name:'Conceito errado',tip:'A alternativa afirma algo que não confere com o conteúdo. Volte ao trecho da estação e compare palavra por palavra.'},\n  oposto:");
s = s.replace('<script src="data/estacoes/EX1.js"></script>\n', '');
if (falhas.length) { console.error('FALHOU (' + falhas.length + '):\n- ' + falhas.join('\n- ')); process.exit(1); }
fs.writeFileSync(F, crlf ? s.replace(/\n/g, '\r\n') : s);
console.log('motor ajustado');

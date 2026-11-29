p='tests/vies.test.mjs'; s=open(p,encoding='utf8').read()
i=s.index("// base decorativa"); j=s.index("if (process.argv.includes('--relatorio'))")
new = r'''// Texto-base (a prova real de 2017 tem 100% das questões de Português ancoradas em texto, até as de gramática: citam um trecho).
// Regra: questão com "base" precisa citar entre aspas, no enunciado, um trecho (>= 12 caracteres) que está NO texto-base,
// ou mandar ler o texto ("texto", "parágrafo", "autor"). Texto-base que a pergunta não usa é decorativo = erro.
const norm = t => strip(t).toLowerCase().replace(/[“”"«»‘’']/g, '"').replace(/\s+/g, ' ');
const aspas = t => [...String(t).matchAll(/[“"«]([^”"»]{12,}?)[”"»]/g)].map(m => norm(m[1]));
let comBase = 0, totalPT = 0;
for (const [id, qs] of Object.entries(est)) {
  if (!id.startsWith('PT')) continue;
  qs.forEach((q, n) => {
    totalPT++;
    if (!q.base || !q.base.length) return;
    comBase++;
    const corpo = norm(q.base.join(' '));
    const cita = aspas(q.cmd).some(a => corpo.includes(a.replace(/\.\.\.|…/g, '').trim()));
    const manda = /\b(texto|parágrafo|autor|autora)\b/i.test(strip(q.cmd));
    if (!cita && !manda) erros.push(`${id} q${n + 1}: texto-base decorativo (o enunciado não cita trecho do texto nem manda ler o texto)`);
  });
}
const pb = Math.round(100 * comBase / totalPT);
rel.push(`== PT: ${comBase}/${totalPT} = ${pb}% das questões ancoradas em texto-base (mínimo 50%)`);
if (pb < 50) erros.push(`PT: só ${pb}% das questões têm texto-base (mínimo 50%; a prova real tem quase 100%)`);
'''
s=s[:i]+new+s[j:]
s=s.replace("   4. Questão com texto-base (\"base\"): a pergunta tem de citar o texto (trecho, \"texto\", \"parágrafo\", \"linha\", \"autor\", \"segundo\")\n      OU a alternativa certa precisa usar palavra do texto (base decorativa = erro).","   4. Questão com texto-base (\"base\"): o enunciado tem de citar entre aspas um trecho que está no texto OU mandar ler o texto; e >= 50% das questões de PT têm texto-base.")
open(p,'w',encoding='utf8').write(s)

D='C:/Users/User/censo-de-ouro/'
SRC={'CT1':'fontes/ct1.txt (apostila p. 3-22)','CT2':'fontes/ct2.txt','CT3':'fontes/ct3.txt (p. 23-31)','CT4':'fontes/ct4.txt (p. 32-42)','CT5':'fontes/ct5.txt (p. 43-50)','CT6':'fontes/ct6.txt (p. 51-58)','CT7':'fontes/ct7.txt (p. 59-68)','CT8':'fontes/apostila-12-censo-completa.txt (apostila inteira, p. 3-68; a estação CT8 junta casos de campo que cruzam várias partes)'}
T="""# Briefing de subagente: APROFUNDAR a teoria da estação {ID} (Conhecimentos Técnicos)

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026), pasta C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...). O usuário tem TDAH e estuda pelo celular.

PEDIDO DO USUÁRIO: a teoria está rasa. Deixe-a MAIS PROFUNDA, mas ao mesmo tempo DIDÁTICA. Só Conhecimentos Técnicos.

FONTE ÚNICA DE FATOS: {SRC}. Leia a fonte inteira e o html atual (campo "html" de conteudo/{ID}.json), além de conteudo/{ID}.json (itens, resumo) para saber o que já existe, e de 6 questões de conteudo/{ID}.json e conteudo/extra/{ID}.extra.json (ou conteudo/extra/{ID}.dificil.extra.json) para ver COMO A PROVA COBRA o assunto. Leia também docs/PADRAO-PROVA.md (o que a prova real pergunta) e a skill C:/Users/User/AppData/Local/hermes/skills/software-development/analisa-questoes-prova/SKILL.md só pela seção 2.

COMO APROFUNDAR (sem inventar fato):
Profundidade vem de EXPLICAR, e não de acrescentar fatos. Para cada tópico da fonte:
1. **Em uma frase**: abra cada seção com um parágrafo curto "Em uma frase: …" (a ideia central).
2. **O porquê**: explique a razão de cada regra, só quando a razão decorrer do texto da apostila ou for lógica direta dele (ex.: se a apostila manda comunicar o supervisor, diga que é para ninguém coletar o mesmo setor duas vezes SE a apostila der esse motivo; se não der, não invente o motivo: diga só a regra).
3. **Como decidir**: transforme as regras em passos numerados ("1. Pergunte… 2. Se sim… 3. Se não…") que o aluno aplica a uma situação de campo.
4. **Casos resolvidos**: 3 a 5 casos de campo por estação (caixa exemplo), com enunciado curto, raciocínio passo a passo e conclusão com a página. O caso deve aplicar regras da apostila, sem criar regra nova nem número que a apostila não tenha. Prefira os casos que a prova cobra.
5. **Confusões comuns**: pares que o aluno troca (ex.: A x B), em lista "A é… / B é…", com o critério que separa os dois (caixa pegadinha). Vale também "o que parece certo e está errado".
6. **Como a prova cobra** (caixa banca): 1 por seção grande, dizendo em 1 ou 2 frases como esse assunto aparece (situação de campo, afirmativas I/II/III, data de referência...), com base nas questões que você leu.
7. **Conexão** (caixa conexao): quando o assunto depende de outra estação, diga qual (ex.: "veja CT5, ponto de referência") sem copiar.
8. **Macete**: no máximo 1 por seção, marcado como <em>macete</em> (recurso de memória nosso, não da apostila), curto.
9. **Checklist final** da estação: lista de 6 a 10 itens "Eu sei explicar…" no fim.
10. **Definições** em caixa conceito (termo em negrito + definição fiel da apostila, com página).

DIDÁTICA PARA TDAH: parágrafos de no máximo 3 linhas; um assunto por seção; subtítulos h3 curtos; listas e passos numerados; termo-chave em <b>; frases diretas, sem enrolação; nada de bloco de texto corrido com mais de 4 linhas.

REGRAS DURAS:
- Todo fato (número, sigla, nome, critério, data, exceção) vem da fonte e leva "(apostila p. N)" ou "(apostila p. N e M)". Sem fonte, não escreva. O que for interpretação sua do texto, diga "Na prática:" e não use número nem nome novo.
- Nunca mudar o sentido da apostila nem "completar" com conhecimento externo sobre IBGE/Censo Agro. Se a apostila se contradiz ou é ambígua, use <span class="confira">…</span> (já há casos: sigla AOR "Assistente" (apostila) x "Agente" (edital); período de referência p. 9 x p. 51).
- Preserve TUDO o que já estava certo no html atual (não perca nenhum conteúdo), reorganizando e ampliando.
- Tags permitidas: <section class="block">, <h2>, <h3>, <p>, <ul>, <ol>, <li>, <b>, <em>, <sub>, <sup>, <span class="confira">, e caixas <div class="box TIPO"><b class="box-t">Título</b><p>…</p></div> com TIPO em exemplo, pegadinha, conceito, banca, conexao. Sem tabelas, imagens, script, estilos inline.
- TAMANHO: de 1800 a 3000 palavras de texto (hoje a estação tem 800 a 1200).
- Atualize também "resumo" (6 a 10 pares [título, html curto], cada um com a regra mais cobrada e a página) e deixe cartoes, vf, qs, itens, id etc. EXATAMENTE como estão.

COMO GRAVAR: escreva um script Python (use a ferramenta de escrever arquivo, não heredoc com aspas) que carrega conteudo/{ID}.json, troca só "html" e "resumo" e regrava com ensure_ascii=False, indent=1 e quebras CRLF ('\\n' -> '\\r\\n'), como o arquivo original. Rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe. Guarde o html novo num arquivo .html separado em C:/Users/User/AppData/Local/hermes/cache/scratch/ para facilitar a leitura. Não rode git, npm, registra-estacoes nem ajusta-motor; não edite outros arquivos.

VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs {ID}  (deve imprimir "conteúdo OK"; máximo 3 tentativas). Depois conte as palavras do html novo (sem tags) e confira que cada "apostila p." citado está entre as páginas da fonte.

RELATÓRIO FINAL (curto): saída real do validador, palavras antes e depois, número de casos resolvidos / caixas pegadinha / banca, e o que NÃO conseguiu conferir (inclusive qualquer trecho em que você interpretou a apostila).
"""
for k in range(1,9):
    i=f'CT{k}'
    open(D+f'docs/briefings/B{51+k-1}-TEORIA-{i}.md','w',encoding='utf8').write(T.format(ID=i,SRC=SRC[i]))
print('ok')

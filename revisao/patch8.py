p='C:/Users/User/censo-de-ouro/data/biblioteca.js'
s=open(p,encoding='utf8').read()
R=[
("Multiplicar dá distância, e não velocidade.","Multiplicar dá km·h, que não é velocidade; distância é v·t."),
("não levam 7.200 horas; multiplicar dá distância.","não levam 7.200 horas; d·v dá km²/h, que não é tempo."),
("Elevou o raio ao cubo: isso não é área; é a unidade de volume da esfera.","Elevou o raio ao cubo: o resultado sai em m³, unidade de volume, e não de área."),
("['a : b', 'razão, lida como \"a para b\"', ADI]","['a : b', 'razão, lida como \"a para b\"', 'adimensional se a e b têm a mesma unidade; senão, unidade de a por unidade de b (ex.: km/h)']"),
("U('razão entre duas medidas', 'adimensional (não tem unidade)', 'MT2', 'ad', 'Razão é um quociente de grandezas de mesma unidade ou não.')","U('razão entre duas medidas na mesma unidade', 'adimensional (não tem unidade)', 'MT2', 'ad', 'Com a mesma unidade, as unidades se cancelam.')"),
("Funções criadas só para a operação censitária, como o CNQ, os CEQ e os postos censitários, preenchidas por servidores temporários (apostila p. 12 a 14).","Departamentos e funções adicionais de caráter temporário, criados para a operação censitária, como o CNQ, os CEQ e os postos censitários (apostila p. 11 a 14)."),
("desempenho, a cobertura territorial e os prazos (apostila p. 16).","desempenho, a cobertura territorial e os prazos (apostila p. 15 e 16)."),
("transferir essa medida para o trecho desejado (apostila p. 26).","transferir essa medida para o trecho desejado (apostila p. 25)."),
("com forte concentração de estabelecimentos agropecuários","com concentração de estabelecimentos agropecuários"),
("(apostila p. 40 e 41).', 'CT4')","(apostila p. 40).', 'CT4')"),
("como uma estrada, rodovia, travessa, acesso ou rio (apostila p. 44).","como uma estrada, rodovia, travessa, acesso ou rio (apostila p. 43 e 44)."),
("registra o ponto na entrada da sede do estabelecimento, que é o ponto de acesso à unidade (apostila p. 49).","registra o ponto na entrada da edificação que representa a sede do estabelecimento, caso haja (apostila p. 49)."),
("Criação de peixes, camarões, moluscos, jacarés e rãs, em que o ciclo de vida se dá em meio aquático (apostila p. 56).","Criação de peixes, camarões, moluscos, jacarés e rãs (apostila p. 56)."),
("leva acento quando termina em a, e, o, em ou ens, como avó, café e também.","leva acento quando termina em a(s), e(s), o(s), em ou ens, como avó, café e também."),
("só nas terminações previstas, como l, n, r, x, ps, ã, ão, i, um e us.","só nas terminações previstas, como l, n, r, x, ps, ã, ão, ei(s), on(s), i, um, us e ditongo oral (história)."),
("Palavra igual a outra na escrita e na pronúncia, mas com sentido diferente, como manga (fruta) e manga (de camisa).","Palavra igual a outra na pronúncia e/ou na escrita, mas de sentido diferente (homógrafas, homófonas ou perfeitas), como manga (fruta) e manga (de camisa)."),
("Sinal que não se usa mais em palavras portuguesas desde o Acordo Ortográfico de 1990: escreve-se frequente e linguiça.","Sinal que não se usa mais em palavras portuguesas desde o Acordo Ortográfico (de 1990, em vigor no Brasil desde 2009): escreve-se frequente e linguiça. Continua em nomes estrangeiros e derivados, como Müller e mülleriano."),
("quando a palavra começa por h (pré-história) ou quando o prefixo termina na mesma vogal que inicia a palavra (micro-ondas).","quando a palavra começa por h (anti-higiênico, super-homem; exceto co- e re-: coerdeiro, reeleição) ou quando o prefixo termina na mesma vogal que inicia a palavra (micro-ondas)."),
("Sistema em que cada unidade vale 10 vezes a menor seguinte: 1 m = 10 dm = 100 cm = 1.000 mm.","Sistema de unidades decimais. Nas medidas de comprimento, cada unidade vale 10 vezes a menor seguinte: 1 m = 10 dm = 100 cm = 1.000 mm."),
("G('Paralelepípedo', 'Sólido de seis faces retangulares,","G('Paralelepípedo retângulo (bloco retangular)', 'Sólido de seis faces retangulares,"),
("−2, −1, 0, 1, 2, ....","−2, −1, 0, 1, 2, ..."),
("(docs/FORMATO-CONTEUDO.md).', 'CT1', 'edital')","(Edital 03/2026, item 10).', 'CT1', 'edital')"),
]
for a,b in R:
    n=s.count(a)
    if n!=1: print('FALHA',n,a[:60])
    else: s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s)

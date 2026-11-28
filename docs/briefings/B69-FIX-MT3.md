# Briefing de subagente: CORRIGIR geradores de MT3 (revisão do Opus)
PROJETO: app de estudos Recenseador IBGE, pasta C:/Users/User/censo-de-ouro. Arquivo que você edita (só ele): js/ger/mt3.js. Contrato dos geradores: comentário do topo de js/gerador.js (leia). O núcleo AGORA rejeita sorteios em que a certa ou uma errada aparece arredondada (valor não exato nas casas de `dec`), então os problemas de 'arredondamento escondido' ficam cobertos; mesmo assim ajuste as listas de números para a maioria dos sorteios fechar em casas exatas (se muitos sorteios forem rejeitados, o teste acusa 'sorteios sem 4 distratores válidos').
A revisão do Opus abaixo lista problemas em todos os arquivos. APLIQUE SÓ os itens que citam geradores com prefixo `mt3-` (ignore os outros). Confira cada correção sugerida antes de aplicar (refaça a conta; a sugestão pode estar errada). Quando a sugestão remover um distrator e sobrarem menos de 6 candidatas, acrescente outro distrator realista (erro de meio de caminho, com explicação que descreve a conta que leva EXATAMENTE ao valor).
Se a letra da certa não variar o bastante (o teste diz 'a letra certa só cai em ...'), acrescente candidatas MENORES ou MAIORES que a certa até a posição variar.
VALIDAR: node tests/geradores.test.mjs mt3  (deve imprimir 'geradores OK'); máximo 3 rodadas. Depois imprima 2 questões de cada gerador que você mexeu (GERADOR.gerar(id, 777)) em um script temporário em C:/Users/User/AppData/Local/hermes/cache/scratch e refaça a conta à mão.
Não rode git, npm, registra-estacoes; não edite outros arquivos.
RELATÓRIO FINAL (curto): quais itens aplicou, quais recusou e por quê, saída real do teste.

=== REVISÃO DO OPUS ===
Encontrei 20 problemas nos geradores de mt1 a mt6, do mais grave ao menos grave. Não editei nenhum arquivo. O teste `tests/geradores.test.mjs` passa, mas não verifica se a alternativa certa sai arredondada na tela, por isso não pegou os dois primeiros problemas.

**ERRO**

1. **mt1-troco:** quando sorteia 0,75 kg a R$ 6,50, o total é 4,875 e o código arredonda para 4,88 sem avisar. O troco certo exibido sai R$ 45,12 (ou R$ 95,12 com nota de 100), quando a conta exata dá 45,125. -> trocar 6,5 por 6,4, que fecha em centavos com todos os pesos: `p = H.pick([4.8, 6.4, 8.4, 12, 3.6, 10])`.
2. **mt4-ha:** 150×75, 150×125, 250×75 e 250×125 dão 1,125, 1,875 ou 3,125 ha, e a certa aparece arredondada com 2 casas. Os distratores `/100000` e `(a+b)/10000` também saem arredondados (ex.: 0,017 aparece como 0,02). -> `do { a = H.pick([...]); b = H.pick([...]); } while ((a * b) % 100);` e filtrar as erradas como o `V(list, 2)` de mt1.
3. **mt2-percentual:** o enunciado diz que na primeira visita a% "estavam fechados e não foram recenseados". A leitura natural é que os outros foram recenseados nessa visita, e então "os que restaram" seriam os fechados. O gabarito `resto*b/100` não responde a essa leitura. -> `cmd: 'Um setor tem '+H.fmt(T,0)+' domicílios. '+a+'% deles estavam fechados. Dos demais, '+b+'% foram recenseados na primeira semana. Quantos domicílios foram recenseados nessa semana?'`
4. **mt3-idade:** com k=2 o pai sai com idade impossível. Ex.: c=8, x=9 dá pai de 10 anos e filho de 9. -> `var lo = Math.max(9, Math.ceil((c + 18) / (k - 1))), x = H.int(lo, lo + 11);` (garante pai pelo menos 18 anos mais velho).
5. **mt6-troco-precos:** "nota de R$ 150,00" não existe. -> `cc = H.pick([100, 200])`. O maior total possível é 180, então nunca falta dinheiro.
6. **mt5-razao:** "Quantas vezes o total de A é maior que o total de B?" admite duas respostas: Q e Q−1. A errada `Q - 1` é justamente a segunda leitura. -> `'... O total de A corresponde a quantas vezes o total de B?'`
7. **mt5-escala:** o valor `ha/100` é m²÷1.000.000, mas a explicação diz "divide por 100". -> `{ v: m2 / 100, trap:'unidade', ex: T(m2 / 100) + ' divide por 100 em vez de 10.000.' }`
8. **mt3-vazao:** `q*h*d/1000` não é "usa as horas e esquece os minutos". Essa conta usa o número de horas no lugar dos minutos e falta ×60. -> `ex: M3(q*h*d/1000) + ' multiplica a vazão por ' + h + ' como se fossem minutos, em vez de ' + min + ' min por dia.'`
9. **mt4-circulo:** `6*R*R*p` é o dobro da área, não "2×raio como base e raio como altura" (isso daria 2R²). -> `ex: t(6*R*R*p) + ' dobra a área (2 × π × raio²), misturando a fórmula da área com a do comprimento 2 × π × raio.'`

**AJUSTE**

10. **mt1-resto:** "Cada recenseador visita" sugere vários recenseadores, o que deixa o ritmo diário ambíguo. -> `'Um recenseador visita ' + H.fmt(k) + ' domicílios por dia. Depois de todos os dias completos possíveis, quantos domicílios sobram para um último dia?'`
11. **mt2-divprop:** `H.int(1,6)` gera "o recenseador que trabalhou 1 dias" (erro de concordância). Também pode repetir dias (ex.: 3, 3, 5), e aí "o recenseador que trabalhou 3 dias" fica ambíguo. -> `p = H.shuffle([2,3,4,5,6]).slice(0,3)`.
12. **mt2-r3:** a errada `k` não "divide por 2 de novo". Ela é um terço da safra. -> `ex: A(k) + ' leva só um terço da safra (' + H.fmt(S,0) + ' ÷ 3 ÷ ' + c + '), e não dois terços.'` A errada `6k` também está mal explicada. -> `ex: A(6*k) + ' multiplica a safra inteira por 2 e esquece de dividir por 3.'`
13. **mt3-idade:** a explicação de `x + c` ("soma o c em vez de subtrair") não leva a esse valor. Somar c em vez de subtrair dá `(S−c)/(k+1)`, que já está na lista. -> remover a entrada `x + c`.
14. **mt1-saldo:**
    - `E - S0` também esquece a conta. -> `ex: '... troca o sinal do saldo de janeiro e esquece a conta de ' + H.fmt(C0) + ' reais.'`
    - `R + S0` conta a dívida duas vezes. -> `ex: '... desconta a dívida de janeiro duas vezes.'`
    - `-S0 - C0` não corresponde a nenhum erro realista; `R*2` e `R/2` também não. -> remover as três.
    - O enunciado mostra "saldo de -220 reais". -> `'saldo negativo de ' + H.fmt(-S0) + ' reais'`.
15. **mt3-comprimento:** `un: ''` faz a alternativa aparecer sem unidade ("53,50"), enquanto a explicação diz "53,50 m". -> `un: ' m'`.
16. **mt6-fracao-setor:** `R1*(d-c)` multiplica por d−c, não "pelo numerador". -> `ex: '... multiplica o restante por ' + (d-c) + ' em vez de calcular ' + (d-c) + '/' + d + ' dele.'` E trocar "visitados" por "recenseados" no enunciado, para não confundir.
17. **mt6-cabo-mista:** o sorteio `cc = 0` gera "cabo de 12 m 0 cm". -> tirar o 0 de `[0, 10, …]`.
18. **mt6-tempo-volta:** "1,25 hora" está errado em concordância. -> `decTxt = volta[0] + ',' + pad(volta[1]) + (volta[0] >= 1 ? ' horas' : ' hora')`.
19. **mt2-inversa:** `d1*n2` não descreve um erro de aluno. -> `{ v: d1*n2/n1, trap:'oposto', ex: D(d1*n2/n1) + ' trata as grandezas como diretamente proporcionais.' }`
20. **Distratores arredondados sem aviso (mt4, mt5):** essas erradas não passam por filtro de casas e aparecem arredondadas na tela:
    - **mt4-pasto:** R/30000, R/40000 e R/200000.
    - **mt4-trapezio:** (T−C)/2, que além disso é um erro irreal.
    - **mt5-media:** S/3 e S/5.
    - **mt5-variacao:** (fin−B)/fin.
    - **mt5-participacao:** P/(TT−P).
    - **mt5-escala:** fr·b/10000.

    -> aplicar o filtro `filt(cand, dec)` de mt3. Em mt5-variacao, trocar também `p1 + D/mid*100` por `p1 - D/mid*100` ("soma as variações +p1% e −q%").

**geradores sem problema:** mt1-mdc, mt1-frac-frac (só 2/6, 3/6 e 2/4 aparecem sem simplificar), mt1-expr, mt1-mmc, mt2-r3c, mt2-desc-aumento, mt2-toneladas, mt3-entregas, mt3-preco, mt3-massa, mt3-volume, mt3-horas, mt4-cerca, mt4-caixa, mt4-escala, mt4-composta, mt5-falta, mt5-tabela, mt6-mdc-kits, mt6-media-gastos, mt6-proporcional.

**NÃO CONFERI:** a varredura automática de sementes. O ambiente bloqueou a execução de um script avulso, então rodei só o teste do projeto, que passou: 44 geradores, 300 sorteios cada. Os arredondamentos acima conferi à mão, combinando os valores das listas. Também não conferi o texto exibido depois que o núcleo deduplica e ordena as alternativas.

O risco que fica é que o teste aceita uma alternativa certa arredondada, então esse tipo de erro pode voltar. Vale incluir no teste a mesma checagem de casas que o `V` de mt1 faz.

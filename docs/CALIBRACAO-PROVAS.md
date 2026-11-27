# Calibração com provas anteriores de Recenseador

Arquivos em `fontes/provas/`: prova de 2010 (Cesgranrio, Censo Demográfico, 50 questões, 4 alternativas), prova de 2017 (FGV, Censo Agropecuário 2017, 40 questões, 5 alternativas) e os gabaritos oficiais de cada uma (`gabaritos.json`). **Nenhuma é a prova de 2027**: a banca de 2027 é a Cesgranrio (como em 2010), o censo é o Agropecuário (como em 2017) e a prova tem 60 questões (15 Português, 15 Matemática, 30 Conhecimentos Técnicos).

O que cada prova mostra (leitura minha das questões; o edital não informa pesos por assunto):

## Peso de Conhecimentos Técnicos
- 2010: 20 de 50 questões eram Conhecimentos Específicos do Censo (31 a 50), com pontuação maior nas últimas (3,0 e 4,0 pontos por bloco de 5, contra 1,0 e 2,0 nas outras); mais 10 de Conhecimentos Gerais.
- 2017: 10 de 40 (25%).
- 2027: **30 de 60 (50%)**, e é o primeiro critério de desempate. Quem só treinou provas antigas subestima este bloco.

## Português (2017, questões 1 a 15; 2010, questões 1 a 10)
- Mais da metade é **interpretação de texto**: objetivo/finalidade do texto, ideia central, o que uma forma verbal revela ("teriam surgido" = possibilidade), a que se refere um pronome ("isso"), relação entre trechos, significado de expressão no contexto.
- Gramática sempre dentro de um texto: regência com "que" precedido de preposição, voz verbal diferente das demais, ortografia pelas novas regras ("microorganismos" é o erro), sentido que muda quando se inverte a posição de adjetivo e substantivo, valor de "mais".
- Consequência: **PT1 (interpretação e vocabulário) deve ser a maior estação de Português**; PT2 a PT4 aparecem em 1 a 3 questões cada.

## Matemática (2017, questões 16 a 30; 2010, questões 11 a 20)
Todos os problemas são do cotidiano, com contas curtas: fração de uma quantidade (192 pessoas, terça parte), medida de comprimento e de tempo (7 m 20 cm em 3 partes; horas e minutos de viagem), média de tabela, porcentagem (desconto de 20%; percentual de uma contagem), perímetro de figura composta, regra de três, equação a partir de uma situação (idades), MMC/MDC (envelopes), divisão proporcional, leitura de gráfico, organização de dados em tabela (coelhos: fêmeas, machos, cores), capacidade e lotação (mesas e lugares).
- Consequência: MT2 (proporção, regra de três, porcentagem) e MT1 (problemas com números naturais e racionais, múltiplos e divisores) pesam mais; MT3 deve cobrir **medidas de tempo**; MT4 deve incluir perímetro de figuras compostas; MT5 deve incluir gráfico e contagem em quadro.

## Conhecimentos Técnicos (2017, questões 31 a 40)
Material de trabalho do recenseador (o de uso obrigatório, DMC e o que ele faz), definição de recenseador e de produtor, **sigilo das informações**, posto de coleta, setor censitário, período e data de referência, o que deve e o que não deve ser recenseado (quintais, hortas domésticas, pesque-pague, criação de animais para laboratório). A apostila oficial de 2027 trata de vários desses assuntos (DMC 12 menções, setor censitário 37, produtor 31, aquícola 87, referência 20), mas **sigilo aparece só 1 vez**: as questões sobre conduta e sigilo devem ficar presas ao que a apostila de fato diz.

## Pesos usados em `tools/registra-estacoes.mjs` (estimativa, não oficial)
Português: PT1 8, PT2 2, PT3 2, PT4 3. Matemática: MT1 4, MT2 4, MT3 3, MT4 2, MT5 2. Conhecimentos Técnicos: proporcional às páginas da apostila, com mais peso em estabelecimento e situações de campo (CT6, CT7).

## Limites
- 2010 e 2017 são de outros censos; o conteúdo de Conhecimentos Técnicos de 2027 vem da apostila de 2026, não destas provas.
- As provas não estão no app (a aba Provas do motor usa imagens recortadas por questão); ficam como fonte de conferência. Se quiser, o próximo passo é recortá-las como no Elétrica de Ouro.
- A leitura do gabarito de 2017 foi conferida por resolução à mão apenas nas questões de Matemática de contas; as de Português e Conhecimentos Técnicos seguem o PDF.

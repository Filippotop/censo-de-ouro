# Briefing de subagente: REESCREVER as questões de MT5 no nível da prova

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026, 60 questões de 5 alternativas). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows; ferramentas nativas usam caminhos C:/...).

PEDIDO DO USUÁRIO: as questões estão fáceis demais. NÃO crie questões novas: REESCREVA as que já existem, uma a uma, para ficarem no nível e no estilo das provas reais. Mesmo número de questões, mesma ordem, mesmo assunto e mesma fonte de cada uma; muda só a forma de cobrar.

LEIA PRIMEIRO: C:/Users/User/AppData/Local/hermes/skills/software-development/analisa-questoes-prova/SKILL.md (seção 4), docs/PADRAO-PROVA.md, docs/FORMATO-CONTEUDO.md. Para sentir o estilo real: C:/Users/User/AppData/Local/hermes/cache/scratch/p2017c.txt (2017, 5 alternativas) e C:/Users/User/AppData/Local/hermes/cache/scratch/p10/all10.txt (2010, OCR com ruído). Leia também 3 ou 4 questões do banco difícil já pronto em conteudo/extra/MT5.dificil.extra.json: é o nível de referência (NÃO edite esse arquivo, NÃO copie as questões dele).

ARQUIVOS QUE VOCÊ EDITA (só o campo "qs"; não toque em html, cartoes, vf, resumo, itens, id etc.): conteudo/MT5.json e conteudo/extra/MT5.extra.json
Faça por script Python que carrega o JSON, troca cada item de "qs" e grava com ensure_ascii=False, indent=1 (ou o indent que já havia). Não use heredoc com aspas complicadas: grave o script com a ferramenta de escrever arquivo e rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe. Não rode git, npm, registra-estacoes nem ajusta-motor. Os originais estão no git (git show HEAD:caminho) se precisar comparar.

COMO REESCREVER CADA QUESTÃO
MT (Matemática, Anexo III do edital Matemática I..VIII, src 'Anexo III do edital, Matemática N'): cada questão passa a ter 2 a 3 passos em contexto de campo (recenseamento, escritório, fazenda), sem calculadora: fração de fração, medida mista, média de tabela (descreva em palavras ou com <br>), percentual sucessivo, perímetro/área composta, regra de três composta, MDC/MMC, divisão proporcional, conjuntos, troco, vazão, tempo em horas e minutos. Alternativas numéricas com 5 valores PRÓXIMOS, em ordem crescente, com "ordem": true; cada distrator nasce de um erro realista (esquecer converter, esquecer uma etapa, inverter a operação, usar o total em vez da parte). Mantenha o tema/conceito de cada questão original. Não repita números dos exemplos da apostila/texto. Confira TODAS as contas em Python. Alvo: mediana do enunciado >= 30 palavras; 100% das questões numéricas com ordem.
Em todas:
- Exatamente UMA alternativa correta de fato, defensável pela fonte (campo src; mantenha-o, e se a questão passar a usar outra página, atualize). Erradas: verdadeiras em outro contexto ou erro realista de meio de caminho, todas com a mesma estrutura gramatical da certa. Sem "sempre/nunca/apenas/somente" como pista, sem "todas/nenhuma das anteriores".
- ex: explicação de CADA alternativa (A..E), sem citar letras nem posições; traps para cada errada (valores já usados no arquivo: conteudo, formula, unidade, detalhe, oposto, etc.; veja os existentes).
- Sem tabelas HTML nem imagens. Fatos só da fonte; o que não confirmar, não use.
- dif: "difícil" em pelo menos 60% das questões e "média" nas demais.
- Com "ordem": true as alternativas ficam na ordem escrita e "ans" é a letra FINAL; sem "ordem", o construtor permuta e "ans" vale como escrito. Varie a letra correta entre A e E nas questões com ordem.
- Quando a conta mudar, recalcule em código Python e confira cada distrator.

VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs MT5  (deve imprimir "conteúdo OK"). Máximo 3 tentativas; depois reporte o erro exato. Depois rode: python $HOME/AppData/Local/hermes/skills/software-development/analisa-questoes-prova/scripts/metricas.py C:/Users/User/censo-de-ouro MT5 e compare com o alvo: mediana do enunciado e da alternativa conforme o tipo abaixo.

RELATÓRIO FINAL (curto): saída real do validador e das métricas; quantas questões reescreveu (deve ser igual ao original: 26); o que NÃO conseguiu conferir; questões que você manteve quase iguais e por quê.

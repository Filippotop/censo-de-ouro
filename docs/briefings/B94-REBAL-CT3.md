# Briefing de subagente: CT3, ajustar o TAMANHO da alternativa certa

PROJETO: app de estudos para a prova de Recenseador do IBGE (Cesgranrio, Edital 03/2026). Pasta: C:/Users/User/censo-de-ouro (git-bash no Windows).
PROBLEMA: uma revisão anterior alongou as alternativas ERRADAS para a certa deixar de ser a mais longa e exagerou: hoje, em CT3, a certa é a MAIS CURTA em 39% das questões e a mais longa em 4% (o acaso é 20% para cada). O aluno passou a acertar descartando a mais longa. Seu trabalho: ALONGAR a alternativa CERTA nas questões listadas abaixo, até o tamanho ficar sem pista nos dois sentidos.
FONTE DE FATOS: fontes/ct3.txt (CT8: fontes/apostila-12-censo-completa.txt). Só fatos da apostila.
COMO EDITAR: script Python (grave com a ferramenta de escrever arquivo; rode com C:/Users/User/AppData/Local/Programs/Python/Python314/python.exe); carregue cada JSON, edite SÓ a alternativa certa (alts[ans], onde ans é a letra-fonte A..E) e o ex dessa mesma letra das questões da lista, grave com ensure_ascii=False, indent=1. Não toque em mais nada, em outros arquivos, em git, npm, registra-estacoes, fm.mjs. Os originais estão no git (git show HEAD:caminho).
LISTA (arquivo, posição 0-based dentro do campo "qs" do arquivo, assunto, o que fazer):
- conteudo/CT3.json | posição 9 | Situação de campo - ponto inicial | MAIS LONGA
- conteudo/CT3.json | posição 1 | Escala - conta | MAIS LONGA
- conteudo/extra/CT3.facil.extra.json | posição 2 | Corpos hídricos - delimitador | MAIS LONGA
- conteudo/extra/CT3.extra.json | posição 2 | Imagem de satélite - tamanho | MAIS LONGA
- conteudo/CT3.json | posição 6 | Conta - escala | NO MEIO
- conteudo/extra/CT3.extra.json | posição 10 | Escala - inversa | NO MEIO
- conteudo/CT3.json | posição 14 | Endereço não listado | NO MEIO
- conteudo/extra/CT3.facil.extra.json | posição 1 | Descritivo - o que é | NO MEIO
- conteudo/CT3.json | posição 2 | Escala - definição | NO MEIO
- conteudo/extra/CT3.extra.json | posição 7 | Descritivo - acessibilidade | NO MEIO
O QUE FAZER EM CADA UMA
- "MAIS LONGA": reescreva a certa acrescentando um complemento VERDADEIRO e específico da apostila (condição, local, motivo, prazo, exemplo), de modo que ela fique ESTRITAMENTE mais longa que as 4 erradas (pelo menos 12% a mais que a segunda mais longa).
- "NO MEIO": alongue a certa até ela ficar mais longa que pelo menos 2 das 4 erradas, mas NÃO a mais longa (para a certa ficar em 2º ou 3º lugar em tamanho).
- Regras: o complemento precisa ser fato da apostila (confira em fontes/); não pode tornar uma errada defensável nem repetir palavra-chave que denuncie a certa; mantenha o mesmo estilo de justificativa das erradas (se as erradas têm "pois ...", a certa também). Reescreva o ex da certa para refletir o complemento (sem citar letras). Nunca mude o sentido ou a letra-fonte.
- Se não achar complemento verdadeiro e específico na apostila para uma questão, deixe-a como está e diga qual.
VALIDAR: cd C:/Users/User/censo-de-ouro && node tools/build-conteudo.mjs CT3  ("conteúdo OK", máx. 3 tentativas). Depois: node tests/vies.test.mjs --relatorio | grep "^CT3:"  e leia o resultado: meta para esta estação: certa mais longa entre 12% e 30% e mais curta entre 10% e 30%. Se ficou fora, ajuste mais itens da lista.
RELATÓRIO FINAL (curto): saída real do validador e da linha CT3; quantas alterou; as que deixou de lado e por quê; qualquer gabarito que ache errado.

# Inclusão Digital · WBarreto (material do aluno)

Site publicado pelo GitHub Pages a partir da branch `main` (pasta raiz):
https://professor-wagner-barreto.github.io/inclusao-digital/

Curso com oito missões, com cartão na página inicial do site.

- `index.html`: página do tema.
- `nucleo/`: motor das missões feitas no site (tela, tipos de exercício, correção, progresso) e as explicações gerais, que só a missão 1 mostra.
- `linha-do-tempo/`, `hardware-e-software/`, `sistema-operacional/`, `mouse-e-teclado/`, `programas/`, `painel-de-controle/`, `desafio-final/`: missões 1 a 4 e 6 a 8. O conteúdo de cada uma está em `missao.js`. Usam também o CSS da missão 5.
- `arquivos-e-pastas/`: a missão 5, em JavaScript puro, sem etapa de build. O aluno organiza uma pasta no próprio computador e o site confere.
  - `js/missao.js`: textos, exercícios e regra de correção.
  - `js/pasta.js`: leitura da pasta escolhida e reconhecimento dos arquivos.
  - `js/tela.js`: tela, conexão com a pasta e progresso (`localStorage`).
  - `js/arquivos.js` e `material/Arquivos-do-Renato.zip`: gerados juntos, fora deste repositório. Não editar à mão.

A pasta é lida só no navegador. A página tem `connect-src 'none'`, que impede o envio de dados pela rede.

Funciona no Edge e no Chrome a partir da versão 109. Empresa, pessoas e documentos são fictícios.

Este repositório é público e contém só a versão do aluno.

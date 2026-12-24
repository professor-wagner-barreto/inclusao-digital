# Inclusão Digital · WBarreto (material do aluno)

Site publicado pelo GitHub Pages a partir da branch `main` (pasta raiz):
https://professor-wagner-barreto.github.io/inclusao-digital/

Protótipo em teste: por enquanto só a missão de arquivos e pastas.

- `index.html`: página do tema.
- `arquivos-e-pastas/`: a missão, em JavaScript puro, sem etapa de build. O aluno organiza uma pasta no próprio computador e o site confere.
  - `js/missao.js`: textos, exercícios e regra de correção.
  - `js/pasta.js`: leitura da pasta escolhida e reconhecimento dos arquivos.
  - `js/tela.js`: tela, conexão com a pasta e progresso (`localStorage`).
  - `js/arquivos.js` e `material/Arquivos-do-Renato.zip`: gerados juntos, fora deste repositório. Não editar à mão.

A pasta é lida só no navegador. A página tem `connect-src 'none'`, que impede o envio de dados pela rede.

Funciona no Edge e no Chrome a partir da versão 109. Empresa, pessoas e documentos são fictícios.

Este repositório é público e contém só a versão do aluno.

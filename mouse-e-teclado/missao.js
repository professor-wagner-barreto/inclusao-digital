/* Missão 4 · Mouse, teclado, atalhos e janelas */
(function () {
  'use strict';
  const P = window.PRATICA, LINUX = /Linux/.test(navigator.platform || navigator.userAgent) && !/Android/.test(navigator.userAgent), so = (w, l) => (LINUX ? l : w);
  // Tabela de preços fictícia e sempre igual, longa o bastante para valer a pena usar a busca
  const T = ['Apontador', 'Bloco adesivo', 'Borracha', 'Caderno', 'Caneta', 'Cartolina', 'Clipe', 'Cola', 'Envelope', 'Estojo', 'Etiqueta', 'Fita adesiva', 'Grampeador', 'Lápis', 'Marca-texto', 'Papel sulfite', 'Pasta', 'Régua', 'Tesoura', 'Tinta guache'], V = ['azul', 'preto', 'vermelho', 'verde', 'pequeno', 'médio', 'grande', 'escolar'];
  const PRECOS = T.flatMap((t, i) => V.map((v, j) => [`${t} ${v}`, 2.15 + ((i * 37 + j * 53) % 89) * 0.55])); PRECOS.splice(121, 0, ['Perfurador de metal 40 folhas', 63.4]);
  window.MISSAO = {
    num: 4, titulo: 'Missão 4: mãos no computador', prox: ['arquivos-e-pastas', 'missão 5'],
    intro: ['A Célia percebeu que quem domina o mouse, o teclado e as janelas termina o serviço na metade do tempo. Hoje é dia de treinar.', '**Esta missão precisa de um computador** com mouse e teclado. No celular, ela não funciona direito.'],
    temas: [
      { id: 'a', nome: '1. Mouse', titulo: '1. O mouse', tempo: 'Tempo sugerido: 5 min · Clicar, clicar duas vezes, botão direito e arrastar.',
        recado: 'Comece pela mesa: tem campainha, envelope e um monte de papel para separar.',
        conceitos: [['Quatro gestos', ['**Um clique** (botão esquerdo) seleciona ou aperta um botão. **Dois cliques rápidos** abrem um arquivo ou uma pasta.', '**Botão direito** mostra um menu com o que dá para fazer com aquele item. **Arrastar** é apertar, segurar, mover e soltar.', 'No notebook sem mouse, toque com dois dedos no painel para fazer o botão direito.'] ]],
        exs: [
          { n: '4.1', nome: 'Três objetos, três cliques', txt: ['Use o clique certo em cada objeto. O que fazer está escrito embaixo dele.'], livre: P.cliques },
          { n: '4.2', nome: 'Separar os documentos', txt: ['Arraste cada documento para a bandeja certa: aperte o botão esquerdo, segure, leve até a bandeja e solte.'],
            livre: (d, a) => P.arrastar(d, a, [['Conta de luz, vence sexta', 0], ['Aluguel, pago dia 5', 1], ['Boleto da internet, em aberto', 0], ['Recibo do frete, quitado', 1]], ['A pagar', 'Já pago']) },
        ] },
      { id: 'b', nome: '2. Teclado', titulo: '2. O teclado', tempo: 'Tempo sugerido: 10 min · Acentos, símbolos, correção e Tab.',
        recado: 'As mensagens da loja vão para clientes. Sem acento ou com o e-mail errado, a gente perde venda.',
        conceitos: [['Teclas que resolvem', ['((Shift)) segurada faz letra maiúscula e o símbolo de cima da tecla. ((Caps Lock)) deixa tudo maiúsculo até você apertar de novo.', 'Para **acentos**, tecle primeiro o acento e depois a letra. Nada aparece na primeira tecla, e isso é normal.', '((Backspace)) apaga à esquerda do cursor. ((Delete)) apaga à direita. ((Tab)) pula para o próximo campo.']], ['Onde ficam os símbolos', ['No teclado brasileiro: **@** é ((Shift)) + ((2)), **#** é ((Shift)) + ((3)), **$** é ((Shift)) + ((4)), **%** é ((Shift)) + ((5)) e **_** é ((Shift)) + ((-)).'] ]],
        exs: [
          { n: '4.3', nome: 'Mensagem para o cliente', txt: ['Digite a frase igual ao modelo, com acentos e pontuação. O verde mostra o que está certo e o vermelho, o que precisa corrigir.'],
            livre: (d, a) => P.digitar(d, a, [['Digite a frase', 'Olá, João! O orçamento já está pronto. Você vem às 15h?']]) },
          { n: '4.4', nome: 'Símbolos do trabalho', txt: ['Digite as três linhas iguais ao modelo.'],
            livre: (d, a) => P.digitar(d, a, [['E-mail', 'compras@girassol.example'], ['Preço com desconto', 'R$ 48,90 (10% à vista)'], ['Nome de arquivo', 'lista_precos-2027#v2']]) },
          { n: '4.5', nome: 'Corrigir sem apagar tudo', txt: ['O Beto digitou com pressa e errou **quatro palavras**. Clique ao lado de cada erro e corrija só o necessário, com ((Backspace)) ou ((Delete)).', 'O texto fala do horário da loja: abre às 8h, fecha às 18h e atende no sábado.'],
            livre: (d, a) => P.corrigir(d, a, 'Bomm dia! A loja abre as 8h e feicha às 18h. No sabado, atendemos até as 12h.', 'Bom dia! A loja abre às 8h e fecha às 18h. No sábado, atendemos até as 12h.', { 0: 'a primeira palavra tem uma letra a mais', 5: 'antes de 8h falta um acento', 8: 'olhe a palavra antes de "às 18h"', 12: 'o dia da semana precisa de acento' }) },
          { n: '4.6', nome: 'Ficha sem tirar a mão do teclado', txt: ['Clique no primeiro campo e preencha a ficha. Para ir ao próximo campo, use ((Tab)), sem o mouse. Para voltar um campo, ((Shift)) + ((Tab)).'],
            livre: (d, a) => P.tab(d, a, [['Cliente', 'Ana Souza'], ['Cidade', 'Maringá'], ['Produto', 'Caderno'], ['Quantidade', '12']]), fim: 'Em sistema de caixa e cadastro, o ((Tab)) economiza horas por semana.' },
        ] },
      { id: 'c', nome: '3. Atalhos', titulo: '3. Atalhos que valem ouro', tempo: 'Tempo sugerido: 8 min · Copiar, colar, desfazer e localizar.',
        recado: 'Código de produto não se digita, se copia. Um número trocado e chega a caixa errada.',
        conceitos: [['Segure uma, tecle a outra', ['((Ctrl)) + ((C)) copia o que está selecionado. ((Ctrl)) + ((V)) cola. ((Ctrl)) + ((X)) recorta.', '((Ctrl)) + ((Z)) desfaz a última ação. ((Ctrl)) + ((A)) seleciona tudo. ((Ctrl)) + ((F)) procura uma palavra na página.', 'Segure ((Ctrl)), dê um toque na letra e solte as duas. Esses atalhos funcionam em quase todo programa.'] ]],
        exs: [
          { n: '4.7', nome: 'Copiar os códigos', txt: ['Copie cada código da esquerda e cole no campo ao lado. Para selecionar um código, clique três vezes seguidas sobre ele.'], livre: (d, a) => P.colar(d, a, ['CX-7741-BR-0093', 'PT-1180-SP-5526', 'KL-0302-MG-9147']) },
          { n: '4.8', nome: 'Apaguei tudo, e agora?', passos: ['Clique dentro do texto e tecle ((Ctrl)) + ((A)) para selecionar tudo.', 'Tecle ((Delete)). O texto some.', 'Tecle ((Ctrl)) + ((Z)) para trazer de volta.'], livre: (d, a) => P.desfazer(d, a, 'Aviso: no dia 30, a loja fecha mais cedo para o balanço do estoque. Pedidos pelo WhatsApp continuam até as 18h.') },
          { n: '4.9', nome: 'Achar um preço em segundos', tipo: 'campo', passos: ['A tabela abaixo tem 161 produtos. Tecle ((Ctrl)) + ((F)). Uma caixinha de busca aparece no alto do navegador.', 'Digite "++perfurador++" e tecle ((Enter)). O navegador leva você até o produto.', 'Escreva abaixo o preço dele.'], livre: (d, a) => P.precos(d, a, PRECOS),
            campo: 'Preço do perfurador', ex: 'Exemplo: 25,90', val: (v) => /^(r\$ ?)?63[,.]40?$/.test(v) || 'confira o preço na mesma linha do perfurador' },
        ] },
      { id: 'd', nome: '4. Janelas', titulo: '4. Várias janelas ao mesmo tempo', tempo: 'Tempo sugerido: 9 min · No computador de verdade.',
        recado: 'No trabalho você nunca usa um programa só. Agora saia do navegador e use o computador de verdade.',
        conceitos: [['Trocar e organizar', ['((Alt)) + ((Tab)) troca de janela: segure ((Alt)) e vá tocando ((Tab)) até chegar à que você quer.', '((Windows)) + ((←)) ou ((→)) encaixa a janela em metade da tela. Também dá para arrastar a janela pela barra do alto até a borda da tela.', 'No canto de cada janela há três botões: minimizar, maximizar e fechar. **Minimizar não fecha**, só esconde.'] ]],
        exs: [
          { n: '4.10', nome: 'Ir à calculadora e voltar', tipo: 'campo', passos: [so('Abra a **Calculadora**: tecle ((Windows)), digite "++calculadora++" e tecle ((Enter)).', 'Abra a **Calculadora** do computador pelo menu de programas.'), 'Um cliente quer 37 cadernos de R$ 48,90. Calcule o total.', 'Volte para cá com ((Alt)) + ((Tab)) e escreva o resultado.'],
            campo: 'Total em reais', ex: 'Exemplo: 1250,00', val: (v) => { let s = v.replace(/r\$|\s/g, ''); s = /,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : /\.\d{3}$/.test(s) ? s.replace(/\./g, '') : s; const n = Math.round(+s * 100); return n === 180930 || (Math.floor(n / 100) === 1809 ? 'faltaram os centavos' : 'multiplique 37 por 48,90 e confira a vírgula'); } },
          { n: '4.11', nome: 'Dividir a tela', txt: ['Coloque esta janela em **metade da tela**, com ((Windows)) + ((←)). O site mede a janela e avisa quando der certo.', 'Se o atalho não funcionar, clique no botão de restaurar, no canto da janela, e ajuste o tamanho puxando a borda.'], livre: P.metade, fim: 'Com dois programas lado a lado, você lê num e escreve no outro.' },
          { n: '4.12', nome: 'Lista no outro programa', passos: [so('Abra o **Bloco de Notas**: tecle ((Windows)), digite "++bloco de notas++" e tecle ((Enter)).', 'Abra o editor de texto do computador.'), 'Escreva estes três itens, um em cada linha: "++caneta azul++", "++papel A4++" e "++clipe++".', 'Selecione tudo, copie, volte para cá com ((Alt)) + ((Tab)) e cole no quadro.'], livre: (d, a) => P.lista(d, a, ['caneta azul', 'papel A4', 'clipe']) },
          { n: '4.13', nome: 'Foto da tela para o suporte', passos: ['O técnico pediu uma foto da tela. Tecle ((Print Screen)), que também aparece como PrtSc.', 'Se abrir uma barra de recorte, arraste o mouse para marcar uma parte da tela.', 'Volte para cá, clique no quadro abaixo e tecle ((Ctrl)) + ((V)).'], livre: P.imagem, fim: 'A imagem ficou só nesta página, o site não guarda nem envia. Antes de mandar uma foto da tela a alguém, veja se não aparece senha ou dado pessoal.' },
        ] },
    ],
  };
})();

/* Missão 3 · Sistema operacional, Windows e Linux */
(function () {
  'use strict';
  // Sistema deste computador, pelo que o navegador informa. '' quando não dá para saber.
  const uad = navigator.userAgentData, ua = navigator.userAgent, pl = (uad && uad.platform) || '';
  const AQUI = /iPhone|iPad/.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1) ? 'iOS' : /Android/.test(pl + ua) ? 'Android' : /CrOS|Chrom(e|ium) ?OS/.test(pl + ua) ? '' : /Win/.test(pl + ua) ? 'Windows' : /Mac/.test(pl + ua) ? 'macOS' : /Linux/.test(pl + ua) ? 'Linux' : '';
  const num = (certo, outros) => (v) => { const n = (v.match(/\d+/) || [''])[0]; return n === certo || outros[n] || 'procure a linha "Número do pedido" dentro do arquivo'; };
  window.MISSAO = {
    num: 3, titulo: 'Missão 3: quem manda no computador', prox: ['mouse-e-teclado', 'missão 4'],
    intro: ['A Papelaria Girassol tem computadores com Windows no balcão e com Linux no estoque. A Célia vai cobrir férias nos dois lugares e quer que você saiba usar ambos.', 'Parte desta missão usa uma **área simulada**: parece um computador, mas é um desenho dentro do site. Pode clicar à vontade, nada muda no seu computador.'],
    temas: [
      { id: 'a', nome: '1. Para que serve', titulo: '1. Para que serve o sistema operacional', tempo: 'Tempo sugerido: 8 min · Função e tipos.',
        recado: 'Todo mundo aqui fala "o Windows travou", mesmo quando foi só a planilha. Vamos entender quem faz o quê.',
        conceitos: [['O gerente do computador', ['O **sistema operacional** é o primeiro software a funcionar quando você liga o computador. Ele cuida das peças, dos arquivos, dos usuários e dos programas abertos.', 'O **programa** faz uma tarefa sua: escrever, calcular, navegar. Ele precisa do sistema para funcionar.']], ['Tipos de sistema', ['**Computador pessoal**: Windows, macOS e Linux. **Celular**: Android e iOS. **Servidor**, que mantém sites no ar: Linux e Windows Server.', 'Há também sistemas dentro de aparelhos, como TV, maquininha de cartão e caixa eletrônico.'] ]],
        exs: [
          { n: '3.1', nome: 'Sistema ou programa?', tipo: 'classe', cols: ['Sistema', 'Programa'], txt: ['Quem faz cada trabalho?'],
            itens: [['Reconhecer o pen drive que você conectou', 0, 'isso é cuidar das peças'], ['Somar uma coluna de vendas', 1, 'isso é uma tarefa sua, feita numa planilha'], ['Pedir usuário e senha para entrar no computador', 0, 'isso acontece antes de abrir qualquer programa'], ['Dividir a memória entre os programas abertos', 0, 'nenhum programa manda nos outros. Quem organiza todos?'], ['Colocar um título em negrito numa carta', 1, 'isso é uma tarefa sua, feita num editor de texto'], ['Mostrar uma página da internet', 1, 'quem faz isso é o navegador']] },
          { n: '3.2', nome: 'Qual sistema vem nele?', tipo: 'classe', lista: true, cols: ['Android', 'iOS', 'Linux', 'macOS', 'Windows'], txt: ['Escolha o sistema mais comum em cada aparelho. Use cada um só uma vez.'],
            itens: [['iPhone', 1, 'é o sistema dos celulares da Apple'], ['Celular Samsung ou Motorola', 0, 'é o sistema da maioria dos celulares que não são da Apple'], ['MacBook, o notebook da Apple', 3, 'é o sistema dos computadores da Apple'], ['Notebook com botão Iniciar, comprado em loja', 4, 'o botão Iniciar é a marca dele'], ['A maioria dos servidores que mantêm sites no ar', 2, 'é gratuito, aberto e muito usado em servidores']] },
          { n: '3.3', nome: 'E neste computador?', tipo: 'escolha', txt: ['Olhe para a tela de verdade, fora do navegador: a barra de baixo, os ícones, o menu.', 'Qual é o sistema do aparelho que você está usando **agora**?'],
            ops: () => ['Windows', 'Linux', 'macOS', 'Android', 'iOS'].map((s) => [s, !AQUI || s === AQUI ? true : 'o navegador informa outro sistema. Procure o botão Iniciar, o nome no menu ou a marca do aparelho']), fim: 'O navegador conta aos sites qual é o seu sistema. Foi assim que conferimos.' },
        ] },
      { id: 'b', nome: '2. Windows e Linux', titulo: '2. Windows e Linux, lado a lado', tempo: 'Tempo sugerido: 4 min · O que muda e o que é igual.',
        recado: 'O Beto tem medo do computador do estoque porque é Linux. Me ajuda a mostrar que não é bicho de sete cabeças?',
        conceitos: [['Duas propostas', ['O **Windows** é da Microsoft. A licença é paga e costuma vir incluída no preço do computador.', 'O **Linux** tem código aberto: qualquer pessoa pode estudar, mudar e distribuir. Por isso existem várias versões, as **distribuições**, como Ubuntu e Linux Mint. A maioria é gratuita.', 'Nos dois você encontra janelas, pastas, navegador e programas de escritório. Um programa feito só para Windows, porém, pode não funcionar no Linux.'] ]],
        exs: [
          { n: '3.4', nome: 'De quem estamos falando?', tipo: 'classe', cols: ['Windows', 'Linux', 'Os dois'], txt: ['Marque a qual sistema cada frase se refere.'],
            itens: [['É feito pela Microsoft', 0, 'veja o primeiro parágrafo do conceito'], ['Tem várias distribuições, como Ubuntu e Mint', 1, 'veja o segundo parágrafo do conceito'], ['Organiza os arquivos em pastas', 2, 'isso é comum a todos os sistemas de computador'], ['O código é aberto para qualquer pessoa estudar', 1, 'só um deles permite isso'], ['Precisa de atualizações de segurança', 2, 'nenhum sistema é perfeito'], ['A licença costuma vir no preço do notebook', 0, 'só um deles tem licença paga']] },
        ] },
      { id: 'c', nome: '3. Na prática', titulo: '3. Usar os dois sistemas', tempo: 'Tempo sugerido: 13 min · Área simulada.',
        recado: 'Dois fornecedores querem o número do pedido. Um está no computador do balcão, o outro no do estoque. Você acha para mim?',
        conceitos: [['O que procurar em qualquer sistema', ['Todo sistema tem um lugar para **abrir programas**, um programa para **ver as pastas** e um menu da conta, para **bloquear, sair ou desligar**. O desenho muda, a ideia é a mesma.']], ['Terminal', ['Além das janelas, dá para dar ordens escritas. No Linux isso é comum. Três comandos resolvem muita coisa: **ls** lista o que há na pasta, **cd** entra numa pasta e **cat** mostra um texto.'] ]],
        exs: [
          { n: '3.5', nome: 'No balcão, com Windows', tipo: 'campo', passos: ['Na área simulada, clique em **Iniciar** e abra o **Explorador de Arquivos**.', 'Abra a pasta [[Documentos]] com dois cliques.', 'Abra o arquivo **pedido_toner.txt** e escreva abaixo o número do pedido.'],
            livre: (d) => window.SIMULADO(d, 'win', () => {}), campo: 'Número do pedido de toner', ex: 'Exemplo: 1234', val: num('7315', { 2848: 'esse é o pedido de papel, do outro computador' }) },
          { n: '3.6', nome: 'No estoque, com Linux', tipo: 'campo', passos: ['Aqui não há botão Iniciar. Os programas ficam na barra da esquerda. Abra o programa **Arquivos**.', 'Entre em [[Documentos]] e abra o arquivo **pedido_papel.txt**.', 'Escreva abaixo o número do pedido.'],
            livre: (d) => window.SIMULADO(d, 'lin', () => {}), campo: 'Número do pedido de papel', ex: 'Exemplo: 1234', val: num('2848', { 7315: 'esse é o pedido de toner, do outro computador' }), fim: 'Mesma ideia, desenho diferente.' },
          { n: '3.7', nome: 'Sair da mesa sem deixar tudo aberto', txt: ['Um cliente chamou no balcão e a tela está com dados de pagamento. **Bloqueie** o computador, sem desligar nem fechar os programas.', 'Dica: o caminho passa pelo menu da conta da Célia.'],
            livre: (d, a) => window.SIMULADO(d, 'win', (x) => (x === 'bloqueou' ? a.ok() : a.err(x === 'sair' ? 'sair da conta fecha os programas abertos. Procure a opção que só protege a tela' : x === 'desliga' ? 'desligar fecha tudo e demora para voltar. Procure a opção que só protege a tela' : 'você abriu um arquivo. O caminho é Iniciar, depois Célia'))), fim: 'No Windows de verdade, o atalho é a tecla ((Windows)) + ((L)).' },
          { n: '3.8', nome: 'Três comandos no terminal', passos: ['Digite "++ls++" e tecle ((Enter)) para ver as pastas.', 'Digite "++cd Documentos++" para entrar na pasta. O D é maiúsculo.', 'Digite "++ls++" de novo para ver os arquivos.', 'Digite "++cat telefones.txt++" para ler o arquivo com os ramais.'],
            livre: (d, a) => window.TERMINAL(d, (c, x, r) => { if (c === 'cat' && x === 'telefones.txt' && !/não encontrado/.test(r)) a.ok(); else if (/não encontrad/.test(r)) a.err(c === 'cat' ? 'o terminal não achou o arquivo. Entre antes em [[Documentos]] e copie o nome igual' : c === 'cd' ? 'o terminal não achou a pasta. Escreva Documentos com D maiúsculo' : 'esse comando não existe. Confira se digitou igual ao passo, com o espaço'); else a.pend('continue os passos'); }), fim: 'Quem cuida de servidores trabalha assim o dia todo.' },
        ] },
      { id: 'd', nome: '4. Decidir', titulo: '4. Decisões do dia a dia', tempo: 'Tempo sugerido: 5 min · Atualização e computador antigo.',
        recado: 'Última parte: duas situações que acontecem toda semana. O que você faria?',
        conceitos: [['Atualizar é proteger', ['Atualizações corrigem falhas que golpistas usam para invadir. Quando a empresa que faz o sistema **para de atualizar** uma versão, ela continua abrindo, mas fica cada vez menos segura.', 'Foi o que aconteceu com o Windows 10: o suporte comum terminou em outubro de 2025.'] ]],
        exs: [
          { n: '3.9', nome: 'Reiniciar agora?', tipo: 'escolha', txt: ['O computador pede para reiniciar e instalar uma atualização. Há um cliente esperando e uma venda aberta na tela.'],
            ops: [['Reinicio na hora, no meio da venda', 'a venda aberta pode se perder. Dá para escolher um momento melhor'], ['Adio sempre que o aviso aparecer', 'adiar para sempre deixa o computador sem proteção'], ['Termino a venda, salvo tudo e reinicio no fim do expediente', true]] },
          { n: '3.10', nome: 'O notebook antigo', tipo: 'escolha', txt: ['Um notebook antigo não aceita a versão nova do Windows, e a versão dele não recebe mais atualizações. Ele é usado só para e-mail e internet, e não há dinheiro para comprar outro agora. O que você sugere à Célia?'],
            ops: [['Continuar usando igual, já que ainda liga', 'ligar não significa estar seguro. Sem atualização, o risco cresce com o tempo'], ['Baixar um "ativador" da internet que promete liberar a versão nova', 'além de ilegal, esse tipo de programa costuma trazer vírus'], ['Copiar os arquivos para outro lugar e pedir ao técnico para testar o Linux nele', true]], fim: 'Para e-mail e internet, o Linux atende bem. A cópia dos arquivos vem sempre antes.' },
        ] },
    ],
  };
})();

/* Missão 7 · Configurações, Painel de Controle e ferramentas */
(function () {
  'use strict';
  const C = window.CONFIG;
  window.MISSAO = {
    num: 7, titulo: 'Missão 7: ajustar o computador', prox: ['desafio-final', 'missão 8'],
    intro: ['O computador do balcão está cheio de pequenos problemas: letra miúda, hora errada, impressora que ninguém acha. Hoje você resolve um por um.', 'Tudo acontece numa **área simulada**, com menus parecidos com os do Windows 11, só que menores. Nada muda no seu computador. Em computador de empresa ou escola, esses ajustes costumam ser bloqueados ou depender de autorização.'],
    temas: [
      { id: 'a', nome: '1. Configurações', titulo: '1. Achar o ajuste certo', tempo: 'Tempo sugerido: 9 min · Categorias, tamanho do texto e hora.',
        recado: 'Não decore caminho nenhum. Aprenda a pensar: do que se trata o problema? É tela, som, internet?',
        conceitos: [['Dois lugares para ajustar', ['**Configurações** é o lugar principal no Windows atual. Abre com ((Windows)) + ((I)) ou pelo botão Iniciar.', '**Painel de Controle** é o lugar antigo. Ainda existe e guarda alguns ajustes. Para abrir, digite o nome dele no menu Iniciar.', 'Os dois têm uma caixa de busca. Digitar "impressora" é mais rápido do que procurar nos menus.'] ]],
        exs: [
          { n: '7.1', nome: 'Em qual categoria?', tipo: 'classe', lista: true, cols: ['Sistema', 'Bluetooth e dispositivos', 'Rede e Internet', 'Personalização', 'Aplicativos', 'Hora e idioma', 'Acessibilidade'], txt: ['Escolha a categoria das Configurações para cada pedido.'],
            itens: [['Aumentar o brilho da tela', 0, 'tela e som ficam juntos, na primeira categoria'], ['Conectar ao Wi-Fi', 2, 'é um assunto de internet'], ['Instalar uma impressora', 1, 'impressora é um aparelho ligado ao computador'], ['Trocar a imagem de fundo', 3, 'é deixar o computador com a sua cara'], ['Remover um programa', 4, 'programa também se chama aplicativo'], ['Aumentar as letras para quem enxerga mal', 6, 'é uma ajuda para quem tem alguma dificuldade'], ['Acertar o fuso horário', 5, 'é um assunto de relógio']] },
          { n: '7.2', nome: 'Letras maiores para o seu Antônio', txt: ['O seu Antônio, do caixa, não consegue ler a tela. Aumente o **tamanho do texto** para **130% ou mais** e **aplique**.'],
            livre: (d, a) => C(d, (v) => { if (v.texto >= 130) a.ok(); else if (v.texto > 100) a.err('aumentou, mas ainda está abaixo de 130%'); }), fim: 'No computador de verdade: Configurações, Acessibilidade, Tamanho do texto.' },
          { n: '7.3', nome: 'O relógio errado', txt: ['O computador mostra 13:05, mas na loja, em Curitiba, são 14:05. A Célia já viu que o **fuso horário** está trocado. Corrija.'],
            livre: (d, a) => C(d, (v) => { if (v.fuso === 2) a.ok(); else if (v.fuso !== 1) a.err('esse não é o fuso de Curitiba, que segue o horário de Brasília'); }), fim: 'Hora errada bagunça nota fiscal, agenda e até o acesso a sites.' },
        ] },
      { id: 'b', nome: '2. Aparelhos e rede', titulo: '2. Impressora e internet', tempo: 'Tempo sugerido: 7 min · Adicionar impressora e escolher a rede.',
        recado: 'Mandei imprimir três vezes e saiu na loja do vizinho. Dá um jeito nisso, por favor!',
        conceitos: [['Impressora padrão', ['A **impressora padrão** é a que o computador usa quando você não escolhe nenhuma. Se ela estiver errada, o papel sai em outro lugar.']], ['Wi-Fi com cuidado', ['Rede **aberta** com nome chamativo pode ser armadilha para espiar o que você faz. No trabalho, use só a rede da empresa.'] ]],
        exs: [
          { n: '7.4', nome: 'A impressora do balcão', passos: ['Adicione a impressora **Girassol-Balcao**.', 'Depois, faça dela a impressora **padrão**.'],
            livre: (d, a) => C(d, (v) => { if (v.imps.includes('Vizinho-LaserPro')) a.err('você adicionou a impressora do vizinho. Procure a do balcão'); if (v.padrao === 'Girassol-Balcao') a.ok(); else if (v.imps.includes('Girassol-Balcao')) a.pend('impressora adicionada. Falta definir como padrão'); }), fim: 'No computador de verdade: Configurações, Bluetooth e dispositivos, Impressoras e scanners.' },
          { n: '7.5', nome: 'A rede certa', txt: ['Conecte o computador à rede da loja, **Girassol-Loja**. A senha está no caderno da Célia: "++Flor#2027++".'],
            livre: (d, a) => C(d, (v) => { if (v.rede === 'Girassol-Loja') a.ok(); else if (v.rede) a.err('essa rede é aberta e ninguém sabe de quem é. Conecte à rede da loja'); else if (v.senhaErr) a.err('senha incorreta. Maiúsculas e símbolos contam'); }) },
        ] },
      { id: 'c', nome: '3. Programas e espaço', titulo: '3. Programas, travamentos e disco cheio', tempo: 'Tempo sugerido: 9 min · Desinstalar, encerrar e limpar.',
        recado: 'Alguém clicou onde não devia e apareceu um programa estranho. E a planilha travou bem no fechamento do caixa.',
        conceitos: [['Desinstalar não é apagar o ícone', ['Apagar o ícone da área de trabalho **não remove** o programa. Para remover, use Configurações, Aplicativos, ou o Painel de Controle, em Programas.', 'Desconfie de programa que ninguém lembra de ter instalado e com editor desconhecido.']], ['Programa travado', ['O **Gerenciador de Tarefas** mostra tudo o que está aberto. Abre com ((Ctrl)) + ((Shift)) + ((Esc)). Ao finalizar uma tarefa, você perde o que não salvou nela, então espere um pouco antes.'] ]],
        exs: [
          { n: '7.6', nome: 'O intruso', txt: ['Um programa que ninguém instalou enche o navegador de propaganda. Encontre e desinstale pelo **Painel de Controle**.'],
            livre: (d, a) => window.PAINEL(d, (n) => (n === 'Super Ofertas Toolbar' ? a.ok() : a.err(`${n} é usado pela loja. Olhe a coluna Editor e a data de instalação`))), fim: 'Depois de remover, avise o suporte: pode haver mais coisa instalada.' },
          { n: '7.7', nome: 'A planilha travou', txt: ['Você já esperou alguns minutos e nada. Finalize **só** o programa travado. O Sistema de Vendas está com uma venda aberta.'],
            livre: (d, a) => window.TAREFAS(d, (n) => (n === 'Editor de Planilhas' ? a.ok() : a.err(`${n} estava funcionando. Veja na coluna Status qual não responde`))) },
          { n: '7.8', nome: 'Disco cheio', txt: ['O disco está quase cheio. Em Configurações, abra **Sistema** e **Armazenamento** e remova **só o que pode ser apagado sem risco**. Leia a descrição de cada item.'],
            livre: (d, a) => C(d, (v) => { if (!v.limpo) return; if (v.limpo.includes('down')) a.err('Downloads tem arquivos que alguém pode precisar. Desmarque esse item'); else if (v.limpo.length === 2) a.ok(); else a.err(v.limpo.length ? 'há mais um item que pode ser apagado sem risco' : 'marque os itens antes de remover'); }) },
        ] },
      { id: 'd', nome: '4. Proteger', titulo: '4. Atualização, avisos e ferramentas', tempo: 'Tempo sugerido: 6 min · Windows Update e permissão de administrador.',
        recado: 'Último capricho: deixar tudo atualizado e saber quando dizer não para uma janela que aparece do nada.',
        conceitos: [['Quando o Windows pergunta', ['Se um programa quer mudar algo importante, o Windows pergunta: **Deseja permitir que este aplicativo faça alterações?** Só aceite se foi **você** que começou a instalação e se conhece quem fez o programa.'] ]],
        exs: [
          { n: '7.9', nome: 'Atualizar sem atrapalhar', txt: ['Verifique se há atualizações. O reinício não pode ser no horário da loja, que fecha às **18h**. Agende para depois.'],
            livre: (d, a) => C(d, (v) => { if (/18:30/.test(v.reinicio)) a.ok(); else if (v.reinicio) a.err('nesse horário a loja está aberta. Agende para depois das 18h'); else if (v.upd) a.pend('atualização encontrada. Falta agendar o reinício'); }) },
          { n: '7.10', nome: 'A janela que apareceu do nada', tipo: 'escolha', txt: ['Você está lendo um e-mail e surge a pergunta: "Deseja permitir que este aplicativo faça alterações no seu dispositivo? **atualizador_gratis.exe**. Editor: **desconhecido**."'],
            ops: [['Sim, porque deve ser uma atualização', 'atualização do Windows vem pelo Windows Update, não por um arquivo de editor desconhecido'], ['Não, e aviso o responsável pelo computador', true], ['Sim, e depois passo o antivírus', 'depois do sim, o programa já pode ter feito o estrago']] },
          { n: '7.11', nome: 'A ferramenta certa', tipo: 'classe', lista: true, cols: ['Bloco de Notas', 'Calculadora', 'Ferramenta de Captura', 'Gerenciador de Tarefas', 'Lupa'], txt: ['O Windows já vem com ferramentas prontas. Qual resolve cada situação?'],
            itens: [['Mandar ao suporte a imagem de um erro', 2, 'ela tira foto de uma parte da tela'], ['Ver o que está deixando o computador lento', 3, 'ele mostra quanto cada programa usa'], ['Anotar um recado rápido, sem formatação', 0, 'é o editor de texto mais simples'], ['Ampliar só um pedaço da tela para ler', 4, 'o nome é igual ao do objeto que aumenta as coisas'], ['Descobrir 15% de R$ 240,00', 1, 'é uma conta rápida']] },
        ] },
    ],
  };
})();

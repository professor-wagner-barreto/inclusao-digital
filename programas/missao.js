/* Missão 6 · O programa certo para cada pedido */
(function () {
  'use strict';
  const P = window.PRATICAS;
  window.MISSAO = {
    num: 6, titulo: 'Missão 6: o programa certo para cada pedido', prox: ['painel-de-controle', 'missão 7'],
    intro: ['Na Papelaria Girassol ninguém pede "abra o editor de texto". Pedem um cartaz, uma conta, um orçamento. Escolher a ferramenta certa é com você.'],
    temas: [
      { id: 'a', nome: '1. Escolher', titulo: '1. Do pedido ao programa', tempo: 'Tempo sugerido: 5 min · Texto, planilha, apresentação e e-mail.',
        recado: 'Já vi gente somar na calculadora e digitar o total na planilha. Vamos usar cada programa para o que ele faz de melhor.',
        conceitos: [['Quatro programas de escritório', ['**Editor de texto**: cartas, contratos, currículos. **Planilha**: tabelas, contas, controle de estoque.', '**Apresentação**: slides para mostrar a um grupo. **E-mail**: mensagem que fica registrada, com anexo.', 'O nome muda conforme a empresa que faz o programa, mas a função é a mesma. Aprenda a função.'] ]],
        exs: [
          { n: '6.1', nome: 'O que a Célia pediu', tipo: 'classe', lista: true, cols: ['Editor de texto', 'Planilha', 'Apresentação', 'E-mail'], txt: ['Escolha o melhor programa para cada pedido.'],
            itens: [['"Some as vendas de cada dia e mostre o total do mês."', 1, 'é conta com linhas e colunas'], ['"Escreva o contrato de aluguel, com cláusulas e assinatura."', 0, 'é um documento de texto longo'], ['"Mande a nota fiscal para o cliente e me coloque em cópia."', 3, 'é uma mensagem com anexo'], ['"Mostre os resultados para a equipe no telão."', 2, 'é para um grupo ver ao mesmo tempo'], ['"Controle quantas caixas entram e saem do estoque."', 1, 'são quantidades que mudam todo dia']] },
          { n: '6.2', nome: 'Nomes diferentes, mesma função', tipo: 'classe', cols: ['Texto', 'Planilha', 'Slides'], txt: ['Cada empresa usa um pacote. Diga o que cada programa faz.'],
            itens: [['Microsoft Word', 0, 'é o editor de texto da Microsoft'], ['Google Planilhas', 1, 'o nome já diz'], ['Microsoft PowerPoint', 2, 'serve para mostrar slides'], ['Google Documentos', 0, 'serve para escrever documentos'], ['LibreOffice Calc', 1, 'Calc vem de cálculo'], ['Microsoft Excel', 1, 'é usado para tabelas e contas'], ['LibreOffice Writer', 0, 'writer, em inglês, é escritor']] },
        ] },
      { id: 'b', nome: '2. Arquivos', titulo: '2. O arquivo certo para enviar', tempo: 'Tempo sugerido: 7 min · Extensões e PDF.',
        recado: 'Um cliente disse que o orçamento "abriu todo torto". Era um documento de texto. Vamos mandar do jeito certo.',
        conceitos: [['A extensão diz o tipo', ['As letras depois do ponto são a **extensão**: em **lista.xlsx**, a extensão é .xlsx. Ela diz ao computador qual programa abre o arquivo.', '**.docx** é texto, **.xlsx** é planilha, **.pptx** é apresentação, **.jpg** e **.png** são imagens, **.mp4** é vídeo, **.zip** é um pacote.', 'O **.pdf** aparece igual em qualquer aparelho e não é feito para ser alterado. Por isso é o melhor para enviar documento pronto.'] ]],
        exs: [
          { n: '6.3', nome: 'Que arquivo é esse?', tipo: 'classe', lista: true, cols: ['Texto', 'Planilha', 'Apresentação', 'Imagem', 'Pacote compactado', 'Documento pronto para enviar'], txt: ['Diga o que é cada arquivo, só pela extensão.'],
            itens: [['vendas_janeiro.xlsx', 1, 'veja .xlsx no conceito'], ['fachada.jpg', 3, 'veja .jpg no conceito'], ['contrato_rascunho.docx', 0, 'veja .docx no conceito'], ['orcamento_marta.pdf', 5, 'veja .pdf no conceito'], ['fotos_vitrine.zip', 4, 'veja .zip no conceito'], ['reuniao_equipe.pptx', 2, 'veja .pptx no conceito']] },
          { n: '6.4', nome: 'O orçamento da dona Marta', tipo: 'escolha', txt: ['O orçamento está pronto no editor de texto. Ele deve abrir igual no celular da cliente, sem ninguém mexer nos valores. Como enviar?'],
            ops: [['Em .docx, do jeito que está', 'pode abrir desarrumado em outro aparelho, e qualquer pessoa altera'], ['Uma foto da tela, tirada com o celular', 'fica ruim de ler e de imprimir'], ['Em .pdf', true]], fim: 'PDF mantém a aparência. Alterar é mais difícil, mas não impossível.' },
          { n: '6.5', nome: 'Criar um PDF de verdade', passos: ['Nesta página, tecle ((Ctrl)) + ((P)). A janela de impressão se abre.', 'Em **Destino** ou **Impressora**, escolha **Salvar como PDF**.', 'Clique em **Salvar** e dê ao arquivo o nome "++teste_pdf++". Guarde em [[Downloads]] ou [[Documentos]].', 'Clique no botão abaixo e escolha o arquivo que você criou.'],
            livre: (d, a) => P.entrega(d, a, { botao: 'Escolher o PDF', val: (n, t, b) => (String.fromCharCode(...b.slice(0, 5)) !== '%PDF-' ? 'esse arquivo não é um PDF. Na janela de impressão, escolha Salvar como PDF' : a.norm(n).replace(/[\s_-]+/g, ' ').startsWith('teste pdf') || 'é um PDF, mas com outro nome. Salve de novo como "++teste_pdf++"') }), fim: 'Funciona em quase todo programa: imprimir e escolher PDF.' },
        ] },
      { id: 'c', nome: '3. E-mail', titulo: '3. E-mail profissional', tempo: 'Tempo sugerido: 7 min · Para, Cc, Cco, assunto e anexo.',
        recado: 'O e-mail fala em nome da loja. Confira tudo antes de apertar Enviar, porque depois não volta.',
        conceitos: [['Os campos', ['**Para**: quem precisa responder ou agir. **Cc**: quem só precisa saber. **Cco**: cópia escondida, ninguém vê os endereços uns dos outros.', '**Assunto**: diga do que se trata em poucas palavras. "Orçamento de cadernos" é bom. "Oi" não é.', 'No texto: cumprimento, o motivo, a despedida e o seu nome.'] ]],
        exs: [
          { n: '6.6', nome: 'Enviar o orçamento', txt: ['Envie o **orçamento** para a dona Marta, com a **Célia em cópia**. Escreva o assunto e uma mensagem curta e não esqueça o anexo. É um treino: nada é enviado de verdade.', 'Os endereços terminam em .example porque são fictícios.'],
            livre: (d, a) => P.email(d, a, { contatos: [['Marta (cliente)', 'marta@clientes.example'], ['Célia', 'celia@girassol.example'], ['Folha Branca (fornecedor)', 'pedidos@folhabranca.example']], anexos: ['lista_de_precos_de_custo.xlsx', 'orcamento_marta.pdf', 'salarios.xlsx'], para: 'marta@clientes.example', cc: 'celia@girassol.example', anexo: 'orcamento_marta.pdf', assunto: /orcamento/, corpo: /orcamento/, dicas: { assunto: 'o assunto precisa dizer do que se trata. Use a palavra orçamento', corpo: 'diga na mensagem o que está em anexo' } }) },
          { n: '6.7', nome: 'Aviso para 40 clientes', tipo: 'escolha', txt: ['A loja vai avisar 40 clientes do novo horário, em um só e-mail. Onde colocar os endereços?'],
            ops: [['No campo Para, separados por ponto e vírgula', 'cada cliente veria o e-mail dos outros 39. E-mail é dado pessoal'], ['No campo Cco', true], ['No campo Cc', 'no Cc todos também veem os endereços']], fim: 'Expor os endereços dos clientes pode ferir a LGPD, a lei de proteção de dados.' },
        ] },
      { id: 'd', nome: '4. Na nuvem', titulo: '4. Nuvem, agenda e inteligência artificial', tempo: 'Tempo sugerido: 5 min · Trabalho em equipe com cuidado.',
        recado: 'Hoje quase tudo fica na internet. É prático, mas basta um clique errado para mostrar o que não devia.',
        conceitos: [['Compartilhar na nuvem', ['**Nuvem** é guardar o arquivo em computadores na internet. Várias pessoas usam o mesmo arquivo, sem mandar cópias.', 'Ao compartilhar, você escolhe: **só ver**, **comentar** ou **editar**. Dê só a permissão de que a pessoa precisa.']], ['Inteligência artificial', ['Assistentes de IA ajudam a escrever e resumir, mas **erram mesmo quando parecem ter certeza**. Confira o que eles dizem.', 'Não cole **dado pessoal nem informação interna da empresa** sem autorização.'] ]],
        exs: [
          { n: '6.8', nome: 'Ferramentas da equipe', tipo: 'classe', lista: true, cols: ['Agenda on-line', 'Armazenamento em nuvem', 'Videochamada', 'Aplicativo de mensagens'], txt: ['Escolha a melhor ferramenta para cada situação.'],
            itens: [['Marcar a reunião de quinta e avisar todos na hora certa', 0, 'ela guarda compromissos e manda lembrete'], ['Três pessoas mexerem na mesma planilha', 1, 'o arquivo precisa ficar num lugar só, na internet'], ['Conversar com um fornecedor de outra cidade, vendo o produto', 2, 'é preciso som e imagem'], ['Avisar rapidinho que você vai atrasar 5 minutos', 3, 'é um recado curto e rápido']] },
          { n: '6.9', nome: 'Qual permissão dar?', tipo: 'escolha', txt: ['Um cliente quer consultar a tabela de preços, que muda toda semana e fica na nuvem. Qual permissão você dá?'],
            ops: [['Pode editar', 'ele poderia mudar os preços, até sem querer'], ['Só ver', true], ['Mando minha senha para ele entrar na conta', 'senha não se empresta. Quem entra na conta vê tudo e pode mudar tudo']] },
          { n: '6.10', nome: 'Posso colar na IA?', tipo: 'classe', cols: ['Pode', 'Não pode'], txt: ['Você usa um assistente de IA gratuito, sem combinar nada com a empresa. O que dá para pedir a ele?'],
            itens: [['Ideias de frase para o cartaz de volta às aulas', 0, 'isso não revela nada da empresa nem de ninguém'], ['Organizar uma lista com nome e CPF dos clientes', 1, 'CPF é dado pessoal'], ['Resumir uma notícia que saiu no jornal', 0, 'a notícia já é pública'], ['Analisar a planilha de salários da equipe', 1, 'é informação interna e pessoal'], ['Explicar como fazer uma soma na planilha', 0, 'é uma dúvida geral, sem dados de ninguém']] },
        ] },
    ],
  };
})();

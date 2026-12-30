/* Missão 8 · Desafio final: um dia de expediente */
(function () {
  'use strict';
  const P = window.PRATICAS;
  window.MISSAO = {
    num: 8, titulo: 'Missão 8: um dia de expediente', fecho: 'Você completou a última missão do curso.',
    intro: ['A Célia viajou e deixou a loja com você. Este é o desafio final: um dia inteiro, da primeira mensagem até desligar o computador. Ele junta tudo o que você fez nas outras missões, com menos explicação.', 'Uma dica: nem toda mensagem que chega é de quem diz ser.'],
    temas: [
      { id: 'a', nome: '1. Manhã', titulo: '1. Manhã: a caixa de entrada', tempo: 'Tempo sugerido: 8 min · Separar mensagem confiável de golpe.',
        recado: 'Bom dia! Já estou na estrada. Comece pelos e-mails, com calma. Tem gente se passando por fornecedor.',
        conceitos: [['Os sinais do golpe', ['**Endereço** parecido, mas diferente do que você conhece. **Pressa**: "hoje", "em 1 hora", "último aviso".', '**Pedido estranho**: senha, código, mudança de conta para pagamento. **Link** que leva a outro lugar ou a um arquivo que termina em .exe.', 'O nome que aparece qualquer um escreve. O que conta é o **endereço completo**.'] ]],
        exs: [
          { n: '8.1', nome: 'Confiável ou golpe?', txt: ['Abra as seis mensagens e decida: confiável ou golpe? Os endereços terminam em .example porque são fictícios.'], livre: (d, a) => window.CAIXA(d, a) },
          { n: '8.2', nome: 'O boleto que mudou', tipo: 'escolha', txt: ['Chegou um boleto "novo" da Folha Branca, com pressa e desconto. Você ficou na dúvida. Como confirmar?'],
            ops: [['Respondo o e-mail perguntando se é verdade', 'quem responde é o próprio golpista, e ele vai dizer que sim'], ['Ligo para o telefone que está no boleto novo', 'esse telefone também pode ser do golpista'], ['Ligo para o telefone da Folha Branca que já está no cadastro da loja', true]], fim: 'Confirme sempre por um caminho que você já conhecia antes.' },
          { n: '8.3', nome: 'O código que chegou no celular', tipo: 'escolha', txt: ['Alguém liga dizendo ser do banco da loja: "Para cancelar uma compra suspeita, me diga o código de 6 números que acabou de chegar por mensagem."'],
            ops: [['Digo o código, para cancelar a compra logo', 'o código é a chave da conta. Com ele, o golpista entra'], ['Desligo e ligo para o número oficial do banco', true], ['Digo só os três primeiros números', 'nenhum pedaço do código deve ser passado a ninguém']] },
        ] },
      { id: 'b', nome: '2. Orçamento', titulo: '2. Antes das 10h: o orçamento da dona Marta', tempo: 'Tempo sugerido: 11 min · Calcular, salvar e enviar.',
        recado: 'A dona Marta tem pressa. Faça a conta com cuidado, porque o que a gente escreve, a gente cumpre.',
        conceitos: [['O pedido', ['**30 cadernos** a R$ 12,90 cada e **5 caixas de caneta** a R$ 34,50 cada. À vista, a loja dá **10% de desconto** no total.'] ]],
        exs: [
          { n: '8.4', nome: 'A conta certa', tipo: 'campo', txt: ['Use a calculadora ou uma planilha do computador. Qual é o total **com o desconto**?'], campo: 'Total com desconto, em reais', ex: 'Exemplo: 250,00',
            val: (v) => { let s = v.replace(/r\$|\s/g, ''); s = /,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s; const n = Math.round(+s * 100); return n === 50355 || (n === 55950 ? 'esse é o total sem o desconto. Tire 10%' : n === 5595 ? 'esse é o valor do desconto. Tire do total' : Math.floor(n / 100) === 503 ? 'confira os centavos' : 'calcule 30 vezes 12,90, some 5 vezes 34,50 e tire 10%'); }, fim: '387,00 + 172,50 = 559,50. Menos 55,95 de desconto, fica R$ 503,55.' },
          { n: '8.5', nome: 'Guardar no computador', passos: ['Abra o **Bloco de Notas** ou outro editor de texto simples do seu computador.', 'Escreva o nome da cliente, os produtos com as quantidades e o total com desconto.', 'Salve em [[Documentos]] com o nome "++orcamento_marta++".', 'Clique no botão abaixo e escolha o arquivo.'],
            livre: (d, a) => P.entrega(d, a, { botao: 'Escolher o arquivo', val: (n, t) => { const nm = a.norm(n).replace(/[\s_-]+/g, ' '), x = a.norm(t); if (!/\.txt$/.test(nm) && /\.[a-z]{3,4}$/.test(nm)) return 'esse arquivo não é de texto simples. Use o Bloco de Notas'; if (!nm.startsWith('orcamento marta')) return 'o nome do arquivo deve ser "++orcamento_marta++"'; if (!x) return 'o arquivo está vazio. Escreva, salve e escolha de novo'; if (!/marta/.test(x)) return 'falta o nome da cliente no texto'; if (!/cadernos?/.test(x) || !/canetas?/.test(x)) return 'faltam os produtos: cadernos e canetas'; if (!/\b30\b/.test(x) || !/\b5\b/.test(x)) return 'faltam as quantidades dos produtos'; return /503[.,]55/.test(x) || 'o total no arquivo não é o do exercício 8.4'; } }), fim: 'O site leu o arquivo só aqui no navegador. Nada foi enviado.' },
          { n: '8.6', nome: 'Responder à cliente', txt: ['Responda à dona Marta com o orçamento em anexo e a Célia em cópia. Diga o **total com desconto** na mensagem.'],
            livre: (d, a) => P.email(d, a, { contatos: [['Marta', 'marta@clientes.example'], ['Célia', 'celia@girassol.example'], ['Folha Branca', 'pedidos@folhabranca.example']], anexos: ['boleto.exe', 'orcamento_joao.pdf', 'orcamento_marta.pdf'], para: 'marta@clientes.example', cc: 'celia@girassol.example', anexo: 'orcamento_marta.pdf', assunto: /orcamento/, corpo: /503[.,]55/, dicas: { assunto: 'o assunto precisa dizer do que se trata. Use a palavra orçamento', corpo: 'falta o total com desconto na mensagem' } }) },
        ] },
      { id: 'c', nome: '3. Tarde', titulo: '3. Tarde: imprevistos', tempo: 'Tempo sugerido: 6 min · Prioridade, suporte e senha.',
        recado: 'Soube que a tarde está corrida. Respire e resolva uma coisa de cada vez.',
        conceitos: [['Senha forte', ['Senha longa é melhor que senha complicada. Junte **três ou quatro palavras sem relação**, com números ou símbolos no meio.', 'Use uma senha diferente em cada serviço e ative a **verificação em duas etapas**: além da senha, o serviço pede um código.'] ]],
        exs: [
          { n: '8.7', nome: 'O que vem primeiro?', tipo: 'ordem', txt: ['São 14h. Coloque as tarefas na ordem em que devem ser feitas.'],
            itens: ['Atender o cliente que está **no balcão agora**', 'Religar a impressora para as notas **das 15h**', 'Responder um fornecedor **até as 17h**', 'Arrumar as pastas antigas, **quando sobrar tempo**'], ini: [3, 2, 0, 1], dica: 'Olhe o prazo de cada tarefa' },
          { n: '8.8', nome: 'A internet caiu', tipo: 'escolha', txt: ['Nenhum site abre no computador do balcão. Os outros computadores da loja também ficaram sem internet. Qual é o primeiro passo?'],
            ops: [['Reinstalar o navegador', 'se todos os computadores pararam, o problema não está num programa deste aqui'], ['Ver se o roteador está ligado e com as luzes normais', true], ['Trocar o teclado', 'o teclado não tem relação com a internet']], fim: 'Quando para em todos, a causa está no que eles têm em comum.' },
          { n: '8.9', nome: 'Uma senha para o sistema novo', txt: ['Invente uma senha forte **só para este exercício**. Não use uma senha sua. Ela não fica guardada.'], livre: (d, a) => window.SENHA(d, a), fim: 'Nunca deixe senha em bilhete no monitor. Um gerenciador de senhas guarda todas com segurança.' },
        ] },
      { id: 'd', nome: '4. Fim do dia', titulo: '4. Fim do dia: fechar tudo', tempo: 'Tempo sugerido: 4 min · Cópia de segurança e saída.',
        recado: 'Que dia! Falta só fechar direito. Quem sai com pressa é quem perde arquivo.',
        conceitos: [['Cópia de segurança', ['**Backup** é ter o arquivo em **outro lugar**: outro disco, pen drive guardado ou nuvem. Cópia na mesma pasta não protege, porque se o disco falhar, vão as duas.'] ]],
        exs: [
          { n: '8.10', nome: 'Onde guardar a cópia', tipo: 'escolha', txt: ['Qual destas é uma cópia de segurança de verdade dos arquivos da loja?'],
            ops: [['Uma segunda pasta no mesmo computador', 'se o disco falhar ou o computador for roubado, as duas somem'], ['Uma cópia na conta de nuvem da empresa', true], ['Um atalho na área de trabalho', 'o atalho só aponta para o arquivo, não guarda nada']] },
          { n: '8.11', nome: 'Antes de ir embora', tipo: 'ordem', txt: ['Coloque na ordem o fechamento do dia.'],
            itens: ['**Salvar** os arquivos abertos', 'Fazer a **cópia de segurança** dos arquivos salvos', '**Conferir** se a cópia foi mesmo para o lugar certo', 'Fechar os programas e **desligar** pelo menu Iniciar'], ini: [3, 1, 2, 0], dica: 'Pense no que se perde se a etapa anterior não foi feita', fim: 'Pronto. A Célia já pode viajar de novo.' },
        ] },
    ],
  };
})();

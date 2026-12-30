/* Conteúdo da missão e regra de correção.
   ok(P, R) recebe a pasta lida (P, ou null) e as respostas digitadas (R) e devolve [situação, dica]. */
(function () {
  'use strict';
  // Nos textos: [[pasta]], ++nome a digitar++ e **negrito** (arquivos, botões e teclas)
  const M = window.M, OK = ['ok'], PEND = ['pend'], err = (d) => ['err', d];
  // O computador do aluno muda o caminho de alguns passos
  const LINUX = /Linux/.test(navigator.platform) && !/Android/.test(navigator.userAgent);
  const ALVO = 'documentos da empresa';
  const NOME = {}; window.ARQUIVOS.forEach((a) => { NOME[a.id] = M.semExt(a.nome); });
  // Os anos vêm dos nomes dos arquivos: na virada, basta gerar o pacote de novo
  const [ANO1, ANO2] = ['energia', 'internet'].map((i) => NOME[i].match(/20\d\d/)[0]);
  const PRECISA = Object.keys(NOME).filter((i) => i !== 'teste');
  const PASTAS = ['Clientes', 'Financeiro', 'Imagens', 'Recursos Humanos'];
  const lista = (v) => (v.length < 2 ? v.join('') : v.slice(0, -1).join(', ') + ' e ' + v[v.length - 1]);
  const tem = (P, id) => P.files.filter((f) => f.id === id);
  const noTopo = (P, n) => P.dirs.some((d) => d.length === 1 && M.norm(d[0]) === n);

  // distância de edição, para avisar erro de digitação no nome da pasta
  const dist = (a, b) => { let l = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const m = [i]; for (let j = 1; j <= b.length; j++) m[j] = Math.min(l[j] + 1, m[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); l = m; } return l[b.length]; };
  const parecida = (P, n) => { const d = P.dirs.find((x) => { const y = M.norm(x[x.length - 1]); return y !== n && dist(y, n) <= 2; }); return d && d[d.length - 1]; };

  // cada arquivo precisa estar no destino e não pode ter ficado para trás (a pasta Backup não conta)
  const mover = (P, destinos) => {
    const falta = [], sobra = []; let certos = 0;
    Object.entries(destinos).forEach(([id, dest]) => {
      const fs = tem(P, id).filter((f) => f.onde[0] !== 'backup'), certo = (f) => dest.every((s, i) => f.onde[i] === s);
      if (!fs.some(certo)) falta.push(id); else { certos++; if (!fs.every(certo)) sobra.push(id); }
    });
    return { falta, sobra, certos };
  };
  const avaliaMover = (P, destinos, rotulo) => {
    const r = mover(P, destinos); if (!r.certos) return null;
    if (r.falta.length) return err(`falta colocar ${lista(r.falta.map((i) => NOME[i]))} ${rotulo}`);
    if (r.sobra.length) return err(`sobrou outra cópia de ${lista(r.sobra.map((i) => NOME[i]))} fora do lugar. Era para mover, não copiar: apague a que sobrou`);
    return OK;
  };

  // Quantidades que o aluno escreveu para uma pasta. Vale a linha que começa com o nome dela; sem essa, qualquer linha que a cite.
  const NUM = ['zero', 'um', 'dois', 'tres', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
  const contados = (txt, pasta) => {
    const L = txt.split(/\r\n?|\n/).map(M.norm).filter((l) => l.includes(pasta)), ini = L.filter((l) => l.replace(/^(\W+|a |na |em |pasta )+/, '').startsWith(pasta));
    const ler = (l) => {
      // várias pastas na mesma linha: só o trecho até a próxima pasta
      let s = l; if (PASTAS.filter((n) => l.includes(M.norm(n))).length > 1) { s = l.slice(l.indexOf(pasta) + pasta.length); PASTAS.forEach((n) => { const k = s.indexOf(M.norm(n)); if (k >= 0) s = s.slice(0, k); }); }
      s = s.replace(/\buma\b/g, 'um').replace(/\bduas\b/g, 'dois');
      const v = (x) => (/^\d/.test(x) ? +x : NUM.indexOf(x)), arq = [...s.matchAll(new RegExp(`\\b(\\d+|${NUM.join('|')})\\s+(?:arquivos?|documentos?|itens|imagens|fotos)\\b`, 'g'))].map((m) => v(m[1]));
      return arq.length ? arq : [...s.matchAll(/\b\d+\b/g)].map((m) => +m[0]).filter((n) => n < 1900);
    };
    return (ini.some((l) => ler(l).length) ? ini : L).flatMap(ler);
  };

  window.MISSAO = {
    // Por que a pasta escolhida não serve: '' (serve), 'fora' (a certa está dentro dela), 'renomear' (é a certa, com o nome antigo) ou 'outra'
    errada: (P) => (M.norm(P.nome) === ALVO ? '' : P.dirs.some((d) => M.norm(d[d.length - 1]) === ALVO) ? 'fora' : PRECISA.filter((i) => tem(P, i).length).length > PRECISA.length / 2 ? 'renomear' : 'outra'),
    titulo: 'Missão 5 · Arquivos e pastas da empresa',
    temas: [
      {
        id: 'a', nome: '1. Receber', titulo: '1. Receber os arquivos', tempo: 'Tempo sugerido: 8 min · Baixar, extrair, renomear e mostrar a pasta ao site.',
        recado: 'Oi! Boas-vindas à Papelaria Girassol. O Renato trocou de setor e deixou todos os arquivos misturados num pacote. Primeiro vamos trazer esse pacote para o seu computador. Faça um passo de cada vez, na ordem. E não saia do computador antes de terminar: aqui os arquivos são apagados na saída.',
        conceitos: [
          ['Arquivo, pasta e arquivo compactado', [
            'Arquivo é cada coisa guardada no computador: um texto, uma imagem, uma conta em PDF.',
            'Pasta serve para guardar arquivos juntos, como uma pasta de papel no armário.',
            'Arquivo compactado (.zip) é um pacote com vários arquivos dentro. Antes de trabalhar neles, é preciso extrair, ou seja, tirar do pacote.',
          ]],
        ],
        exs: [
          { n: '5.1', nome: 'Baixar e extrair os arquivos', espera: 'o site confere depois que você escolher a pasta, no exercício 5.2', passos: [
            { t: 'Baixe o pacote. Ele vai para a pasta [[Downloads]] do computador.', acao: 'baixar' },
            LINUX ? 'Abra o gerenciador de arquivos do computador e entre em [[Downloads]].' : 'Abra o Explorador de Arquivos: segure a tecla **Windows** e aperte **E**. Na lista à esquerda, clique em [[Downloads]]. Se a tecla não funcionar, clique no botão **Iniciar**, depois no ícone de folha (Documentos), e a mesma janela abre.',
            LINUX ? 'Clique com o botão direito no pacote **Arquivos-do-Renato** e escolha **Extrair aqui**.' : 'Clique com o botão direito no pacote **Arquivos-do-Renato** e escolha **Extrair Tudo**. Na janela que abrir, clique em **Extrair**.',
            'Vai aparecer uma pasta nova, também chamada [[Arquivos-do-Renato]], com 14 arquivos dentro. Se você está vendo os 14 arquivos, deu certo.'],
            ok: (P) => {
              if (!P) return PEND;
              const f = PRECISA.filter((i) => !tem(P, i).length);
              if (!f.length) return OK;
              if (f.length === PRECISA.length) return err(P.files.some((x) => x.ext === 'zip') ? 'a pasta escolhida tem só o pacote .zip. Extraia os arquivos primeiro' : 'não achei os arquivos do Renato nesta pasta. Confira se escolheu a pasta certa');
              return err(`${f.length === 1 ? 'falta o arquivo' : 'faltam os arquivos'} ${lista(f.map((i) => NOME[i]))}. Veja na Lixeira ou extraia de novo`);
            } },
          { n: '5.2', nome: 'Renomear a pasta e mostrar ao site', passos: [
            'Volte para [[Downloads]]. Clique com o **botão direito** na pasta nova e escolha **Renomear**. É na pasta, não no pacote .zip.',
            'Apague o nome antigo, digite "++Documentos da Empresa++" e tecle **Enter**.',
            { t: 'Agora mostre a pasta ao site. Clique no botão, ache a pasta [[Documentos da Empresa]] em [[Downloads]], selecione e confirme. Atenção: não é a pasta Documentos do computador. O navegador vai pedir permissão: aceite. Você só faz isso uma vez.', acao: 'escolher' }],
            ok: (P) => {
              if (!P) return PEND;
              if (M.norm(P.nome) === ALVO) return OK;
              if (window.MISSAO.errada(P) === 'fora') return err(`você escolheu a pasta [[${P.nome}]], que fica por fora. Escolha a [[Documentos da Empresa]], que está dentro dela`);
              return err(window.MISSAO.errada(P) === 'renomear' ? `a pasta ainda se chama [[${P.nome}]]. Renomeie para "++Documentos da Empresa++" e escolha de novo` : `você escolheu a pasta [[${P.nome}]]. Escolha a [[Documentos da Empresa]]`);
            } },
        ],
      },
      {
        id: 'b', nome: '2. Organizar', titulo: '2. Organizar por assunto', tempo: 'Tempo sugerido: 12 min · Criar pastas e mover arquivos.',
        recado: 'Aqui na empresa cada setor tem a sua pasta. Assim, quem entrar no lugar de alguém acha tudo sem precisar perguntar.',
        conceitos: [
          ['Criar e mover', [
            'Pasta nova: Ctrl + Shift + N, ou botão direito num espaço vazio, **Novo**, **Pasta**.',
            'Mover: selecione, Ctrl + X (recortar), abra a pasta de destino e Ctrl + V (colar). O arquivo sai de um lugar e vai para o outro.',
            'Vários de uma vez: segure Ctrl e clique em cada arquivo.',
            'Errou? Ctrl + Z desfaz a última ação, também com arquivos.',
          ]],
        ],
        exs: [
          { n: '5.3', nome: 'Criar as pastas dos setores', txt: ['Dentro de [[Documentos da Empresa]], crie quatro pastas: "++Clientes++", "++Financeiro++", "++Imagens++" e "++Recursos Humanos++".'],
            ok: (P) => {
              if (!P) return PEND;
              const f = PASTAS.filter((n) => !noTopo(P, M.norm(n))); if (!f.length) return OK;
              const t = f.map((n) => [n, parecida(P, M.norm(n))]).find((x) => x[1]);
              if (t) return err(`achei uma pasta chamada [[${t[1]}]]. Confira se era para ser "++${t[0]}++"`);
              if (f.length === PASTAS.length && !P.dirs.length) return PEND;
              return err(`${f.length === 1 ? 'falta a pasta' : 'faltam as pastas'} ${lista(f.map((n) => `[[${n}]]`))}${P.vivo || P.completo ? '' : '. Neste modo, pasta vazia não aparece: coloque os arquivos nela e confira de novo'}`);
            } },
          { n: '5.4', nome: 'Guardar as imagens', txt: ['Mova os três arquivos que começam com "imagem" para a pasta [[Imagens]]. Selecione os três com Ctrl e mova de uma vez.', 'Atenção: é a [[Imagens]] que você criou dentro de [[Documentos da Empresa]]. O computador já tem outra pasta com esse nome, na lista à esquerda. Não use aquela.'],
            ok: (P) => (P && avaliaMover(P, { fachada: ['imagens'], estoque: ['imagens'], balcao: ['imagens'] }, 'na pasta [[Imagens]]')) || PEND },
          { n: '5.5', nome: 'Clientes e Recursos Humanos', txt: ['Mova **lista_clientes** e **pedido_padaria** para a pasta [[Clientes]].', 'Mova **escala_de_folgas** e **folha_de_ponto** para a pasta [[Recursos Humanos]].', 'Existe também uma **lista_clientes - Copia**. Deixe onde está, ela é assunto para depois.'],
            ok: (P) => (P && avaliaMover(P, { clientes: ['clientes'], pedido: ['clientes'], escala: ['recursos humanos'], ponto: ['recursos humanos'] }, 'na pasta certa')) || PEND },
          { n: '5.6', nome: 'Financeiro separado por ano', txt: ['Dentro da pasta [[Financeiro]], crie duas pastas: "++' + ANO1 + '++" e "++' + ANO2 + '++".', 'Mova cada boleto e cada nota fiscal para a pasta do seu ano, [[' + ANO1 + ']] ou [[' + ANO2 + ']]. O ano está no nome do arquivo.'],
            ok: (P) => {
              if (!P) return PEND;
              const D = { energia: ['financeiro', ANO1], papel: ['financeiro', ANO1], internet: ['financeiro', ANO2], limpeza: ['financeiro', ANO2] };
              const troca = Object.keys(D).filter((i) => tem(P, i).some((f) => f.onde[0] === 'financeiro' && /^20\d\d$/.test(f.onde[1] || '') && f.onde[1] !== D[i][1]));
              if (troca.length) return err(`${lista(troca.map((i) => NOME[i]))} está na pasta do ano errado. Olhe o ano no nome do arquivo`);
              const r = avaliaMover(P, D, 'na pasta do ano, dentro de [[Financeiro]]'); if (r) return r;
              return Object.keys(D).some((i) => tem(P, i).some((f) => f.onde[0] === 'financeiro')) ? err(`os arquivos chegaram em [[Financeiro]]. Agora separe nas pastas [[${ANO1}]] e [[${ANO2}]], dentro dela`) : PEND;
            } },
        ],
      },
      {
        id: 'c', nome: '3. Investigar', titulo: '3. Encontrar a informação', tempo: 'Tempo sugerido: 7 min · Abrir, descobrir o conteúdo e dar um bom nome.',
        recado: 'O telefone não para hoje! Preciso que você ache umas informações nesses arquivos para mim.',
        conceitos: [
          ['Nome bom e busca', [
            'Um bom nome diz o que tem dentro sem precisar abrir. "Documento1" não diz nada. "contrato_aluguel" diz.',
            'A caixa Pesquisar, no alto do Explorador, procura arquivos na pasta aberta.',
            'Exibir, Detalhes: mostra tipo, tamanho e data de cada arquivo. Um clique no título Tamanho coloca em ordem.',
          ]],
        ],
        exs: [
          { n: '5.7', nome: 'O arquivo misterioso', txt: ['Abra o arquivo **Documento1** e descubra o que ele é. Feche o arquivo.', 'Clique com o **botão direito** nele, escolha **Renomear**, digite "++contrato_aluguel++" e tecle **Enter**.', 'Depois mova o arquivo para a pasta do setor que está escrito nele.'],
            ok: (P) => {
              const f = P && tem(P, 'contrato').filter((x) => x.onde[0] !== 'backup'); if (!f || !f.length) return PEND;
              const nome = (x) => /^contrato (de |do )?aluguel$/.test(x.n), lugar = (x) => x.onde[0] === 'financeiro';
              if (f.length > 1) return err('há mais de uma cópia deste arquivo. Deixe só uma');
              if (nome(f[0]) && lugar(f[0])) return OK;
              if (!nome(f[0]) && !f[0].onde.length && f[0].n === 'documento1') return PEND;
              return err(nome(f[0]) ? 'o nome está certo. Falta mover para o setor indicado dentro do arquivo' : `o arquivo se chama "${M.semExt(f[0].nome)}". Renomeie para "++contrato_aluguel++"`);
            } },
          { n: '5.8', nome: 'O telefone da cliente', txt: ['Qual é o telefone da Marta Nogueira? Procure no arquivo **lista_clientes**, que está na pasta [[Clientes]], e digite aqui.', 'Se preferir não digitar: selecione o número no arquivo, Ctrl + C, e cole aqui com Ctrl + V.'], campo: 'Telefone da Marta', ex: '(00) 0000-0000',
            ok: (P, R) => { const d = (R['5.8'] || '').replace(/\D/g, ''); return !d ? PEND : M.fnv([...d.slice(-8)].map((c) => c.charCodeAt(0))) === 'cc823df9' ? OK : d.slice(-4) === '0127' ? err('esse é o do Marcos Nogueira. Confira o primeiro nome na lista') : err('não é esse número. Confira a linha da Marta na lista'); } },
          { n: '5.9', nome: 'A imagem mais pesada', txt: ['Uma das três imagens é bem maior que as outras e demora para enviar por e-mail. Qual é?', 'Na pasta [[Imagens]], use Exibir, Detalhes e compare a coluna Tamanho. Digite o nome do arquivo.'], campo: 'Nome do arquivo', ex: 'imagem_...',
            ok: (P, R) => { const t = M.norm(M.semExt((R['5.9'] || '').trim())).replace(/^imagem /, ''); return !t ? PEND : M.fnv([...t].map((c) => c.charCodeAt(0))) === '97c5312d' ? OK : err('não é essa. Compare os números da coluna Tamanho'); } },
        ],
      },
      {
        id: 'd', nome: '4. Entregar', titulo: '4. Proteger, limpar e entregar', tempo: 'Tempo sugerido: 8 min · Copiar, excluir, escrever e compactar.',
        recado: 'Está ficando ótimo! Para fechar: uma cópia de segurança, uma limpeza e um pacote com as imagens, que vou mandar para a gráfica.',
        conceitos: [
          ['Copiar, excluir e compactar', [
            'Copiar: Ctrl + C e depois Ctrl + V na outra pasta. O original continua no lugar. É a diferença para mover.',
            'Backup é uma cópia de segurança. Na empresa, ele fica em outro disco ou na nuvem, porque o computador inteiro pode falhar.',
            'Excluir: tecla Delete. O arquivo vai para a Lixeira e ainda dá para restaurar.',
          ]],
        ],
        exs: [
          { n: '5.10', nome: 'Fazer uma cópia de segurança', txt: ['Em [[Documentos da Empresa]], crie a pasta "++Backup++".', 'Abra a pasta [[Clientes]], copie o arquivo **lista_clientes** e cole dentro de [[Backup]]. A original precisa continuar em [[Clientes]].', 'Cuidado: não é a **lista_clientes - Copia** que o Renato deixou solta.'],
            ok: (P) => {
              if (!P || !noTopo(P, 'backup')) return PEND;
              const c = tem(P, 'clientes'), b = c.some((f) => f.onde[0] === 'backup'), o = c.some((f) => f.onde[0] === 'clientes');
              if (!b && tem(P, 'copia').some((f) => f.onde[0] === 'backup')) return err('em [[Backup]] está a "lista_clientes - Copia", que é o arquivo repetido do Renato. Tire essa de lá e copie a lista_clientes que está na pasta [[Clientes]]');
              return b && o ? OK : b ? err('a cópia está em [[Backup]], mas a original não está em [[Clientes]]. Copie de volta para [[Clientes]]') : err('falta a cópia de lista_clientes dentro da pasta [[Backup]]');
            } },
          { n: '5.11', nome: 'Excluir o que não serve', txt: ['Exclua só dois arquivos: **teste** e **lista_clientes - Copia**. Os outros precisam continuar na pasta.'],
            ok: (P) => {
              if (!P) return PEND;
              const s = [...tem(P, 'teste'), ...tem(P, 'copia')], f = PRECISA.filter((i) => !tem(P, i).length);
              if (f.length === PRECISA.length) return PEND;
              if (tem(P, 'teste').length && tem(P, 'copia').length) return PEND;
              if (s.length) return err(`falta excluir ${lista(s.map((x) => M.semExt(x.nome) + (x.dir.length ? ` (está na pasta [[${x.dir[x.dir.length - 1]}]])` : '')))}`);
              return f.length ? err(`sumiu também ${lista(f.map((i) => NOME[i]))}. Abra a Lixeira, clique com o botão direito no arquivo e escolha Restaurar`) : OK;
            } },
          { n: '5.12', nome: 'Deixar um aviso para a equipe', passos: [
            ...(LINUX ? ['Abra o editor de texto simples do computador.'] : [
              'Abra [[Documentos da Empresa]]. Clique com o **botão direito** num espaço vazio, vá em **Novo** e escolha **Documento de Texto**. Em alguns computadores aparece em inglês: **Text Document**.',
              'Aparece um arquivo novo, esperando um nome. Dê a ele o nome "++leia-me++" e tecle **Enter**. Se o nome terminar em .txt, deixe o .txt no fim.',
              'O arquivo já tem nome, mas está vazio. Abra o **leia-me** com dois cliques para escrever dentro dele.']),
            'Escreva uma linha para cada uma destas pastas: [[Clientes]], [[Financeiro]], [[Imagens]] e [[Recursos Humanos]]. Diga quantos arquivos ela tem e o que são. Exemplo: Vendas: 7 arquivos, recibos do mês.',
            'Conte antes de escrever, porque o site confere os números. Em [[Financeiro]], some também os arquivos que estão nas pastas dos anos.',
            'Na última linha, escreva "++Organizado por:++" e o seu nome.',
            LINUX ? 'Salve o arquivo com o nome "++leia-me++" dentro de [[Documentos da Empresa]].' : 'Clique em **Arquivo** e em **Salvar**. O site só vê o que foi salvo.'],
            ok: (P) => {
              const v = P && tem(P, 'leiame'); if (!v || !v.length) return PEND;
              const f = v.find((x) => x.txt != null); if (!f) return v.some((x) => x.erro) ? PEND : err('o leia-me precisa ser um arquivo de texto simples (.txt). Apague esse e crie outro seguindo o passo 1');
              if (f.dir.length) return err('o leia-me precisa ficar solto em [[Documentos da Empresa]], fora das outras pastas');
              const t = M.norm(f.txt), tag = (n) => `[[${n}]]`;
              if (!t) return err('o arquivo tem o nome certo, mas está vazio. Abra, escreva o texto e salve');
              const p = PASTAS.filter((n) => !t.includes(M.norm(n))); if (p.length) return err(`o texto ainda não fala de ${lista(p.map(tag))}`);
              const c = PASTAS.map((n) => [n, contados(f.txt, M.norm(n)), P.files.filter((x) => x.onde[0] === M.norm(n) && x.id !== 'atalho').length]);
              const sem = c.filter((x) => !x[1].length); if (sem.length) return err(`diga quantos arquivos há em ${lista(sem.map((x) => tag(x[0])))}, na mesma linha do nome da pasta`);
              const dif = c.find((x) => !x[1].includes(x[2]) && x[1].reduce((a, b) => a + b, 0) !== x[2]);
              if (dif) return err(`o texto diz ${lista(dif[1].map(String))} para ${tag(dif[0])}, mas a pasta tem outra quantidade de arquivos. Abra a pasta, conte de novo${dif[0] === 'Financeiro' ? ', somando as pastas dos anos,' : ''} e corrija o texto`);
              return /organizad[oa] por\s*:?\s*[a-z]{2,}/.test(t) ? OK : err('falta a última linha: Organizado por: e o seu nome');
            } },
          { n: '5.13', nome: 'Compactar as imagens', txt: ['Clique com o botão direito na pasta [[Imagens]] e crie o pacote. ' + (LINUX ? 'Escolha Comprimir e o formato .zip.' : 'Escolha **Enviar para** e **Pasta compactada**. Outro caminho: selecione a pasta e, no alto da janela, clique em **Compartilhar** e em **Zip**. No Windows 11, use Compactar para, Arquivo ZIP.'), 'O pacote deve se chamar "++Imagens++" e ficar em [[Documentos da Empresa]], ao lado das outras pastas.'],
            ok: (P) => {
              const z = P && P.files.filter((f) => f.ext === 'zip' && !f.n.startsWith('arquivos do renato')); if (!z || !z.length) return PEND;
              const f = z.find((x) => x.n === 'imagens'); if (!f) return err(`o pacote se chama "${M.semExt(z[0].nome)}". Renomeie para "++Imagens++"`);
              if (f.erro) return PEND;
              if (f.dir.length) return err('mova o pacote para fora, direto em [[Documentos da Empresa]]');
              const n = (f.zip || []).map((x) => M.norm(M.semExt(x.split(/[\\/]/).pop()))), q = ['fachada', 'estoque', 'balcao'].filter((i) => !n.includes(M.norm(NOME[i])));
              return !f.zip ? err('este arquivo não é um pacote .zip de verdade. Crie pelo botão direito na pasta [[Imagens]]') : q.length ? err(`o pacote está sem ${lista(q.map((i) => NOME[i]))}. Coloque as três imagens na pasta e compacte de novo`) : OK;
            } },
        ],
      },
    ],
  };
})();

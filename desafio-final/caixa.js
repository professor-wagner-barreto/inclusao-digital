/* Caixa de entrada simulada: o aluno lê cada mensagem e diz se confia. */
(function () {
  'use strict';
  // [nome, endereço, assunto, texto, golpe?, por quê]. _texto_ = link: mostra para onde vai de verdade
  const M = [
    ['Célia', 'celia@girassol.example', 'Lista de hoje', 'Bom dia! Hoje preciso de três coisas:\n\n1. Orçamento da dona Marta até as 10h.\n2. Conferir os e-mails do fornecedor de papel.\n3. Cópia de segurança antes de ir embora.\n\nObrigada, Célia', 0, 'veja o endereço: é o da loja, e o pedido faz sentido'],
    ['Banco Seguro', 'aviso@banc0-seguro.example', 'URGENTE: conta será bloqueada', 'Prezado cliente,\n\nDetectamos um acesso estranho. Sua conta será BLOQUEADA em 1 hora.\n\n_Clique aqui e confirme sua senha|http://banc0-seguro.example/login_', 1, 'olhe bem o endereço: há um zero no lugar da letra o. E banco não pede senha por e-mail'],
    ['Folha Branca Papéis', 'pedidos@folhabranca.example', 'Entrega do pedido 2848', 'Bom dia!\n\nO pedido 2848 sai hoje e chega na quinta-feira. O boleto segue junto com a nota, como sempre.\n\nEquipe Folha Branca', 0, 'o endereço é o de sempre, o número do pedido existe e ninguém pede nada estranho'],
    ['Folha Branca Papéis', 'financeiro@folhabranca-boletos.example', 'Novo boleto, pague hoje', 'Olá,\n\nMudamos de banco. Desconsidere o boleto anterior e pague este ainda hoje, com 20% de desconto.\n\n_Baixar boleto atualizado|http://folhabranca-boletos.example/boleto.exe_', 1, 'compare o endereço com o da outra mensagem da Folha Branca e veja o final do link'],
    ['Marta Reis', 'marta@clientes.example', 'Orçamento de volta às aulas', 'Oi, tudo bem?\n\nPreciso de 30 cadernos e 5 caixas de caneta. Vocês fazem 10% de desconto à vista?\n\nAguardo o orçamento.\nMarta', 0, 'é a cliente que a Célia citou, com um pedido normal'],
    ['Suporte de Informática', 'suporte@ajuda-rapida.example', 'Atualização da sua caixa de e-mail', 'Caro usuário,\n\nPara não perder suas mensagens, responda este e-mail com seu usuário e sua senha.\n\nEquipe de Suporte', 1, 'suporte de verdade nunca pede a sua senha, e o endereço não é o da loja'],
  ];
  window.CAIXA = function (d, a) {
    const r = {}, c = document.createElement('div'); let s = 0; c.className = 'cx'; d.append(c); if (a.feito()) M.forEach((m, i) => { r[i] = m[4]; });
    const des = () => {
      const m = M[s];
      c.innerHTML = `<div class="lst">${M.map((x, i) => `<button type="button" data-i="${i}" class="${i === s ? 'on' : ''}"><b>${r[i] == null ? '✉️' : r[i] ? '🚫' : '👍'} ${a.esc(x[0])}</b>${a.esc(x[2])}</button>`).join('')}</div><div class="ler"><h3>${a.esc(m[2])}</h3><div class="de">De: <b>${a.esc(m[0])}</b> &lt;${a.esc(m[1])}&gt;<br>Para: atendimento@girassol.example</div>${a.esc(m[3]).replace(/_(.+?)\|(.+?)_/g, '<span class="falso" title="$2">$1</span><br><small>O link leva para: $2</small>').split('\n').map((l) => l || '<br>').join('<br>').replace(/<br><br><br>/g, '<br><br>')}<div class="dec"><button type="button" class="btn${r[s] === 0 ? ' on' : ''}" data-r="0">👍 Confiável</button><button type="button" class="btn${r[s] === 1 ? ' on' : ''}" data-r="1">🚫 Golpe</button></div></div>`;
    };
    c.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { s = +b.dataset.i; return des(); }
      r[s] = +b.dataset.r; des(); const f = M.filter((_, i) => r[i] == null).length; if (f) return a.pend(f === 1 ? 'falta 1 mensagem' : `faltam ${f} mensagens`);
      const er = M.map((m, i) => i).filter((i) => r[i] !== M[i][4]); if (!er.length) a.ok(); else a.err(`${er.length === 1 ? 'há 1 mensagem trocada' : `há ${er.length} mensagens trocadas`}. Reveja "${M[er[0]][2]}": ${M[er[0]][5]}`);
    };
    des();
  };
  // Senha de treino: não é gravada em lugar nenhum
  window.SENHA = function (d, a) {
    const c = a.el('div', 'resp', '<label>Senha inventada<input maxlength="60" autocomplete="off" spellcheck="false" placeholder="Invente uma senha"></label><button type="button" class="btn">Conferir</button>'), i = c.querySelector('input'); d.append(c); if (a.feito()) i.placeholder = 'Já conferida, não foi guardada';
    const v = () => { const s = i.value, n = a.norm(s); if (!s) return; const m = s.length < 14 ? `tem ${s.length} caracteres. Use pelo menos 14` : /girassol|papelaria|celia|senha|password|qwert|asdf|12345|abcde|202\d/.test(n) ? 'tem um pedaço fácil de adivinhar, como o nome da loja, um ano ou uma sequência' : /(.)\1{3}/.test(n) || new Set(n).size < 7 ? 'repete demais os mesmos caracteres' : !/[^a-z]/.test(n) ? 'junte as palavras com números, espaços ou símbolos' : true; if (m === true) a.ok(); else if (a.feito()) a.nota('Essa ' + m + '.'); else a.err(m); };
    c.querySelector('button').onclick = v; i.onkeydown = (e) => { if (e.key === 'Enter') v(); };
  };
})();

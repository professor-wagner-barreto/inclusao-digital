/* Práticas usadas em mais de uma missão: escrever um e-mail e entregar um arquivo do computador. */
(function () {
  'use strict';
  const P = window.PRATICAS = {};
  // o: { contatos: [[nome, endereço]], anexos: [], para, cc, anexo, assunto: regex, corpo: regex, dicas: { assunto, corpo } }
  P.email = (d, a, o) => {
    const ja = a.feito(), f = a.el('div', 'mail', `<div class="mt">✉️ Nova mensagem</div>${[['para', 'Para'], ['cc', 'Cc'], ['cco', 'Cco'], ['ass', 'Assunto']].map(([k, r]) => `<label class="ml"><span>${r}</span><input data-k="${k}" autocomplete="off" spellcheck="false" maxlength="120"></label>`).join('')}<textarea data-k="corpo" aria-label="Mensagem" maxlength="900"></textarea><div class="mx"><label>📎 Anexo <select data-k="anexo"><option value="">Nenhum</option>${o.anexos.map((x) => `<option>${a.esc(x)}</option>`).join('')}</select></label><button type="button" class="btn pri">Enviar</button></div>`);
    d.append(a.el('div', 'agenda', `<b>Contatos</b> ${o.contatos.map(([n, e]) => `<span>${a.esc(n)}: <span class="copia">${a.esc(e)}</span></span>`).join('')}`), f);
    const v = (k) => f.querySelector(`[data-k="${k}"]`).value.trim(), ends = (k) => v(k).toLowerCase().split(/[;,\s]+/).filter(Boolean);
    const confere = () => {
      const p = ends('para'), cc = ends('cc'), t = a.norm(v('corpo'));
      if (!p.length) return 'falta o destinatário no campo Para';
      if (p.concat(cc, ends('cco')).some((x) => !/^[^@\s]+@[^@\s]+\.[a-z]+$/.test(x))) return 'há um endereço incompleto. Copie da lista de contatos';
      if (!p.includes(o.para)) return 'o destinatário do campo Para não é quem fez o pedido';
      if (p.length > 1) return 'deixe só o destinatário principal no campo Para';
      if (o.cc && !cc.includes(o.cc)) return ends('cco').includes(o.cc) ? 'a Célia foi para o campo Cco, que é a cópia escondida. Use o Cc' : 'falta a Célia em cópia, no campo Cc';
      if (!v('ass')) return 'falta o assunto';
      if (!o.assunto.test(a.norm(v('ass')))) return o.dicas.assunto;
      if (t.length < 25) return 'a mensagem está curta demais. Cumprimente, diga o que está enviando e se despeça';
      if (!/\b(ola|oi|bom dia|boa tarde|boa noite|prezad[oa])\b/.test(t)) return 'comece com um cumprimento, como Bom dia ou Olá';
      if (o.corpo && !o.corpo.test(t)) return o.dicas.corpo;
      if (!/(obrigad[oa]|atenciosamente|abraco|ate logo|a disposicao|agradeco)/.test(t)) return 'termine com uma despedida, como Obrigado, Obrigada ou Atenciosamente';
      if (v('anexo') !== o.anexo) return v('anexo') ? 'o anexo não é o que foi pedido' : 'você esqueceu o anexo, o erro mais comum de todos';
      return true;
    };
    f.querySelector('.btn').onclick = () => { const r = confere(); if (r === true) { a.ok(); f.classList.add('foi'); } else if (a.feito()) a.nota('Mensagem de treino não enviada: ' + r + '.'); else a.err(r); };
    if (ja) f.classList.add('foi');
  };
  // Recebe um arquivo do computador. val(nome, texto, bytes): true ou a dica. Nada é enviado nem guardado.
  P.entrega = (d, a, o) => {
    const c = a.el('div', 'entrega', `<label class="btn">📄 ${a.esc(o.botao)}<input type="file"${o.aceita ? ` accept="${o.aceita}"` : ''}></label><span class="nm">${a.feito() ? 'Arquivo já conferido.' : 'Nenhum arquivo escolhido.'}</span>`), i = c.querySelector('input'); d.append(c);
    i.onchange = async () => { const f = i.files[0]; if (!f) return; c.querySelector('.nm').textContent = f.name; let r; try { if (f.size > 2e7) r = 'esse arquivo é grande demais para ser o do exercício'; else { const b = new Uint8Array(await f.arrayBuffer()); let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { t = new TextDecoder('windows-1252').decode(b); } r = o.val(f.name, t, b); } } catch (e) { r = 'não consegui ler o arquivo. Feche o programa que está usando o arquivo e tente de novo'; } i.value = ''; if (r === true) a.ok(); else a.err(r); };
  };
})();

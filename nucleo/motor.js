/* Motor das missões feitas no site: tela, tipos de exercício, correção e gravação no navegador.
   Cada missão define window.MISSAO e carrega este arquivo por último. A missão 5 tem tela própria (lê pasta). */
(function () {
  'use strict';
  const FB = window.WBFeedback || { convite: () => '', andamento() {} }; // convite para o formulário de opinião (/padrao/feedback.js), só na última missão
  const MI = window.MISSAO, CHAVE = 'inclusao-digital-missao' + MI.num, ID = 'digital-' + MI.num, NOME = 'inclusao-digital-nome', $ = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Mesma marcação da missão 5: **negrito**, ++o que digitar++, [[pasta]]; aqui também ((tecla))
  const neg = (x) => esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\+\+(.+?)\+\+/g, '<span class="dig">$1</span>').replace(/\[\[(.+?)\]\]/g, '<span class="pst">$1</span>').replace(/\(\((.+?)\)\)/g, '<kbd>$1</kbd>');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const EXS = MI.temas.flatMap((t) => t.exs), ORDEM = ['ini', ...MI.temas.map((t) => t.id), 'prog'];
  const S = { aba: 'ini', res: {}, resp: {} };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, gravar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem gravação: segue sem salvar */ } };
  try { Object.assign(S, JSON.parse(ler(CHAVE) || '{}')); } catch (e) { /* idem */ }
  let nome = ler(NOME); if (nome == null) try { nome = JSON.parse(ler('inclusao-digital-missao5') || '{}').nome || ''; } catch (e) { nome = ''; }
  const salvar = () => gravar(CHAVE, JSON.stringify(S));

  document.body.insertAdjacentHTML('afterbegin', `<div id="app"><header class="top"><a class="brand" href="../" title="Inclusão Digital"><img src="../img/logo-wbarreto-compacto-branco.svg" alt="WBarreto" height="26"></a><a class="appname" href="../">Inclusão Digital</a><span class="proto">Protótipo</span><span class="grow"></span>
<button type="button" class="anda" data-ir="prog" title="Ver o progresso da missão"><span class="trilho"><i id="andabar"></i></span><span id="andatx"></span></button><div class="wb-ajustes" data-ajustes></div><a class="topbtn" href="../">← Missões</a></header>
<div class="main" id="main" hidden><section id="painel" class="painel" aria-label="Conceito e exercícios"></section></div><div id="cheia" class="cheia"></div><nav class="sheetbar" id="tabs" aria-label="Etapas"></nav>
<footer class="status"><span class="contato">Prof. Wagner Barreto · Contato: <a class="zap" href="https://wa.me/5544999782969" target="_blank" rel="noopener" title="Conversar no WhatsApp" aria-label="Conversar no WhatsApp: (44) 99978-2969"><img src="/padrao/whatsapp.svg" alt="" width="14" height="14">(44) 99978-2969</a></span><span id="placar" class="stats"></span></footer></div><div id="toast" role="status"></div>`);
  let ta; const aviso = (t) => { const e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(ta); ta = setTimeout(() => e.classList.remove('show'), 3500); };

  // ---------- situação ----------
  const st = (n) => S.res[n] || ['pend'], por = (n) => EXS.find((e) => e.n === n);
  const stTxt = (r, e) => (r[0] === 'ok' ? '✅ Correto' + (e && e.fim ? '. ' + e.fim : '') : r[0] === 'err' ? '❌ Errado: ' + r[1] + (/[?!.]$/.test(r[1]) ? '' : '.') : '⏳ Pendente' + (e && r[1] ? ': ' + r[1] + '.' : ''));
  const feitos = (L) => L.filter((e) => st(e.n)[0] === 'ok').length;
  const marca = (n, r) => {
    const era = st(n)[0]; S.res[n] = r;
    if (r[0] === 'ok' && era !== 'ok') aviso(feitos(EXS) === EXS.length ? '🎉 Missão completa! Todos os exercícios corretos.' : `✅ Exercício ${n} correto!`);
    salvar(); pintar();
  };
  const pintar = () => {
    document.querySelectorAll('.sit[data-s]').forEach((d) => { const r = st(d.dataset.s), h = neg(stTxt(r, por(d.dataset.s))); d.className = 'sit ' + r[0]; if (d._h !== h) { d._h = h; d.innerHTML = h; } });
    document.querySelectorAll('.stab').forEach((b) => { const t = MI.temas.find((x) => x.id === b.dataset.ir); if (t) b.classList.toggle('feito', feitos(t.exs) === t.exs.length); });
    const ok = feitos(EXS), n = EXS.length, t = MI.temas.find((x) => x.id === S.aba);
    $('placar').textContent = `${ok} de ${n} exercícios`; $('andatx').textContent = ok === n ? 'Missão completa' : `${ok} de ${n}`; $('andabar').style.width = (ok / n) * 100 + '%'; FB.andamento(ID, ok === n);
    // resumo lido pela página do curso
    try { const a = JSON.parse(ler('wb-andamento') || '{}'), v = a[ID], onde = t ? t.nome : S.aba === 'prog' ? 'Progresso' : 'Início'; if (!v || v.ok !== ok || v.onde !== onde) { a[ID] = { ok, n, onde, em: Date.now() }; gravar('wb-andamento', JSON.stringify(a)); } } catch (e) { /* idem */ }
  };

  // ---------- tipos de exercício ----------
  const guarda = (e, v) => { S.resp[e.n] = v; };
  const TIPOS = {
    // ops: [texto, true | 'por que não']
    escolha(e, d) {
      const ops = typeof e.ops === 'function' ? e.ops() : e.ops;
      const f = el('fieldset', 'ops', `<legend class="oculto">${esc(e.nome)}</legend>` + ops.map(([t], i) => `<label class="op"><input type="radio" name="r${e.n}" value="${i}"${S.resp[e.n] === i ? ' checked' : ''}><span>${neg(t)}</span></label>`).join(''));
      f.onchange = (x) => { const i = +x.target.value; guarda(e, i); marca(e.n, ops[i][1] === true ? ['ok'] : ['err', ops[i][1]]); };
      d.append(f);
    },
    // itens: [texto, coluna certa, 'dica se errar']; lista: escolha em menu, para muitas colunas
    classe(e, d) {
      const r = S.resp[e.n] || {};
      const t = el('div', 'cls' + (e.lista ? ' lis' : ''), e.itens.map(([x], i) => `<div class="ln"><span class="q" id="q${e.n}-${i}">${neg(x)}</span>` + (e.lista
        ? `<select data-i="${i}" aria-labelledby="q${e.n}-${i}"><option value="">Escolha</option>${e.cols.map((c, k) => `<option value="${k}"${r[i] === k ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>`
        : `<span class="seg" role="radiogroup" aria-labelledby="q${e.n}-${i}">${e.cols.map((c, k) => `<label><input type="radio" name="c${e.n}-${i}" data-i="${i}" value="${k}"${r[i] === k ? ' checked' : ''}><span>${esc(c)}</span></label>`).join('')}</span>`) + '</div>').join(''));
      t.onchange = (x) => {
        const v = x.target.value, i = x.target.dataset.i; if (v === '') delete r[i]; else r[i] = +v; guarda(e, r);
        const falta = e.itens.filter((_, k) => r[k] == null).length; if (falta) return marca(e.n, ['pend', falta === 1 ? 'falta 1 item' : `faltam ${falta} itens`]);
        const er = e.itens.map((z, k) => [z, k]).filter(([z, k]) => r[k] !== z[1]);
        marca(e.n, er.length ? ['err', `${er.length === 1 ? 'há 1 item trocado' : `há ${er.length} itens trocados`}. Reveja "${er[0][0][0].replace(/\*\*|"/g, '').replace(/\.$/, '')}": ${er[0][0][2]}`] : ['ok']);
      };
      d.append(t);
    },
    // itens na ordem certa; ini: ordem em que aparecem
    ordem(e, d) {
      let r = S.resp[e.n] || e.ini.slice(), pega = null; const o = el('ol', 'ord'), b = el('button', 'btn', 'Conferir a ordem'); b.type = 'button';
      const muda = (de, para) => { if (para < 0 || para >= r.length || de === para) return; const [x] = r.splice(de, 1); r.splice(para, 0, x); guarda(e, r); marca(e.n, ['pend', 'clique em **Conferir a ordem**']); des(); };
      const des = () => {
        o.innerHTML = r.map((k, i) => `<li draggable="true" data-i="${i}"><span class="q">${neg(e.itens[k])}</span><button type="button" class="btn" data-d="-1" aria-label="Subir"${i ? '' : ' disabled'}>▲</button><button type="button" class="btn" data-d="1" aria-label="Descer"${i < r.length - 1 ? '' : ' disabled'}>▼</button></li>`).join('');
      };
      o.onclick = (x) => { const c = x.target.closest('[data-d]'); if (!c) return; const i = +c.closest('li').dataset.i, p = i + +c.dataset.d; muda(i, p); const z = o.children[p].querySelector(`[data-d="${c.dataset.d}"]`); (z.disabled ? o.children[p].querySelector('.btn:not(:disabled)') : z).focus(); };
      o.ondragstart = (x) => { const l = x.target.closest('li'); pega = +l.dataset.i; x.dataTransfer.effectAllowed = 'move'; x.dataTransfer.setData('text/plain', ''); l.classList.add('pega'); };
      o.ondragend = () => { pega = null; o.querySelectorAll('.pega,.alvo').forEach((l) => l.classList.remove('pega', 'alvo')); };
      o.ondragover = (x) => { if (pega == null) return; x.preventDefault(); const l = x.target.closest('li'); o.querySelectorAll('.alvo').forEach((z) => z.classList.remove('alvo')); if (l) l.classList.add('alvo'); };
      o.ondrop = (x) => { const l = x.target.closest('li'); if (pega == null || !l) return; x.preventDefault(); muda(pega, +l.dataset.i); };
      b.onclick = () => { const i = r.findIndex((k, p) => k !== p); guarda(e, r); marca(e.n, i < 0 ? ['ok'] : ['err', `o ${i + 1}º lugar ainda não está certo. ${e.dica}`]); };
      des(); d.append(o, b);
    },
    // val(texto normalizado, texto original): true ou a dica
    campo(e, d) {
      const f = el('div', 'resp', `<label>${esc(e.campo)}<input value="${esc(S.resp[e.n] || '')}" placeholder="${esc(e.ex)}" maxlength="80" autocomplete="off" spellcheck="false"></label><button type="button" class="btn">Conferir</button>`), c = f.querySelector('input');
      const v = () => { guarda(e, c.value); if (!c.value.trim()) return marca(e.n, ['pend']); const x = e.val(norm(c.value), c.value.trim()); marca(e.n, x === true ? ['ok'] : ['err', x]); };
      c.onchange = v; c.onkeydown = (x) => { if (x.key === 'Enter') v(); }; f.querySelector('button').onclick = v; d.append(f);
    },
  };
  const montar = (e, d) => {
    if (e.fig) d.append(el('div', 'fig', e.fig));
    // livre: a própria missão desenha. Depois de certo, continua certo, mesmo que o aluno mexa de novo
    if (e.livre) e.livre(d, { ok: () => marca(e.n, ['ok']), err: (m) => st(e.n)[0] !== 'ok' && marca(e.n, ['err', m]), pend: (m) => st(e.n)[0] !== 'ok' && marca(e.n, m ? ['pend', m] : ['pend']), feito: () => st(e.n)[0] === 'ok', nota: aviso, el, esc, neg, norm });
    if (e.tipo) TIPOS[e.tipo](e, d);
  };

  // ---------- telas ----------
  const inicio = () => {
    $('cheia').innerHTML = `<div class="cap"><img src="../img/logo-wbarreto.svg" alt="WBarreto" height="42"><h1>${esc(MI.titulo)}</h1>${MI.intro.map((x) => `<p>${neg(x)}</p>`).join('')}
<label class="nome">Seu nome <input id="nome" value="${esc(nome || '')}" placeholder="Digite seu nome" maxlength="60" autocomplete="off"></label>${MI.geral ? window.GERAL : `<p class="lembra">Siga as abas de baixo, na ordem. O site confere na hora. Ficou com dúvida sobre como funciona? <a href="../linha-do-tempo/?inicio">Reveja as explicações da missão 1</a>.</p>`}
<button type="button" class="btn pri" data-ir="${ORDEM[1]}">Começar ›</button></div>`;
    $('nome').oninput = (e) => { nome = e.target.value; gravar(NOME, nome); };
  };
  const progresso = () => {
    const c = feitos(EXS), q = Math.round((c / EXS.length) * 100);
    $('cheia').innerHTML = `<div class="cap"><h1>Progresso · Missão ${MI.num}</h1><p><b>Aluno:</b> ${esc(nome || '(escreva seu nome na aba Início)')}</p><div class="pg"><b class="big">${c}</b> de ${EXS.length} exercícios <b class="big">${q}%</b><div class="bar"><i style="width:${q}%"></i></div></div>
<table class="prog"><thead><tr><th>Nº</th><th>Exercício</th><th class="tm">Etapa</th><th>Situação</th></tr></thead><tbody>${MI.temas.flatMap((t) => t.exs.map((e) => `<tr data-ir="${t.id}" data-ex="${e.n}"><td>${e.n}</td><td><button type="button">${esc(e.nome)}</button></td><td class="tm">${esc(t.nome)}</td><td class="${st(e.n)[0]}">${neg(stTxt(st(e.n)))}</td></tr>`)).join('')}</tbody></table>
<p class="muted">Clique numa linha para voltar ao exercício.</p>${c === EXS.length && MI.fecho ? `<p class="fecho">🎓 <b>${esc(MI.fecho)}</b></p>` : ''}${c === EXS.length && MI.prox ? `<p><a class="btn pri link" href="../${MI.prox[0]}/">Ir para a ${esc(MI.prox[1])} ›</a></p>` : ''}<div class="recomeco"><button type="button" class="btn" data-ac="recomecar">↺ Recomeçar esta missão do zero</button><span class="muted">O progresso fica salvo só neste navegador, neste computador.</span></div>${FB.convite(ID)}</div>`;
  };
  const painel = (t) => {
    const i = ORDEM.indexOf(t.id), p = $('painel');
    p.innerHTML = `<h1>${esc(t.titulo)}</h1><p class="tempo">${esc(t.tempo)}</p><div class="rec"><img class="av" src="../img/celia.svg" alt="" width="76" height="76"><div class="bal"><b>Célia, do administrativo</b><p>${esc(t.recado)}</p></div></div>`
      + t.conceitos.map(([n, l]) => `<section class="conc"><h2>CONCEITO · ${esc(n)}</h2>${l.map((x) => `<p>${neg(x)}</p>`).join('')}</section>`).join('')
      + t.exs.map((e) => `<section class="ex" id="ex-${e.n}"><h2>► EXERCÍCIO ${e.n} · ${esc(e.nome)}</h2>${e.passos ? `<ol class="passos">${e.passos.map((x) => `<li>${neg(x)}</li>`).join('')}</ol>` : e.txt.map((x) => `<p>${neg(x)}</p>`).join('')}<div class="corpo"></div><div class="sit" data-s="${e.n}"></div></section>`).join('')
      + `<div class="nave"><button type="button" class="btn" data-ir="${ORDEM[i - 1]}">‹ Anterior</button><button type="button" class="btn pri" data-ir="${ORDEM[i + 1]}">Próximo ›</button></div>`;
    t.exs.forEach((e) => montar(e, p.querySelector(`#ex-${CSS.escape(e.n)} .corpo`)));
  };
  const abrir = (id, ex) => {
    if (!ORDEM.includes(id)) id = 'ini'; S.aba = id; const t = MI.temas.find((x) => x.id === id);
    $('main').hidden = !t; $('main').scrollTop = 0; $('cheia').hidden = !!t; $('cheia').scrollTop = 0; $('painel').innerHTML = '';
    if (t) painel(t); else if (id === 'ini') inicio(); else progresso();
    $('tabs').innerHTML = ORDEM.map((o) => `<button type="button" class="stab${o === id ? ' on' : ''}" data-ir="${o}">${o === 'ini' ? 'Início' : o === 'prog' ? 'Progresso' : esc(MI.temas.find((x) => x.id === o).nome)}</button>`).join('');
    salvar(); pintar(); if (ex && $('ex-' + ex)) $('ex-' + ex).scrollIntoView();
  };
  const recomecar = () => {
    const foco = document.activeElement, d = el('div', 'dlg-back', '<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><h2 id="dt">Recomeçar a missão?</h2><p>As respostas e o progresso desta missão serão apagados deste navegador. <b>Não dá para desfazer.</b> As outras missões não mudam.</p><div class="dlg-f"><button type="button" class="btn" data-n>Cancelar</button><button type="button" class="btn pri" data-s>Apagar e recomeçar</button></div></div>');
    const fecha = () => { d.remove(); if (foco && foco.isConnected) foco.focus(); };
    d.onclick = (e) => { if (e.target === d || e.target.matches('[data-n]')) fecha(); else if (e.target.matches('[data-s]')) { S.res = {}; S.resp = {}; d.remove(); abrir('ini'); aviso('A missão voltou ao início.'); } };
    d.onkeydown = (e) => { if (e.key === 'Escape') fecha(); };
    document.body.append(d); d.querySelector('[data-n]').focus();
  };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-ac="recomecar"]')) return recomecar(); const x = e.target.closest('[data-ir]'); if (x) abrir(x.dataset.ir, x.dataset.ex); });
  abrir(location.search === '?inicio' ? 'ini' : S.aba);
})();

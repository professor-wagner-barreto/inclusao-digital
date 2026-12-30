/* Tela: conexão com a pasta, painel, progresso, avisos e gravação no navegador. */
(function () {
  'use strict';
  const M = window.M, MISSAO = window.MISSAO, CHAVE = 'inclusao-digital-missao5', $ = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const neg = (x) => esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\+\+(.+?)\+\+/g, '<span class="dig">$1</span>').replace(/\[\[(.+?)\]\]/g, '<span class="pst">$1</span>');
  const FB = window.WBFeedback || { convite: () => '', andamento() {} }; // convite para o formulário de opinião (/padrao/feedback.js)
  const EXS = MISSAO.temas.flatMap((t) => t.exs), ORDEM = ['ini', ...MISSAO.temas.map((t) => t.id), 'prog'];
  const S = { nome: '', aba: 'ini', res: {}, resp: {} };
  let raiz = null, P = null, estado = 'nada', hora = '', antes = null, lendo = false, prox = 0, sessao = 0, falhou = false;

  try { Object.assign(S, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) { /* sem gravação: segue sem salvar */ }
  // o nome é o mesmo em todas as missões
  const NOME = 'inclusao-digital-nome'; try { S.nome = S.nome || localStorage.getItem(NOME) || ''; } catch (e) { /* idem */ }
  // Só redesenha se mudou: a releitura automática não pode tirar o foco nem engolir um clique
  const troca = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } };
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* idem */ } };
  let ta; const aviso = (t, ms) => { const e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(ta); ta = setTimeout(() => e.classList.remove('show'), ms || 3500); };

  const st = (n) => S.res[n] || ['pend'];
  // "Pendente" sozinho não diz se falta fazer ou se o site não está olhando a pasta certa
  const espera = (n) => {
    const i = EXS.findIndex((e) => e.n === n), e = EXS[i];
    if (e.campo) return '';
    if (!P) return e.espera ? ': ' + e.espera + '.' : i > 1 ? ': o site ainda não está vendo a sua pasta. Escolha no aviso do alto da tela.' : '';
    return i > 1 && MISSAO.errada(P) ? `: não dá para conferir, porque o site está olhando a pasta [[${P.nome}]]. Veja o aviso no alto da tela.` : '';
  };
  const stTxt = (r, n) => (r[0] === 'ok' ? '✅ Correto' : r[0] === 'err' ? '❌ Errado: ' + r[1] + '.' : '⏳ Pendente' + (n ? espera(n) : ''));
  const feitos = (L) => L.filter((e) => st(e.n)[0] === 'ok').length;

  // ---------- correção ----------
  // Sem a pasta conectada (página recarregada, por exemplo), vale o resultado da última conferência.
  const avaliar = () => {
    const novos = [];
    // Com a pasta errada, o que já foi conferido fica como estava; só 5.1 e 5.2 dizem o que há de errado
    const x = P && MISSAO.errada(P);
    EXS.forEach((e, i) => { if (!e.campo && (!P || (x && (i > 1 || st(e.n)[0] === 'ok')))) return; const r = e.ok(P, S.resp); if (r[0] === 'ok' && st(e.n)[0] !== 'ok') novos.push(e.n); S.res[e.n] = r; });
    if (novos.length) aviso(feitos(EXS) === EXS.length ? '🎉 Missão completa! Todos os exercícios corretos.' : novos.length === 1 ? `✅ Exercício ${novos[0]} correto!` : `✅ Exercícios ${novos.join(', ')} corretos!`);
    salvar(); pintar();
  };
  const pintar = () => {
    document.querySelectorAll('.sit[data-s]').forEach((e) => { const r = st(e.dataset.s), t = stTxt(r, e.dataset.s); e.className = 'sit ' + r[0]; troca(e, neg(t)); });
    document.querySelectorAll('.stab').forEach((b) => { const t = MISSAO.temas.find((x) => x.id === b.dataset.ir); if (t) b.classList.toggle('feito', feitos(t.exs) === t.exs.length); });
    $('placar').textContent = `${feitos(EXS)} de ${EXS.length} exercícios`;
    const ok = feitos(EXS), n = EXS.length, t = MISSAO.temas.find((x) => x.id === S.aba);
    $('andatx').textContent = ok === n ? 'Missão completa' : `${ok} de ${n}`; $('andabar').style.width = (ok / n) * 100 + '%'; FB.andamento('digital-5', ok === n);
    // resumo lido pela página do curso
    try { const a = JSON.parse(localStorage.getItem('wb-andamento') || '{}'), v = a['digital-5'], onde = t ? t.nome : S.aba === 'prog' ? 'Progresso' : 'Início'; if (!v || v.ok !== ok || v.onde !== onde) { a['digital-5'] = { ok, n, onde, em: Date.now() }; localStorage.setItem('wb-andamento', JSON.stringify(a)); } } catch (e) { /* idem */ }
    if (S.aba === 'prog') progresso();
  };

  // ---------- pasta ----------
  const ler = async (como, silencio) => {
    if (lendo) return; lendo = true; const s = sessao;
    try {
      const p = await M.reconhecer(await como()); if (s !== sessao) return;
      falhou = false; P = p; estado = P.vivo ? 'vivo' : 'foto'; hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      arvore(); conexao(); avaliar();
    } catch (e) {
      if (s !== sessao) return;
      if (e.name === 'NotFoundError' || e.name === 'NotAllowedError') { raiz = null; P = null; estado = 'perdeu'; arvore(); conexao(); } else if (e.name === 'Grande') { raiz = null; P = null; estado = 'nada'; arvore(); conexao(); aviso('Essa pasta tem arquivos demais. Escolha só a pasta Documentos da Empresa.', 6000); } else if (!silencio) { console.error(e); aviso('Não consegui ler a pasta. Tente escolher de novo.'); }
    } finally { lendo = false; prox = Date.now() + 2500; }
  };
  const ligar = (h) => { sessao++; lendo = false; antes = null; raiz = h; return ler(() => M.lerVivo(h)); };
  const retrato = () => { $('retrato').value = ''; $('retrato').click(); };
  const escolher = async () => {
    if (!window.showDirectoryPicker) return retrato();
    let h; try { h = await window.showDirectoryPicker({ id: 'missao5', startIn: 'downloads' }); } catch (e) {
      // cancelar e negar a permissão chegam iguais aqui; só a partir de agora vale oferecer o outro jeito
      falhou = true; conexao();
      return;
    }
    ligar(h);
  };
  $('retrato').onchange = (e) => { const f = [...e.target.files]; if (!f.length) return aviso('A pasta escolhida está vazia.'); sessao++; lendo = false; raiz = null; antes = null; ler(async () => M.lerFoto(f)); };

  // Relê sozinho: ao voltar para a página e a cada poucos segundos com ela visível (site e Explorador lado a lado)
  const reler = () => { if (raiz && !lendo && !document.hidden) ler(() => M.lerVivo(raiz), true); };
  addEventListener('focus', reler); document.addEventListener('visibilitychange', reler);
  setInterval(() => { if (Date.now() > prox) reler(); }, 1000);

  let arrasta = 0;
  const comArquivo = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  addEventListener('dragenter', (e) => { if (comArquivo(e)) { arrasta++; document.body.classList.add('solta'); } });
  addEventListener('dragleave', (e) => { if (comArquivo(e) && --arrasta <= 0) { arrasta = 0; document.body.classList.remove('solta'); } });
  addEventListener('dragover', (e) => { if (comArquivo(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
  addEventListener('drop', async (e) => {
    if (!comArquivo(e)) return; e.preventDefault(); arrasta = 0; document.body.classList.remove('solta');
    const it = [...e.dataTransfer.items].find((x) => x.kind === 'file'); if (!it) return;
    const ent = it.webkitGetAsEntry && it.webkitGetAsEntry(); // precisa ser lido antes de qualquer await
    let h = null; if (it.getAsFileSystemHandle) try { h = await it.getAsFileSystemHandle(); } catch (x) { h = null; }
    if (h && h.kind === 'directory') { if (S.aba === 'ini' || S.aba === 'prog') abrir('a'); return ligar(h); }
    if (ent && ent.isDirectory) { sessao++; lendo = false; raiz = null; antes = null; return ler(() => M.lerEntrada(ent)); }
    aviso('Isso é um arquivo. Arraste a pasta Documentos da Empresa inteira.', 5000);
  });

  const ajuda = () => (falhou && !P ? '<div class="ajuda">A pasta não foi aberta. Se você cancelou, é só clicar de novo. Se apareceu um erro ou nada aconteceu, <button type="button" class="lk" data-ac="retrato">tente de outro jeito</button>.</div>' : '');
  // Botões que ficam dentro dos passos da etapa 1
  const passos = () => {
    const b = $('ac-baixar'), e = $('ac-escolher');
    if (b) troca(b, `<a class="btn ${S.baixou ? '' : 'pri '}baixa" href="material/Arquivos-do-Renato.zip?v=2" download="Arquivos-do-Renato.zip" data-ac="baixou">${S.baixou ? '✓ Pacote baixado. Baixar de novo' : '⬇ Baixar Arquivos-do-Renato.zip'}</a>`);
    if (e) troca(e, P && !MISSAO.errada(P) ? `<b class="feito">✓ Pasta escolhida: <span class="pst">${esc(P.nome)}</span> Não precisa escolher de novo.</b>` : `<button type="button" class="btn pri" data-ac="escolher">📁 Escolher a pasta</button>${ajuda()}`);
  };
  const conexao = () => {
    const c = $('con'); passos(); c.hidden = !MISSAO.temas.some((t) => t.id === S.aba) || (estado === 'nada' && S.aba === 'a'); $('main').classList.toggle('com', !!P); $('arv').hidden = !P;
    const x = P && MISSAO.errada(P);
    c.className = 'con' + (x ? ' perdeu' : P ? ' on' : estado === 'perdeu' ? ' perdeu' : '');
    const ver = '<button type="button" class="btn verarv" data-ac="arv">O que o site vê</button>';
    const motivo = { fora: 'A [[Documentos da Empresa]] está dentro dela. Escolha só a de dentro.', renomear: 'Os arquivos estão certos, mas falta renomear a pasta para "++Documentos da Empresa++" (exercício 5.2). Depois, escolha de novo.', outra: 'Escolha a [[Documentos da Empresa]] inteira, aquela que tem todas as outras pastas dentro.' };
    troca(c, x ? `<div class="tx"><b>⚠️ O site está olhando a pasta errada:</b> <span class="pst">${esc(P.nome)}</span><small>${neg(motivo[x])}</small></div>${ver}<button type="button" class="btn pri" data-ac="${estado === 'foto' ? 'retrato' : 'escolher'}">📁 Escolher a pasta certa</button>`
      : estado === 'vivo' ? `<div class="tx"><b>● O site está vendo a sua pasta:</b> <span class="pst">${esc(P.nome)}</span><small>Faça as tarefas nas pastas do computador, não aqui. A correção aparece sozinha. Última conferência às ${hora}.</small></div>${ver}${EXS[0].ok(P, {})[0] === 'err' ? '<button type="button" class="lk" data-ac="escolher">Escolher outra pasta</button>' : ''}`
      : estado === 'foto' ? `<div class="tx"><b>Sua pasta: ${esc(P.nome)}</b><small>Conferida às ${hora}. Mudou alguma coisa? Confira de novo.</small></div>${ver}<button type="button" class="btn pri" data-ac="retrato">Conferir de novo</button>`
      : `<div class="tx"><b>${estado === 'perdeu' ? 'Perdi a sua pasta de vista' : 'Sua pasta'}</b><small>${estado === 'perdeu' ? 'Ela foi renomeada, movida ou excluída. Escolha de novo.' : 'Para o site conferir, escolha a pasta <span class="pst">Documentos da Empresa</span>. Nada sai deste computador.'}</small>${ajuda()}</div><button type="button" class="btn pri" data-ac="escolher">📁 Escolher a pasta</button>`);
  };
  const arvore = () => {
    const a = $('arv'); if (!P) { antes = null; a.innerHTML = ''; return; }
    const agora = new Set(), li = (k, h) => { agora.add(k); return `<li${antes && !antes.has(k) ? ' class="novo"' : ''}>${h}`; }, por = (x, y) => x.localeCompare(y, 'pt-BR', { numeric: true });
    const nivel = (seg) => { const k = seg.join('/'), d = P.dirs.filter((x) => x.length === seg.length + 1 && x.slice(0, -1).join('/') === k).sort((x, y) => por(x[x.length - 1], y[y.length - 1])), f = P.files.filter((x) => x.dir.join('/') === k).sort((x, y) => por(x.nome, y.nome));
      return d.length + f.length ? '<ul>' + d.map((x) => li('d' + x.join('/'), '📁 ' + esc(x[x.length - 1])) + nivel(x) + '</li>').join('') + f.map((x) => li('f' + k + '/' + x.nome, '📄 ' + esc(x.nome)) + '</li>').join('') + '</ul>' : '<ul><li class="vz">vazia</li></ul>'; };
    const at = P.files.some((f) => f.id === 'atalho') ? '<p>⚠️ Há um atalho na pasta. Atalho só aponta para o arquivo, não é o arquivo.</p>' : '';
    const h = `<h2>O que o site vê</h2><p>Só a lista da sua pasta. O que mudou por último fica em amarelo.</p>${at}<ul><li>📂 <b>${esc(P.nome)}</b>${nivel([])}</li></ul>`;
    // só redesenha quando algo mudou, para o destaque não sumir na releitura seguinte
    if (!antes || agora.size !== antes.size || [...agora].some((k) => !antes.has(k))) { const y = a.scrollTop; a.innerHTML = h; a.scrollTop = y; }
    antes = agora;
  };

  // ---------- telas ----------
  const inicio = () => {
    troca($('cheia'), `<div class="cap"><img src="../img/logo-wbarreto.svg" alt="WBarreto" height="42"><h1>${esc(MISSAO.titulo)}</h1>
<p>Na Papelaria Girassol, uma empresa fictícia, a Célia, do administrativo, vai pedir para você organizar os arquivos que o Renato deixou. <b>Você faz tudo no computador de verdade</b>, e o site confere.</p>
<label class="nome">Seu nome <input id="nome" value="${esc(S.nome)}" placeholder="Digite seu nome" maxlength="60" autocomplete="off"></label>
<div class="g2"><section><h2>Nesta missão</h2><ol><li>Na etapa 1 você traz os arquivos para o computador e mostra a pasta ao site.</li><li>Você escolhe a pasta <b>uma vez só</b>. Depois, faça os exercícios nas pastas do computador, e a correção aparece aqui sozinha.</li><li>Deixe as duas janelas lado a lado: tecla Windows + seta para a esquerda numa, Windows + seta para a direita na outra.</li></ol></section>
<section><h2>Lembrete</h2><p>Siga as abas de baixo, na ordem. <span class="pst">Clientes</span> é o nome de uma pasta. "<span class="dig">Clientes</span>" é o que você deve digitar, sem as aspas.</p><p><a href="../linha-do-tempo/?inicio">Ver as explicações gerais do curso, na missão 1</a></p></section></div>
<div class="priv"><b>🔒 Seus arquivos não saem deste computador.</b> O site só lê a pasta que você escolher, aqui mesmo no navegador, e não envia nem altera nada. Escolha só a pasta da missão, nunca uma pasta pessoal.</div>
<div class="sair"><b>⏰ Termine a missão antes de sair do computador.</b> Em computador compartilhado, os arquivos baixados podem ser apagados quando você sai da conta. Se isso acontecer, é preciso baixar o pacote e organizar de novo.</div>
<button type="button" class="btn pri" data-ir="a">Começar ›</button></div>`);
    $('nome').oninput = (e) => { S.nome = e.target.value; salvar(); try { localStorage.setItem(NOME, S.nome); } catch (x) { /* idem */ } };
  };
  const progresso = () => {
    const c = feitos(EXS), q = Math.round((c / EXS.length) * 100), y = $('cheia').scrollTop;
    troca($('cheia'), `<div class="cap"><h1>Progresso · Missão 5</h1><p><b>Aluno:</b> ${esc(S.nome || '(escreva seu nome na aba Início)')}</p><div class="pg"><b class="big">${c}</b> de ${EXS.length} exercícios <b class="big">${q}%</b><div class="bar"><i style="width:${q}%"></i></div></div>${c === EXS.length ? '<p><a class="btn pri baixa" href="../programas/">Ir para a missão 6 ›</a></p>' : ''}
<table class="prog"><thead><tr><th>Nº</th><th>Exercício</th><th class="tm">Etapa</th><th>Situação</th></tr></thead><tbody>${MISSAO.temas.flatMap((t) => t.exs.map((e) => `<tr data-ir="${t.id}" data-ex="${e.n}"><td>${e.n}</td><td><button type="button">${esc(e.nome)}</button></td><td class="tm">${esc(t.nome)}</td><td class="${st(e.n)[0]}">${neg(stTxt(st(e.n)))}</td></tr>`)).join('')}</tbody></table>
<p class="muted">Clique numa linha para voltar ao exercício.</p><div class="recomeco"><button type="button" class="btn" data-ac="recomecar">↺ Recomeçar esta missão do zero</button><span class="muted">O progresso fica salvo só neste navegador, neste computador.</span></div>${FB.convite('digital-5')}</div>`);
    $('cheia').scrollTop = y;
  };
  const painel = (t) => {
    const i = ORDEM.indexOf(t.id);
    $('painel').innerHTML = `<h1>${esc(t.titulo)}</h1><p class="tempo">${esc(t.tempo)}</p><div class="rec"><span class="av" aria-hidden="true">C</span><div class="bal"><b>Célia, do administrativo</b><p>${esc(t.recado)}</p></div></div>`
      + t.conceitos.map(([n, l]) => `<section class="conc"><h2>CONCEITO · ${esc(n)}</h2>${l.map((x) => `<p>${neg(x)}</p>`).join('')}</section>`).join('')
      + t.exs.map((e) => `<section class="ex" id="ex-${e.n}"><h2>► EXERCÍCIO ${e.n} · ${esc(e.nome)}</h2>${e.passos ? `<ol class="passos">${e.passos.map((x) => `<li>${neg(x.t || x)}${x.acao ? `<div id="ac-${x.acao}"></div>` : ''}</li>`).join('')}</ol>` : e.txt.map((x) => `<p>${neg(x)}</p>`).join('')}${e.campo ? `<div class="resp"><label>${esc(e.campo)}<input data-r="${e.n}" value="${esc(S.resp[e.n] || '')}" placeholder="${esc(e.ex)}" maxlength="60" autocomplete="off" spellcheck="false"></label><button type="button" class="btn">Conferir</button></div>` : ''}<div class="sit ${st(e.n)[0]}" data-s="${e.n}">${neg(stTxt(st(e.n), e.n))}</div></section>`).join('')
      + `<div class="nave"><button type="button" class="btn" data-ir="${ORDEM[i - 1]}">‹ Anterior</button><button type="button" class="btn pri" data-ir="${ORDEM[i + 1]}">Próximo ›</button></div>`;
    $('painel').querySelectorAll('[data-r]').forEach((c) => { const v = () => { S.resp[c.dataset.r] = c.value; avaliar(); }; c.onchange = v; c.onkeydown = (e) => { if (e.key === 'Enter') v(); }; });
  };
  const abrir = (id, ex) => {
    if (!ORDEM.includes(id)) id = 'ini'; S.aba = id; const t = MISSAO.temas.find((x) => x.id === id);
    $('main').hidden = !t; $('main').scrollTop = 0; $('cheia').hidden = !!t; $('cheia').scrollTop = 0;
    if (t) painel(t); else if (id === 'ini') inicio();
    $('tabs').innerHTML = ORDEM.map((o) => `<button type="button" class="stab${o === id ? ' on' : ''}" data-ir="${o}">${o === 'ini' ? 'Início' : o === 'prog' ? 'Progresso' : esc(MISSAO.temas.find((x) => x.id === o).nome)}</button>`).join('');
    conexao(); salvar(); pintar(); if (ex && $('ex-' + ex)) $('ex-' + ex).scrollIntoView();
  };
  const recomecar = () => {
    const foco = document.activeElement, d = document.createElement('div'); d.className = 'dlg-back';
    d.innerHTML = '<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dt"><h2 id="dt">Recomeçar a missão?</h2><p>O progresso, as respostas e o nome serão apagados deste navegador. <b>Não dá para desfazer.</b></p><p>O site não mexe nos seus arquivos. Para refazer do começo, exclua a pasta Documentos da Empresa e extraia o pacote de novo.</p><div class="dlg-f"><button type="button" class="btn" data-n>Cancelar</button><button type="button" class="btn pri" data-s>Apagar e recomeçar</button></div></div>';
    const fecha = () => { d.remove(); if (foco && foco.isConnected) foco.focus(); };
    d.onclick = (e) => { if (e.target === d || e.target.matches('[data-n]')) fecha(); else if (e.target.matches('[data-s]')) { sessao++; lendo = false; raiz = P = antes = null; estado = 'nada'; S.nome = ''; S.res = {}; S.resp = {}; S.baixou = falhou = false; d.remove(); arvore(); conexao(); abrir('ini'); aviso('A missão voltou ao início.'); } };
    d.onkeydown = (e) => { if (e.key === 'Escape') fecha(); };
    document.body.append(d); d.querySelector('[data-n]').focus();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ac]'), x = e.target.closest('[data-ir]');
    if (a) ({ escolher, retrato, recomecar, baixou: () => { S.baixou = true; salvar(); setTimeout(passos, 300); }, arv: () => $('arv').classList.toggle('aberta') })[a.dataset.ac](); else if (x) abrir(x.dataset.ir, x.dataset.ex);
  });

  arvore(); abrir(S.aba);
})();

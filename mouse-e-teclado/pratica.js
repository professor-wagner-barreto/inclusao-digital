/* Exercícios práticos da missão 4: cada função desenha a tarefa e avisa quando ficou certa. */
(function () {
  'use strict';
  const P = window.PRATICA = {};
  const limpo = (s) => s.replace(/\s+/g, ' ').trim();

  P.cliques = (d, a) => {
    const c = a.el('div', 'tres', `<button type="button" class="alvo" data-k="um"><i>🔔</i><b>Campainha</b><span class="s">Um clique</span></button><button type="button" class="alvo" data-k="dois"><i>✉️</i><b>Envelope</b><span class="s">Dois cliques rápidos</span></button><button type="button" class="alvo" data-k="dir"><i>📁</i><b>Pasta</b><span class="s">Botão direito, depois Etiquetar</span></button>`), feito = new Set(a.feito() ? ['um', 'dois', 'dir'] : []); d.append(c);
    const des = () => c.querySelectorAll('.alvo').forEach((b) => { if (feito.has(b.dataset.k)) { b.classList.add('ok'); b.querySelector('.s').textContent = { um: '✓ Tocou', dois: '✓ Aberto', dir: '✓ Etiquetada' }[b.dataset.k]; } });
    const fez = (k) => { feito.add(k); des(); if (feito.size === 3) a.ok(); else a.pend(feito.size === 1 ? 'faltam 2 objetos' : 'falta 1 objeto'); };
    const some = () => c.querySelectorAll('.ctx').forEach((x) => x.remove());
    c.onclick = (e) => { const op = e.target.closest('[data-op]'); if (op) { e.stopPropagation(); const v = op.dataset.op; some(); return v === 'et' ? fez('dir') : a.err('na Pasta, escolha a opção Etiquetar'); } some(); const b = e.target.closest('.alvo'); if (b && b.dataset.k === 'um') fez('um'); else if (b && b.dataset.k === 'dir' && !feito.has('dir')) a.pend('na Pasta, use o botão **direito** do mouse'); };
    c.ondblclick = (e) => { const b = e.target.closest('.alvo'); if (b && b.dataset.k === 'dois') fez('dois'); };
    c.oncontextmenu = (e) => { const b = e.target.closest('[data-k="dir"]'); if (!b) return; e.preventDefault(); some(); const m = a.el('span', 'ctx', '<button type="button" data-op="ab">Abrir</button><button type="button" data-op="et">Etiquetar</button><button type="button" data-op="ex">Excluir</button>'); const w = a.el('div'); w.style.cssText = 'position:relative'; const q = c.getBoundingClientRect(), z = b.getBoundingClientRect(); m.style.left = Math.min(e.clientX - q.left, q.width - 160) + 'px'; m.style.top = (e.clientY || z.top + 40) - q.top + 'px'; c.style.position = 'relative'; c.append(m); };
    des();
  };

  P.arrastar = (d, a, itens, col) => {
    const m = a.el('div', 'mesa4', `<div class="docs">${itens.map(([t, k], i) => `<div class="doc" data-i="${i}">📄 ${a.esc(t)}</div>`).join('')}</div><div class="band">${col.map((t, k) => `<div data-k="${k}"><b>🗂️ ${a.esc(t)}</b></div>`).join('')}</div>`); d.append(m);
    const cols = [...m.querySelectorAll('.band > div')], docs = m.querySelector('.docs'); if (a.feito()) m.querySelectorAll('.doc').forEach((x) => cols[itens[x.dataset.i][1]].append(x));
    let g = null;
    const sob = (e) => cols.find((c) => { const r = c.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
    const larga = (e) => {
      if (!g) return; const { x } = g, c = e && sob(e); g = null; x.classList.remove('move'); x.style.cssText = ''; cols.forEach((k) => k.classList.remove('sobre')); if (!c) return;
      if (+c.dataset.k !== itens[x.dataset.i][1]) { docs.append(x); return a.err(`"${itens[x.dataset.i][0]}" não vai em ${col[c.dataset.k]}`); }
      c.append(x); const f = docs.children.length; if (f) a.pend(f === 1 ? 'falta 1 documento' : `faltam ${f} documentos`); else a.ok();
    };
    m.onpointerdown = (e) => { const x = e.target.closest('.doc'); if (!x || e.button) return; const r = x.getBoundingClientRect(); g = { x, dx: e.clientX - r.left, dy: e.clientY - r.top }; m.setPointerCapture(e.pointerId); x.style.width = r.width + 'px'; x.style.left = r.left + 'px'; x.style.top = r.top + 'px'; x.classList.add('move'); e.preventDefault(); };
    m.onpointermove = (e) => { if (!g) return; g.x.style.left = e.clientX - g.dx + 'px'; g.x.style.top = e.clientY - g.dy + 'px'; const c = sob(e); cols.forEach((k) => k.classList.toggle('sobre', k === c)); };
    m.onpointerup = larga; m.onpointercancel = () => larga(null);
  };

  // Digitar igual ao modelo, com aviso letra a letra. Colar não vale.
  P.digitar = (d, a, L) => {
    const ok = L.map(() => false);
    L.forEach(([rot, alvo], i) => {
      const b = a.el('div', '', `<div class="modelo"></div><label class="cam">${a.esc(rot)}<input class="t" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="90"></label>`), mo = b.querySelector('.modelo'), c = b.querySelector('input'); d.append(b);
      const des = () => { const v = c.value.normalize('NFC'); let q = false; mo.innerHTML = [...alvo].map((x, k) => { const f = k < v.length, bom = f && v[k] === x && !q; if (f && !bom) q = true; return `<span class="${bom ? 'c' : f ? 'x' : k === v.length ? 'p' : ''}">${a.esc(x)}</span>`; }).join(''); return q; };
      const ver = () => { const q = des(), v = c.value.normalize('NFC'); ok[i] = v.trim() === alvo; c.classList.toggle('certo', ok[i]); if (ok.every(Boolean)) a.ok(); else if (q) a.err('a letra em vermelho está diferente. Apague com ((Backspace)) e corrija'); else if (v.length > alvo.length && !ok[i]) a.err('há letras sobrando no fim'); else { const f = ok.filter((x) => !x).length; a.pend(L.length > 1 && f < L.length ? (f === 1 ? 'falta 1 linha' : `faltam ${f} linhas`) : ''); } };
      c.oninput = ver; c.onpaste = c.ondrop = (e) => { e.preventDefault(); a.err('aqui a ideia é treinar o teclado. Digite, sem colar'); };
      if (a.feito()) { c.value = alvo; ok[i] = true; c.classList.add('certo'); } des();
    });
  };

  P.corrigir = (d, a, ini, alvo, dica) => {
    const t = a.el('textarea'); t.spellcheck = false; t.setAttribute('aria-label', 'Texto para corrigir'); t.value = a.feito() ? alvo : ini; d.append(t); if (a.feito()) t.classList.add('certo');
    let id; t.oninput = () => { const ok = limpo(t.value.normalize('NFC')) === alvo; t.classList.toggle('certo', ok); clearTimeout(id); if (ok) a.ok(); else { a.pend('ainda há o que corrigir'); id = setTimeout(() => { const v = limpo(t.value.normalize('NFC')).split(' '), w = alvo.split(' '), k = w.findIndex((x, i) => x !== v[i]); if (t.isConnected) a.err(k < 0 ? 'há palavras sobrando no fim' : `${dica[k] || 'olhe de novo perto da palavra ' + (k + 1)}`); }, 6000); } };
  };

  // Ir de um campo ao outro só com Tab
  P.tab = (d, a, L) => {
    const f = a.el('div', '', L.map(([r, v]) => `<label class="cam">${a.esc(r)}: escreva ${a.esc(v)}<input class="t" autocomplete="off" spellcheck="false" maxlength="40"></label>`).join('')), cs = [...f.querySelectorAll('input')]; d.append(f); let mouse = false, tab = false;
    if (a.feito()) cs.forEach((c, i) => { c.value = L[i][1]; c.classList.add('certo'); });
    f.onpointerdown = (e) => { const c = e.target.closest('.cam'); const i = c ? [...f.children].indexOf(c) : 0; if (i > 0 && !a.feito()) { e.preventDefault(); mouse = true; a.err('você usou o mouse. Clique só no primeiro campo e passe para os outros com ((Tab))'); } }; f.onclick = (e) => { if (mouse) { e.preventDefault(); mouse = false; } };
    f.onkeydown = (e) => { if (e.key === 'Tab') tab = true; };
    f.oninput = () => { const b = cs.map((c, i) => { const o = a.norm(c.value) === a.norm(L[i][1]); c.classList.toggle('certo', o); return o; }); if (b.every(Boolean) && tab) a.ok(); else { const n = b.filter((x) => !x).length; a.pend(n === 1 ? 'falta 1 campo' : `faltam ${n} campos`); } };
  };

  P.colar = (d, a, L) => {
    const g = a.el('div', 'copias', L.map((v, i) => `<span class="copia">${a.esc(v)}</span><input class="t" data-i="${i}" aria-label="Colar ${a.esc(v)}" placeholder="Cole aqui" autocomplete="off" spellcheck="false">`).join('')); d.append(g); const cs = [...g.querySelectorAll('input')], ok = L.map(() => false); if (a.feito()) cs.forEach((c, i) => { c.value = L[i]; c.classList.add('certo'); });
    g.addEventListener('beforeinput', (e) => { if (/^insert(Text|Composition)/.test(e.inputType)) { e.preventDefault(); a.err('aqui não vale digitar. Copie com ((Ctrl)) + ((C)) e cole com ((Ctrl)) + ((V))'); } });
    g.oninput = (e) => { const c = e.target, i = +c.dataset.i; ok[i] = c.value.trim() === L[i]; c.classList.toggle('certo', ok[i]); const f = ok.filter((x) => !x).length; if (!f) a.ok(); else if (c.value && !ok[i]) a.err(L.includes(c.value.trim()) ? 'esse código é de outra linha' : 'o código foi copiado pela metade. Apague, selecione ele inteiro e copie de novo'); else a.pend(f === 1 ? 'falta 1 código' : `faltam ${f} códigos`); };
  };

  P.desfazer = (d, a, txt) => {
    const t = a.el('textarea'); t.value = txt; t.spellcheck = false; t.setAttribute('aria-label', 'Aviso da loja'); d.append(t); let vazio = false;
    t.oninput = () => { if (!t.value) { vazio = true; a.pend('o texto sumiu. Agora traga de volta com ((Ctrl)) + ((Z))'); } else if (t.value === txt && vazio) { t.classList.add('certo'); a.ok(); } else if (!vazio) a.pend('selecione tudo com ((Ctrl)) + ((A)) antes de apagar'); };
  };

  P.precos = (d, a, L) => d.append(a.el('div', 'precos', `<table><tbody>${L.map(([n, p]) => `<tr><td>${a.esc(n)}</td><td>R$ ${p.toFixed(2).replace('.', ',')}</td></tr>`).join('')}</tbody></table>`));

  P.metade = (d, a) => {
    const c = a.el('div', '', '<div class="medida"><i></i></div><p class="tx" aria-live="polite"></p>'); d.append(c);
    const ver = () => { if (!c.isConnected && c._ja) return removeEventListener('resize', ver); c._ja = true; const p = Math.round(Math.min(1, outerWidth / screen.availWidth) * 100); c.querySelector('i').style.width = p + '%'; c.querySelector('.tx').textContent = `A janela do navegador ocupa ${p}% da largura da tela.`; if (p >= 30 && p <= 68) a.ok(); };
    addEventListener('resize', ver); ver();
  };

  P.imagem = (d, a) => {
    const c = a.el('div', 'cola', a.feito() ? 'Imagem já conferida. Ela não fica guardada.' : 'Clique aqui e tecle Ctrl + V'); c.tabIndex = 0; c.setAttribute('role', 'textbox'); c.setAttribute('aria-label', 'Área para colar a imagem'); d.append(c);
    c.onpaste = (e) => { e.preventDefault(); const f = [...e.clipboardData.items].find((x) => x.type.startsWith('image/')); if (!f) return a.err('o que você colou não é uma imagem. Tire a foto da tela de novo e volte aqui'); const i = new Image(); i.alt = 'Foto da tela que você colou'; i.src = URL.createObjectURL(f.getAsFile()); i.onload = () => URL.revokeObjectURL(i.src); c.textContent = ''; c.append(i); a.ok(); };
  };

  P.lista = (d, a, L) => {
    const t = a.el('textarea'); t.setAttribute('aria-label', 'Cole aqui a lista'); t.placeholder = 'Cole aqui a lista'; d.append(t); if (a.feito()) { t.value = L.join('\n'); t.classList.add('certo'); }
    t.addEventListener('beforeinput', (e) => { if (/^insert(Text|Composition|LineBreak)/.test(e.inputType)) { e.preventDefault(); a.err('digite no outro programa, não aqui. Depois copie e cole'); } });
    t.oninput = () => { const v = t.value.split(/\r?\n/).map(a.norm).filter(Boolean), f = L.filter((x) => !v.includes(a.norm(x))); if (!v.length) return a.pend(); if (!f.length) { t.classList.add('certo'); return a.ok(); } a.err(v.length === 1 && L.every((x) => v[0].includes(a.norm(x))) ? 'está tudo numa linha só. No outro programa, tecle ((Enter)) depois de cada item' : `falta uma linha só com "${f[0]}"`); };
  };
})();

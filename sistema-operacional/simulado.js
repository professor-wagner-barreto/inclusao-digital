/* Área simulada: duas áreas de trabalho de mentira, uma no estilo do Windows e outra no estilo do Linux, e um terminal. */
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DISCO = {
    win: { raiz: 'Célia', pastas: { Documentos: { 'pedido_toner.txt': 'PEDIDO DE TONER\nFornecedor: Papel e Cia\nNúmero do pedido: 7315\nEntrega: terça-feira', 'ata_reuniao.txt': 'Reunião de segunda-feira\nHorário novo do estoque: 9h às 18h' }, Downloads: { 'catalogo_canetas.txt': 'Catálogo de canetas\n48 páginas' }, Imagens: { 'fachada.txt': 'Foto da fachada da loja' } } },
    lin: { raiz: 'celia', pastas: { Documentos: { 'pedido_papel.txt': 'PEDIDO DE PAPEL\nFornecedor: Folha Branca\nNúmero do pedido: 2848\nEntrega: quinta-feira', 'telefones.txt': 'Portaria: ramal 10\nEstoque: ramal 22' }, Downloads: { 'manual_impressora.txt': 'Manual da impressora\n30 páginas' }, Imagens: { 'vitrine.txt': 'Foto da vitrine nova' } } },
  };
  // fim(evento): chamado com 'abriu:<arquivo>' ou 'bloqueou'
  window.SIMULADO = function (d, sis, fim) {
    const win = sis === 'win', D = DISCO[sis], v = { menu: false, app: null, min: false, pasta: null, arq: null, sel: null, travado: false, max: false };
    const cx = document.createElement('div'); cx.className = 'sim ' + sis; cx.setAttribute('role', 'group'); cx.setAttribute('aria-label', 'Área de trabalho simulada'); d.append(cx);
    const APPS = win ? { arq: ['📁', 'Explorador de Arquivos'], calc: ['🧮', 'Calculadora'], loja: ['🛍️', 'Loja de aplicativos'] } : { arq: ['📁', 'Arquivos'], calc: ['🧮', 'Calculadora'], loja: ['📦', 'Central de Programas'] };
    const corpo = () => {
      if (v.app === 'calc') return '<p class="sv">Aqui a calculadora é só um desenho. O pedido está em um arquivo.</p>';
      if (v.app === 'loja') return `<p class="sv">${win ? 'Aqui ficam os aplicativos para instalar.' : 'No Linux, a maior parte dos programas vem daqui, sem custo.'} Agora você procura um arquivo.</p>`;
      if (v.arq) return `<div class="barra"><button type="button" data-s="volta">‹ Voltar</button><b>${esc(v.arq)}</b></div><pre>${esc(D.pastas[v.pasta][v.arq])}</pre>`;
      const L = v.pasta ? Object.keys(D.pastas[v.pasta]) : Object.keys(D.pastas);
      return `<div class="barra">${v.pasta ? '<button type="button" data-s="volta">‹ Voltar</button>' : ''}<span>${win ? 'Usuários › ' : '/home/'}${D.raiz}${v.pasta ? (win ? ' › ' : '/') + v.pasta : ''}</span></div><div class="gr">${L.map((n) => `<button type="button" class="it${v.sel === n ? ' sel' : ''}" data-it="${esc(n)}"><i>${v.pasta ? '📄' : '📁'}</i>${esc(n)}</button>`).join('')}</div><p class="sv">Clique duas vezes para abrir.</p>`;
    };
    const jan = () => (v.app && !v.min ? `<div class="jan${v.max ? ' max' : ''}"><div class="tit"><span>${APPS[v.app][0]} ${APPS[v.app][1]}</span><button type="button" data-s="min" aria-label="Minimizar" title="Minimizar">–</button><button type="button" data-s="max" aria-label="Maximizar" title="Maximizar">□</button><button type="button" data-s="fecha" aria-label="Fechar" title="Fechar">✕</button></div><div class="cj">${corpo()}</div></div>` : '');
    const icones = () => Object.entries(APPS).map(([k, [i, n]]) => `<button type="button" data-app="${k}" class="${v.app === k ? 'ab' : ''}" title="${n}" aria-label="${n}">${i}</button>`).join('');
    const conta = `<div class="mn conta"><b>Célia</b><button type="button" data-s="travar">🔒 Bloquear</button><button type="button" data-s="sair">Sair da conta</button><button type="button" data-s="desliga">Desligar</button></div>`;
    const des = () => {
      const f = document.activeElement, ch = cx.contains(f) && ['s', 'app', 'it'].map((k) => f.dataset[k] && `[data-${k}="${f.dataset[k]}"]`).find(Boolean);
      cx.innerHTML = v.travado ? '<div class="trava"><b>14:05</b><span>🔒 Tela bloqueada</span><button type="button" data-s="abre">Entrar como Célia</button></div>'
        : win ? `<div class="mesa">${jan()}${v.menu === 'ini' ? `<div class="mn"><b>Aplicativos</b>${Object.entries(APPS).map(([k, [i, n]]) => `<button type="button" data-app="${k}">${i} ${n}</button>`).join('')}<hr><button type="button" data-s="conta">👤 Célia</button></div>` : v.menu === 'conta' ? conta : ''}</div><div class="bt"><button type="button" class="ini" data-s="ini" title="Iniciar"><span class="lg"><i></i><i></i><i></i><i></i></span> Iniciar</button>${icones()}<span class="rel">14:05</span></div>`
        : `<div class="topo"><span>Atividades</span><span>seg. 14:05</span><button type="button" data-s="conta" title="Menu do sistema">🔊 🔋 ▾</button></div><div class="mesa"><div class="doca">${icones()}</div>${jan()}${v.menu ? conta : ''}</div>`;
      const n = ch && cx.querySelector(ch); if (n) n.focus();
    };
    const abre = (n) => { if (v.pasta) { v.arq = n; fim('abriu:' + n); } else v.pasta = n; v.sel = null; des(); };
    cx.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) { if (v.menu) { v.menu = false; des(); } return; }
      const s = b.dataset.s;
      if (b.dataset.it) { if (e.detail >= 2 || e.detail === 0) return abre(b.dataset.it); v.sel = b.dataset.it; cx.querySelectorAll('.it').forEach((x) => x.classList.toggle('sel', x === b)); return; }
      if (b.dataset.app) { if (v.app !== b.dataset.app) { v.app = b.dataset.app; v.pasta = v.arq = null; v.min = false; } else v.min = v.menu ? false : !v.min; v.menu = false; } else if (s === 'ini') v.menu = v.menu ? false : 'ini'; else if (s === 'conta') v.menu = v.menu === 'conta' ? false : 'conta';
      else if (s === 'volta') { if (v.arq) v.arq = null; else v.pasta = null; } else if (s === 'min') v.min = true; else if (s === 'max') v.max = !v.max; else if (s === 'fecha') { v.app = v.pasta = v.arq = null; }
      else if (s === 'travar') { v.travado = true; v.menu = false; fim('bloqueou'); } else if (s === 'abre') v.travado = false; else if (s === 'sair' || s === 'desliga') { v.menu = false; fim(s); }
      des();
    };
    des();
  };

  window.TERMINAL = function (d, fim) {
    const D = DISCO.lin.pastas, cx = document.createElement('div'); let pasta = null; cx.className = 'term';
    cx.innerHTML = '<div class="saida" aria-live="polite">Terminal simulado. Digite um comando e tecle Enter.\n</div><label><span class="pr"></span><input autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" aria-label="Comando"></label>'; d.append(cx);
    const o = cx.querySelector('.saida'), c = cx.querySelector('input'), pr = () => `celia@girassol:~${pasta ? '/' + pasta : ''}$ `, p = cx.querySelector('.pr'); p.textContent = pr();
    cx.onclick = () => { if (!String(getSelection())) c.focus(); };
    c.onkeydown = (e) => {
      if (e.key !== 'Enter') return; const t = c.value.trim(), [cmd, ...a] = t.split(/\s+/), arg = a.join(' '); let r = '';
      const lista = pasta ? Object.keys(D[pasta]) : Object.keys(D);
      if (cmd === 'ls') r = lista.join('   ');
      else if (cmd === 'pwd') r = '/home/celia' + (pasta ? '/' + pasta : '');
      else if (cmd === 'cd') { const n = arg.replace(/\/$/, ''); if (!n || n === '~' || (n === '..' && pasta)) pasta = null; else if (!pasta && D[n]) pasta = n; else r = `cd: ${n}: pasta não encontrada` + (!pasta && Object.keys(D).some((k) => k.toLowerCase() === n.toLowerCase()) ? '. No Linux, maiúscula e minúscula são diferentes.' : ''); }
      else if (cmd === 'cat') r = !arg ? 'cat: falta o nome do arquivo' : pasta && D[pasta][arg] ? D[pasta][arg] : `cat: ${arg}: arquivo não encontrado`;
      else if (cmd === 'clear') { o.textContent = ''; c.value = ''; return; } else if (cmd) r = `${cmd}: comando não encontrado`;
      o.textContent += p.textContent + t + '\n' + (r ? r + '\n' : ''); o.scrollTop = o.scrollHeight; p.textContent = pr(); c.value = '';
      if (cmd) fim(cmd, arg, r);
    };
  };
})();

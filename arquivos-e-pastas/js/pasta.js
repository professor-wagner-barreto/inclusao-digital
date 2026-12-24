/* Leitura da pasta escolhida pelo aluno. Tudo acontece neste computador: nada é enviado.
   Dois modos:
   - "vivo": File System Access (Edge e Chrome desde a versão 86). Vê pasta vazia e pode ser relido sozinho.
   - "foto": <input webkitdirectory> ou arrastar em navegador antigo. É um retrato do momento da escolha. */
(function () {
  'use strict';
  const M = window.M = {};
  const LIMITE = 400, NIVEIS = 6, MAX_LER = 8 * 1024 * 1024;

  // "Lista_Clientes - Cópia" e "lista clientes copia" viram o mesmo texto
  M.norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/["“”']/g, '').replace(/[_\-\s.]+/g, ' ').trim();
  // Tira também extensão repetida: o Windows esconde a extensão e é comum sobrar "arquivo.txt.txt"
  M.semExt = (s) => s.replace(/(\.(txt|pdf|jpe?g|png|zip|docx?|rtf|lnk))+$/i, '');
  M.ext = (s) => (s.match(/\.([a-z0-9]+)$/i) || ['', ''])[1].toLowerCase();
  M.fnv = (b) => { let h = 0x811c9dc5; for (let i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };

  // O Bloco de Notas antigo salva em ANSI; o novo, em UTF-8; "Unicode" é UTF-16
  M.texto = (b) => {
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b);
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { return new TextDecoder('windows-1252').decode(b); }
  };

  // Nomes dentro de um .zip, pelo diretório central. Devolve null se não for um zip de verdade.
  M.zipNomes = (b) => {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let f = -1;
    for (let i = b.length - 22; i >= 0 && i > b.length - 65600; i--) if (v.getUint32(i, true) === 0x06054b50) { f = i; break; }
    if (f < 0) return null;
    const n = v.getUint16(f + 10, true), r = []; let p = v.getUint32(f + 16, true);
    for (let i = 0; i < n && p + 46 <= b.length && v.getUint32(p, true) === 0x02014b50; i++) {
      const t = v.getUint16(p + 28, true); r.push(M.texto(b.subarray(p + 46, p + 46 + t)));
      p += 46 + t + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return r;
  };

  const IGNORAR = /^(desktop\.ini|thumbs\.db|\.ds_store|~\$.*)$/i;
  const grande = () => { const e = new Error('pasta grande demais'); e.name = 'Grande'; return e; };

  // Os dois modos devolvem { nome, dirs: [[segmentos]], files: [{ dir: [segmentos], nome, pega: () => File }] }
  M.lerVivo = async (raiz) => {
    const r = { nome: raiz.name, dirs: [], files: [], vivo: true };
    const anda = async (d, seg) => {
      for await (const h of d.values()) {
        if (IGNORAR.test(h.name)) continue;
        if (r.dirs.length + r.files.length >= LIMITE) throw grande();
        if (h.kind === 'file') r.files.push({ dir: seg, nome: h.name, pega: () => h.getFile() });
        else {
          const s = [...seg, h.name]; r.dirs.push(s);
          // uma subpasta pode sumir no meio da leitura; só a raiz é erro
          if (s.length < NIVEIS) try { await anda(h, s); } catch (e) { if (e.name !== 'NotFoundError') throw e; }
        }
      }
    };
    await anda(raiz, []); return r;
  };
  M.lerFoto = (lista) => {
    const r = { nome: '', dirs: [], files: [], vivo: false }, vistos = new Set();
    if (lista.length > LIMITE) throw grande();
    for (const f of lista) {
      const p = f.webkitRelativePath.split('/'); r.nome = p[0]; const seg = p.slice(1, -1);
      if (IGNORAR.test(f.name)) continue;
      for (let i = 1; i <= seg.length; i++) { const k = seg.slice(0, i).join('/'); if (!vistos.has(k)) { vistos.add(k); r.dirs.push(seg.slice(0, i)); } }
      r.files.push({ dir: seg, nome: f.name, pega: async () => f });
    }
    return r;
  };
  // Arrastar em navegador sem File System Access
  M.lerEntrada = async (raiz) => {
    const r = { nome: raiz.name, dirs: [], files: [], vivo: false, completo: true };
    const anda = async (d, seg) => {
      const lei = d.createReader();
      for (;;) {
        const lote = await new Promise((ok, no) => lei.readEntries(ok, no)); if (!lote.length) break;
        for (const e of lote) {
          if (IGNORAR.test(e.name)) continue;
          if (r.dirs.length + r.files.length >= LIMITE) throw grande();
          if (e.isFile) r.files.push({ dir: seg, nome: e.name, pega: () => new Promise((ok, no) => e.file(ok, no)) });
          else { const s = [...seg, e.name]; r.dirs.push(s); if (s.length < NIVEIS) await anda(e, s); }
        }
      }
    };
    await anda(raiz, []); return r;
  };

  // ---------- reconhecer os arquivos do Renato, mesmo com outro nome ----------
  const porNome = {}, porHash = {}, porCod = {};
  window.ARQUIVOS.forEach((a) => { porNome[M.norm(M.semExt(a.nome))] = a.id; porHash[a.hash] = a.id; if (a.cod) porCod[a.cod] = a.id; });
  let cache = new Map();

  M.reconhecer = async (r) => {
    const novo = new Map();
    for (const f of r.files) {
      f.n = M.norm(M.semExt(f.nome)); f.ext = M.ext(f.nome); f.onde = f.dir.map(M.norm);
      if (f.ext === 'lnk') { f.id = 'atalho'; continue; }
      if (/(^| )copia( |$)/.test(f.n)) { f.id = 'copia'; continue; }
      const leia = /^(leia ?me|leiame)/.test(f.n);
      if (!leia && f.ext !== 'zip' && porNome[f.n]) { f.id = porNome[f.n]; continue; }
      try {
        const file = await f.pega(); if (file.size > MAX_LER) continue;
        const k = [...f.dir, f.nome, file.size, file.lastModified].join('/'); let c = cache.get(k);
        if (!c) {
          const b = new Uint8Array(await file.arrayBuffer()); c = {};
          if (f.ext === 'zip') c.zip = M.zipNomes(b);
          else if (leia) { if (f.ext === 'txt' || !f.ext) c.txt = M.texto(b); } else {
            c.id = porHash[M.fnv(b)];
            if (!c.id && f.ext === 'txt') { const m = M.texto(b).match(/Código do arquivo: (GIR-\d+)/); if (m) c.id = porCod[m[1]]; }
          }
        }
        novo.set(k, c); f.id = c.id; f.zip = c.zip; f.txt = c.txt;
      } catch (e) { f.erro = true; } // arquivo aberto ou apagado durante a leitura: tenta de novo na próxima
      if (leia) f.id = 'leiame';
    }
    cache = novo; return r;
  };
})();

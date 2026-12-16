// Substitui a sala do Claude por uma conexão com o nosso servidor
(() => {
  let atual = null, ehAdmin = false, caixa = null, fechados = [];
  // portal fechado aparece selado no lobby (quem impede a largada é o servidor)
  const aplicarPortais = () => { if (typeof PORTALS !== 'undefined') PORTALS.forEach(q => { if (q.k) q.on = fechados.includes(q.k) ? 0 : 1; }); };
  // anúncio em formato de faixa, com cor e título conforme o tipo
  const TIPOS = { '📢': ['ANÚNCIO', '#ff9a1f'], '🔒': ['PORTAL FECHADO', '#e0334c'], '🔓': ['PORTAL ABERTO', '#2fbf6a'],
    '🚪': ['VOCÊ SAIU DA SALA', '#e0334c'], '⛔': ['BANIDO', '#e0334c'] };
  const aviso = msg => {
    const icone = Object.keys(TIPOS).find(k => String(msg).startsWith(k)), [titulo, cor] = TIPOS[icone] || ['AVISO', '#ffd23f'];
    let pilha = document.getElementById('avisos');
    if (!pilha) {
      document.head.append(Object.assign(document.createElement('style'), { textContent: `
      #avisos{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:100000;width:min(440px,calc(100vw - 24px));display:flex;flex-direction:column;gap:10px;pointer-events:none}
      .anuncio{position:relative;display:flex;align-items:center;gap:14px;padding:14px 16px 17px;border:2px solid var(--c);border-radius:18px;overflow:hidden;color:#fff;
        background:linear-gradient(135deg,#2f1b37,#140b18);box-shadow:0 12px 34px #0008,0 0 22px color-mix(in srgb,var(--c) 45%,transparent);font-family:"Trebuchet MS",sans-serif;animation:desce .45s cubic-bezier(.2,1.5,.4,1)}
      .anuncio i{flex:none;width:52px;height:52px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font:normal 27px sans-serif;animation:pulsa 1.2s ease-in-out infinite}
      .anuncio b{display:block;color:var(--c);font-size:12px;letter-spacing:2px;margin-bottom:3px}
      .anuncio span{display:block;font-size:17px;font-weight:bold;line-height:1.3;overflow-wrap:anywhere}
      .anuncio u{position:absolute;left:0;bottom:0;height:5px;width:100%;background:var(--c);transform-origin:left;animation:tempo 7s linear forwards}
      @keyframes desce{from{opacity:0;transform:translateY(-40px) scale(.9)}}
      @keyframes pulsa{50%{transform:scale(1.1)}}
      @keyframes tempo{to{transform:scaleX(0)}}` }));
      pilha = Object.assign(document.createElement('div'), { id: 'avisos' }); document.body.append(pilha);
    }
    const el = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto });
    const caixaTexto = el('div', ''), d = el('div', '');
    caixaTexto.append(el('b', titulo), el('span', icone ? String(msg).slice(icone.length).trim() : msg));
    d.className = 'anuncio'; d.style.setProperty('--c', cor);
    d.append(el('i', icone || '🔔'), caixaTexto, el('u', ''));
    pilha.append(d); while (pilha.children.length > 3) pilha.firstChild.remove();
    setTimeout(() => d.remove(), 7000);
  };
  const meuToken = () => {
    try { let t = localStorage.getItem('cambaleio-id'); if (!t) localStorage.setItem('cambaleio-id', t = Math.random().toString(36).slice(2) + Date.now().toString(36)); return t; }
    catch (e) { return ''; }
  };
  // expulso ou banido: sai da sala e o jogo recomeça do início, com o motivo na tela
  const texto = motivo => motivo === 'banido' ? '⛔ Você foi banido.' : '🚪 Você foi expulso da sala. Espere 5 minutos para voltar.';
  const reiniciar = motivo => {
    try { sessionStorage.setItem('cambaleio-fora', motivo); } catch (e) {}
    try { raceSt = 'off'; } catch (e) {}     // não conta como desistência da corrida
    location.reload();
  };
  addEventListener('load', mostrarMotivo);
  if (document.readyState === 'complete') mostrarMotivo();
  function mostrarMotivo() {
    let m = null;
    try { m = sessionStorage.getItem('cambaleio-fora'); sessionStorage.removeItem('cambaleio-fora'); } catch (e) {}
    if (m) aviso(texto(m));
  }
  const pagina = Math.random().toString(36).slice(2) + Date.now().toString(36); // identifica esta aba
  let sairAnterior = null;
  const base = { join: async nome => {
    if (sairAnterior) sairAnterior();          // só uma conexão por aba
    let ws, id = null, lista = [], estado = {}, fechou = false, aoMudar = () => {}, aoLargar = () => {};
    const enviar = m => ws.readyState === 1 && ws.send(JSON.stringify(m));
    const conectar = () => {
      ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
      ws.onopen = () => { enviar({ t: 'join', room: nome, token: meuToken(), pagina, ...(window.CARTEIRA ? window.CARTEIRA.entrada() : {}) }); enviar({ t: 'pres', data: estado }); };
      window.enviarSrv = enviar;
      ws.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.t === 'oi') { id = m.id; window.FANTASMA = false; }
        if (m.t === 'peers') { lista = m.lista; aoMudar(); }
        if (m.t === 'start') aoLargar(m.r, m.n);
        if (m.t === 'bot' && window.botSubstitui) window.botSubstitui(m);
        if (m.t === 'aviso') aviso(m.msg);
        if (m.t === 'carteira' && window.CARTEIRA) window.CARTEIRA.receber(m);
        if (m.t === 'fora') { fechou = true; lista = []; if (id) reiniciar(m.motivo); else aviso(texto(m.motivo)); }
        if (m.t === 'config') { window.CFG = m; try { MINP = m.minimo; } catch (e) {} try { hudEv(); } catch (e) {} if (ehAdmin && caixa) painel(); }
        if (m.t === 'portais') { fechados = m.fechados; aplicarPortais(); if (ehAdmin && caixa) painel(); }
        if (m.t === 'admin') { ehAdmin = true; painel(); }
        if (m.t === 'estado') { window.FANTASMA = !!m.invisivel; srv = m; if (ehAdmin && caixa) painel(); }
      };
      ws.onclose = e => {
        lista = []; ehAdmin = false; fechar();
        if ((e.code === 4001 || e.code === 4002) && !fechou) { fechou = true; const m = e.code === 4002 ? 'banido' : 'expulso'; if (id) reiniciar(m); else aviso(texto(m)); }
        if (!fechou) setTimeout(conectar, 2000);
      };
    };
    conectar();
    sairAnterior = () => { fechou = true; ws.close(); };
    atual = { enviar, outros: () => lista.filter(([p]) => p !== id) };
    return {
      presence: d => { Object.assign(estado, d); enviar({ t: 'pres', data: d }); },
      peers: () => lista.map(([p, pres]) => ({ peer: p, isMe: p === id, sameTab: p === id, presence: pres })),
      onPeers: f => { aoMudar = f; return () => { aoMudar = () => {}; }; },
      onStart: f => { aoLargar = f; },
      start: n => enviar({ t: 'start', n }),
      fila: n => enviar({ t: 'fila', n }),
      leave: async () => { fechou = true; ws.close(); }
    };
  } };
  // ===== painel de admin: só mostra botões; quem autoriza é o servidor =====
  let aba = 'resumo', srv = { invisivel: false, banidos: [] }, assinatura = '', relogio = 0;
  const rascunho = { portal: '', anuncio: '', mapa: '100', busca: '', tit: null };
  const RAR = { comum: 'Comum', raro: 'Raro', epico: 'Épico', lendario: 'Lendário' }, TIP = { vitorias: 'vitórias', mortes: 'mortes', corridas: 'corridas' };
  const listaTit = () => (window.CFG || {}).titulos || [];
  const CSS = `
  #adm{position:fixed;top:12px;right:12px;z-index:99999;width:min(680px,calc(100vw - 24px));height:min(560px,calc(100vh - 24px));display:grid;grid-template-columns:168px 1fr;grid-template-rows:auto minmax(0,1fr);
   background:#14161f;color:#e7e9f0;border:1px solid #2c3040;border-radius:14px;box-shadow:0 24px 70px #000a;font:13px/1.4 system-ui,"Segoe UI",Roboto,sans-serif;overflow:hidden;animation:admIn .18s ease-out;text-align:left}
  #adm.login{display:block;width:min(340px,calc(100vw - 24px));height:auto}
  @keyframes admIn{from{opacity:0;transform:translateY(8px)}}
  #adm *{box-sizing:border-box}
  #adm header{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #2c3040;background:#181b26}
  #adm header div{flex:1}#adm header b{font-size:14px;font-weight:650}#adm header small{display:block;color:#8b90a3;font-size:11px}
  #adm header small::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#35c46f;margin-right:6px}
  #adm button{border:1px solid #363b4f;border-radius:7px;padding:7px 12px;color:#e7e9f0;background:#232736;font:600 12px system-ui,"Segoe UI",sans-serif;cursor:pointer;transition:background .15s,border-color .15s}
  #adm button:hover{background:#2d3245;border-color:#4a5068}#adm button:focus-visible{outline:2px solid #6c8cff;outline-offset:1px}
  #adm button.verde{background:#3c5bdc;border-color:#3c5bdc;color:#fff}#adm button.verde:hover{background:#4a69ea}
  #adm button.verm{color:#ff7b86;border-color:#5c2c36;background:transparent}#adm button.verm:hover{background:#3a1d25}
  #adm button.laranja{color:#f3b765;border-color:#5a4426;background:transparent}#adm button.laranja:hover{background:#33281a}
  #adm nav{display:flex;flex-direction:column;gap:2px;padding:10px 8px;background:#101219;border-right:1px solid #2c3040;overflow:auto}
  #adm nav button{display:flex;align-items:center;gap:10px;text-align:left;background:none;border-color:transparent;color:#9ca1b5;padding:9px 10px;font-size:13px;flex:none}
  #adm nav button i{font:15px sans-serif;width:20px;text-align:center}
  #adm nav button.on{background:#232a45;border-color:#35406a;color:#fff}
  #adm main{padding:16px;overflow:auto;min-width:0}
  #adm.login main{padding:18px}
  #adm h4{margin:2px 0 10px;font-size:11px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:#8b90a3}
  #adm p{margin:0 0 12px;color:#8b90a3;font-size:12px}
  #adm .card{display:flex;align-items:center;flex-wrap:wrap;gap:8px;background:#1b1e2a;border:1px solid #2c3040;border-radius:9px;padding:10px 12px;margin-bottom:6px}
  #adm .card .nome{flex:1;min-width:130px;font-weight:600}#adm .card .nome small{display:block;font-weight:400;color:#8b90a3;font-size:12px}
  #adm .selo{border-radius:20px;padding:2px 9px;font-size:11px;font-weight:600;background:#15352a;color:#5ee0a0}#adm .selo.fechado{background:#3a1d25;color:#ff7b86}
  #adm input,#adm select{width:100%;padding:8px 10px;margin-bottom:8px;border-radius:7px;border:1px solid #363b4f;background:#0f1118;color:#e7e9f0;font:13px system-ui,sans-serif}
  #adm input:focus,#adm select:focus{outline:none;border-color:#6c8cff}
  #adm .larga{width:100%;margin-bottom:6px}
  #adm label{display:block;font-size:11px;color:#8b90a3;margin-bottom:4px}
  #adm .grade{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}
  #adm .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px}
  #adm .num{background:#1b1e2a;border:1px solid #2c3040;border-radius:9px;padding:12px;color:#8b90a3;font-size:12px}#adm .num b{display:block;font-size:26px;font-weight:650;color:#fff}
  #adm .chave{width:40px;height:22px;border-radius:20px;background:#363b4f;position:relative;padding:0;border:0}
  #adm .chave::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .2s}
  #adm .chave.on{background:#3c5bdc}#adm .chave.on:hover{background:#4a69ea}#adm .chave.on::after{left:21px}
  @media (max-width:640px),(max-height:430px){
   #adm{top:6px;right:6px;width:min(520px,calc(100vw - 12px));height:calc(100vh - 12px);grid-template-columns:54px 1fr}
   #adm.login{height:auto}
   #adm nav{padding:6px}#adm nav button{justify-content:center;font-size:0;padding:6px 0}#adm nav button i{font-size:17px}
   #adm header{padding:8px 12px}#adm main{padding:10px}}`;
  const no = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e; };
  const botao = (texto, f, classe = '') => no('button', { textContent: texto, className: classe, onclick: f });
  const cartao = (titulo, sub, ...acoes) => no('div', { className: 'card' }, no('div', { className: 'nome' }, titulo, no('small', { textContent: sub })), ...acoes);
  // banir pede um segundo toque para confirmar
  const confirmar = (texto, f) => { const b = botao(texto, () => { if (b.dataset.ok) return f(); b.dataset.ok = 1; b.textContent = 'Confirmar?'; setTimeout(() => { delete b.dataset.ok; b.textContent = texto; }, 3000); }, 'verm'); return b; };
  const campo = (chave, placeholder) => no('input', { placeholder, maxLength: 100, value: rascunho[chave], oninput: e => rascunho[chave] = e.target.value });
  const fechar = () => { clearInterval(relogio); if (caixa) caixa.remove(); caixa = null; const m = document.getElementById('adm-min'); if (m) m.remove(); };
  // logado, o painel não fecha: vira um botão pequeno no canto
  const minimizar = () => {
    fechar();
    const b = botao('🛡️', painel); b.id = 'adm-min'; b.title = 'Abrir o painel admin';
    b.style.cssText = 'position:fixed;right:10px;top:45%;z-index:99999;width:44px;height:44px;border-radius:12px;border:1px solid #363b4f;background:#181b26;box-shadow:0 8px 20px #0008;font:21px sans-serif;cursor:pointer';
    document.body.append(b);
  };
  const dados = () => JSON.stringify([ehAdmin, aba, srv, fechados, window.CFG, atual.outros().map(([p, s]) => [p, s.nm, !!s.r, s.tl, s.tw, s.td])]);

  const ABAS = {
    resumo: ['📊', 'Resumo', m => {
      const outros = atual.outros(), natal = (window.CFG || {}).natal !== false;
      const num = (n, t) => no('div', { className: 'num' }, no('b', { textContent: n }), t);
      m.append(no('h4', { textContent: 'Agora na sua sala' }), no('div', { className: 'nums' },
        num(outros.length + (srv.invisivel ? 0 : 1), 'jogadores'), num(outros.filter(([, s]) => s.r).length, 'em corrida'), num(srv.banidos.length, 'banidos'),
        num(2 - [98, 100].filter(k => fechados.includes(k)).length, 'portais abertos'), num(listaTit().filter(t => t.on !== false).length, 'títulos ativos'), num((window.CFG || {}).minimo || 5, 'mínimo p/ largar')));
      const prot = !!(window.CFG || {}).protegido;
      m.append(no('h4', { textContent: 'Proteção contra trapaça' }), cartao('Moedas, vitórias e títulos', prot ? 'calculados e assinados pelo servidor' : 'crie a variável SEGREDO (16+ caracteres) no Render',
        no('span', { className: 'selo' + (prot ? '' : ' fechado'), textContent: prot ? 'LIGADA' : 'DESLIGADA' })));
      m.append(no('h4', { textContent: 'Evento de Natal (todas as salas)' }), cartao('🎄 Natal no lobby', natal ? 'decoração e música ligadas' : 'lobby sem Natal, música normal',
        botao('', () => atual.enviar({ t: 'cfg', c: { natal: !natal } }), 'chave' + (natal ? ' on' : ''))));
    }],
    jogadores: ['👥', 'Jogadores', m => {
      const outros = atual.outros();
      m.append(no('h4', { textContent: 'Na sua sala (' + outros.length + ')' }));
      if (!outros.length) m.append(no('p', { textContent: 'Ninguém mais na sala por enquanto.' }));
      if (outros.length > 3 || rascunho.busca) m.append(no('input', { placeholder: '🔎 Buscar pelo nome', value: rascunho.busca, onchange: e => { rascunho.busca = e.target.value; painel(); } }));
      for (const [pid, s] of outros) {
        if (!String(s.nm || pid).toLowerCase().includes(rascunho.busca.toLowerCase())) continue;
        const t = listaTit().find(q => q.id === s.tl);
        m.append(cartao(s.nm || pid, (s.r ? '🏃 em corrida' : '🕒 no lobby') + (t ? ' • ' + t.icone + ' ' + t.nome : '') + ' • 🥇 ' + (s.tw | 0) + ' 💀 ' + (s.td | 0),
          botao('Expulsar', () => atual.enviar({ t: 'expulsar', id: pid }), 'laranja'),
          confirmar('Banir', () => atual.enviar({ t: 'banir', id: pid }))));
      }
      m.append(no('h4', { textContent: 'Banidos (' + srv.banidos.length + ')' }));
      if (!srv.banidos.length) m.append(no('p', { textContent: 'Nenhum jogador banido.' }));
      for (const b of srv.banidos) m.append(cartao(b.nome, 'banido de todas as salas', botao('Desbanir', () => atual.enviar({ t: 'desbanir', id: b.id }), 'verde')));
    }],
    mapas: ['🗺️', 'Mapas', m => {
      m.append(no('h4', { textContent: 'Portais (todas as salas)' }), campo('portal', 'Aviso ao fechar ou abrir (opcional)'));
      for (const [k, nome] of [[100, '🌴 Pântano do Jacaré'], [98, '🌿 Floresta Amazônica']]) {
        const f = fechados.includes(k);
        m.append(cartao(nome, f ? 'ninguém consegue largar' : 'liberado para jogar',
          no('span', { className: 'selo' + (f ? ' fechado' : ''), textContent: f ? 'FECHADO' : 'ABERTO' }),
          botao(f ? '🔓 Abrir' : '🔒 Fechar', () => { atual.enviar({ t: 'portal', n: k, fechar: !f, msg: rascunho.portal }); rascunho.portal = ''; }, f ? 'verde' : 'verm')));
      }
      m.append(no('h4', { textContent: 'Largada na sua sala' }));
      const sel = no('select', { onchange: e => rascunho.mapa = e.target.value });
      [[100, 'Pântano do Jacaré'], [98, 'Floresta Amazônica'], [1, 'Mapa 1'], [2, 'Mapa 2'], [3, 'Mapa 3'], [4, 'Mapa 4'], [5, 'Mapa 5'], [6, 'Mapa 6'], [99, 'Mapa 99']]
        .forEach(([v, t]) => sel.append(new Option(t, v)));
      sel.value = rascunho.mapa;
      m.append(sel, botao('🏁 Largar agora', () => atual.enviar({ t: 'forcar', n: +rascunho.mapa }), 'verde larga'));
    }],
    geral: ['⚙️', 'Geral', m => {
      const cfg = window.CFG || { minimo: 5, recurso: {} };
      m.append(no('h4', { textContent: 'Largada geral (todas as salas)' }), no('p', { textContent: 'Quantos jogadores livres a sala precisa ter para largar.' }));
      const linha = no('div', {}); linha.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px';
      for (let n = 1; n <= 5; n++) linha.append(botao(String(n), () => atual.enviar({ t: 'cfg', c: { minimo: n } }), cfg.minimo === n ? 'verde' : ''));
      m.append(linha, no('h4', { textContent: 'Recurso dos portais' }), no('p', { textContent: 'No modo evento, as moedas da corrida viram 🎟️ moedas de evento.' }));
      for (const [k, nome] of [[100, '🐊 Pântano do Jacaré'], [98, '🌿 Floresta Amazônica']]) {
        const ev = (cfg.recurso || {})[k] === 'evento';
        m.append(cartao(nome, ev ? 'ganha moedas de evento' : 'ganha moedas normais',
          botao('Normal', () => atual.enviar({ t: 'cfg', c: { portal: k, recurso: 'normal' } }), ev ? '' : 'verde'),
          botao('🎟️ Evento', () => atual.enviar({ t: 'cfg', c: { portal: k, recurso: 'evento' } }), ev ? 'laranja' : '')));
      }
    }],
    roupas: ['👕', 'Roupas', m => {
      m.append(no('h4', { textContent: 'Looks prontos' }), no('p', { textContent: 'Escolha se aparece, se é normal ou lendária e o preço em 🎟️.' }));
      const looks = typeof LOOKS !== 'undefined' ? LOOKS : [];
      for (const l of looks) {
        const c = ((window.CFG || {}).looks || {})[l.id] || { on: true, tipo: 'lendaria', preco: 100 };
        const env = d => atual.enviar({ t: 'cfg', c: { look: l.id, dados: d } });
        const tipo = no('select', { onchange: e => env({ tipo: e.target.value }) });
        tipo.append(new Option('Normal', 'normal'), new Option('Lendária', 'lendaria')); tipo.value = c.tipo; tipo.style.cssText = 'width:auto;margin:0;padding:6px';
        const preco = no('input', { type: 'number', min: 0, value: c.preco, onchange: e => env({ preco: Math.max(0, Math.floor(+e.target.value || 0)) }) }); preco.style.cssText = 'width:70px;margin:0;padding:6px';
        m.append(cartao(l.nome + (l.id.endsWith('-f') ? ' (menina)' : ''), c.on ? l.desc : 'oculta no jogo', no('span', { className: 'selo' + (c.on ? '' : ' fechado'), textContent: c.on ? 'VISÍVEL' : 'OCULTA' }),
          botao(c.on ? 'Ocultar' : 'Mostrar', () => env({ on: !c.on }), c.on ? '' : 'verde'), tipo, preco));
      }
    }],
    titulos: ['🏅', 'Títulos', m => {
      const lista = listaTit(), salvar = l => atual.enviar({ t: 'cfg', c: { titulos: l } });
      const d = rascunho.tit;
      if (d) {
        const item = (rotulo, el) => no('div', {}, no('label', { textContent: rotulo }), el);
        const texto = (k, max, tipo = 'text') => no('input', { type: tipo, maxLength: max, value: d[k], oninput: e => d[k] = e.target.value });
        const escolha = (k, ops) => { const s = no('select', { onchange: e => d[k] = e.target.value }); Object.entries(ops).forEach(([v, t]) => s.append(new Option(t, v))); s.value = d[k]; return s; };
        m.append(no('h4', { textContent: d.novo ? 'Novo título' : 'Editar título' }),
          no('div', { className: 'grade' }, item('Nome', texto('nome', 24)), item('Ícone (emoji)', texto('icone', 4)), item('Conta o quê', escolha('tipo', TIP)), item('Quantidade', texto('meta', 7, 'number')), item('Raridade', escolha('raridade', RAR))),
          item('Descrição', texto('desc', 100)),
          botao('💾 Salvar', () => {
            const meta = Math.floor(+d.meta);
            if (!d.nome.trim() || !(meta >= 1 && meta <= 1000000)) return aviso('Preencha o nome e uma quantidade de 1 a 1000000.');
            const { novo, ...t } = d; t.meta = meta;
            salvar(novo ? [...lista, t] : lista.map(q => q.id === t.id ? t : q)); rascunho.tit = null; painel();
          }, 'verde larga'), botao('Cancelar', () => { rascunho.tit = null; painel(); }, 'larga'));
        return;
      }
      m.append(no('h4', { textContent: 'Títulos (' + lista.length + '/20)' }), no('p', { textContent: 'Valem para todas as salas. Com a proteção ligada, o servidor confere quem pode usar cada um.' }));
      for (const t of lista) m.append(cartao((t.icone || '') + ' ' + t.nome, RAR[t.raridade] + ' • ' + t.meta + ' ' + (t.meta === 1 ? TIP[t.tipo].slice(0, -1) : TIP[t.tipo]) + (t.on === false ? ' • DESLIGADO' : ''),
        botao('✏️', () => { rascunho.tit = { ...t }; painel(); }),
        botao(t.on === false ? 'Ligar' : 'Desligar', () => salvar(lista.map(q => q.id === t.id ? { ...q, on: q.on === false } : q)), t.on === false ? 'verde' : ''),
        confirmar('🗑️', () => salvar(lista.filter(q => q.id !== t.id)))));
      if (lista.length < 20) m.append(botao('➕ Novo título', () => { rascunho.tit = { novo: true, id: 't' + Date.now().toString(36), nome: '', icone: '⭐', tipo: 'vitorias', meta: 10, raridade: 'raro', desc: '', on: true }; painel(); }, 'verde larga'));
      m.append(confirmar('↩️ Restaurar títulos padrão', () => atual.enviar({ t: 'cfg', c: { titulosPadrao: true } })));
    }],
    avisos: ['📢', 'Avisos', m => {
      m.append(no('h4', { textContent: 'Mensagens prontas' }));
      for (const t of ['A corrida vai começar, venham para o lobby!', 'Evento ativo: joguem nos portais e ganhem 🎟️!', 'Feliz Natal, cambaleadores! 🎄'])
        m.append(botao(t, () => { rascunho.anuncio = t; painel(); }, 'larga'));
      m.append(no('h4', { textContent: 'Mensagem para a sua sala' }), campo('anuncio', 'Escreva o anúncio'),
        botao('📢 Enviar anúncio', () => { if (rascunho.anuncio.trim()) atual.enviar({ t: 'anunciar', msg: rascunho.anuncio }); rascunho.anuncio = ''; painel(); }, 'laranja larga'));
    }],
    eu: ['👻', 'Invisível', m => {
      const on = srv.invisivel;
      m.append(no('h4', { textContent: 'Modo fantasma' }),
        cartao('Ficar invisível', on ? 'os outros não veem você' : 'todos veem você',
          botao('', () => atual.enviar({ t: 'invisivel', on: !on }), 'chave' + (on ? ' on' : ''))),
        no('p', { textContent: 'Invisível, você não entra nas próximas largadas.' }),
        botao('— Minimizar painel', minimizar, 'larga'));
    }]
  };

  function painel() {
    const jaAberto = !!caixa, rolagem = caixa ? caixa.querySelector('main').scrollTop : 0;
    fechar();
    if (!atual) return aviso('Entre no jogo antes de abrir o admin.');
    if (!document.getElementById('adm-css')) document.head.append(no('style', { id: 'adm-css', textContent: CSS }));
    caixa = no('div', { id: 'adm' }, no('header', {}, no('div', {}, no('b', { textContent: 'Cambaleio · Administração' }),
      no('small', { textContent: ehAdmin ? 'Conectado' : 'Acesso restrito' })), ehAdmin ? botao('—', minimizar) : botao('✕', fechar)));
    caixa.addEventListener('keydown', e => e.stopPropagation());
    const corpo = no('main');
    if (!ehAdmin) {
      const s = no('input', { type: 'password', placeholder: 'Senha' });
      const entrar = () => { atual.enviar({ t: 'login', senha: s.value }); s.value = ''; };
      s.onkeydown = e => { if (e.key === 'Enter') entrar(); };
      caixa.className = 'login'; corpo.append(no('h4', { textContent: 'Senha de administrador' }), s, botao('Entrar', entrar, 'verde larga'));
      caixa.append(corpo); document.body.append(caixa); s.focus(); return;
    }
    caixa.append(no('nav', {}, ...Object.entries(ABAS).map(([k, [icone, nome]]) =>
      no('button', { className: k === aba ? 'on' : '', onclick: () => { aba = k; painel(); } }, no('i', { textContent: icone }), nome))), corpo);
    ABAS[aba][2](corpo);
    if (jaAberto) caixa.style.animation = 'none'; // não pisca ao atualizar
    document.body.append(caixa); corpo.scrollTop = rolagem;
    // atualiza sozinho quando alguém entra, sai ou algo muda
    assinatura = dados();
    relogio = setInterval(() => { if (dados() !== assinatura && !/INPUT|SELECT/.test(document.activeElement.tagName)) painel(); }, 800);
  }
  let digitado = '', toques = [];
  addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.key.length !== 1) return;
    digitado = (digitado + e.key.toLowerCase()).slice(-5);
    if (digitado === 'jradm') { digitado = ''; painel(); }
  });
  addEventListener('pointerdown', e => {
    const el = document.getElementById('lv'); if (!el) return;
    const r = el.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    toques = toques.filter(t => Date.now() - t < 4000); toques.push(Date.now());
    if (toques.length >= 7) { toques = []; painel(); }
  }, true);

  window.claude = { use: async nome => nome === 'room' ? base : null };
})();

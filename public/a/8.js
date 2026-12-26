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
        if (m.t === 'fama' && window.famaLista) window.famaLista(m.lista);
        if (m.t === 'carteira' && window.missoesCarteira) window.missoesCarteira(m.d);
        if (m.t === 'espera' && window.salaEspera) window.salaEspera(m);
        if (m.t === 'start' && window.salaEspera) window.salaEspera(null);
        if (m.t === 'bot' && window.botSubstitui) window.botSubstitui(m);
        if (m.t === 'aviso') aviso(m.msg);
        if (m.t === 'oi') window.RCNET = d => enviar({ t: 'rc', ...d });
        if (m.t === 'rc' && window.RC) RC.rede(m);
        if (m.t === 'carteira' && window.CARTEIRA) window.CARTEIRA.receber(m);
        if (m.t === 'fora') { fechou = true; lista = []; if (id) reiniciar(m.motivo); else aviso(texto(m.motivo)); }
        if (m.t === 'config') { window.CFG = m; try { MINP = m.minimo; } catch (e) {} try { hudEv(); } catch (e) {} if (ehAdmin && caixa) painel(); }
        if (m.t === 'portais') { fechados = m.fechados; aplicarPortais(); if (ehAdmin && caixa) painel(); }
        if (m.t === 'admin') { ehAdmin = true; painel(); }
        if (m.t === 'estado') { window.FANTASMA = !!m.invisivel; srv = m; if (ehAdmin && caixa) painel(); }
      };
      ws.onclose = e => { if (window.salaEspera) window.salaEspera(null);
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
      fama: () => enviar({ t: 'fama' }),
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
      const rcOn = (window.CFG || {}).rc !== false;
      m.append(cartao('🏎️ Corrida RC', rcOn ? 'botão visível no lobby' : 'escondida dos jogadores',
        no('span', { className: 'selo' + (rcOn ? '' : ' fechado'), textContent: rcOn ? 'ABERTO' : 'FECHADO' }),
        botao(rcOn ? '🔒 Fechar' : '🔓 Abrir', () => atual.enviar({ t: 'cfg', c: { rc: !rcOn } }), rcOn ? 'verm' : 'verde')),
        botao('🏎️ Testar a Corrida RC', () => window.RC && RC.abrir(), 'larga'));
      m.append(no('h4', { textContent: 'Largada na sua sala' }));
      const sel = no('select', { onchange: e => rascunho.mapa = e.target.value });
      [[101, '🚧 Em Construção'], [100, 'Pântano do Jacaré'], [98, 'Floresta Amazônica'], [1, 'Mapa 1'], [2, 'Mapa 2'], [3, 'Mapa 3'], [4, 'Mapa 4'], [5, 'Mapa 5'], [6, 'Mapa 6'], [99, 'Mapa 99']]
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

/* ===== SALA DE ESPERA DO MULTIPLAYER ===== */
(function(){
const css=document.createElement('style');css.textContent=`
#esp{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box;background:rgba(8,10,28,.75);color:#fff;font-family:"Trebuchet MS",sans-serif}
#esp[hidden],#esp .esp-p{display:none}
#esp button{font:inherit;font-weight:700;color:#fff;cursor:pointer;border:0;border-radius:12px;box-shadow:0 4px 0 rgba(0,0,0,.35)}
.esp-j{width:min(760px,100%);max-height:100%;overflow:auto;border-radius:22px;background:linear-gradient(var(--e1,#2668b5),var(--e2,#153a6b));border:3px solid #ffd36b;box-shadow:0 0 0 5px var(--e2,#153a6b),0 20px 50px #0009}
.esp-h{display:flex;align-items:center;gap:8px;padding:10px 14px;font-size:20px;font-weight:700;color:#ffe29a;text-shadow:0 2px 0 #0008}
.esp-h b{flex:1}.esp-h button{width:36px;height:32px;background:#2f8f57}
.esp-g{display:grid;grid-template-columns:1.35fr 1fr;gap:12px;padding:0 12px 12px}
.esp-v{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start}
.esp-s{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:128px;padding:6px;border-radius:14px;background:linear-gradient(#fff6df,#f1cf8d);border:2px solid #ffd36b;color:#4a2410;font-weight:700;font-size:13px;text-align:center;word-break:break-word}
.esp-s svg,.esp-s canvas{width:82px;height:97px}
.esp-s.v{background:#0003;border:2px dashed #ffd36b77;color:#ffe2b0aa;justify-content:center}.esp-s.v i{font-style:normal;font-size:28px}
.esp-s em{position:absolute;top:5px;left:5px;font-style:normal;font-size:10px;padding:2px 7px;border-radius:8px;background:#c62f3d;color:#fff}
.esp-m{display:flex;flex-direction:column;gap:9px}
.esp-c{position:relative;border-radius:14px;overflow:hidden;border:2px solid #ffd36b;line-height:0}.esp-c svg{width:100%;height:auto}
.esp-c span{position:absolute;left:0;right:0;bottom:0;padding:6px;line-height:1.2;text-align:center;font-weight:700;background:#0008}
.esp-t{position:absolute;left:0;right:0;top:36%;line-height:1;text-align:center;font-size:72px;font-weight:700;color:#ffe29a;text-shadow:0 4px 0 #000a}
.esp-n{display:flex;justify-content:space-between;font-size:14px;font-weight:700}
.esp-b{height:12px;border-radius:8px;background:#0006;overflow:hidden}.esp-b u{display:block;height:100%;background:linear-gradient(90deg,#4fd07a,#b6f06a);transition:width .3s}
.esp-a{display:grid;gap:8px}.esp-l{display:flex;flex-direction:column;gap:10px;min-width:0}
#chp.na-sala{position:static;width:auto;max-height:none;height:190px;animation:none;border:2px solid #c9a15a;border-radius:10px;box-shadow:none;background:#4a3a22;touch-action:auto}
#chp.na-sala .ch-h{padding:4px 6px 0;background:#6b4f2a}#chp.na-sala .ch-h h4{flex:none;font-size:0;margin-right:auto;padding:4px 14px;border-radius:8px 8px 0 0;background:#d9c48a}
#chp.na-sala .ch-h h4::after{content:'Atualmente';font-size:13px;color:#4a2410;text-shadow:none}
#chp.na-sala .ch-x,#chp.na-sala .ch-q{display:none}#chp.na-sala #chl{min-height:0;margin:0;border-radius:0;background:#1d1a10cc}#chp.na-sala .ch-f{padding:5px;margin:0}.esp-a button{padding:11px}
.esp-chat{background:#2668b5!important}.esp-sair{background:#d9463b!important}
#esp.min{inset:auto auto 14px 14px;padding:0;background:none}#esp.min .esp-j{display:none}
#esp.min .esp-p{display:block;padding:11px 18px;background:var(--e1,#2668b5);border:2px solid #ffd36b}
@media(max-width:600px){.esp-g{grid-template-columns:1fr}.esp-s{min-height:108px}.esp-s svg,.esp-s canvas{width:60px;height:71px}}`;
document.head.appendChild(css);
const COR=['#d9463b','#2f8f57','#2668b5','#8a4bc2','#e08a1e'];
const boneco=c=>`<svg viewBox="0 0 60 66"><ellipse cx="30" cy="62" rx="18" ry="3" fill="#0002"/><rect x="17" y="38" width="26" height="22" rx="10" fill="${c}"/><circle cx="30" cy="28" r="17" fill="#ffd6ae"/><circle cx="24" cy="30" r="2.6" fill="#2a1508"/><circle cx="36" cy="30" r="2.6" fill="#2a1508"/><path d="M24 36q6 5 12 0" fill="none" stroke="#2a1508" stroke-width="2"/><path d="M13 24Q14 8 30 9Q47 9 47 24Q30 16 13 24Z" fill="#6b3a1e"/></svg>`;
const bolha=(x,y,c)=>`<g transform="translate(${x} ${y})"><ellipse cy="15" rx="18" ry="4" fill="#0003"/><ellipse rx="17" ry="15" fill="${c}" stroke="#14210c" stroke-width="2"/><circle cx="-6" cy="-1" r="3" fill="#14210c"/><circle cx="6" cy="-1" r="3" fill="#14210c"/><path d="M-6 6q6 6 12 0" fill="none" stroke="#14210c" stroke-width="2"/></g>`;
const folha=(x,y,r,s,c)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q22-22 60-4Q30 22 0 0Z" fill="${c}" stroke="#0b3a1c" stroke-width="1.5"/>`;
const morta=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-4 0L-3-46L-20-62M-3-34L14-56L12-70M-3-48L2-72" fill="none" stroke="#2c2416" stroke-width="7" stroke-linecap="round"/>`;
const jacare=`<g transform="translate(120 152)" stroke="#173312" stroke-width="2"><path d="M-52 8Q-48-14-16-12Q-12-28 2-16Q18-28 22-12L58-4Q66 8 54 14L-44 18Z" fill="#5fae3a"/><circle cx="-6" cy="-19" r="7" fill="#fff"/><circle cx="12" cy="-19" r="7" fill="#fff"/><circle cx="-5" cy="-18" r="3" fill="#111"/><circle cx="13" cy="-18" r="3" fill="#111"/><path d="M-10 4L4 10l6-6 6 7 6-6 6 6 6-6 6 6 8-5" fill="none" stroke="#fff"/></g>`;
const tucano=`<g transform="translate(166 116)" stroke="#111" stroke-width="2"><ellipse rx="17" ry="22" fill="#1c1c24"/><ellipse cx="-5" cy="3" rx="9" ry="13" fill="#fff6c8"/><path d="M-10-14Q-48-22-50-2Q-30-10-9-3Z" fill="#ffab1e"/><circle cx="-4" cy="-10" r="4" fill="#fff"/><circle cx="-5" cy="-10" r="2" fill="#111"/></g>`;
const TEMA={
 100:{a:'PÂNTANO',b:'do Jacaré',ic:'🐊',c:['#3f6a3c','#213a24'],ceu:['#27402f','#a9b87a'],
  cena:()=>morta(36,150,1.1)+morta(206,148,1)+`<circle cx="190" cy="88" r="15" fill="#e9e6b0"/><path d="M0 148Q60 138 120 150T240 144V200H0Z" fill="#4d6b45"/>`+[[30,176],[190,180],[108,188]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="24" ry="6" fill="#6fa83f"/>`).join('')+jacare},
 98:{a:'FLORESTA',b:'Amazônica',ic:'🌳',c:['#1f7a4d','#0e4630'],ceu:['#1479a8','#ffe9a6'],cena:()=>{
  const copa=(y,c,r,off)=>Array.from({length:12},(_,i)=>`<circle cx="${i*24+off}" cy="${y+(i*7%3)*7}" r="${r+(i*5%4)*2}" fill="${c}"/>`).join('')+`<rect y="${y+6}" width="240" height="${200-y}" fill="${c}"/>`;
  const palma=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 60Q2 30 0 0H6Q8 30 5 60Z" fill="#6b4a24"/>${[-170,-135,-95,-45,-10,25].map((g,i)=>`<path transform="translate(3 0) rotate(${g})" d="M0 0Q22-14 46 4Q22 0 0 0Z" fill="${i%2?'#1f8a45':'#2fae55'}"/>`).join('')}</g>`;
  const folhona=(x,y,g,s,c)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M0 0C14-30 52-30 76 0C52 30 14 30 0 0Z" fill="${c}"/><path d="M2 0H70M18 0L32-15M34 0L50-16M18 0L32 15M34 0L50 16" stroke="#b9f08a" stroke-opacity=".55" stroke-width="1.5" fill="none"/></g>`;
  const flor=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(g=>`<ellipse rx="4" ry="7" cy="-6" transform="rotate(${g})" fill="${c}"/>`).join('')}<circle r="3.5" fill="#ffe14d"/></g>`;
  return `<circle cx="120" cy="92" r="34" fill="#fff3b0" opacity=".55"/><circle cx="120" cy="92" r="20" fill="#fffbe0"/>`+
  copa(108,'#6fb98a',15,0)+palma(62,82,.8)+palma(176,76,.95)+copa(128,'#2f8f57',16,11)+copa(148,'#17633a',17,3)+
  `<path d="M108 138Q140 150 112 164Q70 182 84 200H176Q196 172 146 162Q126 156 126 138Z" fill="#46c3d8"/><path d="M112 150h16M118 170h26M104 184h34" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`+
  `<path d="M240 122Q200 134 156 126" stroke="#6b4a24" stroke-width="7" fill="none" stroke-linecap="round"/>`+
  `<g transform="translate(182 106)"><path d="M6 14L20 46L8 44L-2 18Z" fill="#111827"/><ellipse rx="13" ry="19" fill="#161a24"/><ellipse cx="-6" cy="0" rx="8" ry="11" fill="#fff4b8"/><path d="M-7-13C-22-24-46-14-44 2C-34-6-20-4-6-4Z" fill="#ffb21e"/><path d="M-44 2C-42-7-36-11-32-12C-34-6-38-2-44 2Z" fill="#1d1d1d"/><path d="M-40-7C-30-13-18-13-8-10" stroke="#ff5a1f" stroke-width="3" fill="none"/><circle cx="-2" cy="-10" r="4.5" fill="#4fd0ff"/><circle cx="-3" cy="-10" r="2.2" fill="#111"/></g>`+
  `<g transform="translate(50 116)"><path d="M0 16L-14 56L-2 50L6 58L10 18Z" fill="#1f63d6"/><ellipse rx="15" ry="21" fill="#e3342f"/><path d="M-14-4Q-24 18-4 24Q4 8-4-6Z" fill="#1f63d6"/><path d="M-13-2Q-18 8-12 14L-4 0Z" fill="#ffd12e"/><circle cx="3" cy="-20" r="13" fill="#e3342f"/><ellipse cx="8" cy="-21" rx="7" ry="6" fill="#fff"/><circle cx="8" cy="-22" r="2.4" fill="#111"/><path d="M13-27Q28-24 19-8Q18-17 11-16Z" fill="#f6e7c1" stroke="#222"/></g><path d="M0 144Q40 154 84 140" stroke="#6b4a24" stroke-width="7" fill="none" stroke-linecap="round"/>`+
  folhona(-14,184,-38,1,'#2a9d47')+folhona(-8,196,-8,.9,'#48bd4e')+folhona(254,184,218,1,'#2a9d47')+folhona(248,198,188,.9,'#48bd4e')+
  folhona(-10,76,28,.7,'#14552f')+folhona(250,70,152,.7,'#14552f')+flor(30,166,'#ff4f9a')+flor(206,164,'#ff8a1f')+flor(186,174,'#ff4f9a')}},
 99:{a:'MEGA',b:'Floresta',ic:'🐍',c:['#5a3f8a','#2c1d4a'],ceu:['#1d1446','#4fc3a0'],
  cena:()=>`<path d="M0 150Q60 110 120 148T240 130V200H0Z" fill="#1c5b4a"/>`+folha(-6,120,15,1.3,'#3ad06a')+folha(248,120,165,1.3,'#3ad06a')+bolha(80,165,'#3ad06a')+bolha(120,155,'#ffd23f')+bolha(160,165,'#e0334c')}};
const tema=n=>TEMA[n]||{a:'CAMBALEIO',b:'Fase '+n,ic:'🏁',c:['#2668b5','#153a6b'],ceu:['#3d7fd0','#cfeaff'],
 cena:()=>`<path d="M0 140Q60 100 130 140T240 128V200H0Z" fill="#4f9a48"/><path d="M188 150V92h30l-8 10 8 10h-30" fill="#fff" stroke="#222" stroke-width="3"/>`+bolha(70,162,'#ff8a5c')+bolha(125,168,'#6fd3ee')};
const letra=(t,y,s)=>`<text x="120" y="${y}" text-anchor="middle" font-family="Trebuchet MS,Arial Black,sans-serif" font-weight="900" font-size="${s}" fill="url(#eg)" stroke="#2a1606" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
const cena=n=>{const t=tema(n);return `<svg viewBox="0 0 240 200"><defs><linearGradient id="ec" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t.ceu[0]}"/><stop offset="1" stop-color="${t.ceu[1]}"/></linearGradient><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffbd0"/><stop offset=".5" stop-color="#ffd12e"/><stop offset="1" stop-color="#ff7a12"/></linearGradient></defs><rect width="240" height="200" fill="url(#ec)"/>${t.cena()}<g transform="rotate(-4 120 40)">${letra(t.a,38,35)}${letra(t.b,66,27)}</g></svg>`};
const E=document.createElement('div');E.id='esp';E.hidden=true;
E.innerHTML=`<div class="esp-j"><div class="esp-h"><b><span class="esp-ic"></span> Sala de espera</b><button type="button" class="esp-mi" title="Minimizar" aria-label="Minimizar">—</button></div><div class="esp-g"><div class="esp-l"><div class="esp-v"></div><div class="esp-cx"></div></div><div class="esp-m"><div class="esp-c"><div class="esp-img"></div><span></span><div class="esp-t"></div></div><div class="esp-n"><small></small><strong></strong></div><div class="esp-b"><u></u></div><div class="esp-a"><button type="button" class="esp-sair">Sair</button></div></div></div></div><button type="button" class="esp-p"></button>`;
document.body.appendChild(E);
const $=q=>E.querySelector(q);
$('.esp-mi').onclick=()=>{E.classList.add('min');chatSala(false)};
$('.esp-p').onclick=()=>{E.classList.remove('min');chatSala(true)};
// o chat entra na sala (embaixo à esquerda) e volta ao lugar quando ela fecha
const chatSala=on=>{const p=document.getElementById('chp'),w=document.getElementById('chw'),cx=$('.esp-cx');if(!p||!w)return;
 if(on){if(p.parentNode!==cx){cx.appendChild(p);p.classList.add('na-sala');
  if(p.hidden){window.abrirChatSemTeclado()}}}
 else if(p.parentNode===cx){const x=p.querySelector('.ch-x');if(x)x.click();p.classList.remove('na-sala');w.appendChild(p)}};
$('.esp-sair').onclick=()=>{chatSala(false);E.hidden=true;E.classList.remove('min');if(window.sairEspera)window.sairEspera()};
// som da contagem (respeita o mudo e o volume do jogo)
let ac=null,ult=0;
addEventListener('pointerdown',()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}},true);
const bip=(f,dur,at=0)=>{try{let v=.6;if(localStorage.getItem('cambaleio-mudo')==='1')return;const x=parseFloat(localStorage.getItem('cambaleio-vol'));if(isFinite(x))v=x;
 if(!ac||v<=0)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.4*v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur)}catch(e){}};
const larga=()=>{[523,659,784,1047].forEach((f,i)=>bip(f,.3,i*.09))};
window.salaEspera=m=>{
 if(!m&&ult===1&&!E.hidden)larga();
 if(!m||!m.lista){ult=0;chatSala(false);E.hidden=true;E.classList.remove('min');return}
 const v=$('.esp-v');v.textContent='';
 for(let k=0;k<m.vagas;k++){const j=m.lista[k],d=document.createElement('div');d.className='esp-s'+(j?'':' v');
  d.innerHTML=j?(k?'':'<em>Dono</em>'):'<i>➕</i>';
  if(j){try{const cv=document.createElement('canvas');cv.width=220;cv.height=260;drawAv(cv,j.eu?outfit:cleanOutfit(j.o));d.appendChild(cv)}catch(e){d.insertAdjacentHTML('beforeend',boneco(COR[k%5]))}}
  const t=document.createElement('span');t.textContent=j?j.nm+(j.eu?' (você)':''):'Em espera';d.appendChild(t);v.appendChild(d)}
 const tm=tema(m.n);E.style.setProperty('--e1',tm.c[0]);E.style.setProperty('--e2',tm.c[1]);$('.esp-ic').textContent=tm.ic;
 if($('.esp-img').dataset.n!=m.n){$('.esp-img').dataset.n=m.n;$('.esp-img').innerHTML=cena(m.n)}
 $('.esp-c span').textContent=tm.a+' '+tm.b;
 const q=m.lista.length,c=m.conta||0;
 if(c&&c!==ult){E.classList.remove('min');bip(c===1?880:660,.18)}ult=c;
 $('.esp-n small').textContent=c?'Começando em '+c+'…':m.bots?'Bots completam em '+m.bots+'s':'Começa sozinho ao completar';
 $('.esp-t').textContent=c||'';$('.esp-n strong').textContent=q+'/'+m.min;
 $('.esp-b u').style.width=Math.min(100,100*q/m.min)+'%';
 $('.esp-p').textContent='⏳ Na fila '+q+'/'+m.min+' ▲';
 E.hidden=false;chatSala(!E.classList.contains('min'))};
})();
/* ===== o mesmo chat, fixo no lobby ===== */
(function(){
const css=document.createElement('style');css.textContent=`
#chw.no-mapa #chf{position:fixed;left:8px;right:auto;top:34%;bottom:auto;width:min(330px,42vw);display:flex;flex-direction:column;align-items:flex-start;gap:2px;pointer-events:none}
#chw.no-mapa #chf .cf{display:block;opacity:1;animation:none;background:none;border:0;box-shadow:none;padding:0;margin:0;max-width:100%;color:#fff;font:700 13px/1.35 sans-serif;text-shadow:0 0 2px #000,1px 1px 2px #000;overflow-wrap:anywhere}
#chw.no-mapa #chf .cf b{margin-right:5px}#chw.no-mapa #chf .cf b::before{content:"[Sala] ";color:#5dff7a}#chw.no-mapa #chf .cf b::after{content:":"}
#chw:not(.no-mapa) #chf .velha{display:none}#chb.on~#chf{display:none}
#chp.na-sala.no-lobby{position:fixed;left:10px;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);width:min(360px,calc(100vw - 20px))}
#chp.na-sala.no-lobby .ch-x{display:block}#chp.na-sala[hidden]{display:none}
@media(pointer:coarse){#chp.na-sala.no-lobby{bottom:calc(env(safe-area-inset-bottom,0px) + 110px);width:min(300px,70vw);height:min(170px,40vh)}
 #chp.na-sala.no-lobby:focus-within{top:calc(env(safe-area-inset-top,0px) + 6px);bottom:auto;width:min(420px,calc(100vw - 20px));height:min(170px,42vh);z-index:40}
 #chp.na-sala #chi{font-size:16px;min-width:0}#chp.na-sala .ch-x{min-width:36px;min-height:32px}
 #chp.na-sala:not(.no-lobby){height:min(180px,45vh)}}
@media(orientation:portrait) and (max-width:430px){#hud{transform:scale(.82);transform-origin:top left}}
@media(orientation:portrait) and (max-width:370px){#hud{transform:scale(.68)}}
@media(pointer:coarse) and (orientation:portrait){#chp.na-sala.no-lobby{bottom:calc(env(safe-area-inset-bottom,0px) + 200px)}}
@media(pointer:coarse) and (orientation:landscape) and (max-height:600px){#chp.na-sala.no-lobby{left:185px;bottom:auto;top:calc(env(safe-area-inset-top,0px) + 8px);width:min(340px,calc(100vw - 420px));min-width:220px;height:min(150px,45vh)}}`;
document.head.appendChild(css);
// no celular: começa fechado, abre sem puxar o teclado e sobe quando o teclado aparece
const pequeno=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600;
window.abrirChatSemTeclado=()=>{const i=document.getElementById('chi'),b=document.getElementById('chb');if(!i||!b)return;
 i.readOnly=true;b.click();setTimeout(()=>{i.blur();i.readOnly=false},150)};
document.addEventListener('focusin',e=>{if(e.target.id==='chi'&&pequeno)setTimeout(()=>{if(e.target.closest('.esp-cx'))e.target.scrollIntoView({block:'center'})},350)});
let fechado=true,auto=false;
document.addEventListener('click',e=>{if(auto||!e.target.closest)return;
 if(e.target.closest('#chp.no-lobby .ch-x'))fechado=true;if(e.target.closest('#chb'))fechado=false},true);
setInterval(()=>{
 const p=document.getElementById('chp'),b=document.getElementById('chb'),esp=document.getElementById('esp');if(!p||!b)return;
 // só dentro do jogo: nunca por cima da tela de abertura
 const cp=document.getElementById('cp'),abertura=!!cp&&cp.getClientRects().length>0&&getComputedStyle(cp).visibility!=='hidden';
 let lob=false;try{lob=!abertura&&raceSt==='wait'&&lvl<0&&document.getElementById('menu').hidden&&document.getElementById('wp').hidden&&!document.getElementById('chw').hidden}catch(e){}
 const naEspera=esp&&!esp.hidden&&!esp.classList.contains('min');
 let mapa=false;try{mapa=lvl>=0}catch(e){}
 const w=document.getElementById('chw');
 // saiu do mapa: o chat volta fechado
 if(w.classList.contains('no-mapa')&&!mapa&&!p.hidden)p.querySelector('.ch-x').click();
 w.classList.toggle('no-mapa',mapa);
 if(lob&&!naEspera){p.classList.add('na-sala','no-lobby');}
 else if(p.classList.contains('no-lobby')){p.classList.remove('no-lobby');
  if(!naEspera){p.classList.remove('na-sala');if(!p.hidden){auto=true;p.querySelector('.ch-x').click();auto=false}}}
},300);
})();
window.sairEspera=()=>{try{RM.fila(null)}catch(e){}};

/* ===== FANTASMA DO RECORDE (treino) ===== */
(function(){
let corrida=0,quadros=[],ult=0,salvo=false,melhor=null;
const chave=()=>'cambaleio-fantasma-'+lvl;
function quadro(){
 if(!trainMode||(raceSt!=='count'&&raceSt!=='go'&&!myFin))return;
 if(corrida!==raceId){corrida=raceId;quadros=[];ult=-1e9;salvo=false;melhor=null;try{melhor=JSON.parse(localStorage.getItem(chave()))}catch(e){}}
 const t=performance.now()-goAt;
 if(raceSt==='go'&&!myFin&&t>=0&&t-ult>=100&&quadros.length<4000){const p=pose();if(p){quadros.push([Math.round(t),...p]);ult=t}}
 if(myFin&&!salvo){salvo=true;if(quadros.length&&(!melhor||myFin<melhor.t))try{localStorage.setItem(chave(),JSON.stringify({t:myFin,o:cloneOutfit(),f:quadros}))}catch(e){}}
}
function desenha(ink){
 if(!trainMode||raceSt!=='go'||!melhor||!melhor.f)return;
 const f=melhor.f,t=performance.now()-goAt;if(t>melhor.t+1500)return;
 let i=0;while(i<f.length-1&&f[i+1][0]<=t)i++;
 const a=f[i],b=f[i+1]||a,k=b[0]>a[0]?Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))):0,cur=a.slice(2).map((v,j)=>v+(b[j+2]-v)*k);
 // o desenho do boneco usa opacidade fixa, então ela é reduzida na hora de colar na tela
 const tela=cx,cola=tela.drawImage;tela.drawImage=function(...x){this.globalAlpha*=.45;cola.apply(this,x)};
 try{paintGhost({cur,o:cleanOutfit(melhor.o),f:a[1],nm:'👻 Recorde '+(melhor.t/1000).toFixed(2)+'s'},ink)}catch(e){}finally{delete tela.drawImage}
}
addEventListener('load',()=>{if(typeof drawGhosts!=='function')return;const antes=drawGhosts;
 window.drawGhosts=ink=>{try{quadro();desenha(ink)}catch(e){}antes(ink)}});
})();

/* ===== MISSÕES DIÁRIAS E DISCORD ===== */
(function(){
const DISCORD='https://discord.gg/msY4pfkf7u';
const css=document.createElement('style');css.textContent=`
.mis-b{position:fixed;right:12px;z-index:25;width:46px;height:46px;display:flex;align-items:center;justify-content:center;border-radius:13px;border:2px solid #d9a83c;background:#2a2247;color:#fff;font-size:22px;text-decoration:none;cursor:pointer}
.mis-b[hidden],#mis[hidden]{display:none}
#mis{position:fixed;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;background:#0009;padding:12px;font-family:"Trebuchet MS",sans-serif;color:#fff}
#mis>div{width:min(360px,100%);max-height:100%;overflow:auto;background:#2a2247;border:3px solid #d9a83c;border-radius:16px;padding:14px}
#mis p{margin:10px 0;padding:9px;border-radius:10px;background:#ffffff14;font-size:14px}
#mis button{display:block;box-sizing:border-box;width:100%;margin-top:8px;padding:11px;border:0;border-radius:12px;font:bold 15px "Trebuchet MS",sans-serif;text-align:center;text-decoration:none;cursor:pointer;color:#fff;background:#5865f2}
.dc-menu{display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;margin-top:10px;padding:10px 14px;border-radius:16px;background:linear-gradient(135deg,#6b77ff,#4752d9);border-bottom:4px solid #2f379c;color:#fff;text-decoration:none;text-align:left;font-family:"Trebuchet MS",sans-serif}
.dc-menu i{font-style:normal;font-size:22px;width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:50%}
.dc-menu b{display:block;font-size:15px}.dc-menu small{display:block;font-size:12px;opacity:.9}
.dc-menu:active{transform:translateY(2px);border-bottom-width:2px}.dc-menu:focus-visible{outline:3px solid #ffd23f}`;
document.head.appendChild(css);
const link=(cls,txt)=>{const a=document.createElement('a');a.className=cls;a.href=DISCORD;a.target='_blank';a.rel='noopener';a.textContent=txt;a.title='Discord do jogo';return a};
const top=n=>`calc(env(safe-area-inset-top,0px) + ${n}px)`;
const bt=document.createElement('button');bt.type='button';bt.className='mis-b';bt.textContent='📋';bt.title='Missões diárias';bt.style.top=top(118);bt.hidden=true;
const P=document.createElement('div');P.id='mis';P.hidden=true;document.body.append(bt,P);
const mrow=document.getElementById('mrow');if(mrow){const d=link('dc-menu','');d.innerHTML='<i aria-hidden="true">💬</i><span><b>Entre no nosso Discord</b><small>Ache gente para correr e veja as novidades</small></span>';mrow.after(d)}
let md=null,ativa=false;
const desenha=()=>{const hoje=new Date(Date.now()-3*3600000).toISOString().slice(0,10),n=md&&md.dia===hoje?md.n:[0,0,0];
 const M=[['Termine 3 corridas',3,20],['Fique entre os 3 primeiros 2 vezes (2+ jogadores)',2,40],['Vença 1 corrida com 3+ jogadores',1,80]];
 P.innerHTML='<div><b>📋 Missões de hoje</b>'+(ativa?M.map((m,i)=>`<p>${n[i]>=m[1]?'✅':'⬜'} ${m[0]}<br><small>${n[i]}/${m[1]} · 🪙 ${m[2]}</small></p>`).join('')+'<small>Complete as três e ganhe mais 🪙 50. Só valem corridas do multiplayer.</small>':'<p>As missões aparecem quando o servidor confirmar sua carteira.</p>')+'<button type="button">Fechar</button></div>';
 P.querySelector('button').onclick=()=>{P.hidden=true}};
bt.onclick=()=>{desenha();P.hidden=false};
/* HUD fixo das missões (mesmo visual do HUD principal) */
const hcss=document.createElement('style');hcss.textContent=`#hud #hms{grid-column:1/-1;margin-top:7px;box-sizing:border-box;min-width:168px;padding:6px 10px 7px;background:var(--hbg);color:#fff;border:1.5px solid rgba(217,168,60,.75);border-radius:9px;box-shadow:0 3px 8px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.14);font-size:12px;font-weight:700;line-height:1.15;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
#hud #hms[hidden]{display:none}
#hms .mh{display:flex;justify-content:space-between;gap:10px;color:#ffe9b0;letter-spacing:.4px;margin-bottom:4px}
#hms .mr{display:grid;grid-template-columns:1fr auto;column-gap:8px;align-items:center;margin-top:4px;font-variant-numeric:tabular-nums}
#hms .mr span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hms .mr i{font-style:normal;color:#ffe9b0}
#hms .mr s{grid-column:1/-1;display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.16);overflow:hidden}
#hms .mr s u{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#ffd23f,#ff9a1f);transition:width .4s}
#hms .mr.ok span{color:#9dffb0}#hms .mr.ok i{color:#9dffb0}
@media (pointer:coarse){#hud #hms{min-width:150px;font-size:11px;padding:5px 8px 6px}}`;document.head.appendChild(hcss);
const hms=document.createElement('div');hms.id='hms';hms.hidden=true;hms.title='Missões diárias';
(document.getElementById('hud')||document.body).appendChild(hms);
const MC=[['Termine 3 corridas',3,20],['Top 3 duas vezes',2,40],['Vença com 3+ jogadores',1,80]];
const hudMis=()=>{if(!ativa){hms.hidden=true;return}
 const hoje=new Date(Date.now()-3*3600000).toISOString().slice(0,10),n=md&&md.dia===hoje?md.n:[0,0,0],tudo=MC.every((m,i)=>n[i]>=m[1]);
 hms.innerHTML='<div class="mh"><span>📋 MISSÕES</span><span>'+(tudo?'🎁 +50 🪙':MC.filter((m,i)=>n[i]>=m[1]).length+'/3')+'</span></div>'+MC.map((m,i)=>{const v=Math.min(n[i]||0,m[1]);return `<div class="mr${v>=m[1]?' ok':''}"><span>${v>=m[1]?'✅':'⬜'} ${m[0]}</span><i>${v}/${m[1]}</i><s><u style="width:${v/m[1]*100}%"></u></s></div>`}).join('');
 hms.hidden=false};
hms.onclick=()=>{desenha();P.hidden=false};
setInterval(()=>{if(ativa)hudMis()},60000);
window.missoesCarteira=d=>{ativa=true;md=d&&d.md;hudMis();if(!P.hidden)desenha()};
setInterval(()=>{let lob=false;try{lob=raceSt==='wait'&&lvl<0&&document.getElementById('menu').hidden&&!document.getElementById('cp')}catch(e){}bt.hidden=!lob},400);
})();

/* ===== HALL DA FAMA (pódio do lobby) ===== */
(function(){
const css=document.createElement('style');css.textContent=`
#fmb{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:27;padding:12px 20px;border:3px solid #3a1c06;border-radius:14px;background:linear-gradient(#ffd24a,#ff9a1f);color:#2a1511;font:900 17px "Trebuchet MS","Segoe UI",Arial,sans-serif;box-shadow:0 4px 0 #3a1c06;white-space:nowrap;cursor:pointer}
#fmb[hidden],#fm[hidden]{display:none}
#fm{position:fixed;inset:0;z-index:46;display:flex;align-items:center;justify-content:center;background:#05070ee6;padding:8px;font-family:"Trebuchet MS","Segoe UI",system-ui,Arial,sans-serif;color:#e8ebf4}
.fm-j{width:min(860px,100%);height:min(480px,100%);display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:12px;padding:14px;box-sizing:border-box;background:linear-gradient(#27324f,#141b30);border:2px solid #d9b45a;border-radius:14px;box-shadow:0 20px 60px #000a,inset 0 0 0 2px #0006}
.fm-esq,.fm-dir{display:flex;flex-direction:column;gap:8px;min-height:0;min-width:0}
.fm-palco{position:relative;flex:1;min-height:0;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;border:2px solid #d9b45a;border-radius:10px;background:radial-gradient(ellipse at 50% 18%,#ffdca0 0,#e04a40 26%,#8a1722 66%,#3b0810 100%)}
.fm-palco:before{content:"";position:absolute;left:0;right:0;top:0;height:34%;background:repeating-linear-gradient(90deg,#0000 0 16px,#0004 16px 32px),linear-gradient(#0007,#0000)}
.fm-pos{position:absolute;top:8px;left:0;right:0;text-align:center;z-index:2;font-size:40px;font-weight:900;font-style:italic;color:#ffe08a;-webkit-text-stroke:2px #5a2a08;paint-order:stroke fill;text-shadow:0 3px 0 #5a2a08,0 0 16px #ffb02e88}
.fm-pos.p1{color:#fff2a8}.fm-pos.p2{color:#e6ecf8}.fm-pos.p3{color:#f0b184}
.fm-chao{position:absolute;left:0;right:0;bottom:0;height:17%;background:linear-gradient(#6a1220,#2a050b);border-top:3px solid #d9b45a}
.fm-passarela{position:absolute;left:14%;right:14%;bottom:0;height:34%;background:linear-gradient(#e8b64a,#fff0b8);clip-path:polygon(37% 0,63% 0,100% 100%,0 100%);opacity:.75}
.fm-palco canvas{transform-origin:50% 100%;position:relative;z-index:1;height:84%;max-width:100%;object-fit:contain;object-position:bottom;margin-bottom:6%;animation:fmsobe .4s ease-out both}
@keyframes fmsobe{from{opacity:0;transform:translateY(18px)}}
@media(prefers-reduced-motion:reduce){.fm-palco canvas{animation:none}}
.fm-placa{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border:2px solid #d9b45a;border-radius:8px;background:#0d1120;font-size:14px}
.fm-placa b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff}
.fm-placa span{flex:none;color:#ffd24a;font-weight:900}
.fm-top{display:flex;align-items:center;gap:6px}
.fm-top h2{margin:0 auto 0 0;font-size:17px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#ffd24a;text-shadow:0 2px 0 #000a}
.fm-top button,.fm-pg button{border:2px solid #4a5b86;border-radius:7px;background:linear-gradient(#34436b,#222c4a);color:#cfd7ee;font:800 13px "Trebuchet MS","Segoe UI",sans-serif;padding:6px 12px;cursor:pointer}
.fm-top button.on{border-color:#ffd24a;background:linear-gradient(#ffd24a,#e8961c);color:#2a1511}
.fm-top .fm-x{color:#fff;padding:6px 10px}
.fm-l{flex:1;overflow:auto;min-height:0;border:2px solid #4a5b86;border-radius:8px;background:#0d1120}
.fm-r{display:grid;grid-template-columns:58px minmax(0,1fr) 84px;gap:6px;align-items:center;padding:0 10px;height:32px;font-size:14px;text-align:center;font-variant-numeric:tabular-nums;border-bottom:1px solid #ffffff12;border-left:3px solid #0000;border-right:3px solid #0000;cursor:pointer}
.fm-r span:nth-child(2){text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fm-r.s{background:#ffd24a1f;font-weight:700;color:#fff}
.fm-r.sel{border:2px solid #ffd24a;background:#ffd24a2e;border-radius:4px}
.fm-r.h{position:sticky;top:0;height:26px;background:#1c2540;color:#9aa6c7;font-size:11px;letter-spacing:.06em;text-transform:uppercase;cursor:default}
.fm-med{display:inline-block;min-width:44px;padding:2px 0;border:2px solid #3a1c06;border-radius:6px;font-weight:900;font-size:12px;color:#2a1511}
.fm-med.m1{background:linear-gradient(#fff08a,#e8a91c)}.fm-med.m2{background:linear-gradient(#f4f7ff,#aab4cc)}.fm-med.m3{background:linear-gradient(#f3c096,#b8723c)}
.fm-pg{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#9aa6c7}
.fm-pg div{display:flex;align-items:center;gap:8px;color:#e8ebf4;font-weight:800}
.fm-pg button{padding:3px 10px}.fm-pg button:disabled{opacity:.35;cursor:default}
.fm-meu{display:grid;grid-template-columns:auto 1fr 1fr;align-items:center;gap:10px;padding:8px 12px;border:2px solid #d9b45a;border-radius:8px;background:#0d1120;font-size:13px}
.fm-meu b{color:#ffd24a;font-size:14px}.fm-meu i{font-style:normal;font-weight:900;color:#fff;font-size:16px;margin-left:4px}.fm-meu span{color:#9aa6c7}
@media(max-width:600px){.fm-j{grid-template-columns:minmax(0,1fr);grid-template-rows:230px minmax(0,1fr);height:100%}.fm-top{flex-wrap:wrap}.fm-top h2{width:100%}.fm-pos{font-size:32px}}`;
document.head.appendChild(css);
const B=document.createElement('button');B.id='fmb';B.type='button';B.textContent='🚪 Entrar no Hall da Fama';B.hidden=true;
const F=document.createElement('div');F.id='fm';F.hidden=true;
F.innerHTML='<div class="fm-j"><div class="fm-esq"><div class="fm-palco"><div class="fm-pos"></div><div class="fm-chao"></div><div class="fm-passarela"></div><canvas width="220" height="260"></canvas></div><div class="fm-placa"><b class="fm-nm"></b><span class="fm-pt"></span></div></div>'
+'<div class="fm-dir"><div class="fm-top"><h2>Hall da Fama</h2><button type="button" data-k="pts">Pontos</button><button type="button" data-k="w" class="on">Vitórias</button><button type="button" data-k="k">Kills</button><button type="button" class="fm-x" aria-label="Sair">✕</button></div>'
+'<div class="fm-l"></div><div class="fm-pg"><span class="fm-up"></span><div><button type="button" class="fm-ant" aria-label="Página anterior">◀</button><span class="fm-n"></span><button type="button" class="fm-prox" aria-label="Próxima página">▶</button></div></div>'
+'<div class="fm-meu"><b>Meu ranking</b><span>Posição<i class="fm-mr">—</i></span><span class="fm-ml">Vitórias<i class="fm-mv">—</i></span></div></div></div>';
document.body.append(B,F);
const $=q=>F.querySelector(q),PP=8,NOME={pts:'Pontos',w:'Vitórias',k:'Kills'};
let L=[],V=[],por='w',sel=-1,pag=0,hora='';
const un=(j,c)=>{const n=j[c]||0;return c==='pts'?n+' pts':c==='w'?n+(n===1?' vitória':' vitórias'):n+(n===1?' kill':' kills')};
const inicio=()=>{const e=V.findIndex(j=>j.eu);sel=e>=0?e:(V.length?0:-1);pag=Math.max(0,Math.floor(sel/PP))};
// desfile do top 3: entra andando do fundo do palco e comemora de frente
let anim=0,desfile='';
const buf=document.createElement('canvas');buf.width=220;buf.height=260;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const parar=()=>{cancelAnimationFrame(anim);anim=0;$('.fm-palco canvas').style.transform=''};
const quadro=(cv,o,lugar,t)=>{
 const ENTRA=1.7,g=cv.getContext('2d');let ps,tf,passo=0;
 if(t<ENTRA){const u=t/ENTRA,e=u*u*(3-2*u),w=Math.sin(t*11);passo=w; // andando: perto = maior e mais baixo
  ps={l:[58+w*6,166-w*14],r:[162+w*6,166+w*14],m:'feliz'};
  tf='translate('+(w*2.5*(1-e*.4))+'%,'+(-17*(1-e))+'%) scale('+(.34+.66*e)+') rotate('+(w*3)+'deg)';
  cv.style.opacity=Math.min(1,.25+t*2.5)}
 else{const q=t-ENTRA;cv.style.opacity=1;
  if(lugar===0){const h=Math.abs(Math.sin(q*4.5));ps={l:[34,96-h*36],r:[186,96-h*36],m:'feliz'};tf='translateY('+(-h*7)+'%) scale('+(1.04-h*.04)+','+(.96+h*.04)+')'}
  else if(lugar===1){const w=Math.sin(q*6);ps={l:[36,128-w*44],r:[184,128+w*44],m:'feliz'};tf='translateX('+(w*3)+'%) rotate('+(w*6)+'deg)'}
  else{const w=Math.sin(q*11);ps={l:[55,168],r:[182+w*16,82],m:'feliz'};tf='translateY('+(-Math.abs(Math.sin(q*4))*3)+'%)'}}
 drawAv(buf,o,ps);g.clearRect(0,0,220,260);
 // levanta um pé de cada vez; saia e vestido cortam mais embaixo para não partir o pano
 const c=o.len==='vestido'||o.len==='saia'||(o.gender==='feminino'&&o.len==='bermuda')?212:182,h=260-c;
 g.drawImage(buf,0,c,110,h,0,c-Math.max(0,passo)*9,110,h);g.drawImage(buf,110,c,110,h,110,c-Math.max(0,-passo)*9,110,h);
 g.drawImage(buf,0,0,220,c,0,0,220,c);
 cv.style.transform=tf};
const palco=(fim)=>{const j=V[sel],cv=$('.fm-palco canvas'),p=$('.fm-pos');parar();
 p.textContent=j?(sel+1)+'º':'';p.className='fm-pos'+(j&&sel<3?' p'+(sel+1):'');
 $('.fm-nm').textContent=j?j.nm+(j.eu?' (você)':''):'Ninguém no Hall ainda';$('.fm-pt').textContent=j?un(j,por):'';
 cv.getContext('2d').clearRect(0,0,220,260);cv.style.visibility=j?'':'hidden';cv.style.opacity=1;cv.style.animation='none';
 if(!j)return;
 let o;try{o=cleanOutfit(j.o)}catch(e){return}
 if(sel>2){void cv.offsetWidth;cv.style.animation='';try{drawAv(cv,o)}catch(e){}if(fim)fim();return}
 const lugar=sel,ini=performance.now();
 const passo=agora=>{if(F.hidden)return;const t=Math.max(0,(agora-ini)/1000);
  if(fim&&t>3.1){fim();return}
  if(calmo&&t>3.1){anim=0;cv.style.transform='';drawAv(cv,o);return}
  try{quadro(cv,o,lugar,t)}catch(e){return}
  anim=requestAnimationFrame(passo)};
 passo(ini)};
// entram o 3º, o 2º e por último o 1º, que fica comemorando
const desfilar=i=>{sel=i;pag=0;tabela(false);palco(i>0?()=>desfilar(i-1):null)};
const linha=(cls,c,html)=>{const r=document.createElement('div');r.className='fm-r '+cls;c.forEach((t,i)=>{const s=document.createElement('span');if(i===0&&html)s.appendChild(t);else s.textContent=t;r.appendChild(s)});return r};
const tabela=(refaz)=>{if(refaz!==false){V=[...L].sort((a,b)=>(b[por]||0)-(a[por]||0)||(b.pts||0)-(a.pts||0)||(b.w||0)-(a.w||0)||(b.k||0)-(a.k||0));const no=anim&&sel;inicio();if(anim){sel=no;pag=0}}
 const t=$('.fm-l'),np=Math.max(1,Math.ceil(Math.min(V.length,PP*50)/PP));pag=Math.min(Math.max(pag,0),np-1);t.textContent='';
 t.appendChild(linha('h',['Pos','Nome',NOME[por]]));
 V.slice(pag*PP,pag*PP+PP).forEach((j,k)=>{const i=pag*PP+k;let c=(i+1)+'º',h=false;
  if(i<3){const m=document.createElement('b');m.className='fm-med m'+(i+1);m.textContent='Nº'+(i+1);c=m;h=true}
  const r=linha((j.eu?'s ':'')+(i===sel?'sel':''),[c,j.nm+(j.eu?' (você)':''),j[por]||0],h);r.onclick=()=>{sel=i;tabela(false);palco()};t.appendChild(r)});
 if(!V.length)t.appendChild(linha('',['','Ninguém no Hall ainda']));
 $('.fm-n').textContent=pag+1+'/'+np;$('.fm-ant').disabled=pag<=0;$('.fm-prox').disabled=pag>=np-1;
 $('.fm-up').textContent=hora?'Última atualização '+hora:'';
 const e=V.findIndex(j=>j.eu);$('.fm-mr').textContent=e>=0?(e+1)+'º':'—';$('.fm-ml').firstChild.textContent=NOME[por]+' ';$('.fm-mv').textContent=e>=0?(V[e][por]||0):'—';
 if(refaz!==false){const chave=por+'|'+V.slice(0,3).map(j=>j.nm).join('|');
  if(F.hidden)return;
  if(V.length&&chave!==desfile){desfile=chave;desfilar(Math.min(3,V.length)-1)}
  else if(!anim)palco()}};
window.famaLista=l=>{L=l||[];const d=new Date();hora=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');tabela()};
F.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{por=b.dataset.k;F.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('on',x===b));tabela()});
$('.fm-ant').onclick=()=>{pag--;tabela(false)};$('.fm-prox').onclick=()=>{pag++;tabela(false)};
window.abrirFama=()=>{F.hidden=false;desfile='';parar();try{SFX.fama(true)}catch(e){}tabela();window.pedirFama&&window.pedirFama()};
B.onclick=window.abrirFama;$('.fm-x').onclick=()=>{F.hidden=true;parar();try{SFX.fama(false)}catch(e){}};
// mesma regra e mesmo ritmo do botão dos portais
const perto=()=>{try{return raceSt==='wait'&&lvl<0&&!paused&&!connecting&&st==='play'&&document.getElementById('menu').hidden&&!document.getElementById('cp')&&prof<60&&Math.abs(R.t.position.x-PODX)<130}catch(e){return false}};
setInterval(()=>{const esconde=!F.hidden||!perto();if(B.hidden!==esconde)B.hidden=esconde},60);
addEventListener('keydown',e=>{if(e.code==='Escape'&&!F.hidden)$('.fm-x').click();else if((e.code==='Enter'||e.code==='NumpadEnter')&&F.hidden&&perto()){e.preventDefault();window.abrirFama()}});
})();
window.pedirFama=()=>{try{RM.fama()}catch(e){}};

/* ===== HUD enxuto: menu ☰ e lobby limpo ===== */
(()=>{
const s=document.createElement('style'),t=n=>'top:calc(env(safe-area-inset-top,0px) + '+n+'px)!important';
const pos=(q,r,n)=>q+'{position:fixed!important;left:auto!important;bottom:auto!important;right:calc(env(safe-area-inset-right,0px) + '+r+'px)!important;'+t(n)+';margin:0!important}';
s.textContent=pos('#hmb',14,10)+pos('#chb',70,10)+pos('#mb',14,64)+pos('#prb',14,118)+pos('#hb',14,172)+pos('#ttb',14,226)+pos('.mis-b',14,280)
+'#hmb{z-index:6;width:46px;height:46px;border-radius:13px;border:2px solid var(--hborda);background:var(--hbg);color:#ffe9b0;font-size:22px;cursor:pointer}#hmb[hidden]{display:none}'
+'body:not(.hud-aberto) :is(#mb,#prb,#hb,#ttb,.mis-b){display:none!important}'
+'body.no-lob #hud :is(#lv,#hh){display:none}body.no-lob #hnm{align-self:center}'
+'@media(pointer:coarse){#hud #lv{display:none}}';
document.head.appendChild(s);
const b=document.createElement('button');b.id='hmb';b.type='button';b.textContent='☰';b.setAttribute('aria-label','Mais opções');document.body.appendChild(b);
b.onclick=()=>{b.blur();document.body.classList.toggle('hud-aberto')};
document.addEventListener('click',e=>{if(e.target!==b)document.body.classList.remove('hud-aberto')});
setInterval(()=>{try{const m=document.getElementById('menu'),c=document.getElementById('cp');
 b.hidden=!m.hidden||!!(c&&c.getClientRects().length);
 document.body.classList.toggle('no-lob',lvl<0)}catch(e){}},300);
})();

/* ===== ícones: mão e baladeira ===== */
(()=>{
const svg=d=>'<svg viewBox="0 0 48 48" width="44" height="44" style="pointer-events:none;display:block;margin:auto;flex:none" stroke="#2a1511" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'+d+'</svg>';
const mao='<path fill="#ffcf9e" d="M14 27V13a3 3 0 0 1 6 0v9V9a3 3 0 0 1 6 0v13V11a3 3 0 0 1 6 0v12v-7a3 3 0 0 1 6 0v14c0 8-5 14-13 14-6 0-9-3-12-8l-6-9c-2-3 2-6 4-4z"/><path fill="#ffd23f" d="M17 40h17v5H17z"/>';
const balad='<path fill="none" stroke-width="9" d="M24 44V30M12 12q0 17 12 18q12-1 12-18"/><path fill="none" stroke="#c98a4b" stroke-width="4.5" d="M24 44V30M12 12q0 17 12 18q12-1 12-18"/><path fill="none" stroke="#e0334c" stroke-width="3" d="M12 12L22 21M36 12L26 21"/><ellipse fill="#b9c0cc" cx="24" cy="20" rx="6.5" ry="5"/>';
for(const [id,d] of [['bg',mao],['bf',balad]]){const b=document.getElementById(id);if(b){b.style.padding="0";b.innerHTML=svg(d)}}
})();

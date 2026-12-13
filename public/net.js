// Substitui a sala do Claude por uma conexão com o nosso servidor
(() => {
  const base = { join: async nome => {
    let ws, id = null, lista = [], estado = {}, fechou = false, aoMudar = () => {}, aoLargar = () => {};
    const enviar = m => ws.readyState === 1 && ws.send(JSON.stringify(m));
    const conectar = () => {
      ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
      ws.onopen = () => { enviar({ t: 'join', room: nome }); enviar({ t: 'pres', data: estado }); };
      ws.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.t === 'oi') id = m.id;
        if (m.t === 'peers') { lista = m.lista; aoMudar(); }
        if (m.t === 'start') aoLargar(m.r, m.n);
      };
      ws.onclose = () => { lista = []; if (!fechou) setTimeout(conectar, 2000); };
    };
    conectar();
    return {
      presence: d => { Object.assign(estado, d); enviar({ t: 'pres', data: d }); },
      peers: () => lista.map(([p, pres]) => ({ peer: p, isMe: p === id, sameTab: p === id, presence: pres })),
      onPeers: f => { aoMudar = f; return () => { aoMudar = () => {}; }; },
      onStart: f => { aoLargar = f; },
      start: n => enviar({ t: 'start', n }),
      leave: async () => { fechou = true; ws.close(); }
    };
  } };
  window.claude = { use: async nome => nome === 'room' ? base : null };
})();

// Etapa 1: salas e largada controladas pelo servidor
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const MIN = 5;                 // jogadores para largar (igual ao jogo)
const MAX_SALA = 30;
const CONTAGEM = 3600;         // ms de contagem regressiva do jogo
const TEMPO_MINIMO = 8000;     // chegada mais rápida que isso é recusada
const MAPAS = [1, 2, 3, 4, 5, 6, 98, 99, 100];
const FILES = { '/': ['index.html', 'text/html'], '/net.js': ['net.js', 'text/javascript'] };

const server = http.createServer((req, res) => {
  const f = FILES[req.url.split('?')[0]];
  if (!f) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': f[1] + '; charset=utf-8' });
  fs.createReadStream(path.join(__dirname, 'public', f[0])).pipe(res);
});

const salas = new Map();       // nome -> Map(id -> jogador)
let seq = 0, ultimaLargada = 0;
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });
const enviar = (p, msg) => p.ws.readyState === 1 && p.ws.send(JSON.stringify(msg));
const livres = sala => [...sala.values()].filter(p => p.pres.nm && !p.corrida).sort((a, b) => a.entrou - b.entrou);

function largar(sala, quem, mapa) {
  if (!MAPAS.includes(mapa) || quem.corrida) return;
  const fila = livres(sala), i = fila.indexOf(quem), ini = Math.floor(i / MIN) * MIN;
  const grupo = i < 0 ? [] : fila.slice(ini, ini + MIN);
  if (grupo.length < MIN) return enviar(quem, { t: 'aviso', msg: 'Ainda não há 5 jogadores livres.' });
  const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
  for (const p of grupo) { p.corrida = { r, inicio: Date.now() + CONTAGEM }; enviar(p, { t: 'start', r, n: mapa }); }
}

function presenca(p, dados) {
  for (const [k, v] of Object.entries(dados)) {
    if (k === 'go' || k === '__proto__') continue;      // só o servidor dá largada
    if (k === 'r' && !v) p.corrida = null;
    if (k === 'r' && v && (!p.corrida || v !== p.corrida.r)) continue;
    if (k === 'fin' && v) {
      const t = p.corrida ? Date.now() - p.corrida.inicio : 0;
      if (!p.corrida || v.r !== p.corrida.r || t < TEMPO_MINIMO) continue;
      if (!p.pres.fin || p.pres.fin.r !== v.r) p.pres.fin = { r: v.r, t }; // tempo medido aqui
      continue;
    }
    p.pres[k] = v;
  }
}

wss.on('connection', ws => {
  const p = { id: 'p' + (++seq), ws, pres: {}, entrou: Date.now(), corrida: null };
  let nome = null, janela = Date.now(), n = 0;
  ws.on('error', () => {});
  ws.on('message', raw => {
    if (Date.now() - janela > 1000) { janela = Date.now(); n = 0; }
    if (++n > 60) return;                                // limite de mensagens por segundo
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'join' && !nome && typeof m.room === 'string' && /^[\w-]{1,40}$/.test(m.room)) {
      const sala = salas.get(m.room) || new Map();
      if (sala.size >= MAX_SALA) return ws.close();
      nome = m.room; salas.set(nome, sala.set(p.id, p));
      enviar(p, { t: 'oi', id: p.id });
    } else if (nome && m.t === 'pres' && m.data && typeof m.data === 'object') presenca(p, m.data);
    else if (nome && m.t === 'start') largar(salas.get(nome), p, m.n);
    else return;
    salas.get(nome).sujo = true;
  });
  ws.on('close', () => {
    const sala = salas.get(nome);
    if (!sala) return;
    sala.delete(p.id); sala.sujo = true;
    if (!sala.size) salas.delete(nome);
  });
});

setInterval(() => {            // 15 atualizações por segundo, só quando algo muda
  for (const sala of salas.values()) {
    if (!sala.sujo) continue;
    sala.sujo = false;
    const lista = [...sala.values()].map(p => [p.id, p.pres]);
    for (const p of sala.values()) enviar(p, { t: 'peers', lista });
  }
}, 66);

server.listen(PORT, () => console.log('Jogo em http://localhost:' + PORT));

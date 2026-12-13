// Etapas 1 e 2: salas, largada e admin controlados pelo servidor
const crypto = require('crypto');
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const mov = require('./movimento.js');
const CHEGADA_JUNGLE = 11140;       // x da chegada do Jungle Roll

const PORT = process.env.PORT || 3000;
const MIN = 5;                 // jogadores para largar (igual ao jogo)
const MAX_SALA = 30;
const CONTAGEM = 3600;         // ms de contagem regressiva do jogo
const TEMPO_MINIMO = 8000;     // chegada mais rápida que isso é recusada
const MAPAS = [1, 2, 3, 4, 5, 6, 98, 99, 100];
const TIPOS = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
// só estes arquivos podem ser baixados
const FILES = Object.fromEntries(['index.html', 'a/1.css', 'a/2.css', 'a/3.js', 'a/4.js', 'a/5.js', 'a/6.js', 'a/7.js', 'a/8.js']
  .map(f => [f === 'index.html' ? '/' : '/' + f, [f, TIPOS[f.split('.').pop()]]]));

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
  for (const p of grupo) { p.corrida = { r, inicio: Date.now() + CONTAGEM, mapa, mov: mov.novo(Date.now()) }; enviar(p, { t: 'start', r, n: mapa }); }
}

// ===== admin: a senha só existe na variável de ambiente ADMIN_PASSWORD =====
const SENHA = process.env.ADMIN_PASSWORD || '';
const resumo = t => crypto.createHash('sha256').update(t).digest();
let erros = [];                // horários das senhas erradas (limite global)

function admin(sala, p, m) {
  if (m.t === 'login') {
    erros = erros.filter(t => Date.now() - t < 10 * 60000);
    if (SENHA.length < 10) return enviar(p, { t: 'aviso', msg: 'Admin desligado: defina ADMIN_PASSWORD com 10 ou mais caracteres.' });
    if (erros.length >= 10) return enviar(p, { t: 'aviso', msg: 'Muitas tentativas. Espere 10 minutos.' });
    if (typeof m.senha !== 'string' || !crypto.timingSafeEqual(resumo(m.senha), resumo(SENHA))) {
      erros.push(Date.now()); return enviar(p, { t: 'aviso', msg: 'Senha errada.' });
    }
    p.admin = true; return enviar(p, { t: 'admin' });
  }
  if (!p.admin) return;        // todo comando é conferido aqui
  if (m.t === 'expulsar') {
    const alvo = sala.get(m.id);
    if (alvo && alvo !== p) alvo.ws.close(4001, 'expulso');
  } else if (m.t === 'anunciar' && typeof m.msg === 'string') {
    for (const q of sala.values()) enviar(q, { t: 'aviso', msg: '📢 ' + m.msg.slice(0, 100) });
  } else if (m.t === 'forcar' && MAPAS.includes(m.n)) {   // larga com quem estiver livre
    const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
    for (const q of livres(sala)) { q.corrida = { r, inicio: Date.now() + CONTAGEM, mapa: m.n, mov: mov.novo(Date.now()) }; enviar(q, { t: 'start', r, n: m.n }); }
  }
}

function presenca(p, dados) {
  for (const [k, v] of Object.entries(dados)) {
    if (k === 'go' || k === '__proto__') continue;      // só o servidor dá largada
    if (k === 'r' && !v) p.corrida = null;
    if (k === 'r' && v && (!p.corrida || v !== p.corrida.r)) continue;
    if (k === 'p' && v && p.corrida && Date.now() >= p.corrida.inicio) mov.avancar(p.corrida.mov, v, Date.now());
    if (k === 'fin' && v) {
      const t = p.corrida ? Date.now() - p.corrida.inicio : 0;
      if (!p.corrida || v.r !== p.corrida.r || t < TEMPO_MINIMO) continue;
      if (p.corrida.mapa === 100 && p.corrida.mov.x < CHEGADA_JUNGLE - 200) {
        enviar(p, { t: 'aviso', msg: 'Chegada recusada pelo servidor.' }); continue;
      }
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
    else if (nome && ['login', 'expulsar', 'anunciar', 'forcar'].includes(m.t)) admin(salas.get(nome), p, m);
    else return;
    if (!salas.has(nome)) return;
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

// Etapas 1 e 2: salas, largada e admin controlados pelo servidor
const crypto = require('crypto');
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const mov = require('./movimento.js');
const CHEGADA_JUNGLE = 11140;       // x da chegada do Pântano do Jacaré

const PORT = process.env.PORT || 3000;
const GRUPO = 5;               // tamanho de cada corrida
// ===== configuração global (vale para todas as salas; salva em config.json) =====
const IDS_LOOKS = ['aventureiro', 'guerreiro', 'cavaleiro', 'moletom', 'ruinas', 'arqueiro', 'monstros', 'noturno'].flatMap(n => [n, n + '-f']);
const ARQ = path.join(__dirname, 'config.json');
const config = { minimo: 5, recurso: { 98: 'normal', 100: 'normal' }, looks: Object.fromEntries(IDS_LOOKS.map(id => [id, { on: true, tipo: 'lendaria', preco: 100 }])) };
try { const c = JSON.parse(fs.readFileSync(ARQ, 'utf8'));
  if (c.minimo >= 1 && c.minimo <= 5) config.minimo = c.minimo;
  Object.assign(config.recurso, c.recurso || {});
  for (const id of IDS_LOOKS) if (c.looks && c.looks[id]) Object.assign(config.looks[id], c.looks[id]);
} catch (e) {}
const salvarConfig = () => { try { fs.writeFileSync(ARQ, JSON.stringify(config)); } catch (e) {} };
const MIN = () => config.minimo;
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
const livres = sala => [...sala.values()].filter(p => p.pres.nm && !p.corrida && !p.invisivel).sort((a, b) => a.entrou - b.entrou);

const PORTAIS = [98, 100];     // Floresta Amazônica e Pântano do Jacaré
// mapa -> aviso do admin; vale para TODAS as salas.
// O mapa 2 (Pântano do Jacaré, 100) começa SEMPRE fechado; o admin abre quando quiser.
const fechados = new Map((process.env.PORTAIS_FECHADOS ?? '100').split(',').map(Number)
  .filter(n => n === 98 || n === 100)
  .map(n => [n, '🔒 Portal ' + (n === 98 ? 'Floresta Amazônica' : 'Pântano do Jacaré') + ' fechado.']));
const estadoConfig = () => ({ t: 'config', ...config });
const estadoPortais = () => ({ t: 'portais', fechados: [...fechados.keys()] });
const paraTodos = msg => { for (const sala of salas.values()) for (const q of sala.values()) enviar(q, msg); };

function largar(sala, quem, mapa) {
  if (!MAPAS.includes(mapa) || quem.corrida) return;
  if (fechados.has(mapa)) return enviar(quem, { t: 'aviso', msg: '🔒 Este portal está fechado.' });
  const fila = livres(sala), i = fila.indexOf(quem), ini = Math.floor(i / GRUPO) * GRUPO;
  const grupo = i < 0 ? [] : fila.slice(ini, ini + GRUPO);
  if (grupo.length < MIN()) return enviar(quem, { t: 'aviso', msg: 'Ainda não há ' + MIN() + ' jogador(es) livres.' });
  const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
  for (const p of grupo) { p.corrida = { r, inicio: Date.now() + CONTAGEM, mapa, mov: mov.novo(Date.now()) }; enviar(p, { t: 'start', r, n: mapa }); }
}

// ===== banimento (memória do servidor; vale para todas as salas) =====
const banidos = new Map();     // número -> { nome, ip, token }
let numBan = 0;
const estaBanido = p => [...banidos.values()].some(b => (b.ip && b.ip === p.ip) || (b.token && b.token === p.token));
const estadoAdmin = p => enviar(p, { t: 'estado', invisivel: !!p.invisivel, banidos: [...banidos].map(([id, b]) => ({ id, nome: b.nome })) });
const avisarAdmins = () => { for (const sala of salas.values()) for (const q of sala.values()) if (q.admin) estadoAdmin(q); };

// tira da sala na hora, avisa o jogador e só então fecha a conexão
const expulsos = new Map();    // navegador -> quando pode voltar
const BLOQUEIO = 5 * 60000;
function tirar(p, motivo) {
  p.fora = true;
  enviar(p, { t: 'fora', motivo });
  for (const sala of salas.values()) if (sala.delete(p.id)) sala.sujo = true;
  p.ws.close(motivo === 'banido' ? 4002 : 4001, motivo);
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
    p.admin = true; enviar(p, { t: 'admin' }); return estadoAdmin(p);
  }
  if (!p.admin) return;        // todo comando é conferido aqui
  if (m.t === 'expulsar') {
    const alvo = sala.get(m.id);
    if (!alvo || alvo === p) return enviar(p, { t: 'aviso', msg: 'Esse jogador já saiu.' });
    if (alvo.token && alvo.token !== p.token) expulsos.set(alvo.token, Date.now() + BLOQUEIO);
    tirar(alvo, 'expulso');
    enviar(p, { t: 'aviso', msg: (alvo.pres.nm || 'Jogador') + ' foi expulso.' });
  } else if (m.t === 'banir') {
    const alvo = sala.get(m.id);
    if (!alvo || alvo === p || alvo.admin) return;
    // na mesma rede do admin, bane só o navegador, para não travar o próprio admin
    banidos.set(++numBan, { nome: String(alvo.pres.nm || alvo.id).slice(0, 30), ip: alvo.ip === p.ip ? '' : alvo.ip, token: alvo.token });
    for (const s of salas.values()) for (const q of s.values()) if (!q.admin && estaBanido(q)) tirar(q, 'banido');
    avisarAdmins();
  } else if (m.t === 'desbanir') {
    banidos.delete(m.id); avisarAdmins();
  } else if (m.t === 'invisivel') {
    p.invisivel = !!m.on; estadoAdmin(p);
  } else if (m.t === 'anunciar' && typeof m.msg === 'string') {
    for (const q of sala.values()) enviar(q, { t: 'aviso', msg: '📢 ' + m.msg.slice(0, 100) });
  } else if (m.t === 'cfg' && m.c && typeof m.c === 'object') {      // ajustes gerais (todas as salas)
    const c = m.c;
    if (Number.isInteger(c.minimo) && c.minimo >= 1 && c.minimo <= 5) config.minimo = c.minimo;
    if (PORTAIS.includes(c.portal) && ['normal', 'evento'].includes(c.recurso)) config.recurso[c.portal] = c.recurso;
    if (IDS_LOOKS.includes(c.look) && c.dados) {
      const d = config.looks[c.look];
      if (typeof c.dados.on === 'boolean') d.on = c.dados.on;
      if (['normal', 'lendaria'].includes(c.dados.tipo)) d.tipo = c.dados.tipo;
      if (Number.isInteger(c.dados.preco) && c.dados.preco >= 0 && c.dados.preco <= 99999) d.preco = c.dados.preco;
    }
    salvarConfig(); paraTodos(estadoConfig());
  } else if (m.t === 'portal' && PORTAIS.includes(m.n)) {
    const nomePortal = m.n === 98 ? 'Floresta Amazônica' : 'Pântano do Jacaré';
    const texto = typeof m.msg === 'string' ? m.msg.trim().slice(0, 100) : '';
    const aviso = (m.fechar ? '🔒 ' : '🔓 ') + (texto || 'Portal ' + nomePortal + (m.fechar ? ' fechado.' : ' aberto.'));
    if (m.fechar) fechados.set(m.n, aviso); else fechados.delete(m.n);
    paraTodos(estadoPortais());
    paraTodos({ t: 'aviso', msg: aviso });
  } else if (m.t === 'forcar' && MAPAS.includes(m.n)) {   // larga com quem estiver livre, mesmo com o portal fechado
    const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
    const grupo = livres(sala); if (!grupo.includes(p) && !p.corrida) grupo.push(p);   // o admin sempre entra, até invisível
    if (!grupo.length) return enviar(p, { t: 'aviso', msg: 'Ninguém livre na sala para largar.' });
    for (const q of grupo) { q.corrida = { r, inicio: Date.now() + CONTAGEM, mapa: m.n, mov: mov.novo(Date.now()) }; enviar(q, { t: 'start', r, n: m.n }); }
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

wss.on('connection', (ws, req) => {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const p = { id: 'p' + (++seq), ws, ip, token: '', pres: {}, entrou: Date.now(), corrida: null };
  let nome = null, janela = Date.now(), n = 0;
  ws.vivo = true; ws.on('pong', () => { ws.vivo = true; });
  ws.on('error', () => {});
  ws.on('message', raw => {
    if (Date.now() - janela > 1000) { janela = Date.now(); n = 0; }
    if (p.fora || ++n > 60) return;                                // limite de mensagens por segundo
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'join' && !nome && typeof m.room === 'string' && /^[\w-]{1,40}$/.test(m.room)) {
      p.token = typeof m.token === 'string' ? m.token.slice(0, 40) : '';
      if (estaBanido(p)) return tirar(p, 'banido');
      if (expulsos.get(p.token) > Date.now()) return tirar(p, 'expulso');
      // a mesma página reconectando: apaga a conexão velha para não virar um "clone"
      p.pagina = typeof m.pagina === 'string' ? m.pagina.slice(0, 40) : '';
      if (p.pagina) for (const s of salas.values()) for (const q of s.values())
        if (q.pagina === p.pagina) { s.delete(q.id); s.sujo = true; q.fora = true; q.ws.terminate(); }
      const sala = salas.get(m.room) || new Map();
      if (sala.size >= MAX_SALA) return ws.close();
      nome = m.room; salas.set(nome, sala.set(p.id, p));
      enviar(p, { t: 'oi', id: p.id });
      enviar(p, estadoPortais());
      enviar(p, estadoConfig());
      for (const msg of fechados.values()) enviar(p, { t: 'aviso', msg }); // quem entra depois também vê
    } else if (nome && m.t === 'pres' && m.data && typeof m.data === 'object') presenca(p, m.data);
    else if (nome && m.t === 'start') largar(salas.get(nome), p, m.n);
    else if (nome && ['login', 'expulsar', 'anunciar', 'forcar', 'portal', 'banir', 'desbanir', 'invisivel', 'cfg'].includes(m.t)) admin(salas.get(nome), p, m);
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

// derruba conexões mortas (celular que perdeu a rede, aba travada)
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.vivo) { ws.terminate(); continue; } ws.vivo = false; ws.ping(); }
}, +process.env.PING_MS || 15000);

setInterval(() => {            // 15 atualizações por segundo, só quando algo muda
  for (const sala of salas.values()) {
    if (!sala.sujo) continue;
    sala.sujo = false;
    // admin invisível só aparece na lista dele mesmo
    for (const p of sala.values())
      enviar(p, { t: 'peers', lista: [...sala.values()].filter(q => !q.invisivel || q === p).map(q => [q.id, q.pres]) });
  }
}, 66);

server.listen(PORT, () => console.log('Jogo em http://localhost:' + PORT));

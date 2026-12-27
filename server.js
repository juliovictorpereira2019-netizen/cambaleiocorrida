// Etapas 1 e 2: salas, largada e admin controlados pelo servidor
const crypto = require('crypto');
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const mov = require('./movimento.js');
const CHEGADA_JUNGLE = 11140;       // x da chegada do Pântano do Jacaré

const PORT = process.env.PORT || 3000;
const GRUPO = 5;               // tamanho de cada corrida
// ===== configuração global (vale para todas as salas; salva em config.json) =====
const IDS_LOOKS = ['aventureiro', 'guerreiro', 'cavaleiro', 'moletom', 'ruinas', 'arqueiro', 'monstros', 'noturno', 'viking', 'jacare', 'onca', 'rena'].flatMap(n => [n, n + '-f']);
// montarias (só visuais): compradas com moedas de evento; o preço pode ser mudado em config.json
const PRECOS_MONTARIA = { 'montaria-formiga-fogo': 200, 'montaria-formiga-azul': 200, 'montaria-urso': 250, 'montaria-pastor': 250, 'montaria-asno': 250, 'montaria-rinoceronte': 300, 'montaria-cavalo-batalha': 350, 'montaria-alpaca': 300, 'montaria-tigre': 400, 'montaria-alce': 300, 'montaria-disco': 150, 'montaria-nuvem': 200, 'montaria-tapete': 300 };
const IDS_MONTARIAS = Object.keys(PRECOS_MONTARIA);
const missoes = require('./missoes');
const fama = require('./fama');
const carteira = require('./carteira');
const ARQ = path.join(__dirname, 'config.json');
const TITULOS_PADRAO = [{"id":"estreante","nome":"Estreante","icone":"🌱","tipo":"vitorias","meta":1,"raridade":"comum","desc":"Cruzou a chegada em primeiro pela primeira vez.","on":true},{"id":"veloz","nome":"Pé de Vento","icone":"💨","tipo":"vitorias","meta":5,"raridade":"raro","desc":"Já sabe o caminho do pódio.","on":true},{"id":"campeao","nome":"Campeão","icone":"🏆","tipo":"vitorias","meta":15,"raridade":"epico","desc":"Os rivais já decoraram as suas costas.","on":true},{"id":"lenda","nome":"Lenda da Pista","icone":"👑","tipo":"vitorias","meta":50,"raridade":"lendario","desc":"Ninguém cambaleia tão rápido.","on":true},{"id":"tropecao","nome":"Tropeção","icone":"🤕","tipo":"mortes","meta":10,"raridade":"comum","desc":"Todo mundo cai. Você cai com estilo.","on":true},{"id":"gato","nome":"Sete Vidas","icone":"🐱","tipo":"mortes","meta":50,"raridade":"raro","desc":"Caiu, levantou, caiu de novo.","on":true},{"id":"tombos","nome":"Rei dos Tombos","icone":"💫","tipo":"mortes","meta":150,"raridade":"epico","desc":"O chão já te chama pelo nome.","on":true},{"id":"fenix","nome":"Fênix","icone":"🔥","tipo":"mortes","meta":500,"raridade":"lendario","desc":"Quinhentas quedas e nenhuma desistência.","on":true}];
// só entra título com todos os campos válidos; o resto é descartado
function limparTitulos(lista) {
  const ids = new Set(), txt = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
  return lista.slice(0, 20).map(t => t && typeof t === 'object' ? { id: txt(t.id, 24), nome: txt(t.nome, 24), icone: txt(t.icone, 4), tipo: t.tipo, meta: t.meta, raridade: t.raridade, desc: txt(t.desc, 100), on: t.on !== false } : null)
    .filter(t => t && /^[\w-]+$/.test(t.id) && !ids.has(t.id) && ids.add(t.id) && t.nome && ['vitorias', 'mortes', 'corridas'].includes(t.tipo)
      && Number.isInteger(t.meta) && t.meta >= 1 && t.meta <= 1000000 && ['comum', 'raro', 'epico', 'lendario'].includes(t.raridade));
}
const config = { rc: true, natal: true, titulos: TITULOS_PADRAO, minimo: 5, recurso: { 98: 'normal', 100: 'normal' }, montarias: Object.fromEntries(IDS_MONTARIAS.map(id => [id, { on: true, preco: PRECOS_MONTARIA[id] }])), looks: Object.fromEntries(IDS_LOOKS.map(id => [id, { on: /^(aventureiro|guerreiro|cavaleiro|moletom|viking|jacare|onca|rena)/.test(id), tipo: 'lendaria', preco: 100 }])) };
try { const c = JSON.parse(fs.readFileSync(ARQ, 'utf8'));
  if (c.minimo >= 1 && c.minimo <= 5) config.minimo = c.minimo;
  Object.assign(config.recurso, c.recurso || {});
  if (typeof c.natal === 'boolean') config.natal = c.natal;
  if (typeof c.rc === 'boolean') config.rc = c.rc;
  if (Array.isArray(c.titulos)) config.titulos = limparTitulos(c.titulos);
  for (const id of IDS_LOOKS) if (c.looks && c.looks[id]) Object.assign(config.looks[id], c.looks[id]);
  for (const id of IDS_MONTARIAS) { const m = c.montarias && c.montarias[id]; if (m && typeof m.on === 'boolean') config.montarias[id].on = m.on; if (m && Number.isInteger(m.preco) && m.preco >= 0 && m.preco <= 99999) config.montarias[id].preco = m.preco; }
} catch (e) {}
const salvarConfig = () => { try { fs.writeFileSync(ARQ, JSON.stringify(config)); } catch (e) {} };
const MIN = () => config.minimo;
const MAX_SALA = 30;
const CONTAGEM = 3600;         // ms de contagem regressiva do jogo
const TEMPO_MINIMO = 8000;     // chegada mais rápida que isso é recusada
const MAPAS = [1, 2, 3, 4, 5, 6, 98, 99, 100, 101];
const TIPOS = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
// só estes arquivos podem ser baixados
const FILES = Object.fromEntries(['index.html', 'a/1.css', 'a/2.css', 'a/3.js', 'a/audio-lobby.js', 'a/4.js', 'a/floresta.js', 'a/pantano-percurso.js', 'a/9.js', 'a/5.js', 'a/6.js', 'a/7.js', 'a/8.js', 'a/construcao.js', 'a/dev.js', 'a/rc.js', 'a/pantano.js']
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
// A Floresta Amazônica (98) começa fechada; o admin abre. PORTAIS_FECHADOS muda esse padrão.
const fechados = new Map((process.env.PORTAIS_FECHADOS ?? '98').split(',').map(Number)
  .filter(n => n === 98 || n === 100)
  .map(n => [n, '🔒 Portal ' + (n === 98 ? 'Floresta Amazônica' : 'Pântano do Jacaré') + ' fechado.']));
const estadoConfig = () => ({ t: 'config', ...config, protegido: carteira.ativa });
const estadoPortais = () => ({ t: 'portais', fechados: [...fechados.keys()] });
const paraTodos = msg => { for (const sala of salas.values()) for (const q of sala.values()) enviar(q, msg); };

// Revezamento: só um dos dois portais fica aberto, e eles trocam a cada RODIZIO_MIN minutos (0 desliga).
// Segue o relógio, então reiniciar o servidor não zera a vez. O que o admin mudar vale até a próxima troca.
const RODIZIO_MS = Number(process.env.RODIZIO_MIN ?? 60) * 60000;
let vez = null;
function rodizio() {
  const agora = Math.floor(Date.now() / RODIZIO_MS);
  if (agora === vez) return;
  vez = agora;
  const [aberto, fechado] = agora % 2 ? [98, 100] : [100, 98];
  const nomeDe = n => n === 98 ? 'Floresta Amazônica' : 'Pântano do Jacaré';
  fechados.clear();
  fechados.set(fechado, '🔒 Portal ' + nomeDe(fechado) + ' fechado. Agora é a vez de: ' + nomeDe(aberto) + '.');
  paraTodos(estadoPortais());
  paraTodos({ t: 'aviso', msg: fechados.get(fechado) });
}
if (RODIZIO_MS > 0) { rodizio(); setInterval(rodizio, 1000).unref(); }

function largar(sala, quem, mapa) {
  if (!MAPAS.includes(mapa) || quem.corrida) return;
  if (fechados.has(mapa)) return enviar(quem, { t: 'aviso', msg: '🔒 Este portal está fechado.' });
  const fila = livres(sala), i = fila.indexOf(quem), ini = Math.floor(i / GRUPO) * GRUPO;
  const grupo = i < 0 ? [] : fila.slice(ini, ini + GRUPO);
  if (grupo.length < MIN()) return enviar(quem, { t: 'aviso', msg: 'Ainda não há ' + MIN() + ' jogador(es) livres.' });
  const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
  corridas.set(r, { chegadas: 0, jogadores: grupo.length });
  for (const p of grupo) { p.corrida = { r, inicio: Date.now() + CONTAGEM, mapa, mov: mov.novo(Date.now()) }; enviar(p, { t: 'start', r, n: mapa }); }
}

// ===== fila do multiplayer: só entra no mapa quem clicou em Multiplayer =====
let seqFila = 0;
const naFila = sala => livres(sala).filter(q => q.fila && !fechados.has(q.fila.n)).sort((a, b) => a.fila.em - b.fila.em);
// contagem de 5 s quando a sala completa; cancela se alguém sair
const pararConta = sala => { clearInterval(sala.tc); sala.tc = null; sala.conta = 0; };
// passados 30 s sem completar, bots preenchem as vagas
const ESPERA_BOTS = +process.env.ESPERA_BOTS || 30;
const pararBots = sala => { clearInterval(sala.tb); sala.tb = null; sala.falta = undefined; };
const pronta = sala => { const n = naFila(sala).length; return n >= MIN() || (n > 0 && sala.falta <= 0); };
function avisarFila(sala) {
  const fila = naFila(sala);
  if (!fila.length) pararBots(sala);
  else if (sala.falta === undefined) {
    sala.falta = ESPERA_BOTS;
    sala.tb = setInterval(() => { if (--sala.falta <= 0) clearInterval(sala.tb); avisarFila(sala); }, 1000);
  }
  if (!pronta(sala)) pararConta(sala);
  else if (!sala.tc) {
    sala.conta = 5;
    sala.tc = setInterval(() => {
      if (pronta(sala) && --sala.conta <= 0) { pararConta(sala); largarFila(sala); }
      avisarFila(sala);
    }, 1000);
  }
  for (const q of fila) enviar(q, { t: 'espera', n: fila[0].fila.n, min: MIN(), vagas: Math.max(GRUPO, MIN()), conta: sala.conta || 0, bots: fila.length < MIN() ? Math.max(0, sala.falta) : 0,
    lista: fila.map(x => ({ nm: String(x.pres.nm || 'Jogador'), eu: x === q, o: x.pres.o })) });
}
function sairFila(sala, p) {
  if (!p.fila) return;
  p.fila = null; enviar(p, { t: 'espera', lista: null }); avisarFila(sala);
}
function entrarFila(sala, p, mapa) {
  if (mapa === null) return sairFila(sala, p);
  if (!MAPAS.includes(mapa) || p.corrida) return;
  if (fechados.has(mapa)) return enviar(p, { t: 'aviso', msg: '🔒 Este portal está fechado.' });
  p.fila = { n: mapa, em: p.fila ? p.fila.em : ++seqFila };
  avisarFila(sala);
}
function largarFila(sala) {
  const fila = naFila(sala);
  const grupo = fila.slice(0, Math.max(GRUPO, MIN())), n = fila[0].fila.n;
  const r = ultimaLargada = Math.max(Date.now(), ultimaLargada + 1);
  corridas.set(r, { chegadas: 0, jogadores: grupo.length });
  for (const q of grupo) { q.fila = null; q.corrida = { r, inicio: Date.now() + CONTAGEM, mapa: n, mov: mov.novo(Date.now()) }; enviar(q, { t: 'start', r, n }); }
  pararBots(sala);
  const nomes = ['Zeca', 'Lola', 'Tico', 'Nina', 'Beto'];
  for (let i = 0; i < MIN() - grupo.length; i++)
    for (const q of grupo) enviar(q, { t: 'bot', r, id: 'f' + i, nm: nomes[i % 5], completa: true, x: null });
}
// quem sai antes de chegar é trocado por um bot na tela dos outros
function substituir(sala, p) {
  const k = p.corrida;
  if (!k || p.subst === k.r || (p.pres.fin && p.pres.fin.r === k.r)) return;
  p.subst = k.r;
  for (const q of sala.values()) if (q !== p && q.corrida && q.corrida.r === k.r)
    enviar(q, { t: 'bot', r: k.r, id: p.id, nm: p.pres.nm, o: p.pres.o, x: Array.isArray(p.pres.p) ? p.pres.p[1] : null });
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
    if (typeof c.natal === 'boolean') config.natal = c.natal;
    if (typeof c.rc === 'boolean') config.rc = c.rc;
    if (Array.isArray(c.titulos)) config.titulos = limparTitulos(c.titulos);
    if (c.titulosPadrao === true) config.titulos = TITULOS_PADRAO;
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
    corridas.set(r, { chegadas: 0, jogadores: grupo.filter(q => !q.invisivel).length });
    for (const q of grupo) { q.corrida = { r, inicio: Date.now() + CONTAGEM, mapa: m.n, mov: mov.novo(Date.now()) }; enviar(q, { t: 'start', r, n: m.n }); }
  }
}

// ===== carteira: valores que só o servidor muda =====
const corridas = new Map();     // número da largada -> { chegadas, jogadores }
function mandarCarteira(p, ack) {
  if (!carteira.ativa || !p.cart) return;
  fama.registrar(p.cart, p.pres);
  const token = carteira.selar(p.cart), { id, v, ...d } = p.cart;
  if (p.pres.nm) conferirPresenca(p);
  enviar(p, { t: 'carteira', token, d, ack: ack ?? p.ack });
}
function conferirPresenca(p) {   // o que os outros veem sai da carteira, não do navegador
  const c = p.cart, q = p.pres;
  q.pts = Math.max(0, c.pts); q.neg = c.pts < 0 ? 1 : 0; q.tw = c.w; q.td = c.d;
  const t = config.titulos.find(x => x.id === q.tl);
  if (q.tl && (!t || t.on === false || ({ vitorias: c.w, mortes: c.d, corridas: c.r })[t.tipo] < t.meta)) q.tl = '';
  const sala = [...salas.values()].find(s => s.get(p.id) === p); if (sala) sala.sujo = true;
}
// a corrida atual, ou a que acabou há poucos segundos (os últimos ganhos chegam logo depois)
const corridaDe = p => p.corrida || (p.ultima && Date.now() - p.ultima.saiu < 8000 ? p.ultima : null);
function ganho(p, m) {
  if (!carteira.ativa || !p.cart) return;
  const c = p.cart, k = corridaDe(p), comecou = k && Date.now() >= k.inicio;
  const pedir = v => Math.max(-100000, Math.min(100000, Math.trunc(Number(v)) || 0));
  const somar = (campo, valor, teto, usado) => {
    if (valor < 0) c[campo] = Math.max(0, c[campo] + valor);              // gastar ou perder sempre pode
    else if (valor > 0 && comecou) {                                     // ganhar só dentro de uma corrida
      const g = Math.min(valor, teto - (k[usado] || 0));
      k[usado] = (k[usado] || 0) + g; c[campo] += g;
    }
  };
  somar('coins', pedir(m.moedas), carteira.MAX_MOEDAS, 'moedas');
  if (k && config.recurso[k.mapa] === 'evento') somar('ev', Math.max(0, pedir(m.evento)), carteira.MAX_EVENTO, 'evento');
  if (comecou && m.mortes > 0) {                                          // no máximo 1 queda por segundo
    const n = Math.min(carteira.inteiro(m.mortes, 5), Math.floor((Date.now() - k.inicio) / 1000) - (k.mortes || 0), 200 - (k.mortes || 0));
    if (n > 0) { k.mortes = (k.mortes || 0) + n; c.d += n; }
  }
  if (m.bonus && k && k.chegou && !k.bonus) { k.bonus = true; c.pts++; }
  if (Number.isInteger(m.n)) p.ack = m.n;
  mandarCarteira(p);
}
function chegada(p) {
  const k = p.corrida;
  if (!carteira.ativa || !p.cart || k.chegou) return;
  k.chegou = true;
  const g = corridas.get(k.r) || { chegadas: 0, jogadores: 1 }, pos = g.chegadas++;
  p.cart.r++; p.cart.pts += [3, 2, 1][pos] || 0;
  missoes.chegada(p.cart, pos, g.jogadores);
  if (pos === 0 && g.jogadores >= carteira.VITORIA_MIN) p.cart.w++;
  mandarCarteira(p);
}
// kill = poder que acertou um rival real da mesma corrida (no máximo 1 a cada 3 s)
function contarKill(sala, p, a) {
  const k = p.corrida;
  if (!carteira.ativa || !p.cart || !k || !a || a.r !== k.r || a.b || a.to === p.id || Date.now() < k.inicio) return;
  const alvo = sala && sala.get(a.to);
  if (!alvo || !alvo.corrida || alvo.corrida.r !== k.r || !(a.i > (k.atk || 0)) || Date.now() - (k.killEm || 0) < 3000) return;
  k.atk = a.i; k.killEm = Date.now(); p.cart.k = (p.cart.k || 0) + 1;
  mandarCarteira(p);
}
function desistiu(p) {          // saiu no meio da corrida: perde pontos (uma vez só)
  const k = p.corrida, t = k ? Date.now() - k.inicio : 0;
  if (!carteira.ativa || !p.cart || !k || k.chegou || k.puniu || t > 5 * 60000) return;
  k.puniu = true; p.cart.pts = Math.max(-9999, p.cart.pts - (t >= 0 ? 2 : 1)); p.cart.x++;
  mandarCarteira(p);
}
function comprar(p, m) {
  if (!carteira.ativa || !p.cart) return;
  const look = IDS_LOOKS.includes(m.id) && config.looks[m.id];
  if (look && look.on && look.tipo === 'lendaria' && !p.cart.donos.includes(m.id)) {
    if (p.cart.ev < look.preco) enviar(p, { t: 'aviso', msg: 'Moedas de evento insuficientes.' });
    else { p.cart.ev -= look.preco; p.cart.donos.push(m.id); }
  }
  const mont = IDS_MONTARIAS.includes(m.id) && config.montarias[m.id];
  if (mont && mont.on && !p.cart.donos.includes(m.id)) {
    if (p.cart.ev < mont.preco) enviar(p, { t: 'aviso', msg: 'Moedas de evento insuficientes.' });
    else { p.cart.ev -= mont.preco; p.cart.donos.push(m.id); }
  }
  mandarCarteira(p);
}

function presenca(p, dados) {
  for (const [k, v] of Object.entries(dados)) {
    if (k === 'go' || k === '__proto__') continue;      // só o servidor dá largada
    if (k === 'mt') {                                  // montaria: só quem comprou aparece com ela
      p.pres.mt = (IDS_MONTARIAS.includes(v) && (!carteira.ativa || (p.cart && p.cart.donos.includes(v)))) ? v : '';
      continue;
    }
    if (k === 'r' && !v && p.corrida) { p.ultima = { ...p.corrida, saiu: Date.now() }; p.corrida = null; }
    if (k === 'r' && v && (!p.corrida || v !== p.corrida.r)) continue;
    if (k === 'p' && v && p.corrida && Date.now() >= p.corrida.inicio) mov.avancar(p.corrida.mov, v, Date.now());
    if (k === 'fin' && v) {
      const t = p.corrida ? Date.now() - p.corrida.inicio : 0;
      if (!p.corrida || v.r !== p.corrida.r || t < TEMPO_MINIMO) continue;
      if (p.corrida.mapa === 100 && p.corrida.mov.x < CHEGADA_JUNGLE - 200) {
        enviar(p, { t: 'aviso', msg: 'Chegada recusada pelo servidor.' }); continue;
      }
      if (!p.pres.fin || p.pres.fin.r !== v.r) p.pres.fin = { r: v.r, t }; // tempo medido aqui
      chegada(p);
      continue;
    }
    p.pres[k] = v;
  }
  if (carteira.ativa && p.cart) conferirPresenca(p);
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
      if ([...sala.values()].filter(q => !q.invisivel).length >= MAX_SALA) return ws.close();   // admin invisível não ocupa vaga
      nome = m.room; salas.set(nome, sala.set(p.id, p));
      enviar(p, { t: 'oi', id: p.id });
      enviar(p, estadoPortais());
      enviar(p, estadoConfig());
      for (const msg of fechados.values()) enviar(p, { t: 'aviso', msg }); // quem entra depois também vê
      if (carteira.ativa) { p.cart = carteira.abrir(m.carteira, m.antigo, IDS_LOOKS.concat(IDS_MONTARIAS)); mandarCarteira(p, 0); }
    } else if (nome && m.t === 'pres' && m.data && typeof m.data === 'object') {
      if (m.data.r === 0) { sairFila(salas.get(nome), p); substituir(salas.get(nome), p); }
      contarKill(salas.get(nome), p, m.data.atk);
      presenca(p, m.data);
    }
    else if (nome && m.t === 'fama') { fama.registrar(p.cart, p.pres); enviar(p, { t: 'fama', lista: fama.top(p.cart && p.cart.id) }); }
    else if (nome && m.t === 'fila') entrarFila(salas.get(nome), p, m.n);
    else if (nome && m.t === 'start') largar(salas.get(nome), p, m.n);
    else if (nome && m.t === 'ganho') ganho(p, m);
    else if (nome && m.t === 'saiu') desistiu(p);
    else if (nome && m.t === 'comprar') comprar(p, m);
    else if (nome && ['login', 'expulsar', 'anunciar', 'forcar', 'portal', 'banir', 'desbanir', 'invisivel', 'cfg'].includes(m.t)) admin(salas.get(nome), p, m);
    else if (nome && m.t === 'rc') { // Corrida RC: só repassa largada e posições dentro da sala
      const sala = salas.get(nome);
      if (!sala || (!config.rc && !p.admin)) return;
      if (m.go) { const turma = [...sala.values()].filter(q => !q.invisivel); const dados = turma.map(q => ({ nm: String((q.pres && q.pres.nm) || 'Jogador').slice(0, 16), o: (q.pres && q.pres.o) || null })); turma.forEach((q, vaga) => enviar(q, { t: 'rc', go: 1, vaga, turma: dados })); }
      else if (Array.isArray(m.pw) && m.pw.length === 5 && m.pw.every(Number.isFinite)) { // poder lançado
        for (const q of sala.values()) if (q !== p) enviar(q, { t: 'rc', id: p.id, pw: m.pw }); }
      else if (Array.isArray(m.s) && m.s.length === 8 && m.s.every(Number.isFinite))
        for (const q of sala.values()) if (q !== p) enviar(q, { t: 'rc', id: p.id, nm: String((p.pres && p.pres.nm) || 'Jogador').slice(0, 16), s: m.s });
      return;
    }
    else return;
    if (!salas.has(nome)) return;
    salas.get(nome).sujo = true;
  });
  ws.on('close', () => {
    const sala = salas.get(nome);
    if (!sala) return;
    substituir(sala, p);
    sala.delete(p.id); sala.sujo = true; if (p.fila) avisarFila(sala);
    if (!sala.size) salas.delete(nome);
  });
});

// derruba conexões mortas (celular que perdeu a rede, aba travada)
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.vivo) { ws.terminate(); continue; } ws.vivo = false; ws.ping(); }
}, +process.env.PING_MS || 15000);

setInterval(() => {            // 30 atualizações por segundo, só quando algo muda
  for (const sala of salas.values()) {
    if (!sala.sujo) continue;
    sala.sujo = false;
    // admin invisível só aparece na lista dele mesmo
    for (const p of sala.values())
      enviar(p, { t: 'peers', lista: [...sala.values()].filter(q => !q.invisivel || q === p).map(q => [q.id, q.pres]) });
  }
}, 33);

server.listen(PORT, () => console.log('Jogo em http://localhost:' + PORT));

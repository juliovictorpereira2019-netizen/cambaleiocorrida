const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const F = require('./public/fisica.js');

const FILES = { '/': ['index.html', 'text/html'], '/fisica.js': ['fisica.js', 'text/javascript'] };
const server = http.createServer((req, res) => {
  const f = FILES[req.url.split('?')[0]];
  if (!f) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': f[1] + '; charset=utf-8' });
  fs.createReadStream(path.join(__dirname, 'public', f[0])).pipe(res);
});

const jogadores = new Map(); let seq = 0;
new WebSocketServer({ server, path: '/ws', maxPayload: 256 }).on('connection', ws => {
  if (jogadores.size >= 10) return ws.close();
  const p = { id: ++seq, ws, s: F.novo(), fila: [], ultimo: 0, credito: 0 };
  jogadores.set(p.id, p);
  ws.send(JSON.stringify({ t: 'oi', id: p.id }));
  ws.on('error', () => {});
  ws.on('message', raw => {            // o navegador só manda botões, nunca posição
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m && Number.isInteger(m.n) && p.fila.length < 60) p.fila.push({ n: m.n, e: !!m.e, d: !!m.d, p: !!m.p });
  });
  ws.on('close', () => jogadores.delete(p.id));
});

const QUADRO = 1000 / 60; let antes = performance.now(), sobra = 0, k = 0;
setInterval(() => {
  const agora = performance.now(); sobra = Math.min(250, sobra + agora - antes); antes = agora;
  for (; sobra >= QUADRO; sobra -= QUADRO) {
    for (const p of jogadores.values()) {
      // no máximo 60 comandos por segundo, com pequena folga para atraso da rede
      p.credito = Math.min(10, p.credito + 1);
      for (let q = 0; q < 3 && p.fila.length && p.credito >= 1; q++, p.credito--) {
        const i = p.fila.shift(); F.passo(p.s, i); p.ultimo = i.n;
      }
    }
    if (++k % 3 === 0) {               // 20 fotos por segundo
      const todos = [...jogadores.values()].map(p => [p.id, p.s]);
      for (const p of jogadores.values()) if (p.ws.readyState === 1) p.ws.send(JSON.stringify({ t: 'foto', todos, ultimo: p.ultimo }));
    }
  }
}, 8);
server.listen(process.env.PORT || 3000, () => console.log('Protótipo em http://localhost:' + (process.env.PORT || 3000)));

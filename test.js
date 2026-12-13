// teste: 5 jogadores entram, largada e chegada passam pelo servidor
process.env.PORT = 3999;
process.env.ADMIN_PASSWORD = 'senha-so-de-teste';
const WebSocket = require('ws'); require('./server.js');
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await espera(300);
  const js = [];
  for (let i = 0; i < 5; i++) {
    const ws = new WebSocket('ws://localhost:3999/ws'), j = { ws, largadas: [], lista: [] };
    ws.on('message', d => { const m = JSON.parse(d); if (m.t === 'start') j.largadas.push(m); if (m.t === 'peers') j.lista = m.lista; });
    await new Promise(r => ws.on('open', r));
    j.manda = m => ws.send(JSON.stringify(m));
    j.manda({ t: 'join', room: 'c-teste' }); j.manda({ t: 'pres', data: { nm: 'J' + i } }); js.push(j);
    await espera(20);
    if (i === 3) { js[0].manda({ t: 'start', n: 100 }); await espera(100); console.log('com 4, largou?', js[0].largadas.length > 0); }
  }
  js[0].manda({ t: 'start', n: 100 }); await espera(200);
  console.log('com 5, receberam largada:', js.filter(j => j.largadas.length === 1).length);
  const r = js[0].largadas[0].r;
  js[0].manda({ t: 'pres', data: { r, fin: { r, t: 1 }, go: { r: 9e15, n: 1 } } }); await espera(200);
  const eu = js[1].lista[0][1];
  console.log('chegada falsa aceita?', !!eu.fin, '| largada falsa aceita?', !!eu.go);
  js[1].manda({ t: 'expulsar', id: js[0].lista[2][0] }); await espera(200);
  console.log('expulsou sem ser admin?', js[2].ws.readyState !== 1);
  js[1].manda({ t: 'login', senha: 'errada' }); js[1].manda({ t: 'login', senha: 'senha-so-de-teste' });
  js[1].manda({ t: 'expulsar', id: js[1].lista[2][0] }); await espera(300);
  console.log('admin expulsou?', js[2].ws.readyState !== 1);
  js[0].manda({ t: 'pres', data: { r: 0 } }); js[1].manda({ t: 'pres', data: { r: 0 } });
  await espera(100); js[1].manda({ t: 'forcar', n: 100 }); await espera(200);
  console.log('largada forçada recebida?', js[0].largadas.length === 2);
  const mov = require('./movimento.js'), GOAL = 11140;
  let c = mov.novo(0), t = 0;
  for (let x = 200; x <= GOAL; x += 16) mov.avancar(c, [1, x], t += 66);
  console.log('corrida normal aceita?', c.x >= GOAL - 200);
  c = mov.novo(0); mov.avancar(c, [1, GOAL], 4000);
  console.log('teletransporte aceito?', c.x >= GOAL - 200);
  process.exit();
})();

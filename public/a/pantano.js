// Reforma do Pântano do Jacaré (mapa 100). Nada aqui afeta os outros mapas.
window.PGO = { g: 0 }; window.PF = () => fr - (PGO.g || fr);
// outros jogadores da corrida, com a posição que o jogo já desenha
const outros = fn => peersNow().forEach(q => { const g = !q.isMe && q.presence && q.presence.pant && q.presence.pant.r === raceId && ghosts[q.peer]; if (g && g.cur) fn(q.presence.pant, g.cur); });
(() => {
const INK = '#14180c', TORAS = [];   // a tora na corda saiu: ali agora ficam os troncos de mola
const REGIOES = [[520,'Entrada do pântano','#9fd66a'],[1400,'Primeira travessia','#7fd0c0'],[2650,'Lago dos jacarés','#d9c85a'],[4270,'Raízes e toras','#c99a5a'],[6150,'Floresta de cipós','#6fcf7a'],[7440,'Área das armadilhas','#ff8a4a'],[8600,'Travessia final','#8ab8ff'],[10000,'Reta final','#ffd23f']];
const elipse = (x, y, a, b, c, r) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y, a, b, r || 0, 0, 7); cx.fill(); };
const linha = (p, l, c) => { cx.strokeStyle = c; cx.lineWidth = l; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p[0], p[1]); cx.quadraticCurveTo(p[2], p[3], p[4], p[5]); cx.stroke(); };
const cada = (x0, passo, fn) => { for (let k = Math.floor(x0 / passo) - 1; k * passo < x0 + W / S + passo; k++) fn(k * passo + hs(k * 3.7) * passo * .4, k); };

// fundo: duas camadas de árvores retorcidas com raízes expostas, e uma palafita abandonada
window.PANT = { fundo(lay) {
  [[.3, 300, '#38513a', .7, .7], [.55, 430, '#1d2b18', 1, 1]].forEach(([f, passo, cor, al, z]) => lay(f, x0 => {
    cx.globalAlpha = al;
    cada(x0, passo, (x, k) => {
      const t = 120 + hs(k + 5) * 90, b = 440, v = Math.sin(fr * .012 + k) * 5;
      linha([x, b, x - 35 * z, (b + t) / 2, x + 12, t], 26 * z, cor);
      [-1, 1].forEach(d => { linha([x, b - 45, x + d * 24, b - 30, x + d * 58 * z, b + 12], 10 * z, cor); linha([x + 8, t + 40, x + d * 40, t + 30, x + d * 80 * z, t - 10], 9 * z, cor); elipse(x + d * 72 * z + v, t - 14, 52 * z, 25 * z, cor); });
      elipse(x + 12 + v, t - 26, 70 * z, 34 * z, cor);
      for (let i = -2; i <= 2; i++) linha([x + i * 30 + v, t - 6, x + i * 30 + v * 2, t + 30, x + i * 30 + v * 3, t + 55 + hs(k + i) * 45], 3, cor);
      if (f > .5 && k % 4 === 0) { cx.fillStyle = '#2c2418'; [20, 100].forEach(d => cx.fillRect(x + 130 + d, 370, 8, 80)); cx.fillRect(x + 145, 310, 105, 65); cx.beginPath(); cx.moveTo(x + 130, 312); cx.lineTo(x + 196, 270); cx.lineTo(x + 265, 318); cx.fill(); cx.fillStyle = 'rgba(255,190,80,' + (.5 + .15 * Math.sin(fr * .07 + k)) + ')'; cx.fillRect(x + 182, 328, 22, 22); }
    });
    cx.globalAlpha = 1;
  }));
} };

// toras penduradas: balançam e machucam; a sombra no chão avisa onde passam
const pos = o => { const a = Math.sin(PF() * .03 + o.f); return { x: o.x + Math.sin(a) * 205, y: 150 + Math.cos(a) * 205 }; };
const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl === 100) { if (raceSt !== 'go') PGO.g = 0; else if (!PGO.g) PGO.g = fr; }
  if (lvl !== 100 || raceSt !== 'go' || !R || st !== 'play') return;
  const p = R.t.position;
  TORAS.forEach(o => { const q = pos(o); if (Math.abs(p.x - q.x) < 30 && Math.abs(p.y - q.y) < 34) hurt('🪵 A tora te acertou!', 1); });
};

// frente: regiões, toras, plantas aquáticas, ondas e vaga-lumes (só perto da câmera)
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position, lo = p.x - W / S - 80, vis = x => x > lo && x < p.x + W / S + 80;
  cx.save();
  TORAS.filter(o => vis(o.x)).forEach(o => {
    const q = pos(o);
    elipse(q.x, 399, 26, 5, 'rgba(0,0,0,.4)');
    linha([o.x, -40, o.x, 60, o.x, 150], 9, '#4a3a22'); linha([o.x, 150, (o.x + q.x) / 2, (150 + q.y) / 2, q.x, q.y - 14], 5, '#8a7a3a');
    elipse(q.x, q.y, 28, 21, INK); elipse(q.x, q.y, 25, 18, '#8a5a2e'); elipse(q.x, q.y, 14, 10, '#c79355'); elipse(q.x, q.y, 6, 4, '#8a5a2e');
  });
  cada(lo, 130, (x, k) => {                       // taboas e folhas na água, à frente
    const v = Math.sin(fr * .03 + k) * 6 + (Math.abs(p.x - x) < 45 && p.y > 330 ? 12 : 0);
    for (let i = 0; i < 4; i++) linha([x + i * 8, 520, x + i * 8, 480, x + i * 13 - 18 + v, 446 + i * 5], 4, i % 2 ? '#3d6b25' : '#578a30');
    if (k % 2) elipse(x + 5 + v, 448, 5, 13, '#6b4320');
  });
  if (p.y > 420) for (let i = 0; i < 3; i++) { const u = (fr * .025 + i / 3) % 1; cx.strokeStyle = 'rgba(220,240,160,' + (1 - u) + ')'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(p.x, 440, 18 + u * 70, 3 + u * 10, 0, 0, 7); cx.stroke(); }
  cada(lo, 95, (x, k) => { const a = .5 + .5 * Math.sin(fr * .05 + k * 2), y = 180 + hs(k + 9) * 220 + Math.sin(fr * .02 + k) * 18; elipse(x, y, 9, 9, 'rgba(220,255,120,' + a * .18 + ')'); elipse(x, y, 2.5, 2.5, 'rgba(240,255,170,' + a + ')'); });
  REGIOES.forEach(([x, nome, cor]) => {
    if (!vis(x + 200)) return;
    cx.textAlign = 'center'; cx.font = '900 20px "Trebuchet MS",sans-serif'; cx.lineWidth = 5; cx.strokeStyle = INK; cx.fillStyle = cor;
    cx.strokeText(nome, x + 200, 90); cx.fillText(nome, x + 200, 90);
    const g = cx.createRadialGradient(x + 200, 300, 10, x + 200, 300, 420); g.addColorStop(0, cor + '22'); g.addColorStop(1, cor + '00'); cx.fillStyle = g; cx.fillRect(x - 220, -120, 840, 840);
  });
  cx.restore();
};
})();

// ===== parte 2: jacarés, ponte, plataformas, cipós, armadilhas, caverna e reta final =====
(() => {
const INK = '#14180c';
const el = (x, y, a, b, c, r) => { cx.fillStyle = c; cx.strokeStyle = INK; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(x, y, a, b, r || 0, 0, 7); cx.fill(); cx.stroke(); };
const tri = (a, b, c, cor) => { cx.fillStyle = cor; cx.beginPath(); cx.moveTo(...a); cx.lineTo(...b); cx.lineTo(...c); cx.fill(); };
const aviso = (x, y) => { if (fr % 20 < 12) { tri([x, y - 24], [x - 16, y + 4], [x + 16, y + 4], '#ffd23f'); cx.fillStyle = INK; cx.font = '900 18px sans-serif'; cx.textAlign = 'center'; cx.fillText('!', x, y); } };

// jacaré com cauda ondulando e boca articulada (mesmo tempo de ataque de antes)
jrCroc = function (x, y, i) {
  const at = jrC.on && jrC.gi === i, k = at ? fr - jrC.f0 : 0;
  let ox = x, oy = y, boca = .06 + .1 * Math.max(0, Math.sin(fr * .025 + i * 2)), d = 1;
  if (at) { ox = x + (jrC.tx - x) * Math.min(1, k / 16); d = jrC.tx < x ? -1 : 1; if (k >= 16) { const u = Math.min(1, (k - 16) / 16); oy = y - Math.sin(u * Math.PI) * 36; boca = k < 32 ? .75 * Math.sin(u * Math.PI * .5) + .06 : .02; } }
  cx.save(); cx.translate(ox, oy); cx.scale(d, 1);
  for (let s = 6; s >= 1; s--) { const tx = -30 - s * 13, ty = Math.sin(fr * (at ? .35 : .08) - s * .7 + i) * s * 1.3; el(tx, ty, 13, 11 - s * 1.3, '#4f7d2c'); tri([tx - 5, ty - 6], [tx, ty - 16 + s], [tx + 5, ty - 6], '#2f5219'); }
  el(-6, Math.sin(fr * .08 + i), 38, 15, '#5b8f31'); for (let s = -2; s <= 2; s++) tri([s * 11 - 11, -11], [s * 11 - 5, -22], [s * 11 + 1, -11], '#2f5219');
  [[1, '#a9c26a'], [-1, '#5b8f31']].forEach(([m, c]) => { cx.save(); cx.translate(24, 0); cx.rotate(m < 0 ? -boca : boca * .5); el(24, m * 4, 28, 6, c); for (let t = 12; t < 48; t += 9) tri([t, m * 1], [t + 3, -m * 5], [t + 6, m * 1], '#fff'); cx.restore(); });
  el(25, -12, 8, 8, '#5b8f31'); el(27, -13, 3, 4, at ? '#ff4d3a' : '#ffe14d');
  cx.restore();
};

// ponte quebrada (tábuas que balançam) e plataformas que inclinam
const PLAT = [{ x: 4815, w: 70, a: 0 }, { x: 4920, w: 70, a: 5 }, { x: 5025, w: 70, a: 0 }, { x: 3635, w: 90, g: .12 }];
let cips = [{ x: 5700, f: 0 }, { x: 5960, f: 3 }], preso = null, solta = 0, antes = false, corpos = [];
const _ld = load;
load = function (n) {
  _ld(n); corpos = []; preso = null;
  if (n !== 100) return;
  corpos = PLAT.map(o => { const b = Matter.Bodies.rectangle(o.x, 408, o.w, 16, { isStatic: true, friction: 1, frictionStatic: 3 }); b.label = 'pant'; Matter.Composite.add(world, b); return b; });
};
const ponta = o => { const a = .55 * Math.sin(PF() * .028 + o.f); return { x: o.x + Math.sin(a) * 270, y: 60 + Math.cos(a) * 270 }; };
const jato = () => { const k = PF() % 240; return { k, y: k > 180 ? 470 - Math.sin((k - 180) / 60 * Math.PI) * 140 : 480 }; };
const estal = i => { const k = (PF() + i * 70) % 210; return { k, x: jrCv.x0 + 230 + i * (jrCv.x1 - jrCv.x0 - 400) / 2, y: k > 160 ? 600 + (k - 160) * (k - 160) * .12 : 600 }; };

const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl !== 100 || !R) return;
  const p = R.t.position;
  corpos.forEach((b, i) => {
    const o = PLAT[i];
    if (o.a) Matter.Body.setPosition(b, { x: o.x, y: 408 + Math.sin(PF() * .05) * o.a });
    if (o.g) Matter.Body.setAngle(b, Math.sin(PF() * .025 + i) * o.g);
  });
  if (st !== 'play' || raceSt !== 'go') { preso = null; return; }
  const pulo = puloTecla(), apertou = pulo && !antes; antes = pulo;
  if (preso) {
    const q = ponta(preso); jrMove(q.x, q.y); ground = -99; air = 70;
    if (apertou) { const v = q.x - ponta0; jrVel(Math.max(5, v * 1.5 + 6), -10); preso = null; solta = fr + 30; SFX.play('kang'); }
    else ponta0 = q.x;
    return;
  }
  if (fr > solta && fr - ground > 4) for (const o of cips) { const q = ponta(o); if (Math.hypot(p.x - q.x, p.y - q.y) < 45) { preso = o; ponta0 = q.x; tm = '🌿 Agarrou o cipó! PULE para soltar.'; tt = 90; return; } }
  if (jrCv && jrInCave(p)) for (let i = 0; i < 3; i++) { const s = estal(i); if (s.k > 160 && Math.abs(p.x - s.x) < 22 && Math.abs(p.y - s.y - 20) < 34) hurt('🪨 Uma estalactite caiu em você!', 1); }
};
let ponta0 = 0;

const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position;
  cx.save(); cx.lineCap = 'round';
  corpos.forEach((b, i) => {
    const o = PLAT[i];
    cx.save(); cx.translate(b.position.x, b.position.y); cx.rotate(b.angle);
    for (let t = 0; t < 4; t++) { cx.fillStyle = t % 2 ? '#8a5a2e' : '#a06d38'; cx.strokeStyle = INK; cx.lineWidth = 2; cx.fillRect(-o.w / 2 + t * o.w / 4, -8, o.w / 4, 16); cx.strokeRect(-o.w / 2 + t * o.w / 4, -8, o.w / 4, 16); }
    cx.restore();
    if (o.g) el(o.x, 424, 8, 8, '#777'); else [-25, 25].forEach(d => { cx.fillStyle = '#4a3218'; cx.fillRect(o.x + d, b.position.y + 8, 7, 50); });
  });
  cips.forEach(o => { const q = ponta(o); cx.strokeStyle = '#3f7a28'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(o.x, -60); cx.quadraticCurveTo(o.x, 180, q.x, q.y); cx.stroke(); el(q.x, q.y, 11, 11, '#ffd23f'); for (let t = 1; t < 5; t++) el(o.x + (q.x - o.x) * t * t / 25 + 9, -60 + (q.y + 60) * t / 5, 10, 4, '#5f9a34', .5); });
  // prensa e TNT: avisos antes do ataque
  const k = fr % 260; if (k > 130 && k < 225) { aviso(7965, 300); cx.fillStyle = 'rgba(255,60,40,' + (.25 + .2 * Math.sin(fr * .3)) + ')'; cx.fillRect(7927, 394, 76, 8); }
  if (jrT && fr - jrT < 110) { const t = fr - jrT; cx.strokeStyle = '#ff4d3a'; cx.lineWidth = 4; cx.setLineDash([10, 8]); cx.beginPath(); cx.arc(2900, 380, 80, 0, 7); cx.stroke(); cx.setLineDash([]); cx.fillStyle = '#fff'; cx.font = '900 34px sans-serif'; cx.textAlign = 'center'; if (t < 100) cx.fillText(Math.ceil((100 - t) / 33), 2900, 270); }
  // chegada: luz dourada e confete
  const g = cx.createRadialGradient(11140, 300, 10, 11140, 300, 320); g.addColorStop(0, 'rgba(255,220,90,.45)'); g.addColorStop(1, 'rgba(255,220,90,0)'); cx.fillStyle = g; cx.fillRect(10820, -20, 640, 640);
  for (let i = 0; i < 30; i++) { cx.fillStyle = ['#ffd23f', '#ff5fa2', '#6dff6a', '#6ac8ff'][i % 4]; cx.fillRect(11000 + i * 47 % 280 + Math.sin(fr * .05 + i) * 8, (fr * 1.5 + i * 53) % 380, 6, 9); }
  // caverna: escuridão em volta do jogador, cristais e estalactites
  if (jrCv && jrInCave(p)) {
    const s = cx.createRadialGradient(p.x, p.y, 90, p.x, p.y, 420); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(3,8,14,.82)'); cx.fillStyle = s; cx.fillRect(p.x - 1600, 565, 3200, 700);
    for (let x = jrCv.x0 + 60, i = 0; x < jrCv.x1; x += 150, i++) { cx.globalAlpha = .7 + .3 * Math.sin(fr * .05 + i); const c = i % 2 ? '#6af0ff' : '#c58aff'; tri([x - 9, 800], [x, 764], [x + 6, 800], c); tri([x + 4, 800], [x + 16, 778], [x + 18, 800], c); el(x + 4, 790, 26, 16, c + '22'); cx.globalAlpha = 1; }
    for (let i = 0; i < 3; i++) { const e = estal(i), t = e.k > 120 && e.k <= 160 ? Math.sin(fr) * 3 : 0; if (e.y < 790) tri([e.x - 14 + t, e.y - 20], [e.x + 14 + t, e.y - 20], [e.x + t, e.y + 30], '#b9c6cc'); if (e.k > 120 && e.k <= 160) aviso(e.x, 690); }
  }
  cx.restore();
};
})();

// ===== parte 12: travessia final vira a passarela do vilarejo (só visual, desenhada atrás das caixas) =====
(() => {
const INK = '#14180c', INI = 10320, FIM = 11100;
const PLACAS = [];
const ret = (x, y, w, h, c) => { cx.fillStyle = c; cx.fillRect(x, y, w, h); cx.strokeRect(x, y, w, h); };
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position, lo = p.x - W / S - 200, hi = p.x + W / S + 200;
  if (p.y > 560 || hi < INI) return;
  cx.save(); cx.strokeStyle = INK; cx.lineWidth = 3; cx.textAlign = 'center';
  LV[100].p.filter(a => a[1] === 400 && a[0] + a[2] > INI).forEach(([x, y, w]) => {
    if (x > hi || x + w < lo) return;
    if (x < INI) { w -= INI - x; x = INI; }
    const n = Math.round(w / 140), passo = (w - 24) / n;
    for (let i = 0; i <= n; i++) {                                 // postes com lampião e corda
      const px = x + 12 + i * passo;
      if (i < n) { cx.strokeStyle = '#c9a66b'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(px, 350); cx.quadraticCurveTo(px + passo / 2, 376, px + passo, 350); cx.stroke(); cx.strokeStyle = INK; cx.lineWidth = 3; }
      ret(px - 5, 338, 10, 64, '#6b4523');
      const g = cx.createRadialGradient(px, 326, 3, px, 326, 46); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,200,90,0)'); cx.fillStyle = g; cx.fillRect(px - 46, 280, 92, 92);
      ret(px - 8, 316, 16, 22, fr % 40 < 20 ? '#ffd76a' : '#ffc44a');
    }
    for (let t = x; t < x + w; t += 34) ret(t, 399, Math.min(34, x + w - t), 13, Math.round(t / 34) % 2 ? '#b07a40' : '#96632f');
  });
  PLACAS.forEach(([x, a, b]) => {
    if (x < lo || x > hi) return;
    ret(x - 4, 270, 8, 130, '#5a3a1c'); ret(x - 92, 222, 184, 56, '#e9d3a0');
    cx.fillStyle = '#3a220c'; cx.font = '900 16px "Trebuchet MS",sans-serif'; cx.fillText(a, x, 245); cx.font = '700 14px "Trebuchet MS",sans-serif'; cx.fillText(b, x, 267);
  });
  if (FIM < hi) {                                                  // portal de chegada
    [-90, 90].forEach(d => ret(FIM + d - 9, 170, 18, 232, '#7a4e26'));
    ret(FIM - 112, 160, 224, 52, '#c0392b');
    for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) { cx.fillStyle = (i + j) % 2 ? '#fff' : INK; cx.fillRect(FIM - 112 + i * 16, 212 + j * 8, 16, 8); }
    cx.fillStyle = '#ffe27a'; cx.font = '900 30px "Trebuchet MS",sans-serif'; cx.fillText('CHEGADA', FIM, 197);
  }
  cx.restore();
};
})();

// ===== parte 15: travessia final: alavanca, água subindo, máscara de mergulho e muro gigante =====
(() => {
const INK = '#14180c', CORTE = 8600, B = { x: 8700, w: 160, topo: 170 }, M = { x: 9500, w: 700, topo: -180 };
const POCO = B.x + B.w, ALAV = 8930, MASC = 9420, CHEIO = M.topo - 16;
let on = false, nivel = 400, afog = 0, feito = false;
// efeitos da travessia: bolhas/respingos (fx), máscara voando até o rosto (pego) e posição da alavanca (lev)
let fx = [], pego = -99, lev = -1, molhado = false, tr = null;
// t0 = hora em que a alavanca foi puxada nesta corrida (vale para todos); não zera quando o jogador morre
const ESPERA = 5, SOBE = 108;                 // segundos de contagem e velocidade da água (px por segundo)
let t0 = 0, corrida = null, seg = 0, boiaAte = -1, boiaDe = -1, temBoia = false, enviado = '';
const reset = () => { on = false; nivel = 400; afog = 0; fx = []; pego = -99; lev = -1; molhado = false; temBoia = false; boiaAte = -1; };
const puxar = eu => {
  t0 = Date.now(); seg = 0; SFX.play('alavanca');
  tm = (eu ? '🕹️ Alavanca puxada!' : '🕹️ Um jogador puxou a alavanca!') + (acc.snorkel ? ' Prepare-se!' : ' Pegue a MÁSCARA!'); tt = 180;
};
const contando = () => t0 && Date.now() - t0 < ESPERA * 1000;
// ciclo (multiplayer): enche, fica cheia CHEIA segundos, baixa e a alavanca volta
const CHEIA = 8, SUBIDA = (400 - CHEIO) / SOBE;
let descendo = false;
window.aguaBot = {
  ler() {
    if (t0 && (Date.now() - t0) / 1000 >= ESPERA + SUBIDA * 2 + CHEIA) t0 = 0;
    const d = t0 ? (Date.now() - t0) / 1000 - ESPERA : -1, v = d - SUBIDA - CHEIA;
    return { t0, nivel: d < 0 ? 400 : v > 0 ? Math.min(400, CHEIO + v * SOBE) : Math.max(CHEIO, 400 - d * SOBE) };
  },
  puxar: () => puxar(false), B, M, ALAV, MASC
};
const rival = q => !q.isMe && q.presence && q.presence.pant && q.presence.pant.r === raceId;
const solta = (t, x, y, vx, vy, vida, r) => { if (fx.length < 160) fx.push({ t, x, y, vx, vy, v: vida, max: vida, r }); };
const respingo = (x, y, n) => { for (let i = 0; i < n; i++) solta('g', x + Math.random() * 30 - 15, y, Math.random() * 5 - 2.5, -2 - Math.random() * 4, 34, 2 + Math.random() * 2.5); };
const limpar = () => {
  const L = LV[100]; if (feito || !L) return; feito = true;
  const antes = a => a[0] < CORTE;
  L.p = L.p.filter(antes); L.p.push([CORTE, 400, 2620]);
  ['cb', 'rk', 'sp', 'bd', 'sw', 'ch', 'co', 'tn', 'ms'].forEach(k => { if (L[k]) L[k] = L[k].filter(antes); });
};
const _ld = load;
load = function (n) {
  if (n === 100) limpar();
  _ld(n); reset();
  if (n !== 100) return;
  const fora = x => x > CORTE && x < 11100;
  birds.filter(q => fora(q.x)).forEach(q => Matter.Composite.remove(world, q.b)); birds = birds.filter(q => !fora(q.x));
  gms.filter(q => q.x1 > CORTE).forEach(q => Matter.Composite.remove(world, q.b)); gms = gms.filter(q => q.x1 <= CORTE);
  saws.filter(q => fora(q.x)).forEach(q => Matter.Composite.remove(world, q.b)); saws = saws.filter(q => !fora(q.x));
  [B, M].forEach(o => { const b = Matter.Bodies.rectangle(o.x + o.w / 2, (o.topo + 400) / 2, o.w, 400 - o.topo, { isStatic: true, friction: 0 }); b.label = 'pant'; if (o === M) b.plugin.muro = 1; Matter.Composite.add(world, b); });
  climbs.push({ x: B.x - 20, y: B.topo, w: 20, h: 400 - B.topo });
};
const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl !== 100 || !R) return;
  boxes = boxes.filter(b => b.x < CORTE || b.x > 10300);
  if (raceId !== corrida || raceSt !== 'go') { corrida = raceId; t0 = 0; }
  if (raceSt === 'go' && !t0 && peersNow().some(q => rival(q) && q.presence.pant.ag)) puxar(false);
  // o que os outros precisam saber: máscara, boia e alavanca
  const est = { r: raceId, m: acc.snorkel && st === 'play' ? 1 : 0, b: temBoia && st === 'play' ? 1 : 0, ag: contando() ? 1 : 0 }, sig = JSON.stringify(est);
  if (raceSt === 'go' && sig !== enviado) { enviado = sig; pres({ pant: est }); }
  if (st !== 'play' || raceSt !== 'go') { if (raceSt !== 'go') reset(); return; }
  const p = R.t.position;
  if (p.x > CORTE && p.x < M.x) jetT = 0;                    // jetpack não passa por cima do desafio
  if (Math.abs(p.x - (B.x - 10)) < 30) stam = 100;
  if (!acc.snorkel && Math.abs(p.x - MASC) < 34 && p.y > 320) {
    acc.snorkel = 1; pego = fr; afog = 0; SFX.play('key'); tm = on ? '🤿 Máscara colocada! Segure PULAR para subir.' : '🤿 Máscara de mergulho! Agora puxe a alavanca.'; tt = 160; updHud();
    for (let i = 0; i < 18; i++) solta('e', MASC, 375, Math.cos(i * .35) * 3.5, Math.sin(i * .35) * 3.5, 30, 3);
  }
  if (!t0 && Math.abs(p.x - ALAV) < 30 && p.y > 310) puxar(true);
  if (t0 && (Date.now() - t0) / 1000 >= ESPERA + SUBIDA * 2 + CHEIA) { t0 = 0; tm = '🕹️ A água baixou! Puxe a alavanca para encher de novo.'; tt = 160; }
  if (contando()) {
    const n = Math.ceil(ESPERA - (Date.now() - t0) / 1000);
    if (n !== seg) { seg = n; SFX.play('beep'); }
  }
  const antes = on;
  on = !!t0 && !contando();
  if (on && !antes) { SFX.play('splash'); tm = acc.snorkel ? '🌊 A água está subindo! Segure PULAR para nadar.' : '⚠️ A água está subindo! Pegue a MÁSCARA!'; tt = 160; }
  // a altura vem do relógio, então quem morreu volta vendo a água no mesmo ponto
  const dt = on ? (Date.now() - t0) / 1000 - ESPERA : 0, volta = dt - SUBIDA - CHEIA;
  nivel = !on ? 400 : volta > 0 ? Math.min(400, CHEIO + volta * SOBE) : Math.max(CHEIO, 400 - dt * SOBE);
  if (on && volta > 0 && !descendo) { tm = '🌊 A água está baixando!'; tt = 120; }
  descendo = on && volta > 0;
  const naAgua = on && p.x > (p.y < B.topo ? B.x : POCO) && p.x < M.x && p.y > nivel - 14;
  if (naAgua !== molhado) { molhado = naAgua; if (on) { respingo(p.x, nivel, 14); SFX.play('splash'); } }
  if (naAgua && acc.snorkel) {
    const sobe = puloTecla();
    jrVel(null, R.t.velocity.y * .88 + (nivel + 6 - p.y) * .014 - (sobe ? .7 : 0)); ground = fr; air = 70;
    // braçadas e pernadas (os outros jogadores também veem, pois a posição é enviada)
    const forca = sobe || Math.abs(R.t.velocity.x) > .8 ? 1.3 : .5, passo = Math.sin(fr * .3) * forca;
    [[R.ll, 1], [R.lr, -1], [R.al, -1], [R.ar, 1]].forEach(([q, d]) => Matter.Body.setVelocity(q, { x: q.velocity.x + passo * d, y: q.velocity.y }));
    if (fr % (sobe ? 7 : 20) === 0) solta('b', p.x + 9, p.y - 48, Math.random() - .5, -1.2, 70, 2.5 + Math.random() * 3);
    if (fr % 9 === 0 && p.y - nivel < 30) respingo(p.x, nivel, 2);
  } else if (naAgua) {
    // sem a máscara não sobe: a água só freia, e se cobrir a cabeça o fôlego acaba
    jrVel(R.t.velocity.x * .98, R.t.velocity.y * .94);
    if (nivel < p.y - 36) {
      if (++afog > 300) { afog = 0; die('🤿 Sem a máscara de mergulho você se afogou!'); }
      else { tm = '🫧 Pegue a MÁSCARA para subir! Fôlego: ' + Math.ceil((300 - afog) / 60) + ' s'; tt = 2; }
      if (fr % 8 === 0) solta('b', p.x + Math.random() * 10 - 5, p.y - 30, Math.random() - .5, -1.4, 60, 3 + Math.random() * 3);
    } else afog = 0;
  }
  if (!naAgua) afog = 0;
  // boia: infla ao entrar na água com a máscara e estoura um pouco depois de sair
  if (naAgua && acc.snorkel) { if (!temBoia) { temBoia = true; boiaDe = fr; SFX.play('spring'); } boiaAte = fr + 45; }
  else if (temBoia && fr > boiaAte) { temBoia = false; SFX.play('splash'); for (let i = 0; i < 16; i++) solta(i % 2 ? 'e' : 'b', p.x + Math.cos(i * .39) * 22, p.y + 6 + Math.sin(i * .39) * 9, Math.cos(i * .39) * 3, Math.sin(i * .39) * 3 - 1, 28, 3); }
  // bolhas do fundo e da boca do cano enquanto a água sobe
  if (on && nivel < 390 && fr % 6 === 0) solta('b', POCO + Math.random() * (M.x - POCO), 398, 0, -.8 - Math.random(), 110, 1.5 + Math.random() * 2.5);
  if (on && nivel > 285 && fr % 3 === 0) respingo(POCO + 48, Math.min(nivel, 398), 1);
  fx = fx.filter(q => {
    q.x += q.vx; q.y += q.vy; q.v--;
    if (q.t === 'b') { q.x += Math.sin((fr + q.max * q.r) * .15) * .6; if (q.y < nivel && q.max > 30) return false; }
    else if (q.t === 'g') q.vy += .28;
    else { q.vx *= .92; q.vy *= .92; }
    return q.v > 0;
  });
};
// máscara com tubo, usada no item, no voo até o rosto e na cabeça do boneco
const mascara = () => {
  cx.lineJoin = 'round'; cx.lineCap = 'round';
  cx.beginPath(); cx.moveTo(10, 8); cx.quadraticCurveTo(15, 8, 14, 0); cx.lineTo(14, -20); cx.strokeStyle = INK; cx.lineWidth = 7; cx.stroke(); cx.strokeStyle = '#ffb52e'; cx.lineWidth = 3.5; cx.stroke();
  cx.fillStyle = '#ff5a3d'; cx.fillRect(11.5, -24, 5, 5);
  cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.fillStyle = '#1f7fb0'; cx.beginPath(); cx.roundRect(-12, -7, 24, 13, 6); cx.fill(); cx.stroke();
  cx.fillStyle = 'rgba(190,240,252,.92)'; cx.beginPath(); cx.roundRect(-9, -4.5, 8, 8, 3); cx.roundRect(1, -4.5, 8, 8, 3); cx.fill();
  cx.strokeStyle = '#fff'; cx.lineWidth = 1.5; const br = fr % 90 / 90 * 22 - 11; cx.beginPath(); cx.moveTo(br, -4); cx.lineTo(br - 3, 3); cx.stroke();
};
// boia em volta da cintura: metade de trás antes do boneco e metade da frente depois
const boia = (x, y, frente, esc) => {
  cx.save(); cx.translate(x, y + 7 + Math.sin(fr * .12) * 1.5); cx.rotate(Math.sin(fr * .08) * .1); cx.scale(esc, esc); cx.lineCap = 'butt';
  const arco = () => { cx.beginPath(); cx.ellipse(0, 0, 22, 9, 0, frente ? 0 : Math.PI, frente ? Math.PI : Math.PI * 2); };
  arco(); cx.strokeStyle = INK; cx.lineWidth = 14; cx.stroke(); cx.strokeStyle = '#fff'; cx.lineWidth = 9; cx.stroke();
  cx.setLineDash([9, 9]); cx.strokeStyle = '#e8402c'; cx.stroke(); cx.setLineDash([]); cx.restore();
};
const inflar = () => { const k = Math.min(1, (fr - boiaDe) / 18); return k < 1 ? k + Math.sin(k * Math.PI) * .35 : 1; };
// outros jogadores da corrida, com a posição que o jogo já desenha
const particulas = () => fx.forEach(q => {
  const a = Math.min(1, q.v / 15);
  cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 7);
  if (q.t === 'b') { cx.strokeStyle = 'rgba(230,255,255,' + .85 * a + ')'; cx.lineWidth = 1.5; cx.stroke(); }
  else { cx.fillStyle = q.t === 'g' ? 'rgba(200,245,255,' + a + ')' : 'rgba(255,230,110,' + a + ')'; cx.fill(); }
});
const ret = (x, y, w, h, c) => { cx.fillStyle = c; cx.fillRect(x, y, w, h); cx.strokeRect(x, y, w, h); };
const bloco = o => {
  ret(o.x, o.topo, o.w, 402 - o.topo, '#80483a');
  cx.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < o.w * (400 - o.topo) / 2600; i++) cx.fillRect(o.x + 8 + hs(i * 3.3) * (o.w - 18), o.topo + 8 + hs(i * 7.7) * (385 - o.topo), 3, 3);
  cx.fillStyle = '#3f8a2a'; for (let x = o.x + 14; x < o.x + o.w - 10; x += 16) { cx.beginPath(); cx.moveTo(x - 10, o.topo); cx.lineTo(x, o.topo - 16 - hs(x) * 8); cx.lineTo(x + 10, o.topo); cx.fill(); }
};
const _dg = drawGhosts;
drawGhosts = function (ink) {
  if (lvl === 100 && R && raceSt === 'go') {
    cx.save(); outros((e, c) => { if (e.b) boia(c[12], c[13], false, 1); });
    if (temBoia && st === 'play') boia(R.t.position.x, R.t.position.y, false, inflar());
    cx.restore();
  }
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; if (p.x < CORTE - 900 || p.x > M.x + M.w + 900) return;
  cx.save(); cx.strokeStyle = INK; cx.lineWidth = 3; cx.lineCap = 'round';
  bloco(B); bloco(M);
  // cano
  cx.lineWidth = 34; cx.beginPath(); cx.moveTo(POCO, 225); cx.quadraticCurveTo(POCO + 48, 225, POCO + 48, 280); cx.stroke(); cx.strokeStyle = '#3f93b0'; cx.lineWidth = 28; cx.stroke(); cx.strokeStyle = INK; cx.lineWidth = 3;
  if (on && nivel > 285) { cx.fillStyle = 'rgba(140,220,240,.75)'; cx.fillRect(POCO + 37, 282, 22, Math.max(0, nivel - 282)); }
  // alavanca
  lev += ((t0 ? 1 : -1) - lev) * .12; const ax = lev * 26; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(ALAV, 396); cx.lineTo(ALAV + ax, 346); cx.stroke(); cx.lineWidth = 3;
  ret(ALAV - 24, 388, 48, 14, '#3f93b0'); cx.fillStyle = t0 ? '#4fd14f' : '#e0334c'; cx.beginPath(); cx.arc(ALAV + ax, 342, 12, 0, 7); cx.fill(); cx.stroke();
  // máscara de mergulho: flutua, brilha e pulsa até ser pega
  if (!acc.snorkel) {
    const y = 364 + Math.sin(fr * .07) * 8, pulso = 1 + Math.sin(fr * .14) * .08;
    const g = cx.createRadialGradient(MASC, y, 4, MASC, y, 52); g.addColorStop(0, 'rgba(255,230,110,.75)'); g.addColorStop(1, 'rgba(255,230,110,0)'); cx.fillStyle = g; cx.fillRect(MASC - 52, y - 52, 104, 104);
    cx.fillStyle = 'rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(MASC, 399, 20 - (y - 356) * .3, 4, 0, 0, 7); cx.fill();
    cx.save(); cx.translate(MASC, y); cx.rotate(Math.sin(fr * .045) * .15); cx.scale(1.5 * pulso, 1.5 * pulso); mascara(); cx.restore();
    cx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { const a = fr * .035 + i * 1.57, r = 2 + Math.abs(Math.sin(fr * .1 + i)) * 2; const sx = MASC + Math.cos(a) * 34, sy = y + Math.sin(a) * 26; cx.beginPath(); cx.moveTo(sx, sy - r * 2); cx.lineTo(sx + r * .6, sy - r * .6); cx.lineTo(sx + r * 2, sy); cx.lineTo(sx + r * .6, sy + r * .6); cx.lineTo(sx, sy + r * 2); cx.lineTo(sx - r * .6, sy + r * .6); cx.lineTo(sx - r * 2, sy); cx.lineTo(sx - r * .6, sy - r * .6); cx.fill(); }
    cx.strokeStyle = INK; cx.lineWidth = 3; cx.textAlign = 'center'; cx.font = '900 13px sans-serif'; cx.lineWidth = 4; cx.strokeText('PEGUE!', MASC, y - 50); cx.fillStyle = '#ffd23f'; cx.fillText('PEGUE!', MASC, y - 50); cx.lineWidth = 3;
  }
  if (contando()) { cx.fillStyle = 'rgba(140,220,240,.8)'; for (let i = 0; i < 3; i++) { const k = (fr * .03 + i / 3) % 1; cx.beginPath(); cx.arc(POCO + 48 + Math.sin(fr * .9 + i) * 3, 284 + k * k * 110, 4, 0, 7); cx.fill(); } }
  // água
  if (on) {
    const onda = x => nivel + Math.sin(fr * .06 + x * .02) * 4, ini = nivel < B.topo ? B.x : POCO;
    cx.fillStyle = 'rgba(60,165,190,.45)'; cx.beginPath(); cx.moveTo(ini, onda(ini)); for (let x = ini; x <= M.x; x += 20) cx.lineTo(x, onda(x));
    cx.lineTo(M.x, 402); cx.lineTo(POCO, 402); if (ini === B.x) { cx.lineTo(POCO, B.topo); cx.lineTo(B.x, B.topo); } cx.fill();
  }
  tr = cx.getTransform();
  cx.restore();
};
// desenhado depois do boneco: ele fica dentro da água, com a máscara no rosto
const _draw = draw;
draw = function () {
  tr = null; _draw.apply(this, arguments);
  if (lvl !== 100 || !R) return;
  if (!tr) return contagem();
  cx.save(); cx.setTransform(tr);
  if (raceSt === 'go') outros((e, c) => {
    if (e.b) boia(c[12], c[13], true, 1);
    if (e.m) { cx.save(); cx.translate(c[15], c[16]); cx.rotate(c[17]); mascara(); cx.restore(); }
  });
  if (temBoia && st === 'play') boia(R.t.position.x, R.t.position.y, true, inflar());
  if (acc.snorkel && !snOn && st === 'play') {
    const h = R.h.position, voo = Math.min(1, (fr - pego) / 24);
    cx.save();
    if (voo < 1) { const k = 1 - Math.pow(1 - voo, 3); cx.translate(MASC + (h.x - MASC) * k, 364 + (h.y - 364) * k - Math.sin(k * Math.PI) * 45); cx.rotate(k * Math.PI * 2); cx.scale(1.5 - k * .5, 1.5 - k * .5); }
    else { cx.translate(h.x, h.y + agach * 13); cx.rotate(R.h.angle); }
    mascara(); cx.restore();
    if (fr - pego < 24) { cx.strokeStyle = 'rgba(255,240,150,' + (1 - voo) + ')'; cx.lineWidth = 4; cx.beginPath(); cx.arc(h.x, h.y, 12 + voo * 40, 0, 7); cx.stroke(); }
  }
  if (on) {
    const onda = x => nivel + Math.sin(fr * .06 + x * .02) * 4 + Math.sin(fr * .11 - x * .05) * 2, ini = nivel < B.topo ? B.x : POCO;
    const area = () => { cx.beginPath(); cx.moveTo(ini, onda(ini)); for (let x = ini; x <= M.x; x += 10) cx.lineTo(x, onda(x)); cx.lineTo(M.x, 402); cx.lineTo(POCO, 402); if (ini === B.x) { cx.lineTo(POCO, B.topo); cx.lineTo(B.x, B.topo); } cx.closePath(); };
    area(); cx.fillStyle = 'rgba(40,140,190,.2)'; cx.fill();
    cx.save(); area(); cx.clip(); cx.strokeStyle = 'rgba(210,250,255,.13)'; cx.lineWidth = 10;
    for (let x = POCO - 60; x < M.x; x += 95) { const w = Math.sin(fr * .025 + x) * 22; cx.beginPath(); cx.moveTo(x + w, nivel); cx.lineTo(x + w - 70, nivel + 260); cx.stroke(); }
    cx.restore();
    cx.strokeStyle = 'rgba(235,255,255,.9)'; cx.lineWidth = 3; cx.lineCap = 'round'; cx.beginPath(); for (let x = ini; x <= M.x; x += 10) cx[x === ini ? 'moveTo' : 'lineTo'](x, onda(x)); cx.stroke();
    const p = R.t.position;
    if (molhado && Math.abs(p.y - nivel) < 45) for (let i = 0; i < 3; i++) { const k = (fr * .02 + i / 3) % 1; cx.strokeStyle = 'rgba(235,255,255,' + .8 * (1 - k) + ')'; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(p.x, onda(p.x), 16 + k * 46, 3 + k * 7, 0, 0, 7); cx.stroke(); }
  }
  particulas();
  cx.restore();
  contagem();
};
// número grande no meio da tela: todos da corrida veem, mesmo longe da alavanca
function contagem() {
  if (raceSt !== 'go' || !contando()) return;
  const resta = ESPERA - (Date.now() - t0) / 1000, n = Math.ceil(resta), pulso = 1 + (resta - n + 1) * .35;
  cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);
  const c = cx.canvas, u = Math.min(c.width, c.height) / 100;
  cx.translate(c.width / 2, c.height * .55); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; cx.strokeStyle = INK;
  cx.font = '900 ' + 4.5 * u + 'px sans-serif'; cx.lineWidth = u; cx.strokeText('🌊 A ÁGUA SOBE EM', 0, -11 * u); cx.fillStyle = '#bff0ff'; cx.fillText('🌊 A ÁGUA SOBE EM', 0, -11 * u);
  cx.scale(pulso, pulso); cx.font = '900 ' + 13 * u + 'px sans-serif'; cx.lineWidth = 2 * u; cx.strokeText(n, 0, 0); cx.fillStyle = '#ffd23f'; cx.fillText(n, 0, 0);
  cx.restore();
}
})();

// ===== parte 16: travessia alta nos troncos de mola (caiu, morreu) =====
(() => {
const INK = '#14180c', B = Matter.Bodies, C = Matter.Composite;
const INI = 4750, FIM = 6150, MOLA = 4690, TETO = -110, ALT = 30, QUEDA = 340, VOLTA_X = 4420;
// x do centro, comprimento, altura do centro, balanço (px), velocidade e fase
const TORAS_ALTAS = [[4905, 250, 165, 34, .024, 0], [5270, 250, 165, 40, .028, 2.1], [5640, 240, 165, 40, .03, 4], [5985, 220, 165, 34, .026, 1]];
let toras = [], mola = 0, limpo = false;
const dentro = x => x >= INI && x < FIM;
// barreira no chão depois da mola: por baixo não passa (o lançamento voa por cima dela)
const BAR_X = MOLA + 55, BAR_TOPO = 200, BAR_BASE = 430;
// atalho das copas: agora passa por cima da viga dos troncos e termina onde terminava antes
const COPA_Y = -230, COPA_FIM = 7580;
const copas = () => {
  C.allBodies(world).filter(b => b.label === 'rock' && Math.abs(b.position.y - 131) < 2).forEach(b => C.remove(world, b));
  if (!jrTr) return;
  const fx = jrTr.fx, x0 = fx + 70, n = Math.ceil((COPA_FIM - x0 + 90) / 270), w = (COPA_FIM - x0 - (n - 1) * 90) / n, br = [];
  for (let i = 0; i < n; i++) {
    const bx = x0 + i * (w + 90); br.push([bx, COPA_Y, w]);
    const q = B.rectangle(bx + w / 2, COPA_Y + 11, w, 22, { isStatic: true, friction: .8 }); q.label = 'pant'; q.plugin = {}; C.add(world, q);
  }
  // cobra e vespa alternadas; o primeiro e o último galho ficam livres
  const ob = br.slice(1, -1).map(([bx, by, bw], i) => ({ t: i % 2 ? 'vespa' : 'cobra', x: i % 2 ? bx - 45 : bx + bw / 2, y: by, w: bw, f: i * 47 }));
  jrTr = { fx, br, x0, y: COPA_Y, ob };
};
const limpar = () => {
  const L = LV[100] || (LV[100] = buildJungle()); if (limpo) return; limpo = true;
  ['p', 'ms', 'ro', 'cr', 'rk', 'co', 'it', 'sp', 'cb', 'ch', 'fg', 'sw', 'bd', 'mk', 'ht'].forEach(k => { if (L[k]) L[k] = L[k].filter(a => !dentro(a[0])); });
  L.sp = L.sp.filter(a => Math.abs(a[0] - MOLA) > 60);       // o espinho ficava onde está a mola
};
const _ld = load;
load = function (n) {
  if (n === 100) limpar();
  _ld(n); toras = []; mola = 0;
  if (n !== 100) return;
  copas();
  const bar = B.rectangle(BAR_X, (BAR_TOPO + BAR_BASE) / 2, 26, BAR_BASE - BAR_TOPO, { isStatic: true, friction: 0 }); bar.label = 'pant'; C.add(world, bar);
  jrCv = null;   // a entrada da caverna ficava embaixo deste trecho
  birds.filter(q => dentro(q.x)).forEach(q => C.remove(world, q.b)); birds = birds.filter(q => !dentro(q.x));
  saws.filter(q => dentro(q.x)).forEach(q => C.remove(world, q.b)); saws = saws.filter(q => !dentro(q.x));
  gms.filter(q => dentro(q.x0)).forEach(q => C.remove(world, q.b)); gms = gms.filter(q => !dentro(q.x0));
  toras = TORAS_ALTAS.map(([x, w, y, amp, vel, fase]) => {
    const b = B.rectangle(x, y, w, ALT, { isStatic: true, friction: 1, chamfer: { radius: 12 } }); b.label = 'pant'; C.add(world, b);
    return { b, x, y, w, amp, vel, fase, peso: 0, v: 0, inc: 0, vi: 0 };
  });
};
// câmera do trecho: afasta e trava a altura para mostrar o atalho em cima e os troncos embaixo
let zk = 0;
window.camTroncos = () => {
  const p = R && R.t.position, ali = lvl === 100 && !!p && p.x > INI - 150 && p.x < FIM + 100 && p.y < 300;
  const base = Math.min(H / 560, W / 420 * 1.2);
  zk += ((ali ? 1 : 0) - zk) * .06; if (zk < .001) zk = 0;
  S = base + (Math.min(base, H / 683) - base) * zk;
  return ali;
};
const altura = (t, x) => t.b.position.y - ALT / 2 + (x - t.b.position.x) * Math.tan(t.b.angle);
const emCima = (t, x, pe) => Math.abs(x - t.b.position.x) < t.w / 2 + 6 && pe > altura(t, x) - 14 && pe < altura(t, x) + 18;
const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl !== 100 || !R) return;
  boxes = boxes.filter(b => !dentro(b.x));
  const p = R.t.position, jogando = st === 'play' && raceSt === 'go';
  const pe = Math.max(R.ll.bounds.max.y, R.lr.bounds.max.y);
  const rivais = []; outros((e, c) => { if (!e.bot) rivais.push([c[12], c[13] + 40]); });
  bots.forEach(b => { if (!b.dying) rivais.push([b.x, b.y + 41]); });   // o peso do bot também conta
  toras.forEach(t => {
    const euEm = jogando && R.t.velocity.y > -1 && emCima(t, p.x, pe);
    // peso de quem está em cima: a mola cede e o tronco inclina para aquele lado
    let n = 0, lado = 0;
    if (euEm) { n++; lado += (p.x - t.b.position.x) / (t.w / 2); }
    rivais.forEach(([x, y]) => { if (emCima(t, x, y)) { n++; lado += (x - t.b.position.x) / (t.w / 2); } });
    t.v = (t.v + (Math.min(n, 3) * 16 - t.peso) * .02) * .93; t.peso += t.v;
    t.vi = (t.vi + (Math.max(-1, Math.min(1, lado)) * .26 - t.inc) * .025) * .91; t.inc += t.vi;
    // o balanço segue o relógio da corrida, então todos os jogadores veem igual
    const s = PF() * t.vel + t.fase, x = t.x + Math.sin(s) * t.amp, y = t.y - Math.sin(s) * Math.sin(s) * 8 + t.peso, ang = t.inc + Math.cos(s) * .035;
    const dx = x - t.b.position.x, antes = euEm ? altura(t, p.x) : 0;
    Matter.Body.setPosition(t.b, { x, y }); Matter.Body.setAngle(t.b, ang);
    if (euEm && !puloTecla()) { const dy = altura(t, p.x + dx) - antes; R.parts.forEach(q => Matter.Body.translate(q, { x: dx, y: dy })); }
  });
  // ninguém volta para um ponto no ar: a volta depois de morrer nunca é em cima dos troncos
  while (trail.length && dentro(trail[trail.length - 1].x)) trail.pop();
  if (!jogando) return;
  // mola do chão: joga o jogador até o primeiro tronco
  if (!jrE && Math.abs(p.x - MOLA) < 30 && p.y > 320 && p.y < QUEDA + 45) { mola = fr; jrLeap(toras[0].b.position.x - 40, 205, 'spring'); tm = '🪵 Troncos de mola! Se cair, morre!'; tt = 170; }
  // caiu dos troncos: morre e volta antes da mola
  if (!jrE && dentro(p.x) && p.y > QUEDA) { trail.length = 0; trail.push({ x: VOLTA_X, y: 340, l: lvl }); die('🪵 Você caiu do tronco!'); }
};
window.trBot = { get toras() { return toras; }, altura, MOLA, FIM, QUEDA, VOLTA_X };
const espiral = (x0, y0, x1, y1) => {
  const n = 26, dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  [[INK, 4.5], ['#c9c4b0', 2]].forEach(([cor, l]) => { cx.strokeStyle = cor; cx.lineWidth = l; cx.beginPath(); cx.moveTo(x0, y0);
    for (let i = 0; i < n; i++) cx.bezierCurveTo(x0 + dx * i + 15, y0 + dy * i, x0 + dx * (i + .5) + 4, y0 + dy * (i + 1.5), x0 + dx * (i + 1), y0 + dy * (i + 1));
    cx.stroke(); });
};
const _dg = drawGhosts;
drawGhosts = function (ink) {
  if (lvl === 100 && R && (raceSt === 'go' || raceSt === 'count') && toras.length) {
    const p = R.t.position;
    if (jrTr) jrTreeDraw(ink);   // os galhos ficam atrás dos troncos
    cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (p.x > INI - 1100 && p.x < FIM + 1100) {
      cx.fillStyle = '#5a3f26'; cx.strokeStyle = INK; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(INI - 20, TETO - 22, FIM - INI + 40, 22, 10); cx.fill(); cx.stroke();
      toras.forEach(t => {
        const { x, y } = t.b.position, a = t.b.angle, c = Math.cos(a), s = Math.sin(a);
        [-1, 1].forEach(d => { const px = d * (t.w / 2 - 38), bx = x + px * c + ALT / 2 * s, by = y + px * s - ALT / 2 * c; espiral(t.x + px, TETO, bx, by); });
        cx.save(); cx.translate(x, y); cx.rotate(a); cx.strokeStyle = INK; cx.lineWidth = 3;
        cx.fillStyle = '#9a4a30'; cx.beginPath(); cx.roundRect(-t.w / 2, -ALT / 2, t.w, ALT, 12); cx.fill(); cx.stroke();
        cx.fillStyle = 'rgba(255,200,150,.25)'; cx.fillRect(-t.w / 2 + 14, -ALT / 2 + 4, t.w - 28, 5);
        cx.strokeStyle = 'rgba(70,25,12,.5)'; cx.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const lx = -t.w / 2 + 25 + i * (t.w - 50) / 6; cx.beginPath(); cx.moveTo(lx, -3 + (i % 3) * 5); cx.lineTo(lx + 24, -3 + (i % 3) * 5); cx.stroke(); }
        cx.strokeStyle = INK; cx.lineWidth = 3; cx.fillStyle = '#e6c08a'; cx.beginPath(); cx.ellipse(-t.w / 2 + 9, 0, 9, ALT / 2, 0, 0, 7); cx.fill(); cx.stroke();
        cx.fillStyle = '#4a4a4a'; [-1, 1].forEach(d => { cx.fillRect(d * (t.w / 2 - 38) - 7, -ALT / 2 - 5, 14, 8); cx.strokeRect(d * (t.w / 2 - 38) - 7, -ALT / 2 - 5, 14, 8); });
        cx.restore();
      });
      // barreira: estacas de madeira com placa
      cx.lineWidth = 3; cx.strokeStyle = INK; cx.fillStyle = '#6b4423';
      cx.beginPath(); cx.moveTo(BAR_X - 13, BAR_BASE); cx.lineTo(BAR_X - 13, BAR_TOPO + 14); cx.lineTo(BAR_X, BAR_TOPO); cx.lineTo(BAR_X + 13, BAR_TOPO + 14); cx.lineTo(BAR_X + 13, BAR_BASE); cx.closePath(); cx.fill(); cx.stroke();
      [250, 340].forEach(y => { cx.fillStyle = '#4a4a4a'; cx.fillRect(BAR_X - 16, y, 32, 9); cx.strokeRect(BAR_X - 16, y, 32, 9); });
      cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.arc(BAR_X, 295, 19, 0, 7); cx.fill(); cx.stroke();
      cx.font = '900 20px sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = INK; cx.fillText('⛔', BAR_X, 296); cx.textBaseline = 'alphabetic';
      // mola no chão
      const ap = fr - mola < 14 ? (fr - mola) * 2.2 : Math.sin(fr * .1) * 2 + 4;
      cx.strokeStyle = INK; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(MOLA - 16, 398); for (let i = 1; i <= 4; i++) cx.lineTo(MOLA + (i % 2 ? 16 : -16), 398 - i * (10 + ap) / 4); cx.stroke();
      cx.fillStyle = '#e8402c'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(MOLA - 24, 380 - ap, 48, 10, 4); cx.fill(); cx.stroke();
      cx.font = '900 13px sans-serif'; cx.textAlign = 'center'; cx.lineWidth = 4; cx.strokeText('⬆ SUBA', MOLA, 352 - ap); cx.fillStyle = '#ffd23f'; cx.fillText('⬆ SUBA', MOLA, 352 - ap);
    }
    cx.restore();
    const arv = jrTr; jrTr = null; try { _dg(ink); } finally { jrTr = arv; }
    return;
  }
  _dg(ink);
};
})();

// ===== parte 3: desafios no estilo do vídeo (caixas e armário empurráveis, tora presa por molas) =====
(() => {
const INK = '#14180c', B = Matter.Bodies, C = Matter.Composite, K = Matter.Constraint;
const CAIXAS = [{ x: 4350, y: 370, w: 60, h: 60, t: 'c' }, { x: 8320, y: 358, w: 56, h: 84, t: 'a' }];
const MOLAS = [[9255, 130], [9375, 130]];
let cx_ = [], tora = null;
const _ld = load;
load = function (n) {
  _ld(n); cx_ = []; tora = null;
  if (n === 100 && LV[100].ms.some(m => m[0] === 9290)) { LV[100].ms = LV[100].ms.filter(m => m[0] !== 9290); _ld(n); }   // a tora móvel vira a tora de molas
  if (n !== 100) return;
  cx_ = CAIXAS.map(o => { const b = B.rectangle(o.x, o.y, o.w, o.h, { density: o.t === 'a' ? .0016 : .0009, friction: .5, frictionStatic: .7, chamfer: { radius: 2 } }); b.label = 'caixa'; b.o = o; C.add(world, b); return b; });

};
const _sc = shortTick;
shortTick = function (now) {
  _sc(now);
  if (lvl === 100 && tora && R) {
    const t = PF() * .028, x = 9315 + Math.sin(t) * 75, y = 404 - Math.pow(Math.sin(t), 2) * 14, dx = x - tora.position.x, dy = y - tora.position.y, topo = tora.position.y - 13;
    const emCima = st === 'play' && !puloTecla() && [R.ll, R.lr].some(q => Math.abs(q.position.x - tora.position.x) < 112 && q.bounds.max.y > topo - 16 && q.bounds.max.y < topo + 18);
    Matter.Body.setPosition(tora, { x, y }); Matter.Body.setAngle(tora, Math.sin(t) * -.09);
    if (emCima) R.parts.forEach(q => Matter.Body.translate(q, { x: dx, y: dy }));
  }
  if (lvl === 100) cx_ = cx_.filter(b => { if (b.position.y < 700) return true; C.remove(world, b); return false; }); };
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; cx.save(); cx.lineJoin = 'round';
  cx_.forEach(b => {
    if (Math.abs(b.position.x - p.x) > 800) return;
    const o = b.o; cx.save(); cx.translate(b.position.x, b.position.y); cx.rotate(b.angle); cx.lineWidth = 3; cx.strokeStyle = INK;
    if (o.t === 'a') { cx.fillStyle = '#c0392b'; cx.fillRect(-28, -42, 56, 84); cx.strokeRect(-28, -42, 56, 84); cx.fillStyle = '#e25a49'; cx.fillRect(-24, -38, 22, 76); cx.fillRect(2, -38, 22, 76); cx.strokeRect(-24, -38, 22, 76); cx.strokeRect(2, -38, 22, 76); cx.fillStyle = '#ffd23f'; cx.fillRect(-7, -4, 4, 10); cx.fillRect(3, -4, 4, 10); }
    else { cx.fillStyle = '#c9983f'; cx.fillRect(-30, -30, 60, 60); cx.strokeRect(-30, -30, 60, 60); cx.strokeStyle = '#7a5520'; cx.strokeRect(-24, -24, 48, 48); cx.beginPath(); cx.moveTo(-24, -24); cx.lineTo(24, 24); cx.moveTo(24, -24); cx.lineTo(-24, 24); cx.stroke(); }
    cx.restore();
  });
  if (tora && Math.abs(tora.position.x - p.x) < 800) {
    cx.fillStyle = '#4a3218'; cx.fillRect(9180, 108, 270, 18); cx.strokeStyle = INK; cx.lineWidth = 3; cx.strokeRect(9180, 108, 270, 18);
    const t = tora, c = Math.cos(t.angle), sn = Math.sin(t.angle);
    [-1, 1].forEach(d => { const bx = t.position.x + d * 70 * c + 13 * sn, by = t.position.y + d * 70 * sn - 13 * c; [[INK, 9], ['#c9a66b', 5]].forEach(([cor, l]) => { cx.strokeStyle = cor; cx.lineWidth = l; cx.beginPath(); cx.moveTo(9315 + d * 70, 124); cx.lineTo(bx, by); cx.stroke(); }); });
    cx.save(); cx.translate(t.position.x, t.position.y); cx.rotate(t.angle); cx.fillStyle = '#8a5a2e'; cx.strokeStyle = INK; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(-100, -13, 200, 26, 12); cx.fill(); cx.stroke(); cx.fillStyle = '#c79355'; cx.beginPath(); cx.ellipse(100, 0, 6, 11, 0, 0, 7); cx.fill(); cx.restore();
  }
  cx.restore();
};
})();

// ===== parte 4: cano com alavanca (a água sobe), caixas que flutuam e fio elétrico =====
(() => {
const INK = '#14180c', B = Matter.Bodies, C = Matter.Composite;
const LEV = { x: 8550, y: 400 }, G0 = 8600, G1 = 9460, N0 = 466, N1 = 376, POSTES = [7468, 7712];
const aviso = (x, y) => { if (fr % 20 < 12) { cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.moveTo(x, y - 24); cx.lineTo(x - 16, y + 4); cx.lineTo(x + 16, y + 4); cx.fill(); cx.fillStyle = INK; cx.font = '900 18px sans-serif'; cx.textAlign = 'center'; cx.fillText('!', x, y); } };
let pjAnt = false, fluxo = false, on = false, nivel = N0, flut = [], criadas = false, f0 = 0;
const _ld = load;
load = function (n) { _ld(n); on = false; nivel = N0; flut = []; criadas = false; };
const bolhas = c => [7510 + c * 37 % 50, 7600 + c * 53 % 40, 7672 + c * 29 % 25];
const fio = () => { const k = PF() % 220; return { k, c: Math.floor(PF() / 220), aviso: k > 80 && k <= 150, ativo: k > 150 && k <= 185 }; };

const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl !== 100 || !R || st !== 'play' || raceSt !== 'go') return;
  const p = R.t.position;
  const pj = puloTecla(); if (jrC.on && fr - jrC.f0 < 24 && pj && !pjAnt) { jrC = { on: 0 }; jrW = null; jrVel(null, -12); inv = fr + 90; tm = '💨 Você escapou do jacaré!'; tt = 120; SFX.play('splash'); } pjAnt = pj;
  const w = fio(); if (w.ativo) bolhas(w.c).forEach(x => { if (Math.abs(p.x - x) < 24 && p.y > 300) hurt('⚡ O fio soltou uma descarga!', 1); });
};

const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
  if (Math.abs(p.x - 7590) < 900) {
    const w = fio(); POSTES.forEach(x => { cx.fillStyle = '#5a4630'; cx.fillRect(x - 5, 285, 10, 120); cx.fillRect(x - 18, 285, 36, 6); });
    cx.strokeStyle = INK; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(POSTES[0], 292); cx.quadraticCurveTo(7590, 340, POSTES[1], 292); cx.stroke();
    cx.strokeStyle = w.ativo ? '#fff27a' : w.aviso ? '#ff8a4a' : '#555'; cx.lineWidth = 2.5; cx.stroke();
    bolhas(w.c).forEach((x, i) => {
      if (w.aviso && fr % 6 < 4) { cx.fillStyle = '#ffd23f'; for (let j = 0; j < 4; j++) cx.fillRect(x + Math.sin(fr * 2 + j * 5) * 12, 396 - j * 3, 3, 3); aviso(x, 360); }
      if (w.ativo) { cx.strokeStyle = '#fff27a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, 316); for (let y = 330; y < 400; y += 14) cx.lineTo(x + (y % 28 ? 9 : -9), y); cx.lineTo(x, 400); cx.stroke(); cx.fillStyle = 'rgba(255,242,122,.35)'; cx.fillRect(x - 24, 316, 48, 84); }
    });
  }
  cx.restore();
};
})();

// ===== parte 5: acabamento visual (fundo, plano médio, primeiro plano, água, névoa e luz por região) =====
(() => {
const INK = '#14180c', PAL = [[0, [150, 210, 90]], [1400, [110, 200, 190]], [2650, [220, 200, 90]], [4270, [200, 150, 90]], [6150, [90, 200, 110]], [7440, [255, 120, 70]], [8600, [120, 160, 255]], [10000, [255, 210, 70]]];
const each = (x0, step, fn) => { for (let k = Math.floor(x0 / step) - 1; k * step < x0 + W / S + step; k++) fn(k * step + hs(k * 5.3) * step * .5, k); };
const ln = (a, b, c, d, e, f, w, col) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(a, b); cx.quadraticCurveTo(c, d, e, f); cx.stroke(); };
const ov = (x, y, a, b, c, r) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y, a, b, r || 0, 0, 7); cx.fill(); };
let gaps = [], tint = [150, 210, 90];
const _ld = load;
load = function (n) { _ld(n); gaps = []; if (n !== 100) return; const q = LV[100].p.filter(a => a[1] === 400).sort((a, b) => a[0] - b[0]); for (let i = 1; i < q.length; i++) { const x = q[i - 1][0] + q[i - 1][2]; if (q[i][0] - x > 20) gaps.push([x, q[i][0]]); } };

// plano médio: ponte de madeira ao longe, samambaias e pedras cobertas de musgo na linha da água
const _f = PANT.fundo;
PANT.fundo = lay => {
  _f(lay);
  lay(.72, x0 => each(x0, 1100, (x, k) => { if (k % 2) return; cx.globalAlpha = .55;
    for (let i = 0; i < 9; i++) { cx.fillStyle = '#3b2e1c'; cx.fillRect(x + i * 34, 372, 30, 9); if (i % 3 === 0) cx.fillRect(x + i * 34 + 10, 372, 7, 70); }
    ln(x, 350, x + 150, 372, x + 306, 350, 3, '#4a3a24'); cx.globalAlpha = 1; }));
  lay(.88, x0 => each(x0, 210, (x, k) => { cx.globalAlpha = .8;
    ov(x, 446, 46 + hs(k) * 30, 20, '#3c4a33'); ov(x - 6, 438, 34, 12, '#5d7a43');
    for (let i = -3; i <= 3; i++) ln(x + i * 6, 446, x + i * 14, 400 - hs(k + i) * 24, x + i * 24, 416 - hs(k + i) * 20, 4, '#3f7a2c');
    if (k % 3 === 0) { ov(x + 70, 441, 70, 7, '#5a4026'); ov(x + 138, 441, 6, 7, '#7a5a38'); }
    cx.globalAlpha = 1; }));
};

const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; if (p.y > 560) return;
  const lo = p.x - W / S - 80, hi = p.x + W / S + 80, cur = PAL.filter(r => r[0] <= p.x).pop()[1];
  tint = tint.map((v, i) => v + (cur[i] - v) * .02);
  cx.save();
  // água: brilho, reflexos de troncos e faíscas de sol (só nos vãos visíveis)
  gaps.filter(g => g[1] > lo && g[0] < hi).forEach(([a, b]) => {
    cx.save(); cx.beginPath(); cx.rect(a, 446, b - a, 130); cx.clip();
    const g = cx.createLinearGradient(0, 446, 0, 570); g.addColorStop(0, 'rgba(210,235,170,.28)'); g.addColorStop(1, 'rgba(20,40,30,.35)'); cx.fillStyle = g; cx.fillRect(a, 446, b - a, 130);
    for (let x = Math.max(a, Math.floor(lo / 60) * 60); x < Math.min(b, hi); x += 60) { const k = x / 60, w = Math.sin(fr * .04 + k) * 5; cx.fillStyle = 'rgba(15,25,12,.22)'; cx.fillRect(x + w, 450, 14, 40 + hs(k) * 50); cx.fillStyle = 'rgba(255,245,190,' + (.25 + .25 * Math.sin(fr * .09 + k * 3)) + ')'; cx.fillRect(x + 20 + w * 2, 456 + hs(k + 2) * 40, 18, 2); }
    cx.strokeStyle = 'rgba(235,255,210,.45)'; cx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { cx.beginPath(); for (let x = Math.max(a, lo); x < Math.min(b, hi); x += 16) cx[x <= Math.max(a, lo) ? 'moveTo' : 'lineTo'](x, 452 + i * 12 + Math.sin(fr * .05 + x * .03 + i) * 2.5); cx.stroke(); }
    cx.restore();
  });
  // lama e vegetação rasteira sobre o chão
  each(lo, 75, (x, k) => { if (x > 8600 || !LV[100].p.some(q => q[1] === 400 && x > q[0] + 10 && x < q[0] + q[2] - 10)) return;
    if (k % 3 === 0) { ov(x, 404, 34 + hs(k) * 24, 5, '#4a3a24'); ov(x - 6, 402, 18, 2.5, 'rgba(255,255,255,.12)'); }
    for (let i = 0; i < 3; i++) ln(x + i * 5, 401, x + i * 5 + Math.sin(fr * .04 + k + i) * 3 + (Math.abs(p.x - x) < 40 ? 5 : 0), 388 - hs(k + i) * 6, x + i * 7, 380 - hs(k + i) * 10, 2.5, i % 2 ? '#4f8a2e' : '#3a6b22'); });
  // luz da região + névoa em camadas
  cx.fillStyle = 'rgba(' + tint.map(Math.round) + ',.10)'; cx.fillRect(p.x - W / S, -150, 2 * W / S, 800);
  for (let i = 0; i < 3; i++) { const fx = lo + ((fr * (.25 + i * .12) + i * 400) % (hi - lo + 600)) - 300, g = cx.createRadialGradient(fx, 420 - i * 16, 10, fx, 420 - i * 16, 230); g.addColorStop(0, 'rgba(205,220,190,.17)'); g.addColorStop(1, 'rgba(205,220,190,0)'); cx.fillStyle = g; cx.fillRect(fx - 240, 190, 480, 300); }
  // primeiro plano com paralaxe: folhas grandes embaixo e cipós no alto
  const pa = x => x + (x - p.x) * .35;
  each(lo, 380, (x, k) => { if (x > 8600) return; const X = pa(x), s = 1 + hs(k) * .5; cx.globalAlpha = .9;
    for (let i = -3; i <= 3; i++) ln(X, 560, X + i * 36 * s, 520 - Math.abs(i) * 6 * s + Math.sin(fr * .03 + k + i) * 4, X + i * 70 * s, 500 + Math.abs(i) * 24 * s, 7, '#10200f');
    ov(X + 40, 560, 60, 16, '#0f1a0c'); cx.globalAlpha = 1; });
  each(lo, 520, (x, k) => { if (x > 8600) return; const X = pa(x), l = 60 + hs(k + 8) * 90, w = Math.sin(fr * .025 + k) * 10;
    ln(X, -80, X + w, l / 2, X + w * 1.6, l, 5, 'rgba(18,40,16,.8)'); ov(X + w * 1.6, l + 4, 7, 11, 'rgba(25,70,25,.8)', .4); });
  cx.restore();
};
})();

// ===== parte 6: percurso interno da caverna (degraus de pedra sob as estalactites) =====
(() => {
const B = Matter.Bodies, C = Matter.Composite; let pedras = [];
const _ld = load;
load = function (n) {
  _ld(n); pedras = [];
  if (n !== 100 || !jrCv) return;
  pedras = [[175, 40], [410, 60]].map(([dx, h]) => { const b = B.rectangle(jrCv.x0 + dx, 800 - h / 2, 70, h, { isStatic: true, friction: 1 }); b.label = 'pedra'; b.h = h; C.add(world, b); return b; });
};
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || !jrCv || !jrInCave(R.t.position)) return;
  pedras.forEach(b => { const x = b.position.x, y = b.position.y; cx.fillStyle = '#14180c'; cx.beginPath(); cx.roundRect(x - 38, y - b.h / 2 - 3, 76, b.h + 6, 12); cx.fill(); cx.fillStyle = '#6d6a78'; cx.beginPath(); cx.roundRect(x - 35, y - b.h / 2, 70, b.h, 10); cx.fill(); cx.fillStyle = '#8b8898'; cx.fillRect(x - 28, y - b.h / 2 + 3, 40, 5); });
};
})();

// ===== parte 7: mais variedade — palmeiras, ciprestes com raízes, raios de luz, bromélias, taboas, cogumelos, vitórias-régias, musgo, folhas e poeira =====
(() => {
const INK = '#14180c';
const each = (x0, step, fn) => { for (let k = Math.floor(x0 / step) - 1; k * step < x0 + W / S + step; k++) fn(k * step + hs(k * 7.1) * step * .55, k); };
const ln = (a, b, c, d, e, f, w, col) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(a, b); cx.quadraticCurveTo(c, d, e, f); cx.stroke(); };
const ov = (x, y, a, b, c, r) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y, a, b, r || 0, 0, 7); cx.fill(); };
let gaps = [], solo = [];
const _ld = load;
load = function (n) { _ld(n); gaps = []; solo = []; if (n !== 100) return; solo = LV[100].p.filter(a => a[1] === 400).sort((a, b) => a[0] - b[0]); for (let i = 1; i < solo.length; i++) { const x = solo[i - 1][0] + solo[i - 1][2]; if (solo[i][0] - x > 20) gaps.push([x, solo[i][0]]); } };
const chao = x => x < 8600 && solo.some(q => x > q[0] + 12 && x < q[0] + q[2] - 12);

const _f = PANT.fundo;
PANT.fundo = lay => {
  _f(lay);
  lay(.4, x0 => { cx.globalCompositeOperation = 'lighter'; each(x0, 330, (x, k) => { const w = Math.sin(fr * .005 + k) * 18, a = .045 + .03 * Math.sin(fr * .012 + k * 2); cx.fillStyle = 'rgba(255,240,170,' + a + ')'; cx.beginPath(); cx.moveTo(x, -40); cx.lineTo(x + 70, -40); cx.lineTo(x - 140 + w, 450); cx.lineTo(x - 260 + w, 450); cx.fill(); }); cx.globalCompositeOperation = 'source-over'; });
  lay(.45, x0 => each(x0, 640, (x, k) => { const d = k % 2 ? 1 : -1, sw = Math.sin(fr * .015 + k) * 6, col = '#1f3320';
    if (k % 3) { cx.globalAlpha = .85; ln(x, 440, x + 26 * d, 300, x + 50 * d + sw * .3, 150, 15, col);        // palmeira inclinada
      for (let i = 0; i < 8; i++) { const a = -2.7 + i * .55, L = 80 + hs(k + i) * 25; ln(x + 50 * d, 150, x + 50 * d + Math.cos(a) * L * .6 + sw, 150 + Math.sin(a) * L * .6 - 22, x + 50 * d + Math.cos(a) * L + sw * 2, 150 + Math.sin(a) * L * .6 + 26, 5, col); } }
    else { cx.globalAlpha = .8; ln(x, 440, x - 8, 300, x + 4, 190, 30, col); ov(x + 4 + sw, 180, 80, 30, col);     // cipreste com "joelhos"
      for (let i = -4; i <= 4; i++) ov(x + i * 20, 436, 5, 12 + hs(k + i) * 10, col); }
    cx.globalAlpha = 1; }));
};

const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; if (p.y > 560) return;
  const lo = p.x - W / S - 80, hi = p.x + W / S + 80, pa = x => x + (x - p.x) * .35;
  cx.save();
  each(lo, 120, (x, k) => { if (!chao(x)) return; const v = Math.sin(fr * .035 + k) * 3 + (Math.abs(p.x - x) < 40 ? 4 : 0), t = k % 5;
    if (t === 0) for (let i = -3; i <= 3; i++) ln(x, 401, x + i * 8 + v, 372 - Math.abs(i) * 2, x + i * 15 + v * 2, 378 + Math.abs(i) * 6, 4, i % 2 ? '#2f7a35' : '#9a2f3a');   // bromélia
    else if (t === 1) { ln(x, 401, x - 20 + v, 340, x - 62 + v * 2, 352, 9, '#2d6e2a'); ln(x, 401, x + 10 + v, 330, x + 52 + v * 2, 346, 9, '#3a8a32'); }               // folha de bananeira
    else if (t === 2) for (let i = 0; i < 3; i++) { ln(x + i * 9, 401, x + i * 9 + v, 365, x + i * 10 + v * 1.5, 350 - i * 6, 2.5, '#3f6a2a'); ov(x + i * 10 + v * 1.5, 340 - i * 6, 3.5, 11, '#6b4320'); }  // taboa
    else if (t === 3) { [[0, 12], [14, 8], [-12, 7]].forEach(([dx, r]) => { ov(x + dx, 400 - r * .6, 2.5, r * .7, '#e8dcc0'); ov(x + dx, 399 - r, r, r * .6, '#c0392b'); ov(x + dx - 2, 399 - r, 2, 1.5, '#fff'); }); ov(x, 400, 26, 6, 'rgba(160,255,200,' + (.08 + .05 * Math.sin(fr * .06 + k)) + ')'); } });  // cogumelos
  gaps.filter(g => g[1] > lo && g[0] < hi).forEach(([a, b]) => each(Math.max(a, lo), 150, (x, k) => { if (x < a + 20 || x > b - 20 || x > hi) return; const w = Math.sin(fr * .03 + k) * 3;
    ov(x + w, 452, 24, 5, '#2f6a2a'); ov(x + w + 8, 450, 8, 3, '#1b3d19'); if (k % 3 === 0) { ov(x + w - 4, 446, 6, 4, '#ff7fb5'); ov(x + w - 4, 444, 3, 3, '#ffe27a'); } }));
  each(lo, 70, (x, k) => { const y = 120 + hs(k) * 260 + Math.sin(fr * .012 + k) * 22, X = x + Math.sin(fr * .008 + k * 2) * 30; ov(X, y, 1.6, 1.6, 'rgba(255,245,190,.55)'); });     // poeira de luz
  for (let i = 0; i < 6; i++) { const t = (fr * .5 + i * 130) % 780, X = p.x - W / S + ((i * 331 + t * 1.3) % (2 * W / S)), Y = -20 + t * .6, r = fr * .04 + i; ov(X + Math.sin(r) * 18, Y, 7, 3, i % 2 ? '#5f8a2a' : '#9a8a2a', r); }   // folhas caindo
  each(lo, 260, (x, k) => { const X = pa(x), w = Math.sin(fr * .02 + k) * 6; for (let i = 0; i < 5; i++) ln(X + i * 9, -30, X + i * 9 + w, 30 + hs(k + i) * 20, X + i * 9 + w * 1.7, 60 + hs(k + i * 3) * 70, 3, 'rgba(130,150,110,.5)'); });   // musgo pendurado
  cx.restore();
};
})();

// ===== parte 8: bola de espinhos não atravessa caixas (ela quica em cima) =====
Matter.Events.on(engine, 'beforeUpdate', () => {
  if (lvl !== 100) return;
  const caixas = Matter.Composite.allBodies(world).filter(b => b.label === 'caixa' || b.label === 'crate');
  saws.forEach(s => {
    if (s.b.plugin.k !== 'saw') return;
    const x = s.b.position.x, r = 34; let y = s.b.position.y;   // 34 = ponta dos espinhos
    caixas.forEach(c => {
      const { min, max } = c.bounds, dx = Math.max(min.x - x, 0, x - max.x);
      if (dx < r && s.y < max.y) y = Math.min(y, min.y - Math.sqrt(r * r - dx * dx));
    });
    if (y !== s.b.position.y) Matter.Body.setPosition(s.b, { x, y });
  });
});

// ===== parte 9: o bicho que acabou de tirar um coração fica vermelha e com alerta =====
(() => {
let antes = 0;
Matter.Events.on(engine, 'beforeUpdate', () => { antes = hearts; });
Matter.Events.on(engine, 'collisionStart', e => {
  if (lvl !== 100 || hearts >= antes) return;
  e.pairs.forEach(({ bodyA, bodyB }) => [[bodyA, bodyB], [bodyB, bodyA]].forEach(([a, b]) => {
    if (a.plugin && a.plugin.r && (birds.some(o => o.b === b) || gms.some(o => o.b === b))) b.plugin.atk = fr;
  }));
});
})();

// alertas desenhados por último, para o cenário não esconder
{
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  cx.save(); cx.lineJoin = 'round'; cx.lineWidth = 3; cx.textAlign = 'center'; cx.font = '900 19px sans-serif';
  jrAlertas.splice(0).forEach(([x, y]) => {
    const a = y + Math.sin(fr * .25) * 3;
    cx.strokeStyle = ink; cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.moveTo(x, a - 26); cx.lineTo(x + 17, a + 4); cx.lineTo(x - 17, a + 4); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#c0102a'; cx.fillText('!', x, a);
  });
  cx.restore();
};
}

// ===== parte 10: a baladeira derruba o macaco =====
(() => {
BICHO.push('macaco');
const _ld = load;
load = function (n) { _ld(n); if (LV[100]) LV[100].mk.forEach(m => { m.corpo = null; m.atk = undefined; }); };   // recarregou: o macaco volta
Matter.Events.on(engine, 'beforeUpdate', () => {
  if (lvl !== 100) return;
  LV[100].mk.forEach(m => {
    const [x0, len, ph] = m, a = Math.sin(fr * .035 + ph) * .45, x = x0 + Math.sin(a) * len, y = -100 + Math.cos(a) * len;
    if (!m.corpo) {   // alvo sem colisão: o dano do macaco continua sendo calculado à parte
      m.corpo = Matter.Bodies.circle(x, y, 16, { isStatic: true, isSensor: true, collisionFilter: { category: 0, mask: 0 } });
      m.corpo.label = 'hz'; m.corpo.plugin = { k: 'macaco' }; Matter.Composite.add(world, m.corpo);
    } else if (!m.corpo.plugin.dead) Matter.Body.setPosition(m.corpo, { x, y });
  });
});
})();

// ===== parte 11: armário (esconderijo + 1 coração) e caixas com prêmio =====
(() => {
const INK = '#14180c', abertas = new Set();
let alvo = null, dentro = null, recarga = 0, tr = null;
const bt = document.createElement('button'); bt.type = 'button';
bt.style.cssText = 'position:fixed;left:50%;top:31%;transform:translateX(-50%);z-index:6;display:none;padding:12px 20px;border:3px solid #3a1c06;border-radius:14px;background:#ffc22e;color:#2a1511;font:900 17px "Trebuchet MS",sans-serif;touch-action:manipulation';
document.body.appendChild(bt);
const aviso = (t, d) => { tm = t; tt = d || 130; };
const caixas = () => Matter.Composite.allBodies(world).filter(b => b.label === 'caixa' && b.o);
const sair = () => { const b = dentro.b, x = b.position.x, p = R.t.position;   // sai pelo lado em que entrou, sem se enroscar no armário
  R.parts.forEach(q => Matter.Body.translate(q, { x: x + dentro.lado * 55 - p.x, y: 0 })); b.isSensor = false; Matter.Body.setStatic(b, false); dentro = null; recarga = fr + 360; inv = fr + 45; };
const usar = () => {
  if (dentro) return sair();
  const b = alvo; if (!b) return;
  if (b.o.t === 'a') {
    if (fr < recarga) return aviso('🚪 O armário ainda está fechando…', 80);
    dentro = { b, ate: fr + 240, lado: R.t.position.x < b.position.x ? -1 : 1 }; Matter.Body.setStatic(b, true); b.isSensor = true;
    if (!abertas.has(b.o) && hearts < 3) { abertas.add(b.o); hearts++; updHud(); aviso('🚪 Escondido! Achou 1 coração ❤️', 160); }
    else aviso('🚪 Escondido! Pule ou toque para sair', 160);
    SFX.play('spring');
  } else {
    abertas.add(b.o); const r = Math.random();
    if (r < .2 && hearts < 3) { hearts++; aviso('📦 1 coração ❤️'); }
    else if (r < .4) { pw.sp = Math.max(pw.sp, 360); aviso('📦 Correr mais rápido por 6 s!'); }
    else if (r < .55) { pw.sh = Math.max(pw.sh, 300); aviso('📦 Escudo por 5 s!'); }
    else { const k = 3 + Math.floor(Math.random() * 6); coins += k; sc(); aviso('📦 ' + k + ' moedas!'); }
    pickFx('coin', b.position.x, b.position.y - 30); updHud();
  }
};
bt.onclick = usar;
addEventListener('keydown', e => { if (e.code === 'KeyV' && !e.repeat && bt.style.display !== 'none') usar(); });
const _ld = load;
load = function (n) { _ld(n); dentro = null; alvo = null; recarga = 0; bt.style.display = 'none'; if (raceSt !== 'go') abertas.clear(); };
const _st = shortTick;
shortTick = function (now) {
  _st(now);
  alvo = null;
  if (lvl !== 100 || !R || st !== 'play' || raceSt !== 'go') { dentro = null; bt.style.display = 'none'; return; }
  const p = R.t.position;
  if (dentro) {
    if (fr > dentro.ate || puloTecla()) sair();
    else { inv = Math.max(inv, fr + 10); R.parts.forEach(q => Matter.Body.setVelocity(q, { x: 0, y: q.velocity.y })); const dx = dentro.b.position.x - p.x; if (Math.abs(dx) > 2) R.parts.forEach(q => Matter.Body.translate(q, { x: dx, y: 0 })); }
  }
  if (!dentro) alvo = caixas().find(b => (b.o.t === 'a' || !abertas.has(b.o)) && Math.abs(b.position.x - p.x) < 75 && Math.abs(b.position.y - p.y) < 90) || null;
  bt.style.display = dentro || alvo ? 'block' : 'none';
  const txt = dentro ? '🚪 Sair (V)' : alvo ? (alvo.o.t === 'a' ? '🚪 Esconder (V)' : '📦 Abrir (V)') : '';
  if (bt.textContent !== txt) bt.textContent = txt;
};
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R) return;
  tr = cx.getTransform();
  cx.save();
  caixas().forEach(b => { if (b.o.t !== 'a' && abertas.has(b.o)) { cx.save(); cx.translate(b.position.x, b.position.y); cx.rotate(b.angle); cx.fillStyle = '#3a2810'; cx.fillRect(-22, -22, 44, 20); cx.restore(); } });
  cx.restore();
};
// escondido: o armário é desenhado de novo, por cima do boneco
const _draw = draw;
draw = function () {
  tr = null; _draw.apply(this, arguments);
  if (!dentro || !tr) return;
  const b = dentro.b; cx.save(); cx.setTransform(tr); cx.translate(b.position.x + (fr % 50 < 6 ? 2 : 0), b.position.y);
  cx.lineWidth = 3; cx.strokeStyle = INK; cx.fillStyle = '#c0392b'; cx.fillRect(-28, -58, 56, 100); cx.strokeRect(-28, -58, 56, 100);
  cx.fillStyle = '#e25a49'; [-24, 2].forEach(x => { cx.fillRect(x, -52, 22, 90); cx.strokeRect(x, -52, 22, 90); });
  cx.fillStyle = INK; cx.fillRect(-12, -38, 24, 10);
  if (fr % 90 > 8) { cx.fillStyle = '#fff'; [-5, 5].forEach(x => { cx.beginPath(); cx.arc(x, -33, 3, 0, 7); cx.fill(); }); }
  cx.restore();
};
})();


// ===== parte 17: cada bot é um jogador: boneco próprio (igual ao do player), mesma física e decisões próprias =====
(() => {
const M = Matter, MB = M.Body, C = M.Composite;
let solidos = [];
const raio = (x0, y0, x1, y1) => M.Query.ray(solidos, { x: x0, y: y0 }, { x: x1, y: y1 }, 4).length > 0;
const criar = (x, y) => {
  const antigos = new Set(C.allConstraints(world)), r = mkRag(x, y);
  r.parts.forEach(q => { q.label = 'bot'; q.plugin = { bot: 1 }; });   // as colisões do seu personagem ignoram o bot
  r.cs = C.allConstraints(world).filter(c => !antigos.has(c));
  return r;
};
const apagar = b => { if (b.rag) { [...b.rag.parts, ...b.rag.cs].forEach(o => C.remove(world, o)); b.rag = null; } };
const vel = (r, x, y) => r.parts.forEach(q => MB.setVelocity(q, { x: x === null ? q.velocity.x : x, y: y === null ? q.velocity.y : y }));
const mirar = (q, a, k) => MB.setAngularVelocity(q, (a - q.angle) * k);
const comandos = b => {                        // um passo de física de um bot
  const r = b.rag, t = r.t, p = t.position, m = b.mente, D = BOTD[botDif] || BOTD.dificil;
  const T = window.trBot, A = window.aguaBot, w = A.ler(), poco = A.B.x + A.B.w;
  const g = raio(p.x - 4, p.y + 30, p.x - 4, p.y + 47) || raio(p.x + 4, p.y + 30, p.x + 4, p.y + 47);
  // decisão: para onde ir e quando pular
  if (Math.abs(p.x - A.MASC) < 34 && p.y > 300) b.snork = 1;
  if (!w.t0 && Math.abs(p.x - A.ALAV) < 30 && p.y > 300) A.puxar();
  let d = !w.t0 && b.snork && p.x > A.ALAV && p.x < A.M.x ? -1 : 1;
  if (b.stun > performance.now()) d = 0;
  // prensa: perto dela, o bot decide uma vez se espera o golpe passar
  const antesPrensa = p.x > PRENSA - 90 && p.x < PRENSA - 45;
  if (!antesPrensa) m.esperaPrensa = null;
  else if (m.esperaPrensa == null) m.esperaPrensa = Math.random() < D.dodge;
  if (antesPrensa && m.esperaPrensa && fr % 260 > 150 && fr % 260 < 228) d = 0;
  const molhado = b.snork && p.x > poco && p.x < A.M.x && p.y > w.nivel - 14 || pools.some(q => p.x > q.x && p.x < q.x + q.w && p.y > q.y && p.y < q.y + q.h);
  const semMascara = !b.snork && w.t0 && w.nivel < 398 && p.x > poco && p.x < A.M.x && p.y > w.nivel - 14;
  if (semMascara && w.nivel < p.y - 36) { if (++m.afog > 300) { m.afog = 0; botDie(b, performance.now()); return; } } else m.afog = 0;
  const pular = g && d && !molhado && (m.pulo || raio(p.x, p.y + 20, p.x + 28 * d, p.y + 20) || !raio(p.x + 36 * d, p.y + 20, p.x + 36 * d, p.y + 120));
  m.pulo = false;
  // comandos iguais aos do jogador
  const max = 3.9 * Math.min(1, D.v * b.sk / 234) * (b.slowU > performance.now() ? b.slowF : 1) * (semMascara ? .6 : 1), k = g ? .18 : .06;
  r.parts.forEach(q => MB.setVelocity(q, { x: q.velocity.x + (d * max - q.velocity.x) * k, y: q.velocity.y }));
  if (pular && fr - m.pulou > 20) { m.pulou = fr; vel(r, null, -9.9); }
  if (climbs.some(c => p.x > c.x - 6 && p.x < c.x + c.w + 4 && p.y > c.y - 48 && p.y < c.y + c.h + 40)) vel(r, null, -2.4);
  if (molhado) vel(r, null, t.velocity.y * .88 + ((b.snork && w.t0 && p.x > poco && p.x < A.M.x ? w.nivel : p.y - 20) + 6 - p.y) * .014 - .7);
  // mola dos troncos: mesmo lançamento do jogador
  if (!m.voo && Math.abs(p.x - T.MOLA) < 30 && p.y > 320) m.voo = { k: 0, y: p.y };
  if (m.voo) {
    const v = m.voo, alvo = T.toras[0].b.position.x - 40; v.k++;
    const nx = v.k <= 26 ? p.x : Math.min(alvo, p.x + 9), ny = v.k <= 26 ? v.y - (v.y - 85) * Math.sin(v.k / 26 * Math.PI / 2) : 85;
    vel(r, nx - p.x, ny - p.y); if (nx >= alvo) { m.voo = null; vel(r, 0, 0); }
  }
  // o tronco balança e leva o bot junto, como leva você
  const tora = g && T.toras.find(q => Math.abs(p.x - q.b.position.x) < q.w / 2 && Math.abs(p.y + 41 - T.altura(q, p.x)) < 16);
  if (tora && m.tora === tora) r.parts.forEach(q => MB.translate(q, { x: tora.b.position.x - m.tx, y: 0 }));
  m.tora = tora; if (tora) m.tx = tora.b.position.x;
  // equilíbrio e passada
  MB.setAngularVelocity(t, t.angularVelocity * .88 - t.angle * (g ? .05 : .015));
  [r.ll, r.lr, r.al, r.ar].forEach(q => MB.setAngularVelocity(q, q.angularVelocity * .85 - q.angle * .05));
  MB.setAngularVelocity(r.h, r.h.angularVelocity * .6 - r.h.angle * .12);
  if (g && d) {
    m.fase += .16 + Math.abs(t.velocity.x) * .045; const s = Math.sin(m.fase), a = .7 * Math.min(1, .5 + Math.abs(t.velocity.x) / 5);
    mirar(r.ll, s * a, .4); mirar(r.lr, -s * a, .4); mirar(r.al, -s * a * .9, .35); mirar(r.ar, s * a * .9, .35);
    MB.setAngularVelocity(t, t.angularVelocity + (d * .07 - t.angle) * .06);
  }
};
M.Events.on(engine, 'beforeUpdate', () => {
  if (lvl !== 100 || raceSt !== 'go' || paused || !window.trBot.toras.length) return;
  solidos = C.allBodies(world).filter(q => q.isStatic && !q.isSensor && q.label !== 'coin');
  bots.forEach(b => { if (b.rag && !b.dying && !b.fin) comandos(b); });
});
// mesmos perigos e mesmas áreas de acerto do jogador
const perigos = (b, now) => {
  const L = LV[100], r = b.rag, p = r.t.position, k = fr % 260;
  const perto = (q, raio) => q && Math.hypot(p.x - q.x, p.y - q.y) < raio;
  if (Math.abs(p.x - PRENSA) < 38 && p.y < 420 && jrPrensaY() > p.y - 20 && k >= 190 && k < 225) botHurt(b, now, 1);
  if (jrT && fr - jrT > 500) jrT = 0;
  if (!jrT && Math.abs(p.x - TNT) < 120 && p.y < 420) jrT = fr;
  if (jrT && fr - jrT >= 100 && fr - jrT < 110 && Math.hypot(p.x - TNT, p.y - 380) < 80) botHurt(b, now, 1);
  (L.mk || []).forEach(m => {
    if (m.corpo && m.corpo.plugin.dead) return;
    const [x0, ln, ph] = m, a = Math.sin(fr * .035 + ph) * .45;
    if (perto({ x: x0 + Math.sin(a) * ln, y: -110 + Math.cos(a) * ln + 10 }, 36)) botHurt(b, now, 1);
  });
  (L.gp || []).forEach(q => { if (perto(jrPir(q.i, q.gx, q.gw), 32)) botHurt(b, now, 1); });
  (L.fg || []).forEach((f, i) => {
    const q = jrFrog(f, i);
    if (q.dead || !perto(q, 34)) return;
    if (r.t.velocity.y > 1 && p.y < q.y - 10) { f[2] = fr + 500; vel(r, null, -9); } else botHurt(b, now, 1);
  });
};
const pose = r => { const l = q => [q.position.x, q.position.y, q.angle]; return [1, ...l(r.al), ...l(r.ar), ...l(r.ll), ...l(r.lr), ...l(r.t), ...l(r.h)].map(v => Math.round(v * 100) / 100); };
let donos = [];
const _bt = botTick;
botTick = function (now) {
  donos.filter(b => !bots.includes(b)).forEach(apagar); donos = bots.slice();
  if (lvl !== 100 || raceSt !== 'go' || paused) { if (lvl !== 100 || raceSt !== 'go') bots.forEach(apagar); return _bt(now); }
  const L = LV[lvl], D = BOTD[botDif] || BOTD.dificil, T = window.trBot, queda = D.fall;
  const antes = bots.map(b => ({ x: b.x, y: b.y, j: b.jumpT }));
  D.fall = 0;                                  // quem decide a queda é a física
  try { _bt(now); } finally { D.fall = queda; }
  bots.forEach((b, i) => {
    const a = antes[i];
    // morte, chegada, corda, caverna, canhão e portal seguem a lógica que já existia
    if (b.dying || b.fin || b.rp || b.cv || (b.fly && b.fly.until > now) || Math.abs(b.x - a.x) > 40) return apagar(b);
    if (!b.rag || !C.allBodies(world).includes(b.rag.t)) { b.rag = criar(a.x, a.y - 2); b.mente = { afog: 0, pulou: 0, fase: 0, melhor: a.x, desde: now }; }
    const m = b.mente, p = b.rag.t.position;
    if (b.jumpT !== a.j) m.pulo = true;
    b.jumpT = 0; b.x = p.x; b.y = p.y;
    if (p.x > m.melhor + 40) { m.melhor = p.x; m.desde = now; b.quedas = 0; }
    const noTronco = p.x > T.MOLA + 60 && p.x < T.FIM;
    if (p.y > (noTronco ? T.QUEDA : 620)) { b.quedas = (b.quedas || 0) + 1; apagar(b); botDie(b, now); if (noTronco) b.x = T.VOLTA_X + 350; return; }
    if (now - m.desde > 9000 || b.quedas >= 3) {   // proteção contra travar
      let x = p.x + 140; while (botGround(L, x, b).air) x += 20;
      apagar(b); b.x = x; b.y = botGround(L, x, b).y - 4; b.quedas = 0; return;
    }
    perigos(b, now);
    const peer = botPeers.find(q => q.peer === b.peer);
    if (peer && peer.presence.p) {
      peer.presence.p = pose(b.rag);
      const A = window.aguaBot, w = A.ler();
      const naAgua = w.nivel < 398 && p.x > A.B.x + A.B.w && p.x < A.M.x && p.y > w.nivel - 14;
      peer.presence.pant = { r: raceId, bot: 1, m: b.snork ? 1 : 0, b: b.snork && naAgua ? 1 : 0, ag: 0 };
    }
  });
};
})();

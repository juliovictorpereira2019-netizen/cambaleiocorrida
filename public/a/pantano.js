// Reforma do Pântano do Jacaré (mapa 100). Nada aqui afeta os outros mapas.
window.PGO = { g: 0 }; window.PF = () => fr - (PGO.g || fr);
(() => {
const INK = '#14180c', TORAS = [{ x: 5290, f: 0 }];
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
const PLAT = [{ x: 4815, w: 70, a: 0 }, { x: 4920, w: 70, a: 5 }, { x: 5025, w: 70, a: 0 }, { x: 3635, w: 90, g: .12 }, { x: 10620, w: 80, g: .1 }];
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
  const j = jato(); if (Math.abs(p.x - 9945) < 30 && j.k > 180 && Math.abs(p.y - j.y) < 34) hurt('🐊 O jacaré saltador te pegou!', 1);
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
  // jacaré saltador da reta final: bolhas avisam
  const j = jato();
  if (j.k > 120 && j.k <= 180) for (let i = 0; i < 4; i++) el(9925 + i * 13, 440 - (fr * 2 + i * 9) % 24, 4, 4, '#cde08a');
  if (j.k > 180) { el(9945, j.y + 12, 20, 30, '#5b8f31'); [-1, 1].forEach(d => { el(9945 + d * 11, j.y - 26, 8, 22, '#5b8f31', d * .4); el(9945 + d * 9, j.y + 2, 5, 5, '#ffe14d'); }); }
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
const INK = '#14180c', INI = 8600, FIM = 11100;
const PLACAS = [[8620, '⚠️ Tábuas podres', 'Não pare!'], [9130, '🪵 Tronco no balanço', 'Vá junto!'], [9500, '🐍 Cobra solta', 'Use as caixas'], [10060, '🔨 Esmagadores', 'Espere subir'], [10340, '🔺 Espinhos', 'Pule alto'], [10720, '🥥 Chuva de cocos', 'Olhe a sombra']];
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

// ===== parte 3: desafios no estilo do vídeo (caixas e armário empurráveis, tora presa por molas) =====
(() => {
const INK = '#14180c', B = Matter.Bodies, C = Matter.Composite, K = Matter.Constraint;
const CAIXAS = [{ x: 4350, y: 370, w: 60, h: 60, t: 'c' }, { x: 8320, y: 358, w: 56, h: 84, t: 'a' }, { x: 9580, y: 370, w: 60, h: 60, t: 'c' }, { x: 9760, y: 370, w: 60, h: 60, t: 'c' }];
const MOLAS = [[9255, 130], [9375, 130]];
let cx_ = [], tora = null;
const _ld = load;
load = function (n) {
  _ld(n); cx_ = []; tora = null;
  if (n === 100 && LV[100].ms.some(m => m[0] === 9290)) { LV[100].ms = LV[100].ms.filter(m => m[0] !== 9290); _ld(n); }   // a tora móvel vira a tora de molas
  if (n !== 100) return;
  cx_ = CAIXAS.map(o => { const b = B.rectangle(o.x, o.y, o.w, o.h, { density: o.t === 'a' ? .0016 : .0009, friction: .5, frictionStatic: .7, chamfer: { radius: 2 } }); b.label = 'caixa'; b.o = o; C.add(world, b); return b; });
  tora = B.rectangle(9315, 404, 200, 26, { isStatic: true, friction: 1, frictionStatic: 3 }); tora.label = 'toramola'; C.add(world, tora);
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
  const T = PF() % 1800; nivel = T < 600 ? N0 : T < 780 ? N0 - (N0 - N1) * (T - 600) / 180 : T < 1500 ? N1 : T < 1680 ? N1 + (N0 - N1) * (T - 1500) / 180 : N0;
  on = nivel < N0; fluxo = T >= 600 && T < 780;
  if (T === 540 && p.x > 7800 && p.x < 9600) { tm = '🌊 Atenção: o cano vai abrir e a maré do lago vai subir!'; tt = 200; }
  if (T === 600) SFX.play('splash');
  if (T >= 1500 && criadas) { flut.forEach(b => C.remove(world, b)); flut = []; criadas = false; }
  if (on && nivel <= N1 && !criadas) { criadas = true; flut = [8720, 8900, 9080].map(x => { const b = B.rectangle(x, 300, 56, 56, { density: .0012, friction: .6, frictionAir: .02 }); b.label = 'caixa'; C.add(world, b); return b; }); }
  flut.forEach(b => { if (b.position.y > nivel - 6) { Matter.Body.setVelocity(b, { x: b.velocity.x * .97, y: b.velocity.y * .85 + (nivel - 22 - b.position.y) * .014 }); } });
  if (on && nivel < N0 - 20 && p.x > G0 && p.x < G1 && p.y > nivel - 14) {   // nadando
    jrVel(null, R.t.velocity.y * .88 + (nivel + 6 - p.y) * .014 - (puloTecla() ? .7 : 0)); ground = fr; air = 70;
  }
  const pj = puloTecla(); if (jrC.on && fr - jrC.f0 < 24 && pj && !pjAnt) { jrC = { on: 0 }; jrW = null; jrVel(null, -12); inv = fr + 90; tm = '💨 Você escapou do jacaré!'; tt = 120; SFX.play('splash'); } pjAnt = pj;
  const w = fio(); if (w.ativo) bolhas(w.c).forEach(x => { if (Math.abs(p.x - x) < 24 && p.y > 300) hurt('⚡ O fio soltou uma descarga!', 1); });
};

const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
  if (Math.abs(p.x - 9030) < 1000) {
    cx.strokeStyle = INK; cx.lineWidth = 22; cx.beginPath(); cx.moveTo(8640, -80); cx.lineTo(8640, 150); cx.quadraticCurveTo(8640, 190, 8680, 190); cx.stroke();
    cx.strokeStyle = '#4e8fa8'; cx.lineWidth = 16; cx.stroke();
    if (fluxo) { cx.fillStyle = 'rgba(150,215,235,.7)'; cx.fillRect(8674, 190, 12, nivel - 190); for (let i = 0; i < 5; i++) { cx.fillStyle = '#fff'; cx.fillRect(8672 + Math.sin(fr + i) * 6, 190 + (fr * 6 + i * 70) % (nivel - 190), 4, 4); } }
    if (nivel < N0 - 2) {
      cx.fillStyle = 'rgba(70,150,170,.42)'; cx.beginPath(); cx.moveTo(G0, 540); for (let x = G0; x <= G1; x += 20) cx.lineTo(x, nivel + Math.sin(fr * .06 + x * .02) * 4); cx.lineTo(G1, 540); cx.fill();
      cx.strokeStyle = 'rgba(230,255,255,.6)'; cx.lineWidth = 2; cx.beginPath(); for (let x = G0; x <= G1; x += 20) cx[x === G0 ? 'moveTo' : 'lineTo'](x, nivel + Math.sin(fr * .06 + x * .02) * 4); cx.stroke();
    }
    flut.forEach(b => { cx.save(); cx.translate(b.position.x, b.position.y); cx.rotate(b.angle); cx.lineWidth = 3; cx.strokeStyle = INK; cx.fillStyle = '#c9983f'; cx.fillRect(-28, -28, 56, 56); cx.strokeRect(-28, -28, 56, 56); cx.strokeStyle = '#7a5520'; cx.strokeRect(-22, -22, 44, 44); cx.beginPath(); cx.moveTo(-22, -22); cx.lineTo(22, 22); cx.moveTo(22, -22); cx.lineTo(-22, 22); cx.stroke(); cx.restore(); });
  }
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

// ===== parte 13: desafios da travessia final (pêndulo, esmagadores, rei jacaré e cocos) =====
(() => {
const INK = '#14180c', PEN = { x: 9845, y: 140, l: 232 }, ESM = [[10085, 0], [10490, 100]], COCOS = [[10790, 0], [10900, 60], [11000, 120]];
let feriu = false, premiado = false;
const pend = () => { const a = Math.sin(PF() * .035) * 1.05; return { x: PEN.x + Math.sin(a) * PEN.l, y: PEN.y + Math.cos(a) * PEN.l }; };
const esm = f => { const k = (PF() + f) % 200; return { k, aviso: k >= 100 && k < 140, y: k < 140 ? 190 : k < 150 ? 190 + (k - 140) * 17 : k < 175 ? 360 : 360 - (k - 175) * 6.8 }; };   // y = base do bloco
const coco = f => { const k = (PF() + f) % 180; return { k, aviso: k >= 70 && k < 130, y: k < 130 ? -60 : -60 + (k - 130) * 11.5 }; };
const rei = () => { const k = (PF() + 90) % 210; return { k, aviso: k >= 110 && k < 160, alt: k >= 160 ? Math.sin((k - 160) / 50 * Math.PI) : 0 }; };
const _ld = load;
load = function (n) { _ld(n); feriu = false; if (raceSt !== 'go') premiado = false; };
const _st = shortTick;
shortTick = function (now) {
  _st(now);
  if (lvl !== 100 || !R || st !== 'play' || raceSt !== 'go') return;
  const p = R.t.position, dano = m => { const h = hearts; hurt(m, 6); if (hearts < h) feriu = true; };
  if (p.y > 560) return;
  const q = pend(); if (Math.hypot(p.x - q.x, p.y - q.y) < 40) dano('⛓️ O pêndulo de espinhos te pegou!');
  ESM.forEach(([x, f]) => { const e = esm(f); if (e.k >= 140 && e.k < 175 && Math.abs(p.x - x) < 36 && p.y - 30 < e.y) dano('🔨 Esmagado!'); });
  COCOS.forEach(([x, f]) => { const c = coco(f); if (c.k >= 130 && Math.abs(p.x - x) < 24 && Math.abs(p.y - c.y) < 34) dano('🥥 Coco na cabeça!'); });
  const r = rei(); if (r.alt > .35 && Math.abs(p.x - 10620) < 44 && p.y > 440 - r.alt * 150) dano('👑 O Rei Jacaré te mordeu!');
  if (!premiado && !feriu && p.x > 11090) { premiado = true; coins += 15; sc(); updHud(); tm = '🏆 Travessia perfeita! +15 moedas'; tt = 180; }
};
const aviso = (x, y) => { if (fr % 16 < 10) { cx.fillStyle = '#ffd23f'; cx.strokeStyle = INK; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 24); cx.lineTo(x - 17, y + 5); cx.lineTo(x + 17, y + 5); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = INK; cx.font = '900 18px sans-serif'; cx.textAlign = 'center'; cx.fillText('!', x, y + 1); } };
const bola = (x, y, r, c) => { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); cx.stroke(); };
const _dg = drawGhosts;
drawGhosts = function (ink) {
  _dg(ink);
  if (lvl !== 100 || !R || (raceSt !== 'go' && raceSt !== 'count')) return;
  const p = R.t.position; if (p.y > 560 || p.x < 8900) return;
  cx.save(); cx.strokeStyle = INK; cx.lineWidth = 3;
  // pêndulo
  const q = pend(); cx.fillStyle = '#4a3218'; cx.fillRect(PEN.x - 40, PEN.y - 16, 80, 16); cx.lineWidth = 7; cx.beginPath(); cx.moveTo(PEN.x, PEN.y); cx.lineTo(q.x, q.y); cx.stroke(); cx.lineWidth = 3;
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + fr * .05; cx.fillStyle = '#d8dde4'; cx.beginPath(); cx.moveTo(q.x + Math.cos(a) * 36, q.y + Math.sin(a) * 36); cx.lineTo(q.x + Math.cos(a + .35) * 20, q.y + Math.sin(a + .35) * 20); cx.lineTo(q.x + Math.cos(a - .35) * 20, q.y + Math.sin(a - .35) * 20); cx.fill(); cx.stroke(); }
  bola(q.x, q.y, 23, '#5d646d');
  // esmagadores
  ESM.forEach(([x, f]) => {
    const e = esm(f), t = e.aviso ? Math.sin(fr * 2) * 3 : 0;
    cx.fillStyle = '#4a3218'; cx.fillRect(x - 46, 40, 92, 18); cx.fillStyle = '#8a8f96'; cx.fillRect(x - 6, 58, 12, e.y - 118);
    cx.fillStyle = '#7a4e26'; cx.fillRect(x - 32 + t, e.y - 64, 64, 64); cx.strokeRect(x - 32 + t, e.y - 64, 64, 64); cx.fillStyle = '#555b63'; cx.fillRect(x - 32 + t, e.y - 16, 64, 16); cx.strokeRect(x - 32 + t, e.y - 16, 64, 16);
    cx.fillStyle = e.aviso && fr % 10 < 5 ? '#ff4d3a' : 'rgba(0,0,0,.3)'; cx.fillRect(x - 32, 394, 64, 7);
    if (e.aviso) aviso(x, 300);
  });
  // rei jacaré no vão
  const r = rei();
  if (r.aviso) { for (let i = 0; i < 7; i++) { cx.fillStyle = '#e4f5b0'; cx.beginPath(); cx.arc(10590 + i * 10, 452 - (fr * 2 + i * 11) % 30, 4, 0, 7); cx.fill(); } aviso(10620, 330); }
  if (r.alt > 0) {
    const y = 500 - r.alt * 170; cx.fillStyle = '#4f7d2c'; cx.beginPath(); cx.moveTo(10582, 540); cx.lineTo(10588, y + 40); cx.lineTo(10652, y + 40); cx.lineTo(10658, 540); cx.fill(); cx.stroke();
    [-1, 1].forEach(d => { cx.fillStyle = '#5b8f31'; cx.beginPath(); cx.moveTo(10620 + d * 8, y + 46); cx.quadraticCurveTo(10620 + d * 54, y + 10, 10620 + d * (16 + r.alt * 14), y - 46); cx.lineTo(10620 + d * 4, y + 24); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const ty = y - 28 + i * 18; cx.beginPath(); cx.moveTo(10620 + d * 22, ty); cx.lineTo(10620 + d * 8, ty + 6); cx.lineTo(10620 + d * 22, ty + 12); cx.fill(); } bola(10620 + d * 30, y + 34, 9, '#ffe14d'); });
    cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.moveTo(10600, y + 64); cx.lineTo(10600, y + 44); cx.lineTo(10610, y + 54); cx.lineTo(10620, y + 40); cx.lineTo(10630, y + 54); cx.lineTo(10640, y + 44); cx.lineTo(10640, y + 64); cx.closePath(); cx.fill(); cx.stroke();
  }
  // cocos
  COCOS.forEach(([x, f]) => {
    const c = coco(f);
    cx.fillStyle = 'rgba(0,0,0,' + (c.aviso ? .25 + (c.k - 70) / 150 : .12) + ')'; cx.beginPath(); cx.ellipse(x, 399, c.aviso ? 8 + (c.k - 70) / 3 : 8, 5, 0, 0, 7); cx.fill();
    if (c.aviso) aviso(x, 150);
    if (c.k >= 130 && c.y < 390) { bola(x, c.y, 16, '#7a5230'); [[-5, -3], [5, -3], [0, 6]].forEach(([a, b]) => { cx.fillStyle = INK; cx.beginPath(); cx.arc(x + a, c.y + b, 2.5, 0, 7); cx.fill(); }); }
  });
  cx.restore();
};
})();

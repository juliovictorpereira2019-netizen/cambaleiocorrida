// Reforma do Pântano do Jacaré (mapa 100). Nada aqui afeta os outros mapas.
(() => {
const INK = '#14180c', TORAS = [{ x: 5290, f: 0 }, { x: 9680, f: 2 }, { x: 10280, f: 4 }];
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
const pos = o => { const a = Math.sin(fr * .03 + o.f); return { x: o.x + Math.sin(a) * 205, y: 150 + Math.cos(a) * 205 }; };
const _st = shortTick;
shortTick = function (now) {
  _st(now);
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

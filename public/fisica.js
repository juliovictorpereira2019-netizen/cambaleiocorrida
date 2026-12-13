// A MESMA física roda no servidor (que manda) e no navegador (só para prever)
(function (F) {
  F.CHAO = [[0, 400, 400], [510, 400, 520], [1110, 400, 180], [1380, 320, 200], [1670, 400, 600]]; // x, y, largura
  F.META = 2150;
  F.novo = () => ({ x: 80, y: 400, vx: 0, vy: 0, chao: true, pulava: false, volta: 80, vidas: 3, fim: false });
  F.passo = (s, i) => {                       // um quadro (1/60 s); i = {e, d, p}
    const dir = (i.d ? 1 : 0) - (i.e ? 1 : 0);
    s.vx += (dir * 3.9 - s.vx) * (s.chao ? .25 : .06);
    if (i.p && !s.pulava && s.chao) s.vy = -9.9;
    s.pulava = !!i.p;
    s.vy += .28;
    let x = Math.max(12, s.x + s.vx);
    for (const [px, py, w] of F.CHAO)          // lados das plataformas
      if (s.y > py + 1 && x + 12 > px && x - 12 < px + w) { x = s.x; s.vx = 0; }
    s.x = x;
    const antes = s.y; s.y += s.vy; s.chao = false;
    for (const [px, py, w] of F.CHAO)
      if (s.x + 12 > px && s.x - 12 < px + w && antes <= py && s.y >= py) {
        s.y = py; s.vy = 0; s.chao = true; s.volta = px + 40;
      }
    if (s.y > 520) {                           // caiu na água
      const v = s.vidas > 1 ? s.vidas - 1 : 3, volta = s.vidas > 1 ? s.volta : 80;
      const chao = F.CHAO.find(([px, , w]) => volta >= px && volta <= px + w);
      Object.assign(s, { x: volta, y: chao[1], vx: 0, vy: 0, vidas: v, volta });
    }
    if (s.x >= F.META) s.fim = true;
    return s;
  };
})(typeof module === 'object' ? module.exports : (window.F = {}));

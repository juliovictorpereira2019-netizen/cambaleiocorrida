// Três fases originais para teste: 101 Vulcão, 102 Geleira, 103 Deserto
(() => {
function fase(th, montar) {
  const M = { th, lt: 500 };
  ['p','sp','cr','sw','cs','ro','sg','co','ch','cb','ms','rk','ht','lv','wt','tn','bd'].forEach(k => M[k] = []);
  let x = 0;
  const chao = w => { const s = x; M.p.push([s, 400, w]); x += w; return s; };
  const vao = w => { x += w; };
  const moedas = (a, n, y) => { for (let i = 0; i < n; i++) M.co.push([a + i * 40, y || 350]); };
  // pedras que afundam sobre um vão
  const afundam = n => { const s = x + 60; for (let i = 0; i < n; i++) { M.cb.push([s + i * 150, 400, 125]); M.co.push([s + i * 150 + 62, 345]); } x = s + n * 150; };
  const corda = () => { M.ro.push([x + 170, 110, 150]); x += 340; };
  const movel = () => { M.ms.push([x + 220, 400, 170, 95, 0, .014]); x += 440; };
  montar({ M, chao, vao, moedas, afundam, corda, movel });
  const fim = chao(600); M.g = [fim + 520, 400];
  return M;
}
const F = {
  101: () => fase(5, ({ M, chao, vao, moedas, afundam }) => {
    let s = chao(500); moedas(s + 250, 4);
    vao(110); s = chao(450); M.sp.push([s + 230, 400]);
    M.lv.push([s + 450, 400, 810]); afundam(5);
    s = chao(600); M.sw.push([s + 200, 330, 0, 55, .03], [s + 420, 330, 0, 55, .04]);
    vao(100); s = chao(500); M.sg.push([s + 120, 400]); M.rk.push([s + 220, 240, 200, 20]); moedas(s + 240, 5, 210);
    vao(120); s = chao(450); M.ht.push([s + 220, 345]);
  }),
  102: () => fase(6, ({ M, chao, vao, moedas, corda, movel }) => {
    let s = chao(500); moedas(s + 250, 4);
    corda();
    s = chao(450); M.sg.push([s + 320, 400]);
    vao(130); s = chao(500); moedas(s + 100, 6);
    movel();
    s = chao(550); M.cs.push([s + 280, 300, 0, 70, .03, 0]);
    corda();
    s = chao(400); M.ht.push([s + 200, 345]);
    movel();
  }),
  103: () => fase(1, ({ M, chao, vao, moedas, afundam, movel }) => {
    let s = chao(550); M.cr.push([s + 350, 378]);
    vao(100); s = chao(600); M.sp.push([s + 200, 400], [s + 420, 400]);
    vao(110); s = chao(700); M.rk.push([s + 180, 340, 40, 80], [s + 320, 260, 240, 20]);
    moedas(s + 340, 5, 230); M.sp.push([s + 380, 400], [s + 420, 400]); M.ch.push([s + 640, 400, 1]);
    movel();
    s = chao(450); M.sw.push([s + 230, 330, 90, 0, .03]);
    afundam(4);
  })
};
const _lf = load;
load = function (n) { if (F[n]) LV[n] || (LV[n] = F[n]()); _lf(n); };
})();

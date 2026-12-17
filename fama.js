// Hall da Fama: TOP 25 por pontos. Os pontos vêm da carteira assinada de cada jogador.
// No Render gratuito o arquivo some a cada deploy; a lista se refaz conforme os jogadores voltam.
const fs = require('fs'), path = require('path');
const ARQ = process.env.ARQ_FAMA || path.join(__dirname, 'ranking.json');
let todos = {}, mudou = false;
try { todos = JSON.parse(fs.readFileSync(ARQ, 'utf8')); } catch (e) {}
setInterval(() => { if (mudou) { mudou = false; fs.writeFile(ARQ, JSON.stringify(todos), () => {}); } }, 5000).unref();
function registrar(cart, pres) {
  if (!cart || !(cart.pts > 0 || cart.w > 0 || cart.k > 0) || !pres || !pres.nm) return;
  const o = pres.o && JSON.stringify(pres.o).length < 1500 ? pres.o : (todos[cart.id] || {}).o;
  todos[cart.id] = { nm: String(pres.nm).slice(0, 24), pts: cart.pts, w: cart.w || 0, k: cart.k || 0, o };
  mudou = true;
}
// os 25 melhores de cada aba (pontos, vitórias e kills)
const top = id => {
  const e = Object.entries(todos), m = new Map();
  for (const c of ['pts', 'w', 'k']) [...e].sort((a, b) => (b[1][c] || 0) - (a[1][c] || 0)).slice(0, 25).forEach(([i, v]) => m.set(i, v));
  return [...m].map(([i, v]) => ({ ...v, k: v.k || 0, eu: i === id }));
};
module.exports = { registrar, top };

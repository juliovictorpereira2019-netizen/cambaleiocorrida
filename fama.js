// Hall da Fama: TOP 25 por pontos. Os pontos vêm da carteira assinada de cada jogador.
// No Render gratuito o arquivo some a cada deploy; a lista se refaz conforme os jogadores voltam.
const fs = require('fs'), path = require('path');
const ARQ = process.env.ARQ_FAMA || path.join(__dirname, 'ranking.json');
let todos = {}, mudou = false;
try { todos = JSON.parse(fs.readFileSync(ARQ, 'utf8')); } catch (e) {}
setInterval(() => { if (mudou) { mudou = false; fs.writeFile(ARQ, JSON.stringify(todos), () => {}); } }, 5000).unref();
function registrar(cart, pres) {
  if (!cart || !(cart.pts > 0) || !pres || !pres.nm) return;
  const o = pres.o && JSON.stringify(pres.o).length < 1500 ? pres.o : (todos[cart.id] || {}).o;
  todos[cart.id] = { nm: String(pres.nm).slice(0, 24), pts: cart.pts, w: cart.w || 0, o };
  mudou = true;
}
const top = id => Object.entries(todos).sort((a, b) => b[1].pts - a[1].pts || b[1].w - a[1].w).slice(0, 25)
  .map(([k, v]) => ({ ...v, eu: k === id }));
module.exports = { registrar, top };

// Etapa 3, parte 1: confere o avanço no Jungle Roll (ainda não é a física no servidor)
const VMAX = 750;     // px por segundo: cerca de 3x a corrida normal, para saltos e turbo
const FOLGA = 300;    // px de tolerância para atraso de rede
const INICIO = 200;

const novo = agora => ({ x: INICIO, credito: FOLGA, visto: agora });

// pose = [lado, x, y, ângulo, ...]; o progresso aceito nunca cresce mais rápido que VMAX
function avancar(c, pose, agora) {
  const x = Array.isArray(pose) ? pose[1] : NaN;
  if (!Number.isFinite(x)) return;
  c.credito = Math.min(FOLGA, c.credito + VMAX * Math.max(0, agora - c.visto) / 1000);
  c.visto = agora;
  if (x <= c.x) { c.x = x; return; }                  // voltar é sempre permitido (renascer)
  const passo = Math.min(x - c.x, c.credito);
  c.x += passo; c.credito -= passo;
}
module.exports = { novo, avancar };

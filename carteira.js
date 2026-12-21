// Carteira do jogador: o SERVIDOR calcula moedas, corridas, vitórias, pontos e roupas compradas.
// Ela fica guardada no navegador, mas assinada com a variável SEGREDO (Render > Environment):
// se alguém mudar um número, a assinatura deixa de bater e o valor é recusado.
const crypto = require('crypto'), fs = require('fs'), path = require('path');
const SEGREDO = process.env.SEGREDO || '';
const ativa = SEGREDO.length >= 16;
const num = (nome, padrao) => { const n = Number(process.env[nome]); return process.env[nome] && Number.isInteger(n) && n >= 0 ? n : padrao; };
const MAX_MOEDAS = num('MAX_MOEDAS_CORRIDA', 300), MAX_EVENTO = num('MAX_EVENTO_CORRIDA', 150);
const VITORIA_MIN = num('VITORIA_MIN_JOGADORES', 2);
const IMPORTAR = process.env.IMPORTAR_ANTIGO === '1';
const LIMITES = { coins: 500, ev: 200, w: 50, r: 200, d: 500, x: 100, pts: 150 };

// última versão vista de cada carteira: impede voltar a uma cópia antiga
const ARQ = path.join(__dirname, 'versoes.json');
let versoes = {}, mudou = false;
try { versoes = JSON.parse(fs.readFileSync(ARQ, 'utf8')); } catch (e) {}
setInterval(() => { if (mudou) { mudou = false; fs.writeFile(ARQ, JSON.stringify(versoes), () => {}); } }, 5000).unref();

const assinar = texto => crypto.createHmac('sha256', SEGREDO).update(texto).digest('base64url');
function selar(c) {
  c.v++; versoes[c.id] = JSON.parse(JSON.stringify(c)); mudou = true;
  const texto = Buffer.from(JSON.stringify(c)).toString('base64url');
  return texto + '.' + assinar(texto);
}
const inteiro = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v)) || 0));
const nova = () => ({ id: crypto.randomBytes(9).toString('base64url'), v: 0, coins: 0, ev: 0, w: 0, r: 0, d: 0, x: 0, pts: 0, donos: [] });

function abrir(token, antigo, idsLooks) {
  if (typeof token === 'string' && token.length < 4000) {
    const [texto, selo] = token.split('.');
    const certo = Buffer.from(assinar(texto || '')), veio = Buffer.from(selo || '');
    if (certo.length === veio.length && crypto.timingSafeEqual(certo, veio)) {
      try { const c = JSON.parse(Buffer.from(texto, 'base64url')); const u = versoes[c.id], uv = u && typeof u === 'object' ? u.v : u;
        if (!(uv > c.v)) return c;
        if (typeof u === 'object') return JSON.parse(JSON.stringify(u));
      } catch (e) {}
    }
  }
  const c = nova();
  if (IMPORTAR && antigo && typeof antigo === 'object') {
    for (const k in LIMITES) c[k] = inteiro(antigo[k], LIMITES[k]);
    if (Array.isArray(antigo.donos)) c.donos = idsLooks.filter(id => antigo.donos.includes(id));
  }
  return c;
}
module.exports = { ativa, abrir, selar, inteiro, MAX_MOEDAS, MAX_EVENTO, VITORIA_MIN };

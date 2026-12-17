// Missões diárias: o progresso fica na carteira assinada pelo servidor. O dia vira à meia-noite de Brasília.
const dia = (agora = Date.now()) => new Date(agora - 3 * 3600000).toISOString().slice(0, 10);
const LISTA = [ // alvo, prêmio em moedas, quando conta
  { alvo: 3, premio: 20, conta: () => true },
  { alvo: 2, premio: 40, conta: (pos, jog) => pos < 3 && jog >= 2 },
  { alvo: 1, premio: 80, conta: (pos, jog) => pos === 0 && jog >= 3 },
];
const BAU = 50;
function chegada(cart, pos, jogadores, agora) {
  if (!cart.md || cart.md.dia !== dia(agora)) cart.md = { dia: dia(agora), n: [0, 0, 0] };
  const m = cart.md;
  LISTA.forEach((x, i) => {
    if (m.n[i] < x.alvo && x.conta(pos, jogadores) && ++m.n[i] === x.alvo) cart.coins += x.premio;
  });
  if (!m.bau && LISTA.every((x, i) => m.n[i] >= x.alvo)) { m.bau = 1; cart.coins += BAU; }
}
module.exports = { chegada, dia };

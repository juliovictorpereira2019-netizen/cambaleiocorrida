// MODO DESENVOLVIMENTO: abre direto na Obra do Cambaleio (mapa 101), em modo treino.
// PARA VOLTAR AO LOBBY: troque true por false. (Ou abra o jogo com ?lobby no fim do endereço.)
const DEV_OBRA = false;
if (DEV_OBRA && !location.search.includes('lobby')) addEventListener('load', () => setTimeout(() => {
  document.getElementById('cpj')?.click(); document.getElementById('je')?.remove(); // pula a abertura
  document.getElementById('menu').hidden = true; started = true; trainMode = true;
  startRace(Date.now(), 101);
  setInterval(() => document.getElementById('tut')?.remove(), 500); // sem as dicas de boas-vindas
}, 300));

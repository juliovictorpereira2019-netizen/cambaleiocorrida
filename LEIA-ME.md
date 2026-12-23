# Cambaleio: servidor próprio (etapas 1 e 2)

## Admin
No Render, abra o serviço > Environment e crie `ADMIN_PASSWORD` (10 ou mais caracteres,
senha nova). Salve e publique de novo. No jogo, digite `jradm` (ou toque 7 vezes no nome
da fase) e entre com a senha. Sem a variável, o admin fica desligado.
No computador: macOS/Linux `ADMIN_PASSWORD=suasenha123 npm start`;
PowerShell `$env:ADMIN_PASSWORD='suasenha123'; npm start`.

## Testar no computador
1. Instale o Node.js 18 ou mais novo (nodejs.org).
2. Abra o terminal nesta pasta e rode `npm install`, depois `npm start`.
3. Abra http://localhost:3000. Para juntar 5 jogadores, use 5 abas ou outros aparelhos
   da mesma rede (http://IP-DO-COMPUTADOR:3000), todos na mesma sala.

## Subir no Render
1. Crie um repositório no GitHub e envie estes arquivos (sem a pasta node_modules).
2. No Render: New > Web Service > escolha o repositório.
3. Build Command: `npm install`  |  Start Command: `npm start`

## Menu admin
Abas: Jogadores (expulsar, banir, desbanir), Mapas (fechar/abrir portal, largar),
Avisos e Invisível. O banimento fica na memória do servidor e pode ser contornado
por quem trocar de navegador e de rede.

## Portais
No painel admin dá para fechar e abrir os portais da Floresta Amazônica e do Pântano do Jacaré.
Vale para TODAS as salas, com um aviso que o admin digita (quem entra depois também vê).
O Pântano do Jacaré é o mapa 1 e a Floresta Amazônica o mapa 2. Eles se revezam: só um fica aberto,
e trocam a cada hora cheia (`RODIZIO_MIN` muda o intervalo em minutos; `0` desliga o revezamento).

## Etapa 3, parte 1 (só Pântano do Jacaré)
O servidor acompanha o avanço enviado pelo navegador e recusa a chegada de quem pulou
o percurso ou andou rápido demais. A física continua no navegador.

## Proteção contra trapaça (Render > Environment)
Crie `SEGREDO` com 16 ou mais caracteres aleatórios. Não troque depois: trocar zera o progresso de todos.
Sem ela a proteção fica desligada e o jogo funciona como antes (valores só no navegador).

| Variável | Padrão | Para que serve |
|---|---|---|
| `MAX_MOEDAS_CORRIDA` | 300 | máximo de moedas 🪙 ganhas em uma corrida |
| `MAX_EVENTO_CORRIDA` | 150 | máximo de moedas de evento 🎟️ em uma corrida |
| `VITORIA_MIN_JOGADORES` | 2 | jogadores na largada para a vitória contar |
| `IMPORTAR_ANTIGO` | desligado | `1` aproveita o progresso antigo (com limites). Deixe poucos dias |

## O que o servidor controla
Salas, largada, tempo de chegada e, com `SEGREDO`: moedas (teto por corrida), moedas de evento,
compra de roupas, corridas, vitórias, pontos, quedas e uso de títulos.

## O que ainda NÃO é protegido
Posição, vidas, coleta das moedas e a detecção da chegada vêm do navegador (só o Pântano confere o percurso).
O arquivo `versoes.json` impede voltar a uma carteira antiga; no plano gratuito do Render ele se apaga
quando o servidor reinicia.

## Missões diárias
Ficam na carteira assinada pelo servidor. No Render é preciso criar `SEGREDO` (16+ caracteres) e nunca trocar.

## Onde fica cada código (public/a)
| Arquivo | O que tem |
|---|---|
| `floresta.js` | Floresta Amazônica: construção do mapa, chaves, fachada do portal |
| `pantano.js` e `pantano-percurso.js` | Pântano do Jacaré (o percurso é a base; o `pantano.js` altera por cima) |
| `obra-cambaleio.js` | Obra do Cambaleio (mapa 101), com três setores inspirados nos JSONs de referência |
| `4.js` e `9.js` | partes usadas pelos dois mapas e pelo lobby (ainda têm alguns ajustes de cada mapa) |
| `audio-lobby.js` | só o áudio do lobby (não precisa abrir) |

A ordem dos scripts no `index.html` importa. Arquivo novo também precisa entrar na lista `FILES` do `server.js`.

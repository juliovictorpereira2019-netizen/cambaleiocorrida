# Cambaleio: servidor próprio (etapa 1)

## Testar no computador
1. Instale o Node.js 18 ou mais novo (nodejs.org).
2. Abra o terminal nesta pasta e rode `npm install`, depois `npm start`.
3. Abra http://localhost:3000. Para juntar 5 jogadores, use 5 abas ou outros aparelhos
   da mesma rede (http://IP-DO-COMPUTADOR:3000), todos na mesma sala.

## Subir no Render
1. Crie um repositório no GitHub e envie estes arquivos (sem a pasta node_modules).
2. No Render: New > Web Service > escolha o repositório.
3. Build Command: `npm install`  |  Start Command: `npm start`

## O que o servidor já controla
Salas, quem larga, a largada e o tempo de chegada enviado aos outros.

## O que ainda NÃO é protegido
Posição, vidas, moedas e a detecção da chegada ainda vêm do navegador (etapa 3).
O painel de admin antigo foi retirado desta versão; o novo entra na etapa 2.

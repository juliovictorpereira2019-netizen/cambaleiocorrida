// ===== MAPA 101: Em Construção — refeito =====
// Andar de cima: esquerda -> direita.  Caverna: direita -> esquerda até a CHEGADA.
// Todo o terreno e os desafios estão descritos aqui: retângulos [x, y, largura, altura].
const OBRA=101;
const R4=([x,y,w,h])=>({x,y,w,h});
const TERRA=[
 // andar de cima
 [-10,400,610,240],[600,560,400,40],[1200,250,600,350],[1500,160,200,90],[1800,545,300,55],[2100,250,800,350],[2980,250,420,200],
 // caverna
 [-10,900,310,200],[650,900,100,200],[750,980,200,120],[750,935,45,45],[905,935,45,45],[950,900,150,200],[1450,900,850,200],[2600,900,800,200],
 [300,1060,350,40],[1100,1060,350,40],[2300,1060,300,40],[3200,720,200,180]
].map(R4);
const BONUS=[[3100,150,80,18],[3240,50,90,18]].map(R4);
const PAREDES=[[-40,-300,30,1500],[3400,-300,30,1500]].map(R4);
const PILAR=R4([2300,-260,100,390]),PORTAO=R4([2300,130,100,120]),APOIO=R4([1895,250,110,26]);
const ELEV=R4([1000,560,200,24]),ELEV_ALTO=250;
const PORTA2=R4([1750,600,50,300]);
const ESPINHOS=[[1800,545,300],[2300,1060,300],[1100,1060,350],[300,1060,350]]; // [x, y do fundo, largura]
const CHEGADA={x:110,y:900};
const PONTOS=[[100,400],[1270,250],[2160,250],[2860,900],[2200,900],[1660,900],[1030,900],[220,900]];
const BOTOES={portao:{x:2180,y:250},agua:{x:2990,y:900},ponte:{x:1500,y:900},motor:{x:850,y:980}};
const CAM_ALT=330,MAPA_BAIXO=640,MAPA_LARGURA=3420;
const SEG_PORTAO=4,SEG_PONTE=5;

LV[OBRA]={th:1,p:[[-10,400,610]],wt:[[600,400,600,160],[750,900,200,80]],
 it:[[420,370,'snorkel']],g:[3400,170]};
'lv sp cr sw cs cl ro lb lev gt sg pr bd ch tn hl lg cu bu ht cb rk ms co fi'.split(' ').forEach(k=>LV[OBRA][k]=[]);
LV[OBRA].co=[
 // andar de cima
 [300,360],[360,360],[420,360],[900,535],[1340,210],[1400,210],[1560,110],[1640,110],[1950,190],[2450,200],[2520,200],[2580,200],[2640,200],[3100,210],[3360,210],[3140,120],[3260,20],[3300,20],
 // caverna
 [3260,690],[3290,690],[3310,690],[2760,860],[2700,800],[2640,860],[2450,800],[2140,860],[2080,860],[1850,860],[1590,860],[1350,800],[1050,860],[700,860],[475,850],[280,860]];

let ob=null; // estado da fase
const fixo=(q,op)=>{const b=Bodies.rectangle(q.x+q.w/2,q.y+q.h/2,q.w,q.h,{isStatic:true,friction:.8,...op});b.label='solid';b.plugin={muro:1};Composite.add(world,b);return b};
const caixa=(x,chao,t)=>{const b=Bodies.rectangle(x,chao-t/2,t,t,{density:.0005,friction:.3,frictionAir:.04,inertia:Infinity});b.label='ec_caixa';b.plugin={t,x,y:chao-t/2};Composite.add(world,b);return b};

const obraLoad=load;
load=function(n){
 obraLoad(n);ob=null;if(n!==OBRA)return;
 [...TERRA,...PAREDES,...BONUS,PILAR,APOIO].forEach(q=>fixo(q));
 Composite.allBodies(world).forEach(b=>{if(b.label==='goal')Body.setPosition(b,{x:CHEGADA.x,y:CHEGADA.y-70})});
 ob={pis:{},volta:{x:100,y:400},ed:false,t:0,abre:0,abrindo:false,agua:0,enche:false,porta:0,bal:0,ponte:0,q:0,motor:0,
  portao:fixo(PORTAO),elev:fixo(ELEV,{friction:1}),porta2:fixo(PORTA2),
  balE:fixo(R4([2340,900,90,20])),balD:fixo(R4([2470,900,90,20])),
  balsa:fixo(R4([3080,900,120,40])),tab:fixo(R4([1100,1500,350,20])),mov:fixo(R4([520,900,120,20])),
  c1:caixa(760,560,80),c2:caixa(2050,900,76),
  pilao:fixo(R4([2720,-60,80,110]))};
 // baú com raridade sorteada: 70% comum, 22% raro, 8% lendário
 ob.bichos=criaBichos();
 const s=Math.random(),bau=Bodies.rectangle(1620,884,40,32,{isStatic:true,isSensor:true});
 bau.label='chest';bau.plugin={open:0,key:OBRA+':'+Date.now(),tr:s<.7?0:s<.92?1:2};Composite.add(world,bau);
 const bau2=Bodies.rectangle(3340,704,40,32,{isStatic:true,isSensor:true});bau2.label='chest';bau2.plugin={open:0,key:OBRA+':p'+Date.now(),tr:1};Composite.add(world,bau2);
};

// ===== bichos =====
// [tipo, x1, x2, chão, velocidade]  (x1===x2: fica parado)
const BICHOS=[
 // andar de cima
 ['escorpiao',270,540,400,.9],['besouro',1400,1480,250,.7],['capivara',1350,1350,250,0],['cobra',2420,2530,250,1],
 ['lobo',2560,2690,250,1.4],['capivara',3080,3080,250,0],['caranguejo',3160,3360,250,.8],
 // caverna: bichos que vivem dentro do chão
 ['toupeira',3290,3290,720,0],['toupeira',2700,2700,900,0],['tatu',1960,2130,900,.8],['minhoca',1830,1830,900,0],
 ['minhoca',1560,1560,900,0],['minhoca',700,700,900,0],['toupeira',290,290,900,0]];
// passarinhos [x, y, alcance]
const AVES=[[800,230,150],[1900,70,170],[3000,60,120]];
const criaBichos=()=>[...BICHOS.map(([k,x0,x1,y,sp],i)=>({k,x0,x1,y,sp,x:x0,d:1,f:i*53,fora:1,morto:0})),
 ...AVES.map(([x,y,a],i)=>({k:'bird',ave:1,x0:x-a,x1:x+a,y,sp:1.2,x,d:1,f:i*40,fora:1,morto:0}))];
const BURACO={toupeira:1,minhoca:1};
const FALA={capivara:'Uma capivara te mordeu!',toupeira:'Uma toupeira te arranhou!',minhoca:'Uma minhocona te derrubou!',tatu:'Um tatu te atropelou!'};
function obraBichos(p){
 for(const b of ob.bichos){
  if(b.morto)continue;
  if(b.x1>b.x0){b.x+=b.sp*b.d;if(b.x>b.x1){b.x=b.x1;b.d=-1}if(b.x<b.x0){b.x=b.x0;b.d=1}}
  // quem mora no chão: 2 s escondido, treme a terra, 2,5 s para fora
  if(BURACO[b.k]){const t=(ob.t+b.f)%300;b.fora=t<120?0:t<150?.001:Math.min(1,(t-150)/15,(300-t)/15)}
  if(b.fora<.5)continue;
  const dx=Math.abs(p.x-b.x),pe=p.y+43,topo=(b.ave?b.y-12:b.y-26);
  if(dx>28||pe<topo||p.y-30>(b.ave?b.y+10:b.y))continue;
  const pisou=R.t.velocity.y>1.5&&pe<topo+20;
  if(pisou){b.morto=1;obraQuica(-9);coins++;bump('k');pickFx('stomp',b.x,b.y-12);sc();updHud();tm='Pisou no bicho! +1 moeda';tt=100}
  else{hurt(FALA[b.k]||NM[b.k]);if(lvl!==OBRA)return}
 }
}
function obraQuica(v){R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x,y:v}));ground=-99;lastJ=fr;ob.corte=fr}
function desenhaBichos(ink){
 const el=(x,y,rx,ry,c,a=0)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,a,0,7);cx.fillStyle=c;cx.fill();cx.stroke()};
 const olho=(x,y)=>{cx.fillStyle='#111';cx.beginPath();cx.arc(x,y,2,0,7);cx.fill()};
 for(const b of ob.bichos){
  if(b.morto)continue;
  cx.save();cx.lineWidth=2.5;cx.strokeStyle=ink;
  if(BURACO[b.k]){
   cx.translate(b.x,b.y);
   const treme=b.fora===.001?Math.sin(fr*.9)*3:0;
   if(b.fora>.01){cx.save();cx.beginPath();cx.rect(-30,-60,60,60);cx.clip();cx.translate(0,32*(1-b.fora));
    if(b.k==='toupeira'){el(0,-10,15,18,'#6b5248');el(0,-8,7,5,'#f0a0a8');olho(-6,-17);olho(6,-17);el(-13,-3,6,4,'#f0c0a0');el(13,-3,6,4,'#f0c0a0')}
    else{const s=Math.sin(fr*.15)*4;for(let i=0;i<4;i++)el(Math.sin(i+fr*.1)*3+(i===3?s:0),-4-i*8,8,7,'#e58a94');olho(s-3,-30);olho(s+3,-30)}
    cx.restore()}
   el(treme,0,19,6,'#5a3820'); // montinho de terra
  }else if(b.k==='capivara'){
   cx.translate(b.x,b.y);
   for(const x of [-13,-5,8,15])el(x,-3,3.5,5,'#6e4a2c');
   el(0,-13,21,12,'#a9764a');el(18,-21,11,9,'#a9764a');el(27,-19,5,6,'#8a5c38');olho(19,-24);el(12,-29,3,4,'#8a5c38');
   cx.beginPath();cx.arc(19,-29,9,Math.PI,0);cx.closePath();cx.fillStyle='#ffc928';cx.fill();cx.stroke();el(19,-29,12,2.5,'#ffc928');
  }else if(b.k==='tatu'){
   cx.translate(b.x,b.y);cx.scale(b.d,1);
   for(const x of [-8,8])el(x+Math.sin(fr*.4+x)*2,-3,4,4,'#8a6a50');
   cx.beginPath();cx.ellipse(0,-7,17,15,0,Math.PI,0);cx.closePath();cx.fillStyle='#b9967a';cx.fill();cx.stroke();
   for(const x of [-7,0,7]){cx.beginPath();cx.moveTo(x,-7);cx.lineTo(x,-20);cx.stroke()}
   el(19,-9,8,5,'#d4b49a',.3);olho(20,-11);el(15,-15,2.5,5,'#d4b49a');
  }else if(b.ave){
   const y=b.y+Math.sin(fr*.05+b.f)*14,a=Math.sin(fr*.35+b.f)*9;cx.translate(b.x,y);cx.scale(b.d,1);
   el(0,0,13,9,'#3fa9e0');el(-3,-3,9,4,'#2c7fb0',-a*.06);el(10,-5,6,6,'#3fa9e0');el(17,-4,4,2.5,'#ff9a2a');olho(11,-6);
  }else{cx.restore();drawAnim({position:{x:b.x,y:b.y-12},plugin:{k:b.k,walk:1,dir:b.d}},ink);continue}
  cx.restore();
 }
}
// caixas de poder (o mapa tem uma só plataforma registrada, então são colocadas à mão)
const CAIXAS_PODER=[[470,400],[1420,250],[2250,250],[3200,250],[2790,900],[1720,900],[960,900]];
const obraBoxes=spawnBoxes;
spawnBoxes=function(n){obraBoxes(n);if(n===OBRA)boxes=CAIXAS_PODER.map(([x,y])=>({x,y:y-48,t:0}))};

// morrer ou cair NÃO recarrega a fase: volta à última bandeira e o que foi resolvido continua resolvido
function obraMover(x,y){const dx=x-R.t.position.x,dy=y-R.t.position.y;R.parts.forEach(b=>{Body.setPosition(b,{x:b.position.x+dx,y:b.position.y+dy});Body.setVelocity(b,{x:0,y:0})})}
function obraVoltar(m){
 hearts--;if(hearts<=0){hearts=3;m+=' Vidas renovadas.'}
 deaths++;bump('d');SFX.play('hurt');gb=null;air=70;inv=fr+90;updHud();
 obraMover(ob.volta.x,ob.volta.y-45);camY=camB=Math.max(-420,Math.min(MAPA_BAIXO,ob.volta.y-45-CAM_ALT));tm=m;tt=150;
}
const obraDie=die,obraFall=fallLoss;
die=function(m){if(lvl===OBRA&&ob&&st==='play')obraVoltar(m||'Ops!');else obraDie(m)};
fallLoss=function(m){if(lvl===OBRA&&ob&&st==='play')obraVoltar(m||'Ops! Você caiu.');else obraFall(m)};

// move um bloco e leva junto o boneco e a caixa que estiverem em cima
function obraPos(b,x,y){
 const dx=x-b.position.x,dy=y-b.position.y;if(!dx&&!dy)return;
 const q=b.bounds,p=R.t.position;
 const sobre=c=>c.position.x>q.min.x-20&&c.position.x<q.max.x+20&&Math.abs(c.position.y+c.plugin.t/2-q.min.y)<8;
 const boneco=p.x>q.min.x-10&&p.x<q.max.x+10&&Math.abs(p.y+43-q.min.y)<16&&R.t.velocity.y>-2;
 let emCaixa=false;
 for(const c of [ob.c1,ob.c2])if(sobre(c)){
  emCaixa=emCaixa||(Math.abs(p.x-c.position.x)<c.plugin.t/2+14&&Math.abs(p.y+43-(c.position.y-c.plugin.t/2))<16);
  Body.setPosition(c,{x:c.position.x+dx,y:c.position.y+dy});Body.setVelocity(c,{x:c.velocity.x,y:0})}
 if(boneco||emCaixa){ground=fr;R.parts.forEach(k=>{Body.setPosition(k,{x:k.position.x+dx,y:k.position.y+dy});Body.setVelocity(k,{x:k.velocity.x,y:0})})}
 Body.setPosition(b,{x,y});
}
const passo=(v,a,s)=>v+Math.max(-s,Math.min(s,a-v));
const perto=(p,b)=>Math.abs(p.x-b.x)<45&&Math.abs(p.y+43-b.y)<40;
const emCimaDe=(p,b,m=12)=>p.x>b.bounds.min.x-m&&p.x<b.bounds.max.x+m&&Math.abs(p.y+43-b.bounds.min.y)<18;

Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ob||!R)return;
 bots.length=0;
 if(st!=='play')return;
 const p=R.t.position,pega=!!(keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g),aperta=pega&&!ob.ed;ob.ed=pega;ob.t++;
 const avisa=(m,d=150)=>{tm=m;tt=d};
 // soltar o botão cedo faz um pulo baixo
 if(!puloTecla()&&R.t.velocity.y<-4&&fr-lastJ<14&&ob.corte!==lastJ){ob.corte=lastJ;R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x,y:b.velocity.y*.6}))}
 // o snorkel não some neste mapa
 if(snOn){outT=0;snT=2700}
 if(tm==='Snorkel ligado: 45 segundos!')tm='Snorkel ligado!';
 if(typeof tm==='string'&&tm.startsWith('Atalhos'))tm='';
 for(const [x,y] of PONTOS)if(Math.abs(p.x-x)<50&&Math.abs(p.y+43-y)<30&&(ob.volta.x!==x||ob.volta.y!==y)){ob.volta={x,y};avisa('🚩 Ponto salvo!',100)}

 // botões: basta pisar (o 🤚 / E também serve)
 const pisado=b=>Math.abs(p.x-b.x)<30&&Math.abs(p.y+43-b.y)<22;
 const toca=(nome,b)=>{const em=pisado(b),novo=em&&!ob.pis[nome];ob.pis[nome]=em;return novo||(aperta&&perto(p,b))};
 // caixas: segure agarrar para arrastar
 for(const c of [ob.c1,ob.c2]){
  const k=c.position,t=c.plugin.t,emCima=Math.abs(p.x-k.x)<t/2+8&&p.y<k.y-t/2-20;
  if(pega&&!gb&&hang<0&&(!emCima||obraNaAgua(p))&&Math.abs(k.x-p.x)<t/2+45&&Math.abs(k.y-p.y)<75){gb=c;gdx=(k.x<p.x?-1:1)*(t/2+22)}
  if(k.y>1010){Body.setPosition(c,{x:c.plugin.x,y:c.plugin.y});Body.setVelocity(c,{x:0,y:0});avisa('A caixa voltou!')}
 }

 // na água: segurando a caixa, o boneco afunda até o fundo ao lado dela (sem boiar por cima)
 if(pega&&(gb===ob.c1||gb===ob.c2)&&obraNaAgua(gb.position)){
  const dy=Math.max(-4,Math.min(4,gb.position.y+gb.plugin.t/2-43-p.y));
  R.parts.forEach(b=>{Body.translate(b,{x:0,y:dy});Body.setVelocity(b,{x:b.velocity.x,y:0})});ground=fr;
 }
 // enquanto é arrastada, a caixa não empurra o boneco
 for(const c of [ob.c1,ob.c2])c.collisionFilter.group=gb===c&&pega?-1:0;

 // ELEVADOR: caixa em cima + você em cima = sobe
 {const c=ob.c1.position,e=ob.elev,topo=e.bounds.min.y;
  const temCaixa=c.x>ELEV.x+10&&c.x<ELEV.x+ELEV.w&&Math.abs(c.y+40-topo)<14;
  const noElev=emCimaDe(p,e,4)||(temCaixa&&Math.abs(p.x-c.x)<55&&Math.abs(p.y+43-(c.y-40))<18);
  const alvo=temCaixa&&noElev?ELEV_ALTO:ELEV.y;
  obraPos(e,ELEV.x+ELEV.w/2,passo(topo,alvo,2)+ELEV.h/2);
  if(temCaixa&&!noElev&&!ob.dica){ob.dica=true;avisa('Caixa no elevador! Agora suba você.')}
 }
 // PORTÃO: abre depressa, desce devagar
 if(toca('portao',BOTOES.portao)){ob.abrindo=true;avisa('Portão abrindo! Corra!',100)}
 ob.abre=ob.abrindo?Math.min(1,ob.abre+1/20):Math.max(0,ob.abre-1/(SEG_PORTAO*60));
 if(ob.abre===1)ob.abrindo=false;
 Body.setPosition(ob.portao,{x:PORTAO.x+50,y:PORTAO.y+60-ob.abre*120});
 if(!ob.abrindo&&ob.abre<1&&p.x>PORTAO.x-6&&p.x<PORTAO.x+106&&p.y>PORTAO.y&&PORTAO.y+120*(1-ob.abre)>p.y-25)die('O portão te esmagou!');

 // PILÃO: 2 s em cima, desce, 1 s embaixo, sobe
 {const t=ob.t%300,q=t<120?0:t<150?(t-120)/30:t<210?1:t<270?1-(t-210)/60:0,y=-5+q*200;
  Body.setPosition(ob.pilao,{x:2760,y});
  if(q>0&&p.x>2712&&p.x<2808&&y+55>p.y-28&&p.y<250)die('O pilão te esmagou!')}

 // 1: a água sobe e leva a balsa até o prêmio
 if(toca('agua',BOTOES.agua)&&!ob.enche){ob.enche=true;avisa('A água está subindo! Suba na balsa.')}
 ob.agua=passo(ob.agua,ob.enche?1:0,1/300);
 obraPos(ob.balsa,3140,920-ob.agua*135);
 // 2: balança dupla
 ob.bal=passo(ob.bal,emCimaDe(p,ob.balD)?45:emCimaDe(p,ob.balE)?-45:0,.8);
 obraPos(ob.balD,2515,910+ob.bal);obraPos(ob.balE,2385,910-ob.bal);
 // 3: a porta só fica aberta com peso no botão
 {const c=ob.c2.position,peso=Math.abs(c.x-1920)<55&&Math.abs(c.y+38-900)<12;
  const pisa=Math.abs(p.x-1920)<35&&Math.abs(p.y+43-900)<30;
  ob.porta=passo(ob.porta,peso||pisa?1:0,peso||pisa?1/30:1/150);
  if(peso&&!ob.pesoOk){ob.pesoOk=true;avisa('Peso no botão: porta aberta!')}
  Body.setPosition(ob.porta2,{x:1775,y:750-ob.porta*290});
  if(!peso&&!pisa&&ob.porta<1&&p.x>PORTA2.x-6&&p.x<PORTA2.x+56&&p.y>600&&900-ob.porta*290>p.y-25)die('A porta te esmagou!')}
 // 4: o pilar tomba e vira ponte
 if(toca('ponte',BOTOES.ponte)){ob.ponte=SEG_PONTE*60;avisa('O pilar tombou! Corra!')}
 if(ob.ponte)ob.ponte--;
 ob.q=passo(ob.q,ob.ponte?1:0,ob.ponte?1/30:1/60);
 {const a=-Math.PI/2-ob.q*Math.PI/2;Body.setAngle(ob.tab,a);Body.setPosition(ob.tab,{x:1461+175*Math.cos(a),y:910+175*Math.sin(a)})}
 // 5: o botão no fundo da água liga a plataforma
 if(Math.abs(p.x-BOTOES.motor.x)<50&&p.y+43>BOTOES.motor.y-30&&!ob.motor){ob.motor=1;avisa('Plataforma ligada!')}
 if(ob.motor)ob.motor++;
 obraPos(ob.mov,475-115*Math.cos(Math.max(0,ob.motor-1)/90+Math.PI),910);
 obraBichos(p);
 // espinhos
 for(const [x,y,w] of ESPINHOS)if(p.x>x+4&&p.x<x+w-4&&p.y+43>y-16&&p.y+43<y+60)obraVoltar('Ai, os espinhos!');
});

// ===== desenho =====
window.obraCenario=function(ink){
 if(!ob)return;
 cx.save();cx.lineJoin='round';
 const borda=()=>{cx.strokeStyle=ink;cx.lineWidth=3;cx.stroke()};
 const r=(x,y,w,h,c,raio=4)=>{cx.beginPath();cx.roundRect(x,y,w,h,Math.min(raio,h/2,w/2));cx.fillStyle=c;cx.fill();borda()};
 const corpo=(b,c)=>{cx.beginPath();b.vertices.forEach((v,i)=>i?cx.lineTo(v.x,v.y):cx.moveTo(v.x,v.y));cx.closePath();cx.fillStyle=c;cx.fill();borda()};
 const madeira=b=>{const q=b.bounds,w=q.max.x-q.min.x;r(q.min.x,q.min.y,w,q.max.y-q.min.y,'#c6925a');cx.fillStyle='#8a5c33';for(let x=q.min.x+10;x<q.max.x-6;x+=22)cx.fillRect(x,q.min.y+4,3,q.max.y-q.min.y-8)};
 const texto=(s,x,y)=>{cx.font='bold 15px sans-serif';cx.textAlign='center';const w=cx.measureText(s).width+22;
  cx.beginPath();cx.moveTo(x,y+14);cx.lineTo(x,y+34);borda();r(x-w/2,y-13,w,28,'#e9c98f',7);cx.fillStyle='#3a2415';cx.fillText(s,x,y+6)};
 const botao=(b,on)=>{r(b.x-22,b.y-5,44,6,'#4a4f5c',2);r(b.x-15,b.y-(on?9:13),30,on?5:9,on?'#4cc26a':'#e0453c',4)};
 const agua=(x,y,w,h)=>{cx.fillStyle='rgba(30,150,220,.42)';cx.fillRect(x,y,w,h);cx.fillStyle='rgba(220,245,255,.7)';cx.fillRect(x,y,w,3)};
 const pedra=(q)=>{r(q.x,q.y,q.w,q.h,'#8d919e',3);cx.save();cx.beginPath();cx.rect(q.x,q.y,q.w,q.h);cx.clip();cx.strokeStyle='rgba(30,30,45,.35)';cx.lineWidth=2;
  for(let i=0,y=q.y;y<q.y+q.h;i++,y+=26){cx.beginPath();cx.moveTo(q.x,y);cx.lineTo(q.x+q.w,y);for(let x=q.x+(i%2?25:50);x<q.x+q.w;x+=50){cx.moveTo(x,y);cx.lineTo(x,y+26)}cx.stroke()}cx.restore()};

 // fundo da caverna
 const g=cx.createLinearGradient(0,640,0,1100);g.addColorStop(0,'#2b2233');g.addColorStop(1,'#171220');cx.fillStyle=g;cx.fillRect(-40,560,3470,540);cx.fillStyle='#2b2233';cx.fillRect(2900,440,530,125);
 corpo(ob.tab,'#9ea2ae');
 for(const [x,y,w] of ESPINHOS){cx.beginPath();for(let k=x;k<x+w-1;k+=25){cx.moveTo(k,y);cx.lineTo(k+12.5,y-30);cx.lineTo(k+25,y)}cx.fillStyle='#d7dae2';cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()}
 // terreno
 for(const q of TERRA){
  cx.fillStyle='#75492b';cx.fillRect(q.x,q.y,q.w,q.h);
  cx.fillStyle='rgba(35,18,8,.28)';for(let i=0;i<q.w*q.h/2600;i++)cx.fillRect(q.x+6+(i*67)%Math.max(1,q.w-14),q.y+18+(i*41)%Math.max(1,q.h-26),6,4);
  cx.strokeStyle=ink;cx.lineWidth=3;cx.strokeRect(q.x,q.y,q.w,q.h);r(q.x,q.y,q.w,11,'#62a834',5)}
 // água do mergulho
 agua(600,400,400,160);agua(1000,400,200,Math.max(0,ob.elev.bounds.min.y-400));agua(750,900,200,80);
 // elevador com cordas
 cx.beginPath();for(const x of [1012,1188]){cx.moveTo(x,-200);cx.lineTo(x,ob.elev.bounds.min.y)}cx.strokeStyle='#5b4632';cx.lineWidth=4;cx.stroke();
 madeira(ob.elev);
 pedra(APOIO);
 for(const q of BONUS){r(q.x,q.y,q.w,q.h,'#c6925a',5);cx.fillStyle='#62a834';cx.fillRect(q.x+3,q.y+2,q.w-6,5)}
 // portão e pilar
 {const h=120*(1-ob.abre);if(h>1)pedra({x:PORTAO.x,y:PORTAO.y,w:100,h})}
 pedra(PILAR);
 // pilão
 cx.beginPath();cx.moveTo(2760,-300);cx.lineTo(2760,ob.pilao.position.y-55);cx.strokeStyle='#5a5f6e';cx.lineWidth=14;cx.stroke();
 {const y=ob.pilao.position.y-55;pedra({x:2720,y,w:80,h:110});r(2714,y+96,92,14,'#f2b92e',3)}
 // caverna: peças dos desafios
 agua(2900,900-ob.agua*95,300,ob.agua*95);madeira(ob.balsa);
 cx.beginPath();cx.moveTo(2385,ob.balE.position.y);cx.lineTo(2385,630);cx.lineTo(2515,630);cx.lineTo(2515,ob.balD.position.y);cx.strokeStyle='#d9c7a3';cx.lineWidth=3;cx.stroke();
 for(const x of [2385,2515]){cx.beginPath();cx.arc(x,630,11,0,7);cx.fillStyle='#8d919e';cx.fill();borda()}
 madeira(ob.balE);madeira(ob.balD);
 {const q=ob.porta2.bounds,h=q.max.y-Math.max(600,q.min.y);if(h>1)pedra({x:1750,y:600,w:50,h})}
 madeira(ob.mov);
 // botões
 botao(BOTOES.portao,ob.abre>0);botao(BOTOES.agua,ob.enche);botao({x:1920,y:900},ob.porta>0);botao(BOTOES.ponte,ob.ponte);botao(BOTOES.motor,ob.motor);
 // caixas
 for(const c of [ob.c1,ob.c2]){const w=c.plugin.t/2,x=c.position.x-w,y=c.position.y-w;cx.save();
  if(gb===c&&Math.abs(c.velocity.x)>.3){const e=c.velocity.x<0?1:-1,px=c.position.x+e*w,py=y+w*2; // inclina ao arrastar
   cx.translate(px,py);cx.rotate(e*(.06+.02*Math.sin(fr*.6)));cx.translate(-px,-py)}
  r(x,y,w*2,w*2,'#d98a2b',6);
  cx.beginPath();cx.moveTo(x+9,y+9);cx.lineTo(x+w*2-9,y+w*2-9);cx.moveTo(x+w*2-9,y+9);cx.lineTo(x+9,y+w*2-9);cx.strokeStyle='#8a4f17';cx.lineWidth=7;cx.stroke();cx.strokeRect(x+9,y+9,w*2-18,w*2-18);cx.restore()}
 // bandeiras
 for(const [x,y] of PONTOS.slice(1)){const on=ob.volta.x===x&&ob.volta.y===y;cx.beginPath();cx.moveTo(x-26,y);cx.lineTo(x-26,y-52);borda();
  cx.beginPath();cx.moveTo(x-26,y-52);cx.lineTo(x+2,y-43);cx.lineTo(x-26,y-34);cx.closePath();cx.fillStyle=on?'#4cc26a':'#f0c828';cx.fill();borda()}
 // chegada
 cx.beginPath();cx.moveTo(90,900);cx.lineTo(90,800);borda();for(let i=0;i<4;i++)for(let j=0;j<3;j++){cx.fillStyle=(i+j)%2?'#111':'#fff';cx.fillRect(90+i*12,800+j*12,12,12)}
 // placas
 texto('Mergulhe e leve a caixa ao elevador',800,300);texto('Portão',2180,160);texto('Bônus no alto!',3200,210);texto('Pilão!',2640,190);
 texto('Desça pela escada ↓',2945,190);texto('1 · Poço que enche',3060,700);texto('2 · Balança dupla',2450,740);texto('3 · Peso no botão',1920,740);
 texto('4 · Pilar-ponte',1540,740);texto('5 · Desafio final',850,740);texto('CHEGADA',125,745);
 desenhaBichos(ink);
 // contagem regressiva
 cx.font='bold 22px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle=ink;cx.fillStyle='#fff';
 const n=(v,x,y)=>{if(v>0){const s=Math.ceil(v/60)+'s';cx.strokeText(s,x,y);cx.fillText(s,x,y)}};
 n(ob.abrindo?0:ob.abre*SEG_PORTAO*60,2350,110);n(ob.ponte,1500,860);
 cx.restore();
};
// escada de descida (entre os dois blocos do fim)
LV[OBRA].cl=[[2920,250,650]];
// sem atalhos automáticos (canhão, caverna, vórtice): eles pulariam os desafios
for(const nome of ['spawnPaths','spawnCaves','spawnTreeways','spawnPoolWarp']){const orig=window[nome];window[nome]=n=>{if(n!==OBRA)orig(n)}}

// ===== EVENTOS DA OBRA (só neste mapa) =====
// ciclo de 25 s: 12 s de calma, 3 s de aviso, 10 s de evento
const EVENTOS=[
 ['tijolos','🧱 Chuva de tijolos!'],['vento','💨 Ventania!'],
 ['moedas','🪙 Chuva de moedas!'],['apagao','🔦 Apagão!']];
const EV_CICLO=1500,EV_AVISO=720,EV_INICIO=900;
let luz=null; // posição do boneco na tela, para o apagão
const evAtual=()=>{const t=ob.t%EV_CICLO,n=Math.floor(ob.t/EV_CICLO),[id,nome]=EVENTOS[n%EVENTOS.length];
 return{t,id,nome,dir:Math.floor(n/EVENTOS.length)%2?1:-1,aviso:t>=EV_AVISO&&t<EV_INICIO,ativo:t>=EV_INICIO}};

Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ob||!R||st!=='play')return;
 const e=evAtual(),p=R.t.position,cai=ob.cai||(ob.cai=[]);
 if(e.ativo&&e.id==='vento'&&hang<0)R.parts.forEach(b=>Body.translate(b,{x:e.dir*1.1,y:0}));
 const tijolo=e.id==='tijolos';
 if(e.ativo&&(tijolo||e.id==='moedas')&&e.t%(tijolo?28:18)===0){
  const x=p.x+(Math.random()-.5)*(tijolo?360:420);
  const chao=Math.min(p.y+300,...TERRA.filter(q=>x>q.x&&x<q.x+q.w&&q.y>=p.y-10).map(q=>q.y));
  cai.push({tijolo,x,y:chao-300,chao,vy:0,espera:tijolo?45:0,vida:180});
 }
 for(const o of cai){
  if(o.espera>0){o.espera--;continue}
  if(o.y<o.chao-10){o.vy=Math.min(o.tijolo?9:3,o.vy+(o.tijolo?.4:.15));o.y=Math.min(o.chao-10,o.y+o.vy)}
  else o.vida=o.tijolo?0:o.vida-1;
  if(Math.abs(o.x-p.x)<22&&o.y>p.y-38&&o.y<p.y+46){
   o.vida=0;
   if(o.tijolo)hurt('Um tijolo caiu na sua cabeça!');
   else{coins++;sc();updHud()}
  }
 }
 ob.cai=cai.filter(o=>o.vida>0);
});

const obraCenarioBase=window.obraCenario;
window.obraCenario=function(ink){
 obraCenarioBase(ink);
 if(!ob||!R)return;
 const m=cx.getTransform(),p=R.t.position;
 luz={x:m.a*p.x+m.e,y:m.d*p.y+m.f,r:m.a*130};
 cx.save();cx.strokeStyle=ink;cx.lineWidth=2;
 for(const o of ob.cai||[]){
  if(o.tijolo){
   cx.fillStyle='rgba(220,40,30,.5)';cx.beginPath();cx.ellipse(o.x,o.chao,18,5,0,0,7);cx.fill(); // sombra de aviso
   if(!o.espera){cx.fillStyle='#c4532f';cx.fillRect(o.x-15,o.y-9,30,18);cx.strokeRect(o.x-15,o.y-9,30,18)}
  }else{cx.fillStyle='#ffc928';cx.beginPath();cx.arc(o.x,o.y,9,0,7);cx.fill();cx.stroke()}
 }
 cx.restore();
};

const obraDraw=draw;
draw=function(){
 obraDraw.apply(this,arguments);
 if(lvl!==OBRA||!ob||st!=='play')return;
 const e=evAtual(),w=cx.canvas.width,h=cx.canvas.height;
 if(!e.aviso&&!e.ativo)return;
 cx.save();cx.setTransform(1,0,0,1,0,0);
 if(e.ativo&&e.id==='apagao'&&luz){
  const g=cx.createRadialGradient(luz.x,luz.y,luz.r*.5,luz.x,luz.y,luz.r*1.6);
  g.addColorStop(0,'rgba(5,5,15,0)');g.addColorStop(1,'rgba(5,5,15,.95)');cx.fillStyle=g;cx.fillRect(0,0,w,h);
 }
 if(e.ativo&&e.id==='vento'){
  cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=3;
  for(let i=0;i<24;i++){const x=((i*137+e.dir*fr*14)%w+w)%w,y=(i*89)%h;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+40,y);cx.stroke()}
 }
 const seta=e.id==='vento'?(e.dir>0?' →':' ←'):'';
 const s=e.aviso?'⚠️ Vem aí: '+e.nome+seta+' '+Math.ceil((EV_INICIO-e.t)/60):e.nome+seta;
 const f=Math.max(16,Math.min(30,w/22));
 cx.font='bold '+f+'px sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#111';cx.fillStyle='#ffd83d';
 cx.strokeText(s,w/2,h*.24);cx.fillText(s,w/2,h*.24);cx.restore();
};

// ===== animação de puxar/empurrar a caixa =====
const obraNaAgua=q=>pools.some(a=>q.x>a.x&&q.x<a.x+a.w&&q.y>a.y&&q.y<a.y+a.h);
window.obraPuxa=()=>!!(lvl===OBRA&&ob&&R&&gb&&(gb===ob.c1||gb===ob.c2));
const obraMaos=drawKgFront;
drawKgFront=function(ink){
 obraMaos.apply(this,arguments);
 if(!obraPuxa())return;
 const p=R.t.position,k=gb.position,t=gb.plugin.t,lado=k.x<p.x?-1:1,v=gb.velocity.x,mexe=Math.abs(v)>.3;
 const pele=getComputedStyle(document.documentElement).getPropertyValue('--skin').trim()||'#f2c29b';
 const treme=mexe?Math.sin(fr*.8)*1.5:0,mx=k.x-lado*t/2,pe=k.y+t/2;
 cx.save();cx.lineCap='round';
 // dois braços esticados até a caixa
 for(const [oy,my] of [[-13,-12],[-6,6]]){
  const ox=p.x+lado*5,y0=p.y+oy,y1=k.y+my+treme;
  for(const [c,g] of [[ink,9],[pele,5]]){cx.strokeStyle=c;cx.lineWidth=g;cx.beginPath();cx.moveTo(ox,y0);cx.quadraticCurveTo((ox+mx)/2,Math.max(y0,y1)+7,mx,y1);cx.stroke()}
  cx.fillStyle=pele;cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.arc(mx+lado*2,y1,5,0,7);cx.fill();cx.stroke();
 }
 if(mexe){
  const s=v>0?1:-1,atras=k.x-s*t/2;
  const molhado=obraNaAgua(k);
  if(molhado){cx.strokeStyle='rgba(230,250,255,.9)';cx.lineWidth=1.5; // bolhas
   for(let i=0;i<7;i++){const f=(fr*.025+i/7)%1;cx.beginPath();cx.arc(atras-s*(i%3)*9+Math.sin(fr*.1+i)*4,pe-6-f*70,2+i%3,0,7);cx.stroke()}}
  else for(let i=0;i<5;i++){const f=(fr*.04+i/5)%1; // poeira
   cx.fillStyle='rgba(215,185,140,'+(.8*(1-f))+')';cx.beginPath();cx.arc(atras-s*f*34,pe-4-f*14-i%2*4,3+f*7,0,7);cx.fill()}
  cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=2; // riscos de arrasto
  for(let i=0;i<3;i++){const y=k.y-t/3+i*t/3;cx.beginPath();cx.moveTo(atras-s*8,y);cx.lineTo(atras-s*(20+(fr+i*5)%10),y);cx.stroke()}
  cx.fillStyle='#7fd4ff';cx.strokeStyle=ink;cx.lineWidth=1; // suor
  if(!molhado)for(let i=0;i<2;i++){const f=(fr*.03+i/2)%1;cx.beginPath();cx.arc(p.x-lado*(8+f*16),p.y-38-Math.sin(f*3)*10,3*(1-f*.5),0,7);cx.fill();cx.stroke()}
  cx.font='bold 13px sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.fillStyle='#fff';
  const fala=s===-lado?'Puxa!':'Empurra!';cx.strokeText(fala,p.x,p.y-52+treme);cx.fillText(fala,p.x,p.y-52+treme);
 }
 cx.restore();
};

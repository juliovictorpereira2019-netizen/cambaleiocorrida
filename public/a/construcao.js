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
const ELEV=R4([1000,560,200,24]),ELEV_ALTO=250,ELEV_ESPERA=3; // ESPERA: segundos parado em cima antes de descer
const PORTA2=R4([1750,600,50,300]);
const ESPINHOS=[[1800,545,300],[2300,1060,300],[1100,1060,350],[300,1060,350]]; // [x, y do fundo, largura]
const CHEGADA={x:110,y:900};
// barra de progresso: o caminho é ida (em cima) e volta (caverna), então conta a distância percorrida, não o x
const LARGADA_X=100,DESCIDA_X=2945,IDA=DESCIDA_X-LARGADA_X;
window.obraRota={total:IDA+DESCIDA_X-CHEGADA.x,
 dist:(x,y)=>y>620?IDA+Math.max(0,Math.min(DESCIDA_X-CHEGADA.x,DESCIDA_X-x)):Math.max(0,Math.min(IDA,x-LARGADA_X))};
const PONTOS=[[100,400],[1270,250],[2160,250],[2860,900],[2200,900],[1660,900],[1030,900],[220,900]];
const BOTOES={portao:{x:2180,y:250},agua:{x:2990,y:900},ponte:{x:1500,y:900},motor:{x:850,y:980}};
const CAM_ALT=330,MAPA_BAIXO=640,MAPA_LARGURA=3420;
// câmera: posição do boneco na tela (0 = esquerda, 1 = direita) e altura
let obraCamF=.42;
window.obraCamX=(x,y)=>{const alvo=y>620?.6:.4;obraCamF+=(alvo-obraCamF)*.04;return obraCamF};
window.obraCamY=y=>y>620?290:CAM_ALT;
const SEG_PORTAO=4,SEG_PONTE=5,VOLTA_CAIXA=8;

LV[OBRA]={th:1,p:[[-10,400,610]],wt:[[600,400,600,160],[750,900,200,80]],
 it:[[420,370,'snorkel']],g:[3400,170]};
'lv sp cr sw cs cl ro lb lev gt sg pr bd ch tn hl lg cu bu ht cb rk ms co fi'.split(' ').forEach(k=>LV[OBRA][k]=[]);
LV[OBRA].co=[
 // andar de cima
 [300,360],[360,360],[420,360],[900,535],[1340,210],[1400,210],[1560,110],[1640,110],[1950,190],[2450,200],[2520,200],[2580,200],[2640,200],[3100,210],[3360,210],[3140,120],
 // caverna
 [3260,690],[3290,690],[3310,690],[2760,860],[2700,800],[2640,860],[2450,800],[2140,860],[2080,860],[1850,860],[1590,860],[1350,800],[1050,860],[700,860],[475,850],[280,860]];

let ob=null; // estado da fase
const fixo=(q,op)=>{const b=Bodies.rectangle(q.x+q.w/2,q.y+q.h/2,q.w,q.h,{isStatic:true,friction:.8,...op});b.label='solid';b.plugin={muro:1};Composite.add(world,b);return b};
const caixa=(x,chao,t)=>{const b=Bodies.rectangle(x,chao-t/2,t,t,{density:.0005,friction:.3,frictionAir:.04,inertia:Infinity});b.label='ec_caixa';b.plugin={t,x,y:chao-t/2};Composite.add(world,b);return b};

const obraLoad=load;
load=function(n){
 obraLoad(n);ob=null;if(n!==OBRA)return;
 // os atalhos são desligados aqui, então limpa as placas, molas e túneis que sobraram do mapa anterior
 routes=[];pads=[];ports=[];caves=[];
 [...TERRA,...PAREDES,...BONUS,PILAR,APOIO].forEach(q=>fixo(q));
 // o jogo cria um fundo de 200 de altura sob a piscina, que sobrava invisível dentro da caverna: vira um piso fino
 Composite.allBodies(world).filter(b=>b.label==='solid'&&Math.round(b.bounds.min.y)===560&&b.bounds.max.y>700).forEach(b=>Composite.remove(world,b));
 fixo(R4([600,560,600,40]));
 Composite.allBodies(world).forEach(b=>{if(b.label==='goal')Body.setPosition(b,{x:CHEGADA.x,y:CHEGADA.y-70})});
 ob={pis:{},volta:{x:100,y:400},ed:false,t:0,abre:0,abrindo:false,agua:0,enche:false,porta:0,bal:0,ponte:0,q:0,motor:0,
  portao:fixo(PORTAO),elev:fixo(ELEV,{friction:1}),porta2:fixo(PORTA2),
  balE:fixo(R4([2340,900,90,20])),balD:fixo(R4([2470,900,90,20])),
  balsa:fixo(R4([3080,900,120,40])),tab:fixo(R4([1100,1500,350,20])),mov:fixo(R4([520,900,120,20])),
  c1:caixa(760,560,80),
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
 // regra: bichos vizinhos se alternam (um morre com pulo, o outro só com a baladeira)
 // andar de cima
 ['besouro',270,540,400,.9],['formigueiro',1350,1350,250,0],['cobra',1400,1480,250,.7],['besouro',1550,1660,160,.8],
 ['gamba',2420,2530,250,1],['cachorro',2560,2690,250,1.4],['formigueiro',3080,3080,250,0],['gato',3160,3360,250,.8],
 // caverna
 ['toupeira',3290,3290,720,0],['toupeira',2700,2700,900,0],['escorpiao',2615,2665,900,1],['tatu',1960,2130,900,.8],
 ['cobra',1830,1870,900,.6],['minhoca',1560,1560,900,0],['minhoca',700,700,900,0],['toupeira',290,290,900,0]];
// marimbondo: voa baixo, em zigue-zague [x, y, alcance]
const MARIMBONDOS=[[460,320,70]];
// passarinhos [x, y, alcance]
const AVES=[[800,230,150],[1900,70,170],[3000,60,120]];
const criaBichos=()=>[...BICHOS.map(([k,x0,x1,y,sp],i)=>({k,x0,x1,y,sp,x:x0,d:1,f:i*53,fora:1,morto:0})),
 ...AVES.map(([x,y,a],i)=>({k:'bird',ave:1,x0:x-a,x1:x+a,y,sp:1.2,x,d:1,f:i*40,fora:1,morto:0})),
 ...MARIMBONDOS.map(([x,y,a],i)=>({k:'marimbondo',ave:1,x0:x-a,x1:x+a,y,sp:1.6,x,d:1,f:i*25,fora:1,morto:0}))];
const BURACO={toupeira:1,minhoca:1};
const PISAVEL={rato:1,besouro:1,gamba:1,toupeira:1,minhoca:1,formigueiro:1,tatu:1}; // morrem com pulo; os outros, só com a baladeira
const FALA={rato:'Um rato te mordeu!',gamba:'Um gambá te mordeu!',gato:'Um gato te arranhou!',cachorro:'Um cachorro caramelo te mordeu!',marimbondo:'Um marimbondo te ferroou!',bird:'A águia defendeu o ninho!',formigueiro:'As formigas te picaram!',toupeira:'Uma toupeira te arranhou!',minhoca:'Uma minhocona te derrubou!',tatu:'Um tatu te atropelou!'};
// objetos que os animais não atravessam (o chão fica de fora por causa da altura testada)
const LARGURA={cachorro:34,formigueiro:26,gato:26,tatu:24};
function obraBate(b,x,objs){
 const m=LARGURA[b.k]||20,y0=b.y-24,y1=b.ave?b.y+24:b.y-4;
 return objs.find(q=>x+m>q.bounds.min.x&&x-m<q.bounds.max.x&&y1>q.bounds.min.y&&y0<q.bounds.max.y);
}
function obraAndar(b,objs){
 const sobre=obraBate(b,b.x,objs);
 if(sobre){ // o objeto foi parar em cima dele: sai pelo lado mais perto (quem mora no chão fica escondido)
  if(BURACO[b.k])return true;
  const m=LARGURA[b.k]||20,q=sobre.bounds,esq=b.x<(q.min.x+q.max.x)/2;
  b.x=esq?q.min.x-m-.5:q.max.x+m+.5;b.d=esq?-1:1;return false;
 }
 if(fr-b.atk<45)return false;
 let nx=b.x;
 if(b.x1>b.x0){
  if(b.x>=b.x1)b.d=-1;if(b.x<=b.x0)b.d=1;
  nx=b.x+b.sp*b.d;
 }else if(b.x!==b.x0)nx=passo(b.x,b.x0,1); // parado que foi empurrado volta para o lugar
 if(nx===b.x)return false;
 if(!obraBate(b,nx,objs))b.x=nx;else if(b.x1>b.x0)b.d=-b.d;
 return false;
}
function obraBichos(p){
 const objs=Composite.allBodies(world).filter(q=>q.label==='solid'||q.label==='ec_caixa'||q.label==='chest');
 for(const b of ob.bichos){
  if(b.morto)continue;
  const coberto=obraAndar(b,objs);
  // pedra da baladeira: derrota qualquer animal deste mapa
  const by=b.ave?b.y+Math.sin(fr*.05+b.f)*14:b.y-15,i=b.fora<.5?-1:stones.findIndex(s=>[0,.5].some(k=>Math.hypot(s.x-s.vx*k-b.x,s.y-s.vy*k-by)<26));
  if(i>=0){stones.splice(i,1);b.morto=1;coins++;bump('k');pickFx('stomp',b.x,b.y-12);sc();updHud();tm='Acertou com a baladeira! +1 moeda';tt=100;continue}
  // quem mora no chão: 2 s escondido, treme a terra, 2,5 s para fora
  if(BURACO[b.k]){const t=(ob.t+b.f)%300;b.fora=coberto||t<120?0:t<150?.001:Math.min(1,(t-150)/15,(300-t)/15)}
  if(b.fora<.5)continue;
  const dx=Math.abs(p.x-b.x),pe=p.y+43,topo=(b.ave?b.y-12:b.y-26);
  if(dx>28||pe<topo||p.y-30>(b.ave?b.y+10:b.y))continue;
  // pulou em cima (caindo, com os pés na parte de cima do bicho): só vale para os de PISAVEL
  if(PISAVEL[b.k]&&R.t.velocity.y>.5&&pe<b.y-6){b.morto=1;coins++;bump('k');pickFx('stomp',b.x,b.y-12);sc();updHud();obraQuica(-9);tm='Pisou no bicho! +1 moeda';tt=100;continue}
  if(inv<fr){b.atk=fr;b.morte=deaths+1;b.d=p.x<b.x?-1:1;b.hx=p.x;b.hy=p.y;SFX.play('hurt')} // ataca virado para o boneco
  hurt(FALA[b.k]||NM[b.k]);if(lvl!==OBRA)return
 }
}
function obraQuica(v){R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x,y:v}));ground=-99;lastJ=fr;ob.corte=fr}
function ninhos(ink){
 for(const [x,y] of AVES){const n=y+52;cx.save();cx.strokeStyle=ink;cx.lineWidth=2;
  cx.beginPath();for(const d of [-28,28]){cx.moveTo(x+d,n+12);cx.lineTo(x,n-190)}cx.stroke(); // cabos do guindaste
  cx.fillStyle='#c3ccda';cx.fillRect(x-40,n+10,80,9);cx.strokeRect(x-40,n+10,80,9);
  for(const d of [-9,6]){cx.beginPath();cx.ellipse(x+d,n-2,7,9,0,0,7);cx.fillStyle='#fff3d8';cx.fill();cx.stroke()}
  cx.beginPath();cx.ellipse(x,n+4,27,10,0,0,Math.PI);cx.closePath();cx.fillStyle='#8a5c2e';cx.fill();cx.stroke();
  cx.strokeStyle='#5a3820';for(let i=-30;i<28;i+=7){cx.beginPath();cx.moveTo(x+i,n+2+(i&3));cx.lineTo(x+i+13,n+8-(i&5));cx.stroke()}
  cx.restore()}
}
function desenhaBichos(ink){
 const el=(x,y,rx,ry,c,a=0)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,a,0,7);cx.fillStyle=c;cx.fill();cx.stroke()};
 const poli=(p,c)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fillStyle=c;cx.fill();cx.stroke()};
 const olho=(x,y)=>{cx.fillStyle='#111';cx.beginPath();cx.arc(x,y,2,0,7);cx.fill()};
 ninhos(ink);
 for(const b of ob.bichos){
  if(b.morto)continue;
  cx.save();cx.lineWidth=2.5;cx.strokeStyle=ink;
  const at=fr-b.atk;
  if(at<45)poseAtaque(b,Math.max(0,at)/45);
  if(BURACO[b.k]){
   cx.translate(b.x,b.y);
   const treme=b.fora===.001?Math.sin(fr*.9)*3:0;
   if(b.fora>.01){cx.save();cx.beginPath();cx.rect(-30,-60,60,60);cx.clip();cx.translate(0,32*(1-b.fora));
    if(b.k==='toupeira'){el(0,-10,15,18,'#6b5248');el(0,-8,7,5,'#f0a0a8');olho(-6,-17);olho(6,-17);el(-13,-3,6,4,'#f0c0a0');el(13,-3,6,4,'#f0c0a0')}
    else{const s=Math.sin(fr*.15)*4;for(let i=0;i<4;i++)el(Math.sin(i+fr*.1)*3+(i===3?s:0),-4-i*8,8,7,'#e58a94');olho(s-3,-30);olho(s+3,-30)}
    cx.restore()}
   el(treme,0,19,6,'#5a3820'); // montinho de terra
  }else if(b.k==='formigueiro'){
   cx.translate(b.x,b.y);
   cx.beginPath();cx.moveTo(-26,0);cx.quadraticCurveTo(-14,-6,-9,-22);cx.quadraticCurveTo(0,-30,9,-22);cx.quadraticCurveTo(14,-6,26,0);cx.closePath();cx.fillStyle='#b0683a';cx.fill();cx.stroke();
   el(0,-24,6,3,'#3a2214'); // boca do formigueiro
   for(const [x,y] of [[-12,-7],[7,-12],[14,-4],[-3,-15]])el(x,y,2,1.5,'#8a4a26');
   for(let i=0;i<5;i++){const t=(fr*.006+i*.2+b.f*.01)%1,l=i%2?1:-1,x=l*(4+t*26),y=-24*(1-t)*(1-t)-2; // formigas descendo
    cx.fillStyle='#b3231a';for(const [d,r] of [[-3.5,2.2],[0,1.6],[3.5,2.5]]){cx.beginPath();cx.arc(x+d*l,y,r,0,7);cx.fill()}
    cx.lineWidth=1;cx.beginPath();for(const d of [-2,1,3]){cx.moveTo(x+d,y);cx.lineTo(x+d+Math.sin(fr*.5+i+d),y+4)}cx.stroke();cx.lineWidth=2.5}
  }else if(b.k==='tatu'&&at<45){ // vira bola
   cx.translate(b.x,b.y);el(0,-13,15,15,'#b9967a');for(const x of [-7,0,7]){cx.beginPath();cx.ellipse(x*.4,-13,Math.abs(x)*.8+2,14,0,-1.4,1.4);cx.stroke()}el(9,-8,4,3,'#d4b49a');
  }else if(b.k==='tatu'){
   cx.translate(b.x,b.y);cx.scale(b.d,1);
   for(const x of [-8,8])el(x+Math.sin(fr*.4+x)*2,-3,4,4,'#8a6a50');
   cx.beginPath();cx.ellipse(0,-7,17,15,0,Math.PI,0);cx.closePath();cx.fillStyle='#b9967a';cx.fill();cx.stroke();
   for(const x of [-7,0,7]){cx.beginPath();cx.moveTo(x,-7);cx.lineTo(x,-20);cx.stroke()}
   el(19,-9,8,5,'#d4b49a',.3);olho(20,-11);el(15,-15,2.5,5,'#d4b49a');
  }else if(b.k==='marimbondo'){
   const y=b.y+Math.sin(fr*.12+b.f)*14,a=Math.sin(fr*1.3)*.3;cx.translate(b.x,y);cx.scale(b.d,1);
   el(-3,-11,6,10,'rgba(230,245,255,.85)',-.5+a);el(5,-11,5,9,'rgba(230,245,255,.85)',.4-a);el(-9,0,11,8,'#ffc62e');for(const x of [-13,-7]){cx.beginPath();cx.moveTo(x,-7);cx.lineTo(x,7);cx.stroke()}el(5,-1,6,6,'#3a2a20');el(13,-3,6,6,'#ffc62e');el(15,-4,3,3,'#ff2a1a');
   poli([[-19,-4],[-33,4],[-18,4]],'#3a2a20');cx.beginPath();cx.moveTo(10,-10);cx.lineTo(19,-6);cx.moveTo(15,2);cx.lineTo(21,5);cx.lineTo(17,7);cx.stroke();
   cx.strokeStyle='#e0261a';for(const d of [0,7,14]){cx.beginPath();cx.moveTo(8+d,-24+d*.4);cx.lineTo(12+d,-19+d*.4);cx.stroke()}
  }else if(b.k==='rato'||b.k==='gamba'||b.k==='gato'||b.k==='cachorro'){
   cx.translate(b.x,b.y);cx.scale(b.d,1);
   const [cor,cl,t]={rato:['#8b8a6a','#c9a58c',.75],gamba:['#6f6a70','#f2eee6',1],gato:['#3f3b4a','#f0a8b0',.95],cachorro:['#d49a4e','#f4dcae',1.15]}[b.k];cx.scale(t,t);
   const bravo=b.k==='cachorro'||b.k==='gato',passo=Math.sin(fr*.4+b.f)*(b.k==='rato'?1.5:3),aba=Math.sin(fr*(bravo?.5:.2)+b.f)*5;
   if(bravo)cx.translate(Math.sin(fr*1.1)*1.2,0); // tremendo de raiva
   if(b.k==='gato'){cx.translate(0,-4);cx.rotate(-.12+Math.sin(fr*.15)*.08);cx.translate(0,4)} // armando o bote
   cx.beginPath();cx.moveTo(-16,-13);cx.quadraticCurveTo(-32,-10+aba,b.k==='rato'?-40:-28,b.k==='rato'?-6:-30+aba);cx.lineWidth=7;cx.strokeStyle=ink;cx.stroke();cx.lineWidth=3.5;cx.strokeStyle=b.k==='rato'||b.k==='gamba'?cl:cor;cx.stroke();cx.lineWidth=2.5;cx.strokeStyle=ink;
   for(const [x,d] of [[-11,1],[-3,-1],[7,1],[13,-1]])el(x+passo*d,-4,3.5,5,cor);
   el(0,-13,18,10,cor);el(2,-10,11,6,cl);
   if(b.k==='cachorro'){for(let i=-12;i<9;i+=5)poli([[i,-21],[i+2,-31],[i+6,-21]],'#8a5c2e'); // pelo arrepiado
     el(16,-23,10,9,cor);cx.lineWidth=1.3;poli([[20,-24],[34,-25],[33,-18],[22,-19]],cl);poli([[21,-15],[32,-10],[19,-9]],cl);poli([[22,-19],[33,-18],[31,-11],[21,-15]],'#8e1f28');
     for(const x of [24,28]){poli([[x,-19],[x+2,-15],[x+4,-19]],'#fff');poli([[x,-12],[x+2,-16],[x+4,-12]],'#fff')}
     el(33,-24,2.5,2.5,'#222');poli([[7,-30],[14,-34],[14,-27]],'#8a5c2e');el(20,-26,2.8,2.5,'#ff2a1a');cx.beginPath();cx.moveTo(15,-32);cx.lineTo(24,-27);cx.stroke();
     cx.lineWidth=2.5;const g=(fr*.03)%1;el(29,-9+g*9,1.5,2.5,'#cfeaff')}
   else if(b.k==='gato'){el(-4,-20,13,10,cor);for(let i=-14;i<6;i+=5)poli([[i,-27],[i+2,-36],[i+6,-28]],cor); // costas arqueadas
     poli([[7,-26],[5,-37],[17,-30]],cor);poli([[18,-29],[28,-36],[26,-23]],cor);el(17,-21,11,9,cor);
     cx.lineWidth=1.3;el(20,-15,6,5,'#8e1f28');for(const x of [16,21]){poli([[x,-19],[x+1.5,-14],[x+3,-19]],'#fff')}
     for(const x of [13,23]){el(x,-24,3.2,2.6,'#ffd21f');cx.beginPath();cx.moveTo(x,-26);cx.lineTo(x,-22);cx.stroke()}cx.beginPath();cx.moveTo(8,-30);cx.lineTo(16,-26);cx.moveTo(29,-30);cx.lineTo(20,-26);cx.stroke();
     el(27,-9+passo,5,4,cor);for(const d of [-3,0,3]){cx.beginPath();cx.moveTo(31,-9+passo+d);cx.lineTo(37,-7+passo+d*1.4);cx.stroke()}}
   else{el(13,-25,5,6,cor);el(13,-25,2.5,3,cl);poli([[10,-22],[20,-24],[34,-13],[14,-9]],b.k==='gamba'?cl:cor);el(34,-13,2.5,2.5,'#f06a8a');olho(20,-18);if(b.k==='gamba')el(14,-19,4,3,'#3a3540');
     else{for(const [x,y,a] of [[-9,-16,4],[2,-18,3],[8,-9,3.5],[-3,-8,2.5]])el(x,y,a,a*.7,'rgba(75,55,30,.85)'); // sujeira
      el(-12,-12,3,2,'#b5c94a');cx.beginPath();cx.moveTo(16,-21);cx.lineTo(24,-20);cx.stroke();el(33,-9+(fr*.02%1)*5,1.5,2.5,'#b9e05a');
      for(let i=0;i<3;i++){const g=fr*.09+i*2.1;el(4+Math.cos(g)*22,-34+Math.sin(g*1.7)*9,2,1.5,'#222')}
      cx.strokeStyle='rgba(150,190,60,.9)';for(const x of [-12,0,12]){cx.beginPath();cx.moveTo(x,-28);cx.quadraticCurveTo(x+6,-34,x,-40);cx.quadraticCurveTo(x-6,-46,x,-50);cx.stroke()}cx.strokeStyle=ink}}
  }else if(b.ave){
   const y=b.y+Math.sin(fr*.05+b.f)*14,a=Math.sin(fr*.16+b.f);cx.translate(b.x,y);cx.scale(b.d,1);
   const asa=(dx,c)=>poli([[dx-4,-3],[dx-14,-16-a*14],[dx-36,-20-a*20],[dx-30,-12-a*15],[dx-33,-8-a*13],[dx-23,-6-a*9],[dx-24,-1-a*6],[dx+8,3]],c);
   asa(14,'#4a2f1c');poli([[-12,-2],[-28,-4],[-26,8],[-11,5]],'#5a3a22');el(0,0,15,9,'#6e4526');asa(2,'#7d502c');
   el(11,-6,8,7,'#d9a441');poli([[16,-10],[25,-7],[24,-1],[20,-5],[16,-4]],'#ffc62e');el(14,-8,2.6,2.4,'#ff9a1a');olho(14.5,-8);
   cx.beginPath();cx.moveTo(9,-13);cx.lineTo(19,-9);cx.stroke();
   for(const x of [-2,6]){cx.beginPath();cx.moveTo(x,8);cx.lineTo(x+2,13);cx.lineTo(x+6,14);cx.moveTo(x+2,13);cx.lineTo(x-1,16);cx.stroke()}
  }else drawAnim({position:{x:b.x,y:b.y-12},plugin:{k:b.k,walk:1,dir:b.d}},ink);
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
 for(const c of [ob.c1])if(sobre(c)){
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
 // o snorkel não some neste mapa
 if(snOn){outT=0;snT=2700}
 if(tm==='Snorkel ligado: 45 segundos!')tm='Snorkel ligado!';
 if(typeof tm==='string'&&tm.startsWith('Atalhos'))tm='';
 for(const [x,y] of PONTOS)if(Math.abs(p.x-x)<50&&Math.abs(p.y+43-y)<30&&(ob.volta.x!==x||ob.volta.y!==y)){ob.volta={x,y};avisa('🚩 Ponto salvo!',100)}

 // botões: basta pisar (o 🤚 / E também serve)
 const pisado=b=>Math.abs(p.x-b.x)<30&&Math.abs(p.y+43-b.y)<22;
 const toca=(nome,b)=>{const em=pisado(b),novo=em&&!ob.pis[nome];ob.pis[nome]=em;return novo||(aperta&&perto(p,b))};
 // caixas: segure agarrar para arrastar
 for(const c of [ob.c1]){
  const k=c.position,t=c.plugin.t,emCima=Math.abs(p.x-k.x)<t/2+8&&p.y<k.y-t/2-20;
  if(pega&&!gb&&hang<0&&(!emCima||obraNaAgua(p))&&Math.abs(k.x-p.x)<t/2+45&&Math.abs(k.y-p.y)<75){gb=c;gdx=(k.x<p.x?-1:1)*(t/2+22)}
  // volta sozinha: fora do lugar e sem ninguém usando por VOLTA_CAIXA segundos
  const longe=Math.hypot(k.x-c.plugin.x,k.y-c.plugin.y)>60,
   noElevador=c===ob.c1&&k.x>ELEV.x&&k.x<ELEV.x+ELEV.w&&Math.abs(k.y+t/2-ob.elev.bounds.min.y)<14,
   usando=gb===c||Math.hypot(p.x-k.x,p.y-k.y)<130;
  c.plugin.parada=longe&&!usando&&!noElevador?(c.plugin.parada||0)+1:0;
  if(k.y>1010||c.plugin.parada>VOLTA_CAIXA*60){c.plugin.parada=0;Body.setPosition(c,{x:c.plugin.x,y:c.plugin.y});Body.setVelocity(c,{x:0,y:0});avisa('A caixa voltou para o lugar!')}
 }

 // na água: segurando a caixa, o boneco afunda até o fundo ao lado dela (sem boiar por cima)
 if(pega&&gb===ob.c1&&obraNaAgua(gb.position)){
  const dy=Math.max(-4,Math.min(4,gb.position.y+gb.plugin.t/2-43-p.y));
  R.parts.forEach(b=>{Body.translate(b,{x:0,y:dy});Body.setVelocity(b,{x:b.velocity.x,y:0})});ground=fr;
 }
 // enquanto é arrastada, a caixa não empurra o boneco
 for(const c of [ob.c1])c.collisionFilter.group=gb===c&&pega?-1:0;

 // ELEVADOR: caixa em cima + você em cima = sobe
 {const c=ob.c1.position,e=ob.elev,topo=e.bounds.min.y;
  const temCaixa=c.x>ELEV.x+10&&c.x<ELEV.x+ELEV.w&&Math.abs(c.y+40-topo)<14;
  const noElev=emCimaDe(p,e,4)||(temCaixa&&Math.abs(p.x-c.x)<55&&Math.abs(p.y+43-(c.y-40))<18);
  const sobe=temCaixa&&noElev;
  // chegou em cima: segura lá no alto para dar tempo de sair (o tempo conta depois que você sai)
  if(sobe&&topo<=ELEV_ALTO+1)ob.espera=ELEV_ESPERA*60;else if(ob.espera)ob.espera--;
  const alvo=sobe||ob.espera?ELEV_ALTO:ELEV.y;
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
 // 3: pise no botão e corra, a porta desce devagar
 {const pisa=Math.abs(p.x-1920)<35&&Math.abs(p.y+43-900)<30;
  if(pisa&&!ob.pisou)avisa('Porta abrindo! Corra!',100);ob.pisou=pisa;
  ob.porta=passo(ob.porta,pisa?1:0,pisa?1/30:1/150);
  Body.setPosition(ob.porta2,{x:1775,y:750-ob.porta*290});
  if(!pisa&&ob.porta<1&&p.x>PORTA2.x-6&&p.x<PORTA2.x+56&&p.y>600&&900-ob.porta*290>p.y-25)die('A porta te esmagou!')}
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

// ===== desenho: A GRANDE OBRA MALUCA (só visual; a física lê os mesmos corpos de sempre) =====
const rnd=i=>{const v=Math.sin(i*127.1+31.7)*43758.5453;return v-Math.floor(v)};
const BRILHO={};
function brilho(x,y,r,cor,a=1){ // halo em imagem pronta: mais leve que gradiente ou sombra por quadro
 let s=BRILHO[cor];if(!s){s=BRILHO[cor]=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+cor+',.8)');g.addColorStop(1,'rgba('+cor+',0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
 const o=cx.globalAlpha;cx.globalAlpha=a;cx.drawImage(s,x-r,y-r,r*2,r*2);cx.globalAlpha=o}
window.obraCenario=function(ink){
 if(!ob)return;
 const m=cx.getTransform(),X0=-m.e/m.a-40,Y0=-m.f/m.d-40,X1=X0+cx.canvas.width/m.a+80,Y1=Y0+cx.canvas.height/m.d+80;
 const ve=(x,w=0)=>x+w>X0&&x<X1;
 cx.save();cx.lineJoin=cx.lineCap='round';
 const borda=(l=3)=>{cx.strokeStyle=ink;cx.lineWidth=l;cx.stroke()};
 const r=(x,y,w,h,c,raio=4,l=3)=>{cx.beginPath();cx.roundRect(x,y,w,h,Math.max(0,Math.min(raio,h/2,w/2)));cx.fillStyle=c;cx.fill();if(l)borda(l)};
 const poli=(p,c,l=0)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fillStyle=c;cx.fill();if(l)borda(l)};
 const linha=(a,b,c,d,cor,l)=>{cx.beginPath();cx.moveTo(a,b);cx.lineTo(c,d);cx.strokeStyle=cor;cx.lineWidth=l;cx.stroke()};
 const bola=(x,y,raio,c,l=0)=>{cx.beginPath();cx.arc(x,y,raio,0,7);cx.fillStyle=c;cx.fill();if(l)borda(l)};
 const grad=(y0,y1,...c)=>{const g=cx.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
 const recorte=(x,y,w,h,f)=>{cx.save();cx.beginPath();cx.rect(x,y,w,h);cx.clip();f();cx.restore()};
 const faixa=(x,y,w,h)=>{r(x,y,w,h,'#ffc62e',3,0);recorte(x,y,w,h,()=>{for(let i=x-h;i<x+w;i+=22)poli([[i,y+h],[i+h,y],[i+h+10,y],[i+10,y+h]],'#2d2a32')});cx.beginPath();cx.rect(x,y,w,h);borda(2)};
 const parafusos=(x,y,w,h)=>{for(const a of [x+7,x+w-7])for(const b of [y+7,y+h-7])bola(a,b,2.6,'#e8eef5',1)};
 const madeira=(x,y,w,h)=>{r(x,y,w,h,grad(y,y+h,'#e0a866','#a66a34'),4);const n=Math.max(1,Math.round(w/40));
  for(let i=1;i<n;i++)linha(x+i*w/n,y+2,x+i*w/n,y+h-2,'#6d3f1d',2);linha(x+5,y+h*.55,x+w-5,y+h*.55,'rgba(90,45,15,.35)',1);if(w>40&&h>14)parafusos(x,y,w,h)};
 const metal=(x,y,w,h)=>{r(x,y,w,h,grad(y,y+h,'#c3d0de','#647489'),3);linha(x+4,y+4,x+w-4,y+4,'rgba(255,255,255,.7)',2);if(h>14)parafusos(x,y,w,h)};
 const concreto=q=>{const {x,y,w,h}=q;r(x,y,w,h,grad(y,y+h,'#c4c6cf','#80849a'),3);recorte(x,y,w,h,()=>{
  for(let i=0;i<w*h/500;i++)bola(x+rnd(i+x)*w,y+rnd(i+y+9)*h,1.4,'rgba(50,50,75,.3)');
  for(let j=y+40;j<y+h;j+=40)linha(x,j,x+w,j,'rgba(50,50,75,.35)',2);
  linha(x+w*.3,y,x+w*.45,y+22,'#55586d',1.5);linha(x+w*.45,y+22,x+w*.36,y+40,'#55586d',1.5)})};
 const placa=(s,x,y)=>{if(!ve(x-130,260))return;cx.font='bold 15px sans-serif';cx.textAlign='center';const w=cx.measureText(s).width+28;
  linha(x,y+14,x,y+36,ink,6);r(x-w/2,y-15,w,31,'#ffc62e',6);r(x-w/2+4,y-11,w-8,23,'#fff3d1',3,0);bola(x-w/2+8,y,2,ink);bola(x+w/2-8,y,2,ink);cx.fillStyle='#3a2415';cx.fillText(s,x,y+6)};
 const botao=(b,on)=>{brilho(b.x,b.y-10,34,on?'90,255,140':'255,90,60',.7);faixa(b.x-24,b.y-6,48,7);r(b.x-15,b.y-(on?10:16),30,on?5:11,on?'#4cd978':'#ef4b3f',5)};
 const agua=(x,y,w,h)=>{if(h<2)return;cx.fillStyle=grad(y,y+h,'rgba(70,205,235,.45)','rgba(20,80,170,.6)');cx.fillRect(x,y,w,h);
  cx.beginPath();for(let i=0;i<=w;i+=10){const b=y+Math.sin(i*.07+fr*.08)*2.5;i?cx.lineTo(x+i,b):cx.moveTo(x,b)}cx.strokeStyle='#e4fbff';cx.lineWidth=3;cx.stroke();
  for(let i=0;i<w/45;i++){const f=(fr*.006+rnd(i+x))%1;bola(x+rnd(i+7)*w,y+h*(1-f),2,'rgba(230,250,255,.5)')}};

 // ---- céu, montanhas, prédios em obra e guindastes (camadas com paralaxe) ----
 cx.fillStyle=grad(-300,560,'#3f8fe0','#8fd0f7','#ffe3b0');cx.fillRect(X0,Y0,X1-X0,Math.max(0,600-Y0));
 brilho(X0+(X1-X0)*.78,Y0+150,150,'255,240,180');bola(X0+(X1-X0)*.78,Y0+150,34,'#fff6cf');
 const camada=(f,passo,fn)=>{const d=X0*(1-f);for(let k=Math.floor((X0-d)/passo)-1;k<=(X1-d)/passo;k++)fn(k*passo+d,k)};
 camada(.12,190,(x,k)=>{const h=150+rnd(k)*130;poli([[x-80,600],[x+95,520-h],[x+270,600]],'#8fb4e0');poli([[x+66,520-h+44],[x+95,520-h],[x+126,520-h+46],[x+96,520-h+32]],'#eef6ff')});
 camada(.3,170,(x,k)=>{const h=110+rnd(k+4)*190,y=560-h;cx.fillStyle='#6789bd';cx.fillRect(x,y,96,h);
  for(let j=y+14;j<540;j+=28)for(let i=12;i<84;i+=26){cx.fillStyle=rnd(k*9+i+j)>.72?'#ffe08a':'#4f6fa3';cx.fillRect(x+i,j,13,15)}
  for(let i=0;i<=96;i+=32)linha(x+i,y,x+i,y-26,'#4f6fa3',4);linha(x,y-22,x+96,y-22,'#4f6fa3',3)});
 camada(.55,720,(x,k)=>{const topo=-90+rnd(k)*80,bal=Math.sin(fr*.008+k)*26,c='#e9a43a';
  for(const a of [x,x+26])linha(a,600,a,topo,c,5);for(let j=600;j>topo;j-=32)linha(x,j,x+26,j-32,c,3);
  linha(x-90,topo,x+270,topo,c,8);linha(x-90,topo-18,x+270,topo,c,2);linha(x+13,topo-46,x+270,topo,c,3);linha(x+13,topo-46,x+13,topo,c,5);r(x-95,topo,44,28,'#7b6a86',3,2);
  const gx=x+170+bal*2,gy=topo+110+bal;linha(gx,topo,gx,gy,'#4a4560',2);r(gx-24,gy,48,22,'#d9643a',3,2);bola(x+270,topo,4,(fr>>5)%2?'#ff4a3a':'#7a3038')});

 camada(.2,330,(x,k)=>{const nx=x+(fr*.15)%330,y=10+rnd(k+11)*150,t=.7+rnd(k)*.7;for(const [dx,dy,R_] of [[0,0,26],[28,-13,32],[60,0,24],[30,8,28]])bola(nx+dx*t,y+dy*t,R_*t,'rgba(255,255,255,.85)')});
 {const d=((fr*.25)%(X1-X0+500))-250+X0,y=Y0+120+Math.sin(fr*.02)*8;cx.beginPath();cx.ellipse(d,y,82,30,0,0,7);cx.fillStyle='#ff8a3d';cx.fill();borda(2);poli([[d-70,y],[d-108,y-25],[d-100,y],[d-108,y+25]],'#e5542f',2);r(d-22,y+30,44,13,'#fff3d1',4,2);cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText('OBRA MALUCA',d,y+5)}
 camada(.7,560,(x,k)=>{const t=230+rnd(k+8)*100;for(let i=0;i<=3;i++)linha(x+i*60,600,x+i*60,t,'#b5553f',8);
  for(let j=t,n=0;j<560;j+=62,n++){linha(x-8,j,x+188,j,'#d46a48',9);for(let i=0;i<3;i++){if(rnd(k*7+n*3+i)>.55){cx.fillStyle='rgba(175,190,215,.9)';cx.fillRect(x+i*60+5,j+6,50,50);linha(x+i*60+30,j+8,x+i*60+30,j+54,'#e8f2ff',3)}else linha(x+i*60,j,x+i*60+60,j+62,'#b5553f',3)}}
  linha(x-8,t,x+188,t,'#ffc62e',4)});
 camada(.82,260,(x,k)=>{bola(x,640,120+rnd(k+3)*40,'#4f9a63');bola(x+120,660,110,'#62ad5c');for(let i=0;i<3;i++){const a=x+30+i*55,y=520+rnd(k+i)*25;linha(a,y,a,y+40,'#6e4a32',7);bola(a,y-6,19,'#3f8a4e');bola(a+9,y+4,14,'#4f9a50')}});
 const roda=(x,y,a=13)=>{bola(x,y,a,'#35333f',3);bola(x,y,a*.45,'#c3ccda');const g=fr*.03;linha(x,y,x+Math.cos(g)*a*.45,y+Math.sin(g)*a*.45,ink,2)};
 const escavadeira=(x,y)=>{r(x-55,y-22,104,22,'#3c3a46',11);for(let i=-40;i<=35;i+=25)roda(x+i,y-11,8);r(x-48,y-64,70,42,'#ffb624',8);r(x-22,y-96,40,34,'#ffb624',6);r(x-16,y-90,28,22,'#bfeaff',3,2);
  const a=Math.sin(fr*.025)*14,mx=x+75,my=y-108+a*.5,px=x+108,py=y-52+a;linha(x+18,y-56,mx,my,ink,16);linha(x+18,y-56,mx,my,'#ffb624',10);linha(mx,my,px,py,ink,13);linha(mx,my,px,py,'#ffb624',7);poli([[px-12,py-4],[px+18,py],[px+8,py+22],[px-8,py+16]],'#7d8aa3',3);bola(mx,my,6,'#7d8aa3',2)};
 const betoneira=(x,y)=>{linha(x-30,y-14,x+30,y-52,'#465066',7);roda(x-28,y-13);roda(x+28,y-13);cx.save();cx.translate(x,y-52);cx.rotate(-.35);cx.beginPath();cx.ellipse(0,0,36,27,0,0,7);cx.fillStyle='#e8603c';cx.fill();borda(3);
  for(let i=0;i<3;i++){const v=((fr*.6+i*24)%72)-36,h=25*Math.sqrt(Math.max(0,1-v*v/1296));linha(v,-h,v,h,'#fff0d0',5)}cx.restore()};
 const caminhao=(x,y)=>{for(let i=0;i<4;i++){const f=(fr*.014+i/4)%1;bola(x-86-f*40,y-30-f*34,4+f*11,'rgba(235,240,250,'+(.7*(1-f))+')')}r(x-80,y-30,160,12,'#465066',3);poli([[x-82,y-72],[x+22,y-72],[x+14,y-30],[x-70,y-30]],'#3f8fd0',3);for(let i=0;i<6;i++)bola(x-66+i*15,y-76-(i%2)*7,11,'#c9a06a',2);r(x+28,y-76,50,48,'#ff7a2a',9);r(x+42,y-68,30,20,'#bfeaff',4,2);roda(x-52,y-14,15);roda(x-16,y-14,15);roda(x+54,y-14,15);brilho(x+84,y-40,22,'255,230,140',.9);bola(x+75,y-40,5,'#ffe98a',2);r(x+74,y-31,10,8,'#465066',2,2);bola(x+52,y-82,6,(fr>>4)%2?'#ffd23f':'#c98a1a',2)};
 // canteiro distante: platôs de terra com as máquinas pequenas trabalhando lá longe
 camada(.75,430,(x,k)=>{const t=((k%3)+3)%3,topo=205+rnd(k+21)*25;
  poli([[x-30,600],[x+45,topo],[x+355,topo],[x+440,600]],'#c99a78');linha(x+45,topo,x+355,topo,'#e6c29c',6);
  for(let j=topo+38;j<560;j+=46)linha(x+45-(j-topo)*.18,j,x+355+(j-topo)*.2,j,'rgba(130,80,70,.3)',5);
  poli([[x+270,topo],[x+310,topo-30],[x+350,topo]],'#b98560');
  cx.save();const vai=t===0?Math.sin(fr*.006+k)*65:0;cx.translate(x+180+vai,topo);cx.scale(t===0&&Math.cos(fr*.006+k)<0?-.55:.55,.55);
  [caminhao,escavadeira,betoneira][t](0,0);cx.restore();
  poli([[x-30,600],[x+45,topo-48],[x+355,topo-48],[x+440,600]],'rgba(143,208,247,.22)')}); // névoa da distância
 // ---- andaimes, tubos com vapor e tapumes ----
 camada(1,460,(x,k)=>{if(x<-60||x>3400)return;const b=560,t=300+rnd(k+2)*90;
  for(const a of [x,x+70,x+140])linha(a,t,a,b,'#8595ab',6);for(let j=b-70;j>t-10;j-=70){linha(x-8,j,x+148,j,'#c08a50',8);linha(x,j,x+70,j+70,'#a3b1c4',2);linha(x+140,j,x+70,j+70,'#a3b1c4',2)}
  linha(x+230,b,x+230,430,'#5f7690',18);linha(x+230,430,x+262,430,'#5f7690',18);
  for(let i=0;i<4;i++){const f=(fr*.008+i/4)%1;bola(x+270+f*22,425-f*70,6+f*14,'rgba(255,255,255,'+(.55*(1-f))+')')}});

 // ---- mina: rocha, escoras, cristais, cogumelos, cachoeiras, trilhos ----
 cx.fillStyle=grad(590,1150,'#4a3560','#281d45','#130f28');cx.fillRect(X0,595,X1-X0,Math.max(0,Y1-595));
 camada(.6,130,(x,k)=>{const y=650+rnd(k)*300;poli([[x,y],[x+45,y-35],[x+105,y-10],[x+95,y+45],[x+30,y+55]],'rgba(130,100,175,.22)')});
 camada(1,75,(x,k)=>poli([[x,598],[x+75,598],[x+38,615+rnd(k)*42]],'#5b4173'));
 for(const x of [420,1250,1650,2080,2620,3180]){if(!ve(x-60,120))continue;for(const a of [-50,50])linha(x+a,600,x+a,900,'#6e4a32',11);linha(x-62,640,x+62,640,'#8a5f3e',12);
  brilho(x,676,75,'255,190,90',.55+.12*Math.sin(fr*.07+x));linha(x,646,x,668,ink,2);r(x-7,668,14,17,'#ffd66b',4,2)}
 for(const x of [860,1780,2950]){if(!ve(x,40))continue;cx.fillStyle='rgba(90,200,255,.35)';cx.fillRect(x,600,30,300);
  for(let i=0;i<9;i++){const f=(fr*.012+i/9)%1;linha(x+4+(i*11)%24,600+f*280,x+4+(i*11)%24,616+f*280,'#d5f5ff',2)}brilho(x+15,895,45,'140,220,255')}
 camada(1,215,(x,k)=>{if(x<0||x>3400)return;const y=900,c=[['90,170,255','#69b7ff'],['190,110,255','#c583ff'],['80,255,170','#63f0ae']][((k%3)+3)%3],p=.7+.3*Math.sin(fr*.04+k);
  brilho(x,y-25,70,c[0],p);for(const [dx,h,w] of [[-14,32,8],[0,54,11],[15,28,8]])poli([[x+dx-w,y],[x+dx-w*.6,y-h*.7],[x+dx,y-h],[x+dx+w,y-h*.6],[x+dx+w*.7,y]],c[1],2);
  r(x+70,y-16,7,16,'#efe0cf',2,1.5);cx.beginPath();cx.ellipse(x+73,y-16,15,11,0,Math.PI,0);cx.closePath();cx.fillStyle='#e8607f';cx.fill();borda(2);bola(x+68,y-21,2.5,'#fff')});
 for(const [a,b] of [[1450,2300],[2600,3000]]){for(let x=a;x<b;x+=28)if(ve(x,28))linha(x+8,899,x+18,899,'#6e4a32',6);linha(a,894,b,894,'#aab6c8',3)}
 for(const x of [1540,2780]){poli([[x-34,862],[x+34,862],[x+24,886],[x-24,886]],'#7d8aa3',3);for(let i=-2;i<3;i++)bola(x+i*11,859-(i&1)*5,8,i&1?'#69b7ff':'#8a7a9c',2);for(const a of [-18,18])bola(x+a,890,7,'#3c3a4c',2)}
 for(let i=0;i<60;i++){const x=X0+((rnd(i)*1400+fr*.2-X0)%(X1-X0)+(X1-X0))%(X1-X0),y=1050-(rnd(i+5)*420+fr*(.15+rnd(i+2)*.3))%420;bola(x,y,1.6,'rgba(255,235,190,.55)')}
 for(let i=0;i<8;i++){const x=200+i*410,f=(fr*.007+rnd(i))%1;if(ve(x))bola(x,610+f*f*285,3,'#8d7ba6')}

 // ---- mecanismos e terreno ----
 {const q=ob.tab;cx.save();cx.translate(q.position.x,q.position.y);cx.rotate(q.angle);concreto({x:-175,y:-10,w:350,h:20});faixa(-175,-3,30,7);faixa(145,-3,30,7);cx.restore()}
 for(const [x,y,w] of ESPINHOS){faixa(x,y-6,w,8);for(let k=x;k<x+w-1;k+=25){poli([[k,y-5],[k+12.5,y-31],[k+25,y-5]],'#e9eef6',2);linha(k+12.5,y-27,k+7,y-9,'#8d9ab0',2)}}
 TERRA.forEach((q,n)=>{if(!ve(q.x,q.w))return;const mina=q.y>=560;
  r(q.x,q.y,q.w,q.h,mina?grad(q.y,q.y+q.h,'#7a6290','#453458'):grad(q.y,q.y+q.h,'#b9774a','#6e4130'),5);
  recorte(q.x,q.y,q.w,q.h,()=>{for(let i=0;i<q.w*q.h/2400;i++){const x=q.x+rnd(i+n*50)*q.w,y=q.y+14+rnd(i+n*50+7)*q.h,s=5+rnd(i)*9;
    poli([[x-s,y],[x-s*.3,y-s*.6],[x+s,y-s*.2],[x+s*.5,y+s*.6]],mina?'rgba(190,165,220,.25)':'rgba(255,205,150,.22)')}
   cx.fillStyle='rgba(20,10,30,.25)';cx.fillRect(q.x+q.w-10,q.y,10,q.h)});
  if(mina){r(q.x,q.y,q.w,9,'#9d86b8',3,2)}else{r(q.x,q.y,q.w,12,'#6fc043',5);for(let x=q.x+9;x<q.x+q.w-6;x+=19){bola(x,q.y+11,4,'#6fc043');linha(x,q.y,x+Math.sin(fr*.04+x)*2+3,q.y-6,'#4e9a2c',2)}}});
 // enterrados na terra
 TERRA.forEach((q,n)=>{if(q.y>=560||q.h<80||!ve(q.x,q.w))return;recorte(q.x,q.y+20,q.w,q.h-20,()=>{
  for(let j=q.y+75,c=0;j<q.y+q.h;j+=75,c++){cx.beginPath();for(let x=q.x;x<=q.x+q.w;x+=30)cx.lineTo(x,j+Math.sin(x*.03+c)*6);cx.strokeStyle='rgba(60,25,20,.35)';cx.lineWidth=7;cx.stroke()}
  for(let x=q.x+60,i=0;x<q.x+q.w-30;x+=170,i++){const y=q.y+60+rnd(i+n*9)*Math.max(10,q.h-90),t=(i+n)%3;
   if(t===0){linha(x-35,y,x+35,y,'#4f8f86',16);linha(x-35,y-4,x+35,y-4,'#8fd0c4',3);for(const a of [-35,35])r(x+a-5,y-12,10,24,'#3d6f69',3,2)}
   else if(t===1){linha(x-18,y+6,x+18,y-6,'#f1e4c6',8);for(const [a,b] of [[-21,3],[-19,11],[21,-3],[19,-11]])bola(x+a,y+b,5,'#f1e4c6')}
   else{cx.save();cx.translate(x,y);cx.rotate(fr*.004+i);for(let k=0;k<8;k++){cx.rotate(Math.PI/4);r(-4,-21,8,10,'#8b93a6',2,0)}bola(0,0,15,'#8b93a6',2);bola(0,0,5,'#5a3b30');cx.restore()}}})});
 // máquinas e materiais (só enfeite, sem colisão)
 const canos=(x,y)=>{if(!ve(x-40,100))return;for(const [a,b] of [[0,0],[30,0],[60,0],[15,-26],[45,-26],[30,-52]]){bola(x+a,y-15+b,15,'#8fa0b8',3);bola(x+a,y-15+b,8,'#3f475a')}};
 const cerca=(x,y,w)=>{if(!ve(x,w))return;for(let i=0;i<w;i+=62){linha(x+i,y,x+i,y-36,'#7d8aa3',5);faixa(x+i,y-34,56,11)}linha(x+w-4,y,x+w-4,y-36,'#7d8aa3',5)};
 const poste=(x,y)=>{if(!ve(x-60,120))return;linha(x,y,x,y-130,'#465066',6);linha(x,y-130,x+28,y-130,'#465066',5);brilho(x+28,y-118,48,'255,215,110',.8);r(x+18,y-130,20,13,'#ffd66b',5,2)};
 cerca(250,400,186);poste(565,400);canos(1215,250);cerca(1420,250,124);poste(1760,250);
 canos(2580,250);poste(2860,250);
 // varal de bandeirinhas
 for(const [a,b,y] of [[180,565,270],[1215,1490,100],[2420,2690,90]]){if(!ve(a,b-a))continue;linha(a,y,a,y+40,'#465066',3);linha(b,y,b,y+40,'#465066',3);cx.beginPath();cx.moveTo(a,y);cx.quadraticCurveTo((a+b)/2,y+44,b,y);cx.strokeStyle=ink;cx.lineWidth=2;cx.stroke();
  for(let i=1;i<10;i++){const t=i/10,x=a+(b-a)*t,v=y+88*t*(1-t),o=Math.sin(fr*.09+i)*3;poli([[x-9,v],[x+9,v],[x+o,v+20]],['#ff5d5d','#ffc62e','#4cc9f0','#6fd06a'][i%4],2)}}
 agua(600,400,400,160);agua(1000,400,200,Math.max(0,ob.elev.bounds.min.y-400));agua(750,900,200,80);
 {const y=ob.elev.bounds.min.y;for(const x of [1012,1188]){linha(x,-200,x,y,'#3f3a4a',4);bola(x,-196,12,'#93a3b8',3)}metal(1000,y,200,24);faixa(1008,y+14,184,8)}
 concreto(APOIO);
 for(const q of BONUS){brilho(q.x+40,q.y+8,60,'255,220,90',.6);metal(q.x,q.y,q.w,q.h);faixa(q.x+4,q.y+8,q.w-8,7)}
 {const h=120*(1-ob.abre);if(h>1){const y=PORTAO.y;r(PORTAO.x,y,100,h,'rgba(60,65,85,.55)',2);for(let x=PORTAO.x+10;x<PORTAO.x+100;x+=20)metal(x-4,y,8,h);faixa(PORTAO.x,y+h-12,100,12)}}
 concreto(PILAR);faixa(PILAR.x,PILAR.y+PILAR.h-14,PILAR.w,14);bola(2350,-264,8,(fr>>4)%2?'#ffb02e':'#8a5a20',2);
 {const y=ob.pilao.position.y-55;linha(2760,-300,2760,y,'#465066',18);linha(2756,-300,2756,y,'#b9c6d8',4);metal(2720,y,80,110);faixa(2714,y+92,92,18);bola(2760,y+40,16,'#ef4b3f',3)}
 agua(2900,900-ob.agua*95,300,ob.agua*95);{const q=ob.balsa.bounds;madeira(q.min.x,q.min.y,120,40)}
 cx.beginPath();cx.moveTo(2385,ob.balE.position.y);cx.lineTo(2385,630);cx.lineTo(2515,630);cx.lineTo(2515,ob.balD.position.y);cx.strokeStyle='#d9c7a3';cx.lineWidth=3;cx.stroke();
 for(const x of [2385,2515]){bola(x,630,13,'#93a3b8',3);linha(x,630,x+Math.cos(fr*.02+ob.bal*.1)*11,630+Math.sin(fr*.02+ob.bal*.1)*11,ink,2)}
 for(const b of [ob.balE,ob.balD]){const q=b.bounds;madeira(q.min.x,q.min.y,90,20)}
 {const q=ob.porta2.bounds,h=q.max.y-Math.max(600,q.min.y);if(h>1){metal(1750,600,50,h);faixa(1750,600+h-14,50,14)}}
 {const q=ob.mov.bounds;metal(q.min.x,q.min.y,120,20);faixa(q.min.x+20,q.min.y+6,80,8);brilho(q.min.x+60,q.max.y+8,34,'90,220,255',ob.motor?1:.25)}
 botao(BOTOES.portao,ob.abre>0);botao(BOTOES.agua,ob.enche);botao({x:1920,y:900},ob.porta>0);botao(BOTOES.ponte,ob.ponte);botao(BOTOES.motor,ob.motor);
 for(const c of [ob.c1]){const w=c.plugin.t/2,x=c.position.x-w,y=c.position.y-w;cx.save();
  if(gb===c&&Math.abs(c.velocity.x)>.3){const e=c.velocity.x<0?1:-1,px=c.position.x+e*w,py=y+w*2; // inclina ao arrastar
   cx.translate(px,py);cx.rotate(e*(.06+.02*Math.sin(fr*.6)));cx.translate(-px,-py)}
  madeira(x,y,w*2,w*2);for(const [a,b] of [[x+9,x+w*2-9],[x+w*2-9,x+9]]){linha(a,y+9,b,y+w*2-9,'#6d3f1d',10);linha(a,y+9,b,y+w*2-9,'#c98f50',5)}
  for(const [a,b] of [[x,y],[x+w*2-16,y],[x,y+w*2-16],[x+w*2-16,y+w*2-16]]){r(a,b,16,16,'#93a3b8',3,2);bola(a+8,b+8,2,ink)}cx.restore()}
 // barris e cones de enfeite (sem colisão)
 for(const [x,y] of [[120,400],[1760,250],[2860,250],[1330,900]]){if(!ve(x-30,90))continue;r(x,y-38,28,38,'#3f8fd0',7);for(const j of [28,12])linha(x+1,y-j,x+27,y-j,'#dceaff',3);
  poli([[x+38,y],[x+47,y-28],[x+53,y-28],[x+62,y]],'#ff8a2a',2);linha(x+43,y-13,x+57,y-13,'#fff',4)}
 // bandeiras dos pontos salvos
 for(const [x,y] of PONTOS.slice(1)){const on=ob.volta.x===x&&ob.volta.y===y,o=Math.sin(fr*.12+x)*4;if(on)brilho(x-20,y-40,42,'90,255,140');linha(x-26,y,x-26,y-54,'#d7dee8',4);
  poli([[x-26,y-54],[x-10,y-49+o*.5],[x+4,y-44+o],[x-10,y-40+o*.5],[x-26,y-34]],on?'#4cd978':'#ffc62e',2)}
 // ---- chegada: grande portal ----
 {const x=CHEGADA.x,y=CHEGADA.y;brilho(x,y-90,190,'255,205,90',.75+.2*Math.sin(fr*.05));
  for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;linha(x+Math.cos(a)*40,y-80+Math.sin(a)*40,x+Math.cos(a)*120,y-80+Math.sin(a)*120,'rgba(255,230,140,.25)',9)}
  for(const a of [-78,54]){metal(x+a,y-150,24,150);faixa(x+a,y-26,24,26);bola(x+a+12,y-176,8,(fr>>4)%2?'#ffd23f':'#ff7a2a',2)}
  r(x-86,y-172,172,34,'#d9643a',9);for(let i=0;i<9;i++)bola(x-72+i*18,y-134,4,((fr>>3)+i)%3?'#ffe98a':'#fff',1);
  cx.font='bold 19px sans-serif';cx.textAlign='center';cx.fillStyle='#fff6d8';cx.fillText('🏁 CHEGADA',x,y-148);
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){cx.fillStyle=(i+j)%2?'#1c1a22':'#fff';cx.fillRect(x-48+i*12,y-6+j*6,12,6)}
  const festa=st==='win';for(let i=0;i<(festa?90:22);i++){const f=(fr*(festa?.012:.004)+rnd(i))%1;r(x-110+rnd(i+3)*220+Math.sin(f*9+i)*9,y-210+f*200,5,8,['#ffd23f','#ff6b6b','#5fd7ff','#7ee27a'][i%4],1,0)}}
 placa('Mergulhe e leve a caixa ao elevador',800,300);placa('Portão',2180,160);placa('Bônus no alto!',3200,210);placa('Pilão!',2640,190);
 placa('Desça pela escada ↓',2945,190);placa('1 · Poço que enche',3060,700);placa('2 · Balança dupla',2450,740);placa('3 · Pise e corra',1920,740);
 placa('4 · Pilar-ponte',1540,740);placa('5 · Desafio final',850,740);
 desenhaBichos(ink);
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
 ['vento','💨 Ventania!'],['apagao','🔦 Apagão!'],
 ['tijolos','🧱 Chuva de tijolos!']];
const EV_CICLO=1500,EV_AVISO=720,EV_INICIO=900;
// abrigos contra a chuva de tijolos [x, chão]: não são sólidos, o boneco passa por baixo
const ABRIGOS=[[1310,250],[2480,250],[3020,250],[2990,900],[2180,900],[1650,900],[230,900]];
const TELHADO=105,MEIA=45; // altura e meia largura do telhado
let luz=null; // posição do boneco na tela, para o apagão
const evAtual=()=>{const t=ob.t%EV_CICLO,n=Math.floor(ob.t/EV_CICLO),[id,nome]=EVENTOS[n%EVENTOS.length];
 // na caverna, a chuva de tijolos vira terremoto
 const quake=id==='tijolos'&&!!R&&R.t.position.y>620;
 // no trecho da largada não cai tijolo
 const livre=id==='tijolos'&&!!R&&R.t.position.x<600&&R.t.position.y<=620;
 return{t,id,quake,nome:quake?'🌋 Terremoto!':nome,dir:Math.floor(n/EVENTOS.length)%2?1:-1,aviso:!livre&&t>=EV_AVISO&&t<EV_INICIO,ativo:!livre&&t>=EV_INICIO}};

Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ob||!R||st!=='play')return;
 const e=evAtual(),p=R.t.position,cai=ob.cai||(ob.cai=[]);
 if(e.ativo&&e.id==='vento'&&hang<0)R.parts.forEach(b=>Body.translate(b,{x:e.dir*1.1,y:0}));
 const tijolo=e.id==='tijolos';
 if(e.ativo&&tijolo&&e.t%28===0){
  const x=p.x+(Math.random()-.5)*360;
  let chao=Math.min(p.y+300,...TERRA.filter(q=>x>q.x&&x<q.x+q.w&&q.y>=p.y-10).map(q=>q.y));
  // em cima de um abrigo, o tijolo para no telhado
  for(const [ax,ay] of ABRIGOS)if(Math.abs(x-ax)<MEIA+22&&Math.abs(ay-chao)<10)chao=ay-TELHADO;
  cai.push({tijolo,terra:e.quake,x,y:chao-300,chao,vy:0,espera:tijolo?45:0,vida:180});
 }
 for(const o of cai){
  if(o.espera>0){o.espera--;continue}
  if(o.y<o.chao-10){o.vy=Math.min(o.tijolo?9:3,o.vy+(o.tijolo?.4:.15));o.y=Math.min(o.chao-10,o.y+o.vy)}
  else o.vida=o.tijolo?0:o.vida-1;
  if(Math.abs(o.x-p.x)<22&&o.y>p.y-38&&o.y<p.y+46){
   o.vida=0;
   if(o.tijolo)hurt(o.terra?'Um pedaço de terra caiu na sua cabeça!':'Um tijolo caiu na sua cabeça!');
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
 for(const [x,y] of ABRIGOS){const t=y-TELHADO;
  cx.fillStyle='#93a3b8';for(const d of [-MEIA+4,MEIA-10]){cx.fillRect(x+d,t,6,TELHADO);cx.strokeRect(x+d,t,6,TELHADO)} // postes
  cx.fillStyle='#ffc928';cx.fillRect(x-MEIA,t,MEIA*2,13);
  cx.fillStyle='#2a2430';for(let i=-MEIA+6;i<MEIA-12;i+=22){cx.beginPath();cx.moveTo(x+i,t+13);cx.lineTo(x+i+9,t);cx.lineTo(x+i+18,t);cx.lineTo(x+i+9,t+13);cx.fill()}
  cx.strokeRect(x-MEIA,t,MEIA*2,13);
  cx.fillStyle='#fff';cx.fillRect(x-28,t+15,56,15);cx.strokeRect(x-28,t+15,56,15);
  cx.fillStyle='#111';cx.font='bold 11px sans-serif';cx.textAlign='center';cx.fillText('ABRIGO',x,t+27);
 }
 for(const o of ob.cai||[]){
  if(o.tijolo){
   cx.fillStyle='rgba(220,40,30,.5)';cx.beginPath();cx.ellipse(o.x,o.chao,18,5,0,0,7);cx.fill(); // sombra de aviso
   if(!o.espera){
    if(o.terra){ // torrão de terra
     cx.fillStyle='#7a4e2c';cx.beginPath();[[-16,-2],[-9,-12],[3,-9],[12,-13],[16,1],[7,10],[-6,8],[-13,11]].forEach(([x,y],i)=>i?cx.lineTo(o.x+x,o.y+y):cx.moveTo(o.x+x,o.y+y));cx.closePath();cx.fill();cx.stroke();
     cx.fillStyle='#a8774a';for(const [x,y] of [[-7,-3],[5,2],[-1,5]])cx.fillRect(o.x+x,o.y+y,4,3);
    }else{cx.fillStyle='#c4532f';cx.fillRect(o.x-15,o.y-9,30,18);cx.strokeRect(o.x-15,o.y-9,30,18)}
   }
  }else{cx.fillStyle='#ffc928';cx.beginPath();cx.arc(o.x,o.y,9,0,7);cx.fill();cx.stroke()}
 }
 cx.restore();
};

const obraDraw=draw;
draw=function(){
 obraDraw.apply(this,arguments);
 // terremoto: a tela treme (e volta ao normal fora dele)
 const q=lvl===OBRA&&ob&&st==='play'&&evAtual(),treme=q&&q.quake&&q.ativo;
 cx.canvas.style.transform=treme?'translate('+(Math.sin(fr*1.7)*4).toFixed(1)+'px,'+(Math.cos(fr*2.3)*3).toFixed(1)+'px)':'';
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
window.obraPuxa=()=>!!(lvl===OBRA&&ob&&R&&gb&&gb===ob.c1);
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

// ===== ataques dos animais: cada um tem o seu (só visual, o dano continua igual) =====
// movimento do próprio bicho; t vai de 0 a 1
function poseAtaque(b,t){
 const d=b.d,k=Math.sin(t*Math.PI),dx=b.hx-b.x,dy=b.hy-b.y+15;
 const em=(py,x,y,ang=0,sx=1,sy=sx)=>{cx.translate(b.x+x,py+y);cx.rotate(ang);cx.scale(sx,sy);cx.translate(-b.x,-py)};
 const chao=b.y,meio=b.y-12;
 switch(b.k){
  case 'besouro': t<.35?em(chao,-d*14*(t/.35),0,-d*.25):em(chao,d*34*Math.sin((t-.35)/.65*Math.PI),0,d*.2);break; // recua e dá a chifrada
  case 'cobra': em(chao,d*14*k,0,0,1+k*.9,1-k*.25);break; // bote esticado
  case 'escorpiao': em(chao,0,0,-d*.35*k,1.15);break; // empina a traseira
  case 'gamba': em(chao,0,-6*k,d*.55*k,-1,1);break; // vira de costas e levanta a traseira
  case 'cachorro': em(meio,dx*.75*k,dy*.5*k-22*k,d*.2*Math.cos(t*Math.PI),1+k*.35);break; // salta para morder
  case 'gato': em(meio,dx*.8*k,-38*k,d*(t<.5?-.6:.6)*k,1+k*.25);break; // pulo alto em arco
  case 'tatu': {const x=d*52*k;em(meio,x,0,d*t*Math.PI*6);break} // rola como bola
  case 'toupeira': em(chao,0,-30*k,Math.sin(t*25)*.25*k,1.3);break; // salta do buraco
  case 'minhoca': t<.55?em(chao,0,0,-d*.2,1-k*.3,1+1.1*Math.sin(t/.55*Math.PI/2)):em(chao,0,0,d*1.35*Math.sin((t-.55)/.45*Math.PI),1,1.6);break; // estica e chicoteia
  case 'formigueiro': em(chao,Math.sin(t*60)*3,0,0,1+k*.18,1-k*.1);break; // treme
  case 'marimbondo': {const a=t*Math.PI*4,r=34*k;em(b.y,dx*k+Math.cos(a)*r,dy*k+Math.sin(a)*r*.6,d*.5*k,1.2);break} // rodeia e ferroa
  case 'bird': {const m=Math.min(1,k*1.15);em(b.y,dx*m,(b.hy-b.y-34)*m-(t<.2?30*t/.2:30*(1-k)),d*.45*Math.cos(t*Math.PI),1.3);break} // mergulho de garras
 }
}
const GRITO={besouro:'TOC!',cobra:'TSSS!',escorpiao:'ZAP!',gamba:'PFFF!',cachorro:'AU! NHAC!',gato:'FSSS!',tatu:'BONC!',toupeira:'PLOFT!',minhoca:'SLAPT!',marimbondo:'BZZZ!',bird:'KIÁÁ!'};
const obraBichosDesenho=desenhaBichos;
desenhaBichos=function(ink){
 obraBichosDesenho(ink);
 for(const b of ob.bichos){
  const at=fr-b.atk;if(b.k==='formigueiro'||b.morto||!(at<45))continue; // as formigas são desenhadas por cima do boneco
  const t=Math.max(0,at)/45,d=b.d,k=Math.sin(t*Math.PI),hx=b.hx,hy=b.hy;
  cx.save();cx.lineCap=cx.lineJoin='round';
  const linha=(p,cor,l)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.strokeStyle=cor;cx.lineWidth=l;cx.stroke()};
  const bola=(x,y,r,c)=>{cx.beginPath();cx.arc(x,y,Math.max(.1,r),0,7);cx.fillStyle=c;cx.fill()};
  const poli=(p,c)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fillStyle=c;cx.fill();cx.strokeStyle=ink;cx.lineWidth=1.5;cx.stroke()};
  const estrela=(x,y,r,c)=>{const p=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poli(p,c)};
  cx.globalAlpha=Math.min(1,(1-t)*3);
  switch(b.k){
   case 'besouro':
    if(t>.35){estrela(hx-d*10,hy+18,8+22*Math.sin((t-.35)/.65*Math.PI),'#ffd23f');for(const o of [-10,0,10])linha([[b.x-d*8,b.y-14+o],[b.x-d*(30+20*k),b.y-14+o]],'#fff',3)}
    else for(let i=0;i<3;i++)bola(b.x-d*(14+i*9),b.y-3-i*2,4+i*2,'rgba(215,185,140,.8)'); // raspa o chão
    break;
   case 'cobra':
    if(t>.3){const a=10*(1-Math.min(1,(t-.3)*3));for(const s of [-1,1])poli([[hx-9,hy+s*(a+12)],[hx+9,hy+s*(a+12)],[hx+d*3,hy+s*a]],'#fff');
     for(let i=0;i<5;i++){const f=(t*2+i/5)%1;bola(hx-14+i*7,hy+f*34,3.5*(1-f)+1,'#8fe03a')}}
    break;
   case 'escorpiao': {
    const u=t<.5?t*2:1,x0=b.x-d*16,y0=b.y-18,mx=(x0+hx)/2,my=Math.min(y0,hy)-75,pts=[];
    for(let i=0;i<=9;i++){const v=i/9*u;pts.push([(1-v)*(1-v)*x0+2*(1-v)*v*mx+v*v*hx,(1-v)*(1-v)*y0+2*(1-v)*v*my+v*v*hy])}
    pts.forEach(([x,y],i)=>{bola(x,y,8-i*.45,ink);bola(x,y,6-i*.45,'#8a3f1c')}); // cauda dando a volta por cima
    const [x,y]=pts[pts.length-1];poli([[x-5,y-3],[x+5,y-3],[x+d*4,y+14]],'#2d1a10');
    if(t>.5)for(let i=0;i<3;i++){cx.beginPath();cx.arc(hx,hy,8+((t*3+i/3)%1)*30,0,7);cx.strokeStyle='#c65cff';cx.lineWidth=3;cx.stroke()}
    break}
   case 'gamba':
    for(let i=0;i<16;i++){const f=Math.min(1,Math.max(0,t*1.8-i*.04));if(!f)continue;const x=b.x+(hx-b.x)*f+Math.sin(i*2.4)*24*f,y=b.y-22+(hy-b.y+22)*f+Math.cos(i*1.7)*20*f;bola(x,y,5+f*13,'rgba(150,195,55,.45)')}
    for(const o of [-18,0,18])linha([[hx+o,hy-18],[hx+o+6,hy-28],[hx+o-3,hy-38],[hx+o+3,hy-46-10*t]],'#7a9c2a',3);
    break;
   case 'cachorro':
    if(t>.25){const a=4+22*Math.abs(Math.cos((t-.25)*Math.PI*4)); // mandíbula abre e fecha duas vezes
     for(const s of [-1,1]){const y=hy+s*(a+9);poli([[hx-28,y+s*10],[hx+28,y+s*10],[hx+24,y],[hx-24,y]],'#8e1f28');for(let x=-22;x<20;x+=11)poli([[hx+x,y],[hx+x+9,y],[hx+x+4.5,y-s*11]],'#fff')}}
    break;
   case 'gato':
    [[.3,1],[.48,-1],[.66,1]].forEach(([ini,s],n)=>{const g=Math.min(1,(t-ini)*7);if(g<=0)return;
     for(const o of [-9,0,9]){const x=hx+o+s*18,y=hy-26+n*7,p=[[x,y],[x-s*36*g,y+38*g]];linha(p,ink,6);linha(p,'#ff3b2f',3)}});
    break;
   case 'tatu':
    for(let i=0;i<5;i++){const f=(t*3+i/5)%1;bola(b.x+d*(52*k-18-f*36),b.y-4-f*14,3+f*9,'rgba(215,185,140,'+(.85*(1-f))+')')}
    if(t>.35&&t<.8){estrela(hx,hy+24,18,'#fff');for(let i=0;i<3;i++){const a=fr*.2+i*2.1;estrela(hx+Math.cos(a)*24,hy-36+Math.sin(a)*7,7,'#ffd23f')}}
    break;
   case 'toupeira':
    for(let i=0;i<14;i++){const vx=(i-6.5)*5,v=70+(i*37)%50,x=b.x+vx*t*1.6,y=b.y-v*t*2.4+150*t*t;bola(x,Math.min(b.y,y),3+i%3*1.6,i%2?'#7a4e2c':'#a8774a')}
    for(const o of [-12,0,12])linha([[hx+o-8,hy+30-50*k],[hx+o+6,hy+12-50*k]],'#f0c0a0',5);
    break;
   case 'minhoca':
    if(t>.72){const f=(t-.72)/.28,x=b.x+d*45;for(const s of [-1,1])linha([[x+s*10,b.y-2],[x+s*(20+50*f),b.y-4-10*(1-f)]],'#fff',5*(1-f)+1);
     cx.beginPath();cx.ellipse(x,b.y-2,15+55*f,4+9*f,0,0,7);cx.strokeStyle='#f5b7bd';cx.lineWidth=3;cx.stroke()}
    break;
   case 'marimbondo':
    for(let i=0;i<14;i++){const a=t*Math.PI*4-i*.22,r=34*k;bola(b.x+(hx-b.x)*k+Math.cos(a)*r,b.y+(hy-b.y+15)*k+Math.sin(a)*r*.6,3.5-i*.2,'rgba(255,214,60,.8)')}
    if(t>.4&&t<.75){estrela(hx,hy,14,'#ff5a3a');poli([[hx-d*22,hy-9],[hx-d*22,hy+1],[hx,hy]],'#3a2a20')}
    break;
   case 'bird':
    if(t>.35){for(const s of [-1,1])for(const o of [0,8])linha([[hx+s*(22-o),hy-30],[hx+s*(8-o*.3),hy-12],[hx+s*4,hy]],ink,4);
     for(let i=0;i<7;i++){const f=(t-.35)/.65,x=hx+(i-3)*13+Math.sin(f*8+i)*9,y=hy-24+f*(30+i*7);cx.beginPath();cx.ellipse(x,y,9,3.5,Math.sin(f*6+i),0,7);cx.fillStyle=i%2?'#7d502c':'#4a2f1c';cx.fill()}}
    break;
  }
  cx.font='bold 18px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle=ink;cx.fillStyle='#fff';
  cx.strokeText(GRITO[b.k]||'CRAU!',hx,hy-52-at*.4);cx.fillText(GRITO[b.k]||'CRAU!',hx,hy-52-at*.4);
  cx.restore();
 }
};

// formigas: sobem pelo boneco, ficam grudadas picando e depois somem
const FORMIGA_SOBE=25,FORMIGA_FIM=130,FORMIGA_SOME=30;
function formigas(ink){
 if(lvl!==OBRA||!ob||!R)return;
 const p=R.t.position;
 for(const b of ob.bichos){
  if(b.k!=='formigueiro')continue;
  const at=fr-b.atk;if(!(at>=0&&at<FORMIGA_FIM)||deaths>b.morte)continue; // se o boneco morreu e voltou, elas ficam para trás
  cx.save();cx.lineCap='round';
  const some=Math.min(1,(FORMIGA_FIM-at)/FORMIGA_SOME);
  for(let i=0;i<14;i++){
   const f=Math.max(0,Math.min(1,(at-i)/(FORMIGA_SOBE-13))); // uma atrás da outra
   if(!f)continue;
   // lugar de cada uma no corpo, da cabeça aos pés
   const lx=Math.sin(i*2.4)*11,ly=-32+(i*29)%70,pica=at>=FORMIGA_SOBE&&(at+i*11)%36<9;
   const x=b.x+(p.x+lx-b.x)*f+(f<1?0:Math.sin(fr*.15+i*2)*2.5);
   const y=b.y-24+(p.y+ly-b.y+24)*f-30*Math.sin(f*Math.PI)+(f<1?0:Math.cos(fr*.12+i)*2);
   const lado=(i%2?1:-1)*(pica?1.25:1);
   cx.globalAlpha=some;
   cx.strokeStyle=ink;cx.lineWidth=1;cx.beginPath();for(const o of [-3,0,3]){cx.moveTo(x+o,y);cx.lineTo(x+o*1.7+Math.sin(fr*.5+i+o),y+4.5)}cx.stroke();
   for(const [o,r] of [[-3.5,2.4],[0,1.8],[3.5,2.8]]){cx.beginPath();cx.arc(x+o*lado,y,r,0,7);cx.fillStyle='#b3231a';cx.fill()}
   if(pica){cx.strokeStyle='#ffd23f';cx.lineWidth=2;cx.beginPath();for(const a of [-2.4,-1.57,-.75]){cx.moveTo(x+Math.cos(a)*5,y+Math.sin(a)*5);cx.lineTo(x+Math.cos(a)*10,y+Math.sin(a)*10)}cx.stroke()}
  }
  if(at>=FORMIGA_SOBE){
   cx.globalAlpha=some;cx.font='bold 16px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle=ink;cx.fillStyle='#fff';
   const fala=(at>>4)%2?'AI!':'PICA!',v=p.y-56+Math.sin(fr*.6)*2;cx.strokeText(fala,p.x,v);cx.fillText(fala,p.x,v);
  }
  cx.restore();
 }
}
const obraFrente=drawKgFront;
drawKgFront=function(ink){obraFrente.apply(this,arguments);formigas(ink)};

// ===== sem canguru neste mapa =====
Events.on(engine,'beforeUpdate',()=>{if(lvl===OBRA&&pw.kg>0)pw.kg=0});

// ===== a mira da baladeira também enxerga os animais daqui =====
const obraMira=findAim;
findAim=function(){
 obraMira();
 if(lvl!==OBRA||!ob||!R||!sling||ammo<=0)return;
 const h=R.h.position;let d0=aimT?Math.hypot(aimT.position.x-h.x,aimT.position.y-h.y):AIMR;
 for(const b of ob.bichos){
  if(b.morto||b.fora<.5)continue;
  const y=b.ave?b.y+Math.sin(fr*.05+b.f)*14:b.y-15,d=Math.hypot(b.x-h.x,y-h.y);
  if(d<d0){d0=d;aimT={position:{x:b.x,y},plugin:{v:{x:b.x1>b.x0?b.sp*b.d:0,y:0},dead:false,k:b.k}}}
 }
};

// ===== baú surpresa na plataforma bônus mais alta =====
const BAU={x:3285,y:50};
const premioBau=()=>{
 const lista=[['💰 +10 moedas!',()=>coins+=10],['💎 Sorte grande: +20 moedas!',()=>coins+=20],
  ['🛡️ Escudo por 10 s!',()=>pw.sh=600],['⚡ Velocidade por 10 s!',()=>pw.sp=600]];
 if(hearts<3)lista.push(['❤️ +1 coração!',()=>hearts++]);
 if(sling&&ammo<20)lista.push(['🪨 +5 pedras para a baladeira!',()=>ammo=Math.min(20,ammo+5)]);
 const [texto,dar]=lista[Math.floor(Math.random()*lista.length)];
 dar();sc();updHud();tm='🎁 Baú: '+texto;tt=150;pickFx('stomp',BAU.x,BAU.y-20);
};
Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ob||!R||st!=='play'||ob.bau!=null)return;
 const p=R.t.position;
 if(Math.abs(p.x-BAU.x)<34&&p.y>BAU.y-75&&p.y<BAU.y-10){ob.bau=fr;premioBau()}
});
const obraBauDesenho=desenhaBichos;
desenhaBichos=function(ink){
 obraBauDesenho(ink);
 const {x,y}=BAU,aberto=ob.bau!=null;
 cx.save();cx.strokeStyle=ink;cx.lineWidth=3;cx.lineJoin='round';
 const r=(a,b,w,h,c,k=4)=>{cx.beginPath();cx.roundRect(a,b,w,h,k);cx.fillStyle=c;cx.fill();cx.stroke()};
 if(!aberto)brilho(x,y-16,46,'255,220,80',.7+.3*Math.sin(fr*.08));
 r(x-20,y-22,40,22,'#a66a34');
 if(aberto){r(x-21,y-42,42,11,'#c98f50',7);r(x-17,y-25,34,6,'#ffd23f',3)}
 else r(x-21,y-35,42,15,'#c98f50',8);
 for(const d of [-13,9])r(x+d,y-(aberto?22:35),4,aberto?22:35,'#ffc62e',1);
 r(x-5,y-25,10,11,'#ffd23f',2);
 if(!aberto){cx.font='bold 17px sans-serif';cx.textAlign='center';cx.fillStyle='#fff';const v=y-46+Math.sin(fr*.1)*3;cx.lineWidth=4;cx.strokeText('?',x,v);cx.fillText('?',x,v)}
 cx.restore();
};

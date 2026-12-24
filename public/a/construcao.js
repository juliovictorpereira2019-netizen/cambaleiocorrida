// ===== MAPA 101: Em Construção — refeito =====
// Andar de cima: esquerda -> direita.  Caverna: direita -> esquerda até a CHEGADA.
// Todo o terreno e os desafios estão descritos aqui: retângulos [x, y, largura, altura].
const OBRA=101;
const R4=([x,y,w,h])=>({x,y,w,h});
const TERRA=[
 // andar de cima
 [-10,400,610,240],[600,600,400,40],[1200,250,600,390],[1500,160,200,90],[1800,585,300,55],[2100,250,800,390],[2980,250,420,390],
 // caverna
 [-10,900,310,200],[650,900,100,200],[750,980,200,120],[750,935,45,45],[905,935,45,45],[950,900,150,200],[1450,900,850,200],[2600,900,800,200],
 [300,1060,350,40],[1100,1060,350,40],[2300,1060,300,40],[3200,720,200,180]
].map(R4);
const PAREDES=[[-40,-300,30,1500],[3400,-300,30,1500]].map(R4);
const PILAR=R4([2300,-260,100,390]),PORTAO=R4([2300,130,100,120]),APOIO=R4([1895,250,110,26]);
const ELEV=R4([1000,600,200,24]),ELEV_ALTO=250;
const PORTA2=R4([1750,640,50,260]);
const ESPINHOS=[[1800,585,300],[2300,1060,300],[1100,1060,350],[300,1060,350]]; // [x, y do fundo, largura]
const CHEGADA={x:110,y:900};
const PONTOS=[[100,400],[1270,250],[2160,250],[2860,900],[2200,900],[1660,900],[1030,900],[220,900]];
const BOTOES={atalho:{x:575,y:400},portao:{x:2180,y:250},agua:{x:2990,y:900},ponte:{x:1500,y:900},motor:{x:850,y:980}};
const SEG_PORTAO=4,SEG_ATALHO=8,SEG_PONTE=5;

LV[OBRA]={th:1,p:[[-10,400,610]],wt:[[600,400,600,200],[750,900,200,80]],
 it:[[420,370,'snorkel']],g:[3400,170]};
'lv sp cr sw cs cl ro lb lev gt sg pr bd ch tn hl lg cu bu ht cb rk ms co fi'.split(' ').forEach(k=>LV[OBRA][k]=[]);
LV[OBRA].co=[[900,560],[1560,110],[1640,110],[1950,190],[2520,200],[2580,200],[2640,200],[3260,690],[3310,690],[3360,690],[2450,800],[475,850]];

let ob=null; // estado da fase
const fixo=(q,op)=>{const b=Bodies.rectangle(q.x+q.w/2,q.y+q.h/2,q.w,q.h,{isStatic:true,friction:.8,...op});b.label='solid';b.plugin={muro:1};Composite.add(world,b);return b};
const caixa=(x,chao,t)=>{const b=Bodies.rectangle(x,chao-t/2,t,t,{density:.0005,friction:.3,frictionAir:.04,inertia:Infinity});b.label='ec_caixa';b.plugin={t,x,y:chao-t/2};Composite.add(world,b);return b};

const obraLoad=load;
load=function(n){
 obraLoad(n);ob=null;if(n!==OBRA)return;
 [...TERRA,...PAREDES,PILAR,APOIO].forEach(q=>fixo(q));
 Composite.allBodies(world).forEach(b=>{if(b.label==='goal')Body.setPosition(b,{x:CHEGADA.x,y:CHEGADA.y-70})});
 ob={pis:{},espera:0,volta:{x:100,y:400},ed:false,t:0,abre:0,abrindo:false,rampa:null,rampaT:0,agua:0,enche:false,porta:0,bal:0,ponte:0,q:0,motor:0,
  portao:fixo(PORTAO),elev:fixo(ELEV,{friction:1}),porta2:fixo(PORTA2),
  balE:fixo(R4([2340,900,90,20])),balD:fixo(R4([2470,900,90,20])),
  balsa:fixo(R4([3080,900,120,40])),tab:fixo(R4([1100,1500,350,20])),mov:fixo(R4([520,900,120,20])),
  c1:caixa(760,600,80),c2:caixa(2050,900,76),
  pilao:fixo(R4([2720,-60,80,110]))};
 // baú com raridade sorteada: 70% comum, 22% raro, 8% lendário
 const s=Math.random(),bau=Bodies.rectangle(1620,884,40,32,{isStatic:true,isSensor:true});
 bau.label='chest';bau.plugin={open:0,key:OBRA+':'+Date.now(),tr:s<.7?0:s<.92?1:2};Composite.add(world,bau);
};

// morrer ou cair NÃO recarrega a fase: volta à última bandeira e o que foi resolvido continua resolvido
function obraMover(x,y){const dx=x-R.t.position.x,dy=y-R.t.position.y;R.parts.forEach(b=>{Body.setPosition(b,{x:b.position.x+dx,y:b.position.y+dy});Body.setVelocity(b,{x:0,y:0})})}
function obraVoltar(m){
 hearts--;if(hearts<=0){hearts=3;m+=' Vidas renovadas.'}
 deaths++;bump('d');SFX.play('hurt');gb=null;air=70;inv=fr+90;updHud();
 obraMover(ob.volta.x,ob.volta.y-45);tm=m;tt=150;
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
  if(pega&&!gb&&hang<0&&!emCima&&Math.abs(k.x-p.x)<t/2+45&&Math.abs(k.y-p.y)<75){gb=c;gdx=(k.x<p.x?-1:1)*(t/2+22)}
  if(k.y>1010){Body.setPosition(c,{x:c.plugin.x,y:c.plugin.y});Body.setVelocity(c,{x:0,y:0});avisa('A caixa voltou!')}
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
 // atalho por tempo
 ob.espera=pisado(BOTOES.atalho)&&!ob.rampa?ob.espera+1:0;
 if((ob.espera>30||(aperta&&perto(p,BOTOES.atalho)))&&!ob.rampa){
  const b=Bodies.rectangle(900,332,620,14,{isStatic:true,friction:1,angle:Math.atan2(-150,600)});b.label='atalho';b.plugin={};Composite.add(world,b);
  ob.rampa=b;ob.rampaT=SEG_ATALHO*60;avisa('Atalho aberto! Corra!',120)}
 if(ob.rampa&&--ob.rampaT<=0){Composite.remove(world,ob.rampa);ob.rampa=null}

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
  Body.setPosition(ob.porta2,{x:1775,y:770-ob.porta*250});
  if(!peso&&!pisa&&ob.porta<1&&p.x>PORTA2.x-6&&p.x<PORTA2.x+56&&p.y>640&&900-ob.porta*250>p.y-25)die('A porta te esmagou!')}
 // 4: o pilar tomba e vira ponte
 if(toca('ponte',BOTOES.ponte)){ob.ponte=SEG_PONTE*60;avisa('O pilar tombou! Corra!')}
 if(ob.ponte)ob.ponte--;
 ob.q=passo(ob.q,ob.ponte?1:0,ob.ponte?1/30:1/60);
 {const a=-Math.PI/2-ob.q*Math.PI/2;Body.setAngle(ob.tab,a);Body.setPosition(ob.tab,{x:1461+175*Math.cos(a),y:910+175*Math.sin(a)})}
 // 5: o botão no fundo da água liga a plataforma
 if(Math.abs(p.x-BOTOES.motor.x)<50&&p.y+43>BOTOES.motor.y-30&&!ob.motor){ob.motor=1;avisa('Plataforma ligada!')}
 if(ob.motor)ob.motor++;
 obraPos(ob.mov,475-115*Math.cos(Math.max(0,ob.motor-1)/90+Math.PI),910);
 // espinhos
 for(const [x,y,w] of ESPINHOS)if(p.x>x+4&&p.x<x+w-4&&p.y+43>y-16&&p.y+43<y+60)obraVoltar('Ai, os espinhos!');
});

// ===== desenho =====
const obraDraw=drawBoxes;
drawBoxes=function(ink){
 obraDraw(ink);if(lvl!==OBRA||!ob)return;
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
 const g=cx.createLinearGradient(0,640,0,1100);g.addColorStop(0,'#2b2233');g.addColorStop(1,'#171220');cx.fillStyle=g;cx.fillRect(-40,600,3470,500);
 corpo(ob.tab,'#9ea2ae');
 for(const [x,y,w] of ESPINHOS){cx.beginPath();for(let k=x;k<x+w-1;k+=25){cx.moveTo(k,y);cx.lineTo(k+12.5,y-30);cx.lineTo(k+25,y)}cx.fillStyle='#d7dae2';cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()}
 // terreno
 for(const q of TERRA){
  cx.fillStyle='#75492b';cx.fillRect(q.x,q.y,q.w,q.h);
  cx.fillStyle='rgba(35,18,8,.28)';for(let i=0;i<q.w*q.h/2600;i++)cx.fillRect(q.x+6+(i*67)%Math.max(1,q.w-14),q.y+18+(i*41)%Math.max(1,q.h-26),6,4);
  cx.strokeStyle=ink;cx.lineWidth=3;cx.strokeRect(q.x,q.y,q.w,q.h);r(q.x,q.y,q.w,11,'#62a834',5)}
 // água do mergulho
 agua(600,400,400,200);agua(1000,400,200,Math.max(0,ob.elev.bounds.min.y-400));agua(750,900,200,80);
 // elevador com cordas
 cx.beginPath();for(const x of [1012,1188]){cx.moveTo(x,-200);cx.lineTo(x,ob.elev.bounds.min.y)}cx.strokeStyle='#5b4632';cx.lineWidth=4;cx.stroke();
 madeira(ob.elev);
 // atalho
 if(ob.rampa){cx.beginPath();cx.moveTo(600,400);cx.lineTo(1200,250);cx.lineCap='round';cx.strokeStyle=ink;cx.lineWidth=16;cx.stroke();cx.strokeStyle='#a45ad6';cx.lineWidth=11;cx.stroke();cx.lineCap='butt'}
 pedra(APOIO);
 // portão e pilar
 {const h=120*(1-ob.abre);if(h>1)pedra({x:PORTAO.x,y:PORTAO.y,w:100,h})}
 pedra(PILAR);
 // pilão
 cx.beginPath();cx.moveTo(2760,-300);cx.lineTo(2760,ob.pilao.position.y-55);cx.strokeStyle='#5a5f6e';cx.lineWidth=14;cx.stroke();
 {const y=ob.pilao.position.y-55;pedra({x:2720,y,w:80,h:110});r(2714,y+96,92,14,'#f2b92e',3)}
 // caverna: peças dos desafios
 agua(2900,900-ob.agua*95,300,ob.agua*95);madeira(ob.balsa);
 cx.beginPath();cx.moveTo(2385,ob.balE.position.y);cx.lineTo(2385,670);cx.lineTo(2515,670);cx.lineTo(2515,ob.balD.position.y);cx.strokeStyle='#d9c7a3';cx.lineWidth=3;cx.stroke();
 for(const x of [2385,2515]){cx.beginPath();cx.arc(x,670,11,0,7);cx.fillStyle='#8d919e';cx.fill();borda()}
 madeira(ob.balE);madeira(ob.balD);
 {const q=ob.porta2.bounds,h=q.max.y-Math.max(640,q.min.y);if(h>1)pedra({x:1750,y:640,w:50,h})}
 madeira(ob.mov);
 // botões
 botao(BOTOES.atalho,ob.rampa);botao(BOTOES.portao,ob.abre>0);botao(BOTOES.agua,ob.enche);botao({x:1920,y:900},ob.porta>0);botao(BOTOES.ponte,ob.ponte);botao(BOTOES.motor,ob.motor);
 // caixas
 for(const c of [ob.c1,ob.c2]){const w=c.plugin.t/2,x=c.position.x-w,y=c.position.y-w;r(x,y,w*2,w*2,'#d98a2b',6);
  cx.beginPath();cx.moveTo(x+9,y+9);cx.lineTo(x+w*2-9,y+w*2-9);cx.moveTo(x+w*2-9,y+9);cx.lineTo(x+9,y+w*2-9);cx.strokeStyle='#8a4f17';cx.lineWidth=7;cx.stroke();cx.strokeRect(x+9,y+9,w*2-18,w*2-18)}
 // bandeiras
 for(const [x,y] of PONTOS.slice(1)){const on=ob.volta.x===x&&ob.volta.y===y;cx.beginPath();cx.moveTo(x-26,y);cx.lineTo(x-26,y-52);borda();
  cx.beginPath();cx.moveTo(x-26,y-52);cx.lineTo(x+2,y-43);cx.lineTo(x-26,y-34);cx.closePath();cx.fillStyle=on?'#4cc26a':'#f0c828';cx.fill();borda()}
 // chegada
 cx.beginPath();cx.moveTo(90,900);cx.lineTo(90,800);borda();for(let i=0;i<4;i++)for(let j=0;j<3;j++){cx.fillStyle=(i+j)%2?'#111':'#fff';cx.fillRect(90+i*12,800+j*12,12,12)}
 // placas
 texto('Mergulhe e leve a caixa ao elevador',800,300);texto('Atalho: pise e espere',530,330);texto('Portão',2180,160);texto('Pilão!',2640,190);
 texto('Desça pela escada ↓',2945,190);texto('1 · Poço que enche',3060,700);texto('2 · Balança dupla',2450,740);texto('3 · Peso no botão',1920,740);
 texto('4 · Pilar-ponte',1540,740);texto('5 · Desafio final',850,740);texto('CHEGADA',125,745);
 // contagem regressiva
 cx.font='bold 22px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle=ink;cx.fillStyle='#fff';
 const n=(v,x,y)=>{if(v>0){const s=Math.ceil(v/60)+'s';cx.strokeText(s,x,y);cx.fillText(s,x,y)}};
 n(ob.rampaT>0&&ob.rampa?ob.rampaT:0,575,360);n(ob.abrindo?0:ob.abre*SEG_PORTAO*60,2350,110);n(ob.ponte,1500,860);
 cx.restore();
};
// escada de descida (entre os dois blocos do fim)
LV[OBRA].cl=[[2920,250,650]];
// sem atalhos automáticos (canhão, caverna, vórtice): eles pulariam os desafios
for(const nome of ['spawnPaths','spawnCaves','spawnTreeways','spawnPoolWarp']){const orig=window[nome];window[nome]=n=>{if(n!==OBRA)orig(n)}}

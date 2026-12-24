// ===== MAPA 101: Em Construção (exportado do editor) =====
// Coordenadas já são as do jogo: [x, y, largura, altura].
const OBRA=101;
const R4=([x,y,w,h])=>({x,y,w,h});
const CHAO=[[-10,400,640,300],[630,660,1260,40],[1230,250,660,300],[1430,380,460,320],[1510,50,380,200],
 // percurso 2: chão depois do vão e pilar em cima do portão
 [2140,170,560,300],[2320,-210,100,260]].map(R4);
const APOIO=R4([1970,170,90,44]); // caixote parado no meio do vão
const PORTAO=R4([2320,50,100,120]),BOTAO={x:2200,y:170};
const SEGUNDOS_FECHANDO=4;
const AGUA=R4([630,400,800,260]);
const CAIXA=R4([1320,550,110,110]);
const BAL=R4([1080,500,150,20]),BAL_Y={vazia:500,caixa:400,boneco:250};
// [x, y, lado onde fica o chão]
const AGARRA=[{x:630,y:400,l:-1},{x:1230,y:250,l:1},{x:1510,y:50,l:1},{x:3150,y:760,l:1},{x:2140,y:170,l:1}];
const INICIO={x:100,y:400},PONTO2={x:1320,y:250};
LV[OBRA]={th:1,p:[[-10,400,640]],wt:[[AGUA.x,AGUA.y,AGUA.w,AGUA.h]],it:[[520,370,'snorkel']],g:[3400,170]};
'lv sp cr sw cs cl ro lb lev gt sg pr bd ch tn hl lg cu bu ht cb rk ms co fi'.split(' ').forEach(k=>LV[OBRA][k]=[]);

let ecCx=null,ecVolta=null,ecSubida=null,ecBal=null,ecTravada=false;
let ecPt=null,ecAbre=0,ecAbrindo=false,ecApertou=false,ecRetorno=null;
const ecLoad=load;
load=function(n){
 ecLoad(n);ecCx=ecSubida=null;ecTravada=false;
 if(n!==OBRA)return;
 ecVolta=INICIO;ecAbre=0;ecAbrindo=ecApertou=false;
 for(const q of [...CHAO,{x:-40,y:-700,w:30,h:1100}]){
  const b=Bodies.rectangle(q.x+q.w/2,q.y+q.h/2,q.w,q.h,{isStatic:true,friction:.8});b.label='solid';b.plugin={muro:1};Composite.add(world,b);
 }
 ecPt=Bodies.rectangle(PORTAO.x+PORTAO.w/2,PORTAO.y+PORTAO.h/2,PORTAO.w,PORTAO.h,{isStatic:true,friction:0});
 for(const b of [ecPt,Bodies.rectangle(APOIO.x+APOIO.w/2,APOIO.y+APOIO.h/2,APOIO.w,APOIO.h,{isStatic:true,friction:.8})]){b.label='solid';b.plugin={muro:1};Composite.add(world,b)}
 ecCx=Bodies.rectangle(CAIXA.x+CAIXA.w/2,CAIXA.y+CAIXA.h/2,CAIXA.w-2,CAIXA.h-2,{density:.0005,friction:.3,frictionAir:.04,inertia:Infinity});
 ecCx.label='ec_caixa';Composite.add(world,ecCx);
 ecBal=Bodies.rectangle(BAL.x+BAL.w/2,BAL.y+BAL.h/2,BAL.w,BAL.h,{isStatic:true,friction:1});ecBal.label='solid';ecBal.plugin={muro:1};Composite.add(world,ecBal);
};
// portão: o botão abre depressa; depois ele desce devagar e esmaga quem estiver embaixo
function ecPortao(p,pega){
 const perto=Math.abs(p.x-BOTAO.x)<50&&Math.abs(p.y+43-BOTAO.y)<30;
 if(pega&&perto&&!ecApertou){ecAbrindo=true;tm='Portão abrindo! Corra!';tt=100}
 ecApertou=pega;
 if(ecAbrindo){ecAbre=Math.min(1,ecAbre+1/20);if(ecAbre===1)ecAbrindo=false}
 else ecAbre=Math.max(0,ecAbre-1/(SEGUNDOS_FECHANDO*60));
 Body.setPosition(ecPt,{x:ecPt.position.x,y:PORTAO.y+PORTAO.h/2-ecAbre*PORTAO.h});
 const base=PORTAO.y+PORTAO.h*(1-ecAbre);
 if(!ecAbrindo&&p.x>PORTAO.x-8&&p.x<PORTAO.x+PORTAO.w+8&&p.y>PORTAO.y&&base>p.y-30){ecRetorno=BOTAO;die('O portão te esmagou!')}
}
function ecReporCaixa(){ecTravada=false;Body.setPosition(ecCx,{x:CAIXA.x+CAIXA.w/2,y:CAIXA.y+CAIXA.h/2});Body.setVelocity(ecCx,{x:0,y:0})}
// balança: sobe com a caixa; sobe mais com o boneco junto. Chegando no alto ela TRAVA
// (fica parada para puxar a caixa) e só desce se o boneco cair na água, para buscá-lo.
function ecBalanca(p,c){
 const topo=ecBal.position.y-BAL.h/2,meio=BAL.x+BAL.w/2;
 const temCaixa=Math.abs(c.x-meio)<105&&Math.abs(c.y+54-topo)<12;
 const naBal=Math.abs(p.x-meio)<95&&Math.abs(p.y+43-topo)<22;
 const naCaixa=Math.abs(p.x-c.x)<65&&Math.abs(p.y+43-(c.y-54))<22;
 if(temCaixa&&(naBal||naCaixa)&&topo<=BAL_Y.boneco+1)ecTravada=true;
 let alvo=!temCaixa?BAL_Y.vazia:(naBal||naCaixa)?BAL_Y.boneco:BAL_Y.caixa;
 if(ecTravada)alvo=naBal||p.y<AGUA.y+20?BAL_Y.boneco:BAL_Y.vazia;
 const dy=Math.max(-1.5,Math.min(1.5,alvo-topo));
 if(!dy)return;
 const fundo=topo+BAL.h;
 const embaixo=(x,y,meia)=>Math.abs(x-meio)<BAL.w/2+meia&&y>fundo-8&&y<fundo+5;
 if(dy>0&&(embaixo(c.x,c.y-54,52)||embaixo(p.x,p.y-34,8)))return;
 Body.setPosition(ecBal,{x:ecBal.position.x,y:ecBal.position.y+dy});
 if(temCaixa){Body.setPosition(ecCx,{x:c.x,y:c.y+dy});Body.setVelocity(ecCx,{x:ecCx.velocity.x,y:0})}
 if((naBal||(temCaixa&&naCaixa))&&R.t.velocity.y>-2){ground=fr;R.parts.forEach(b=>Body.setPosition(b,{x:b.position.x,y:b.position.y+dy}))}
}
// a caixa está ao alcance (e o boneco não está em pé nela)
function ecPerto(p,c){return Math.abs(c.x-p.x)<140&&Math.abs(c.y-p.y)<170&&!(Math.abs(p.x-c.x)<50&&p.y<c.y-75)}
// usa o agarrar do próprio jogo: mesma animação de puxar e empurrar das caixas do Pântano
function ecPegar(b,dist){if(!gb&&hang<0){gb=b;gdx=(b.position.x<R.t.position.x?-1:1)*dist}}
function ecMover(x,y){const dx=x-R.t.position.x,dy=y-R.t.position.y;R.parts.forEach(b=>{Body.setPosition(b,{x:b.position.x+dx,y:b.position.y+dy});Body.setVelocity(b,{x:0,y:0})})}

Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ecCx||!R)return;
 bots.length=0;
 if(st!=='play')return;
 // depois de morrer no portão, volta para a bandeira
 if(ecRetorno){ecVolta=ecRetorno;ecMover(ecVolta.x,ecVolta.y-45);ecRetorno=null;return}
 // neste mapa o snorkel não some: o quebra-cabeça exige sair e voltar para a água
 if(snOn){outT=0;snT=2700}
 if(tm==='Snorkel ligado: 45 segundos!')tm='Snorkel ligado!';
 if(typeof tm==='string'&&tm.startsWith('Atalhos'))tm='';
 const p=R.t.position,pega=keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g,pulo=keys.Space||keys.ArrowUp||keys.KeyW||btn.j;
 const c=ecCx.position,naAgua=p.x>AGUA.x&&p.x<AGUA.x+AGUA.w&&p.y>AGUA.y;
 ecBalanca(p,c);
 ecPortao(p,pega);
 // caixa: segure E ou Shift para arrastar (na água dá para erguer)
 if(pega&&ecPerto(p,c))ecPegar(ecCx,77);
 if(pega&&gb===ecCx){
  // só ergue a caixa dentro da água; fora dela só arrasta
  const sobe=c.x>AGUA.x&&c.x<AGUA.x+AGUA.w&&c.y>AGUA.y-40,dy=Math.max(p.y-12,AGUA.y-10)-c.y;
  if(sobe)Body.setVelocity(ecCx,{x:ecCx.velocity.x,y:Math.max(-7,Math.min(7,dy*.25))});
 }
 if(c.y>900)ecReporCaixa();
 // segundo ponto de surgimento
 if(Math.abs(p.x-PONTO2.x)<90&&Math.abs(p.y-PONTO2.y+43)<30&&ecVolta!==PONTO2){ecVolta=PONTO2;tm='Ponto de retorno salvo!';tt=120}
 if(Math.abs(p.x-BOTAO.x)<50&&Math.abs(p.y-BOTAO.y+43)<30&&ecVolta!==BOTAO){ecVolta=BOTAO;tm='Ponto salvo! Aperte E (ou agarrar) para abrir o portão.';tt=180}
 // sem ar ou caiu do mapa: volta ao ponto salvo
 if((naAgua&&!acc.snorkel&&air<=2)||p.y>1100){ecMover(ecVolta.x,ecVolta.y-45);air=70;if(ecVolta===INICIO)ecReporCaixa();tm=naAgua?'Sem ar! Pegue o snorkel antes de mergulhar.':'Você caiu!';tt=150}
});

const ecDraw=drawBoxes;
drawBoxes=function(ink){
 ecDraw(ink);
 if(lvl!==OBRA||!ecCx)return;
 const r=(q,cor)=>{cx.fillStyle=cor;cx.fillRect(q.x,q.y,q.w,q.h)};
 const ponto=(x,y)=>r({x:x-6,y:y-6,w:12,h:12},'#f0c828');
 cx.save();
 CHAO.forEach(q=>ecBloco(q,ink));
 const t=ecBal.position.y-BAL.h/2,m=BAL.x+BAL.w/2;
 cx.strokeStyle=ink;cx.lineWidth=3;cx.beginPath();cx.moveTo(BAL.x+8,t);cx.lineTo(BAL.x+8,-60);cx.moveTo(BAL.x+BAL.w-8,t);cx.lineTo(BAL.x+BAL.w-8,-60);cx.stroke();
 r({x:m-BAL.w/2,y:t,w:BAL.w,h:BAL.h},'#bd8a52');cx.strokeRect(BAL.x,t,BAL.w,BAL.h);
 const w=CAIXA.w/2-1;cx.translate(ecCx.position.x,ecCx.position.y);
 r({x:-w,y:-w,w:w*2,h:w*2},'#e6961e');cx.lineWidth=4;cx.strokeRect(-w,-w,w*2,w*2);
 for(const a of [-w+5,w-5])for(const b of [-w+5,w-5])ponto(a,b);
 cx.restore();
 ecDraw2(ink,r);
};
function ecDraw2(ink,r){
 cx.save();cx.strokeStyle=ink;cx.lineWidth=3;
 const a=APOIO;r(a,'#bd7a42');cx.strokeRect(a.x,a.y,a.w,a.h);
 cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(a.x+a.w,a.y+a.h);cx.moveTo(a.x+a.w,a.y);cx.lineTo(a.x,a.y+a.h);cx.stroke();
 // portão de tijolos (some para dentro do pilar quando abre)
 const q=PORTAO,h=q.h*(1-ecAbre);
 if(h>0){r({x:q.x,y:q.y,w:q.w,h},'#8d909c');cx.lineWidth=2;
  cx.beginPath();cx.rect(q.x,q.y,q.w,h);cx.clip();
  for(let i=0;i<5;i++){const y=q.y+h-(i+1)*24;cx.strokeRect(q.x,y,q.w,24);
   for(let x=q.x+(i%2?25:50);x<q.x+q.w;x+=50){cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+24);cx.stroke()}}}
 cx.restore();cx.save();cx.strokeStyle=ink;cx.lineWidth=3;
 // bandeira com o botão
 const {x,y}=BOTAO;
 r({x:x-16,y:y-8,w:32,h:8},ecAbre>0?'#4caf50':'#d63c3c');cx.strokeRect(x-16,y-8,32,8);
 cx.beginPath();cx.moveTo(x,y-8);cx.lineTo(x,y-62);cx.stroke();
 cx.fillStyle='#f0c828';cx.beginPath();cx.moveTo(x,y-62);cx.lineTo(x+34,y-52);cx.lineTo(x,y-42);cx.closePath();cx.fill();cx.stroke();
 cx.restore();
}
// ===== percurso 3: descida e cinco desafios, da direita para a esquerda =====
const Y=900;
const BAIXO=[[-40,Y,260,200],[500,Y,350,200],[1100,Y,800,200],[2300,Y,600,200],[-40,990,3460,80],
 [3150,760,270,330],[1500,560,90,220]].map(R4);
const G3=R4([1500,780,90,120]);
let d3={},ecB=null,ecC2=null,ecEd=false;
LV[OBRA].co=[[3230,730],[3290,730],[3350,730]];
const caixaFixa=(x,y,w,h)=>{const b=Bodies.rectangle(x,y,w,h,{isStatic:true,friction:1});b.label='solid';b.plugin={muro:1};Composite.add(world,b);return b};
const load3=load;
load=function(n){
 load3(n);ecB=null;if(n!==OBRA)return;
 for(const q of [...BAIXO,{x:-40,y:400,w:30,h:700},{x:3420,y:300,w:30,h:800}])caixaFixa(q.x+q.w/2,q.y+q.h/2,q.w,q.h);
 climbs.push({x:2702,y:170,w:20,h:730});
 Composite.allBodies(world).forEach(b=>{if(b.label==='goal')Body.setPosition(b,{x:90,y:Y-70})});
 d3={agua:0,enche:false,porta:0,ponte:0,t:0,bal:0};
 ecB={flut:caixaFixa(3105,960,90,60),e:caixaFixa(2005,Y+10,130,20),d:caixaFixa(2195,Y+10,130,20),
  porta:caixaFixa(G3.x+45,G3.y+60,90,120),ponte:caixaFixa(975,1300,250,20),mov:caixaFixa(360,Y+10,100,20)};
 ecC2=Bodies.rectangle(1840,Y-40,80,80,{density:.0005,friction:.4,inertia:Infinity});ecC2.label='ec_caixa';Composite.add(world,ecC2);
};
const em=(p,x,y,m)=>Math.abs(p.x-x)<m&&Math.abs(p.y+43-y)<30;
function ecPos(b,x,y){const dx=x-b.position.x,dy=y-b.position.y,q=b.bounds,p=R.t.position;
 // leva o boneco junto quando ele está em cima
 if((dx||dy)&&p.x>q.min.x-10&&p.x<q.max.x+10&&Math.abs(p.y+43-q.min.y)<14&&R.t.velocity.y>-2){ground=fr;R.parts.forEach(k=>Body.setPosition(k,{x:k.position.x+dx,y:k.position.y+dy}))}
 Body.setPosition(b,{x,y})}
const passo=(v,a,s)=>v+Math.max(-s,Math.min(s,a-v));
Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ecB||!R||st!=='play')return;
 const p=R.t.position,pega=!!(keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g),aperta=pega&&!ecEd;ecEd=pega;d3.t++;
 const avisa=m=>{tm=m;tt=140};
 // pontos salvos
 for(const [x,y] of [[2640,170],[2600,Y],[1750,Y],[1250,Y],[650,Y]])if(em(p,x,y,60)&&(ecVolta.x!==x||ecVolta.y!==y)){ecVolta={x,y};avisa('Ponto salvo!')}
 // 1: poço que enche e faz o caixote boiar até o prêmio
 if(aperta&&em(p,2960,990,50)){d3.enche=true;avisa('⚠️ Vai encher de água! Pegue o snorkel.')}
 d3.agua=passo(d3.agua,d3.enche?1:0,1/240);
 ecPos(ecB.flut,3105,960-d3.agua*120);
 // 2: balança dupla, um lado desce e o outro sobe
 const em2=b=>Math.abs(p.x-b.position.x)<70&&Math.abs(p.y+43-b.bounds.min.y)<20;
 d3.bal=passo(d3.bal,em2(ecB.d)?60:em2(ecB.e)?-60:0,.8);
 ecPos(ecB.d,2195,Y+10+d3.bal);ecPos(ecB.e,2005,Y+10-d3.bal);
 // 3: o portão só fica aberto com peso no botão (arraste a caixa até lá)
 const c=ecC2.position;
 if(pega&&Math.abs(c.x-p.x)<120&&Math.abs(c.y-p.y)<90&&p.y>c.y-60)ecPegar(ecC2,62);
 const peso=em(p,1720,Y,40)||(Math.abs(c.x-1720)<55&&Math.abs(c.y+40-Y)<10);
 d3.porta=passo(d3.porta,peso?1:0,peso?1/20:1/150);
 Body.setPosition(ecB.porta,{x:G3.x+45,y:G3.y+60-d3.porta*120});
 if(!peso&&d3.porta<1&&p.x>G3.x-8&&p.x<G3.x+98&&p.y>G3.y&&G3.y+120*(1-d3.porta)>p.y-30){ecRetorno={x:1750,y:Y};die('O portão te esmagou!');return}
 // 4: pilar-ponte, tomba sobre os espinhos e levanta depois de 5 segundos
 if(aperta&&em(p,1160,Y,50)){d3.ponte=300;avisa('O pilar tombou! Corra!')}
 const emCima=p.x>845&&p.x<1095&&Math.abs(p.y+43-900)<20;
 if(d3.ponte&&!(emCima&&d3.ponte===1))d3.ponte--;
 d3.q=passo(d3.q||0,d3.ponte?1:0,d3.ponte?1/30:1/60);tombar(d3.q);
 // 5: o botão no fundo da água liga a plataforma
 if(aperta&&Math.abs(p.x-300)<60&&p.y>920){d3.motor=true;avisa('Plataforma ligada!')}
 if(d3.motor)d3.m=(d3.m||0)+1;
 ecPos(ecB.mov,360+90*Math.sin((d3.m||0)/70),Y+10+25*Math.sin((d3.m||0)/35));
 // caiu num poço dos desafios (menos no poço 1)
 if(p.y>930&&p.x>500&&p.x<2300){ecRetorno=ecVolta;die('Você caiu no poço!')}
});
const draw3=drawBoxes;
drawBoxes=function(ink){
 draw3(ink);if(lvl!==OBRA||!ecB)return;
 cx.save();cx.strokeStyle=ink;cx.lineWidth=3;
 const r=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);cx.strokeRect(x,y,w,h)};
 const corpo=(b,c)=>{const q=b.bounds;r(q.min.x,q.min.y,q.max.x-q.min.x,q.max.y-q.min.y,c)};
 const botao=(x,y,on)=>r(x-18,y-8,36,8,on?'#4caf50':'#d63c3c');
 const txt=(s,x,y)=>{cx.fillStyle='#fff';cx.font='bold 16px sans-serif';cx.textAlign='center';cx.fillText(s,x,y)};
 BAIXO.forEach(q=>ecBloco(q,ink));
 r(2900,990-d3.agua*130,250,d3.agua*130,'rgba(20,160,235,.55)');
 corpo(ecB.flut,'#e6961e');botao(2960,990,d3.enche);
 corpo(ecB.e,'#bd8a52');corpo(ecB.d,'#bd8a52');
 cx.beginPath();cx.moveTo(2005,ecB.e.position.y);cx.lineTo(2005,720);cx.lineTo(2195,720);cx.lineTo(2195,ecB.d.position.y);cx.stroke();
 corpo(ecB.porta,'#8d909c');botao(1720,Y,d3.porta>0);corpo(ecC2,'#bd7a42');
 cx.fillStyle='#8d909c';for(let x=850;x<1100;x+=25){cx.beginPath();cx.moveTo(x,990);cx.lineTo(x+12,950);cx.lineTo(x+25,990);cx.fill();cx.stroke()}
 corpoGirado(ecB.ponte,'#8d909c');botao(1160,Y,d3.ponte>0);corpo(ecB.mov,'#bd8a52');
 botao(300,990,d3.motor);
 cx.beginPath();cx.moveTo(90,Y);cx.lineTo(90,Y-90);cx.stroke();r(90,Y-90,36,22,'#fff');
 txt('CHEGADA FINAL',100,Y-105);txt('5 Desafio final',360,800);txt('4 Pilar-ponte',975,800);
 txt('3 Peso no botão',1720,800);txt('2 Balança dupla',2100,700);txt('1 Poço que enche (prêmio)',3050,720);txt('↓ desce pela escada',2760,140);
 cx.restore();
};
// ===== extras: atalho, segunda água, pranchas e pilar do prêmio =====
LV[OBRA].wt.push([1890,250,250,130],[220,930,280,60]);
LV[OBRA].cb=[[2745,170,40],[2790,170,40],[2835,170,30]];
LV[OBRA].co.push([2950,110],[3000,110],[3200,110]);
const PREMIO=R4([2865,140,385,150]),PILAR=R4([3060,-260,90,280]);
let esm=null,esmT=0;
function tombar(q){const a=-Math.PI/2-q*Math.PI/2;Body.setAngle(ecB.ponte,a);Body.setPosition(ecB.ponte,{x:1100+125*Math.cos(a),y:915+125*Math.sin(a)})}
function corpoGirado(b,c){cx.fillStyle=c;cx.beginPath();b.vertices.forEach((v,i)=>i?cx.lineTo(v.x,v.y):cx.moveTo(v.x,v.y));cx.closePath();cx.fill();cx.stroke()}
function criarRampa(){const b=Bodies.rectangle(930,332,620,14,{isStatic:true,friction:1,angle:Math.atan2(-150,600)});b.label='solid';b.plugin={muro:1};Composite.add(world,b);rampa=b}
const BOTAO_A={x:590,y:400},SEGUNDOS_ATALHO=8;
let rampa=null,rampaT=0;
const load4=load;
load=function(n){
 load4(n);if(n!==OBRA)return;
 rampa=null;rampaT=0;
 for(const q of [PREMIO,PILAR])caixaFixa(q.x+q.w/2,q.y+q.h/2,q.w,q.h);
 esm=caixaFixa(3105,-40,90,120);esmT=0;tombar(0);
};
Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!esm||!R||st!=='play')return;
 const p=R.t.position,pega=keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g;
 // botão do atalho: a ponte some quando o tempo acaba
 if(!rampa&&pega&&em(p,BOTAO_A.x,BOTAO_A.y,35)){criarRampa();rampaT=SEGUNDOS_ATALHO*60;tm='Atalho aberto! Corra!';tt=120}
 if(rampa&&--rampaT<=0){Composite.remove(world,rampa);rampa=null}
 // esmagador do prêmio: 2 s em cima, desce, 1 s embaixo, sobe
 const t=esmT++%300,q=t<120?0:t<180?(t-120)/60:t<240?1:1-(t-240)/60,y=-40+q*120;
 Body.setPosition(esm,{x:3105,y});
 if(t>=120&&t<240&&p.x>3052&&p.x<3158&&p.y<140&&y+60>p.y-30){ecRetorno={x:2640,y:170};die('O pilar te esmagou!')}
});
const draw4=drawBoxes;
drawBoxes=function(ink){
 draw4(ink);if(lvl!==OBRA||!esm)return;
 cx.save();cx.strokeStyle=ink;cx.lineWidth=3;
 const r=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);cx.strokeRect(x,y,w,h)};
 for(const q of [PREMIO,PILAR])ecBloco(q,ink);
 r(3060,esm.position.y-60,90,120,'#8d909c');
 r(BOTAO_A.x-18,BOTAO_A.y-8,36,8,rampa?'#4caf50':'#d63c3c');
 if(rampa){cx.fillStyle='#000';cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillText(Math.ceil(rampaT/60)+'s',BOTAO_A.x,BOTAO_A.y-60)}
 if(rampa){cx.strokeStyle='#6b2c91';cx.lineWidth=12;cx.beginPath();cx.moveTo(630,400);cx.lineTo(1230,250);cx.stroke();cx.strokeStyle=ink;cx.lineWidth=3}
 cx.beginPath();cx.moveTo(3200,140);cx.lineTo(3200,70);cx.stroke();r(3200,70,32,20,'#f0c828');
 cx.restore();
};
// ===== lógica: nada de ficar preso, e o que foi resolvido continua resolvido =====
let feito={};
const load5=load;
load=function(n){
 const morreu=st==='dead';load5(n);if(n!==OBRA)return;
 if(!morreu)feito={};
 if(feito.porta)Body.setPosition(ecC2,{x:1720,y:860}); // caixa continua no botão
 if(feito.motor)d3.motor=true;
};
Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ecC2||!R||st!=='play')return;
 const p=R.t.position,c=ecC2.position;
 // caixa que caiu no poço volta para o lugar
 if(c.x>1890||c.y>930){Body.setPosition(ecC2,{x:1840,y:860});Body.setVelocity(ecC2,{x:0,y:0});tm='A caixa voltou!';tt=100}
 if(p.y>600&&p.x>1100&&p.x<1450)feito.porta=true;
 if(d3.motor)feito.motor=true;
});
// contagem na tela para saber quanto tempo falta
const draw5=drawBoxes;
drawBoxes=function(ink){
 draw5(ink);if(lvl!==OBRA||!ecB)return;
 cx.save();cx.fillStyle='#fff';cx.strokeStyle=ink;cx.lineWidth=4;cx.font='bold 22px sans-serif';cx.textAlign='center';
 const n=(v,x,y)=>{if(v>0){const s=Math.ceil(v)+'s';cx.strokeText(s,x,y);cx.fillText(s,x,y)}};
 n(d3.ponte/60,1160,860);
 if(ecAbre>0&&!ecAbrindo)n(ecAbre*SEGUNDOS_FECHANDO,2370,30);
 cx.restore();
};
// ===== baú, água que enche e animais =====
LV[OBRA].it.push([2860,870,'snorkel']); // snorkel ao lado do poço que enche
let molhado=false;
const load6=load;
load=function(n){
 load6(n);molhado=false;if(n!==OBRA)return;
 // baú com raridade sorteada: 70% comum, 22% raro, 8% lendário
 const s=Math.random(),b=Bodies.rectangle(1300,884,40,32,{isStatic:true,isSensor:true});
 b.label='chest';b.plugin={open:0,key:OBRA+':'+Date.now(),tr:s<.7?0:s<.92?1:2};Composite.add(world,b);
};
Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||molhado||!(d3.agua>=1))return;
 molhado=true; // poço cheio vira água de verdade, dá para nadar
 const w=Bodies.rectangle(3025,925,250,130,{isStatic:true,isSensor:true});w.label='wt';Composite.add(world,w);pools.push({x:2900,y:860,w:250,h:130});
});
const draw6=drawBoxes;
drawBoxes=function(ink){
 draw6(ink);if(lvl!==OBRA)return;
 cx.save();cx.textAlign='center';ecFauna(ink);
 // placa de aviso
 cx.fillStyle='#ffd23f';cx.strokeStyle=ink;cx.lineWidth=3;cx.fillRect(2780,790,190,34);cx.strokeRect(2780,790,190,34);
 cx.fillStyle='#000';cx.font='bold 15px sans-serif';cx.fillText('⚠️ ESTE POÇO ENCHE',2875,813);
 cx.restore();
};
// terra com textura e capim, no estilo do Pântano
function ecBloco(q,ink){
 cx.save();cx.fillStyle='#6f4a2c';cx.fillRect(q.x,q.y,q.w,q.h);
 cx.fillStyle='rgba(40,20,10,.25)';for(let i=0;i<q.w*q.h/2500;i++)cx.fillRect(q.x+4+(i*67)%Math.max(1,q.w-10),q.y+14+(i*41)%Math.max(1,q.h-20),5,4);
 cx.strokeStyle=ink;cx.lineWidth=3;cx.strokeRect(q.x,q.y,q.w,q.h);
 cx.fillStyle='#5f9a32';cx.fillRect(q.x,q.y,q.w,9);
 cx.beginPath();for(let x=q.x+8;x<q.x+q.w-8;x+=34){cx.moveTo(x,q.y);cx.lineTo(x+4,q.y-10);cx.lineTo(x+8,q.y)}cx.fillStyle='#5f9a32';cx.fill();cx.restore();
}
// animais do Pântano (só enfeite): sapos, jacarés, macacos e araras
function ecFauna(ink){
 const t=fr,E=(x,y,rx,ry,c,rot)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,rot||0,0,7);cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()};
 [[900,412],[2015,262]].forEach(([x,y],i)=>jrCroc(x+Math.sin(t*.01+i)*60,y+Math.sin(t*.05+i)*2,-1-i,E));
 [[250,400],[2480,170],[1330,900],[2420,900]].forEach(([x,y],i)=>{const h=Math.max(0,Math.sin(t*.04+i*2))>.92?-12:0,q=y-14+h;
  E(x,q,15,12,'#35c040');E(x-6,q-13,6,6,'#fff');E(x+7,q-13,6,6,'#fff');cx.fillStyle='#111';cx.fillRect(x-6,q-14,2,3);cx.fillRect(x+7,q-14,2,3);E(x-11,y-3+h,6,4,'#2f9a3a');E(x+11,y-3+h,6,4,'#2f9a3a')});
 [[350,120],[2560,-90],[700,640]].forEach(([x,y],i)=>{const a=Math.sin(t*.035+i*2)*.45,mx=x+Math.sin(a)*130,my=y+Math.cos(a)*130;
  cx.strokeStyle='#2f7a35';cx.lineWidth=5;cx.beginPath();cx.moveTo(x,y);cx.lineTo(mx,my-22);cx.stroke();
  E(mx,my+10,12,16,'#9a6a35');E(mx,my-8,12,11,'#9a6a35');E(mx-11,my-10,5,5,'#c9985a');E(mx+11,my-10,5,5,'#c9985a');E(mx,my-4,8,6,'#f1cf9c');cx.fillStyle='#111';cx.fillRect(mx-5,my-11,2.5,3);cx.fillRect(mx+3,my-11,2.5,3)});
 [[1600,-60],[2950,-60]].forEach(([x0,y0],i)=>{const x=x0+Math.sin(t*.012+i*3)*180,y=y0+Math.sin(t*.05+i)*14,d=Math.cos(t*.012+i*3)<0?-1:1,b=Math.sin(t*.35+i);
  cx.save();cx.translate(x,y);cx.scale(d,1);E(-24,5,16,4,'#2f6fe0',-.2);E(0,2,19,11,'#e0334c');E(-4,-8,7,14*Math.max(.35,Math.abs(b)),'#2f6fe0',-.45);E(17,-5,9,9,'#e0334c');E(21,-5,5,6,'#fff3dc');E(28,-3,6,4,'#ffd23f',.5);cx.fillStyle='#111';cx.fillRect(18,-8,3,3);cx.restore()});
}
// escalada original nas quinas: [x da borda da zona, topo, altura]
LV[OBRA].cl=AGARRA.map(q=>[q.l<0?q.x+20:q.x,q.y,q.y===50?100:80]);
// sem atalhos automáticos (canhão, caverna, vórtice): eles pulariam o quebra-cabeça
for(const nome of ['spawnPaths','spawnCaves','spawnTreeways','spawnPoolWarp']){const orig=window[nome];window[nome]=n=>{if(n!==OBRA)orig(n)}}

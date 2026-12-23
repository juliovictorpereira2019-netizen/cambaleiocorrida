// ===== MAPA 101: Em Construção (exportado do editor) =====
// Coordenadas já são as do jogo: [x, y, largura, altura].
const OBRA=101;
const R4=([x,y,w,h])=>({x,y,w,h});
const CHAO=[[-10,400,640,300],[630,660,1260,40],[1230,250,660,300],[1430,380,460,320],[1510,50,380,200]].map(R4);
const AGUA=R4([630,400,800,260]);
const CAIXA=R4([1320,550,110,110]);
const BAL=R4([1080,500,150,20]),BAL_Y={vazia:500,caixa:400,boneco:250};
// [x, y, lado onde fica o chão]
const AGARRA=[{x:630,y:400,l:-1},{x:1230,y:250,l:1},{x:1510,y:50,l:1}];
const INICIO={x:100,y:400},PONTO2={x:1320,y:250};
LV[OBRA]={th:1,p:[[-10,400,640]],wt:[[AGUA.x,AGUA.y,AGUA.w,AGUA.h]],it:[[520,370,'snorkel']],g:[1855,50]};
'lv sp cr sw cs cl ro lb lev gt sg pr bd ch tn hl lg cu bu ht cb rk ms co fi'.split(' ').forEach(k=>LV[OBRA][k]=[]);

let ecCx=null,ecVolta=null,ecSubida=null,ecBal=null;
const ecLoad=load;
load=function(n){
 ecLoad(n);ecCx=ecSubida=null;
 if(n!==OBRA)return;
 ecVolta=INICIO;
 for(const q of [...CHAO,{x:-40,y:-700,w:30,h:1100}]){
  const b=Bodies.rectangle(q.x+q.w/2,q.y+q.h/2,q.w,q.h,{isStatic:true,friction:.8});b.label='solid';b.plugin={muro:1};Composite.add(world,b);
 }
 ecCx=Bodies.rectangle(CAIXA.x+CAIXA.w/2,CAIXA.y+CAIXA.h/2,CAIXA.w-2,CAIXA.h-2,{density:.0005,friction:.3,frictionAir:.04,inertia:Infinity});
 ecCx.label='ec_caixa';Composite.add(world,ecCx);
 ecBal=Bodies.rectangle(BAL.x+BAL.w/2,BAL.y+BAL.h/2,BAL.w,BAL.h,{isStatic:true,friction:1});ecBal.label='solid';ecBal.plugin={muro:1};Composite.add(world,ecBal);
};
function ecReporCaixa(){Body.setPosition(ecCx,{x:CAIXA.x+CAIXA.w/2,y:CAIXA.y+CAIXA.h/2});Body.setVelocity(ecCx,{x:0,y:0})}
// balança: sobe com a caixa; sobe mais quando o boneco também está em cima
function ecBalanca(p,c){
 const topo=ecBal.position.y-BAL.h/2,meio=BAL.x+BAL.w/2;
 const temCaixa=Math.abs(c.x-meio)<105&&Math.abs(c.y+54-topo)<12;
 const naBal=Math.abs(p.x-meio)<95&&Math.abs(p.y+43-topo)<22;
 const naCaixa=Math.abs(p.x-c.x)<65&&Math.abs(p.y+43-(c.y-54))<22;
 const alvo=!temCaixa?BAL_Y.vazia:(naBal||naCaixa)?BAL_Y.boneco:BAL_Y.caixa;
 const dy=Math.max(-1.5,Math.min(1.5,alvo-topo));
 if(!dy)return;
 Body.setPosition(ecBal,{x:ecBal.position.x,y:ecBal.position.y+dy});
 if(temCaixa){Body.setPosition(ecCx,{x:c.x,y:c.y+dy});Body.setVelocity(ecCx,{x:ecCx.velocity.x,y:0})}
 if(naBal||(temCaixa&&naCaixa))R.parts.forEach(b=>Body.setPosition(b,{x:b.position.x,y:b.position.y+dy}));
}
function ecMover(x,y){const dx=x-R.t.position.x,dy=y-R.t.position.y;R.parts.forEach(b=>{Body.setPosition(b,{x:b.position.x+dx,y:b.position.y+dy});Body.setVelocity(b,{x:0,y:0})})}

Events.on(engine,'beforeUpdate',()=>{
 if(lvl!==OBRA||!ecCx||!R)return;
 bots.length=0;
 const p=R.t.position,pega=keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g,pulo=keys.Space||keys.ArrowUp||keys.KeyW||btn.j;
 const c=ecCx.position,naAgua=p.x>AGUA.x&&p.x<AGUA.x+AGUA.w&&p.y>AGUA.y;
 ecBalanca(p,c);
 // subindo numa quina: primeiro para cima, depois para dentro
 if(ecSubida){const s=ecSubida;s.t++;
  ecMover(s.t<14?s.x0:s.x0+(s.x1-s.x0)*(s.t-14)/10,s.t<14?s.y0+(s.y1-s.y0)*s.t/14:s.y1);
  if(s.t>=24)ecSubida=null;return}
 if((pega||pulo)&&fr-ground>4){
  const q=AGARRA.find(q=>Math.abs(p.x-q.x)<45&&q.y-p.y>-75&&q.y-p.y<15);
  if(q){ecSubida={t:0,x0:p.x,y0:p.y,x1:q.x+q.l*30,y1:q.y-43};return}
 }
 // caixa: segure E ou Shift para arrastar (na água dá para erguer)
 if(pega&&Math.abs(c.x-p.x)<115&&Math.abs(c.y-p.y)<90){
  const alvoX=p.x+(c.x<p.x?-72:72),dy=p.y-12-c.y;
  // fora da água só sobe degraus baixos
  const sobe=naAgua||(dy<0&&dy>-45);
  Body.setVelocity(ecCx,{x:Math.max(-5,Math.min(5,(alvoX-c.x)*.2)),y:sobe?Math.max(-5,Math.min(5,dy*.2)):ecCx.velocity.y});
 }
 if(c.y>900)ecReporCaixa();
 // segundo ponto de surgimento
 if(Math.abs(p.x-PONTO2.x)<90&&Math.abs(p.y-PONTO2.y+43)<30&&ecVolta!==PONTO2){ecVolta=PONTO2;tm='Ponto de retorno salvo!';tt=120}
 // sem ar ou caiu do mapa: volta ao ponto salvo
 if((naAgua&&!acc.snorkel&&air<=2)||p.y>900){ecMover(ecVolta.x,ecVolta.y-45);air=70;if(ecVolta===INICIO)ecReporCaixa();tm='Sem ar! Pegue o snorkel antes de mergulhar.';tt=150}
});

const ecDraw=drawBoxes;
drawBoxes=function(ink){
 ecDraw(ink);
 if(lvl!==OBRA||!ecCx)return;
 const r=(q,cor)=>{cx.fillStyle=cor;cx.fillRect(q.x,q.y,q.w,q.h)};
 const ponto=(x,y)=>r({x:x-6,y:y-6,w:12,h:12},'#f0c828');
 cx.save();
 CHAO.forEach(q=>r(q,'#86503c'));AGARRA.forEach(q=>ponto(q.x,q.y));
 const t=ecBal.position.y-BAL.h/2,m=BAL.x+BAL.w/2;
 cx.strokeStyle=ink;cx.lineWidth=3;cx.beginPath();cx.moveTo(BAL.x+8,t);cx.lineTo(BAL.x+8,-60);cx.moveTo(BAL.x+BAL.w-8,t);cx.lineTo(BAL.x+BAL.w-8,-60);cx.stroke();
 r({x:m-BAL.w/2,y:t,w:BAL.w,h:BAL.h},'#bd8a52');cx.strokeRect(BAL.x,t,BAL.w,BAL.h);
 const w=CAIXA.w/2-1;cx.translate(ecCx.position.x,ecCx.position.y);
 r({x:-w,y:-w,w:w*2,h:w*2},'#e6961e');cx.lineWidth=4;cx.strokeRect(-w,-w,w*2,w*2);
 for(const a of [-w+5,w-5])for(const b of [-w+5,w-5])ponto(a,b);
 cx.restore();
};
// sem atalhos automáticos (canhão, caverna, vórtice): eles pulariam o quebra-cabeça
for(const nome of ['spawnPaths','spawnCaves','spawnTreeways','spawnPoolWarp']){const orig=window[nome];window[nome]=n=>{if(n!==OBRA)orig(n)}}

// ===== MAPA 101: Em Construção (deserto, sem animais) =====
// Pegue o snorkel, mergulhe e empurre a caixa até a balança. Ela sobe e vira degrau.
const OBRA=101;
LV[OBRA]={th:1,p:[[0,400,900],[1800,250,700]],wt:[[900,400,900,460]],
 it:[[520,370,'snorkel']],g:[2300,250]};
['lv','sp','cr','sw','cs','cl','ro','lb','lev','gt','sg','pr','bd','ch','tn','hl','lg','cu','bu','ht','cb','rk','ms','co','fi'].forEach(k=>LV[OBRA][k]=LV[OBRA][k]||[]);
const EC={fundo:860,prato:1720,lado:120,cimaY:420,min:1050};
let ecCx=null,ecPrato=null,ecSobe=false;

const ecLoad=load;
load=function(n){
 ecLoad(n);ecCx=ecPrato=null;ecSobe=false;
 if(n!==OBRA)return;
 const solido=(x,y,w,h)=>{const b=Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='solid';Composite.add(world,b)};
 solido(840,590,60,480);solido(1800,440,60,630); // paredes da piscina
 Composite.allBodies(world).forEach(b=>{if(b.label==='solid'&&Math.abs(b.bounds.min.x-1800)<2)b.plugin={muro:1}}); // não dá pra escalar a parede
 ecCx=Bodies.rectangle(1180,EC.fundo-61,EC.lado,EC.lado,{density:.0003,friction:.02,frictionStatic:.02,frictionAir:.05,inertia:Infinity});
 ecCx.label='ec_caixa';Composite.add(world,ecCx);
};

Events.on(engine,'beforeUpdate',()=>{
 if(lvl===OBRA)bots.length=0; // mapa em teste: sem robôs
 if(lvl!==OBRA||!ecCx)return;
 let {x,y}=ecCx.position;
 if(!ecSobe){
  if(x<EC.min){Body.setPosition(ecCx,{x:EC.min,y});Body.setVelocity(ecCx,{x:0,y:ecCx.velocity.y})}
  if(Math.abs(x-EC.prato)<40&&y>EC.fundo-90){
   ecSobe=true;Body.setStatic(ecCx,true);
   ecPrato=Bodies.rectangle(EC.prato,y+69,150,18,{isStatic:true});ecPrato.label='solid';Composite.add(world,ecPrato);
   tm='A balança está subindo!';tt=150;
  }
 }else if(y>EC.cimaY){
  y=Math.max(EC.cimaY,y-2);
  Body.setPosition(ecCx,{x:x+(EC.prato-x)*.1,y});Body.setPosition(ecPrato,{x:EC.prato,y:y+69});
 }
});

const ecDraw=drawBoxes;
drawBoxes=function(ink){
 ecDraw(ink);
 if(lvl!==OBRA||!ecCx)return;
 const q=(x,y,w,h,cor)=>{cx.fillStyle=cor;cx.fillRect(x,y,w,h);cx.strokeRect(x,y,w,h)};
 const {x,y}=ecCx.position,py=ecSobe?y+60:EC.fundo-10;
 cx.save();cx.strokeStyle=ink;cx.lineWidth=4;
 q(840,590,60,480,'#a86f38');q(1800,440,60,630,'#a86f38');q(900,EC.fundo,900,200,'#c28a4a');
 // roldanas e contrapeso: o peso desce quando o prato sobe
 const peso=300+(EC.fundo-10-py);
 cx.beginPath();cx.moveTo(EC.prato,py);cx.lineTo(EC.prato,130);cx.lineTo(1880,130);cx.lineTo(1880,Math.min(peso,190));cx.stroke();
 q(EC.prato-14,116,28,28,'#777');q(1866,116,28,28,'#777');q(1858,Math.min(peso,190),44,30,'#555');
 q(EC.prato-75,py,150,18,'#f2c230');
 cx.fillStyle=ink;for(let i=0;i<5;i++)cx.fillRect(EC.prato-68+i*30,py+3,14,12);
 const h=EC.lado/2;q(x-h,y-h,h*2,h*2,'#b07a3c');
 cx.strokeRect(x-h+12,y-h+12,h*2-24,h*2-24);
 cx.beginPath();cx.moveTo(x-h+12,y-h+12);cx.lineTo(x+h-12,y+h-12);cx.stroke();
 // placa da obra
 q(148,352,8,48,'#7a5230');q(70,306,170,48,'#f2c230');
 cx.fillStyle=ink;cx.font='bold 18px sans-serif';cx.textAlign='center';cx.fillText('🚧 Em Construção',155,336);
 cx.restore();
};

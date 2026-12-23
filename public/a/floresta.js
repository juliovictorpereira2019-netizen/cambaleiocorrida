// ===== MAPA GIGANTE: todos os biomas, bichos e atalhos com chave =====
const MEGA=99,BIO=[[0,0],[1,1],[2,5],[3,6],[4,3]],BC=['#3ad06a','#ffd23f','#e0334c','#4fc3e0','#b06cff'],CN=['verde','amarela','vermelha','azul','roxa'],BS=['🌲 FLORESTA','🏜️ DESERTO','🌋 VULCÃO','🧊 GELEIRA','🌌 NOITE'];
THEMES[5]={n:'Vulcão',fx:'poeira',v:{'--sky':'#2a0d12','--sky2':'#c4421a','--sea':'#5a1d16','--deep':'#3a1410','--ground':'#4a2620','--strip':'#6a2a1a'}};
THEMES[6]={n:'Geleira',fx:'neve',v:{'--sky':'#6fa6d6','--sky2':'#e6f4ff','--sea':'#b9d9ee','--deep':'#7fb0d0','--ground':'#cfe6f5','--strip':'#9fd0ea'}};
WK[5]=['escorpiao','besouro'];WK[6]=['pinguim','lobo'];FL[5]=['morcego','vespa'];FL[6]=['bird','vespa'];HG.push(5);
let mkeys=new Set(),mkeyItems=[],mdoors=[],curBio=-1,mhint=0,dmsg=0;
let bonusAnn=0;
function megaBonus(){try{return isMap()&&mkeyItems.length>0&&mdoors.length>0&&mkeyItems.every(k=>k.got===1)&&mdoors.every(d=>d.open)}catch(e){return false}}
function bioAt(L,x){let r=0;(L.bio||[]).forEach(([s,t])=>{if(x>=s-40)r=t});return r}
THEMES[7]={n:'Amazônia',fx:'poeira',sun:'#fff3b0',v:{'--sky':'#2f7d4a','--sky2':'#d3eaa0','--sea':'#3b6a4a','--deep':'#2a4a35','--ground':'#4a3a22','--strip':'#2e8b3a'}};
WK[7]=['cobra','besouro'];FL[7]=['bird','morcego','vespa'];HG.push(7);
const AN=['🌳 BORDA DA MATA','🌲 ÁRVORES GIGANTES','🌿 LABIRINTO','🐍 CORAÇÃO DA SELVA'];
function buildAmz(){
 const M={th:7,bio:[],pth:[],keys:[],doors:[],tun:[],trees:[],names:AN};['p','lv','it','sp','cr','sw','cs','cl','ro','lb','wt','lev','gt','sg','pr','bd','ch','tn','hl','lg','cu','bu','ht','cb','rk','ms','co','fi'].forEach(k=>M[k]=[]);
 let x=0,bi=-1;
 const GY=(w,y)=>{M.p.push([x,y,w]);M.pth.push(7);x+=w},G=w=>GY(w,400),J=w=>{x+=w},N=(w,fn)=>{const s=x;G(w);fn&&fn(s)},O=(w,fn)=>{J(100);N(w,fn)},
 ROPE=g=>{M.ro.push([x+g/2,110,150]);x+=g},
 TREE=()=>{J(110);const s=x;GY(440,230);M.cl.push([s,230,170]);M.cs.push([s+250,200,90,0,.04,0])},
 LAB=()=>{J(100);const s=x;G(1500);M.sg.push([s+80,400],[s+850,400]);M.rk.push([s+150,250,640,20],[s+450,260,24,140],[s+960,250,480,20],[s+1000,260,24,140]);
  M.sp.push([s+300,400],[s+340,400],[s+1150,400]);M.sw.push([s+480,215,0,35,.04]);M.ch.push([s+1200,250,2]);M.bd.push([s+1250,330,100,20,.02,1])},
 T=(lw,fn)=>{const x0=x;J(100);const hx=x,s=x;G(lw);fn&&fn(s);const gx=x;J(100);const x1=x,id=M.tun.length;
  M.tun.push({x0,x1,hx:(x0+hx)/2,px:gx+50});M.doors.push({x:(x0+hx)/2,y:400,c:bi,hatch:[x0,hx]});
  M.sp.push([x0+350,800],[x0+750,800]);for(let k=0;k<6;k++)M.co.push([x0+150+k*((x1-x0-300)/5),765]);M.bd.push([x0+500,700,120,20,.02,0],[x0+900,700,100,20,.025,2])},
 B=fn=>{bi++;M.bio.push([x,7]);if(bi){J(90);G(400)}else G(320);J(100);const s=x;G(480);M.sg.push([s+30,400]);M.rk.push([s+140,250,100,20]);M.keys.push({x:s+190,y:220,c:bi});fn()};
 B(()=>{O(420,s=>{M.sp.push([s+200,400]);M.bd.push([s+210,300,120,25,.02,0])});O(500,s=>{M.cr.push([s+120,378]);M.rk.push([s+330,340,50,80]);M.ht.push([s+420,345])});T(900,s=>{M.sw.push([s+300,330,0,55,.04]);M.sp.push([s+620,400]);M.tn.push([s+760,379])});N(420);O(440,s=>M.bd.push([s+160,290,110,24,.025,1]))});
 B(()=>{O(420,s=>M.bd.push([s+160,280,110,24,.025,0],[s+300,330,110,24,.03,2]));TREE();O(420,s=>M.sw.push([s+200,330,60,0,.03]));J(10);ROPE(320);N(420,s=>M.sp.push([s+210,400]));T(1000,s=>{M.cs.push([s+300,330,0,80,.04,1]);M.sp.push([s+650,400]);M.bd.push([s+800,300,100,24,.03,1])});N(420);TREE();O(400,s=>M.sp.push([s+150,400],[s+260,400]))});
 B(()=>{O(380,s=>M.bd.push([s+190,300,110,24,.025,1]));LAB();T(800,s=>{M.tn.push([s+250,379]);M.sw.push([s+520,330,0,55,.045])});N(400,s=>M.cr.push([s+200,378]));O(420,s=>M.sw.push([s+130,330,0,55,.04],[s+290,330,0,55,.05]))});
 B(()=>{O(430,s=>{M.sp.push([s+150,400],[s+270,400]);M.bd.push([s+210,290,120,26,.03,2])});J(10);ROPE(340);N(420,s=>M.cs.push([s+210,330,90,0,.04,0]));TREE();T(1000,s=>{M.sp.push([s+300,400],[s+520,400]);M.sw.push([s+700,330,0,55,.045]);M.tn.push([s+850,379])});N(420,s=>M.bd.push([s+200,290,120,26,.03,0]));O(440,s=>{M.tn.push([s+150,379]);M.ht.push([s+360,345])});O(460,s=>{M.sp.push([s+150,400]);M.cr.push([s+300,378])})});
 J(100);G(420);M.g=[x-60,400];for(let t=400;t<x;t+=620)M.trees.push(t+(t*7%160));return M}
function spawnTun(L){const mk=(x,y,w,h)=>{const b=Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Composite.add(world,b);return b};
 (L.tun||[]).forEach(t=>{mk(t.x0-24,600,24,200);mk(t.x0-24,800,t.x1-t.x0+118,30);mk(t.x1+70,600,24,200);caves.push({x0:t.x0,x1:t.x1+70,px:t.px,dc:(mdoors.find(d=>d.hatch&&d.hatch[0]===t.x0)||{}).c});pads.push({x:t.px,y:800,vx:3,vy:-17});routes.push({x:t.hx,y:330,t:'ESTRADA ⬇'},{x:t.px,y:700,t:'SAÍDA ⬆'})});
 mdoors.forEach(d=>{if(d.hatch)d.body=mk(d.hatch[0],396,d.hatch[1]-d.hatch[0],14)})}
function amzDraw(L,ink){
 L.trees.forEach((t,i)=>{cx.fillStyle='rgba(55,34,18,.3)';cx.fillRect(t-55,-520,110,990);cx.beginPath();cx.moveTo(t-55,470);cx.lineTo(t-110,470);cx.lineTo(t-55,380);cx.moveTo(t+55,470);cx.lineTo(t+110,470);cx.lineTo(t+55,380);cx.fill();
  cx.fillStyle='rgba(25,100,45,.3)';for(let k=0;k<6;k++){cx.beginPath();cx.arc(t+(k-2.5)*60,-90-hs(i+k)*40,70+hs(k*3+i)*30,0,7);cx.fill()}
  cx.strokeStyle='rgba(40,120,50,.45)';cx.lineWidth=3;for(let k=0;k<3;k++){const vx=t-90+k*90;cx.beginPath();cx.moveTo(vx,-40);cx.quadraticCurveTo(vx+14,100,vx-4,150+hs(i+k)*90);cx.stroke()}});
 L.p.forEach(([x,y,w],i)=>{const n=L.p[i+1];
  if(y===230){cx.fillStyle='rgba(90,58,30,.9)';cx.fillRect(x,y,w,200);cx.strokeStyle='rgba(40,24,12,.6)';cx.lineWidth=3;for(let k=x+30;k<x+w;k+=55){cx.beginPath();cx.moveTo(k,y);cx.lineTo(k+8,y+200);cx.stroke()}cx.fillStyle='rgba(20,95,40,.5)';for(let k=0;k<6;k++){cx.beginPath();cx.arc(x+40+k*(w-80)/5,y-70-hs(k+i)*30,55,0,7);cx.fill()}}
  if(n&&n[0]-(x+w)>60&&!(L.tun||[]).some(t=>x+w>=t.x0&&n[0]<=t.x1+1)){const g=cx.createLinearGradient(0,y+8,0,y+300);g.addColorStop(0,'rgba(120,95,45,.9)');g.addColorStop(1,'rgba(30,60,40,.9)');cx.fillStyle=g;cx.fillRect(x+w,y+8,n[0]-x-w,300)}
  cx.lineWidth=2;for(let t=x+14;t<x+w-10;t+=38){cx.strokeStyle='#2e8b3a';cx.beginPath();cx.moveTo(t,y);cx.lineTo(t-5,y-12-hs(t)*8);cx.moveTo(t,y);cx.lineTo(t+1,y-17-hs(t+1)*8);cx.moveTo(t,y);cx.lineTo(t+6,y-11);cx.stroke();
   if(hs(t*.13)>.8){cx.fillStyle='#ff4f6a';cx.beginPath();cx.arc(t+8,y-9,4,0,7);cx.fill()}}});
 mdoors.forEach(d=>{if(!d.hatch||d.open)return;const[a,b]=d.hatch;cx.fillStyle='#7a4a2a';cx.fillRect(a,396,b-a,14);cx.strokeStyle=BC[d.c];cx.lineWidth=3;cx.strokeRect(a,396,b-a,14);cx.font='18px sans-serif';cx.textAlign='center';cx.fillText(mkeys.has(d.c)?'🔓':'🔒',(a+b)/2,388)})}
function spawnMega(){const L=LV[lvl];mkeys=new Set();mkeyItems=L.keys.map(k=>({...k,got:0}));mdoors=L.doors.map(d=>({...d,open:0}));curBio=-1;mhint=0;routes=[];pads=[];ports=[];caves=[];treeways=[];warps=[];
 const ice=L.p.filter((q,i)=>L.pth[i]===6);Composite.allBodies(world).forEach(b=>{if(b.label==='solid'&&ice.some(([x,y,w])=>Math.abs(b.position.x-(x+w/2))<1&&Math.abs(b.position.y-(y+100))<1))b.friction=.03});spawnTun(L)}
const _lw=load;load=function(n){if(n===MEGA||n===98){LV[n]||(LV[n]=buildAmz());_ld(n);spawnMega()}else _lw(n)};function isMap(){return lvl===MEGA||lvl===98}
const _st=shortTick;shortTick=function(now){_st(now);megaTick(now)};
function megaTick(now){if(!isMap()||!R||st!=='play')return;const t=R.t.position,L=LV[lvl],b=bioAt(L,t.x);
 if(!mhint){mhint=1;tm='🌪️ A GRANDE CAMBALEADA começou! Pule na mola, pegue as 🗝️ chaves lá no alto e descubra os atalhos secretos debaixo da terra.';tt=360}
 else if(b!==curBio){if(curBio>=0){tm='Entrando: '+THEMES[b].n;tt=120;SFX.play('bioma')}curBio=b;applyTheme(b)}
 for(const k of mkeyItems)if(!k.got&&Math.hypot(t.x-k.x,t.y-k.y)<40){k.got=1;mkeys.add(k.c);pickFx('key',k.x,k.y,BC[k.c]);tm='🗝️ Chave '+CN[k.c]+'! Agora ache a 🚪 porta '+CN[k.c]+' de atalho.';tt=220}
 for(const d of mdoors)if(!d.open&&Math.abs(t.x-d.x)<(d.hatch?80:34)&&Math.abs(t.y-(d.y-30))<55){
  if(mkeys.has(d.c)){mkeys.delete(d.c);d.open=1;SFX.play('door');if(d.hatch){Composite.remove(world,d.body);tm='🔓 Alçapão aberto! Pule na ESTRADA SUBTERRÂNEA ⬇ (atalho)';tt=240}else{const dx=d.ex-t.x,dy=d.ey-t.y;R.parts.forEach(q=>{Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy});Body.setVelocity(q,{x:0,y:0})});ground=-99;tm='🚪 ATALHO ABERTO! Você pulou para frente!';tt=180}}
  else if(now>dmsg){dmsg=now+1800;tm='🔒 Trancada! Procure a chave '+CN[d.c]+' nesta região.';tt=130}}
  if(raceSt==='go'&&!trainMode&&bonusAnn!==raceId&&megaBonus()){bonusAnn=raceId;SFX.play('bonus');tm+='  ⭐ BÔNUS! Todas as chaves e atalhos: chegue na bandeira para ganhar +1 ponto extra!';tt=330}}
function drawKeyI(x,y,c,ink){cx.save();cx.translate(x,y+Math.sin(fr*.08)*4);cx.shadowColor=c;cx.shadowBlur=14;cx.fillStyle=c;cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();cx.arc(-9,0,8,0,7);cx.fill();cx.stroke();cx.fillRect(-1,-3,22,6);cx.strokeRect(-1,-3,22,6);cx.fillRect(14,3,5,8);cx.strokeRect(14,3,5,8);cx.shadowBlur=0;cx.fillStyle='#fff';cx.beginPath();cx.arc(-9,0,3,0,7);cx.fill();cx.restore()}
function megaDraw(ink){const L=LV[lvl];if(!L)return;if(L.names)amzDraw(L,ink);
 L.p.forEach(([x,y,w],i)=>{if(L.pth[i]!==6)return;cx.fillStyle='rgba(200,240,255,.8)';cx.fillRect(x,y-3,w,8);
  if(w>=320){const g=cx.createLinearGradient(0,y+8,0,y+60);g.addColorStop(0,'rgba(150,225,250,.9)');g.addColorStop(1,'rgba(40,130,190,.75)');cx.fillStyle=g;cx.fillRect(x+8,y+8,w-16,52);cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1.5;cx.beginPath();for(let k=0;k<5;k++){const cxx=x+30+hs(i+k*3.1)*(w-60);cx.moveTo(cxx,y+8);cx.lineTo(cxx+14,y+28);cx.lineTo(cxx-6,y+44)}cx.stroke()}});
 L.lv.forEach(([x,y,w])=>{cx.fillStyle='#ff8a2b';for(let k=0;k<7;k++){const ex=x+((k*97+fr*1.3)%w),ey=y-((fr*1.6+k*43)%130);cx.beginPath();cx.arc(ex,ey,2.5,0,7);cx.fill()}});
 L.bio.forEach(([s],bi)=>{if(!bi)return;const q=L.p.find(p=>p[0]===s);if(!q)return;const X=s+50,Y=q[1];cx.save();cx.fillStyle='#7a4a2a';cx.fillRect(X-3,Y-50,6,50);cx.fillStyle='#f3d9a4';cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();(cx.roundRect||cx.rect).call(cx,X-68,Y-92,136,40,8);cx.fill();cx.stroke();cx.fillStyle='#2a1511';cx.font='bold 15px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText((L.names||BS)[bi],X,Y-66);cx.restore()});
 mdoors.forEach(d=>{if(d.hatch)return;const c=BC[d.c];cx.save();cx.translate(d.x,d.y);cx.beginPath();cx.moveTo(-22,0);cx.lineTo(-22,-46);cx.arc(0,-46,22,Math.PI,0);cx.lineTo(22,0);cx.closePath();cx.fillStyle=d.open?'#111':'#5a3a22';cx.fill();cx.lineJoin='round';cx.strokeStyle=ink;cx.lineWidth=7;cx.stroke();cx.strokeStyle=c;cx.lineWidth=3.5;cx.stroke();cx.textAlign='center';
  if(!d.open){cx.font='20px sans-serif';cx.fillText(mkeys.has(d.c)?'🔓':'🔒',0,-26)}cx.font='bold 11px "Trebuchet MS",sans-serif';cx.fillStyle='#fff';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.6)';cx.strokeText('ATALHO',0,-76);cx.fillText('ATALHO',0,-76);cx.restore()});
 mkeyItems.forEach(k=>{if(!k.got)drawKeyI(k.x,k.y,BC[k.c],ink)})}
const _dg=drawGhosts;drawGhosts=function(ink){_dg(ink);if(isMap()&&(raceSt==='count'||raceSt==='go'))megaDraw(ink)};
const _rh=raceHud;raceHud=function(){_rh();if(!isMap()||(raceSt!=='count'&&raceSt!=='go'))return;cx.save();BC.slice(0,LV[lvl].keys.length).forEach((c,i)=>{const x=W-30-(LV[lvl].keys.length-1-i)*34,y=H-34-(window.matchMedia('(pointer:coarse)').matches?210:0),h=mkeys.has(i);cx.globalAlpha=h?1:.35;cx.beginPath();cx.arc(x,y,13,0,7);cx.fillStyle=c;cx.fill();cx.lineWidth=3;cx.strokeStyle='#fff';cx.stroke();cx.globalAlpha=1;cx.font='14px sans-serif';cx.textAlign='center';cx.fillText(h?'🗝️':'·',x,y+5)});if(megaBonus()&&!trainMode){const yy=H-34-(window.matchMedia('(pointer:coarse)').matches?210:0);cx.font='bold 13px "Trebuchet MS",sans-serif';cx.textAlign='right';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.65)';cx.strokeText('⭐ BÔNUS +1 ao chegar!',W-14,yy-26);cx.fillStyle='#ffd23f';cx.fillText('⭐ BÔNUS +1 ao chegar!',W-14,yy-26)}cx.restore()};

// ---- Amazônia: sem bicho amontoado ----
// Cada bicho fica com um trecho só dele. Sem sorteio, para todos da sala verem o mesmo mapa.
function separarBichos(){
  const F=60,Z=[],tira=b=>Composite.remove(world,b),
  livre=(a,b,fundo)=>!Z.some(z=>z.fundo===fundo&&b>z.a&&a<z.b),
  ocupa=(a,b,fundo)=>Z.push({a:a-F,b:b+F,fundo});
  // 1) voadores (postos à mão no mapa): se dois se cruzam, fica o primeiro
  birds=birds.filter(q=>{const fundo=q.y>600,a=q.x-q.ax,b=q.x+q.ax;if(!livre(a,b,fundo)){tira(q.b);return false}ocupa(a,b,fundo);return true});
  // 2) bichos do chão: andam só no maior pedaço livre da plataforma
  gms=gms.filter(q=>{const fundo=q.y>600;let partes=[[q.x0,q.x1]];
    Z.filter(z=>z.fundo===fundo).forEach(z=>{partes=partes.flatMap(([a,b])=>[[a,Math.min(b,z.a)],[Math.max(a,z.b),b]].filter(([c,d])=>d>c))});
    const m=partes.sort((u,v)=>(v[1]-v[0])-(u[1]-u[0]))[0];
    if(!m||m[1]-m[0]<80){tira(q.b);return false}
    q.x0=m[0];q.x1=m[1];Body.setPosition(q.b,{x:(m[0]+m[1])/2,y:q.y});ocupa(m[0],m[1],fundo);return true});
  // 3) aranhas: só onde sobrou espaço
  saws=saws.filter(q=>{if(q.b.plugin.k!=='aranha')return true;const fundo=q.y>600;if(!livre(q.x,q.x,fundo)){tira(q.b);return false}ocupa(q.x,q.x,fundo);return true});
}
// Floresta: redesenha os espinhos do atalho por cima da sombra, em cor clara
function espinhosAtalho(){if(lvl!==98||!LV[lvl])return;LV[lvl].sp.forEach(([x,y])=>{if(y<600)return;
 cx.save();cx.lineJoin='round';cx.shadowColor='#ff5a3c';cx.shadowBlur=12;cx.fillStyle='#fff1d6';cx.strokeStyle='#e8362b';cx.lineWidth=2.5;
 for(let i=0;i<3;i++){const sx=x-20+i*13.3;cx.beginPath();cx.moveTo(sx,y);cx.lineTo(sx+6.6,y-24);cx.lineTo(sx+13.3,y);cx.closePath();cx.fill();cx.stroke()}cx.restore()})}
// Floresta Amazônica: torres de árvore, copas, cipós e tucano
function fachadaFloresta(px,ink){
 const p=pincel(px,ink),bal=Math.sin(fr*.03)*3;
 [-78,78].forEach(d=>{
  p.poly([[d-28,394],[d-17,360],[d-18,230],[d+18,230],[d+17,360],[d+28,394]],'#8a5a32');
  [-7,6].forEach(k=>p.linha(d+k,246,d+k,372,'#5e3a1e',3,k));
  p.el(d,318,9,13,'#3a2314');p.el(d,318,4,6,'#ffe58a');
  [[-24,226,24,'#1f7a3c'],[24,224,24,'#1f7a3c'],[0,206,34,'#2f9a48'],[-10,180,22,'#45b552'],[14,188,19,'#45b552']].forEach(([x,y,r,c])=>p.el(d+x+(y<200?bal*.4:0),y,r,r*.8,c))});
 // corpo de pedra com musgo e telhado de folhas
 p.box(-60,240,120,154,'#a9a48c',8);
 for(let y=262,f=0;y<390;y+=26,f++){p.linha(-60,y,60,y,'rgba(40,40,30,.35)',2);for(let x=-48+(f%2)*16;x<60;x+=34)p.linha(x,y,x,y+22,'rgba(40,40,30,.35)',2)}
 [[-48,262,11],[46,300,9],[-50,362,8],[50,372,12]].forEach(([x,y,r])=>p.el(x,y,r,r*.55,'#4f9a3a'));
 [[-54,240,-.5],[-30,226,-.7],[30,226,.7],[54,240,.5],[-14,212,-1.1],[14,212,1.1],[0,206,1.57]].forEach(([x,y,a],i)=>{p.el(x,y,30,12,i%2?'#2f9a48':'#45b552',a);p.linha(x-Math.cos(a)*24,y-Math.sin(a)*24,x+Math.cos(a)*24,y+Math.sin(a)*24,'#1f5a2c',1.5)})}
function frenteFloresta(px,ink){
 const p=pincel(px,ink),bal=Math.sin(fr*.04)*4;
 [[-56,246,44],[-34,240,26],[36,240,34],[58,248,62]].forEach(([x,y,c],i)=>{const fx=x+bal*(i%2?1:-1)*.6;p.linha(x,y,fx,y+c,'#2f7a35',3,bal);[.45,.8,1].forEach((k,n)=>p.el(x+(fx-x)*k+(n%2?5:-5),y+c*k,6,3,'#45b552',n%2?.5:-.5))});
 [[-46,252],[48,268],[-90,236],[90,244]].forEach(([x,y])=>{for(let i=0;i<5;i++){const a=i*1.256;p.el(x+Math.cos(a)*5,y+Math.sin(a)*5,4,4,'#ff6bb0')}p.el(x,y,3,3,'#ffd23f')});
 // tucano
 const ty=200+Math.sin(fr*.05)*1.5;p.el(88,ty,11,15,'#22202c',.2);p.el(84,ty-6,6,8,'#fff3dc');p.el(84,ty-13,8,8,'#22202c');p.poly([[79,ty-18],[54,ty-13],[60,ty-7],[79,ty-9]],'#ff9a1f');p.poly([[62,ty-10],[54,ty-13],[60,ty-7]],'#e0334c');p.el(82,ty-15,2,2,'#5ad1ff');
 [[-72,394],[72,394]].forEach(([x,y])=>[-1,-.4,.4,1].forEach(a=>p.el(x+a*18,y-7-(1-Math.abs(a))*8,16,5,'#2f9a48',a*.8)))}

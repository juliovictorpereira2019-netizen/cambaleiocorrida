// ================= JUNGLE ROLL (percurso 100) — inspirado no mapa do Stumble Guys =================
// troncos de madeira sobre a água, toras vermelhas amarradas, vitórias-régias e castelo na chegada
const JR=100;
THEMES[8]={n:'Pântano do Jacaré',jr:1,sun:'#e9e6b0',v:{'--sky':'#6f8262','--sky2':'#b9bf8c','--sea':'#56664a','--deep':'#374730','--ground':'#4e3b24','--strip':'#66802c'}};
WK[8]=['cobra','besouro'];FL[8]=['bird','vespa'];
function buildJungle(){
  const M={th:8,mk:[],fg:[],gp:[]};['p','lv','it','sp','cr','sw','cs','cl','ro','lb','wt','lev','gt','sg','pr','bd','ch','tn','hl','lg','cu','bu','ht','cb','rk','ms','co','fi'].forEach(k=>M[k]=[]);
  let x=0;
  const P=(w,y)=>{M.p.push([x,y||400,w]);x+=w},J=w=>{x+=w},
  arc=(a,b,y,k,h)=>{for(let i=0;i<k;i++){const t=i/(k-1);M.co.push([a+(b-a)*t,y-Math.sin(t*Math.PI)*(h||0)])}},
  // muralha de toras vermelhas (alturas em degraus)
  wall=(sx,gy,hs_)=>{hs_.forEach((h,i)=>M.rk.push([sx+i*26,gy-h,26,h+20]))};

  // 1) largada
  P(400);M.co.push([250,350],[290,350],[330,350]);
  // 2) primeira muralha vermelha
  J(110);P(520);wall(x-520+210,400,[35,60,35]);arc(x-520+150,x-520+420,330,5,40);
  // 3) tronco móvel sobre a água
  J(0);{const g=440;M.ms.push([x+g/2,400,170,95,0,.014]);x+=g}
  P(420);M.mk.push([x-420+210,430,0]);M.ht.push([x-420+330,345]);
  // 4) vitórias-régias que afundam
  {const gx=x+60;for(let k=0;k<5;k++)M.cb.push([gx+k*150,400,125]);x=gx+5*150}
  P(400);M.ch.push([x-400+200,400,1]);
  // 5) mola para o tronco alto
  J(80);P(380);M.sg.push([x-380+300,400]);
  J(150);P(440,250);M.ht.push([x-440+220,195]);M.rk.push([x-440+250,170,26,100]);M.co.push([x-440+80,200],[x-440+120,200],[x-440+160,200]);
  M.bd.push([x-440+260,130,140,22,.02,1]);
  // desce de volta
  J(120);P(480);
  // 6) serra balançando
  M.sw.push([x-480+240,330,0,55,.028]);M.sp.push([x-480+400,400]);
  // 7) corda sobre a água
  {const g=340;M.ro.push([x+g/2,110,150]);x+=g}
  P(420);M.cr.push([x-420+160,378]);M.co.push([x-420+240,350],[x-420+280,350]);
  // 8) dois troncos móveis em sequência
  {const g=640;M.ms.push([x+190,400,155,70,0,.015],[x+450,400,155,70,0,.015]);x+=g}
  P(460);wall(x-460+170,400,[35,60,85,60,35]);M.ht.push([x-460+400,345]);M.fg.push([x-460+320,x-460+450,0]);
  // 9) corredor com entalhes (o "roll")
  for(let k=0;k<4;k++){J(105);P(250+k*15);if(k===3)M.mk.push([x-295+70,430,1.5]);
    if(k===1)M.sw.push([x-133,330,0,50,.03]);
    if(k===2)M.sp.push([x-130,400]);
    if(k===3)wall(x-270+130,400,[40,70,40]);}
  J(110);P(360);M.ch.push([x-360+180,400,1]);
  // 10) lagoa final: vitórias-régias + tronco móvel + pássaro
  {const gx=x+70;for(let k=0;k<3;k++)M.cb.push([gx+k*150,400,125]);x=gx+3*150}
  {const g=360;M.ms.push([x+g/2,400,165,80,0,.016]);x+=g}
  P(420);M.bd.push([x-420+200,300,130,24,.022,0]);
  // 11) reta final até o castelo
  J(110);P(560);wall(x-560+170,400,[38,66,38]);M.sp.push([x-560+380,400]);
  J(120);P(540);M.fg.push([x-540+250,x-540+380,0]);
  M.p.forEach((a,i)=>{const b=M.p[i+1];if(!b)return;const gx=a[0]+a[2],gw=b[0]-gx;if(gw>=250)M.gp.push({i,gx,gw})});
  M.g=[x-80,400];
  return M}
const _lj=load;load=function(n){
  if(n===JR){jrC.on=0;jrT=0;if(LV[JR])LV[JR].fg.forEach(f=>f[2]=0);LV[JR]||(LV[JR]=buildJungle());_ld(JR);treeways=[];warps=[];routes=[];pads=[];ports=[];caves=[];jrCave();tm='🌴 PÂNTANO DO JACARÉ: corra até a chegada!';tt=220}
  else _lj(n)};

// ---- saída de atalho sem bicho ----
function limparSaidas(){
  const Z=[],add=(x,y,a,d)=>Z.push([x-a,x+d,y-260,y+120]),L=LV[lvl];if(!L)return;
  const chao=x=>{const p=L.p.find(p=>x>=p[0]-5&&x<=p[0]+p[2]);return p?p[1]:400};
  warps.forEach(o=>{add(o.ex,o.gy,260,340);add(o.x,o.y+80,240,240)});   // vórtice das águas: saída e entrada
  ports.forEach(o=>add(o.ex,o.ey+70,220,320));
  [...treeways,...routes.filter(r=>r.bs)].forEach(w=>add(w.x1,chao(w.x1),200,340));
  caves.forEach(c=>add(c.x1,400,220,320));
  if(isMap())mdoors.forEach(d=>{if(!d.hatch)add(d.ex,d.ey+40,220,320)});
  if(lvl===JR){
    if(jrTr){const u=jrTr.br[jrTr.br.length-1];add(u[0]+u[2],400,240,340)}
    if(jrCv)add(jrCv.x1+80,400,200,320);
  }
  const toca=(x0,x1,y0,y1)=>Z.some(z=>x1>z[0]&&x0<z[1]&&y1>z[2]&&y0<z[3]);
  const tira=(lista,ruim)=>lista.filter(q=>{if(!ruim(q))return true;Composite.remove(world,q.b);return false});
  gms=tira(gms,q=>toca(q.x0,q.x1,q.y-12,q.y+12));
  fish=tira(fish,f=>toca(f.x0,f.x1,f.y0,f.y1));
  birds=tira(birds,q=>toca(q.x-q.ax,q.x+q.ax,q.y-q.ay,q.y+q.ay));
  saws=tira(saws,q=>q.b.plugin.k==='aranha'&&toca(q.x,q.x,q.y-q.ay,q.y+q.ay));
  if(lvl===JR){   // o mapa do pântano fica guardado: filtra sempre a partir da lista original
    let u=-1e9;gms.sort((m,n)=>m.x0-n.x0);gms=tira(gms,q=>{const ruim=q.x0-u<600||[2900,7965].some(x=>x>q.x0-250&&x<q.x1+250);if(!ruim)u=q.x1;return ruim});
    L.todos=L.todos||{fg:L.fg,mk:L.mk,gp:L.gp};
    L.fg=L.todos.fg.filter(f=>!toca(f[0],f[1],356,400));
    L.mk=L.todos.mk.filter(m=>!toca(m[0]-70,m[0]+70,-60,m[1]-100));
    L.gp=L.todos.gp.filter(g=>!toca(g.gx+g.gw*.25-35,g.gx+g.gw*.75+35,330,436));
  }
}
const _ls=load;load=function(n){_ls(n);if(raceSt==='count'||raceSt==='go')limparSaidas()};
const _lsep=load;load=function(n){_lsep(n);if(n===98)separarBichos()};
// ---- visual dos objetos do mapa ----
// cenário abandonado: árvores mortas, casa de palafita, barco afundado, cercas e placas quebradas
function jrRuinas(ink,lo,hi){
  cx.save();cx.lineCap='round';cx.lineJoin='round';
  const L=(p,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();p.forEach(([a,b],i)=>i?cx.lineTo(a,b):cx.moveTo(a,b));cx.stroke()};
  const Q=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h);cx.strokeStyle=ink;cx.lineWidth=2;cx.strokeRect(x,y,w,h)};
  for(let k=Math.floor(lo/380)-1;k<=hi/380+1;k++){
    const x=k*380+hs(k*2.9)*90,t=((k%5)+5)%5,y=444;
    if(t===0){ // árvore morta com teia e cipós
      L([[x,y],[x-6,330],[x+4,240],[x-2,170]],'#2e2a1e',16);L([[x-4,300],[x-60,255],[x-78,210]],'#2e2a1e',8);L([[x+2,250],[x+55,215],[x+92,208]],'#2e2a1e',7);L([[x-1,205],[x+28,160]],'#2e2a1e',5);
      [[-60,255],[55,215],[92,208]].forEach(([a,b],i)=>L([[x+a,b],[x+a+Math.sin(fr*.015+i+k)*5,b+55+i*14]],'rgba(92,112,52,.85)',4));
      cx.strokeStyle='rgba(225,230,215,.4)';cx.lineWidth=1;for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(x+2,248);cx.lineTo(x+20+i*16,213-i*2+((i%2)*30));cx.stroke()}
      for(let r=14;r<60;r+=13){cx.beginPath();cx.arc(x+2,248,r,-1,.15);cx.stroke()}
    }else if(t===1){ // casa de palafita abandonada
      [x+8,x+60,x+112].forEach((a,i)=>L([[a,y],[a+(i-1)*5,350]],'#33281a',9));
      Q(x,270,120,82,'#4a3b27');for(let i=20;i<120;i+=20)L([[x+i,272],[x+i,350]],'rgba(0,0,0,.35)',2);
      cx.fillStyle='#262d1c';cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.moveTo(x-16,272);cx.lineTo(x+52,214);cx.lineTo(x+70,238);cx.lineTo(x+84,226);cx.lineTo(x+136,272);cx.closePath();cx.fill();cx.stroke();
      Q(x+16,294,30,28,'#11160c');L([[x+12,298],[x+50,318]],'#6b5434',6);L([[x+12,320],[x+50,294]],'#6b5434',6);
      Q(x+74,292,28,60,'#171a0f');L([[x+104,290],[x+132,348]],'#4a3b27',11);
    }else if(t===2){ // barco afundado
      cx.save();cx.translate(x+60,438);cx.rotate(-.2);cx.fillStyle='#4b3a24';cx.strokeStyle=ink;cx.lineWidth=3;cx.beginPath();cx.moveTo(-85,-26);cx.lineTo(82,-26);cx.quadraticCurveTo(62,22,8,24);cx.lineTo(-58,20);cx.closePath();cx.fill();cx.stroke();
      L([[-78,-14],[70,-14]],'#2c2114',3);L([[-64,3],[52,3]],'#2c2114',3);L([[-8,-26],[-2,-112]],'#3a2e1c',7);
      cx.fillStyle='rgba(176,170,132,.7)';cx.beginPath();cx.moveTo(-2,-108);cx.lineTo(50,-88+Math.sin(fr*.03)*4);cx.lineTo(30,-72);cx.lineTo(42,-55);cx.lineTo(-4,-50);cx.fill();cx.restore();
    }else if(t===3){ // cerca quebrada e placa de perigo
      [0,34,68,118].forEach((d,i)=>L([[x+d,y],[x+d+(hs(k+i)-.5)*24,384+hs(k*i+2)*22]],'#54422a',8));L([[x-6,404],[x+74,414]],'#54422a',6);L([[x+66,414],[x+108,440]],'#54422a',6);
      cx.save();cx.translate(x+160,372);cx.rotate(.18+hs(k)*.1);L([[0,0],[0,72]],'#3d301e',9);Q(-42,-32,84,36,'#8a7440');cx.fillStyle='#2a1d0e';cx.font='900 17px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText('PERIGO',0,-8);L([[22,-32],[14,-18],[24,-6]],'#2a1d0e',2);cx.restore();
    }else{ // tronco caído, barril velho e corvo
      L([[x,y],[x+22,372],[x+18,350]],'#342c1d',20);L([[x+20,384],[x+74,358]],'#342c1d',8);
      cx.save();cx.translate(x+130,434+Math.sin(fr*.03+k)*2);cx.rotate(.35);Q(-20,-30,40,50,'#5b3d22');L([[-20,-16],[20,-16]],'#8b8776',4);L([[-20,8],[20,8]],'#8b8776',4);cx.restore();
      cx.fillStyle='#111';cx.beginPath();cx.ellipse(x+72,349,13,8,-.3,0,7);cx.arc(x+84,341,6,0,7);cx.fill();L([[x+88,341],[x+97,344]],'#c99a2e',3);L([[x+62,353],[x+52,361]],'#111',5);
    }
  }
  // vagalumes
  for(let k=Math.floor(lo/130);k<=hi/130;k++){cx.fillStyle='rgba(225,255,120,'+(.25+.6*Math.abs(Math.sin(fr*.04+k*3)))+')';cx.beginPath();cx.arc(k*130+Math.sin(fr*.012+k)*45,300+hs(k*4)*120+Math.cos(fr*.02+k)*14,2.6,0,7);cx.fill()}
  cx.restore();
}
function jrDraw(ink){
  const L=LV[JR];if(!L||!R)return;
  const px=R.t.position.x,lo=px-W/S-80,hi=px+W/S+80;
  const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
  cx.save();cx.lineJoin='round';
  // água por toda a fase (as toras ficam flutuando) + vitórias-régias decorativas
  {const top=436,g=cx.createLinearGradient(0,top,0,top+200);g.addColorStop(0,'#55682a');g.addColorStop(.35,'#34461c');g.addColorStop(1,'#141d0c');cx.fillStyle=g;cx.fillRect(lo,top,hi-lo,700);
   cx.strokeStyle='rgba(190,205,110,.55)';cx.lineWidth=3;cx.beginPath();for(let t=lo;t<=hi;t+=14){const yy=top+2+Math.sin(t*.08+fr*.06)*2;t===lo?cx.moveTo(t,yy):cx.lineTo(t,yy)}cx.stroke();
   for(let k=Math.floor(lo/90);k<=hi/90;k++){const mx=k*90+hs(k*2.3)*60,my=top+8+hs(k*5.1)*110;
    cx.fillStyle='rgba(132,150,40,.35)';cx.beginPath();cx.ellipse(mx,my,14+hs(k)*24,3+hs(k*7)*4,0,0,7);cx.fill();
    const f=(fr*.006+hs(k*9.7))%1;cx.strokeStyle='rgba(200,215,130,'+(.6*(1-f))+')';cx.lineWidth=2;cx.beginPath();cx.arc(mx+30,top+60-f*56,2+f*4,0,7);cx.stroke()}
   for(let k=Math.floor(lo/170);k<=hi/170;k++){const lx=k*170+hs(k*1.7)*90,ly=top+22+hs(k+3)*70;
    cx.fillStyle='#5f9a34';cx.strokeStyle='#24461a';cx.lineWidth=2;cx.beginPath();cx.ellipse(lx,ly,32,9,0,0,7);cx.fill();cx.stroke();
    if(hs(k*3.1)>.5){cx.fillStyle='#ffd0e8';cx.beginPath();cx.arc(lx+6,ly-6,6,0,7);cx.fill()}}}
    jrRuinas(ink,lo,hi);
  for(let k=Math.floor(lo/220)-1;k<=hi/220+1;k++){cx.fillStyle='rgba(205,214,165,.16)';cx.beginPath();cx.ellipse(k*220+Math.sin(fr*.01+k)*40,438+hs(k*4.2)*14,150,13+hs(k)*9,0,0,7);cx.fill()}
  // ilhas de musgo sob os troncos mais altos
  L.p.forEach(([x,y,w])=>{if(y>=400||x>hi||x+w<lo)return;const t=y+36,h=440-t;cx.fillStyle='#394c24';cx.strokeStyle=ink;cx.lineWidth=3;rr(x+30,t,w-60,h,12);cx.fill();cx.stroke();cx.fillStyle='#667f2e';cx.fillRect(x+36,t+3,w-72,8)});
  // troncos (plataformas)
  L.p.forEach(([x,y,w])=>{if(x>hi||x+w<lo)return;
    rr(x,y,w,40,14);cx.fillStyle='#6b4a2b';cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
    rr(x+8,y+4,w-16,10,5);cx.fillStyle='#7f9440';cx.fill();
    cx.strokeStyle='rgba(30,18,8,.6)';cx.lineWidth=2.2;
    for(let k=x+36;k<x+w-30;k+=74){cx.beginPath();cx.ellipse(k,y+24,13,6,0,0,Math.PI*1.6);cx.stroke()}
    cx.fillStyle='#8d8148';cx.strokeStyle=ink;cx.lineWidth=1.5;[x+22,x+w-30].forEach(rx=>{cx.fillRect(rx,y,8,40);cx.strokeRect(rx,y,8,40)})});
  // toras vermelhas amarradas
  L.rk.forEach(([x,y,w,h])=>{if(x>hi||x+w<lo)return;
    if(w>h){rr(x,y,w,h,8);cx.fillStyle='#6b4a2b';cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();return}
    const n=Math.max(1,Math.round(w/26)),lw=w/n;
    for(let k=0;k<n;k++){const lx=x+k*lw;rr(lx+1,y,lw-2,h,7);cx.fillStyle='#6e3526';cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
      cx.fillStyle='#8c4a35';cx.fillRect(lx+5,y+5,5,Math.min(h-14,26))}
    cx.strokeStyle='#a2955a';cx.lineWidth=4;[.3,.6].forEach(f=>{cx.beginPath();cx.moveTo(x,y+Math.min(h-20,h*f));cx.lineTo(x+w,y+Math.min(h-20,h*f));cx.stroke()})});
  // troncos móveis e vitórias-régias que afundam
  Composite.allBodies(world).forEach(b=>{const pl=b.plugin;if(!pl)return;
    const bx=b.bounds.min.x,by=b.bounds.min.y,bw=b.bounds.max.x-bx;if(bx>hi||bx+bw<lo)return;
    if(b.label==='rock'&&pl.ms){rr(bx,by-2,bw,28,12);cx.fillStyle='#6b4a2b';cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
      rr(bx+6,by+2,bw-12,7,4);cx.fillStyle='#7f9440';cx.fill();cx.fillStyle='#8d8148';cx.fillRect(bx+bw*.5-4,by-2,8,28);cx.strokeStyle=ink;cx.lineWidth=1.5;cx.strokeRect(bx+bw*.5-4,by-2,8,28)}
    else if(b.label==='crumb'&&!pl.gone&&b.position.y<800){const sh=pl.t>0?Math.sin(fr*1.4)*2.5:0;
      rr(bx+sh,by-3,bw,26,13);cx.fillStyle='#5f9a34';cx.fill();cx.lineWidth=3;cx.strokeStyle='#245c2a';cx.stroke();
      cx.fillStyle='#8db552';cx.fillRect(bx+14+sh,by,bw-28,5);cx.fillStyle='#ffd0e8';cx.beginPath();cx.arc(bx+bw*.7+sh,by-5,6,0,7);cx.fill()}});
  // placa de largada
  {const sx=70,sy=70;cx.save();cx.translate(sx,sy);cx.rotate(-.02);rr(0,0,330,86,6);cx.fillStyle='#a8915f';cx.fill();cx.lineWidth=4;cx.strokeStyle=ink;cx.stroke();
   cx.fillStyle='#2a1511';cx.font='900 40px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText('PÂNTANO DO JACARÉ',165,52,270);
   cx.rotate(.04);rr(20,66,290,34,4);cx.fillStyle='#7d6a43';cx.fill();cx.stroke();cx.fillStyle='#10202e';cx.font='900 17px "Trebuchet MS",sans-serif';cx.fillText('CORRA ATÉ A CHEGADA!',165,89);cx.strokeStyle='#3b2a14';cx.lineWidth=2;cx.beginPath();cx.moveTo(300,0);cx.lineTo(286,22);cx.lineTo(296,34);cx.lineTo(284,54);cx.moveTo(14,86);cx.lineTo(30,66);cx.lineTo(24,52);cx.stroke();cx.restore()}
  // castelo da chegada
  {const gx=L.g[0]+44,gy=L.g[1];if(gx<hi){cx.fillStyle='#6d7262';cx.strokeStyle=ink;cx.lineWidth=3;cx.fillRect(gx,gy-220,260,220);cx.strokeRect(gx,gy-220,260,220);
    for(let k=0;k<6;k++){cx.fillRect(gx+k*44+2,gy-246,32,28);cx.strokeRect(gx+k*44+2,gy-246,32,28)}
    cx.fillStyle='#5a6572';cx.beginPath();cx.moveTo(gx+100,gy);cx.lineTo(gx+100,gy-80);cx.arc(gx+130,gy-80,30,Math.PI,0);cx.lineTo(gx+160,gy);cx.fill();cx.stroke();
    [[gx+30,'#e0334c'],[gx+200,'#e0334c']].forEach(([fx,col])=>{cx.fillStyle=col;cx.fillRect(fx,gy-200,30,70);cx.strokeRect(fx,gy-200,30,70)});
    cx.fillStyle='#3a7bd5';[[gx+20,gy-30],[gx+220,gy-30]].forEach(([bx,by])=>{cx.fillRect(bx,by,26,30);cx.strokeRect(bx,by,26,30)})}}
  jrArmDraw(ink);jrTreeDraw(ink);jrFauna(ink,lo,hi,rr);jrCaveDraw();cx.restore()}

const jrBravo=o=>fr-(o.atk??-999)<110;
function jrMau(ink,x,y,fn){
  const P=CanvasRenderingContext2D.prototype;
  ['fillStyle','strokeStyle'].forEach(k=>{const d=Object.getOwnPropertyDescriptor(P,k);Object.defineProperty(cx,k,{configurable:true,get(){return d.get.call(this)},set(v){d.set.call(this,v===ink||v==='#fff'||v==='#111'||v==='#2f7a35'?v:v==='#c0102a'?'#111':'#ff1f1f')}})});
  try{fn()}finally{delete cx.fillStyle;delete cx.strokeStyle}
  jrAlertas.push([x,y]);}
const jrAlertas=[];
function jrFauna(ink,lo,hi,rr){
  const L=LV[JR],t=fr,E=(x,y,rx,ry,c,rot)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,rot||0,0,7);cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()};
  // musgo, flores de hibisco e samambaias nos troncos
  L.p.forEach(([x,y,w],i)=>{if(x>hi||x+w<lo)return;
    for(let k=0;k<Math.floor(w/90);k++){const mx=x+40+k*90+hs(i*9+k)*40;cx.fillStyle='#667f2e';cx.beginPath();cx.ellipse(mx,y+2,22,6,0,Math.PI,0);cx.fill()}
    [x+12,x+w-14].forEach((fx,j)=>{cx.strokeStyle='#2b8a34';cx.lineWidth=3;for(let a=-2;a<=2;a++){cx.beginPath();cx.moveTo(fx,y);cx.quadraticCurveTo(fx+a*9,y-16,fx+a*14,y-26+Math.abs(a)*5);cx.stroke()}
      cx.fillStyle=j?'#ff5fa2':'#ffb02e';for(let a=0;a<5;a++){cx.beginPath();cx.ellipse(fx+Math.cos(a*1.256)*7,y-12+Math.sin(a*1.256)*7,6,4,a*1.256,0,7);cx.fill()}cx.fillStyle='#fff3a0';cx.beginPath();cx.arc(fx,y-12,3.5,0,7);cx.fill()})});
  // cipós + macacos balançando
  for(let k=Math.floor(lo/260);k<=hi/260;k++){const vx=k*260+hs(k*2.3)*120,len=70+hs(k)*60;cx.strokeStyle='#2f7a35';cx.lineWidth=4;cx.beginPath();cx.moveTo(vx,-140);cx.quadraticCurveTo(vx+Math.sin(t*.03+k)*8,-140+len/2,vx+Math.sin(t*.03+k)*14,-140+len);cx.stroke();
    cx.fillStyle='#3fae48';for(let q=0;q<4;q++){cx.beginPath();cx.ellipse(vx+Math.sin(t*.03+k)*q*3+(q%2?8:-8),-130+q*len/4,9,4,q%2?.6:-.6,0,7);cx.fill()}}
  (L.mk||[]).forEach(m=>{const [mx0,ln,ph]=m;if(m.corpo&&m.corpo.plugin.dead||mx0>hi+200||mx0<lo-200)return;const desenha=()=>{
    const a=Math.sin(t*.035+ph)*.45,mx=mx0+Math.sin(a)*ln,my=-110+Math.cos(a)*ln;
    cx.strokeStyle='#2f7a35';cx.lineWidth=5;cx.beginPath();cx.moveTo(mx0,-140);cx.lineTo(mx,my-22);cx.stroke();
    cx.strokeStyle='#8a5a2b';cx.lineWidth=6;cx.beginPath();cx.moveTo(mx-8,my+14);cx.quadraticCurveTo(mx-30,my+30+Math.sin(t*.1)*6,mx-22,my+52);cx.stroke();
    E(mx,my+10,12,16,'#9a6a35');E(mx,my-8,12,11,'#9a6a35');E(mx-11,my-10,5,5,'#c9985a');E(mx+11,my-10,5,5,'#c9985a');E(mx,my-4,8,6,'#f1cf9c');
    cx.fillStyle='#c0102a';cx.fillRect(mx-5,my-10,2.5,3);cx.fillRect(mx+3,my-10,2.5,3);cx.strokeStyle='#9a6a35';cx.lineWidth=5;cx.beginPath();cx.moveTo(mx-8,my+2);cx.lineTo(mx-4,my-24);cx.moveTo(mx+8,my+2);cx.lineTo(mx+4,my-24);cx.stroke()};
    if(jrBravo(m))jrMau(ink,mx0+Math.sin(Math.sin(t*.035+ph)*.45)*ln,-110+Math.cos(Math.sin(t*.035+ph)*.45)*ln-34,desenha);else desenha()});
  // sapos-pulantes (obstáculo)
  (L.fg||[]).forEach((f,k)=>{if(f[1]<lo||f[0]>hi)return;const q=jrFrog(f,k);
    if(q.dead){E(q.x,400-6,15,5,'#2f9a3a');return}
    cx.save();cx.translate(q.x,q.y);cx.scale(q.d,1);E(0,2,15,12,'#35c040');E(-3,-12,6,6,'#fff');E(7,-12,6,6,'#fff');cx.fillStyle='#c0102a';cx.fillRect(-2,-13,3,4);cx.fillRect(8,-13,3,4);
    cx.fillStyle='#ff5a7a';cx.beginPath();cx.ellipse(10,6,5,2.5,0,0,7);cx.fill();E(-11,12,6,4,'#2f9a3a');E(9,12,6,4,'#2f9a3a');cx.restore()});
  // jacarés, piranhas e sapos nos vãos de água
  L.p.forEach((a,i)=>{const b=L.p[i+1];if(!b)return;const gx=a[0]+a[2],gw=b[0]-gx;const big=gw>=250,att=jrC.on&&jrC.gi===i;if((!big&&!att)||gx>hi||b[0]<lo)return;const top=436,cxm=gx+gw/2;
    const bob=Math.sin(t*.05+i)*2;jrCroc(cxm-10,top+4+bob,i,E);
    if(big){const q=jrPir(i,gx,gw),ph=(t*.012+i*.37)%1;
      if(q){cx.save();cx.translate(q.x,q.y);cx.rotate(q.a);E(0,0,16,8,'#e0334c');cx.fillStyle='#c0243a';cx.beginPath();cx.moveTo(-14,0);cx.lineTo(-26,-8);cx.lineTo(-26,8);cx.fill();cx.fillStyle='#fff';[4,8,12].forEach(w=>cx.fillRect(w,2,3,4));cx.fillStyle='#111';cx.fillRect(8,-4,3,3);cx.restore()}
      else if(ph>.86){const wx=gx+gw*(.25+.5*hs(i*3))-35;cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=2.5;[0,1].forEach(r=>{cx.beginPath();cx.ellipse(wx,438,10+r*9+(ph-.86)*60,3+r*2,0,0,7);cx.stroke()})}}});
  for(let k=Math.floor(lo/170);k<=hi/170;k++){if(hs(k*3.1)<=.5||hs(k*1.3)<.55)continue;const lx=k*170+hs(k*1.7)*90,ly=436+22+hs(k+3)*70,hop=Math.max(0,Math.sin(t*.04+k*2))>.92?-10:0;
    E(lx,ly-8+hop,10,8,'#3fd04a');E(lx-6,ly-15+hop,4.5,4.5,'#fff');E(lx+6,ly-15+hop,4.5,4.5,'#fff');cx.fillStyle='#111';cx.fillRect(lx-6,ly-16+hop,2,3);cx.fillRect(lx+5,ly-16+hop,2,3)}
  // araras no lugar dos pássaros
  birds.forEach(o=>{const p=o.b.position;if(o.b.plugin.dead||p.x>hi||p.x<lo)return;const mau=fr-(o.b.plugin.atk??-999)<110,C=(c,v)=>mau?v||'#ff1f1f':c;
    cx.save();cx.translate(p.x,p.y);cx.scale(o.b.plugin.dir||1,1);
    cx.fillStyle=C('#2f6fe0');cx.beginPath();cx.moveTo(-13,7);cx.lineTo(-40,12);cx.lineTo(-15,-3);cx.fill();cx.strokeStyle=ink;cx.lineWidth=2;cx.stroke();
    E(0,2,19,11,C('#e0334c'));const bt=Math.sin(t*.35+o.ph);cx.save();cx.translate(-1,0);cx.scale(1,bt<0?Math.min(-.35,bt):Math.max(.35,bt));E(-5,-11,7,14,C('#2f6fe0','#b30000'),-.45);E(-4,-8,3,7,C('#ffd23f','#b30000'),-.45);cx.restore();
    E(17,-5,9,9,C('#e0334c'));E(21,-5,5,6,C('#fff3dc'));cx.fillStyle=C('#ffd23f');cx.beginPath();cx.moveTo(24,-8);cx.quadraticCurveTo(38,-6,31,5);cx.lineTo(25,0);cx.fill();cx.stroke();cx.fillStyle='#111';cx.fillRect(18,-8,3,3);cx.restore();
    if(mau)jrAlertas.push([p.x,p.y-30]);});
  // bambu afiado no lugar dos espinhos
  L.sp.forEach(([x,y])=>{if(x>hi||x<lo)return;for(let k=0;k<4;k++){const sx=x-18+k*12;cx.fillStyle='#c9b04a';cx.beginPath();cx.moveTo(sx-5,y);cx.lineTo(sx,y-26-(k%2)*6);cx.lineTo(sx+5,y);cx.fill();cx.strokeStyle=ink;cx.lineWidth=2;cx.stroke();cx.strokeStyle='#8a7a2a';cx.beginPath();cx.moveTo(sx-4,y-8);cx.lineTo(sx+4,y-8);cx.stroke()}});
  // bola de espinhos de coco no lugar das serras
  saws.forEach(o=>{const p=o.b.position;if(p.x>hi||p.x<lo)return;cx.save();cx.translate(p.x,p.y);cx.rotate(t*.08);cx.fillStyle='#6a4220';cx.strokeStyle=ink;cx.lineWidth=2.5;for(let k=0;k<10;k++){const a=k*.628;cx.beginPath();cx.moveTo(Math.cos(a-.15)*20,Math.sin(a-.15)*20);cx.lineTo(Math.cos(a)*34,Math.sin(a)*34);cx.lineTo(Math.cos(a+.15)*20,Math.sin(a+.15)*20);cx.fill();cx.stroke()}
    E(0,0,22,22,'#8a5a2b');E(-6,-6,5,5,'#b7864a');cx.restore()});
  // tucano na largada
  {const tx=520,ty=205;cx.strokeStyle='#6a4220';cx.lineWidth=6;cx.beginPath();cx.moveTo(tx-50,ty+36);cx.lineTo(tx+60,ty+36);cx.stroke();
   E(tx,ty+14,15,24,'#1c1c24');E(tx-2,ty+22,8,13,'#fff3dc');E(tx,ty-16,13,13,'#1c1c24');E(tx+4,ty-14,6,6,'#fff3dc');cx.fillStyle='#ff9a1f';cx.beginPath();cx.moveTo(tx+8,ty-22);cx.quadraticCurveTo(tx+52,ty-22,tx+44,ty-2);cx.lineTo(tx+8,ty-6);cx.fill();cx.stroke();cx.fillStyle='#e0334c';cx.fillRect(tx+34,ty-18,10,6);cx.fillStyle='#fff';cx.fillRect(tx+3,ty-20,5,5);cx.fillStyle='#111';cx.fillRect(tx+5,ty-19,2,3)}
  // borboletas
  for(let k=0;k<9;k++){const bx=lo+80+((hs(k)*(hi-lo-160)+Math.sin(t*.02+k)*60)),by=200+hs(k+5)*130+Math.sin(t*.05+k*2)*25,f=Math.abs(Math.sin(t*.3+k))*.9+.1;
    cx.fillStyle=['#ff7ac8','#ffd23f','#5fc8ff'][k%3];cx.strokeStyle=ink;cx.lineWidth=1.5;[-1,1].forEach(sd=>{cx.beginPath();cx.ellipse(bx+sd*5*f,by,6*f,8,sd*.5,0,7);cx.fill();cx.stroke()})}
}

let jrC={on:0};
// estilo Plonky: prensa de tronco e barril de TNT, sempre com aviso
const PRENSA=7965,TNT=2900;let jrT=0;
const jrPrensaY=()=>{const k=fr%260;return k<190?230:k<205?230+170*(k-190)/15:k<225?400:400-170*(k-225)/35};
function jrArm(p){
  if(Math.abs(p.x-PRENSA)<38&&p.y<420&&jrPrensaY()>p.y-20&&fr%260>=190&&fr%260<225)hurt('🪵 A prensa te acertou!',1);
  if(!jrT&&Math.abs(p.x-TNT)<120&&p.y<420)jrT=fr;
  if(jrT){const k=fr-jrT;if(k>=100&&k<110&&Math.hypot(p.x-TNT,p.y-380)<80)hurt('💥 O barril explodiu!',8);if(k>500)jrT=0}}
function jrArmDraw(ink){
  cx.save();cx.strokeStyle=ink;cx.lineWidth=3;cx.textAlign='center';cx.font='900 30px "Trebuchet MS",sans-serif';
  const y=jrPrensaY(),k=fr%260;cx.fillStyle='#4a3b27';cx.fillRect(PRENSA-5,-140,10,y+90);
  cx.fillStyle='#6b4a2b';cx.fillRect(PRENSA-30,y-60,60,60);cx.strokeRect(PRENSA-30,y-60,60,60);
  if(k>130&&k<190){cx.fillStyle='#ff4d5e';cx.fillText('!',PRENSA,395)}
  const t=jrT?fr-jrT:-1;
  if(t<100){cx.fillStyle=t>0&&(t/8|0)%2?'#ffd23f':'#c0243a';cx.fillRect(TNT-17,356,34,44);cx.strokeRect(TNT-17,356,34,44);cx.fillStyle='#fff';cx.font='900 14px "Trebuchet MS",sans-serif';cx.fillText('TNT',TNT,383);
    if(t>=0){cx.font='900 30px "Trebuchet MS",sans-serif';cx.fillStyle='#ff4d5e';cx.fillText(String(Math.ceil((100-t)/34)),TNT,340)}}
  else if(t<125){cx.fillStyle='rgba(255,150,40,'+(1-(t-100)/25)+')';cx.beginPath();cx.arc(TNT,380,30+(t-100)*2,0,7);cx.fill()}
  cx.restore()}
function jrCroc(x,y,i,E){
  const att=jrC.on&&jrC.gi===i,k=att?fr-jrC.f0:0;let ox=x,oy=y,open=.07,dir=1;
  if(att){const sw=Math.min(1,k/16);ox=x+(jrC.tx-x)*sw;dir=jrC.tx<x?-1:1;if(k>=16){const u=Math.min(1,(k-16)/14);oy=y-Math.sin(u*Math.PI)*36;open=k<28?.8*Math.sin(u*Math.PI*.5)+.07:.02}}
  cx.save();cx.translate(ox,oy);cx.scale(dir,1);cx.lineJoin='round';
  cx.fillStyle='#2f9a3a';cx.strokeStyle='#1a0e15';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,0,52,11,0,Math.PI,0);cx.fill();cx.stroke();
  for(let q=-3;q<=3;q++){cx.beginPath();cx.moveTo(q*13-5,-9);cx.lineTo(q*13,-17);cx.lineTo(q*13+5,-9);cx.fill()}
  cx.save();cx.translate(40,1);cx.rotate(open);cx.fillStyle='#8fd05a';cx.beginPath();cx.moveTo(0,-1);cx.lineTo(44,1);cx.lineTo(44,7);cx.lineTo(0,8);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';for(let q=0;q<4;q++){cx.beginPath();cx.moveTo(8+q*10,1);cx.lineTo(11+q*10,-5);cx.lineTo(14+q*10,1);cx.fill()}cx.restore();
  cx.save();cx.translate(40,-2);cx.rotate(-open);cx.fillStyle='#3fb44a';cx.beginPath();cx.moveTo(0,-8);cx.lineTo(44,-5);cx.lineTo(44,0);cx.lineTo(0,3);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';for(let q=0;q<4;q++){cx.beginPath();cx.moveTo(8+q*10,0);cx.lineTo(11+q*10,6);cx.lineTo(14+q*10,0);cx.fill()}cx.restore();
  E(34,-12,6,6,'#fff3a0');cx.fillStyle=att?'#c0102a':'#111';cx.fillRect(35,-14,3,6);cx.restore();
  if(att&&k>=10){cx.fillStyle='rgba(255,255,255,.85)';for(let q=0;q<7;q++){const a=q*.9+k*.1,r=10+((k-8)*3+q*5)%34;cx.beginPath();cx.arc(ox+Math.cos(a)*r*1.4,436-Math.abs(Math.sin(a))*r*.9,3.5,0,7);cx.fill()}}}
function jrTick(){
  if(lvl!==JR||!R){jrC.on=0;return}
  if(jrC.on){const k=fr-jrC.f0;if(st==='play'&&k<32)R.parts.forEach(q=>Matter.Body.setVelocity(q,{x:q.velocity.x*.8,y:Math.min(q.velocity.y,1.5)}));
    if(k>=32&&st==='play')fallLoss('🐊 O jacaré te pegou!');if(k>70)jrC.on=0;return}
  if(st!=='play'||(raceSt!=='go'&&raceSt!=='count'))return;const p=R.t.position;if(p.y<462)return;
  const L=LV[JR];let bi=-1,bd=1e9;L.p.forEach((a,i)=>{const b=L.p[i+1];if(!b)return;const gx=a[0]+a[2],gw=b[0]-gx;if(gw<30)return;const d=p.x<gx?gx-p.x:p.x>gx+gw?p.x-gx-gw:0;if(d<bd){bd=d;bi=i}});
  if(bi<0||bd>200)return;jrC={on:1,f0:fr,gi:bi,tx:p.x}}

function jrPir(i,gx,gw){const ph=(fr*.012+i*.37)%1;if(ph>=.3)return null;const u=ph/.3;return{x:gx+gw*(.25+.5*hs(i*3))+(u-.5)*70,y:436-Math.sin(u*Math.PI)*105,a:(u-.5)*-2.2}}
function jrFrog(f,k){const w=.5+.5*Math.sin(fr*.012+k*1.7),dx=Math.cos(fr*.012+k*1.7)>=0?1:-1,x=f[0]+(f[1]-f[0])*w,hop=Math.abs(Math.sin(fr*.06+k))*28;return{x,y:400-16-hop,d:dx,dead:fr<f[2]}}
function jrHit(){if(st!=='play'||inv>fr)return;const p=R.t.position,L=LV[JR];jrArm(p);
  (L.mk||[]).forEach(m=>{if(m.corpo&&m.corpo.plugin.dead)return;const [mx0,ln,ph]=m,a=Math.sin(fr*.035+ph)*.45,mx=mx0+Math.sin(a)*ln,my=-110+Math.cos(a)*ln+10;if(Math.hypot(p.x-mx,p.y-my)<36){const h=hearts;hurt('🐒 Um macaco te acertou!',1);if(hearts<h)m.atk=fr}});
  (L.gp||[]).forEach(g=>{const q=jrPir(g.i,g.gx,g.gw);if(q&&Math.hypot(p.x-q.x,p.y-q.y)<32)hurt('🐟 Uma piranha te mordeu!',1)});
  (L.fg||[]).forEach((f,k)=>{const q=jrFrog(f,k);if(q.dead)return;if(Math.hypot(p.x-q.x,p.y-q.y)<34){if(R.t.velocity.y>1&&p.y<q.y-10){f[2]=fr+500;Matter.Body.setVelocity(R.t,{x:R.t.velocity.x,y:-9})}else hurt('🐸 Um sapo te acertou!',1)}})}
{const _sj=shortTick;shortTick=function(now){_sj(now);try{if(R&&lvl===JR&&(raceSt==='go'))jrHit()}catch(e){}}}
{const _dj=drawGhosts;drawGhosts=function(ink){_dj(ink);if(lvl===JR&&(raceSt==='count'||raceSt==='go'))jrDraw(ink)}}

// mapa 2: água, fuga do jacaré e caverna submersa
let jrAt=null,jrW=null,jrE=null,jrCv=null,jrUp=0;
const jrMove=(x,y)=>{const dx=x-R.t.position.x,dy=y-R.t.position.y;R.parts.forEach(q=>{Matter.Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy});Matter.Body.setVelocity(q,{x:0,y:0})})};
const jrInCave=p=>jrCv&&p.x>jrCv.x0&&p.x<jrCv.x1&&p.y>560;
const jrVel=(vx,vy)=>R.parts.forEach(q=>Matter.Body.setVelocity(q,{x:vx===null?q.velocity.x:vx,y:vy}));
const jrBoia=()=>jrVel(null,Math.max(-4,Math.min(1.5,(466-R.t.position.y)*.08-.33)));
// atalho por cima das árvores: flor-mola no tronco 6 e galhos até o tronco 11
let jrTr=null;
function jrTree(){
  jrTr=null;const P=LV[JR].p,a=P[6],b=P[11];if(!a||!b)return;
  const fx=a[0]+70,y=120,x0=fx+70,x1=b[0]+b[2]/2,n=Math.max(2,Math.ceil((x1-x0+90)/270)),w=(x1-x0-(n-1)*90)/n,br=[];
  for(let i=0;i<n;i++){const bx=x0+i*(w+90);br.push([bx,y,w]);const q=Matter.Bodies.rectangle(bx+w/2,y+11,w,22,{isStatic:true,friction:.8});q.label='rock';q.plugin={};Matter.Composite.add(world,q)}
  // obstáculos: cobra, coco e vespa, alternados (o primeiro e o último galho ficam livres)
  const ob=br.slice(1,-1).map(([bx,by,bw],i)=>({t:['cobra','coco','vespa'][i%3],x:i%3===2?bx-45:bx+bw/2,y:by,w:bw,f:i*47}));
  jrTr={fx,br,x0,y,ob};
}
// posição de cada obstáculo no quadro atual
function jrObPos(o){
  if(o.t==='cobra')return{x:o.x+Math.sin((fr+o.f)*.025)*(o.w/2-30),y:o.y-9};
  if(o.t==='vespa')return{x:o.x,y:o.y-55+Math.sin((fr+o.f)*.045)*75};
  const k=(fr+o.f)%150;return{x:o.x,y:k<100?-90:-90+Math.pow((k-100)/49,2)*(o.y+80),aviso:k>60&&k<100}}
function jrTreeHit(p){
  if(!jrTr||p.y>150)return;
  for(const o of jrTr.ob){const q=jrObPos(o),dx=Math.abs(p.x-q.x),dy=Math.abs(p.y-q.y);
    if(o.t==='cobra'?dx<24&&p.y>q.y-48&&p.y<q.y+20:dx<26&&dy<32){
      const h=hearts;hurt(o.t==='cobra'?'🐍 A cobra te picou!':o.t==='coco'?'🥥 Um coco caiu em você!':'🐝 A vespa te ferroou!',1);if(hearts<h)o.atk=fr;return}}}
function jrTreeDraw(ink){
  if(!jrTr)return;const {fx,br,y}=jrTr;cx.save();cx.strokeStyle=ink;cx.lineWidth=3;cx.textAlign='center';
  const E=(x,yy,rx,ry,c)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,yy,rx,ry,0,0,7);cx.fill();cx.stroke()};
  br.forEach(([x,yy,w])=>{cx.fillStyle='rgba(50,34,18,.55)';cx.fillRect(x+w/2-12,yy+22,24,416-yy);
    for(let k=20;k<w;k+=60)E(x+k,yy+30,34,16,'#394c24');
    cx.fillStyle='#5a3f26';cx.fillRect(x,yy,w,22);cx.strokeRect(x,yy,w,22);
    for(let k=14;k<w;k+=36)E(x+k,yy,18,6,'#667f2e')});
  jrTr.ob.forEach(o=>{const q=jrObPos(o);
    if(o.t==='cobra'){const desenha=()=>{const d=Math.cos((fr+o.f)*.025)>=0?1:-1;for(let k=4;k>0;k--)E(q.x-d*k*9,q.y+2+Math.sin(fr*.2+k)*3,8,6,k%2?'#d9d13a':'#3f9a2a');
      E(q.x,q.y-3,11,8,'#3f9a2a');cx.fillStyle='#c0102a';cx.fillRect(q.x+d*3-1,q.y-7,3,4);cx.fillRect(q.x+d*10,q.y-2,d*9,2)};if(jrBravo(o))jrMau(ink,q.x,q.y-22,desenha);else desenha()}
    else if(o.t==='vespa'){E(q.x-6,q.y-12,9,5,'#e8fbff');E(q.x+6,q.y-12,9,5,'#e8fbff');E(q.x,q.y,15,11,'#ffd23f');cx.fillStyle='#1a0e15';cx.fillRect(q.x-4,q.y-10,4,20);cx.fillRect(q.x+5,q.y-9,4,18);cx.fillRect(q.x-12,q.y-4,3,4)}
    else{if(q.aviso){cx.fillStyle='#ff4d5e';cx.font='900 30px "Trebuchet MS",sans-serif';cx.fillText('!',o.x,o.y-100);cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(o.x,o.y,18,4,0,0,7);cx.fill()}
      if(q.y>-80){E(q.x,q.y,13,14,'#7a4a22');E(q.x-4,q.y-4,3,3,'#b7864a')}}});
  const by=Math.sin(fr*.12)*3;for(let k=0;k<6;k++)E(fx+Math.cos(k*1.05)*24,392+by+Math.sin(k*1.05)*6,15,8,'#ff5fa2');E(fx,390+by,18,9,'#ffd23f');
  cx.font='900 16px "Trebuchet MS",sans-serif';cx.lineWidth=4;cx.fillStyle='#fff';cx.strokeText('🌳 ATALHO: PULE na flor',fx,300);cx.fillText('🌳 ATALHO: PULE na flor',fx,300);cx.restore()}
function jrCave(){
  jrTree();jrAt=jrW=jrE=jrCv=null;const L=LV[JR],g=(L.gp||[]).find(q=>q.gw===640)||(L.gp||[])[0];if(!g)return;
  L.p.forEach((a,i)=>{const b=L.p[i+1];if(!b)return;const gx=a[0]+a[2];if(b[0]-gx>=30)pools.push({x:gx,y:436,w:b[0]-gx,h:110})});
  const x0=g.gx,x1=g.gx+g.gw;jrCv={x0,x1,out:x1-90,chest:x0+110};
  const add=(x,y,w,h)=>{const b=Matter.Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Matter.Composite.add(world,b)};
  add(x0,800,g.gw,30);add(x0,590,22,210);add(x1-22,590,22,210);
  const key='100:caverna',c=Matter.Bodies.rectangle(jrCv.chest,784,40,32,{isStatic:true,isSensor:true});c.label='chest';c.plugin={open:cdone.has(key)?1:0,key,tr:1};Matter.Composite.add(world,c);jrCv.c=c;
}
// salto para fora da água (ou da caverna) até o tronco em x=tx
function jrLeap(tx,py,snd){const p=R.t.position;jrE={k:0,x:p.x,y:p.y,tx,top:py-120,n:Math.max(20,Math.round(Math.abs(tx-p.x)/9))};jrW=null;jrC={on:0};inv=fr+120;SFX.play(snd||'splash')}
Matter.Events.on(engine,'afterUpdate',()=>{
  if(lvl!==JR||!R){jrAt=jrW=jrE=null;return}
  const p=R.t.position,jump=!!(puloTecla()),press=jump&&!jrUp;jrUp=jump;
  
  // ataque: o jacaré sobe, abre a boca e a vida é perdida na hora da mordida
  if(jrAt){++jrAt.k;jrBoia();jrVel(0,R.t.velocity.y);ground=-99;air=70;
    if(jrAt.k===36){SFX.play('hurt');fallLoss('🐊 O jacaré te mordeu!')}
    return}
  if(st!=='play'){jrE=null;if(p.y>450&&!jrInCave(p))jrBoia();return}
  if(jrE){const e=jrE,k=++e.k,u=Math.min(1,k/26);ground=-99;
    const nx=k<=26?e.x:e.x+(e.tx-e.x)*Math.min(1,(k-26)/e.n),ny=k<=26?e.y+(e.top-e.y)*Math.sin(u*Math.PI/2):e.top;
    jrVel(nx-p.x,ny-p.y);if(k-26>=e.n){jrE=null;jrVel(0,0)}
    return}
  if(jrTr&&press&&!jrW&&Math.abs(p.x-jrTr.fx)<40&&p.y>320&&p.y<385){jrLeap(jrTr.x0+50,jrTr.y,'kang');tm='🌳 Atalho por cima das árvores!';tt=150;return}
  jrTreeHit(p);if(st!=='play')return;
  if(jrInCave(p)){jrW=null;
    if(p.y>720&&Math.abs(p.x-jrCv.out)<34){jrLeap(jrCv.x1+80,400);tm='💨 O gêiser te jogou para fora!';tt=150}
    return}
  if(!jrW){if(p.y<=462)return;
    const P=LV[JR].p;let bi=-1,bd=1e9;
    P.forEach((a,i)=>{const b=P[i+1];if(!b)return;const gx=a[0]+a[2],d=Math.max(gx-p.x,p.x-b[0],0);if(b[0]-gx>=30&&d<bd){bd=d;bi=i}});
    if(bi<0)return;jrW={t:0,n:0,gi:bi};jrC={on:1,f0:fr,gi:bi,tx:p.x};SFX.play('splash')}
  const w=jrW,a=LV[JR].p[w.gi],b=LV[JR].p[w.gi+1],gx=a[0]+a[2];
  w.t++;ground=-99;
  air=70;jrBoia();
  if(press)w.n++;
  const edge=p.x-gx<45||b[0]-p.x<45; // encostou no tronco: um pulo basta
  jrC.tx=p.x;jrC.f0=fr-Math.floor(14*Math.min(1,w.t/420));
  if(jrCv&&gx===jrCv.x0&&(keys.ArrowDown||keys.KeyS||btn.d)){jrW=null;jrC={on:0};jrMove(Math.max(jrCv.x0+200,Math.min(jrCv.x1-200,p.x)),720);tm='🤿 Você mergulhou até a caverna!';tt=150;return}
  if(w.n>=3||(press&&edge)){const left=p.x-gx<b[0]-p.x;jrLeap(left?gx-60:b[0]+60,left?a[1]:b[1]);tm='🐊 Você escapou do jacaré!';tt=150;return}
  if(w.t>=420){jrW=null;jrC={on:0};jrAt={k:0,x:p.x,y:p.y};SFX.play('splash')}
});
// animação do ataque (desenhada por cima do boneco)
function jrBite(ink){
  if(!jrAt||lvl!==JR)return;
  const k=jrAt.k,rise=Math.min(1,k/20),open=k<12?.15:k<32?Math.min(.85,.15+(k-12)*.07):Math.max(.04,.85-(k-32)*.21),
    shake=k>36&&k<60?Math.sin(k*2.2)*6:0,x=jrAt.x-75+shake,y=jrAt.y+150*Math.pow(1-rise,2);
  cx.save();cx.lineJoin='round';cx.strokeStyle=ink;cx.lineWidth=3;
  cx.save();cx.translate(x,y);
  cx.fillStyle='#2f9a3a';cx.beginPath();cx.ellipse(-48,6,62,27,-.15,0,7);cx.fill();cx.stroke();
  cx.beginPath();cx.moveTo(-98,0);cx.quadraticCurveTo(-140,10+Math.sin(k*.5)*18,-168,-14+Math.sin(k*.5)*24);cx.quadraticCurveTo(-135,32,-96,24);cx.fill();cx.stroke();
  [[-1,'#3fb44a'],[1,'#8fd05a']].forEach(([s,col])=>{cx.save();cx.rotate(s*open);
    cx.fillStyle='#fff';for(let q=0;q<6;q++){cx.beginPath();cx.moveTo(30+q*15,s*3);cx.lineTo(36+q*15,-s*11);cx.lineTo(42+q*15,s*3);cx.fill();cx.stroke()}
    cx.fillStyle=col;cx.beginPath();cx.moveTo(-4,s*2);cx.lineTo(124,s*2);cx.quadraticCurveTo(138,s*11,120,s*18);cx.lineTo(-4,s*26);cx.closePath();cx.fill();cx.stroke();cx.restore()});
  cx.fillStyle='#fff3a0';cx.beginPath();cx.arc(8,-30-open*14,11,0,7);cx.fill();cx.stroke();cx.fillStyle='#c0102a';cx.fillRect(6,-37-open*14,5,14);
  cx.restore();
  if(k<56){cx.fillStyle='rgba(170,190,100,.9)';for(let q=0;q<16;q++){const t=(k+q*3)%34,dx=(q-7.5)*(4+t*.35);cx.beginPath();cx.arc(jrAt.x+dx,440-t*(5-q%3)+t*t*.16,3+q%3,0,7);cx.fill()}}
  if(k>=36){cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#1a0e15';cx.font='900 34px "Trebuchet MS",sans-serif';cx.fillStyle='#ffd23f';cx.strokeText('NHAC!',jrAt.x,jrAt.y-75);cx.fillText('NHAC!',jrAt.x,jrAt.y-75);
    cx.fillStyle='#ff4d5e';const ty=jrAt.y-112-(k-36)*.8;cx.strokeText('-1 ❤️',jrAt.x,ty);cx.fillText('-1 ❤️',jrAt.x,ty)}
  cx.restore()}
// desenho da caverna e do aviso de fuga
function jrCaveDraw(){
  if(!jrCv||!R)return;const {x0,x1,out,chest,c}=jrCv,W0=x1-x0;cx.save();cx.textAlign='center';cx.font='900 18px "Trebuchet MS",sans-serif';
  cx.fillStyle='#2b1a2e';cx.fillRect(x0,560,W0,240);
  cx.fillStyle='#5a3a28';cx.fillRect(x0,800,W0,120);cx.fillRect(x0,590,22,210);cx.fillRect(x1-22,590,22,210);
  for(let k=0;k<W0/48;k++){cx.beginPath();cx.moveTo(x0+k*48,560);cx.lineTo(x0+k*48+24,585+(k%3)*14);cx.lineTo(x0+k*48+48,560);cx.fill()}
  [[190,'#4ff0ff'],[320,'#ff7ad9'],[450,'#b6ff5a']].forEach(([d,col],i)=>{cx.globalAlpha=.75+Math.sin(fr*.08+i)*.25;cx.fillStyle=col;cx.beginPath();cx.moveTo(x0+d-10,800);cx.lineTo(x0+d,770-i*5);cx.lineTo(x0+d+10,800);cx.fill()});cx.globalAlpha=1;
  const open=c.plugin.open;cx.fillStyle='#2a5f9e';cx.fillRect(chest-20,778,40,22);cx.fillStyle=open?'#ffe680':'#3f7fc4';cx.fillRect(chest-22,open?762:768,44,open?7:12);
  cx.fillStyle='rgba(190,245,255,.8)';for(let k=0;k<9;k++){const h=(fr*3+k*24)%200;cx.beginPath();cx.arc(out+Math.sin(k*2+fr*.1)*14,798-h,3+k%3,0,7);cx.fill()}
  cx.fillStyle='#fff';cx.fillText('SAÍDA ⬆',out,700);cx.fillText('CAVERNA ▼ (mergulhe)',x0+W0/2,540);
  if(jrW){const p=R.t.position;cx.fillStyle='#fff';cx.strokeStyle='#1a0e15';cx.lineWidth=4;const m='◀ ▶ NADE até o tronco e PULE! '+jrW.n+'/5';cx.strokeText(m,p.x,p.y-95);cx.fillText(m,p.x,p.y-95);
    cx.fillStyle='#e0334c';cx.fillRect(p.x-40,p.y-85,80*Math.max(0,1-jrW.t/300),8)}
  cx.restore()}


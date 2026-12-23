// OBRA DO CAMBALEIO — mapa 101, inspirado nas três fases JSON enviadas.
// Os JSONs servem como referência visual/de composição; a geometria é adaptada ao motor Cambaleio.
const OBRA=101;
THEMES[9]={n:'Obra do Cambaleio',sun:'#ffe0a0',fx:'poeira',v:{'--sky':'#82b6d1','--sky2':'#e7d4a4','--sea':'#8b9b9e','--deep':'#66777b','--ground':'#766047','--strip':'#d9a441'}};
WK[9]=['besouro','escorpiao'];FL[9]=['bird','vespa'];
function buildObra(){
 const M={th:9,mk:[],fg:[],gp:[]};
 ['p','lv','it','sp','cr','sw','cs','cl','ro','lb','wt','lev','gt','sg','pr','bd','ch','tn','hl','lg','cu','bu','ht','cb','rk','ms','co','fi'].forEach(k=>M[k]=[]);
 let x=0;
 const P=(w,y=400)=>{M.p.push([x,y,w]);x+=w},J=w=>{x+=w},C=(a,b,y,n=5,h=42)=>{for(let i=0;i<n;i++){let t=i/(n-1);M.co.push([a+(b-a)*t,y-Math.sin(t*Math.PI)*h])}},
 wall=(at,heights,step=34)=>heights.forEach((h,i)=>M.rk.push([at+i*step,400-h,step,h+18])),
 beam=(at,y,w=150,h=24)=>M.rk.push([at,y,w,h]);
 // FASE 1 — FUNDAÇÃO: escavação, valas, andaimes e transporte de materiais.
 P(430);C(110,390,340,6,48);M.ch.push([330,400,0]);
 J(100);P(330);wall(x-270,[35,65,95,65,35],30);M.co.push([x-250,300],[x-210,270],[x-170,300]);
 J(120);{const gap=390;M.ms.push([x+gap/2,400,170,78,0,.017]);x+=gap}P(390);M.sg.push([x-390+70,400]);M.ht.push([x-390+260,320]);
 // vala funda com plataformas de concreto e barras de aço
 J(65);for(let i=0;i<4;i++){M.cb.push([x,400,92]);x+=142}P(390);M.rk.push([x-390+120,270,34,130],[x-390+220,230,34,170]);M.cr.push([x-390+310,378]);
 J(90);P(440,300);beam(x-440+90,260,220,22);M.co.push([x-440+120,230],[x-440+165,230],[x-440+210,230]);M.bd.push([x-440+300,180,120,22,.018,0]);
 J(130);P(470);M.sp.push([x-470+250,400],[x-470+350,400]);M.sw.push([x-470+160,320,0,52,.03]);
 // FASE 2 — ESTRUTURA: vigas, guindastes, andaimes e plataformas móveis.
 J(130);P(440);wall(x-440+90,[40,80,120,80,40],34);M.ch.push([x-440+250,280,1]);
 {const gap=360;M.ro.push([x+gap/2,105,150]);x+=gap}P(420);M.co.push([x-420+80,350],[x-420+120,350],[x-420+160,350]);M.cr.push([x-420+280,378]);
 J(100);P(520,330);beam(x-520+70,280,360,24);M.sw.push([x-520+260,240,70,0,.026]);M.ht.push([x-520+410,260]);
 J(150);{const gap=440;M.ms.push([x+140,400,145,75,0,.018],[x+330,400,145,75,0,.02]);x+=gap}P(430);M.sg.push([x-430+100,400]);M.rk.push([x-430+250,220,38,180]);M.co.push([x-430+270,180]);
 // corredor de andaimes com serras e blocos alternados
 J(80);for(let i=0;i<4;i++){P(230+i*12);if(i===0||i===2)M.sw.push([x-120,320,0,48,.03+i*.002]);if(i===1)M.sp.push([x-130,400]);if(i===3)wall(x-210,[45,80,45],30);J(75)}P(360);M.ch.push([x-360+180,400,1]);
 // FASE 3 — ACABAMENTO: cobertura, fachadas, elevadores de carga e chegada.
 J(110);P(460);M.fg.push([x-460+170,x-460+330,0]);M.sp.push([x-460+390,400]);M.co.push([x-460+190,340],[x-460+240,340],[x-460+290,340]);
 J(120);{const gap=380;M.cb.push([x+30,400,105],[x+180,400,105]);x+=gap}P(420);M.bd.push([x-420+200,280,150,24,.022,1]);M.ht.push([x-420+320,340]);
 J(100);P(520,270);beam(x-520+80,230,340,24);M.cr.push([x-520+400,248]);M.sw.push([x-520+270,190,55,0,.025]);M.co.push([x-520+120,200],[x-520+170,200],[x-520+220,200]);
 J(130);P(440);wall(x-440+150,[40,75,110,75,40],32);M.tn.push([x-440+300,378]);M.ch.push([x-440+390,400,1]);
 J(120);P(620);M.fg.push([x-620+210,x-620+390,0]);M.co.push([x-620+220,350],[x-620+270,350],[x-620+320,350],[x-620+370,350]);
 M.p.forEach((a,i)=>{const b=M.p[i+1];if(!b)return;const gx=a[0]+a[2],gw=b[0]-gx;if(gw>=250)M.gp.push({i,gx,gw})});
 M.g=[x-75,400];M.lt=760;return M;
}
const _obraLoad=load;
load=function(n){if(n===OBRA&&!LV[OBRA])LV[OBRA]=buildObra();_obraLoad(n);if(n===OBRA){tm='🏗️ OBRA DO CAMBALEIO: atravesse os três setores!';tt=240}};
// Cenário de fundo em três setores: fundação, estrutura e acabamento.
function drawObraScene(){
 if(lvl!==OBRA||!R)return;
 const cam=Math.max(0,R.t.position.x-W/S*.35),off=H/S>560?(H/S-560)*.5:0;
 cx.save();cx.setTransform(DPR*S,0,0,DPR*S,-cam*DPR*S,(off+100-camY)*DPR*S);
 const line=(x1,y1,x2,y2,col,w=5)=>{cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()};
 const box=(x,y,w,h,col)=>{cx.fillStyle=col;cx.fillRect(x,y,w,h);cx.strokeStyle='#493a2b';cx.lineWidth=3;cx.strokeRect(x,y,w,h)};
 const setores=[250,4250,8300];
 for(let i=0;i<3;i++){
  const base=setores[i],near=R.t.position.x;
  if(base<near-1100||base>near+W/S+700)continue;
  // placas de setor
  cx.fillStyle='rgba(40,35,28,.78)';cx.fillRect(base,95,410,54);cx.strokeStyle='#f2c15a';cx.lineWidth=4;cx.strokeRect(base,95,410,54);
  cx.fillStyle='#fff4d5';cx.font='900 25px Trebuchet MS, sans-serif';cx.textAlign='center';cx.fillText(['01 • FUNDAÇÃO','02 • ESTRUTURA','03 • ACABAMENTO'][i],base+205,131);
  // grua alta, contrapeso e cabo
  const gx=base+650;line(gx,370,gx,145,'#e6a72d',15);line(gx-90,160,gx+340,160,'#e6a72d',12);line(gx-70,160,gx,370,'#8d6327',5);line(gx+330,160,gx,370,'#8d6327',5);line(gx+235,160,gx+235,270,'#51483c',4);box(gx+205,270,60,48,'#b97837');
  for(let k=0;k<5;k++){const sx=base+1050+k*110;line(sx,310,sx,205,'#8b6744',8);line(sx+58,310,sx+58,205,'#8b6744',8);line(sx,220,sx+58,220,'#c18b50',6);line(sx,265,sx+58,265,'#c18b50',6);line(sx,310,sx+58,310,'#c18b50',6)}
  // pilhas de tijolos, sacos e cones
  for(let k=0;k<4;k++){box(base+1500+k*48,305-(k%2)*18,42,28,k%2?'#b75e42':'#c8794c');}
  for(let k=0;k<4;k++){cx.fillStyle='#e6a72d';cx.beginPath();cx.moveTo(base+1800+k*55,320);cx.lineTo(base+1820+k*55,275);cx.lineTo(base+1840+k*55,320);cx.closePath();cx.fill();cx.strokeStyle='#493a2b';cx.lineWidth=3;cx.stroke();line(base+1810+k*55,305,base+1830+k*55,305,'#fff1c9',5)}
 }
 cx.restore();
}
const _obraDraw=draw;
draw=function(){_obraDraw();drawObraScene()};
// Fachada temática do portal no lobby.
function fachadaObra(px,ink){
 const p=pincel(px,ink);
 p.box(-82,245,164,145,'#d7b47a',5);p.box(-66,260,132,130,'#a87543',4);
 [-54,-18,18,54].forEach(x=>p.box(x-5,270,10,120,'#e9c58a',2));
 p.poly([[-100,250],[-72,205],[72,205],[100,250]],'#e0a52f');
 p.linha(-100,250,100,250,'#513a27',8);
 p.box(-26,294,52,96,'#4a3424',5);p.box(-72,224,144,18,'#f4d58e',3);
 p.linha(-58,220,-58,180,'#55432d',4);p.linha(-58,180,58,180,'#55432d',4);p.linha(58,180,58,220,'#55432d',4);
 p.box(-48,184,96,24,'#f3c04e',3);
}
function frenteObra(px,ink){
 const p=pincel(px,ink);
 p.box(-82,384,164,14,'#e0a52f',3);
 [-62,-32,0,32,62].forEach(x=>p.linha(x,380,x,350,'#f4d58e',4));
 p.box(-42,245,84,32,'#f6c94f',4);cx.save();cx.fillStyle='#493a2b';cx.font='900 19px Trebuchet MS, sans-serif';cx.textAlign='center';cx.fillText('OBRA',px,268);cx.restore();
 p.el(-56,300,8,8,'#f7e6b2');p.el(56,300,8,8,'#f7e6b2');
}

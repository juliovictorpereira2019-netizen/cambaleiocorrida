
const {Engine,Bodies,Body,Composite,Constraint,Events}=Matter;
const cv=document.getElementById('c');let cx=cv.getContext('2d');
const engine=Engine.create();engine.gravity.y=1;
const world=engine.world;
let W,H,S,DPR;
function fit(){DPR=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;S=Math.min(H/560,W/420*1.2)}
addEventListener('resize',fit);fit();

// p: plataformas [x,y,largura]; sp: espinhos [x,y]; cr: caixas [x,y]; sw: serras [x,y,ampX,ampY,velocidade]; g: bandeira [x,y]
const LV=[];
// bichos por tema: WK andam no chão (pisáveis), HG pendurados em fio, FL voadores
const WK={0:['goomba','besouro'],1:['escorpiao','cobra'],2:['pinguim','lobo'],3:['cobra','besouro'],4:['caranguejo','escorpiao']},HG=[0,1,3],FL={0:['bird','vespa'],1:['bird'],2:['bird'],3:['morcego'],4:['vespa','morcego']},
SP={lobo:1.5,cobra:1.1,caranguejo:.7,pinguim:.8,besouro:.7,escorpiao:.9},
COL={besouro:'#d94a4a',escorpiao:'#8a3f1c',cobra:'#7aa83a',pinguim:'#1f2a3a',lobo:'#8a8f9a',caranguejo:'#e0553a',morcego:'#6a5a8a',vespa:'#ffd23f'},
NM={goomba:'Um Goomba te pegou!',bird:'Pá! Uma ave te acertou.',aranha:'Uma aranha te picou!',besouro:'Um besouro te mordeu!',escorpiao:'Um escorpião te picou!',cobra:'Uma cobra te mordeu!',pinguim:'Um pinguim te bicou!',lobo:'Um lobo te mordeu!',caranguejo:'Um caranguejo te beliscou!',morcego:'Um morcego te mordeu!',vespa:'Uma vespa te ferroou!'};
function gen(n){
 let a=n*7919+13;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const ri=(lo,hi)=>lo+Math.floor(rnd()*(hi-lo+1)),v=()=>Math.min(.07,.034+n*.003+rnd()*.008);
 const L={p:[[0,400,320]],lv:[],it:[],sp:[],cr:[],sw:[],cs:[],cl:[],ro:[],lb:[],wt:[],lev:[],gt:[],sg:[],pr:[],bd:[],ch:[],tn:[],hl:[],lg:[],cu:[],bu:[],ht:[],cb:[],rk:[],ms:[],co:[],fi:[]};L.th=n?ri(0,4):0;
 // mola + item flutuando no alto: precisa correr para o lado e pular na mola para pegar
 const bonus=(sx,yy,k)=>{L.sg.push([sx,yy]);L.it.push([sx+60,yy-250,k])};
 let x=320,y=400,lava=false,snork=false,dived=false;const N=Math.min(14,5+n);
 for(let i=0;i<N;i++){
  if(y<400){x+=ri(90,150);y=400;const w=ri(260,340);L.p.push([x,y,w]);x+=w;continue}
  const o=['gap','spike','saw','stones','bridge','box'];if(n>=1)o.push('chain','climb','rope','dive','crumble','bounce','wind');if(n>=2)o.push('lava','hchain');
  let t=o[ri(0,o.length-1)];
  if(n>=1&&!dived&&i>=2)t='dive';else if(n>=2&&!lava&&i>=4)t='lava';
  if(t==='climb'){const w=ri(400,460);y=230;L.p.push([x,y,w]);L.cl.push([x,y,170]);L.cs.push([x+250,200,90,0,v(),0]);x+=w;continue}
  if(t==='bridge'){x+=ri(90,100);const w1=ri(300,340),gw=ri(300,360);L.p.push([x,400,w1]);L.lb.push([x+w1-70,400,x+w1,gw,400]);x+=w1+gw;const w=ri(260,320);L.p.push([x,400,w]);x+=w;continue}
  if(t==='box'){x+=ri(90,100);const w1=ri(440,500);L.p.push([x,400,w1]);L.cr.push([x+130,378]);L.rk.push([x+w1-160,235,70,265]);x+=w1;continue}
  if(t==='rope'){const gp=ri(300,360);L.ro.push([x+gp/2,110,150]);x+=gp;const w=ri(260,320);L.p.push([x,y,w]);x+=w;continue}
  if(t==='lava'){if(!lava){lava=true;const pw=560;L.p.push([x,y,pw]);bonus(x+130,y,'boots');x+=pw}const lw=ri(260,360);L.lv.push([x,y,lw]);x+=lw;const w=ri(240,300);L.p.push([x,y,w]);x+=w;continue}
  if(t==='dive'){dived=true;if(!snork){snork=true;const pw=560;L.p.push([x,y,pw]);bonus(x+130,y,'snorkel');x+=pw}
   const nl=n>=5?5:n>=2?4:3,d=ri(300,340),ww=ri(1050,1200)+(nl-3)*130,gi=L.gt.length,fl=y+d;L.wt.push([x,y,ww,d]);
   L.lt=Math.max(L.lt||0,Math.round(ww*.7/2.2)+300);
   const lxs=[];for(let k=0;k<nl;k++){const lx=x+ww*(.15+.7*k/(nl-1)),vr=ri(0,n>=2?5:3);let ly=fl;
    if(vr===1){ly=fl+90;L.hl.push([lx-45,fl,90,90])}else if(vr===2){ly=fl-110;L.lg.push([lx-50,ly,100])}else if(vr===3){L.sp.push([lx-50,ly],[lx+50,ly])}else if(vr===4){L.sw.push([lx,ly-55,60,25,v()])}else if(vr===5){ly=fl-170;L.lg.push([lx-50,ly,100]);L.sw.push([lx,ly-70,0,40,v()])}
    lxs.push(lx);L.lev.push([lx,ly,gi])}
   for(let k=0;k<nl-1;k++){const m=(lxs[k]+lxs[k+1])/2,q=ri(0,4),dr=rnd()<.5?-1:1;
    if(q===0){L.rk.push([m-74,fl-150,28,150],[m-14,y+25,28,170],[m+46,fl-150,28,150])}
    else if(q===1){[-52,0,52].forEach((o,i)=>L.sw.push([m+o,y+d/2,0,80,v()+i*.008]))}
    else if(q===2){for(let i=0;i<2;i++)L.fi.push([m,y+80+i*90,m-150,m+150,y+30,fl-20])}
    else if(q===3){L.cu.push([m-70,y+30,140,d-60,.3*dr,0]);L.sp.push([m-45,fl],[m+45,fl])}
    else{L.rk.push([m-80,fl-190,28,190],[m-80,fl-200,150,28]);L.sp.push([m+10,fl])}
    L.bu.push([m,y+d*.3])}
   [x+55,x+ww-55].forEach((px,j)=>L.ch.push([px,fl,j&&hs(px*.21+n)>.5?1:0]));
   x+=ww;const w=ri(380,440);L.p.push([x,y,w]);L.gt.push([x+120,y]);x+=w;continue}
  if(t==='stones'){x+=ri(90,100);const kk=ri(0,4);
   if(kk===0){const ns=ri(5,7);for(let k=0;k<ns;k++){const sy=400-ri(0,100),sw=ri(80,110);L.rk.push([x,sy,sw,120]);x+=sw+ri(90,125)}x-=60}
   else if(kk===1){const ns=ri(3,4);for(let k=0;k<ns;k++){const sw=ri(90,110);L.rk.push([x,400,sw,120]);x+=sw;const mw=ri(90,110),ax=ri(50,90);L.ms.push([x+ax+mw/2+25,400-ri(0,40),mw,ax,0,.018+rnd()*.012]);x+=2*ax+mw+50}L.rk.push([x,400,100,120]);x+=100}
   else if(kk===2){const nc=ri(5,7);for(let k=0;k<nc;k++){const cw=ri(70,90),cy=400-ri(0,40);L.cb.push([x,cy,cw,1]);x+=cw+ri(45,70)}}
   else if(kk===3){[70,140,210,140,70].forEach((h,k)=>{L.rk.push([x,400-h,70,h+100]);if(k===2)L.ch.push([x+35,400-h,1]);x+=70})}
   else{const ni=ri(3,4);for(let k=0;k<ni;k++){const sw=ri(110,140),sy=400-ri(0,60);L.rk.push([x,sy,sw,110]);const gw=ri(120,150);if(k===ni-1)L.ch.push([x+sw/2,sy]);else L.sw.push([x+sw+gw/2,sy-50,0,50,v()]);x+=sw+(k<ni-1?gw:0)}}
   const w=ri(260,320);L.p.push([x,400,w]);x+=w;continue}
  if(t==='crumble'){x+=ri(90,100);const nc=ri(3,4);for(let k=0;k<nc;k++){const cw=ri(80,100);L.cb.push([x,400,cw]);x+=cw+ri(30,60)}x+=ri(30,50);const w=ri(260,320);L.p.push([x,400,w]);x+=w;continue}
  if(t==='bounce'){x+=ri(90,110);const w1=ri(300,340);L.p.push([x,400,w1]);L.sg.push([x+w1-60,400]);x+=w1+ri(120,160);y=250;const w2=ri(280,340);L.p.push([x,y,w2]);x+=w2;continue}
  if(t==='wind'){x+=ri(90,100);const w1=ri(260,300);L.p.push([x,400,w1]);x+=w1;const gp=ri(150,190);L.cu.push([x-60,150,gp+120,300,(rnd()<.5?-1:1)*.05,0,1]);x+=gp;const w=ri(260,320);L.p.push([x,400,w]);x+=w;continue}
  x+=ri(90,100+Math.min(n*6,40));const w=t==='gap'?ri(240,320):t==='hchain'?420:t==='chain'?400:t==='saw'?380:340;L.p.push([x,y,w]);
  const tnt=(t==='gap'||t==='saw'||t==='chain')&&hs(x*.37+n*3.1)>.42;if(tnt)L.tn.push([x+w*.3,y-21]);else if(t!=='spike'&&rnd()<.55){const rh=ri(32,66),rw=ri(34,52);L.rk.push([x+55,y-rh,rw,rh+20])}
  if(t==='gap'&&hs(x*.53+n*1.7)>.4){L.sg.push([x+24,y]);L.rk.push([x+134,y-150,100,20]);L.ch.push([x+184,y-150,hs(x*.31+n*2.1)>.7?2:1])}
  if(hs(x*.91+n*2.3)>.72)L.ht.push([x+w*.72,y-55]);
  if(t==='spike'){L.sp.push([x+170,y]);if(n>=3)L.sp.push([x+270,y])}
  if(t==='saw')L.sw.push([x+190,y-70,0,ri(45,65),v()]);
  if(t==='chain')L.cs.push([x+200,y-110,0,80,v(),1]);
  if(t==='hchain')L.cs.push([x+210,y-30,90,0,v(),0]);
  if((t==='gap'||(t==='spike'&&n>=2))&&rnd()<Math.min(.8,.35+n*.1)){const nb=n>=4&&rnd()<.5?2:1,bv=.018+rnd()*.01+n*.0015,bp=rnd()*6;for(let k=0;k<nb;k++)L.bd.push([x+w/2,y-100,ri(90,150),ri(18,36),bv,bp+k*Math.PI])}
  x+=w}
 L.g=[x-60,y];return L}
const OLD=[
{p:[[0,400,900],[1060,400,1000]],sp:[[1560,400]],cr:[[420,360],[1300,360]],sw:[],g:[1980,400]},
{p:[[0,400,480],[600,360,180],[900,320,220],[1300,400,800]],sp:[[1700,400]],cr:[[1480,360]],sw:[[1010,240,0,60,.04],[1900,350,0,0,0]],g:[2050,400]},
{p:[[0,400,300],[420,360,140],[700,320,140],[980,280,140],[1260,330,160],[1560,400,600]],sp:[[200,400],[1760,400]],cr:[[1680,360]],sw:[[770,250,60,0,.03],[1340,255,0,50,.05]],g:[2080,400]}
];
let sph=0;
let ropes=[],brs=[],gb=null,gdx=0,hang=-1,rcd=0,pUp=0,climbs=[],zones=[],stam=100,cur=null,fxk=null,fxv=0,acc={},air=70,pools=[],lvl=0,deaths=0,st='play',fr=0,ground=-99,lastJ=0,R,saws=[],msg='',keys={},btn={l:0,r:0,j:0,d:0,g:0},gates=[],camY=0,camB=null,tt=0,tm='',timer;
const hud=document.getElementById('lv');
let mountEq='';try{mountEq=localStorage.getItem('cambaleio-montaria')||''}catch(e){}
let stepN=null,fallS=0,wg=0,pvy=0,landT=0,wph=0,shopMsg='',gms=[],tnts=[],booms=[],pet=null,petType='nenhum',pDn=0,shopHint=0,pmode='',snOn=0,snT=0,hearts=3,inv=0,currents=[],spl=[],wasW=0,crumbs=[];const cdone=new Set();
try{JSON.parse(localStorage.getItem('cambaleio-baus4')||'[]').forEach(k=>cdone.add(k))}catch(e){}
let trainMode=false,gNeg=null;
let VFX=[],vfxShk=0,vfxFl=0,vfxFlC='255,255,255',shN=0,seenSh={},shUntil={};
// ---- sons (WebAudio sintetizado, sem arquivos) ----
const SFX=(()=>{
 let ac=null,mg=null,vol=.6,mute=false,dst=null,PJ=1,PAN=null;const last={};
 try{const v=parseFloat(localStorage.getItem('cambaleio-vol'));if(isFinite(v))vol=Math.max(0,Math.min(1,v));mute=localStorage.getItem('cambaleio-mudo')==='1'}catch(e){}
 const ctx=()=>{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ac=new C();mg=ac.createGain();mg.gain.value=mute?0:vol;mg.connect(ac.destination)}catch(e){ac=null;return null}}
  if(ac.state==='suspended')try{ac.resume()}catch(e){}return ac};
 const apply=()=>{if(mg)mg.gain.value=mute?0:vol};
 function OUT(c){const d=dst||mg;if(PAN==null||!c.createStereoPanner)return d;try{const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,PAN));p.connect(d);return p}catch(e){return d}}
 function T(f,d,o){o=o||{};const c=ctx();if(!c||!mg)return;f*=PJ;if(o.to)o.to*=PJ;const t=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain(),pk=Math.max(.0002,(o.g==null?.3:o.g)*(o.v==null?1:o.v));
  os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+Math.min(.015,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);
  os.connect(g);g.connect(OUT(c));os.start(t);os.stop(t+d+.05)}
 function N(d,o){o=o||{};const c=ctx();if(!c||!mg)return;const t=c.currentTime+(o.at||0),n=Math.max(1,Math.floor(c.sampleRate*d)),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);
  for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;
  const f=c.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime((o.f||1200)*PJ,t);if(o.fto)f.frequency.exponentialRampToValueAtTime(Math.max(40,o.fto*PJ),t+d);
  const g=c.createGain(),pk=Math.max(.0002,(o.g==null?.4:o.g)*(o.v==null?1:o.v));g.gain.setValueAtTime(pk,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(f);f.connect(g);g.connect(OUT(c));s.start(t)}
 // boing de mola: seno com vibrato que vai morrendo (tom e gingado mudam a cada chamada)
 function BOING(f0,pkf,d,g,v,o){o=o||{};const c=ctx();if(!c||!mg)return;f0*=PJ;pkf*=PJ;
  const t=c.currentTime+(o.at||0),os=c.createOscillator(),lf=c.createOscillator(),lg=c.createGain(),gn=c.createGain(),pv=Math.max(.0002,g*(v==null?1:v));
  os.type=o.type||'sine';os.frequency.setValueAtTime(f0,t);os.frequency.exponentialRampToValueAtTime(pkf,t+d*.18);os.frequency.exponentialRampToValueAtTime(Math.max(40,f0*(o.end||1.1)),t+d);
  lf.frequency.setValueAtTime(o.vr||13,t);lf.frequency.exponentialRampToValueAtTime(Math.max(3,(o.vr||13)*.45),t+d);
  lg.gain.setValueAtTime(pkf*(o.vd||.16),t);lg.gain.exponentialRampToValueAtTime(Math.max(1,f0*.01),t+d);
  lf.connect(lg);lg.connect(os.frequency);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(pv,t+.012);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
  os.connect(gn);gn.connect(OUT(c));os.start(t);lf.start(t);os.stop(t+d+.05);lf.stop(t+d+.05)}
 // ventania: ruido filtrado que sobe, balanca e some
 function WIND(d,v){const c=ctx();if(!c||!mg)return;const t=c.currentTime,n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);let l=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;l=l*.94+w*.06;a[i]=w*.4+l*5}
  const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.4;
  f.frequency.setValueAtTime(380*PJ,t);f.frequency.exponentialRampToValueAtTime(1500*PJ,t+d*.45);f.frequency.exponentialRampToValueAtTime(520*PJ,t+d);
  const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=.7+Math.random()*.5;lg.gain.value=300;lf.connect(lg);lg.connect(f.frequency);
  const g=c.createGain(),pv=.22*(v==null?1:v);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pv,t+d*.3);g.gain.setValueAtTime(pv,t+d*.7);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(f);f.connect(g);g.connect(OUT(c));s.start(t);lf.start(t);lf.stop(t+d+.1);
  T(620,d*.85,{to:980,g:.025,v});T(930,d*.8,{at:.2,to:700,g:.018,v})}
 const S={
  coin:v=>{T(988,.07,{type:'square',g:.12,v});T(1319,.16,{at:.07,type:'square',g:.12,v})},
  heart:v=>{[523,659,784,1047].forEach((f,i)=>T(f,.22,{at:i*.07,type:'triangle',g:.25,v}));T(2093,.4,{at:.28,g:.08,v})},
  key:v=>{T(1568,.12,{type:'triangle',g:.22,v});T(2093,.12,{at:.09,type:'triangle',g:.22,v});T(2637,.4,{at:.18,g:.2,v});N(.06,{ft:'highpass',f:6000,g:.12,v})},
  bub:v=>{T(380,.18,{to:900,g:.25,v})},
  box:v=>{T(300,.35,{to:1400,type:'sawtooth',g:.09,v});T(1760,.12,{at:.3,type:'triangle',g:.2,v});T(2349,.2,{at:.38,type:'triangle',g:.15,v})},
  chest:v=>{T(110,.35,{to:190,type:'sawtooth',g:.1,v});[523,659,784,1047,1319].forEach((f,i)=>T(f,.2,{at:.3+i*.06,type:'triangle',g:.2,v}))},
  stomp:v=>{T(300,.12,{to:90,type:'square',g:.16,v})},
  pop:v=>{T(700,.08,{to:200,type:'triangle',g:.22,v});N(.05,{f:3000,g:.2,v})},
  hurt:v=>{T(330,.3,{to:110,type:'sawtooth',g:.2,v})},
  die:v=>{T(440,.6,{to:60,type:'sawtooth',g:.18,v});N(.25,{f:600,fto:100,g:.2,v})},
  win:v=>{[523,659,784,1047].forEach((f,i)=>T(f,.18,{at:i*.12,type:'square',g:.12,v}));T(1047,.6,{at:.5,type:'square',g:.14,v});T(1319,.6,{at:.5,type:'triangle',g:.14,v})},
  beep:v=>{T(660,.12,{type:'square',g:.1,v})},
  go:v=>{T(1320,.35,{type:'square',g:.13,v})},
  throw:v=>{N(.22,{ft:'bandpass',f:500,fto:2600,g:.24,v});N(.14,{at:.02,ft:'highpass',f:3500,fto:7000,g:.1,v});T(420,.16,{to:1500,type:'sawtooth',g:.05,v});T(160,.12,{to:70,g:.14,v})},
  gelo:v=>{N(.35,{ft:'highpass',f:3000,g:.3,v});T(1800,.4,{to:700,type:'triangle',g:.12,v});T(2400,.25,{at:.05,g:.1,v})},
  inverter:v=>{T(500,.6,{to:200,g:.18,v});T(520,.6,{to:210,at:.03,g:.18,v});T(200,.5,{to:600,at:.4,g:.14,v})},
  lento:v=>{T(300,.7,{to:80,type:'sawtooth',g:.12,v})},
  bomba:v=>{N(.6,{f:900,fto:90,g:.6,v});T(150,.5,{to:35,g:.5,v})},
  raio:v=>{N(.25,{ft:'highpass',f:1500,g:.45,v});T(1800,.3,{to:90,type:'sawtooth',g:.18,v})},
  block:v=>{T(1200,.12,{type:'triangle',g:.22,v});T(1800,.25,{at:.06,type:'triangle',g:.18,v})},
  shield:v=>{T(500,.4,{to:1200,g:.18,v});T(750,.4,{to:1800,g:.1,v})},
  turbo:v=>{N(.5,{ft:'bandpass',f:400,fto:3000,g:.28,v});T(200,.5,{to:900,type:'sawtooth',g:.09,v})},
  shatter:v=>{N(.3,{ft:'highpass',f:4000,g:.32,v});T(2600,.2,{to:1200,type:'triangle',g:.12,v})},
  door:v=>{T(220,.25,{to:140,type:'square',g:.12,v});T(660,.25,{at:.1,type:'triangle',g:.18,v})},
  portalIn:v=>{N(.75,{ft:'bandpass',f:300,fto:3500,g:.3,v});T(180,.75,{to:1400,type:'sawtooth',g:.07,v});T(220,.75,{to:1760,g:.14,v});[784,988,1319,1760].forEach((f,i)=>T(f,.28,{at:.4+i*.06,type:'triangle',g:.14,v}));T(2637,.5,{at:.6,g:.08,v})},
  portalOut:v=>{N(.65,{ft:'bandpass',f:3200,fto:250,g:.28,v});T(1600,.65,{to:200,g:.13,v});T(1200,.65,{to:150,type:'sawtooth',g:.06,v});[1319,988,784,523].forEach((f,i)=>T(f,.3,{at:.1+i*.08,type:'triangle',g:.13,v}));T(262,.45,{at:.5,g:.12,v})},
  bonus:v=>{[784,988,1175,1568,1976,2349].forEach((f,i)=>T(f,.25,{at:i*.07,type:'triangle',g:.16,v}));T(3136,.5,{at:.45,g:.09,v});T(1568,.5,{at:.45,type:'square',g:.05,v})},
  // ---- pulo / mola / canhao ----
  jump:v=>{T(240,.13,{to:660,type:'triangle',g:.16,v});T(480,.08,{to:960,g:.05,v,at:.015});N(.06,{ft:'bandpass',f:900,fto:2600,g:.06,v})},
  kang:v=>{BOING(115,470,.5,.28,v,{vr:11,vd:.12,end:1});T(95,.18,{to:48,g:.22,v});T(300,.25,{to:1400,type:'sawtooth',g:.045,v,at:.03});N(.1,{ft:'bandpass',f:500,fto:3000,g:.1,v})},
  djump:v=>{T(520,.14,{to:1180,type:'triangle',g:.14,v});T(1568,.09,{at:.05,type:'triangle',g:.1,v});T(2093,.16,{at:.1,g:.06,v});N(.12,{ft:'highpass',f:3500,fto:7000,g:.09,v})},
  land:v=>{T(140,.16,{to:48,g:.5,v});T(70,.2,{to:38,g:.35,v});N(.1,{ft:'lowpass',f:900,fto:180,g:.38,v});N(.05,{ft:'bandpass',f:2200,g:.12,v});if(v>.9){T(300,.08,{to:120,type:'square',g:.08,v});N(.18,{at:.03,ft:'lowpass',f:500,fto:120,g:.25,v})}},
  fall:v=>{T(1100,.45,{to:260,g:.07,v});T(1650,.4,{to:380,type:'triangle',g:.035,v});N(.4,{ft:'bandpass',f:1800,fto:500,g:.07,v})},
  spring:v=>{BOING(150,540,.58,.32,v,{vr:15,vd:.22,end:1.2});BOING(300,1080,.42,.1,v,{type:'triangle',vr:17,vd:.18,at:.01});T(2300,.05,{type:'square',g:.06,v});N(.04,{ft:'highpass',f:5000,g:.12,v});T(1180,.55,{at:.07,type:'triangle',g:.045,v,to:1130})},
  cannon:v=>{T(90,.35,{to:35,g:.5,v});N(.45,{ft:'bandpass',f:300,fto:2800,g:.26,v});T(180,.4,{to:900,type:'sawtooth',g:.06,v,at:.05});T(1200,.1,{type:'square',g:.07,v,at:.02})},
  // ---- passos: direita = mais agudo, esquerda = mais grave ----
  passoD:v=>{T(190,.08,{to:95,g:.34,v});N(.055,{ft:'bandpass',f:1900,g:.3,v})},
  passoE:v=>{T(125,.09,{to:62,g:.42,v});N(.065,{ft:'bandpass',f:850,g:.36,v})},
  // ---- musica do final ----
  festa:v=>{const nota=(f,at,d,g)=>{T(f,d,{at,type:'square',g:g*.55,v});T(f,d,{at,type:'triangle',g,v});T(f/2,d,{at,type:'triangle',g:g*.5,v})};
   // fanfarra
   [[523,0,.12],[523,.14,.12],[523,.28,.12],[659,.42,.3],[587,.76,.14],[659,.92,.14],[784,1.08,.5],[880,1.68,.18],[784,1.88,.18],[880,2.08,.18],[988,2.28,.18],[1047,2.5,1.3]].forEach(([f,a,d])=>nota(f,a,d,.16));
   [[131,0],[196,.42],[175,.76],[196,1.08],[175,1.68],[196,2.08],[262,2.5]].forEach(([f,a])=>T(f,.36,{at:a,g:.3,v}));
   [0,.42,1.08,1.68,2.08,2.5].forEach(a=>{T(150,.16,{at:a,to:55,g:.4,v});N(.12,{at:a,ft:'highpass',f:5000,g:.12,v})});
   [1319,1568,2093].forEach((f,i)=>T(f,1.2,{at:2.55+i*.05,g:.07,v}));
   // aplausos e fogos
   for(let i=0;i<170;i++){const a=2.4+Math.random()*3;N(.025+Math.random()*.02,{at:a,ft:'bandpass',f:900+Math.random()*1800,g:(.07+Math.random()*.09)*(a>4.4?(5.4-a):1),v})}
   [1.9,3.1,3.8,4.5].forEach(a=>{T(500,.3,{at:a,to:1900,g:.05,v});N(.4,{at:a+.3,f:2600,fto:200,g:.26,v})})},
  perdeu:v=>{[[392,0,.35],[370,.4,.35],[349,.8,.35],[330,1.2,1.1]].forEach(([f,a,d])=>{T(f,d,{at:a,to:f*.94,type:'sawtooth',g:.1,v});T(f/2,d,{at:a,to:f*.47,type:'triangle',g:.18,v})});
   for(let i=0;i<60;i++)N(.03,{at:2.3+Math.random()*1.8,ft:'bandpass',f:900+Math.random()*1500,g:.05+Math.random()*.06,v})},
  // ---- ataque ----
  cast:v=>{T(330,.25,{to:1320,type:'triangle',g:.12,v});T(660,.25,{to:2000,g:.05,v,at:.03});N(.2,{ft:'bandpass',f:1200,fto:4000,g:.1,v});T(2637,.12,{at:.2,g:.05,v})},
  impact:v=>{T(150,.16,{to:50,g:.32,v});N(.09,{ft:'lowpass',f:1100,fto:250,g:.28,v});T(900,.05,{type:'square',g:.06,v})},
  sling:v=>{T(180,.09,{to:760,type:'triangle',g:.14,v});N(.14,{ft:'bandpass',f:900,fto:3200,g:.13,v,at:.04});T(1400,.05,{g:.04,v})},
  // ---- eventos da corrida ----
  ev_lua:v=>{[392,523,659,784].forEach((f,i)=>T(f,1.3,{at:i*.09,g:.09,v,to:f*.95}));T(98,1.4,{to:62,g:.22,v});[1568,2093,2637,3136].forEach((f,i)=>T(f,.4,{at:.55+i*.11,type:'triangle',g:.05,v}));N(1,{ft:'bandpass',f:700,fto:260,g:.08,v})},
  ev_vento:v=>{WIND(6.2,v)},
  ev_pulo:v=>{BOING(180,880,.55,.3,v,{vr:9,vd:.14,end:1.3});[330,415,523,659,831,1047].forEach((f,i)=>T(f,.14,{at:.05+i*.06,type:'square',g:.07,v}));T(95,.25,{to:50,g:.25,v});N(.3,{ft:'bandpass',f:600,fto:3500,g:.1,v})},
  ev_fim:v=>{T(660,.18,{type:'triangle',g:.1,v});T(494,.35,{at:.14,type:'triangle',g:.1,v});N(.4,{ft:'bandpass',f:2000,fto:400,g:.05,v})},
  bioma:v=>{T(110,.25,{to:80,g:.3,v});T(165,.2,{to:120,g:.2,v,at:.14});[587,698,784,880].forEach((f,i)=>T(f,.3,{at:.1+i*.09,g:.07,v}));N(.2,{at:.1,ft:'bandpass',f:2500,g:.04,v})},
  // ---- ambiente e corrida ----
  splash:v=>{N(.35,{ft:'bandpass',f:1600,fto:400,g:.3,v});T(300,.15,{to:120,g:.15,v})},
  folego:v=>{T(880,.1,{type:'square',g:.09,v});T(880,.1,{at:.18,type:'square',g:.09,v})},
  corda:v=>{T(200,.14,{to:320,type:'triangle',g:.2,v});N(.08,{ft:'bandpass',f:1200,g:.14,v})},
  alavanca:v=>{T(160,.08,{to:90,type:'square',g:.16,v});T(520,.1,{at:.09,type:'square',g:.1,v})},
  racha:v=>{for(let i=0;i<4;i++)N(.04,{at:i*.06,ft:'bandpass',f:900-i*120,g:.28,v})},
  marco:v=>{[659,880,1319].forEach((f,i)=>T(f,.18,{at:i*.09,type:'triangle',g:.2,v}))},
  renasce:v=>{T(260,.35,{to:1040,g:.18,v});T(1568,.2,{at:.25,type:'triangle',g:.1,v})},
  passou:v=>{T(784,.09,{type:'square',g:.1,v});T(1175,.14,{at:.08,type:'square',g:.1,v})},
  passado:v=>{T(523,.1,{type:'square',g:.1,v});T(349,.18,{at:.09,type:'square',g:.1,v})},
  rival:v=>{T(988,.16,{type:'sawtooth',g:.08,v});T(740,.3,{at:.16,type:'sawtooth',g:.08,v})},
  reta:v=>{[784,784,1047].forEach((f,i)=>T(f,.13,{at:i*.13,type:'square',g:.11,v}))},
  clique:v=>{T(700,.05,{to:500,type:'triangle',g:.14,v})},
  // ---- ataques dos bichos ----
  mon_cobra:v=>{N(.5,{ft:'highpass',f:4500,fto:7500,g:.3,v});N(.35,{at:.12,ft:'bandpass',f:6200,g:.12,v});for(let i=0;i<8;i++)T(3400+i*40,.03,{at:i*.035,type:'square',g:.03,v})},
  mon_besouro:v=>{T(110,.2,{to:70,type:'sawtooth',g:.14,v});N(.06,{ft:'bandpass',f:2200,g:.3,v});N(.05,{at:.08,ft:'bandpass',f:1800,g:.25,v});T(230,.25,{type:'sawtooth',g:.05,v,to:180})},
  mon_vespa:v=>{T(250,.5,{type:'sawtooth',g:.08,v,to:340});T(255,.5,{type:'sawtooth',g:.06,v,to:350});T(1600,.07,{at:.4,to:600,g:.12,v})},
  mon_morcego:v=>{T(5200,.25,{to:2600,g:.1,v});T(4400,.2,{at:.1,to:2200,g:.07,v});N(.25,{ft:'highpass',f:6000,g:.06,v})},
  mon_bird:v=>{T(1500,.22,{to:700,type:'sawtooth',g:.12,v});T(2200,.15,{at:.05,to:1000,type:'square',g:.05,v});N(.18,{ft:'bandpass',f:1800,g:.1,v})},
  mon_aranha:v=>{for(let i=0;i<7;i++)N(.025,{at:i*.03,ft:'bandpass',f:3000+i*200,g:.18,v});N(.25,{at:.22,ft:'highpass',f:5500,g:.12,v})},
  mon_escorpiao:v=>{T(1300,.04,{type:'square',g:.12,v});T(1300,.04,{at:.07,type:'square',g:.12,v});N(.1,{at:.04,ft:'bandpass',f:2500,g:.2,v});T(900,.12,{at:.14,to:300,type:'sawtooth',g:.08,v})},
  mon_caranguejo:v=>{T(1700,.03,{type:'square',g:.12,v});T(1700,.03,{at:.06,type:'square',g:.12,v});N(.05,{at:.01,ft:'bandpass',f:3200,g:.2,v})},
  mon_lobo:v=>{T(140,.35,{to:90,type:'sawtooth',g:.18,v});N(.35,{ft:'lowpass',f:700,fto:250,g:.2,v});T(300,.25,{at:.05,to:160,type:'sawtooth',g:.06,v})},
  mon_goomba:v=>{T(200,.12,{to:90,type:'square',g:.14,v});N(.06,{ft:'lowpass',f:900,g:.22,v})},
  mon_pinguim:v=>{T(700,.1,{to:400,type:'square',g:.12,v});T(500,.12,{at:.1,to:300,type:'square',g:.1,v})}
 };

 // ---- música do lobby: marimba tropical + sinos de portal (A menor) ----
 const MB=60/98,ROOT=[45,41,43,40],CHD=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  MEL=[[76,0,72,0,69,72,76,0],[77,0,72,0,69,0,72,77],[79,0,74,0,71,74,79,0],[76,0,71,0,67,71,76,74],
       [72,76,81,0,79,76,72,0],[77,0,81,77,72,0,69,0],[74,79,0,83,79,74,0,71],[81,0,76,72,69,0,0,0]],
  hz=n=>440*Math.pow(2,(n-69)/12);
 let musG=null,mTm=null,mNext=0,mBar=0;
 function bar(t0,b){const c=b%4,r=ROOT[c],e=MB/2,at=i=>t0+i*e-ac.currentTime;
  T(hz(r),MB*1.8,{at:at(0),g:.26});T(hz(r),MB*1.6,{at:at(4),g:.2});T(hz(r+7),MB*.7,{at:at(6),g:.1});
  CHD[c].forEach(n=>T(hz(n),MB*3.6,{at:at(0),g:.05}));
  MEL[b%8].forEach((n,i)=>{if(!n)return;T(hz(n),.42,{at:at(i),type:'triangle',g:.17});T(hz(n)*4,.07,{at:at(i),g:.035})});
  T(150,.16,{at:at(0),to:80,g:.24});T(240,.1,{at:at(3),to:140,g:.13});T(300,.1,{at:at(6),to:170,g:.11});T(150,.14,{at:at(4),to:85,g:.15});
  for(let i=0;i<8;i++)N(.05,{at:at(i),ft:'highpass',f:7000,g:i%2?.07:.04});
  if(b%4===3)[88,91,95,100].forEach((n,i)=>T(hz(n),.6,{at:at(4)+i*.11,type:'triangle',g:.05}))}
 function mtick(){if(!ac)return;dst=musG;try{while(mNext<ac.currentTime+1.6){bar(mNext,mBar++);mNext+=4*MB}}catch(e){}dst=null}

 let lobbyModo='',lobbyBuf=null,lobbyLoad=null,lobbySrc=null,lobbyOn=false;
 function loadLobby(c){if(lobbyBuf)return Promise.resolve(lobbyBuf);if(lobbyLoad)return lobbyLoad;
  lobbyLoad=new Promise((res,rej)=>{try{const bin=atob(LOBBY_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
   const p=c.decodeAudioData(u.buffer,b=>res(lobbyBuf=b),rej);if(p&&p.then)p.then(b=>res(lobbyBuf=b),rej)}catch(e){rej(e)}}).catch(e=>{lobbyLoad=null;return null});
  return lobbyLoad}
 function stopLobby(){const s=lobbySrc,g=musG;lobbySrc=null;musG=null;if(!g)return;try{g.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>{try{s&&s.stop()}catch(e){}try{g.disconnect()}catch(e){}},900)}catch(e){}}
let fmG=null,fmTm=null;
 function fama(on){
  if(!on){if(fmTm){clearInterval(fmTm);fmTm=null}if(fmG){const g=fmG;fmG=null;g.gain.setTargetAtTime(0,ac.currentTime,.1);setTimeout(()=>g.disconnect(),600)}return}
  const c=ctx();if(!c||!mg||fmTm)return;music(false);fmG=c.createGain();fmG.gain.value=.5;fmG.connect(mg);
  const nota=(n,t,d,v,tipo)=>{const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.value=440*Math.pow(2,(n-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(fmG);o.start(t);o.stop(t+d+.05)};
  const B=.27,MEL=[67,0,67,67,72,0,76,0,74,72,74,76,79,0,0,0,77,0,77,76,74,0,79,0,76,74,72,74,72,0,0,0],BX=[48,48,43,48,41,43,45,48];
  let prox=c.currentTime+.1;
  const tocar=()=>{if(c.currentTime<prox-1)return;prox=Math.max(prox,c.currentTime+.05);MEL.forEach((n,i)=>{const t=prox+i*B;if(n){nota(n,t,B*1.7,.12,'square');nota(n+12,t,B*1.2,.05,'triangle')}if(i%2===0)nota(BX[i>>2],t,B*1.6,.22,'triangle')});prox+=MEL.length*B};
  tocar();fmTm=setInterval(tocar,300)}
 function music(on){
  if(fmTm)on=false;
  const modo=typeof natalOn==='function'&&natalOn()?'natal':'normal';
  if(lobbyOn&&modo!==lobbyModo){music(false)}
  if(on&&!lobbyOn){const c=ctx();if(!c||!mg)return;lobbyOn=true;lobbyModo=modo;
   if(modo==='natal'){musG=c.createGain();musG.gain.value=.55;musG.connect(mg);let prox=c.currentTime+.15;
    const tocar=()=>{if(c.currentTime>prox-1.5&&musG)prox=jingleNatal(c,musG,Math.max(prox,c.currentTime+.05))};tocar();mTm=setInterval(tocar,400);return}
   loadLobby(c).then(b=>{if(!lobbyOn||lobbySrc||lobbyModo!=='normal')return;
    musG=c.createGain();musG.gain.value=.8;musG.connect(mg);
    if(b){const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(musG);s.start();lobbySrc=s}
    else{mNext=c.currentTime+.15;mBar=0;mtick();mTm=setInterval(mtick,400)}})}
  else if(!on&&lobbyOn){lobbyOn=false;if(mTm){clearInterval(mTm);mTm=null}stopLobby()}}
 // ---- Amazonia: selva viva (rio, folhas, cigarras, aves, sapos, bugio) + tambores e flauta de pa ----
 let aOn=false,aG=null,aF=null,aNodes=[],aUnd=0,aPr=0,aTm=null,aNx={},aNext=0,aBar=0;
 const AB=60/92,rr=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],
  MELA=[[0,0,440,0,523,0,587,0],[0,0,0,0,523,440,0,0],[392,0,440,0,0,0,349,0],[0,0,0,0,0,0,0,0],[587,0,0,523,440,0,523,0],[0,0,0,0,440,392,349,0],[349,0,392,440,0,0,0,0],[0,0,0,0,0,0,0,0]],
  AR=[73.42,65.41,87.31,98];
 function noiseBuf(c,sec){const n=Math.floor(c.sampleRate*sec),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=l*.96+w*.04;a[i]=(w*.5+l*6)*.6}return b}
 function aBedStart(c){
  const mk=(type,f,q,g)=>{const s=c.createBufferSource();s.buffer=noiseBuf(c,3);s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gn=c.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(aF);s.start();return{s,gn}};
  const air=mk('bandpass',2200,.4,.02),river=mk('lowpass',380,.7,.032),leaf=mk('highpass',5200,.8,.004);
  const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=.11;lg.gain.value=.018;lf.connect(lg);lg.connect(air.gn.gain);lf.start();
  const cic=(f,am,g,sw)=>{const o=c.createOscillator(),G1=c.createGain(),G2=c.createGain(),l1=c.createOscillator(),l1g=c.createGain(),l2=c.createOscillator(),l2g=c.createGain();
   o.type='sine';o.frequency.value=f;G1.gain.value=g*.5;l1.type='square';l1.frequency.value=am;l1g.gain.value=g*.5;l1.connect(l1g);l1g.connect(G1.gain);
   G2.gain.value=.5;l2.frequency.value=sw;l2g.gain.value=.5;l2.connect(l2g);l2g.connect(G2.gain);
   o.connect(G1);G1.connect(G2);G2.connect(aF);o.start();l1.start();l2.start();return[o,l1,l2]};
  return [air.s,river.s,leaf.s,lf].concat(cic(4300,38,.004,.07),cic(3150,11,.003,.09))}
 const BIRD=[
  ()=>{const f=rr(2300,2700);T(f,.11,{to:f*1.12,g:.07});T(f*1.2,.07,{at:.15,to:f*1.3,g:.06});T(f*1.38,.24,{at:.26,to:f*1.12,g:.075})},
  ()=>{const f=rr(3000,4200),n=7+Math.floor(Math.random()*8);for(let i=0;i<n;i++)T(f*(1+.06*Math.sin(i*1.3)),.035,{at:i*.04,g:.045})},
  ()=>{const f=rr(1800,3200);for(let i=0;i<3;i++)T(f,.07,{at:i*.11,to:f*rr(.8,1.3),g:.05})},
  ()=>{const f=rr(780,980);for(let i=0;i<4;i++){T(f,.12,{at:i*.17,to:f*.65,type:'square',g:.055});N(.09,{at:i*.17,ft:'bandpass',f:f*1.6,g:.07})}},
  ()=>{const f=rr(1100,1500);T(f,.38,{to:f*.5,type:'sawtooth',g:.07});T(f*1.5,.3,{at:.03,to:f*.8,type:'square',g:.03});N(.3,{ft:'bandpass',f:1700,fto:800,g:.07});if(Math.random()<.6)T(f*1.1,.3,{at:.42,to:f*.55,type:'sawtooth',g:.06})},
  ()=>{let t=0;const n=5+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const f=pick([1175,1318,1568,1760,2093,2349]),d=rr(.11,.3);T(f,d,{at:t,g:.06});T(f*2,.1,{at:t,g:.012});t+=rr(.13,.26)}}];
 const MONKEY=()=>{N(2.2,{ft:'lowpass',f:380,fto:160,g:.22});T(82,2.2,{to:55,type:'sawtooth',g:.1});T(164,2,{to:110,type:'sawtooth',g:.04,at:.1});N(1.6,{at:.9,ft:'lowpass',f:300,fto:140,g:.18})};
 const FROG=[()=>{const f=rr(380,640),n=4+Math.floor(Math.random()*6);for(let i=0;i<n;i++)T(f*(1+i*.015),.045,{at:i*.065,type:'square',g:.03,to:f*.85})},
  ()=>{T(rr(120,190),.18,{to:rr(70,100),g:.14});T(rr(240,380),.1,{at:.06,type:'triangle',g:.04})}];
 const DRIP=()=>{const f=rr(900,1700);[0,.2,.4].forEach((a,i)=>T(f,.07,{at:a,to:f*.45,g:.07*(1-i*.4)}))};
 // bichos suaves: coruja, perereca, macaquinho, beija-flor, peixe no rio, sapo, papagaio ao longe
 const SOFT=[
  ()=>{const f=rr(360,430);T(f,.28,{to:f*.94,g:.04});T(f*.9,.5,{at:.38,to:f*.8,g:.04})},
  ()=>{const f=rr(1700,2300),n=5+Math.floor(Math.random()*4);for(let i=0;i<n;i++)T(f,.03,{at:i*.085,to:f*.9,g:.022})},
  ()=>{const f=rr(700,950),n=3+Math.floor(Math.random()*3);for(let i=0;i<n;i++)T(f*(1+i*.04),.09,{at:i*.17,to:f*1.5,type:'triangle',g:.03})},
  ()=>{const f=rr(480,560);T(f,.7,{to:f*1.06,type:'triangle',g:.022});T(f*1.01,.7,{to:f*1.08,type:'triangle',g:.018});N(.5,{ft:'bandpass',f:2400,g:.015});T(rr(3000,3800),.05,{at:.5,to:rr(4200,5000),g:.03})},
  ()=>{const f=rr(260,380);T(f,.09,{to:f*.55,g:.05});N(.07,{at:.01,ft:'lowpass',f:1400,fto:400,g:.04});T(f*1.6,.06,{at:.12,to:f*.8,g:.025})},
  ()=>{const f=rr(180,260);for(let i=0;i<3;i++)T(f,.16,{at:i*.2,to:f*.82,type:'triangle',g:.035})},
  ()=>{const f=rr(1300,1700);for(let i=0;i<3;i++)T(f*(1+i*.08),.07,{at:i*.1,to:f*.8,type:'triangle',g:.03})}];
 const MONKEY2=()=>{N(1.8,{ft:'lowpass',f:320,fto:170,g:.06});T(88,1.8,{to:62,type:'sawtooth',g:.025});N(1.2,{at:.8,ft:'lowpass',f:260,fto:150,g:.045})};
 function abar(t0,b){const c=ac,e=AB/2,at=i=>Math.max(0,t0+i*e-c.currentTime),k=b%4;
  [0,5].forEach(i=>T(125,.22,{at:at(i),to:62,g:.2}));T(190,.12,{at:at(3),to:100,g:.1});
  [2,6,7].forEach(i=>T(330,.09,{at:at(i),to:215,type:'triangle',g:.09}));
  if(aPr>.55)[4,6].forEach(i=>T(95,.3,{at:at(i),to:50,g:.16}));
  for(let i=0;i<8;i++)N(.05,{at:at(i),ft:'highpass',f:6500,g:i%2?.06:.03});
  [0,3,6].forEach(i=>T(1250,.035,{at:at(i),type:'square',g:.035}));
  T(AR[k],AB*1.7,{at:at(0),g:.16});T(AR[k]*1.5,AB*.6,{at:at(6),g:.05});
  MELA[b%8].forEach((f,i)=>{if(!f)return;const a=at(i),d=e*rr(1.6,2.8);T(f,d,{at:a,g:.1});T(f*2,d*.7,{at:a,g:.02});T(f,d*.8,{at:a+.28,g:.035});N(.07,{at:a,ft:'bandpass',f:f*2,g:.04})})}
 function aTick(){const c=ac;if(!c||!aOn||!aF)return;const now=c.currentTime;dst=aF;
  try{
   aF.frequency.setTargetAtTime(aUnd?850:16000,now,.3);
   const U=aUnd,P=aPr,due=(k,lo,hi)=>{if(!aNx[k])aNx[k]=now+rr(.3,lo);if(now<aNx[k])return false;aNx[k]=now+rr(lo,hi);return true};
   if(!U){
    if(due('b',3.5,9)){PAN=rr(-.85,.85);PJ=rr(.95,1.05);pick([BIRD[0],BIRD[1],BIRD[2],BIRD[2],BIRD[5]])();PJ=1;PAN=null}
    
    if(due('f',8,18)&&Math.random()<.7){PAN=rr(-.7,.7);PJ=rr(.9,1.1);pick(FROG)();PJ=1;PAN=null}
    if(due('a',6,14)){PAN=rr(-.8,.8);PJ=rr(.93,1.07);pick(SOFT)();PJ=1;PAN=null}
    if(due('m',45,90)){PAN=rr(-.5,.5);MONKEY2();PAN=null}
   }else{
    if(due('d',2.5,6)){PAN=rr(-.5,.5);PJ=rr(.85,1.15);DRIP();PJ=1;PAN=null}
    if(due('f',10,20)){PAN=rr(-.5,.5);PJ=rr(.9,1.1);pick(FROG)();PJ=1;PAN=null}}
   
  }catch(e){}dst=null;PJ=1;PAN=null}
 function amb(on,under,prog){aUnd=under?1:0;aPr=prog||0;
  if(on&&!aOn){const c=ctx();if(!c||!mg)return;aOn=true;aG=c.createGain();aG.gain.setValueAtTime(0,c.currentTime);aG.gain.linearRampToValueAtTime(1.8,c.currentTime+1.5);
   aF=c.createBiquadFilter();aF.type='lowpass';aF.frequency.value=16000;aF.Q.value=.5;aF.connect(aG);{const cp=c.createDynamicsCompressor();cp.threshold.value=-12;cp.ratio.value=6;aG.connect(cp);cp.connect(mg)}aNodes=aBedStart(c);aNx={};aNext=c.currentTime+.2;aBar=0;aTm=setInterval(aTick,250);aTick()}
  else if(!on&&aOn){aOn=false;if(aTm){clearInterval(aTm);aTm=null}const g=aG,nodes=aNodes;aG=null;aF=null;aNodes=[];
   try{g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{nodes.forEach(n=>{try{n.stop()}catch(e){}});try{g.disconnect()}catch(e){}},2500)}catch(e){}}}
 const JIT={jump:.07,kang:.06,djump:.06,spring:.05,throw:.14,cast:.08,impact:.12,gelo:.05,bomba:.07,raio:.07,lento:.05,inverter:.05,sling:.1,cannon:.05,land:.1,fall:.06,hurt:.05,stomp:.06,shatter:.06},
  GAP={spring:220,jump:60,kang:60,djump:60,land:120,fall:250,passoD:110,passoE:110,impact:70,throw:60};
 let fimG=null;
 const fimStop=()=>{if(fimG){try{fimG.disconnect()}catch(e){}fimG=null}};
 function fim(n){fimStop();if(mute||vol<=0||!S[n])return;const c=ctx();if(!c||!mg)return;fimG=c.createGain();fimG.connect(mg);dst=fimG;try{S[n](1)}catch(e){}dst=null}
 // ---- Pântano do Jacaré: brejo à noite (lama, grilos, sapos, bolhas, coruja, madeira rangendo) ----
 let sG=null,sNos=[],sTm=null;
 function swamp(on){
  if(on&&!sG){const c=ctx();if(!c||!mg)return;sG=c.createGain();sG.gain.value=0;sG.gain.setTargetAtTime(.9,c.currentTime,.8);sG.connect(mg);
   const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=(v+(Math.random()*2-1)*.04)*.985;d[i]=v}
   const lama=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();lama.buffer=buf;lama.loop=true;f.type='lowpass';f.frequency.value=320;g.gain.value=.22;lama.connect(f);f.connect(g);g.connect(sG);lama.start();
   const grilo=c.createOscillator(),gg=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();grilo.frequency.value=4200;gg.gain.value=.006;lfo.type='square';lfo.frequency.value=17;lg.gain.value=.006;lfo.connect(lg);lg.connect(gg.gain);grilo.connect(gg);gg.connect(sG);grilo.start();lfo.start();
   sNos=[lama,grilo,lfo];
   // uma nota curta que desliza de f0 até f1
   const nota=(tipo,f0,f1,t,dur,vol,filtro)=>{const o=c.createOscillator(),a=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
    a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol,t+Math.min(.04,dur/3));a.gain.exponentialRampToValueAtTime(.0001,t+dur);
    if(filtro){const q=c.createBiquadFilter();q.type='bandpass';q.frequency.value=filtro;q.Q.value=4;o.connect(q);q.connect(a)}else o.connect(a);a.connect(sG);o.start(t);o.stop(t+dur+.05)};
   sTm=setInterval(()=>{if(!sG||c.state!=='running')return;const t=c.currentTime+.05,r=Math.random,sorte=r();
    if(sorte<.3){const base=85+r()*70;for(let i=0;i<2+(r()*3|0);i++)nota('sawtooth',base,base*.75,t+i*.19,.13,.22,520+base*2)}   // sapo
    else if(sorte<.6){for(let i=0;i<1+(r()*4|0);i++){const h=180+r()*260;nota('sine',h,h*2.6,t+i*.11+r()*.05,.09,.07)}}                  // bolhas
    else if(sorte<.68){nota('sine',390,330,t,.35,.06);nota('sine',360,290,t+.5,.6,.07)}                                                     // coruja
    else if(sorte<.74)nota('sawtooth',62,95,t,1.1,.09,700);                                                                                  // tábua rangendo
    else if(sorte<.78)nota('sawtooth',55,38,t,1.4,.2,160);                                                                                   // ronco do jacaré
   },650)}
  else if(!on&&sG){const g=sG,n=sNos;sG=null;sNos=[];clearInterval(sTm);try{g.gain.setTargetAtTime(0,ac.currentTime,.2);setTimeout(()=>{n.forEach(x=>{try{x.stop()}catch(e){}});try{g.disconnect()}catch(e){}},1200)}catch(e){}}}
 // ---- musicas de Natal por mapa (cancoes tradicionais em dominio publico) ----
 const CANCOES={
  98:{bpm:118,tipo:'triangle',baixo:[73.42,98,110,73.42],sino:1,  // Deck the Halls, flauta e tambor
   mel:'G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2'},
  100:{bpm:96,tipo:'square',baixo:[55,73.42,82.41,55],sino:1,     // We Wish You, em tom menor de pantano
   mel:'E4 A4 A4:.5 B4:.5 A4:.5 G#4:.5 F4 F4 F4 B4 B4:.5 C5:.5 B4:.5 A4:.5 G#4 E4 E4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 F4 E4:.5 E4:.5 F4 B4 G#4 A4:2'}};
 let mpG=null,mpTm=null,mpN=null;
 function mapa(n){
  if(n===mpN)return;
  if(mpG){clearInterval(mpTm);const g=mpG;mpG=null;g.gain.setTargetAtTime(0,ac.currentTime,.1);setTimeout(()=>g.disconnect(),600)}
  mpN=n;if(n==null)return;
  const c=ctx();if(!c||!mg){mpN=null;return}
  const M=CANCOES[n]||CANCOES[98],B=60/M.bpm,SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  mpG=c.createGain();mpG.gain.value=.5;mpG.connect(mg);
  const nota=(f,t,d,v,tipo)=>{const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mpG);o.start(t);o.stop(t+d+.05)};
  const volta=t0=>{let t=t0;M.mel.split(' ').forEach(s=>{const[p,d='1']=s.split(':'),m=12*(+p.slice(-1)+1)+SEMI[p[0]]+(p[1]==='#'?1:0);nota(440*Math.pow(2,(m-69)/12),t,+d*B*.95,M.tipo==='square'?.07:.18,M.tipo);t+=+d*B});
   for(let i=0;t0+i*B<t-.01;i++){const x=t0+i*B;nota(M.baixo[(i>>2)%4],x,B*.8,.2,'sine');if(M.sino){nota(5200,x+B/2,.07,.025,'square');nota(6900,x+B/2,.07,.018,'square')}}
   return t};
  let prox=c.currentTime+.15;
  const tocar=()=>{if(c.currentTime>prox-1.5)prox=volta(Math.max(prox,c.currentTime+.05))};tocar();mpTm=setInterval(tocar,400)}
 const o={S,fama,music,amb,swamp,mapa,fim,fimStop,
  play(n,v,pan,jit){if(mute||vol<=0||!S[n])return;const now=performance.now();if(now-(last[n]||0)<(GAP[n]||45))return;last[n]=now;
   const j=jit!=null?jit:(JIT[n]!=null?JIT[n]:(n.indexOf('mon_')===0?.08:0));PJ=1+(Math.random()-.5)*2*j;PAN=(typeof pan==='number'&&isFinite(pan))?pan:null;
   try{S[n](v==null?1:v)}catch(e){}PJ=1;PAN=null},
  unlock(){ctx()},
  vol:()=>vol,muted:()=>mute,
  setVol(x){vol=Math.max(0,Math.min(1,+x||0));if(vol>0&&mute)mute=false;apply();try{localStorage.setItem('cambaleio-vol',String(vol));localStorage.setItem('cambaleio-mudo',mute?'1':'0')}catch(e){}},
  toggleMute(){mute=!mute;apply();try{localStorage.setItem('cambaleio-mudo',mute?'1':'0')}catch(e){}return mute}};
 ['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{ctx()},{passive:true,capture:true}));
 return o})();
let PK=[],lastBeep=0;

let ST={k:0,d:0,u:0,h:0,r:0,w:0,t:0,x:0};try{const o=JSON.parse(localStorage.getItem('cambaleio-stats')||'{}');for(const k in ST)ST[k]=Math.max(0,Math.floor(+o[k]||0))}catch(e){}
function bump(k){if(trainMode&&k!=='t')return;ST[k]=(+ST[k]||0)+1;try{localStorage.setItem('cambaleio-stats',JSON.stringify(ST))}catch(e){}}
let kills=0,fi=0,slowT=0,slowS=1,fish=[],birds=[],levers=[],LT=720,paused=false,face=1;
let djU=0,cp=null,pw={kg:0,sp:0,bal:0,sh:0,dj:0},coins=0,jetT=0,jfl=0,outT=0,mst=[];const cg=new Set();try{coins=+(localStorage.getItem('cambaleio-moedas')||0)||0}catch(e){}
function stomp(b){if(b.plugin.dead)return;b.plugin.dead=fr;b.collisionFilter={category:0,mask:0,group:0};R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x,y:-9}));ground=-99;lastJ=fr;coins++;bump('k');pickFx('stomp',b.position.x,b.position.y);sc();updHud();tm='Pisou no bicho! +1 moeda';tt=100}
function sc(){if(trainMode)return;try{localStorage.setItem('cambaleio-moedas',coins)}catch(e){}}
let trSnap=null;
function restoreTrain(){if(!trSnap)return;coins=trSnap.c;cdone.clear();trSnap.d.forEach(k=>cdone.add(k));for(const k in UP)delete UP[k];Object.assign(UP,trSnap.u);for(const k in own)delete own[k];Object.assign(own,trSnap.o);trSnap=null;try{localStorage.setItem('cambaleio-moedas',coins)}catch(e){}}
function openChest(b){if(b.position)pickFx('chest',b.position.x,b.position.y);slowT=500;slowS=.6;b.plugin.open=1;cdone.add(b.plugin.key);if(!trainMode)try{localStorage.setItem('cambaleio-baus4',JSON.stringify([...cdone]))}catch(e){}
 const r=Math.random()*100,ri2=(a,z)=>a+Math.floor(Math.random()*(z-a+1)),tr=b.plugin.tr||0,nm=['📦 Baú comum: ','🔷 Baú RARO: ','👑 Baú LENDÁRIO: '][tr];tt=320;
 const P=(k,sec)=>{pw[k]=Math.max(pw[k],sec*60)},J=sec=>{jetT=Math.max(jetT,sec*60)},C=(lo,hi,t)=>{const k=ri2(lo,hi);coins+=k;tm=nm+(t||'')+k+' moedas!'},H=()=>{hearts=Math.min(3,hearts+1)};
 const trap=()=>{coins=Math.max(0,coins-10);if(pw.sh>0)tm='🛡️ O escudo te protegeu da armadilha!';else{tm='💥 Armadilha! -10 moedas e -1 coração';hurt('O baú explodiu!',8)}};
 const ghost=()=>{const k=ri2(5,12);coins=Math.max(0,coins-k);if(pw.sh>0)tm='🛡️ O escudo segurou um fantasma!';else{hurt('Um fantasma saiu do baú!',8);tm='👻 Fantasma! -'+k+' moedas e -1 coração'}};
 const all=()=>{coins=0;acc.boots=0;jetT=0;pw.kg=pw.sp=pw.sh=pw.bal=pw.dj=0;if(acc.snorkel)loseSn('');tm='☠️ PERDEU TUDO! Moedas, itens e poderes sumiram!'};
 const ck=()=>{cp={x:R.t.position.x,y:R.t.position.y-10,l:lvl};tm=nm+'🚩 CHECKPOINT! Se você cair, volta para cá (1 vez).'};
 const TB=[
  [[38,()=>C(3,10)],[50,()=>{H();tm=nm+'💗 poção: +1 coração!'}],[62,()=>{P('sp',6);tm=nm+'⚡ super velocidade por 6s!'}],[74,()=>{P('bal',8);tm=nm+'🎈 balão por 8s: queda lenta!'}],[84,()=>{P('sh',5);tm=nm+'🛡️ escudo por 5s!'}],[90,ck],[95,trap],[98,ghost],[101,all]],
  [[18,()=>C(15,35)],[32,()=>{J(10);tm=nm+'🚀 JETPACK por 10s! Segure pular para voar!'}],[46,()=>{if(lvl===101){P('sp',5);tm=nm+'⚡ velocidade por 5s!';return}P('kg',5);tm=nm+'🦘 CANGURU por 5s! Pula mais alto e mais rápido!'}],[58,()=>{P('dj',20);tm=nm+'🪂 PULO DUPLO por 20s! Aperte pular de novo no ar.'}],[70,()=>{P('sh',10);tm=nm+'🛡️ ESCUDO por 10s!'}],[80,()=>{P('sp',10);tm=nm+'⚡ SUPER VELOCIDADE por 10s!'}],[88,()=>{H();tm=nm+'💗 poção: +1 coração!'}],[94,()=>{acc.boots=1;tm=nm+'🥾 botas anti-lava até o fim da fase!'}],[101,ck]],
  [[30,()=>C(80,150,'💎 JACKPOT! +')],[50,()=>{J(20);P('sh',10);tm=nm+'🚀 JETPACK 20s + 🛡️ escudo 10s!'}],[65,()=>{if(lvl===101){P('sp',10);tm=nm+'⚡ velocidade 10s!';return}P('kg',10);P('sp',10);tm=nm+'🦘 SUPER CANGURU 10s + ⚡ velocidade!'}],[80,()=>{hearts=3;P('sh',10);tm=nm+'💗 vida cheia + 🛡️ escudo 10s!'}],[92,()=>{P('dj',30);P('bal',15);tm=nm+'🪂 pulo duplo 30s + 🎈 balão 15s!'}],[101,()=>{C(150,250,'👑 TESOURO REAL! +');hearts=3;J(10);P('sh',8)}]]
 ];
 TB[tr].find(q=>r<q[0])[1]();
 sc();updHud()}
let tmLast=0,tmT0=0;
function drawToast(c){
 const fs=W<520?14:17,lh=fs*1.4,mw=Math.min(W-32,480)-28;
 cx.font='bold '+fs+'px "Trebuchet MS",sans-serif';
 const ls=[];let cur='';
 for(const w of String(tm).split(' ')){const t=cur?cur+' '+w:w;if(cur&&cx.measureText(t).width>mw){ls.push(cur);cur=w}else cur=t}
 if(cur)ls.push(cur);
 let tw=0;ls.forEach(l=>{tw=Math.max(tw,cx.measureText(l).width)});
 const bw=tw+28,bh=ls.length*lh+16,x=W/2-bw/2,y=H*.2+30;
 if(tt>tmLast)tmT0=fr;tmLast=tt;
 const e=Math.min(1,(fr-tmT0+1)/10),a=Math.min(1,tt/18)*e,k=.92+.08*e;
 cx.save();cx.globalAlpha=a;cx.translate(W/2,y+bh/2);cx.scale(k,k);cx.translate(-W/2,-(y+bh/2));
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,bw,bh,14);cx.fillStyle=c('--btn');cx.fill();
 cx.fillStyle=c('--btnink');cx.textAlign='center';cx.textBaseline='middle';
 ls.forEach((l,i)=>cx.fillText(l,W/2,y+8+lh*(i+.5)));
 cx.restore()}
const slUp=()=>fr-shotAt>=0&&fr-shotAt<40&&st==='play';
function drawSling(ink){
 const dt=fr-shotAt;if(!R||!slUp())return;
 const t=R.t,sx=t.position.x+face*7,sy=t.position.y-11,a=shotA,k=Math.min(1,(dt+1)/4),hx=sx+Math.cos(a)*19*k,hy=sy+Math.sin(a)*19*k;
 cx.save();cx.lineCap='round';cx.lineJoin='round';
 cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(hx,hy);cx.strokeStyle=ink;cx.lineWidth=11;cx.stroke();cx.strokeStyle=c('--skin');cx.lineWidth=7;cx.stroke();
 cx.globalAlpha*=Math.min(1,(40-dt)/10);cx.translate(hx,hy);cx.rotate(a);cx.scale(1.15,1.15);
 const pull=Math.max(0,1-dt/6),wob=Math.sin(dt*1.2)*Math.max(0,1-dt/16),px=pull>0?19-15*pull:15+wob*3;
 // elasticos (atras da madeira)
 [-1,1].forEach(q=>{cx.beginPath();cx.moveTo(19,q*8);cx.quadraticCurveTo((19+px)/2,q*3+wob*q*2,px,0);cx.strokeStyle=ink;cx.lineWidth=4;cx.stroke();cx.strokeStyle='#e8505b';cx.lineWidth=2.2;cx.stroke()});
 // cabo
 cx.beginPath();cx.moveTo(-6,-2.4);cx.lineTo(8,-3.4);cx.lineTo(8,3.4);cx.lineTo(-6,2.4);cx.closePath();
 const g=cx.createLinearGradient(0,-3.4,0,3.4);g.addColorStop(0,'#d9a063');g.addColorStop(1,'#8a5528');cx.fillStyle=g;cx.fill();cx.lineWidth=1.8;cx.strokeStyle=ink;cx.stroke();
 // forquilha
 [-1,1].forEach(q=>{const Y=()=>{cx.beginPath();cx.moveTo(6,q*1.5);cx.quadraticCurveTo(11,q*2,20,q*9)};
  Y();cx.strokeStyle=ink;cx.lineWidth=6.4;cx.stroke();Y();cx.strokeStyle=q<0?'#d9a063':'#b57a3f';cx.lineWidth=3.8;cx.stroke();
  cx.beginPath();cx.arc(19.5,q*8.6,2.3,0,7);cx.fillStyle='#5a3a1e';cx.fill();cx.lineWidth=1.2;cx.strokeStyle=ink;cx.stroke()});
 // fita no cabo
 cx.fillStyle='#2f9e8a';[1,4.5].forEach(x=>{cx.fillRect(x,-3.1,2,6.2)});cx.strokeStyle=ink;cx.lineWidth=1;cx.strokeRect(1,-3.1,5.5,6.2);
 // bolsinha + pedra
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,px-2.8,-3.6,5.6,7.2,2);cx.fillStyle='#7a4b2a';cx.fill();cx.lineWidth=1.3;cx.strokeStyle=ink;cx.stroke();
 if(pull>.05){cx.beginPath();cx.arc(px+1.5,0,3.4,0,7);cx.fillStyle='#9aa0ab';cx.fill();cx.lineWidth=1.5;cx.strokeStyle=ink;cx.stroke();cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.arc(px+.6,-1,1,0,7);cx.fill()}
 // riscos de vento no disparo
 if(dt<7){cx.globalAlpha*=1-dt/7;cx.strokeStyle='#fff';cx.lineWidth=1.6;[-4,0,4].forEach(y=>{cx.beginPath();cx.moveTo(24+dt*2,y);cx.lineTo(33+dt*3,y*1.3);cx.stroke()})}
 // mao (punho) segurando o cabo
 cx.restore();
 cx.save();cx.translate(hx,hy);cx.beginPath();cx.arc(0,0,4.4,0,7);cx.fillStyle=c('--skin');cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();cx.restore()}
let kgA=0,kgOx=-9,kgU=0,kgPs=0,kgSv=0,kgOff=45,kgY=0,kgS=null;const KGK=1.55;
function drawKg(ink){
 if(pw.kg<=0||!R){kgA=0;kgU=0;kgS=null;return}
 const t=R.t,p=t.position,vx=t.velocity.x,vy=t.velocity.y,gr=fr-ground<5,mv=gr&&Math.abs(vx)>.8;
 kgA++;
 const fy=Math.max(R.ll.bounds.max.y,R.lr.bounds.max.y)+3.5;
 if(gr)kgOff+=(fy-p.y-kgOff)*.4;
 const ty0=p.y+kgOff;if(kgA===1)kgY=ty0;kgY+=(ty0-kgY)*.45;
 const tx=-face*9;if(kgA===1)kgOx=tx;kgOx+=(tx-kgOx)*.35;
 kgSv+=(vy-kgSv)*.3;
 kgPs+=((gr?0:(kgSv<-1.5?-1:kgSv>2?1:0))-kgPs)*.2;
 if(mv)kgU=(kgU+.03+Math.min(.02,Math.abs(vx)*.004))%1;else kgU*=.9;
 const e=Math.min(1,kgA/20),f=Math.min(1,pw.kg/40);
 const cr=(mv?Math.sin(kgU*6.283)*.035:Math.sin(fr*.08)*.012)+(kgA>=20&&kgA<30?(30-kgA)/10*.1:0);
 const sy=(1-cr)+(kgPs<0?-kgPs*.05:0),sx=(1+cr)-(kgPs<0?-kgPs*.03:0);
 const yy=kgY-(1-e)*(1-e)*90-(1-f)*40;
 if(gr&&e>=1){cx.save();cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(p.x+kgOx,kgY+1,28,5,0,0,7);cx.fill();cx.restore()}
 kgS={x:p.x+kgOx,y:yy,sx:face*sx*KGK,sy:sy*KGK,f,on:e>=.9&&f>=1};
 cx.save();cx.globalAlpha=f;cx.translate(kgS.x,kgS.y);cx.scale(kgS.sx,kgS.sy);
 cx.lineWidth=1.7;cx.strokeStyle=ink;cx.lineJoin='round';cx.lineCap='round';
 const bd='#c98b4f',dk='#a96d38',lt='#efcf9f';
 const sw=Math.sin(fr*.1)*3+(mv?Math.sin(kgU*6.283)*4:0)-kgPs*6,ty=Math.min(-2,-9+sw);
 cx.fillStyle=bd;cx.beginPath();cx.moveTo(-8,-24);cx.quadraticCurveTo(-30,-22,-44,ty);cx.quadraticCurveTo(-28,-9,-6,-12);cx.closePath();cx.fill();cx.stroke();
 const leg=(ox,col)=>{const fx=ox+6+(kgPs<0?14:4)*kgPs,fy=-3.5-(kgPs<0?5:7)*Math.abs(kgPs);
  cx.fillStyle=col;cx.beginPath();cx.ellipse(ox-4,-22,11,14,.2,0,7);cx.fill();cx.stroke();
  cx.beginPath();cx.moveTo(ox-3,-14);cx.lineTo(fx-4,fy-2);cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.strokeStyle=col;cx.lineWidth=3.6;cx.stroke();
  cx.lineWidth=1.7;cx.strokeStyle=ink;cx.beginPath();cx.ellipse(fx+4,fy,10,3.6,0,0,7);cx.fillStyle=col;cx.fill();cx.stroke()};
 leg(-4,dk);
 cx.save();cx.translate(2,-34);cx.rotate(.3+kgPs*.15);cx.fillStyle=bd;cx.beginPath();cx.ellipse(0,0,12,21,0,0,7);cx.fill();cx.stroke();
 cx.fillStyle=lt;cx.beginPath();cx.ellipse(4,2,6.5,13,0,0,7);cx.fill();cx.restore();
 leg(2,bd);
 // cabeca por cima do boneco
 cx.save();cx.translate(0,-6);
 const fl=Math.sin(fr*.13)*.12-kgPs*.3;
 [[7,-67,-.25],[12,-68,.15]].forEach(([x,y,r])=>{cx.fillStyle=bd;cx.beginPath();cx.ellipse(x,y,3.2,8,r+fl,0,7);cx.fill();cx.stroke()});
 cx.fillStyle=bd;cx.beginPath();cx.ellipse(13,-55,7.5,6.5,.2,0,7);cx.fill();cx.stroke();
 cx.beginPath();cx.ellipse(21,-52,6,4,.35,0,7);cx.fill();cx.stroke();
 cx.fillStyle='#3b2a2a';cx.beginPath();cx.arc(26,-52.5,1.8,0,7);cx.fill();cx.beginPath();cx.arc(15,-57,1.6,0,7);cx.fill();
 cx.restore();cx.restore()}
// frente: bolsa + patinhas por cima do boneco (ele fica "no colo")
function drawKgFront(ink){
 if(!kgS||pw.kg<=0)return;
 cx.save();cx.globalAlpha*=kgS.f;cx.translate(kgS.x,kgS.y);cx.scale(kgS.sx,kgS.sy);
 cx.lineWidth=1.7;cx.strokeStyle=ink;cx.lineJoin='round';cx.lineCap='round';
 cx.fillStyle='#d9a56a';cx.beginPath();cx.moveTo(-5,-31);cx.quadraticCurveTo(6,-28,17,-31);cx.lineTo(16,-18);cx.quadraticCurveTo(6,-9,-4,-18);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle='#efcf9f';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(-4,-30.5);cx.quadraticCurveTo(6,-27.5,16,-30.5);cx.stroke();
 cx.strokeStyle=ink;cx.lineWidth=1.7;cx.fillStyle='#c98b4f';
 [[-3,-1],[15,1]].forEach(([x,r])=>{cx.beginPath();cx.ellipse(x,-31,3.2,5.5,r*.4,0,7);cx.fill();cx.stroke()});
 cx.restore()}
function drawFx(ink){if(!R)return;const p=R.t.position;
 if(pw.sh>0&&(pw.sh>120||fr%8<5)){cx.save();cx.beginPath();cx.arc(p.x,p.y+8,40+Math.sin(fr*.15)*2,0,7);cx.fillStyle='rgba(120,210,255,.18)';cx.fill();cx.lineWidth=3;cx.strokeStyle='rgba(90,190,255,.85)';cx.stroke();cx.restore()}
 if(pw.bal>0&&(pw.bal>120||fr%8<5)){const sw=Math.sin(fr*.05)*4,bx=p.x+sw,by=p.y-84;cx.save();cx.lineWidth=2;cx.strokeStyle=ink;cx.beginPath();cx.moveTo(p.x,p.y-26);cx.quadraticCurveTo(p.x+sw*1.5,p.y-50,bx,by+17);cx.stroke();cx.fillStyle='#ef5b6b';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(bx,by,13,17,0,0,7);cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(bx-4,by-6,3,5,.5,0,7);cx.fill();cx.restore()}}
function drawJet(ink){if(jetT<=0||!R)return;const t=R.t;cx.save();cx.translate(t.position.x,t.position.y);cx.rotate(t.angle);const bx=-face*13;cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle='#d94a4a';[-4,4].forEach(o=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,bx-4+o,-14,8,24,3);cx.fill();cx.stroke()});
 if(fr-jfl<3){[-4,4].forEach(o=>{cx.fillStyle=fr%4<2?'#ffd23f':'#ff6b2a';cx.beginPath();cx.moveTo(bx-3+o,10);cx.lineTo(bx+o,26+Math.random()*14);cx.lineTo(bx+3+o,10);cx.fill()})}cx.restore()}
const OF0={gender:'masculino',shoeT:'tênis',shirt:'#f6fafa',pat:'liso',pants:'#1f86a6',len:'bermuda',shoe:'#ffffff',hat:'nenhum',hatc:'#2b8aa3',ac:'nenhum',hair:'curto',hairc:'#5a3a2a',top:'',fz:''};
let outfit={...OF0};try{Object.assign(outfit,JSON.parse(localStorage.getItem('cambaleio-roupa')||'{}'))}catch(e){}
if(outfit.gender==='feminino'&&outfit.len==='bermuda')outfit.len='saia';
if(outfit.gender!=='feminino'&&(outfit.hair==='topete'||outfit.hair==='coque'))outfit.hair='curto';if(outfit.gender==='feminino'&&outfit.hair==='topete')outfit.hair='longo';
const PAL=['#f6fafa','#e0334c','#ffd23f','#e8c872','#3ad06a','#4f8fd8','#9b5de5','#ff8fab','#ff8a2b','#2a2a35','#8a5a3a','#ff5ad0','#c9a8ff','#7fe3d6','#d8467a'];
const HPAL=['#2a1a12','#5a3a2a','#8a5a3a','#d9a441','#e8c872','#e0334c','#9b5de5','#4f8fd8','#f6fafa','#ff8fab','#7fe3d6'];
const WRf=()=>{const F=outfit.gender==='feminino';return[['Personagem','gender',['masculino','feminino']],['Camisa','shirt',PAL],
 ['Estampa','pat',F?['liso','listras','estrela','coração','bolinhas']:['liso','listras','estrela','coração']],
 [F?'Cor da saia/calça/short':'Calça','pants',PAL],
 [F?'Roupa de baixo':'Comprimento','len',F?['saia','vestido','short','calça']:['bermuda','calça']],
 ['Cor do calçado','shoe',PAL],['Calçado','shoeT',F?['tênis','sapatilha','bota']:['tênis','cano alto','bota']],
 ['Cabelo','hair',F?['longo','franja','rabo','chiquinhas','trança','coque','curto','careca']:['careca','moicano','curto','longo']],
 ['Cor do cabelo','hairc',HPAL],
 ['Chapéu / enfeite','hat',F?['nenhum','laço','tiara','flor','boina','boné','palha','coroa','gorro']:['nenhum','boné','cartola','gorro','coroa','palha']],
 ['Acessório','ac',F?['nenhum','óculos','óculos gatinho','brincos','colar','capa','cachecol']:['nenhum','óculos','capa','cachecol']],
 ['Cor do chapéu/enfeite/acessório','hatc',PAL]]};
function wardrobe(){const box=document.getElementById('wo');box.innerHTML='';WRf().forEach(([lab,key,opts])=>{const r=document.createElement('div');r.className='r';r.textContent=lab;const o=document.createElement('div');o.className='o';
 opts.forEach(v=>{const b=document.createElement('button');if(v[0]==='#'){b.className='c';b.style.background=v;b.setAttribute('aria-label',v)}else b.textContent=v;if(outfit[key]===v)b.classList.add('s');
  b.onclick=()=>{outfit[key]=v;if(key==='hat'||key==='shirt')outfit.fz='';if(key==='gender')setGender(v);try{localStorage.setItem('cambaleio-roupa',JSON.stringify(outfit))}catch(e){}if(key==='gender'){wardrobe();return}o.querySelectorAll('button').forEach(x=>x.classList.remove('s'));b.classList.add('s')};o.append(b)});box.append(r,o)})}
const wp=document.getElementById('wp');
function openP(m){if(paused&&pmode===m){closeP();return}paused=true;pmode=m;wp.hidden=false;wp.classList.toggle('shop',m==='pet');for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;wp.querySelector('h3').textContent=m==='pet'?'🛒 Loja de Equipamentos':'👕 Guarda-roupa';m==='pet'?petshop():wardrobe()}
function closeP(){paused=!document.getElementById('menu').hidden;pmode='';wp.hidden=true}

document.getElementById('wx').onclick=closeP;
function shirtPat(ink){if(outfit.pat==='liso')return;cx.save();cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.clip();
 if(outfit.pat==='bolinhas'){cx.fillStyle='rgba(255,255,255,.75)';[[-5,-10],[4,-8],[-2,-1],[6,3],[-6,6],[1,11]].forEach(([x,y])=>{cx.beginPath();cx.arc(x,y,2.2,0,7);cx.fill()})}
 else if(outfit.pat==='listras'){cx.fillStyle='rgba(0,0,0,.28)';for(let yy=-15;yy<16;yy+=8)cx.fillRect(-11,yy,22,3.5)}
 else{cx.lineWidth=1.2;cx.strokeStyle=ink;cx.beginPath();if(outfit.pat==='estrela'){cx.fillStyle='#ffd23f';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3.4:8;cx.lineTo(Math.cos(a)*r,-4+Math.sin(a)*r)}cx.closePath()}
  else{cx.fillStyle='#ff6b8a';cx.moveTo(0,4);cx.bezierCurveTo(-10,-4,-5,-12,0,-6);cx.bezierCurveTo(5,-12,10,-4,0,4)}cx.fill();cx.stroke()}cx.restore()}
function roupaDeCima(ink){const t=outfit.top;if(!t)return;cx.save();cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.clip();cx.strokeStyle=ink;cx.lineWidth=1.3;
 const L=(p,f)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));if(f){cx.closePath();cx.fillStyle=f;cx.fill()}cx.stroke()},bola=(x,y,r,f)=>{cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=f;cx.fill();cx.stroke()};
 if(t==='jaqueta'){L([[-6,-17],[0,-10],[6,-17]],'#1f8a4a');L([[0,-10],[0,16]]);L([[-8,3],[-3,3],[-3,7]]);L([[8,3],[3,3],[3,7]]);bola(0,-8,1.8,'#ffd23f')}
 if(t==='tunica'){cx.fillStyle='#ffd23f';cx.fillRect(-2.5,-17,5,34);cx.fillRect(-10,4,20,4);L([[-2.5,-17],[-2.5,16]]);L([[2.5,-17],[2.5,16]]);bola(0,6,2.8,'#e0334c')}
 if(t==='terno'){L([[-5,-17],[0,1],[5,-17]],'#f6fafa');L([[-1.6,-13],[1.6,-13],[2.6,0],[0,4],[-2.6,0]],'#e0334c')}
 if(t==='capuz'){cx.beginPath();cx.ellipse(0,-14,10,5,0,0,7);cx.fillStyle='#7a42c4';cx.fill();cx.stroke();L([[-3,-10],[-3.4,-1]]);L([[3,-10],[3.4,-1]]);L([[-6,6],[6,6],[8,13],[-8,13],[-6,6]])}
 cx.restore()}
function hairTails(k,ink){const f=-face,hc=outfit.hairc;cx.lineWidth=2.4;cx.strokeStyle=ink;cx.fillStyle=hc;
 const el=(x,y,rx,ry,r,col)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,r||0,0,7);cx.fillStyle=col||hc;cx.fill();cx.stroke()};
 if(k==='rabo'){el(f*13,4,5,11,f*.35);el(f*11,-5,3,3,0,'#e0334c')}
 else if(k==='chiquinhas'){[-1,1].forEach(s=>{el(s*13,6,4.5,10,s*.3);el(s*11,-3,2.6,2.6,0,'#e0334c')})}
 else{for(let i=0;i<4;i++)el(f*(11+i*.6),-1+i*7,4.6-i*.4,4.2);el(f*13,22,2.6,2.6,0,'#e0334c')}}
function drawHair(ink,front){const k=outfit.hair,hc=outfit.hairc;if(k==='careca')return;cx.lineJoin='round';cx.lineWidth=2.4;cx.strokeStyle=ink;cx.fillStyle=hc;
 if(!front){if(k==='rabo'||k==='chiquinhas'||k==='trança')hairTails(k,ink);if(k==='longo'||k==='franja'){cx.beginPath();const d=k==='longo'?8:0;cx.moveTo(-12.5,-2);cx.quadraticCurveTo(-15,10+d,-12,17+d);cx.quadraticCurveTo(-8,18+d,-6.5,14+d);cx.lineTo(-6.5,2);cx.lineTo(6.5,2);cx.lineTo(6.5,14+d);cx.quadraticCurveTo(8,18+d,12,17+d);cx.quadraticCurveTo(15,10+d,12.5,-2);cx.arc(0,-2,12.5,0,Math.PI,true);cx.closePath();cx.fill();cx.stroke()}return}
 if(k==='moicano'){cx.save();cx.globalAlpha*=.35;cx.beginPath();cx.arc(0,-1,10.5,Math.PI,2*Math.PI);cx.quadraticCurveTo(0,-9,-10.5,-1);cx.fill();cx.restore();cx.lineWidth=1.7;cx.beginPath();[[-3.2,-4.5],[-5,-11],[-5,-16],[-3,-15],[-2.5,-19.5],[-.5,-17.5],[1,-21],[2.5,-17.5],[5,-19],[5,-15],[5,-11],[3.2,-4.5]].forEach(([x,y])=>cx.lineTo(x,y));cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#e8bd55';cx.beginPath();[[-4,-15.2],[-3,-15],[-2.5,-19.5],[-.5,-17.5],[1,-21],[2.5,-17.5],[4.5,-18.5],[4.3,-15],[0,-13.5]].forEach(([x,y])=>cx.lineTo(x,y));cx.closePath();cx.fill();return}
 if(k==='espetado'){cx.lineWidth=2;cx.beginPath();[[-11,0],[-15,-9],[-10,-8],[-10,-17],[-4,-12],[0,-21],[4,-12],[10,-17],[10,-8],[15,-9],[11,0],[7,-5],[0,-6],[-7,-5]].forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fill();cx.stroke();return}
 if(k==='coque'){cx.beginPath();cx.arc(0,-14,5,0,7);cx.fill();cx.stroke()}
 cx.beginPath();cx.moveTo(-11.6,0);cx.arc(0,-1,11.6,Math.PI,2*Math.PI);cx.lineTo(11,-3);cx.quadraticCurveTo(6,-7.6,1,-5.6);cx.quadraticCurveTo(-4,-7.6,-11,-3);cx.closePath();cx.lineWidth=1.7;cx.fill();cx.stroke();cx.lineWidth=2.4;
 if(k==='franja'){cx.beginPath();cx.moveTo(-11,-2);cx.quadraticCurveTo(0,-6.5,11,-2);cx.lineTo(11,-8);cx.lineTo(-11,-8);cx.closePath();cx.fill();cx.stroke()}
 if(k==='topete'){cx.beginPath();cx.moveTo(-5,-11);cx.quadraticCurveTo(0,-21,8,-14);cx.quadraticCurveTo(3,-13,5,-10);cx.closePath();cx.fill();cx.stroke()}
 cx.fillStyle='rgba(255,255,255,.28)';cx.beginPath();cx.ellipse(-4.5,-9.4,3.2,1.2,-.4,0,7);cx.fill()}
function femFace(ink,d){cx.save();cx.lineCap='round';cx.strokeStyle='#3b2a2a';cx.lineWidth=1.5;cx.beginPath();[-4.4,4.4].forEach(x=>{const s=x<0?-1:1,ex=x+d*.8;cx.moveTo(ex+s*3.2,-.8);cx.lineTo(ex+s*5.6,-3);cx.moveTo(ex+s*3.6,1);cx.lineTo(ex+s*6,.4)});cx.stroke();cx.fillStyle='#d8467a';cx.beginPath();cx.ellipse(d*.6,5.6,2.6,1.3,0,0,7);cx.fill();cx.restore()}
function bottoms(o,ink){const F=o.gender==='feminino',L=F&&o.len==='bermuda'?'saia':o.len;
 if(L==='saia'||L==='vestido'){cx.fillStyle=L==='vestido'?o.shirt:o.pants;cx.beginPath();cx.moveTo(-10,L==='vestido'?1:3);cx.lineTo(10,L==='vestido'?1:3);cx.lineTo(L==='vestido'?17:15,L==='vestido'?21:17);cx.lineTo(L==='vestido'?-17:-15,L==='vestido'?21:17);cx.closePath();cx.fill();cx.lineWidth=2.2;cx.strokeStyle=ink;cx.stroke()}
 else{cx.fillStyle=o.pants;cx.beginPath();cx.moveTo(-10,5);cx.lineTo(10,5);cx.lineTo(10,9);cx.arcTo(10,17,2,17,8);cx.lineTo(-2,17);cx.arcTo(-10,17,-10,9,8);cx.closePath();cx.fill();cx.lineWidth=2.2;cx.strokeStyle=ink;cx.stroke()}}
function drawShoe(px,py,a,dir,col,ink,t){cx.save();cx.lineCap='round';
 if(t==='cano alto'){cx.translate(px,py);cx.rotate(a);cx.lineJoin='round';cx.beginPath();cx.moveTo(-4,-7);cx.lineTo(4,-7);cx.lineTo(4,-2);cx.quadraticCurveTo(7,-1,6.5,3.5);cx.lineTo(-6.5,3.5);cx.quadraticCurveTo(-7,-1,-4,-2);cx.closePath();cx.fillStyle=col;cx.fill();cx.fillStyle='#fff';cx.fillRect(-5.8,1.2,11.6,2.3);cx.lineWidth=1.8;cx.strokeStyle=ink;cx.stroke();cx.restore();return}
 if(t==='bota'){const ux=Math.sin(a),uy=-Math.cos(a);cx.beginPath();cx.moveTo(px,py);cx.lineTo(px+ux*10,py+uy*10);cx.strokeStyle=ink;cx.lineWidth=11;cx.stroke();cx.strokeStyle=col;cx.lineWidth=7;cx.stroke()}
 cx.beginPath();cx.ellipse(px,py,t==='sapatilha'?5.5:6.5,t==='sapatilha'?3.6:4.5,a,0,7);cx.fillStyle=col;cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();
 if(t==='sapatilha'){cx.fillStyle='#ff6b8a';cx.beginPath();cx.arc(px+dir*3,py-1,1.6,0,7);cx.fill()}cx.restore()}
function accFem(ink){const hc=outfit.hatc;
 if(outfit.ac==='óculos gatinho'){cx.save();cx.lineJoin='round';cx.fillStyle='#16161e';cx.strokeStyle=hc;cx.lineWidth=1.7;[-1,1].forEach(s=>{cx.beginPath();cx.moveTo(s*10.5,-4.5);cx.lineTo(s*1.5,-2);cx.lineTo(s*2,3.6);cx.lineTo(s*9.5,3.6);cx.closePath();cx.fill();cx.stroke()});cx.beginPath();cx.moveTo(-1.5,-1);cx.lineTo(1.5,-1);cx.stroke();cx.restore()}
 if(outfit.ac==='brincos'){cx.save();cx.fillStyle='#ffd23f';cx.strokeStyle=ink;cx.lineWidth=1.5;[-1,1].forEach(s=>{cx.beginPath();cx.arc(s*11.4,5.8,2.2,0,7);cx.fill();cx.stroke()});cx.restore()}}
function drawHat(ink){const neg=gNeg===null?myPts<0:gNeg,h=neg?'__neg':outfit.hat,hc=outfit.hatc,f=face;if(outfit.gender==='feminino')femFace(ink,f);accFem(ink);cx.lineJoin='round';cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle=hc;
 if(outfit.ac==='óculos'){cx.fillStyle='#16161e';[-9.5,1.5].forEach(x=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,-2.5,8,6,2.5);cx.fill()});cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-1.5,-.5);cx.lineTo(1.5,-.5);cx.stroke();cx.fillStyle=hc;cx.lineWidth=2.5}
 const dome=(y,r)=>{cx.beginPath();cx.arc(0,y,r,Math.PI,0);cx.closePath();cx.fill();cx.stroke()};
 if(h==='__neg'){cx.beginPath();cx.moveTo(-10,-7);cx.lineTo(10,-7);cx.lineTo(1,-33);cx.closePath();cx.fillStyle='#f4e7b2';cx.fill();cx.stroke();cx.fillStyle='#d6362f';cx.beginPath();cx.moveTo(-10,-7);cx.lineTo(10,-7);cx.lineTo(8.6,-11);cx.lineTo(-8.6,-11);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#d6362f';cx.font='bold 10px sans-serif';cx.textAlign='center';cx.fillText('L',0,-15)}
 else if(h==='boné'){dome(-5,11.5);cx.beginPath();cx.ellipse(f*10,-5.5,8,2.6,0,0,7);cx.fill();cx.stroke()}
 else if(h==='gorro'){dome(-5,11.8);cx.fillStyle='rgba(0,0,0,.22)';cx.fillRect(-11.8,-9,23.6,4);cx.fillStyle='#fff';cx.beginPath();cx.arc(0,-18,3.8,0,7);cx.fill();cx.stroke()}
 else if(h==='cartola'){cx.beginPath();cx.moveTo(-8.5,-8);cx.lineTo(-10,-27);cx.lineTo(10,-27);cx.lineTo(8.5,-8);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#d6362f';cx.fillRect(-8.8,-14,17.6,4);cx.fillStyle=hc;cx.beginPath();cx.ellipse(0,-8,14.5,3,0,0,7);cx.fill();cx.stroke()}
 else if(h==='coroa'){cx.beginPath();cx.moveTo(-9,-8);cx.lineTo(-9,-19);cx.lineTo(-4.5,-13);cx.lineTo(0,-21);cx.lineTo(4.5,-13);cx.lineTo(9,-19);cx.lineTo(9,-8);cx.closePath();cx.fill();cx.stroke()}
 else if(h==='tiara'){cx.lineCap='round';cx.beginPath();cx.arc(0,-1,11.5,Math.PI*1.1,Math.PI*1.9);cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.strokeStyle=hc;cx.lineWidth=3.2;cx.stroke();cx.fillStyle='#7fffee';cx.lineWidth=1.8;cx.strokeStyle=ink;cx.beginPath();cx.moveTo(0,-16);cx.lineTo(3,-12.5);cx.lineTo(0,-9);cx.lineTo(-3,-12.5);cx.closePath();cx.fill();cx.stroke()}
 else if(h==='flor'){const fx=7*f,fy=-10;cx.lineWidth=2;for(let k=0;k<5;k++){const a=k*1.2566;cx.beginPath();cx.arc(fx+Math.cos(a)*3.6,fy+Math.sin(a)*3.6,3,0,7);cx.fillStyle=hc;cx.fill();cx.stroke()}cx.beginPath();cx.arc(fx,fy,2.4,0,7);cx.fillStyle='#ffd23f';cx.fill();cx.stroke()}
 else if(h==='boina'){cx.beginPath();cx.ellipse(2*f,-9,13,6,-.12*f,0,7);cx.fill();cx.stroke();cx.beginPath();cx.arc(3*f,-15,2,0,7);cx.fill();cx.stroke()}
 else if(h==='laço'){const bx=6*f,by=-12;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx+10,by-7);cx.lineTo(bx+10,by+7);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx-10,by-7);cx.lineTo(bx-10,by+7);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.arc(bx,by,3.2,0,7);cx.fill();cx.stroke()}
 else if(h==='palha'){cx.beginPath();cx.ellipse(0,-8,19,4.5,0,0,7);cx.fill();cx.stroke();dome(-8,10.5);cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(-10.4,-12,20.8,3.2)}}
function drawScarf(ink){if(outfit.ac==='colar'&&R){const t=R.t;cx.save();cx.translate(t.position.x,t.position.y);cx.rotate(t.angle);cx.strokeStyle=ink;cx.fillStyle='#ffd23f';cx.lineWidth=.9;for(let i=0;i<=8;i++){const u=i/8;cx.beginPath();cx.arc(-8.5+17*u,-16+30*u*(1-u),1.5,0,7);cx.fill();cx.stroke()}cx.fillStyle=outfit.hatc;cx.lineWidth=1.3;cx.beginPath();cx.moveTo(0,-2.5);cx.bezierCurveTo(-6.5,-6.5,-3.5,-11,0,-7.5);cx.bezierCurveTo(3.5,-11,6.5,-6.5,0,-2.5);cx.fill();cx.stroke();cx.restore();return}if(outfit.ac!=='cachecol')return;const t=R.t;cx.save();cx.translate(t.position.x,t.position.y);cx.rotate(t.angle);cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle=outfit.hatc;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-11,-19,22,7,3.5);cx.fill();cx.stroke();
 const tl=-face*Math.min(8,Math.abs(t.velocity.x)*2);cx.beginPath();cx.moveTo(-face*9,-13);cx.lineTo(-face*3,-13);cx.lineTo(-face*3+tl,3+Math.sin(fr*.25)*2);cx.lineTo(-face*9+tl,3);cx.closePath();cx.fill();cx.stroke();cx.restore()}

// ---- abaixar, mãos na corda e cambalhota (só visual) ----
let agach=0,giro=0,giroDir=1;
const GIRO=34,giroAng=()=>{if(giro<=0)return 0;const u=1-giro/GIRO;return giroDir*u*u*(3-2*u)*Math.PI*2};
function maoNaCorda(){const q=hang>=0?ropes[hang]:null;if(!q)return 0;const l=q.len-22;return[Math.round(q.ax+l*Math.sin(q.th)),Math.round(q.ay+l*Math.cos(q.th)),Math.round(q.th*100)/100]}
const animAtual=()=>({a:Math.round(agach*100)/100,r:Math.round(giroAng()*100)/100,m:maoNaCorda()});
const pontas=(b,w,len)=>{const l=(len-w)/2,dx=-Math.sin(b.angle)*l,dy=Math.cos(b.angle)*l,p=b.position;return[p.x-dx,p.y-dy,p.x+dx,p.y+dy]};
function traco(w,col,ink){cx.strokeStyle=ink;cx.lineWidth=w+4;cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.stroke()}
// perna com o joelho dobrado; d = quanto o corpo desceu (a tela já está deslocada em d)
function pernaDobrada(b,d,dir,col,ink){const[x1,y1,x2,y2]=pontas(b,8,28),py=y2-d,k=(x1+x2)/2+dir*d*.95;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(k,(y1+py)/2);cx.lineTo(x2,py);traco(8,col,ink);return[x2,py]}
function bracoNaCorda(b,lado,mao,col,ink){const[x,y]=pontas(b,7,24),th=mao[2]||0,d=lado>0?7:0,hx=mao[0]+d*Math.sin(th),hy=mao[1]+d*Math.cos(th); // as duas mãos ficam na linha da corda
 cx.lineCap='round';cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+lado*15,y-13,hx,hy);traco(7,col,ink);cx.beginPath();cx.arc(hx,hy,4.5,0,7);cx.fillStyle=col;cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()}
function mkRag(x,y){
 const O=()=>({collisionFilter:{group:-1},friction:.1,restitution:0});
 const m=(b,l)=>{b.label=l;b.plugin={r:1};return b};
 const t=m(Bodies.rectangle(x,y,16,32,O()),'torso');
 const h=m(Bodies.circle(x,y-24,10,O()),'head');
 const al=m(Bodies.rectangle(x-8,y-4,6,24,O()),'arm'),ar=m(Bodies.rectangle(x+8,y-4,6,24,O()),'arm');
 const ll=m(Bodies.rectangle(x-4,y+28,8,26,O()),'leg'),lr=m(Bodies.rectangle(x+4,y+28,8,26,O()),'leg');
 const C=(a,b,pa,pb,s)=>Constraint.create({bodyA:a,bodyB:b,pointA:pa,pointB:pb,stiffness:s,length:0});
 const cs=[C(t,h,{x:0,y:-16},{x:0,y:8},.95),C(t,al,{x:-8,y:-12},{x:0,y:-10},.5),C(t,ar,{x:8,y:-12},{x:0,y:-10},.5),C(t,ll,{x:-4,y:16},{x:0,y:-12},.9),C(t,lr,{x:4,y:16},{x:0,y:-12},.9)];
 const parts=[al,ar,ll,lr,t,h];
 Composite.add(world,[...parts,...cs]);
 return {t,h,al,ar,ll,lr,parts};
}

const PWL=[['kg','🦘','#e8a24a'],['sp','⚡','#ffd23f'],['sh','🛡️','#5ab9ff'],['bal','🎈','#ef5b6b'],['dj','🪂','#8be28b'],['jet','🚀','#ff7a3d'],['sn','🤿','#4fc3e0']],pcEl={},pcMax={};let hSig='',hHeart=-1,hCoin=-1;
function updMb(){try{const t=lvl<0?'Sair do jogo':'🌀 Voltar ao lobby';document.getElementById('mbo').textContent=t}catch(e){}}
function updHud(){updMb();try{
 const hh=document.getElementById('hh'),hs=document.getElementById('hs'),hw=document.getElementById('hw');if(!hh||!hs||!hw)return;
 {const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));hud.innerHTML=lvl<0?'🏠 Lobby':(trainMode?'🎯 Treino '+botDifLabel()+' • ':'')+(lvl===99?'🌪️ A Grande Cambaleada':lvl===98?'🌳 Amazônia':lvl===100?'🌴 Percurso':'<span class="fb">Fase <b>BETA</b></span>')+' • '+esc(TM.n)}
 if(hh.children.length!==3){hh.innerHTML='<span>❤️</span><span>❤️</span><span>❤️</span>';hHeart=-1}
 const hv=Math.max(0,Math.min(3,hearts));
 for(let i=0;i<3;i++){const e=hh.children[i];e.classList.toggle('off',i>=hv);
  if(hHeart>=0&&hv!==hHeart&&i===(hv<hHeart?hv:hv-1)){e.classList.remove('hit','gain');void e.offsetWidth;e.classList.add(hv<hHeart?'hit':'gain')}}
 hh.classList.toggle('low',hv===1);hHeart=hv;
 const sig=[coins,kills,ST.r|0,acc.snorkel?1:0,acc.boots?1:0,cp&&cp.l===lvl?1:0].join();
 if(sig!==hSig){hs.innerHTML='<div class="hp'+(coins!==hCoin&&hCoin>=0?' bump':'')+'">🪙 '+coins+'</div><div class="hp">⚔️ '+kills+'</div><div class="hp" title="Partidas completadas" aria-label="Partidas completadas">🏁 '+(ST.r|0)+'</div>'+(acc.boots?'<div class="hp">🥾</div>':'')+(acc.snorkel?'<div class="hp">🤿</div>':'')+(cp&&cp.l===lvl?'<div class="hp">🚩</div>':'');hSig=sig;hCoin=coins}
 const vals={kg:pw.kg,sp:pw.sp,sh:pw.sh,bal:pw.bal,dj:pw.dj,jet:jetT,sn:snOn?snT:0};
 for(const [k,ic,col] of PWL){const v=vals[k]||0;let e=pcEl[k];
  if(v>0){if(v>(pcMax[k]||0))pcMax[k]=v;
   if(!e){e=pcEl[k]=document.createElement('div');e.className='pc';e.style.setProperty('--c',col);e.innerHTML='<span class="pi">'+ic+'</span><span class="pn"></span><i class="pbar"><b></b></i>';hw.appendChild(e)}
   const t=Math.ceil(v/60)+'s',pt=e.children[1];if(pt.textContent!==t)pt.textContent=t;
   e.classList.toggle('low',v<180);e.querySelector('b').style.width=Math.min(100,v/pcMax[k]*100)+'%'}
  else if(e){e.remove();delete pcEl[k];pcMax[k]=0}}
}catch(e){}}
setInterval(updHud,250);
function load(n){
 clearTimeout(timer);
 Composite.clear(world,false);
 const L=LV[n]||(LV[n]=gen(n));applyTheme(L.th||0);saws=[];fish=[];birds=[];levers=[];LT=L.lt||Math.max(330,620-n*35);stam=100;gb=null;st='play';msg='';acc={};air=70;pools=[];snOn=0;snT=0;inv=0;jetT=0;pw={kg:0,sp:0,bal:0,sh:0,dj:0};outT=0;pw.sh=UP.sh*180;pw.dj=UP.dj*300;
 L.p.forEach(([x,y,w])=>{const b=Bodies.rectangle(x+w/2,y+100,w,200,{isStatic:true,friction:.8});b.label='solid';Composite.add(world,b)});
 (L.wt||[]).forEach(([x,y,w,d])=>{d=d||90;const hl2=(L.hl||[]).filter(h=>h[0]>=x&&h[0]<x+w).sort((a,b)=>a[0]-b[0]);let cu=x;const segs=[];
  hl2.forEach(h=>{if(h[0]>cu)segs.push([cu,h[0]-cu,y+d]);segs.push([h[0],h[2],y+d+h[3]]);cu=h[0]+h[2]});if(x+w>cu)segs.push([cu,x+w-cu,y+d]);
  segs.forEach(([sx,sw,sy])=>{const f=Bodies.rectangle(sx+sw/2,sy+100,sw,200,{isStatic:true,friction:.8});f.label='solid';Composite.add(world,f)});
  const b=Bodies.rectangle(x+w/2,y+d/2,w,d,{isStatic:true,isSensor:true});b.label='wt';Composite.add(world,b);pools.push({x,y,w,h:d});
  hl2.forEach(h=>{const sb=Bodies.rectangle(h[0]+h[2]/2,y+d+h[3]/2,h[2],h[3],{isStatic:true,isSensor:true});sb.label='wt';sb.plugin={sub:1};Composite.add(world,sb);pools.push({x:h[0],y:y+d,w:h[2],h:h[3]})})});
 (L.lg||[]).forEach(([x,y,w])=>{const b=Bodies.rectangle(x+w/2,y+100,w,200,{isStatic:true,friction:.8});b.label='solid';Composite.add(world,b)});
 (L.lv||[]).forEach(([x,y,w])=>{const f=Bodies.rectangle(x+w/2,y+130,w,200,{isStatic:true,friction:.8});f.label='solid';const b=Bodies.rectangle(x+w/2,y+15,w,30,{isStatic:true,isSensor:true});b.label='lava';Composite.add(world,[f,b])});
 (L.it||[]).forEach(([x,y,k])=>{const b=Bodies.circle(x,y,24,{isStatic:true,isSensor:true});b.label='item';b.plugin={k};Composite.add(world,b)});
 gates=[];camY=0;camB=null;tt=0;
 (L.sg||[]).forEach(([x,y])=>{const b=Bodies.rectangle(x,y-8,46,16,{isStatic:true,isSensor:true});b.label='spring';b.plugin={t:0};Composite.add(world,b)});
 (L.gt||[]).forEach(([gx,gy],i)=>{const b=Bodies.rectangle(gx,gy-190,26,380,{isStatic:true,friction:.2});b.label='gate';b.plugin={i};Composite.add(world,b);gates.push({b,x:gx,y:gy,off:0,open:0})});
 (L.lev||[]).forEach(([lx,ly,gi])=>{const b=Bodies.rectangle(lx,ly-22,34,44,{isStatic:true,isSensor:true});b.label='lever';b.plugin={i:gi,on:0,t:0,a:-1};Composite.add(world,b);levers.push(b)});
 brs=(L.lb||[]).map(([lx,ly,bx,bw,by],i)=>{const b=Bodies.rectangle(lx,ly-22,34,44,{isStatic:true,isSensor:true});b.label='lever';b.plugin={br:i,on:0,t:0,a:-1};Composite.add(world,b);levers.push(b);return {x:bx,w:bw,y:by,n:Math.ceil(bw/40),k:0,on:0}});
 tnts=[];booms=[];spl=[];wasW=0;
 mst=(L.ms||[]).map(([x,y,w,ax,ay,v])=>{const b=Bodies.rectangle(x,y+11,w,22,{isStatic:true,friction:1});b.label='rock';b.plugin={ms:1,carry:-99,x,y:y+11,ax,ay,v,px:x,py:y+11};Composite.add(world,b);return b});
 (L.rk||[]).forEach(([x,y,w,h])=>{const b=Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Composite.add(world,b)});
 (L.co||[]).forEach(([x,y],i)=>{const key=n+':c'+i;if(cg.has(key))return;const b=Bodies.circle(x,y,13,{isStatic:true,isSensor:true});b.label='coin';b.plugin={got:0,key};Composite.add(world,b)});
 (L.fi||[]).forEach(([x,y,x0,x1,y0,y1],i)=>{const b=Bodies.circle(x,y,11,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k:'fish',dir:1};Composite.add(world,b);fish.push({b,x,y,x0,x1,y0,y1,by:y,sp:.7+hs(i+x)*.5,dir:1,ph:i*2})});
 crumbs=(L.cb||[]).map(([x,y,w,st])=>{const b=Bodies.rectangle(x+w/2,y+10,w,20,{isStatic:true,friction:.8});b.label='crumb';b.plugin={t:0,gone:0,x,y,w,st};Composite.add(world,b);return b});
 (L.ht||[]).forEach(([x,y])=>{const b=Bodies.circle(x,y,18,{isStatic:true,isSensor:true});b.label='heart';b.plugin={got:0};Composite.add(world,b)});currents=(L.cu||[]).map(([x,y,w,h,vx,vy,ar])=>({x,y,w,h,vx,vy,a:ar}));(L.bu||[]).forEach(([x,y])=>{const b=Bodies.circle(x,y,18,{isStatic:true,isSensor:true});b.label='bub';b.plugin={got:0};Composite.add(world,b)});
 (L.ch||[]).forEach(([x,y,tr],i)=>{const key=n+':'+i,b=Bodies.rectangle(x,y-16,40,32,{isStatic:true,isSensor:true});b.label='chest';b.plugin={open:cdone.has(key)?1:0,key,tr:tr||0};Composite.add(world,b)});
 (L.tn||[]).forEach(([x,y])=>{const b=Bodies.rectangle(x,y,32,42,{density:.0012,friction:.6,restitution:0});b.label='tnt';b.plugin={lit:0};Composite.add(world,b);tnts.push(b)});
 (L.bd||[]).forEach(([x,y,ax,ay,v,ph],bi)=>{const fk=FL[L.bio?bioAt(L,x):(L.th||0)]||['bird'],k=n>0?fk[bi%fk.length]:'bird',b=Bodies.circle(x,y,13,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k,an:k!=='bird'?1:0,dir:1};Composite.add(world,b);birds.push({b,x,y,ax,ay,v,ph})});
 gms=[];{const th0=L.th||0;
 L.p.forEach(([x,y,w],i)=>{const th=L.pth?L.pth[i]:th0,wk=n>0?(WK[th]||WK[0]):['goomba'],hg=n>0&&HG.includes(th);if(i>0&&w>=170&&hs(n*31+i)<.7){const k=wk[Math.floor(hs(n*13+i*7)*wk.length)],b=Bodies.rectangle(x+w/2,y-12,28,24,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k,walk:1,an:k!=='goomba'?1:0,dir:1};Composite.add(world,b);gms.push({b,x0:x+16,x1:x+w-16,y:y-12,d:1,sp:SP[k]||.9})}
  if(hg&&i>0&&i<L.p.length-1&&w>=220&&hs(n*19+i*5)<.5){const sx=x+w*.55,b=Bodies.circle(sx,y-95,14,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k:'aranha',an:1,top:y-300,c:th===1?'#8a5a2a':'#4a3a5a'};Composite.add(world,b);saws.push({b,x:sx,y:y-95,ax:0,ay:50,v:.03+hs(i+n)*.02})}})}
 L.sp.forEach(([x,y])=>{const b=Bodies.rectangle(x,y-8,40,16,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k:'spike'};Composite.add(world,b)});
 L.cr.forEach(([x,y])=>{const b=Bodies.rectangle(x,y,40,40,{density:.0015,friction:.6});b.label='crate';b.plugin={sx:x,sy:y};Composite.add(world,b)});
 L.sw.forEach(([x,y,ax,ay,v])=>{const b=Bodies.circle(x,y,24,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k:'saw'};Composite.add(world,b);saws.push({b,x,y,ax,ay,v})});
 (L.cs||[]).forEach(([x,y,ax,ay,v,vt])=>{const b=Bodies.rectangle(x,y,vt?20:70,vt?70:20,{isStatic:true,isSensor:true});b.label='hz';b.plugin={k:'chainsaw',vt};Composite.add(world,b);saws.push({b,x,y,ax,ay,v})});
 ropes=(L.ro||[]).map(([ax,ay,len])=>({ax,ay,len,th:.8,w:0}));hang=-1;rcd=0;agach=0;giro=0;
 climbs=(L.cl||[]).map(([x,y,h])=>({x:x-20,y,w:20,h}));zones=[];
 const Z=(a,b,k)=>zones.push({a:a-230,b:b+230,k});
 (L.wt||[]).forEach(([x,y,w])=>Z(x,x+w,'water'));(L.lv||[]).forEach(([x,y,w])=>Z(x,x+w,'lava'));(L.cs||[]).forEach(q=>Z(q[0]-q[2],q[0]+q[2],'saw'));
 climbs.forEach(c=>Z(c.x,c.x+c.w,'climb'));L.sw.forEach(q=>Z(q[0]-q[2],q[0]+q[2],'blade'));L.sp.forEach(q=>Z(q[0],q[0],'spike'));
 const g=Bodies.rectangle(L.g[0],L.g[1]-70,24,140,{isStatic:true,isSensor:true});g.label='goal';Composite.add(world,g);
 [[-14,L.g[1]-300],[L.g[0]+26,L.g[1]-300]].forEach(([wx,wy])=>{const w=Bodies.rectangle(wx,wy,28,900,{isStatic:true,friction:0});w.label='solid';Composite.add(world,w)});
 R=mkRag(n<0?868:60,330);if(n<0)prof=90;mkPet();
 updHud();if(n===0&&!shopHint){shopHint=1;tm='Você tem 3 corações: cuidado com o que encostar!';tt=220}
}
const SHOPX=212,PD={cobra:[40,12],cavalo:[46,34],cabra:[32,24]},PETS=[['nenhum','Sem pet'],['cobra','🐍 Cobra'],['cavalo','🐴 Cavalo'],['cabra','🐐 Cabra']];
let UP={sp:0,sh:0,dj:0},own={nenhum:1};try{Object.assign(UP,JSON.parse(localStorage.getItem('cambaleio-up')||'{}'));Object.assign(own,JSON.parse(localStorage.getItem('cambaleio-own')||'{}'))}catch(e){}
const UPG=[['sp','⚡ Velocidade +10%',[30,60,100]],['sh','🛡️ Escudo no início da fase',[40,80,120]],['dj','🪂 Pulo duplo no início da fase',[50,90,140]]],PRICE={cobra:40,cabra:80,cavalo:120};
function sv(){if(trainMode)return;try{localStorage.setItem('cambaleio-up',JSON.stringify(UP));localStorage.setItem('cambaleio-own',JSON.stringify(own))}catch(e){}}
function petshop(){const box=document.getElementById('wo');box.innerHTML='';own[petType]=1;
 const H=t=>{const r=document.createElement('div');r.className='r';r.textContent=t;box.append(r)},O=()=>{const o=document.createElement('div');o.className='o';box.append(o);return o};
 H('Suas moedas: 🪙 '+coins+(shopMsg?'  — '+shopMsg:''));H('Melhorias (valem para sempre)');let o=O();
 UPG.forEach(([k,lab,pr])=>{const b=document.createElement('button'),lv=UP[k];b.textContent=lab+(lv>=3?' (MAX)':' • nv '+lv+'/3 • 🪙'+pr[lv]);b.onclick=()=>{if(UP[k]>=3)return;if(coins<pr[UP[k]]){shopMsg='Moedas insuficientes!';petshop();return}coins-=pr[UP[k]];UP[k]++;shopMsg='Comprado!';sv();sc();updHud();petshop()};o.append(b)});
 H('Pets (ele te segue pela fase)');o=O();
 PETS.forEach(([v,lab])=>{const b=document.createElement('button'),ow=own[v];b.textContent=lab+(ow||!PRICE[v]?'':' • 🪙'+PRICE[v]);if(petType===v)b.classList.add('s');b.onclick=()=>{if(!ow&&PRICE[v]){if(coins<PRICE[v]){shopMsg='Moedas insuficientes!';petshop();return}coins-=PRICE[v];own[v]=1;sv();sc();updHud()}shopMsg='';petType=v;try{localStorage.setItem('cambaleio-pet',v)}catch(e){}mkPet();petshop()};o.append(b)})}
function mkPet(){if(pet){Composite.remove(world,pet.b);pet=null}if(!PD[petType]||!R)return;const [w,h]=PD[petType],q=R.t.position,b=Bodies.rectangle(q.x-face*44,q.y-10,w,h,{density:.001,friction:.4,restitution:0,collisionFilter:{group:-1}});b.label='pet';b.plugin={g:0};Body.setInertia(b,Infinity);Composite.add(world,b);pet={b,type:petType,w,h,face:1,lj:0,low:0}}
function boom(b){const p=b.position;SFX.play('bomba');booms.push({x:p.x,y:p.y,t:fr});Composite.remove(world,b);tnts=tnts.filter(q=>q!==b);
 const push=(q,k)=>{const dx=q.position.x-p.x,dy=q.position.y-p.y,d=Math.max(20,Math.hypot(dx,dy));if(d>260)return;const f=(1-d/260)*k+2;Body.setVelocity(q,{x:q.velocity.x+dx/d*f,y:q.velocity.y+dy/d*f-3})};
 Composite.allBodies(world).forEach(q=>{if(q.label==='crate')push(q,16);else if(q.label==='tnt'&&!q.plugin.lit&&Math.hypot(q.position.x-p.x,q.position.y-p.y)<170)q.plugin.lit=Math.max(1,fr-55)});
 R.parts.forEach(q=>push(q,14));
 if(st==='play'&&Math.hypot(R.t.position.x-p.x,R.t.position.y-p.y)<115)hurt('BUM! O barril de TNT explodiu.',0)}
function drawShop(ink){const X=150,Y=400;cx.save();cx.lineJoin='round';cx.lineWidth=2.5;cx.strokeStyle=ink;
 cx.fillStyle='#f3d9a4';cx.fillRect(X,Y-72,125,72);cx.strokeRect(X,Y-72,125,72);
 cx.fillStyle='#c0392b';cx.beginPath();cx.moveTo(X-9,Y-72);cx.lineTo(X+62.5,Y-118);cx.lineTo(X+134,Y-72);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#2a6f8f';cx.beginPath();(cx.roundRect||cx.rect).call(cx,X+10,Y-66,105,17,4);cx.fill();cx.stroke();
 cx.fillStyle='#fff';cx.font='bold 12px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText('PET SHOP',X+62.5,Y-53);
 for(let i=0;i<6;i++){cx.fillStyle=i%2?'#fff':'#e0334c';cx.fillRect(X+6+i*18.8,Y-46,18.8,10)}cx.strokeRect(X+6,Y-46,112.8,10);
 cx.fillStyle='#7a4a2a';cx.fillRect(X+49.5,Y-32,26,32);cx.strokeRect(X+49.5,Y-32,26,32);cx.fillStyle='#ffd23f';cx.beginPath();cx.arc(X+70,Y-16,2,0,7);cx.fill();
 [[X+8,'🐴🐐'],[X+85,'🐍']].forEach(([wx,em])=>{cx.fillStyle='rgba(200,240,250,.92)';cx.fillRect(wx,Y-32,32,22);cx.strokeRect(wx,Y-32,32,22);cx.font='13px sans-serif';cx.fillStyle='#000';cx.fillText(em,wx+16,Y-16)});
 const q=R.t.position;if(st==='play'&&Math.abs(q.x-SHOPX)<44&&q.y>300&&q.y<420){cx.fillStyle='rgba(0,0,0,.65)';cx.beginPath();(cx.roundRect||cx.rect).call(cx,SHOPX-30,Y-150,60,22,8);cx.fill();cx.fillStyle='#fff';cx.font='bold 12px sans-serif';cx.fillText('↓ entrar',SHOPX,Y-135)}
 cx.textAlign='left';cx.restore()}
const MONTS=[{id:'montaria-formiga-fogo',nome:'Formiga de Fogo',preco:200},{id:'montaria-formiga-azul',nome:'Formiga Azul',preco:200},{id:'montaria-urso',nome:'Urso Panda',preco:250},{id:'montaria-pastor',nome:'Cavalo de Madeira',preco:250},{id:'montaria-asno',nome:'Pequeno Asno',preco:250},{id:'montaria-rinoceronte',nome:'Rinoceronte',preco:300},{id:'montaria-cavalo-batalha',nome:'Cavalo de Batalha',preco:350},{id:'montaria-alpaca',nome:'Cavalo de Alpaca',preco:300},{id:'montaria-tigre',nome:'Cavalo de Tigre',preco:400},{id:'montaria-alce',nome:'Cavalo de Alce',preco:300},{id:'montaria-disco',nome:'Disco Flutuante',preco:150},{id:'montaria-nuvem',nome:'Nuvem Fofa',preco:200},{id:'montaria-tapete',nome:'Tapete Voador',preco:300}],MONT_IDS=MONTS.map(m=>m.id);
const salvarMont=()=>{try{localStorage.setItem('cambaleio-montaria',mountEq)}catch(e){}};
// montaria só visual: x = centro do boneco, y = sola dos pés

// ---- montarias de bicho (só no lobby): ajudantes de desenho ----
let mMid=null,mInk='#2a1511';
const mC=(h,k)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=k>0?255:0,a=Math.abs(k),f=v=>Math.round(v+(m-v)*a);return 'rgb('+f(r)+','+f(g)+','+f(b)+')'};
const mV=(y0,y1,c1,c2)=>{const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c1);g.addColorStop(1,c2);return g};
const mE=(a,b,rx,ry,f,rot)=>{cx.fillStyle=f;cx.beginPath();cx.ellipse(a,b,rx,ry,rot||0,0,7);cx.fill();cx.stroke()};
const mF=(a,b,rx,ry,f,rot)=>{cx.fillStyle=f;cx.beginPath();cx.ellipse(a,b,rx,ry,rot||0,0,7);cx.fill()};
const mP=(pts,f,nl)=>{cx.beginPath();pts.forEach(([a,b],i)=>i?cx.lineTo(a,b):cx.moveTo(a,b));cx.closePath();cx.fillStyle=f;cx.fill();if(!nl)cx.stroke()};
const mL=(a,b,c2,d,w,col,ink)=>{const k=cx.strokeStyle;cx.lineWidth=w+3;cx.strokeStyle=ink||mInk;cx.beginPath();cx.moveTo(a,b);cx.lineTo(c2,d);cx.stroke();cx.lineWidth=w;cx.strokeStyle=col;cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=k};
const mT=(a,b,c1,c2,d,e,w,col,ink)=>{const k=cx.strokeStyle;cx.lineCap='round';cx.lineWidth=w+(ink===0?0:3);cx.strokeStyle=ink||mInk;if(ink!==0){cx.beginPath();cx.moveTo(a,b);cx.quadraticCurveTo(c1,c2,d,e);cx.stroke()}cx.lineWidth=w;cx.strokeStyle=col;cx.beginPath();cx.moveTo(a,b);cx.quadraticCurveTo(c1,c2,d,e);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=k};
const mS=(a,b,c1,c2,d,e,w,col)=>mT(a,b,c1,c2,d,e,w,col,0);
const NI='rgba(0,0,0,0)';
const mSad=(x,y,w,c1,c2)=>{mE(x,y,w/2,4.2,c1);mF(x,y-1.3,w/2-3,1.4,'rgba(255,255,255,.3)');cx.fillStyle=c2;cx.fillRect(x-w/2+3,y+1,w-6,1.6)};
function mLeg(a,s,front,col,hoof,w,dark,L,paw){L=L||0;
 const c=dark?mC(col,-.28):col,hy=-13-L,kx=a+s*.35+(front?2.2:-2.2),ky=-7.5-L*.5,fx=a+s,fy=-2;
 cx.lineCap='round';mL(a,hy,kx,ky,w+1.6,c);mL(kx,ky,fx,fy,paw?w*.85:w,c);
 mL(a-.8,hy+1,kx-.8,ky,1,'rgba(255,255,255,.22)',NI);if(!paw)mF(kx,ky,w*.5,w*.5,'rgba(0,0,0,.12)');
 if(paw)mE(fx+(front?.8:.4),fy-.3,w*.75,w*.52,dark?mC(hoof,-.2):hoof);
 else{cx.fillStyle=hoof;cx.beginPath();(cx.roundRect||cx.rect).call(cx,fx-w/2-.8,fy-1,w+2,3.6,1.5);cx.fill();cx.stroke();
  mF(fx-.4,fy-.1,w*.25,.7,'rgba(255,255,255,.35)')}}
function mEye(x,y,r,iris){
 mF(x,y,r*1.15,r*1.3,'#fff');cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=.8;cx.beginPath();cx.ellipse(x,y,r*1.15,r*1.3,0,0,7);cx.stroke();
 mF(x+r*.25,y+r*.1,r*.85,r*1,iris);mF(x+r*.3,y+r*.1,r*.42,r*.52,'#111');mF(x+r*.55,y-r*.35,r*.3,r*.3,'#fff');
 cx.strokeStyle=mInk;cx.lineWidth=1.4;cx.beginPath();cx.arc(x,y-r*.1,r*1.28,Math.PI*1.05,Math.PI*1.95);cx.stroke();
 cx.beginPath();cx.moveTo(x-r*1.1,y-r*.5);cx.lineTo(x-r*1.7,y-r*.9);cx.stroke();cx.lineWidth=2.2}
function mQuad(S,ph){
 const L=S.L||0,sw=Math.sin(ph)*3.5*(1+L/16),lw=S.lw||5,bl=S.bl||27,bh=S.bh||11,lc=S.lc||S.c,lx=S.lx||[-15,-7,15,21],pw=S.paw;
 mLeg(lx[0],-sw,0,lc,S.hf,lw,1,L,pw);mLeg(lx[2],sw,1,lc,S.hf,lw,1,L,pw);
 cx.save();cx.translate(0,-L);
 S.pre&&S.pre();
 mE(0,-19,bl,bh,mV(-19-bh,-19+bh,mC(S.c,.24),mC(S.c,-.18)));
 if(S.belly){cx.save();cx.beginPath();cx.ellipse(0,-19,bl-1,bh-1,0,0,7);cx.clip();mF(0,-19+bh,bl-5,6,S.belly);cx.restore()}
 mF(-3,-19-bh+2.5,bl*.55,2.4,'rgba(255,255,255,.28)');
 cx.strokeStyle='rgba(0,0,0,.22)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(-17,-28);cx.quadraticCurveTo(-23,-18,-16,-10);cx.stroke();cx.beginPath();cx.moveTo(14,-28);cx.quadraticCurveTo(18,-19,13,-10);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
 if(S.muscle)S.muscle.forEach(([x,y,rx,ry])=>mE(x,y,rx,ry,mV(y-ry,y+ry,mC(S.c,.18),mC(S.c,-.14))));
 S.body&&S.body();
 cx.restore();mMid&&mMid();
 mLeg(lx[1],sw,0,lc,S.hf,lw,0,L,pw);mLeg(lx[3],-sw,1,lc,S.hf,lw,0,L,pw);
 cx.save();cx.translate(0,-L);
 const hx=S.h[0],hy=S.h[1],hr=S.hr||8,nw=S.nw||10,sn=S.sn||S.c;
 if(S.nk){const nk=S.nk,ce=[hx-hr*.8,hy-hr*.55],te=[hx+hr*.2,hy+hr*.9],c1=[(nk[0]+ce[0])/2-2,(nk[1]+ce[1])/2-2.5],c2=[(nk[2]+te[0])/2+2,(nk[3]+te[1])/2+1];
  cx.fillStyle=mV(hy-hr,-6,mC(S.c,.2),mC(S.c,-.14));cx.beginPath();cx.moveTo(nk[0],nk[1]);cx.quadraticCurveTo(c1[0],c1[1],ce[0],ce[1]);cx.lineTo(te[0],te[1]);cx.quadraticCurveTo(c2[0],c2[1],nk[2],nk[3]);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(nk[0],nk[1]);cx.quadraticCurveTo(c1[0],c1[1],ce[0],ce[1]);cx.stroke();
  cx.beginPath();cx.moveTo(te[0],te[1]);cx.quadraticCurveTo(c2[0],c2[1],nk[2],nk[3]);cx.stroke();
  mT((nk[0]+nk[2])/2+3,(nk[1]+nk[3])/2-2,(nk[0]+ce[0])/2+3,(nk[1]+ce[1])/2+3,hx-hr*.5,hy+hr*.1,nw*.3,mC(S.c,.3),0)}
 else{mL(18,-23,hx-2,hy+3,nw,S.c);mL(17,-24.5,hx-3,hy+1.5,nw*.32,mC(S.c,.32),NI)}
 S.neck&&S.neck(hx,hy,hr);
 mE(hx,hy,hr*1.1,hr,mV(hy-hr,hy+hr,mC(S.c,.22),mC(S.c,-.14)));
 const so=S.sno||[.75,.35,.72,.58];
 mE(hx+hr*so[0],hy+hr*so[1],hr*so[2],hr*so[3],mV(hy,hy+hr,mC(sn,.2),sn));
 mF(hx+hr*(so[0]+so[2]*.75),hy+hr*so[1]*.8,1.3,1,'rgba(0,0,0,.6)');
 cx.strokeStyle='rgba(60,25,20,.75)';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(hx+hr*.55,hy+hr*.88);cx.quadraticCurveTo(hx+hr*1,hy+hr*1.02,hx+hr*(so[0]+so[2]*.95),hy+hr*.72);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
 mF(hx+hr*.05,hy+hr*.45,2.6,1.7,'rgba(255,110,140,.35)');
 if(!S.noeye)mEye(hx+hr*.3,hy-hr*.15,hr*.3,S.eye||'#4a2a14');
 S.post&&S.post(hx,hy,hr);
 cx.restore()}
const ANIM={
 'montaria-cavalo-batalha':{c:'#3b3b4a',lc:'#2d2d3a',hf:'#aab0bc',belly:'#4a4a5e',L:9,h:[32,-37],hr:8.5,nw:11,nk:[9,-30.5,26,-12],lx:[-17,-9,14,22],rr:[42.6,-32.6],sn:'#4d4d62',eye:'#ff5a5a',
  pre(){[['#8e1c2c',0],['#c0283a',2],['#e24a5a',4]].forEach(([c,k])=>mT(-26,-25,-44+k,-28+k*2,-42+k,-5+k,3.2,c))},
  body(){mP([[-14,-29.5],[11,-30.5],[12,-13],[-15,-11]],'#26262f');cx.strokeStyle='#c0283a';cx.lineWidth=1.4;cx.strokeRect(-12,-27.5,22,13);cx.lineWidth=2.2;cx.strokeStyle=mInk;[[-12,-27.5],[10,-27.5],[-12,-14.5],[10,-14.5]].forEach(([a,b])=>mF(a,b,1.1,1.1,'#ffd23f'));
   mP([[17,-31],[25,-26],[25,-14],[17,-11],[11.5,-20]],mV(-31,-11,'#d3d8e2','#8e95a4'));mL(15,-27,22,-24,1.2,'rgba(255,255,255,.7)',NI);[[19,-24],[19,-17],[22,-20]].forEach(([a,b])=>mF(a,b,1,1,'#555a68'))},
  post(hx,hy,hr){mT(9,-31,15,-39.5,hx-hr*.7,hy-hr*.6,3.4,'#c0283a');mT(10,-29.5,15.5,-37,hx-hr*.75,hy-hr*.35,1.4,'#e24a5a',0);
   mP([[hx+2,hy-hr+1],[hx+12,hy-hr-16],[hx+6,hy-hr+3]],mV(hy-hr-16,hy-hr,'#f2f4fa','#b9c0d0'));[.35,.7].forEach(k=>mL(hx+2+10*k,hy-hr+1-17*k,hx+6+6*k,hy-hr+3-5.5*k,1,'rgba(120,130,150,.9)',NI));
   mP([[hx-3,hy-hr],[hx-4,hy-hr-8],[hx+1,hy-hr+1]],'#3b3b4a');mP([[hx-2.5,hy-hr-.5],[hx-3,hy-hr-5],[hx,hy-hr]],'#7a3a48',1);
   mSad(-1,-30.5,14,'#1f1f28','#c0283a');[-5,0,5].forEach(a=>mF(a,-30,.9,.9,'#ffd23f'));mL(hx+hr*.5,hy+hr*.2,hx+hr*1.0,hy+hr*.8,1.8,'#c0283a');mE(hx+hr*1.0,hy+hr*.95,1.7,1.7,'#ffd23f')}},
 'montaria-alpaca':{c:'#f3e7d3',lc:'#f3e7d3',hf:'#cfa56d',belly:'#fffaf0',L:9,bl:27,bh:10,lw:4.2,lx:[-20,-12,14,22],h:[35,-53],hr:6.5,nw:8,nk:[9,-29,29,-11],bt:.5,sn:'#fbf1e0',eye:'#4a3020',
  neck(hx,hy,hr){const p=mNeckPts(this,this.bt).p1;mNeckBand(this,this.bt,'#2fb5a8');mL(p[0],p[1]+1,p[0]+.5,p[1]+6,2.4,'#ffd23f');[-1.5,0,1.5].forEach(a=>mL(p[0]+.5+a*.4,p[1]+5,p[0]+.8+a,p[1]+9,1,'#e0b020',NI))},
  pre(){[[-27,-24,5.5],[-30,-21,3.5],[-26,-28,3.5]].forEach(([a,b,r])=>mE(a,b,r,r,'#f3e7d3'))},
  body(){for(let i=0;i<7;i++)mE(-22+i*7,-29.5+Math.abs(i-3)*.7,4,3.4,'#f8eedd');
   mP([[-12,-30],[11,-30],[13,-15],[-14,-15]],'#d8483a');cx.save();cx.beginPath();cx.moveTo(-12,-30);cx.lineTo(11,-30);cx.lineTo(13,-15);cx.lineTo(-14,-15);cx.closePath();cx.clip();
   [[-27,'#ffd23f'],[-23,'#2fb5a8'],[-19,'#8a4ad0']].forEach(([y,c])=>{cx.fillStyle=c;cx.fillRect(-16,y,32,2.6)});
   for(let i=0;i<6;i++)mP([[-13+i*4.6,-24.6],[-11+i*4.6,-27.4],[-9+i*4.6,-24.6]],'#fff',1);cx.restore();
   cx.strokeStyle=mInk;cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-12,-30);cx.lineTo(11,-30);cx.lineTo(13,-15);cx.lineTo(-14,-15);cx.closePath();cx.stroke();cx.lineWidth=2.2;
   ['#ffd23f','#2fb5a8','#8a4ad0','#ffd23f','#2fb5a8'].forEach((c,i)=>{mL(-13+i*6.4,-15,-13+i*6.4,-10,1.2,c,NI);mF(-13+i*6.4,-9.5,1.3,1.3,c)})},
  post(hx,hy,hr){mP([[hx-3,hy-hr],[hx-7,hy-hr-10],[hx,hy-hr+1]],'#f3e7d3');mP([[hx+1,hy-hr],[hx+2,hy-hr-10],[hx+6,hy-hr+1]],'#f3e7d3');mP([[hx-3,hy-hr-1],[hx-5.5,hy-hr-7],[hx-.5,hy-hr]],'#f0b6c0',1);
   [[hx-1,hy-hr-.5],[hx+3,hy-hr-.5],[hx+6,hy-hr+1]].forEach(([a,b])=>mE(a,b,3.6,3,'#f8eedd'));
   cx.lineWidth=2.2}},
 'montaria-tigre':{c:'#f6f6fa',lc:'#f6f6fa',hf:'#e4e6f2',belly:'#ffffff',L:5,lw:5.5,paw:1,muscle:[[-15,-17,9.5,9.5],[17,-17,7.5,9]],lx:[-19,-11,14,22],h:[31,-27],hr:9.5,nw:12,nk:[9,-28.5,26,-10],bt:.62,sn:'#ffffff',eye:'#3a8fe0',
  neck(){mNeckBand(this,this.bt,'#e24a5a')},
  pre(){mT(-26,-22,-40,-22,-42,-38,5.4,'#f6f6fa');[[-33,-24,-33.5,-20.5],[-38,-27,-36,-24],[-41,-33,-38.5,-31],[-42,-37,-40,-37.5]].forEach(([a,b,c,d])=>mL(a,b,c,d,2.2,'#4a5068',NI));mF(-42,-38,2.6,2.6,'#4a5068')},
  body(){[-21,-15,-9,-3,3,9].forEach((x,i)=>{cx.fillStyle='#4a5068';cx.beginPath();cx.moveTo(x,-30);cx.quadraticCurveTo(x+2.5,-25,x+1+(i%2),-18+(i%3));cx.quadraticCurveTo(x-.5,-24,x-2,-30);cx.fill()});
   mT(-3,-27,2,-19,-1,-9.5,2.8,'#5a3626');mE(-3,-29.2,10.5,3.8,'#7a4a2c');mF(-5,-30.3,5,1,'rgba(255,255,255,.28)');mE(-11.5,-30.5,2.6,3.4,'#7a4a2c');mF(-3,-29.4,1.5,1.5,'#3a8fe0');mE(-1,-9.5,1.5,1.5,'#ffd23f')},
  post(hx,hy,hr){mE(hx-4,hy-hr+1,3.8,3.8,'#f6f6fa');mF(hx-4,hy-hr+1.2,1.8,1.8,'#f4a6b8');mE(hx+4,hy-hr+.5,3.4,3.4,'#f6f6fa');
   [[-3,-hr,-3,-hr+4],[0,-hr-.5,0,-hr+4.5],[3,-hr,3,-hr+3.6]].forEach(([a,b,c,d])=>mL(hx+a,hy+b,hx+c,hy+d,1.8,'#4a5068',NI));
   [[-hr,hy+1],[-hr+.5,hy+4]].forEach(([a,b])=>mP([[hx+a,b],[hx+a-4,b+1.5],[hx+a,b+3]],'#fff'));
   mP([[hx+hr*1.15,hy+hr*.15],[hx+hr*1.5,hy+hr*.3],[hx+hr*1.1,hy+hr*.5]],'#e88aa0');
   [[0,-1],[1.4,0],[0,1]].forEach(([a,b])=>mL(hx+hr*.9,hy+hr*.5+b*2,hx+hr*.9+9,hy+hr*.5+b*4+a,.8,'rgba(70,75,100,.8)',NI));
   mP([[hx+hr*.85,hy+hr*.95],[hx+hr*.95,hy+hr*1.45],[hx+hr*1.1,hy+hr*.95]],'#fff')}},
 'montaria-alce':{c:'#e0a458',lc:'#f3d6a6',hf:'#4a2e16',belly:'#fff0d8',h:[28,-41],hr:7,nw:8,lw:4,sn:'#f7dcb0',eye:'#3a2414',
  pre(){mE(-27.5,-23,3.2,4.4,'#fff')},
  body(){[[-14,-25],[-5,-28],[4,-24],[-9,-20],[10,-27],[-19,-21],[0,-19]].forEach(([a,b])=>mF(a,b,1.7,1.7,'#fff0d8'));
   mP([[-11,-30],[10,-30],[12,-15],[-13,-15]],'#4a8fb5');cx.strokeStyle='#fff';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(-10,-28);cx.lineTo(9,-28);cx.lineTo(10.6,-17);cx.lineTo(-11.6,-17);cx.closePath();cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
   [[-6,-24],[0,-22],[6,-24],[-3,-20],[3,-20]].forEach(([a,b])=>{mL(a-2,b,a+2,b,.9,'#fff',NI);mL(a,b-2,a,b+2,.9,'#fff',NI)});
   for(let i=0;i<5;i++)mF(-11+i*5.5,-14.3,1.3,1.3,'#fff')},
  post(hx,hy,hr){const ant=(s,c1)=>{const x0=hx+1*s-1,y0=hy-hr+1;mT(x0,y0,x0+4*s,y0-8,x0+9*s,y0-14,3,'#8a5a2c');mS(x0+6*s,y0-10,x0+9*s,y0-15,x0+13*s,y0-16,2.2,'#8a5a2c');mT(x0+3*s,y0-5,x0+0*s,y0-11,x0-4*s,y0-13,2.4,'#8a5a2c');mT(x0+6.5*s,y0-11,x0+10*s,y0-19,x0+9*s,y0-22,2,'#8a5a2c');mS(x0+7*s,y0-10,x0+9*s,y0-15,x0+13*s,y0-16,1,c1)};ant(-1,'#d9aa6c');ant(1,'#d9aa6c');
   mP([[hx-3,hy-hr+1],[hx-11,hy-hr-2],[hx-4,hy-hr-5]],'#e0a458');mP([[hx-4,hy-hr],[hx-8.5,hy-hr-1.5],[hx-4,hy-hr-3]],'#f0b6c0',1);
   mL(19,-24.5,hx-3,hy+hr-1.5,2.4,'#d62a2a');mE(hx-5,hy+hr+2,2.7,2.7,'#ffd23f');mF(hx-5.4,hy+hr+1.4,.8,.8,'#fff8c0')}},
 'montaria-asno':{c:'#8a5a6e',lc:'#8a5a6e',hf:'#2e2025',belly:'#d9c3b0',h:[30,-33],hr:8,nw:10,sn:'#ecdcc9',eye:'#2a1511',
  pre(){mT(-26,-23,-36,-22,-37,-13,3.2,'#3a2a30');mE(-37,-11,3.2,4.6,'#3a2a30')},
  body(){mP([[-13,-30],[11,-30],[13,-14],[-15,-14]],'#c0283a');cx.save();cx.beginPath();cx.moveTo(-13,-30);cx.lineTo(11,-30);cx.lineTo(13,-14);cx.lineTo(-15,-14);cx.closePath();cx.clip();
   for(let i=0;i<5;i++)mP([[-12+i*5,-24],[-9.5+i*5,-20.5],[-12+i*5,-17],[-14.5+i*5,-20.5]],'#2f9e5f');for(let i=0;i<6;i++)mF(-13+i*5,-14.5,2,2,'#ffd23f');cx.restore();
   cx.strokeStyle=mInk;cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-13,-30);cx.lineTo(11,-30);cx.lineTo(13,-14);cx.lineTo(-15,-14);cx.closePath();cx.stroke();cx.lineWidth=2.2;
   mSad(-1,-31,16,'#5a3a22','#ffd23f');[-5,0,5].forEach(a=>mF(a,-30.4,.9,.9,'#ffd23f'))},
  post(hx,hy,hr){mP([[hx-4,hy-hr+1],[hx-10,hy-hr-14],[hx,hy-hr-1]],'#8a5a6e');mP([[hx-4.5,hy-hr-.5],[hx-8.6,hy-hr-11],[hx-1,hy-hr-1.5]],'#f0b6c0',1);mP([[hx+1,hy-hr],[hx+4,hy-hr-14],[hx+8,hy-hr+2]],'#8a5a6e');mP([[hx+2,hy-hr-1],[hx+4,hy-hr-10.5],[hx+6.4,hy-hr]],'#f0b6c0',1);
   mP([[hx-5,hy-hr],[hx-13,hy],[hx-10,hy+9],[17,-28]],'#3a2a30');[[-2,0],[-7,2],[-11,6]].forEach(([a,b])=>mP([[hx+a,hy-hr+b],[hx+a-3,hy-hr+b-5],[hx+a+2,hy-hr+b-1]],'#3a2a30'));mP([[hx+1,hy-hr],[hx+4,hy-hr-6],[hx+6,hy-hr+1]],'#3a2a30');
   mL(hx-hr*.2,hy-hr+1,hx+hr*.55,hy+hr*.75,1.5,'#c0283a');mE(hx+hr*1.0,hy+hr*.55,2.4,1.6,'#ffd23f');[[-3,hy-hr*.4],[0,hy-hr*.4+1.4]].forEach(([a,b])=>mF(hx+a+hr*.2,b,1,1,'#ffd23f'))}},
 'montaria-rinoceronte':{c:'#7b5a3e',lc:'#6b4a2e',hf:'#3a2a1c',lw:8,L:3,belly:'#9a7a5c',bl:28,bh:12,lx:[-17,-8,14,22],h:[32,-22],hr:10,nw:12,nk:[10,-31,28,-8],sno:[1,.5,1.05,.62],bt:.6,
  neck(){mNeckBand(this,this.bt,'#7a4fa0')},sn:'#8d6a4a',eye:'#2a1511',
  pre(){mT(-28,-22,-36,-22,-35,-14,2.6,'#6b4a2e');mF(-35,-13,1.8,3,'#3a2a1c')},
  body(){cx.strokeStyle='rgba(40,20,10,.4)';cx.lineWidth=1.4;[[-4,-12],[4,-12]].forEach(([a])=>{cx.beginPath();cx.moveTo(a+14,-31);cx.quadraticCurveTo(a+19,-21,a+14,-9);cx.stroke()});cx.beginPath();cx.moveTo(-20,-30);cx.quadraticCurveTo(-26,-20,-19,-9);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
   for(let i=0;i<6;i++)mF(-18+i*6.5,-30+Math.abs(i-2.5)*.6,1.5,1,'rgba(255,230,190,.35)');
   mP([[-14,-31],[12,-31],[14,-14],[-16,-14]],'#7a4fa0');cx.save();cx.beginPath();cx.moveTo(-14,-31);cx.lineTo(12,-31);cx.lineTo(14,-14);cx.lineTo(-16,-14);cx.closePath();cx.clip();
   cx.fillStyle='#e6b8ff';cx.fillRect(-16,-27,32,2);cx.fillStyle='#ffd23f';for(let i=0;i<6;i++)mP([[-14+i*5,-23],[-11.5+i*5,-19],[-14+i*5,-15],[-16.5+i*5,-19]],'#ffd23f',1);cx.restore();
   cx.strokeStyle=mInk;cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-14,-31);cx.lineTo(12,-31);cx.lineTo(14,-14);cx.lineTo(-16,-14);cx.closePath();cx.stroke();cx.lineWidth=2.2;
   for(let i=0;i<5;i++){mL(-14+i*6.3,-14,-14+i*6.3,-9.5,1.2,'#ffd23f',NI);mF(-14+i*6.3,-9,1.3,1.3,'#e6b8ff')}},
  post(hx,hy,hr){const hg=mV(hy-hr*1.6,hy,'#faf4e0','#cdbf9c');mP([[hx+hr*1.05,hy+hr*.12],[hx+hr*1.95,hy+hr*.3],[hx+hr*1.5,hy-hr*1.6]],hg);[.3,.55,.8].forEach(k=>mL(hx+hr*(1.15+.55*k*.4),hy+hr*(.2-1.7*k*.8),hx+hr*(1.75-.35*k),hy+hr*(.3-1.75*k*.8),1,'rgba(120,100,60,.7)',NI));
   mP([[hx+hr*.2,hy-hr*.5],[hx+hr*.8,hy-hr*.4],[hx+hr*.52,hy-hr*1.15]],hg);
   mE(hx-hr*.62,hy-hr*.85,3.2,4.2,'#7b5a3e');mF(hx-hr*.62,hy-hr*.8,1.5,2.4,'#c98a8a');
   cx.lineWidth=2.2}},
 'montaria-pastor':{c:'#b9824a',lc:'#8f5c2e',hf:'#6a4120',belly:'#d6a26a',h:[30,-34],hr:8,sn:'#d6a26a',lw:4,eye:'#2a1511',
  pre(){mT(-26,-24,-38,-22,-38,-12,3.4,'#7a4a26');[[-38,-10,-41,-5],[-38,-10,-38,-4],[-38,-10,-35,-5]].forEach(([a,b,c,d])=>mL(a,b,c,d,2,'#4f9a4a',NI));mE(-38,-10,2.4,2.4,'#6a4120')},
  body(){cx.strokeStyle='rgba(70,40,15,.55)';cx.lineWidth=1.1;for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(-20+i*8,-29);cx.lineTo(-20+i*8,-10);cx.stroke()}
   [[-24,-24],[-24,-14],[-8,-24],[-8,-14],[8,-24],[8,-14],[22,-22]].forEach(([a,b])=>mF(a,b,.9,.9,'#5a3418'));
   cx.beginPath();cx.moveTo(-16,-26);cx.quadraticCurveTo(-10,-22,-4,-25);cx.moveTo(2,-17);cx.quadraticCurveTo(8,-14,14,-17);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
   mE(8,-5,7,7,mV(-12,2,'#9a6a38','#6a4120'));for(let i=0;i<4;i++){const a=i*Math.PI/4;mL(8-Math.cos(a)*5.5,-5-Math.sin(a)*5.5,8+Math.cos(a)*5.5,-5+Math.sin(a)*5.5,1,'#5a3418',NI)}mE(8,-5,1.9,1.9,'#d6a26a')},
  post(hx,hy,hr){cx.fillStyle='#fff';cx.beginPath();cx.rect(hx+hr*.85,hy+1.5,3.6,6);cx.rect(hx+hr*.85+3.6,hy+1.5,3.6,6);cx.fill();cx.strokeRect(hx+hr*.85,hy+1.5,7.2,6);cx.beginPath();cx.moveTo(hx+hr*.85+3.6,hy+1.5);cx.lineTo(hx+hr*.85+3.6,hy+7.5);cx.stroke();
   mP([[hx-3,hy-hr],[hx-4,hy-hr-8],[hx+2,hy-hr+1]],'#b9824a');mP([[hx-2.5,hy-hr-.5],[hx-3,hy-hr-5],[hx+.5,hy-hr]],'#7a4a26',1);
   [[-5,-6,-12,-9],[-6,-3,-14,-3],[-6,0,-13,5]].forEach(([a,b,c,d],i)=>{mP([[hx+a,hy-hr+3+i*3],[hx+c,hy-hr+d],[hx+a-1,hy-hr+7+i*3]],'#4f9a4a');mL(hx+a,hy-hr+4.5+i*3,hx+c+1,hy-hr+d+1,.8,'#2f6a2a',NI)});
   mL(hx-hr*.2,hy-hr+1,hx+hr*.55,hy+hr*.75,1.6,'#d62a2a');mE(hx+hr*.6,hy+hr*.85,2.2,2.2,'#ffd23f');mL(hx+hr*.6,hy+hr*.85+1.5,hx+hr*.6,hy+hr*.85+3.5,.9,'#e0b020',NI)}},
 'montaria-urso':{c:'#f6f6f8',lc:'#26262c',hf:'#1c1c22',belly:'#ffffff',lw:8,bl:25,bh:13,L:3,paw:1,lx:[-16,-8,12,20],h:[29,-23],hr:10.5,nw:15,nk:[10,-30,26,-9],bt:.6,sn:'#f6f6f8',eye:'#222',noeye:1,
  neck(hx,hy,hr){mNeckBand(this,this.bt,'#c0283a');mE(hx-hr*.5,hy-hr*.95,hr*.4,hr*.4,'#26262c');mE(hx+hr*.5,hy-hr*.98,hr*.38,hr*.38,'#26262c')},
  pre(){mE(-26,-21,3.6,3.2,'#fff')},
  body(){cx.save();cx.beginPath();cx.ellipse(0,-19,25,13,0,0,7);cx.clip();cx.fillStyle='#26262c';cx.beginPath();cx.moveTo(9,-34);cx.quadraticCurveTo(13,-28,12,-19);cx.quadraticCurveTo(13,-10,10,-4);cx.lineTo(30,-4);cx.lineTo(30,-34);cx.closePath();cx.fill();cx.restore();
   mP([[-13,-31.5],[5,-32],[7,-15.5],[-15,-15.5]],'#c0283a');cx.strokeStyle='#ffd23f';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(-12,-28.5);cx.lineTo(4.5,-29);cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=mInk;
   for(let i=0;i<5;i++){mL(-13+i*5,-15.5,-13+i*5,-11.5,1.2,'#ffd23f',NI);mF(-13+i*5,-11,1.2,1.2,'#ffd23f')}},
  post(hx,hy,hr){mE(hx+hr*.28,hy-hr*.08,hr*.36,hr*.5,'#26262c',.45);mF(hx+hr*.34,hy-hr*.14,hr*.15,hr*.2,'#fff');mF(hx+hr*.37,hy-hr*.12,hr*.08,hr*.11,'#111');
   mE(hx+hr*1.33,hy+hr*.2,hr*.2,hr*.15,'#111');mF(hx+hr*1.3,hy+hr*.17,hr*.07,hr*.04,'rgba(255,255,255,.5)')}}
};

function mNeckPts(S,t){const nk=S.nk,hx=S.h[0],hy=S.h[1],hr=S.hr||8,ce=[hx-hr*.8,hy-hr*.55],te=[hx+hr*.2,hy+hr*.9];
 return{p0:[nk[0]+(ce[0]-nk[0])*t,nk[1]+(ce[1]-nk[1])*t],p1:[nk[2]+(te[0]-nk[2])*t,nk[3]+(te[1]-nk[3])*t]}}
const mRingPt=(S,t)=>mNeckPts(S,t).p1;
// coleira em volta do pescoço com argola (onde a rédea prende)
function mNeckBand(S,t,col){const q=mNeckPts(S,t);
 mT(q.p0[0],q.p0[1],(q.p0[0]+q.p1[0])/2+2,(q.p0[1]+q.p1[1])/2+1.5,q.p1[0],q.p1[1],3.2,col);mE(q.p1[0],q.p1[1],1.7,1.7,'#ffd23f')}

ANIM['montaria-tigre'].rr=mRingPt(ANIM['montaria-tigre'],ANIM['montaria-tigre'].bt);
ANIM['montaria-urso'].rr=mRingPt(ANIM['montaria-urso'],ANIM['montaria-urso'].bt);
ANIM['montaria-alpaca'].rr=mRingPt(ANIM['montaria-alpaca'],ANIM['montaria-alpaca'].bt);
ANIM['montaria-rinoceronte'].rr=mRingPt(ANIM['montaria-rinoceronte'],ANIM['montaria-rinoceronte'].bt);

function mAnt(fogo,ph){
 const b=fogo?'#d62a2a':'#3a56c8',b2=fogo?'#ffb02e':'#8a4ad0',lg='#2a1511',L=7;
 const pernas=near=>[[2,9,14],[-3,-6,-1],[-9,-15,-16]].forEach(([a,k,f],n)=>{
  const s=Math.sin(ph+n*2.1+(near?0:Math.PI))*3.2,o=near?0:-1.4,dark=near?lg:mC('#2a1511',.4),w=near?1.1:.9,ky=-26+Math.abs(s)*.25;
  mL(a+o,-19,k+o+s*.5,ky,w,dark);mL(k+o+s*.5,ky,f+o+s,-1.5,w-.3,dark);mF(f+o+s,-1,1.9,1,lg)});
 pernas(0);
 cx.save();cx.translate(0,-L);
 mE(-24,-17,14,10.5,mV(-28,-6,mC(b,.28),mC(b,-.22)));
 cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1.2;[-30,-24,-18].forEach((x,i)=>{cx.beginPath();cx.moveTo(x,-26+Math.abs(i-1));cx.quadraticCurveTo(x+3,-17,x,-8+Math.abs(i-1)*-.6);cx.stroke()});cx.lineWidth=2.2;cx.strokeStyle=mInk;
 mL(-24,-26,-24,-9,2.2,b2,NI);mF(-27,-24,5,2,'rgba(255,255,255,.35)',-.4);
 mP([[-37,-17],[-43,-15],[-37,-13.5]],mC(b,-.1));
 mE(-12.3,-17.8,4,3.4,mC(b,-.15));
 mE(-3,-19,10,7.6,mV(-27,-11,mC(b2,.3),mC(b2,-.2)));mF(-5,-23.5,4.8,1.8,'rgba(255,255,255,.4)',-.3);
 mE(-3.5,-25.6,9.6,3.4,'#5a3626');mF(-6,-26.7,4.6,.9,'rgba(255,255,255,.25)');mE(-11.5,-26,2.2,2.8,'#5a3626');mT(-9,-24.5,-11.8,-19.5,-9.5,-13,2.6,'#7a4a26');
 if(fogo){const fl=Math.sin(fr*.25);[[-30,-27,6],[-24,-28,8],[-18,-27,5]].forEach(([a,c,h],i)=>mP([[a-3,c],[a-1+fl*1.5,c-h-fl*2],[a+1,c-h*.4],[a+3,c-h*.8],[a+4.5,c]],i%2?'#ffb02e':'#ff7a1a'))}
 else[[-30,-26,7],[-25,-27,9],[-19,-26,6]].forEach(([a,c,h])=>mP([[a-2.6,c],[a,c-h],[a+2.6,c]],'#9fd8ff'));
 cx.restore();
 pernas(1);
 mMid&&mMid();
 cx.save();cx.translate(0,-L);
 mE(7,-20,3.8,4.4,mC(b,-.1));mT(6.6,-24,9.4,-19.5,7.3,-14.8,2.6,'#e24a5a');mE(7.3,-14.8,1.6,1.6,'#ffd23f');
 mE(14.5,-22,8.8,7.8,mV(-30,-14,mC(b,.28),mC(b,-.2)));
 mE(17.5,-24,3.9,4.3,'#fff');mF(18.3,-23.6,2.6,3.1,fogo?'#3a1a00':'#1a1a4a');mF(19.1,-25,1,1,'#fff');cx.strokeStyle=mInk;cx.lineWidth=1.2;cx.beginPath();cx.arc(17.5,-24,4.4,Math.PI*1.05,Math.PI*1.9);cx.stroke();cx.lineWidth=2.2;
 mF(11.5,-20.5,2.4,1.5,'rgba(255,110,140,.4)');
 [[-1,-3],[1,1]].forEach(([d,y])=>{mT(21,-19+(d>0?3:0),25,-16+y,27.5,-13+(d>0?2:-1),2.2,'#2a1511',0);mP([[25,-16+y],[27,-18+y],[26.5,-14+y]],'#d9c9a0',1)});
 mT(15.5,-28,18.5,-38,25.5,-40,2,mInk,0);mF(25.5,-40,2.6,2.6,b2);mT(11.5,-28,10.5,-37,4,-39,2,mInk,0);mF(4,-39,2.6,2.6,b2);
 if(fogo)mP([[8,-27],[5,-39],[10.5,-32],[13,-44],[16,-29]],'#ffb02e');else{mP([[10,-28],[6,-37],[13,-30]],'#9fd8ff');mP([[14,-29],[15,-40],[18,-28]],'#9fd8ff')}
 cx.restore()}

function drawAni(id,x,y,ink,dir){
 mInk=ink;const ph=x*.14;
 cx.save();cx.translate(x,y);cx.scale(mountScale(id)*(dir||1),mountScale(id));cx.lineJoin='round';cx.lineCap='round';cx.lineWidth=2.2;cx.strokeStyle=ink;
 mF(0,1,34,3.4,'rgba(0,0,0,.2)');
 if(id==='montaria-formiga-fogo'||id==='montaria-formiga-azul')mAnt(id==='montaria-formiga-fogo',ph);
 else mQuad(ANIM[id],ph);
 cx.restore()}
// boneco sentado na montaria: lift = quanto sobe, t = coxa (frente, baixo), s = canela (frente, baixo)
const ehFormiga=id=>id==='montaria-formiga-fogo'||id==='montaria-formiga-azul';
const mountScale=id=>ANIM[id]?1.5:ehFormiga(id)?1.45:1.4; // montaria maior que o boneco, como em jogos de montaria
// ===== montaria: configuração INDIVIDUAL de cada animal (coords da montaria: x+ = frente, y- = pra cima) =====
// anc  = âncora do quadril (onde o boneco senta) | sink = quanto o quadril afunda no dorso | rs = escala do boneco
// lean = inclinação do tronco | ts = encolhimento do tronco (1 = normal) | hs = tamanho da cabeça | hf = cabeça projetada pra frente
// ta,tl = ângulo e comprimento da coxa | sa,sl = ângulo (+ pra frente) e comprimento da canela
// g = onde a mão da frente segura | fo = deslocamento da mão de trás | rein = onde a rédea prende (nas quadrúpedes vem de ANIM[id].rr)
const SEAT={
 'montaria-formiga-fogo':{anc:[-3.5,-34],sink:7,rs:.82,lean:.16,ts:.88,hs:1.2,hf:1.5,ta:.65,tl:8,sa:.02,sl:12,g:[13,-35.5],fo:[1.5,-1],rein:[7.3,-21.8]},
 'montaria-cavalo-batalha':{anc:[-1,-40],sink:8,rs:.9,lean:.1,ts:.88,hs:1.2,hf:1.5,ta:.5,tl:11,sa:-.12,sl:15,g:[15.5,-36],fo:[2.5,-1],rein:[40.5,-37.9]},
 'montaria-urso':{anc:[-4,-35],sink:7,rs:.88,lean:.1,ts:.88,hs:1.2,hf:1.5,ta:.5,tl:10,sa:-.08,sl:12,g:[16,-33],fo:[2,-1]},
 'montaria-tigre':{anc:[-4,-34.5],sink:8,rs:.88,lean:.16,ts:.86,hs:1.2,hf:2,ta:.35,tl:12,sa:-.2,sl:13,g:[21,-31],fo:[2,-1]},
 'montaria-alpaca':{anc:[-6,-38.5],sink:8,rs:.88,lean:.06,ts:.9,hs:1.2,hf:1,ta:.5,tl:11,sa:-.1,sl:16,g:[21,-40],fo:[2,-1]},
 'montaria-rinoceronte':{anc:[-1,-34.5],sink:8,rs:.88,lean:.1,ts:.88,hs:1.2,hf:1.5,ta:.5,tl:11,sa:-.1,sl:17,g:[23,-31],fo:[2,-1]}
};
SEAT['montaria-formiga-azul']=SEAT['montaria-formiga-fogo'];
function mountSit(id){const S=mountScale(id),q=ANIM[id];let z={};
 if(q){const hx=q.h[0],hy=q.h[1],L=q.L||0;z={anc:[-1,-(19+(q.bh||11))-L],sink:8,rs:.88,lean:.12,ts:.88,hs:1.2,hf:1.5,ta:.5,tl:11,sa:-.1,sl:16,g:[18+(hx-18)*.5,-23+(hy+23)*.5-1-L],fo:[2,-1]};if(q.rr)z.rein=[q.rr[0],q.rr[1]-L]}
 else if(!ehFormiga(id))return null;
 Object.assign(z,SEAT[id]||{});
 const bel=(q?(-19+(q.bh||11)-(q.L||0)):(z.belly||-14))*S,tf=z.ta+.55,fdy=-3,need=(bel+11-(z.anc[1]*S+z.sink)-fdy*z.rs)/z.rs,fex=Math.max(0,Math.min(12,(need-Math.sin(tf)*z.tl)/Math.cos(z.sa)-z.sl));
 return{S,rs:z.rs,lean:z.lean,ts:z.ts,hs:z.hs||1.2,hf:z.hf,ta:z.ta,tl:z.tl,sa:z.sa,sl:z.sl,g:z.g,fo:z.fo,fx:z.fx||[3,fdy,fex,.55],rein:z.rein||null,dx:-z.anc[0]*S,lift:Math.round(-24*z.rs-z.anc[1]*S-z.sink)}}
// aplica a pose sentada: sobe, recua um pouco e encolhe o boneco em torno dos pés
let curSit=null;
function sentar(m,px,py,dir){const A=[-dir*m.dx,-m.lift],ln=m.lean||0,Hx=px,Hy=py-24;
 cx.translate(A[0],A[1]);cx.translate(px,py);cx.scale(m.rs,m.rs);cx.translate(-px,-py);
 if(ln){cx.translate(Hx,Hy);cx.rotate(dir*ln);cx.translate(-Hx,-Hy)}
 const mp=(gx,gy)=>{let rx=px+(dir*gx*m.S-A[0])/m.rs,ry=py+(gy*m.S-A[1])/m.rs;
  if(ln){const c=Math.cos(-dir*ln),s=Math.sin(-dir*ln),ox=rx-Hx,oy=ry-Hy;rx=Hx+ox*c-oy*s;ry=Hy+ox*s+oy*c}return[rx,ry]};
 const gh=mp(m.g[0],m.g[1]);m.hx=gh[0];m.hy=gh[1];
 if(m.rein){const rr=mp(m.rein[0],m.rein[1]);m.rx=rr[0];m.ry=rr[1]}
 m.sh=29.5*(1-m.ts);m.hdx=dir*m.hf;m.hdy=34*(1-m.ts)-(m.hs-1)*6;
 m.tronco=()=>{cx.translate(0,17);cx.scale(1,m.ts);cx.translate(0,-17)};
 m.px=px;curSit=m}
// camadas (de trás pra frente): perna de trás (escondida pelo corpo da montaria) -> montaria (o braço de trás passa atrás do pescoço/cabeça) -> tronco -> perna da frente -> braço da frente -> cabeça
function montar(id,x,y,ink,dir,bl,pc,sc,st,ba,sk,fa){const m=mountSit(id);
 if(m){const base=cx.getTransform?cx.getTransform():null,pf=/^#[0-9a-f]{6}$/i.test(pc)?mC(pc,-.3):pc,
   perna=(k,c,far)=>{const r=pernaSentada(bl,dir,m,c,ink,k,far);drawShoe(r[0]+dir*1.5,r[1]+1,0,dir,sc,ink,st)};
  m.perna=()=>perna(0,pc,0);
  cx.save();sentar(m,x,y,dir);perna(5,pf,1);cx.restore();
  if(fa&&ba&&base)mMid=()=>{cx.save();cx.setTransform(base);sentar(m,x,y,dir);bracoSentado(ba,dir,sk,1);cx.restore()}}
 try{drawMont(id,x,y,ink,dir)}finally{mMid=null}
 if(m)sentar(m,x,y,dir);
 return m}
// braços para a frente, nas rédeas
function bracoSentado(b,dir,col,far){const m=curSit;if(!m)return;const[a0,b0]=pontas(b,7,24),sx=m.px+(a0-m.px)*.3,sy=b0+1+m.sh;
 let tx=m.hx+(far?dir*m.fo[0]:0),ty=m.hy+(far?m.fo[1]:.5),dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy)||1;const L=11.8,mx=2*L-.8;
 if(d>mx){tx=sx+dx/d*mx;ty=sy+dy/d*mx;dx=tx-sx;dy=ty-sy;d=mx}
 const a=d/2,h=Math.sqrt(Math.max(0,L*L-a*a)),ux=dx/d,uy=dy/d;let qx=-uy,qy=ux;if(qy<0){qx=-qx;qy=-qy}
 const ex=sx+ux*a+qx*h,ey=sy+uy*a+qy*h;
 cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(ex,ey);cx.lineTo(tx,ty);traco(7,col,mInk);
 if(!far&&m.rein){cx.beginPath();cx.moveTo(tx,ty);cx.quadraticCurveTo((tx+m.rx)/2,(ty+m.ry)/2+3,m.rx,m.ry);cx.strokeStyle=mInk;cx.lineWidth=3.4;cx.stroke();cx.strokeStyle='#b4783c';cx.lineWidth=1.5;cx.stroke()}
 cx.beginPath();cx.arc(tx,ty,3.4,0,7);cx.fillStyle=col;cx.fill();cx.lineWidth=1.8;cx.strokeStyle=mInk;cx.stroke()}
// perna anatômica: coxa -> joelho -> panturrilha -> pé (contorno único, sem emendas)
function mbPath(a){const x0=a[0],y0=a[1],x1=a[2],y1=a[3],dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,r0=a[4]/2,r1=a[5]/2,th=Math.atan2(dy,dx);
 cx.moveTo(x0+nx*r0,y0+ny*r0);cx.lineTo(x1+nx*r1,y1+ny*r1);cx.arc(x1,y1,r1,th+Math.PI/2,th-Math.PI/2,true);cx.lineTo(x0-nx*r0,y0-ny*r0);cx.arc(x0,y0,r0,th-Math.PI/2,th+Math.PI/2,true);cx.closePath()}
function pernaSentada(b,dir,m,col,ink,k,far){const p=pontas(b,8,28),x1=p[0]+(far?dir*m.fx[0]:0),y1=p[1]+(far?m.fx[1]:0),
 ta=m.ta+(far?m.fx[3]:0),kx=x1+dir*(Math.cos(ta)*m.tl+k),ky=y1+Math.sin(ta)*m.tl,sl=m.sl+(far?m.fx[2]:0),fx=kx+dir*Math.sin(m.sa)*sl,fy=ky+Math.cos(m.sa)*sl,
 ax=fx-dir*.2,ay=fy-1.8,L=[[x1,y1,kx,ky,10,8.2],[kx,ky,ax,ay,8.2,6]];
 cx.lineJoin='round';cx.beginPath();L.forEach(mbPath);cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.fillStyle=col;cx.fill();
 if(!far){cx.strokeStyle='rgba(255,255,255,.3)';cx.lineWidth=1.4;cx.lineCap='round';cx.beginPath();cx.moveTo(x1+dir*1.5,y1-2.6);cx.lineTo(kx-dir*.5,ky-2.6);cx.stroke();
  cx.fillStyle='rgba(0,0,0,.14)';cx.beginPath();cx.arc(kx+dir*.3,ky+.4,2.1,0,7);cx.fill()}
 cx.lineWidth=2.2;return[fx,fy]}
function drawMont(id,x,y,ink,dir){
 if(ANIM[id]||id==='montaria-formiga-fogo'||id==='montaria-formiga-azul'||id==='montaria-urso')return drawAni(id,x,y,ink,dir);
 mInk=ink;const bob=Math.sin(fr*.1+x*.01)*1.6,ph=fr*.07;
 cx.save();cx.translate(x,y+3);cx.scale(1.15,1.15);cx.lineJoin='round';cx.lineCap='round';cx.lineWidth=2.5;cx.strokeStyle=ink;
 mF(0,13,30,3.2,'rgba(0,0,0,.18)');cx.translate(0,bob);
 if(id==='montaria-disco'){
  const gl=cx.createRadialGradient(0,12,2,0,12,40);gl.addColorStop(0,'rgba(120,210,255,.55)');gl.addColorStop(1,'rgba(120,210,255,0)');
  cx.fillStyle=gl;cx.beginPath();cx.ellipse(0,12,42,11,0,0,7);cx.fill();
  const jet=.6+.4*Math.sin(ph*4);mP([[-9,8],[9,8],[4,15+jet*5],[-4,15+jet*5]],'rgba(160,230,255,.75)',1);mF(0,10,6,2,'rgba(255,255,255,.7)');
  mE(0,5,30,8,mV(-3,13,'#4aa0f0','#2a6ac0'));mL(-18,6,-10,9.5,1.4,'rgba(255,255,255,.35)',NI);mL(18,6,10,9.5,1.4,'rgba(0,0,0,.25)',NI);
  mE(0,0,32,8.8,mV(-8,8,'#ff9cc9','#e8559f'));
  mF(-6,-4.6,22,2,'rgba(255,255,255,.5)');
  cx.strokeStyle='rgba(120,30,90,.45)';cx.lineWidth=1.2;cx.beginPath();cx.ellipse(0,0,26,6.6,0,0,7);cx.stroke();cx.lineWidth=2.5;cx.strokeStyle=ink;
  for(let i=0;i<10;i++){const a=i*Math.PI/5+ph*.5,on=Math.sin(ph*3+i)>0;mF(Math.cos(a)*29,Math.sin(a)*7.6+.3,2,1.5,on?'#fff6a0':'#ffd1ea')}
  mE(0,-.6,20,4.8,mV(-6,4,'#ffe3f2','#ffb4d8'));mE(0,-.6,11,2.8,mV(-3,2,'#9fe0ff','#3a9be0'));mF(-3,-1.5,3,.9,'rgba(255,255,255,.9)');
  for(let i=0;i<3;i++){const a=ph*1.6+i*2.094,s=1+Math.sin(ph*5+i)*.4;mF(Math.cos(a)*34,Math.sin(a)*9-8,s,s,'#fff')}
 }else if(id==='montaria-nuvem'){
  mF(0,13,36,5,'rgba(255,255,255,.35)');
  const bolas=[[-24,3,10],[-12,6,11.5],[3,7,11.5],[17,4,10.5],[27,2,7.5],[-6,-2,13.5],[11,-1,11],[-19,-1,8]];
  bolas.forEach(([a,b,r])=>{cx.fillStyle='#f4fbff';cx.beginPath();cx.arc(a,b+Math.sin(ph+a)*.8,r,0,7);cx.fill();cx.stroke()});
  bolas.forEach(([a,b,r])=>{cx.fillStyle=mV(b-r,b+r,'#ffffff','#cfe4ff');cx.beginPath();cx.arc(a,b+Math.sin(ph+a)*.8,r-1.6,0,7);cx.fill()});
  mF(-6,-8,6,2.4,'rgba(255,255,255,.9)',-.3);mF(-20,-4,3,1.3,'rgba(255,255,255,.9)',-.3);
  cx.strokeStyle='rgba(120,160,210,.55)';cx.lineWidth=1.2;[[-18,9,-8,11],[0,11,12,10],[14,8,22,8]].forEach(([a,b,c2,d])=>{cx.beginPath();cx.moveTo(a,b);cx.quadraticCurveTo((a+c2)/2,d+2,c2,d);cx.stroke()});cx.lineWidth=2.5;cx.strokeStyle=ink;
  [[-30,-8],[30,-6],[0,-18],[-14,12],[20,13]].forEach(([a,b],i)=>{const s=1.4+Math.sin(ph*3+i*2)*.9;mP([[a,b-s*2],[a+s*.6,b-s*.6],[a+s*2,b],[a+s*.6,b+s*.6],[a,b+s*2],[a-s*.6,b+s*.6],[a-s*2,b],[a-s*.6,b-s*.6]],'#fff7b0',1)})
 }else if(id==='montaria-tapete'){
  const w=Math.sin(ph*1.4)*2.4;
  mF(0,14,34,3.4,'rgba(255,210,63,.22)');
  cx.rotate(Math.sin(ph)*.03);
  cx.strokeStyle=ink;cx.fillStyle=mV(-4,10,'#e8465c','#a81f36');cx.beginPath();cx.moveTo(-35,-3+w);cx.quadraticCurveTo(0,4-w*1.6,35,-3+w);cx.lineTo(35,5+w);cx.quadraticCurveTo(0,12-w*1.6,-35,5+w);cx.closePath();cx.fill();cx.stroke();
  cx.strokeStyle='#ffd23f';cx.lineWidth=2;cx.beginPath();cx.moveTo(-31,.4+w*.8);cx.quadraticCurveTo(0,6.4-w*1.4,31,.4+w*.8);cx.stroke();cx.beginPath();cx.moveTo(-31,3.4+w*.8);cx.quadraticCurveTo(0,9.6-w*1.4,31,3.4+w*.8);cx.stroke();
  [-20,-10,0,10,20].forEach((a,i)=>{const c=i%2?'#2fb5a8':'#ffd23f',yy=2.4+4*(1-Math.abs(a)/35)*.5-w*.2;mP([[a,yy-1.8],[a+2.4,yy],[a,yy+1.8],[a-2.4,yy]],c,1)});
  mF(0,2.4,5,1.7,'rgba(255,255,255,.25)');
  cx.strokeStyle=ink;cx.lineWidth=1.4;[-33,-29,-25,25,29,33].forEach((a,i)=>{const e=a<0?-1:1;cx.beginPath();cx.moveTo(a,5.6+w);cx.lineTo(a+e*(i%3)*.5,10+w+Math.sin(ph*2+a)*1.2);cx.stroke()});
  [-33,-29,-25,25,29,33].forEach((a,i)=>mF(a+(a<0?-1:1)*(i%3)*.5,10.6+w+Math.sin(ph*2+a)*1.2,1,1,'#ffd23f'));
  for(let i=0;i<3;i++){const s=1+Math.sin(ph*4+i*2)*.5;mP([[-38-i*5,6+i*2-s],[-38-i*5+s,6+i*2],[-38-i*5,6+i*2+s],[-38-i*5-s,6+i*2]],'#fff7b0',1)}
 }
 cx.restore()}
function drawPet(b,ink){if(!pet||b!==pet.b)return;const p=b.position,mv=Math.min(1,Math.abs(b.velocity.x)/2.4),ai=fr-b.plugin.g>5,ph=fr*.32*(1+mv);
 const sw=k=>ai?(k%2?.7:-.7):Math.sin(ph+k*1.57)*.6*mv;
 cx.save();cx.translate(p.x,p.y);cx.scale(pet.face,1);cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=2.5;cx.strokeStyle=ink;
 const leg=(x,y0,y1,k,col,w)=>{const a=sw(k),L=y1-y0;cx.beginPath();cx.moveTo(x,y0);cx.lineTo(x+Math.sin(a)*L,y0+Math.cos(a)*L);cx.strokeStyle=ink;cx.lineWidth=w+3;cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.stroke()};
 const el=(x,y,rx,ry,col,rot)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,rot||0,0,7);cx.fillStyle=col;cx.fill();cx.lineWidth=2.5;cx.strokeStyle=ink;cx.stroke()};
 const line=(x0,y0,x1,y1,w,col)=>{cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.strokeStyle=ink;cx.lineWidth=w+3;cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.stroke()};
 if(pet.type==='cobra'){const pts=[];for(let i=0;i<12;i++)pts.push([-19+i*3.5,.5+Math.sin(i*.85-ph*1.3*(.3+mv))*(1.6+1.6*mv)-(i>8?(i-8)*2.4:0)]);
  cx.beginPath();pts.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.strokeStyle=ink;cx.lineWidth=9.5;cx.stroke();cx.strokeStyle='#4caf50';cx.lineWidth=6;cx.stroke();
  cx.fillStyle='#2e7d32';pts.forEach(([x,y],i)=>{if(i%2===0&&i>0&&i<10){cx.beginPath();cx.arc(x,y,1.5,0,7);cx.fill()}});
  const [hx,hy]=pts[11];el(hx+2.5,hy-1.5,5.5,4.4,'#4caf50',-.3);
  cx.fillStyle='#fff';cx.beginPath();cx.arc(hx+3.5,hy-3,1.8,0,7);cx.fill();cx.fillStyle='#111';cx.beginPath();cx.arc(hx+4,hy-3,.9,0,7);cx.fill();
  if(Math.floor(fr/14)%3===0){cx.strokeStyle='#e0334c';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(hx+8,hy-1);cx.lineTo(hx+13,hy-1);cx.lineTo(hx+15,hy-3);cx.moveTo(hx+13,hy-1);cx.lineTo(hx+15,hy+1);cx.stroke()}}
 else if(pet.type==='cavalo'){const hc='#a8672f',dk='#6b3a1c';
  leg(-13,5,17,1,dk,4.5);leg(13,5,17,3,dk,4.5);
  cx.beginPath();cx.moveTo(-18,-4);cx.quadraticCurveTo(-27,-2+Math.sin(fr*.15)*2,-25,9);cx.strokeStyle=ink;cx.lineWidth=7;cx.stroke();cx.strokeStyle='#3a2216';cx.lineWidth=4;cx.stroke();
  el(0,-1,20,9.5,hc);leg(-9,5,17,0,hc,4.5);leg(9,5,17,2,hc,4.5);
  line(12,-3,19,-16,9.5,hc);line(10,-8,16,-21,2.5,'#3a2216');
  el(24,-17.5,8.5,4.8,hc,.5);el(29,-14.5,3.6,3.1,'#d2a679',.5);
  cx.beginPath();cx.moveTo(18,-21);cx.lineTo(18,-28);cx.lineTo(22,-22);cx.closePath();cx.fillStyle=hc;cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();
  cx.fillStyle='#111';cx.beginPath();cx.arc(25,-19,1.5,0,7);cx.fill()}
 else{const gc='#f4f1e8',gd='#cfc8b8';
  leg(-8,4,12,1,gd,3.5);leg(9,4,12,3,gd,3.5);
  cx.beginPath();cx.moveTo(-12,-5);cx.lineTo(-17,-10);cx.lineTo(-10,-8);cx.closePath();cx.fillStyle=gc;cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();
  el(0,-1,13.5,8,gc);leg(-5,4,12,0,gc,3.5);leg(12,4,12,2,gc,3.5);
  line(8,-4,14,-9,6.5,gc);el(15,-10,5.8,5.2,gc);el(19.5,-8,3.6,2.8,gd);
  cx.beginPath();cx.moveTo(12.5,-14);cx.quadraticCurveTo(8,-18,6,-23);cx.strokeStyle=ink;cx.lineWidth=5;cx.stroke();cx.strokeStyle='#8a7a66';cx.lineWidth=2.5;cx.stroke();
  el(10.5,-12,4,2,gd,.6);
  cx.beginPath();cx.moveTo(18,-4);cx.lineTo(19.5,2);cx.lineTo(16,-3);cx.closePath();cx.fillStyle='#fff';cx.fill();cx.lineWidth=1.5;cx.strokeStyle=ink;cx.stroke();
  cx.fillStyle='#111';cx.beginPath();cx.arc(17,-11.5,1.3,0,7);cx.fill();cx.beginPath();cx.arc(21.5,-8.5,.9,0,7);cx.fill()}
 cx.restore()}
function drawAnim(b,ink){const p=b.position,pl=b.plugin,k=pl.k,d=pl.dir||1,dd=pl.dead;if(pl.rm)return;const C=pl.c||COL[k]||'#888';
 const el=(x,y,rx,ry,col,rot)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,rot||0,0,7);cx.fillStyle=col;cx.fill();cx.stroke()},
 lg=(fn,wi,wc)=>{cx.beginPath();fn();cx.lineWidth=wi||5;cx.strokeStyle=ink;cx.stroke();cx.lineWidth=wc||2.4;cx.strokeStyle=C;cx.stroke();cx.lineWidth=2.5;cx.strokeStyle=ink},
 eye=(x,y,r)=>{cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.stroke();cx.fillStyle='#111';cx.beginPath();cx.arc(x+r*.35,y,r*.5,0,7);cx.fill()},
 tri=(x0,y0,x1,y1,x2,y2,col)=>{cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.lineTo(x2,y2);cx.closePath();cx.fillStyle=col;cx.fill();cx.stroke()};
 cx.save();cx.lineJoin='round';cx.lineCap='round';cx.lineWidth=2.5;cx.strokeStyle=ink;
 const w=Math.sin(fr*.3+p.x*.05);
 if(k==='aranha'){cx.beginPath();cx.moveTo(p.x,pl.top);cx.lineTo(p.x,p.y-6);cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.5;cx.stroke();cx.strokeStyle=ink;cx.translate(p.x,p.y);
  for(const s of[-1,1])for(let i=0;i<4;i++){const wg=Math.sin(fr*.2+i*1.3)*3;lg(()=>{cx.moveTo(s*5,2);cx.quadraticCurveTo(s*(13+i*2),-10+i*4+wg,s*(19+i*2),8+i*3+wg)},5,2.4)}
  el(0,5,9,10,C);el(0,-7,6.5,5.5,C);eye(-2.5,-8,2);eye(2.5,-8,2);cx.fillStyle='#e0334c';cx.beginPath();cx.arc(0,9,2.2,0,7);cx.fill()}
 else{cx.translate(p.x,pl.walk?p.y+12:p.y);if(dd)cx.scale(1,.3);cx.scale(k==='morcego'?1:d,1);if(k==='pinguim')cx.scale(.85,.85);if(k==='lobo')cx.scale(.8,.8);
 if(k==='besouro'){for(let i=0;i<3;i++){const o=-8+i*8,s=Math.sin(fr*.4+i*2)*2.5;lg(()=>{cx.moveTo(o,-4);cx.lineTo(o+s,2)})}
  cx.beginPath();cx.ellipse(0,-6,14,12,0,Math.PI,0);cx.closePath();cx.fillStyle=C;cx.fill();cx.stroke();
  cx.fillStyle='#1a1214';[[-6,-10],[3,-14],[6,-7],[-1,-5]].forEach(([x,y])=>{cx.beginPath();cx.arc(x,y,2.2,0,7);cx.fill()});
  cx.beginPath();cx.moveTo(0,-18);cx.lineTo(0,-6);cx.lineWidth=1.5;cx.stroke();cx.lineWidth=2.5;el(13,-5,5.5,5,'#2a1f22');eye(14.5,-7,1.8)}
 else if(k==='escorpiao'){for(let i=0;i<4;i++){const o=-8+i*5,s=Math.sin(fr*.4+i*1.6)*2.5;lg(()=>{cx.moveTo(o,-6);cx.lineTo(o-3+s,0)})}
  lg(()=>{cx.moveTo(-10,-8);cx.quadraticCurveTo(-26,-10,-22,-26);cx.quadraticCurveTo(-18,-34,-8,-30)},9,5.5);tri(-8,-34,0,-30,-6,-24,'#e0334c');
  el(0,-7,12,6.5,C);lg(()=>{cx.moveTo(10,-8);cx.lineTo(18,-13)},6,3.5);lg(()=>{cx.moveTo(10,-6);cx.lineTo(18,-2)},6,3.5);el(20,-13,4,3,C,.4);el(20,-2,4,3,C,-.4);eye(8,-11,1.8)}
 else if(k==='cobra'){const pts=[];for(let i=0;i<13;i++)pts.push([-20+i*3.2,-5+Math.sin(i*.9-fr*.25)*2.6-(i>9?(i-9)*5.5:0)]);
  lg(()=>pts.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y)),10,6.5);
  const [hx,hy]=pts[12];el(hx+2,hy-1,6.5,5,C,-.3);eye(hx+3.5,hy-3,2);
  if(fr%50<12){cx.strokeStyle='#e0334c';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(hx+8,hy-1);cx.lineTo(hx+14,hy-1);cx.moveTo(hx+14,hy-1);cx.lineTo(hx+17,hy-4);cx.moveTo(hx+14,hy-1);cx.lineTo(hx+17,hy+2);cx.stroke()}}
 else if(k==='pinguim'){cx.rotate(Math.sin(fr*.22)*.07);el(-3+w*2.5,-1,5.5,2.8,'#ff9a2a');el(5-w*2.5,-1,5.5,2.8,'#ff9a2a');
  el(0,-17,11,17,'#1f2a3a');el(2.5,-15,6.5,12.5,'#f4f4f4');el(-9,-15,3.5,8,'#1f2a3a',.35+w*.25);tri(8,-24,17,-21,8,-19,'#ff9a2a');eye(5,-26,2.6)}
 else if(k==='lobo'){for(const [o,ph] of [[-11,0],[-6,2],[7,1],[12,3]]){const s=Math.sin(fr*.45+ph*1.6)*5;lg(()=>{cx.moveTo(o,-12);cx.lineTo(o+s,0)},6,3.5)}
  lg(()=>{cx.moveTo(-14,-18);cx.quadraticCurveTo(-24,-22+w*3,-26,-12)},7,4);
  el(0,-17,16,8.5,C);el(-3,-14,9,5,'#c9ced6');el(16,-23,8,6.5,C,-.2);el(23,-21,5.5,3.5,'#c9ced6',.1);tri(12,-28,13,-36,17,-28,C);tri(17,-28,20,-35,22,-27,C);
  cx.fillStyle='#ffd23f';cx.beginPath();cx.arc(18,-24,1.8,0,7);cx.fill();cx.fillStyle='#111';cx.beginPath();cx.arc(27,-21,1.4,0,7);cx.fill()}
 else if(k==='caranguejo'){for(const s of[-1,1])for(let i=0;i<3;i++){const sw=Math.sin(fr*.5+i*2+(s>0?1:0))*2;lg(()=>{cx.moveTo(s*8,-6);cx.lineTo(s*(15+i*2),-4+i*2+sw);cx.lineTo(s*(17+i*2),2)})}
  for(const s of[-1,1]){const c2=Math.sin(fr*.15+(s>0?2:0))*3;lg(()=>{cx.moveTo(s*10,-10);cx.lineTo(s*17,-18+c2)},5,3);el(s*18,-21+c2,6,4.8,C,s*.5);cx.beginPath();cx.moveTo(s*18,-21+c2);cx.lineTo(s*22,-24+c2);cx.lineWidth=1.6;cx.stroke();cx.lineWidth=2.5}
  el(0,-8,13,8,C);for(const s of[-1,1]){lg(()=>{cx.moveTo(s*4,-14);cx.lineTo(s*5,-19)},3,1.8);eye(s*5,-20,2.6)}}
 else if(k==='morcego'){const fl=Math.sin(fr*.4+p.x*.05);for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*3,-3);cx.lineTo(s*14,-12-14*fl);cx.lineTo(s*24,-4-8*fl);cx.lineTo(s*19,1-3*fl);cx.lineTo(s*13,0);cx.lineTo(s*9,6);cx.lineTo(s*4,4);cx.closePath();cx.fillStyle=C;cx.fill();cx.stroke()}
  el(0,0,6.5,9,C);tri(-5,-6,-4,-15,-1,-8,C);tri(5,-6,4,-15,1,-8,C);cx.fillStyle='#ff4f6a';[-2.5,2.5].forEach(x=>{cx.beginPath();cx.arc(x,-2,1.5,0,7);cx.fill()});cx.fillStyle='#fff';cx.fillRect(-2.5,3,1.6,3);cx.fillRect(1,3,1.6,3)}
 else if(k==='vespa'){const fl=Math.sin(fr*.9+p.x);el(-3,-9,9,4,'rgba(210,235,255,.75)',-.5+fl*.35);el(3,-9,8,3.5,'rgba(210,235,255,.75)',-.2-fl*.35);
  el(-9,1,10,6,C);cx.fillStyle='#222';cx.fillRect(-13,-4,3,10);cx.fillRect(-7,-4,3,10);tri(-19,1,-13,-2,-13,4,'#555');
  el(3,0,6.5,5.5,C);el(10,-1,5,4.8,'#333');cx.fillStyle='#ff4f4f';cx.beginPath();cx.arc(12,-2,1.5,0,7);cx.fill()}}
 cx.restore()}
const THEMES=[{n:'Floresta'},
{n:'Deserto',fx:'poeira',v:{'--sky':'#e8a64f','--sky2':'#ffe2a8','--sea':'#d9a066','--deep':'#b9783f','--ground':'#c28a4a','--strip':'#9aa04a'}},
{n:'Neve',fx:'neve',v:{'--sky':'#8fb8e8','--sky2':'#eef6ff','--sea':'#c9dcf2','--deep':'#9ab7d6','--ground':'#dfe8f2','--strip':'#bcd3e8'}},
{n:'Noite',fx:'estrelas',sun:'#f4f0d0',v:{'--sky':'#0f1a3d','--sky2':'#3b3f78','--sea':'#2a3360','--deep':'#1f2748','--ground':'#3a3560','--strip':'#4a7a6a'}},
{n:'Pôr do sol',v:{'--sky':'#6a2a5a','--sky2':'#ff9a5a','--sea':'#8a3a6a','--deep':'#5a2a50','--ground':'#5a3030','--strip':'#8a4a2a'}}];
let TM=THEMES[0];
function applyTheme(i){TM=THEMES[i]||THEMES[0];const rs=document.documentElement.style;['--sky','--sky2','--sea','--deep','--ground','--strip'].forEach(k=>TM.v?rs.setProperty(k,TM.v[k]):rs.removeProperty(k))}
// sons de ambiente e de corrida (observa o que mudou desde o último quadro)
const SN={w:false,h:-1,cp:null,d:0,pos:null,pt:0,fim:0,reta:0,r:0};
function sons(t,inW){
 sincChaves();
 if(SN.r!==raceId){SN.r=raceId;SN.pos=null;SN.fim=0;SN.reta=0;SN.d=deaths}
 if(inW&&!SN.w)SFX.play('splash');SN.w=inW;
 if(inW&&!acc.snorkel&&air<30&&fr%30===0)SFX.play('folego');
 if(hang>=0&&SN.h<0)SFX.play('corda');SN.h=hang;
 if(cp&&cp!==SN.cp)SFX.play('marco');SN.cp=cp;
 if(deaths>SN.d)SFX.play('renasce');SN.d=deaths;
 Composite.allBodies(world).forEach(q=>{const p=q.plugin;if(q.label==='crumb'&&p.t&&!p.snd){p.snd=1;SFX.play('racha')}else if(q.label==='lever'){if(p.on&&!p.snd)SFX.play('alavanca');p.snd=p.on}});
 if(raceSt!=='go'||myFin)return;
 const n=standings().filter(q=>!q.me).length;if(n>SN.fim)SFX.play('rival');SN.fim=n;
 const L=LV[lvl];if(!SN.reta&&!isMap()&&L&&L.g&&(lvl===101&&window.obraRota?window.obraRota.total-window.obraRota.dist(t.position.x,t.position.y):Math.hypot(L.g[0]-t.position.x,L.g[1]-t.position.y))<600){SN.reta=1;SFX.play('reta');tm='🏁 Reta final!';tt=110}
 if(trainMode&&bots.length&&!isMap()&&fr-SN.pt>120){const pos=bots.filter(b=>b.x>t.position.x+40).length;if(SN.pos!==null&&pos!==SN.pos){SFX.play(pos<SN.pos?'passou':'passado');SN.pt=fr}SN.pos=pos}
}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#modesel button,#perfil button,#menu button,#rgo,#rmn,#rlv'))SFX.play('clique')},true);
// trilha de pontos seguros: ao morrer, volta VOLTA pixels para trás
const VOLTA=350;let trail=[];
function marca(){const p=R.t.position,L=LV[lvl];if(!L||!L.p.some(([x,y,w])=>p.x>x+25&&p.x<x+w-25&&p.y<y&&p.y>y-100))return;const u=trail[trail.length-1];if(u&&Math.hypot(p.x-u.x,p.y-u.y)<40)return;trail.push({x:p.x,y:p.y-10,l:lvl});if(trail.length>600)trail.shift()}
function pontoAtras(){const u=trail[trail.length-1];if(!u||u.l!==lvl)return null;let i=trail.length-1;while(i>0&&Math.hypot(trail[i].x-u.x,trail[i].y-u.y)<VOLTA)i--;trail.length=i+1;return trail[i]}
function irPara(c){const dx=c.x-R.t.position.x,dy=c.y-R.t.position.y;R.parts.forEach(q=>{Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy});Body.setVelocity(q,{x:0,y:0})});gates.forEach(q=>{if(q.x<c.x)q.open=1});inv=fr+150}
// cada chave é de um corredor só: q.got = 1 (você) ou o bot. Quando quem pegou morre, ela volta
function guardaChaves(){return isMap()?mkeyItems.map(k=>k.got):null}
function devolveChaves(g){if(!g||!isMap())return;mkeyItems.forEach((k,i)=>{if(g[i]&&g[i]!==1)k.got=g[i]})}
// multiplayer: cada um avisa quais chaves tem (mk). got = 2 é chave na mão de outro jogador.
// Se dois pegam juntos, fica com quem pegou primeiro. Quem morre ou sai, solta a chave.
let mkEnviado='';
function sincChaves(){
 if(trainMode||raceSt!=='go'||!isMap())return;
 const gente=peersNow(),eu=String((gente.find(p=>p.isMe)||{}).peer||''),dono={};
 gente.forEach(p=>{const m=!p.isMe&&p.presence&&p.presence.mk;if(!m||m.r!==raceId||!Array.isArray(m.k))return;
  m.k.forEach(([i,t])=>{const o={t,id:String(p.peer),nm:cleanNm(p.presence.nm)},a=dono[i];if(!a||o.t<a.t||(o.t===a.t&&o.id<a.id))dono[i]=o})});
 mkeyItems.forEach((k,i)=>{const o=dono[i];
  if(k.got===1){if(!k.t)k.t=Date.now();if(o&&(o.t<k.t||(o.t===k.t&&o.id<eu))){k.got=2;k.t=0;mkeys.delete(k.c);tm='🗝️ '+o.nm+' pegou a chave '+CN[k.c]+' primeiro!';tt=170}}
  else{k.t=0;if(o){if(!k.got){tm='🗝️ '+o.nm+' pegou a chave '+CN[k.c]+'!';tt=150}k.got=2}else if(k.got===2)k.got=0}});
 const minhas=[];mkeyItems.forEach((k,i)=>{if(k.got===1)minhas.push([i,k.t||(k.t=Date.now())])});
 const sig=raceId+':'+JSON.stringify(minhas);if(sig!==mkEnviado){mkEnviado=sig;pres({mk:{r:raceId,k:minhas}})}
}
function die(m){if(st!=='play')return;st='dead';cp=null;deaths++;bump('d');SFX.play('die');msg=m||'Ops! Você se esborrachou.';timer=setTimeout(()=>{const v=pontoAtras(),ch=guardaChaves();hearts=3;load(lvl);devolveChaves(ch);if(v)irPara(v);updHud()},1000)}
function hurt(m,up){if(st!=='play'||inv>fr||pw.sh>0)return;hearts--;SFX.play('hurt');try{const mk=Object.keys(NM).find(k=>NM[k]===m);if(mk)SFX.play('mon_'+mk)}catch(e){}updHud();if(hearts>0){slowT=400;slowS=.5}if(hearts<=0){die(m||'Sem corações! Recomeçando a fase.');return}inv=fr+110;tm='Ai! Restam '+hearts+(hearts===1?' coração':' corações');tt=130;if(up)R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x*.5,y:-up}))}
function fallLoss(m){if(st!=='play')return;hearts--;updHud();if(hearts<=0){die(m||'Sem corações! Recomeçando a fase.');return}SFX.play('hurt');deaths++;bump('d');st='dead';msg=(m||'Ops!')+' -1 coração';timer=setTimeout(()=>{const v=pontoAtras(),ch=guardaChaves();load(lvl);devolveChaves(ch);if(v&&!(cp&&cp.l===lvl))irPara(v);if(cp&&cp.l===lvl){const dx=cp.x-R.t.position.x,dy=cp.y-R.t.position.y;R.parts.forEach(q=>Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy}));cp=null;tm='🚩 Voltou ao checkpoint!';tt=150;updHud()}},1000)}
function loseSn(m){acc.snorkel=0;snOn=0;snT=0;Composite.allBodies(world).forEach(q=>{if(q.label==='got'&&q.plugin.k==='snorkel')q.label='item'});tm=m;tt=170;updHud()}
function win(){if(st!=='play'||raceSt!=='go'||myFin)return;st='win';SFX.play('win');myFin=Math.max(1,Math.round(performance.now()-goAt));pres({fin:{r:raceId,t:myFin}});tm='🚩 Você chegou! '+(myFin/1000).toFixed(2)+'s';tt=240;slowT=0;updHud();scan();awardPts()}

Events.on(engine,'collisionStart',e=>{for(const p of e.pairs){[[p.bodyA,p.bodyB],[p.bodyB,p.bodyA]].forEach(([a,b])=>{
 if(a.plugin&&a.plugin.r){if(b.label==='hz'&&b.plugin.walk){if(a.position.y<b.position.y-6&&a.velocity.y>.5)stomp(b);else if(!b.plugin.dead)hurt(NM[b.plugin.k]||'Um bicho te pegou!',6)}else if(b.label==='hz'||(b.label==='lava'&&!acc.boots))hurt(b.label==='hz'?NM[b.plugin.k]:'',b.label==='lava'?12:6);if(b.label==='goal')win();
  if(b.label==='chest'&&!b.plugin.open)openChest(b);
  if(b.label==='coin'&&!b.plugin.got){b.plugin.got=1;cg.add(b.plugin.key);coins++;sc();updHud();pickFx('coin',b.position.x,b.position.y)}
  if(b.label==='tnt'&&!b.plugin.lit){b.plugin.lit=fr;tm='Pavio aceso! Corra!';tt=110}
  if(b.label==='heart'&&!b.plugin.got&&hearts<3){b.plugin.got=1;hearts++;updHud();pickFx('heart',b.position.x,b.position.y);tm='Coração recuperado!';tt=110}
  if(b.label==='bub'&&!b.plugin.got){b.plugin.got=1;air=70;if(snOn)snT=Math.min(3600,snT+600);tm=snOn?'Bolha! +10s de snorkel':'Bolha de ar!';tt=110;updHud();pickFx('bub',b.position.x,b.position.y);for(let i=0;i<8;i++)spl.push({x:b.position.x,y:b.position.y,vx:Math.cos(i*.78)*2,vy:Math.sin(i*.78)*2-1,t:25})}if(b.label==='item'){acc[b.plugin.k]=1;b.label='got';updHud();tm=b.plugin.k==='boots'?'Botas pegas! Agora dá para andar na lava.':'Snorkel pego! Dura 45s a partir de quando você entrar na água.';tt=170}
  if(b.label==='spring'&&a.label==='leg'&&st==='play'){R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x,y:-13}));ground=-99;lastJ=fr;b.plugin.t=12;SFX.play('spring')}
  if(b.label==='lever'&&b.plugin.br!==undefined&&!b.plugin.on){b.plugin.on=1;b.plugin.t=fr;if(brs[b.plugin.br])brs[b.plugin.br].on=1;tm='Alavanca puxada! A ponte está se estendendo.';tt=170}
  if(b.label==='lever'&&!b.plugin.on&&gates[b.plugin.i]&&!gates[b.plugin.i].open){b.plugin.on=1;b.plugin.t=fr;const gi=b.plugin.i,ls=levers.filter(q=>q.plugin.i===gi),oc=ls.filter(q=>q.plugin.on).length;if(oc===ls.length){gates[gi].open=1;tm='Todas as alavancas! O muro está subindo.'}else tm='Alavanca '+oc+'/'+ls.length+' - rápido, elas desligam!';tt=170}}})}});
Events.on(engine,'collisionActive',e=>{for(const p of e.pairs){[[p.bodyA,p.bodyB],[p.bodyB,p.bodyA]].forEach(([a,b])=>{
 if(a.label==='leg'&&!b.isSensor&&!(b.plugin&&(b.plugin.r||b.plugin.muro&&a.position.y>b.bounds.min.y)))ground=fr;if(a.label==='pet'&&!b.isSensor)a.plugin.g=fr;if(a.label==='leg'&&b.label==='crumb'&&!b.plugin.t)b.plugin.t=fr;if(a.label==='leg'&&b.plugin&&b.plugin.ms)b.plugin.carry=fr;if(a.plugin&&a.plugin.r&&(b.label==='hz'||(b.label==='lava'&&!acc.boots)))hurt('',b.label==='lava'?12:6)})}});

Events.on(engine,'beforeUpdate',()=>{
 fr++;andarPraca();fi+=1+Math.min(.6,lvl*.04);if(raceSt==='count'||frzUntil>fr){for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0}
 saws.forEach(s=>Body.setPosition(s.b,{x:s.x+s.ax*Math.sin(fr*s.v),y:s.y+s.ay*Math.sin(fr*s.v)}));
 birds.forEach(q=>{const a=fr*q.v+q.ph;Body.setPosition(q.b,{x:q.x+q.ax*Math.sin(a),y:q.y+q.ay*Math.sin(a*2.3)});q.b.plugin.dir=Math.cos(a)>=0?1:-1});
 const obs=Composite.allBodies(world).filter(o=>o.label==='crate'||o.label==='tnt'||o.label==='rock'||o.label==='gate'||o.label==='caixa');
 gms.forEach(q=>{const pl=q.b.plugin;if(pl.dead){if(fr-pl.dead>40&&!pl.rm){pl.rm=1;Composite.remove(world,q.b)}return}let nx=q.b.position.x+q.d*(q.sp||.9);
  // bicho não atravessa caixa, TNT, pedra nem muro: encosta e dá meia-volta
  obs.forEach(o=>{const a=o.bounds;if(a.max.y<=q.y-12||a.min.y>=q.y+10||a.max.x<=nx-14||a.min.x>=nx+14)return;const right=o.position.x>q.b.position.x;q.d=right?-1:1;nx=right?a.min.x-14:a.max.x+14});
  nx=Math.max(q.x0-1,Math.min(q.x1+1,nx));Body.setPosition(q.b,{x:nx,y:q.y});if(nx>q.x1)q.d=-1;if(nx<q.x0)q.d=1;pl.dir=q.d});
 {const pt=R.t.position;fish.forEach(f=>{const near=st==='play'&&pt.x>f.x0-30&&pt.x<f.x1+30&&pt.y>f.y0-10&&pt.y<f.y1+30&&Math.hypot(pt.x-f.x,pt.y-f.y)<210;
  if(near){f.dir=pt.x>f.x?1:-1;f.x+=f.dir*f.sp*1.35;f.y+=Math.max(-1.5,Math.min(1.5,(pt.y-f.y)*.05))}else{f.x+=f.dir*f.sp;if(f.x>f.x1)f.dir=-1;if(f.x<f.x0)f.dir=1;f.y+=(f.by+Math.sin(fr*.04+f.ph)*16-f.y)*.05}
  f.x=Math.max(f.x0,Math.min(f.x1,f.x));f.y=Math.max(f.y0,Math.min(f.y1,f.y));Body.setPosition(f.b,{x:f.x,y:f.y});f.b.plugin.dir=f.dir})}
 mst.forEach(b=>{const p=b.plugin,nx=p.x+p.ax*Math.sin(fr*p.v),ny=p.y+p.ay*Math.sin(fr*p.v);Body.setPosition(b,{x:nx,y:ny});if(fr-p.carry<4&&st==='play')R.parts.forEach(q=>Body.translate(q,{x:nx-p.px,y:ny-p.py}));p.px=nx;p.py=ny});
 tnts.slice().forEach(b=>{if(b.plugin.lit&&fr-b.plugin.lit>=75)boom(b)});
 brs.forEach(q=>{if(q.on&&q.k<q.n&&fr%3===0){const sw=q.w/q.n,b=Bodies.rectangle(q.x+q.k*sw+sw/2,q.y+8,sw+1,16,{isStatic:true,friction:.8});b.label='bridge';b.plugin={};Composite.add(world,b);q.k++}});
 Composite.allBodies(world).forEach(q=>{if(q.label==='crate'&&q.position.y>900&&q.plugin&&q.plugin.sx!==undefined){Body.setPosition(q,{x:q.plugin.sx,y:q.plugin.sy});Body.setVelocity(q,{x:0,y:0});if(gb===q)gb=null}});
 crumbs.forEach(b=>{const q=b.plugin;if(q.t&&!q.gone&&fr-q.t>45){q.gone=fr;Composite.remove(world,b)}else if(q.gone&&fr-q.gone>200){q.gone=0;q.t=0;Composite.add(world,b)}});
 if(pet){const pb=pet.b,pt=R.t.position,pp=pb.position,dx=pt.x-face*52-pp.x;
  if(Math.hypot(pt.x-pp.x,pt.y-pp.y)>460||pp.y>700||pet.low>100){Body.setPosition(pb,{x:pt.x-face*44,y:pt.y-12});Body.setVelocity(pb,{x:0,y:0});pet.low=0}
  else{pet.low=Math.abs(pt.y-pp.y)>120?pet.low+1:0;const vx=Math.abs(dx)>16?Math.max(-4.4,Math.min(4.4,dx*.07)):0,gr=fr-pb.plugin.g<4;
   Body.setVelocity(pb,{x:pb.velocity.x+(vx-pb.velocity.x)*.25,y:pb.velocity.y});if(Math.abs(vx)>.4)pet.face=vx>0?1:-1;
   if(gr&&fr-pet.lj>30&&((pt.y<pp.y-70&&Math.abs(dx)<90)||(Math.abs(vx)>1.2&&Math.abs(pb.velocity.x)<.35))){Body.setVelocity(pb,{x:pb.velocity.x,y:-9});pet.lj=fr}}}
 levers.forEach(q=>{const p=q.plugin;if(p.on&&gates[p.i]&&!gates[p.i].open&&fr-p.t>LT){p.on=0;tm='Uma alavanca desligou! Mais rápido.';tt=150}});
 ropes.forEach((q,i)=>{const at=hang===i;q.w+=-(.278/q.len)*Math.sin(q.th);if(!at&&Math.abs(q.th)<.7)q.w+=Math.sign(q.w||1)*.00006;q.w*=at?.9985:.9998;q.th+=q.w});
 gates.forEach(q=>{if(q.open&&q.off<140){q.off=Math.min(140,q.off+1.6);Body.setPosition(q.b,{x:q.x,y:q.y-190-q.off})}});if(tt>0)tt--;
 if(st!=='play'&&st!=='win')return;
 const g=fr-ground<5,t=R.t,inW=pools.some(p=>t.position.x>p.x&&t.position.x<p.x+p.w&&t.position.y>p.y&&t.position.y<p.y+p.h);
 if(st==='play'){
  if(acc.snorkel){if(inW){if(!snOn){snOn=1;snT=2700;outT=0;tm='Snorkel ligado: 45 segundos!';tt=150;updHud()}outT=0;if(--snT<=0)loseSn('O tempo do snorkel acabou!');else if(snT%60===0)updHud()}else if(snOn&&++outT>90)loseSn('Saiu da água: o snorkel sumiu.');air=Math.min(70,air+2)}
  else if(inW){if(--air<=0)fallLoss('Você se afogou!')}else air=Math.min(70,air+2)}
 const d=(st==='win'?0:((keys.ArrowRight||keys.KeyD||btn.r?1:0)-(keys.ArrowLeft||keys.KeyA||btn.l?1:0)))*(invUntil>fr?-1:1)*(slowUntil>fr?.45:1);
 const k=g?.18:.06;
 const up=puloTecla(),onC=st==='play'&&hang<0&&climbs.some(c=>t.position.x>c.x-6&&t.position.x<c.x+c.w+4&&t.position.y>c.y-48&&t.position.y<c.y+c.h+40);
 if(onC&&stam>0){R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x,y:up?-2.4:b.velocity.y*.3}));stam-=up?1:.2}else if(g&&!inW)stam=Math.min(100,stam+2);
 const nj=up&&!pUp;pUp=up;if(rcd>0)rcd--;
 if(giro>0){giro--;if(g||hang>=0||inW||st!=='play')giro=0}
 // no lobby as setas e o direcional andam pela praça, então lá vale só ▼ ou C
 {const quer=st==='play'&&g&&!inW&&hang<0&&!onC&&!paused&&(keys.KeyC||btn.d||(lvl>=0&&(keys.ArrowDown||keys.KeyS||(btn.baixo&&!btn.l&&!btn.r))));agach+=((quer?1:0)-agach)*.3;if(agach<.02)agach=0}
 if(st==='play'){
  if(hang>=0){const q=ropes[hang],hx=q.ax+q.len*Math.sin(q.th),hy=q.ay+q.len*Math.cos(q.th),dx=hx-t.position.x,dy=hy+22-t.position.y,vx=q.len*q.w*Math.cos(q.th),vy=-q.len*q.w*Math.sin(q.th);
   R.parts.forEach(b=>{Body.setPosition(b,{x:b.position.x+dx,y:b.position.y+dy});Body.setVelocity(b,{x:vx,y:vy})});
   q.w+=d*.0006;
   if(nj||g){if(!g){giro=GIRO;giroDir=vx<0?-1:1}R.parts.forEach(b=>Body.setVelocity(b,{x:vx*1.1,y:vy-4}));hang=-1;rcd=25;lastJ=fr;SFX.play('jump',.8)}}
  else if(!g&&rcd<=0){ropes.forEach((q,i)=>{if(hang>=0)return;const hx=q.ax+q.len*Math.sin(q.th),hy=q.ay+q.len*Math.cos(q.th);if(Math.hypot(t.position.x-hx,t.position.y-22-hy)<34)hang=i})}}
 if(st==='play'&&hang<0){const gk=keys.KeyE||keys.ShiftLeft||keys.ShiftRight||btn.g;
  if(gk){if(!gb){let bd2=75;Composite.allBodies(world).forEach(q=>{if(q.label==='crate'){const dd=Math.hypot(q.position.x-t.position.x,q.position.y-t.position.y);if(dd<bd2&&Math.abs(q.position.y-t.position.y)<60){bd2=dd;gb=q}}});if(gb){const o=gb.position.x-t.position.x;gdx=(o<0?-1:1)*Math.max(30,Math.min(40,Math.abs(o)))}}
   if(gb){if(Math.abs(gb.position.x-t.position.x)>110||Math.abs(gb.position.y-t.position.y)>90)gb=null;else Body.setVelocity(gb,{x:Math.max(-6,Math.min(6,(t.position.x+gdx-gb.position.x)*.4)),y:gb.velocity.y})}}
  else gb=null}else gb=null;
 const sj=puloTecla(),dn=keys.ArrowDown||keys.KeyS||btn.d;if(hang<0)R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x+(d*(gb?.6:1)*(1-.55*agach)*(lvl<0?4.2:inW?2.9:(pw.sp>0?6.2:pw.kg>0?5:3.9*(1+.1*UP.sp)))-b.velocity.x)*(inW?.12:k),y:inW?b.velocity.y*.85+(sj?-.9:(dn?.35:0)):lvl<0&&g&&!sj&&fr-lastJ>20?Math.max(b.velocity.y,0):b.velocity.y}));
 if(jetT>0&&st==='play'){jetT--;if(jetT%60===0)updHud();if(jetT<=0){tm='O jetpack ficou sem combustível!';tt=160;updHud()}
  if(up&&hang<0){jfl=fr;R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x+(d*5.5-b.velocity.x)*.12,y:Math.max(b.velocity.y-.8,t.position.y<-250?0:-6.5)}))}}
 if(st==='play'){for(const k in pw)if(pw[k]>0){pw[k]--;if(pw[k]<=0){tm={kg:'O canguru foi embora!',sp:'A super velocidade acabou.',sh:'O escudo sumiu.',bal:'O balão estourou!',dj:'O pulo duplo acabou.'}[k];tt=140}if(pw[k]%60===0)updHud()}
  if(pw.bal>0&&!inW&&hang<0)R.parts.forEach(b=>{if(b.velocity.y>1.4)Body.setVelocity(b,{x:b.velocity.x,y:1.4})})}
 if(st==='play'&&hang<0){const q=currents.find(c=>t.position.x>c.x&&t.position.x<c.x+c.w&&t.position.y>c.y&&t.position.y<c.y+c.h);if(q)R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x+q.vx,y:b.velocity.y+q.vy}))}
 if(inW!==wasW){wasW=inW;const pl=pools.find(p=>t.position.x>=p.x&&t.position.x<=p.x+p.w);if(pl)for(let i=0;i<12;i++)spl.push({x:t.position.x,y:pl.y,vx:(hs(i+fr)-.5)*4,vy:-2-hs(i*3+fr)*3,t:30})}
 spl.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.25;q.t--});spl=spl.filter(q=>q.t>0);
 Body.setAngularVelocity(t,t.angularVelocity*.88-t.angle*(g?.05:.015));
 [R.ll,R.lr,R.al,R.ar].forEach(b=>Body.setAngularVelocity(b,b.angularVelocity*.85-b.angle*.05));Body.setAngularVelocity(R.h,R.h.angularVelocity*.6-R.h.angle*.12);
 const aimA=(b,ta,k)=>Body.setAngularVelocity(b,(ta-b.angle)*k),avx=Math.abs(t.velocity.x),avy=t.velocity.y;
 if(g&&!wg&&pvy>4&&!inW&&st==='play'){landT=10;SFX.play('land',Math.max(.55,Math.min(1.2,pvy/11)));for(let i=0;i<7;i++)spl.push({x:t.position.x+(i-3)*5,y:t.position.y+34,vx:(i-3)*.7,vy:-.5-hs(i+fr)*.9,t:16})}
 wg=g;pvy=avy;if(landT>0)landT--;
 if(g)fallS=0;else if(!inW&&st==='play'&&avy>6&&t.velocity.y>0&&!fallS&&hang<0){fallS=1;SFX.play('fall',Math.min(1,avy/14))}
 let pc=null,pdir=0;
 if(g&&!inW&&st==='play'&&hang<0&&(d||gb)){pdir=gb?(gb.position.x>t.position.x?1:-1):(d>0?1:-1);Composite.allBodies(world).forEach(q=>{if(q.label==='crate'&&Math.abs(q.position.y-t.position.y)<48){const dx=(q.position.x-t.position.x)*pdir;if(dx>0&&dx<48)pc=q}})}
 if(hang>=0&&st==='play'){const q=ropes[hang],lean=-q.th*.8,chute=lean-Math.max(-1.1,Math.min(1.1,q.w*30));
  aimA(R.ll,chute+.28,.25);aimA(R.lr,chute-.28,.25);aimA(R.h,lean*.35,.2);Body.setAngularVelocity(t,t.angularVelocity+(lean-t.angle)*.16)}
 else if(giro>0){const f=-face;aimA(R.ll,f*1.5,.4);aimA(R.lr,f*1.1,.4);aimA(R.al,f*1.3,.35);aimA(R.ar,f*.9,.35)}
 else if(inW&&st==='play'&&hang<0){
  sph+=d?.2:.1;const sw=Math.sin(sph),f=-face,tilt=d?face*(dn?1.35:sj?.55:.95):face*.25;
  aimA(R.ar,f*(1.9+1.1*sw),.3);aimA(R.al,f*(1.9-1.1*sw),.3);
  const k2=d?.35:.6;aimA(R.lr,tilt+Math.sin(sph*2)*k2,.3);aimA(R.ll,tilt-Math.sin(sph*2)*k2,.3);
  aimA(R.h,tilt*.5,.25);Body.setAngularVelocity(t,t.angularVelocity+(tilt-t.angle)*.12)}
 else if(pc){wph+=d?.11:0;const w=Math.sin(wph),a=-pdir*1.45;aimA(R.ar,a,.35);aimA(R.al,a*.93,.35);aimA(R.ll,d?w*.6:0,.4);aimA(R.lr,d?-w*.6:0,.4);aimA(R.h,0,.3);
  const pushing=!gb||(d&&pdir===(d>0?1:-1));Body.setAngularVelocity(t,t.angularVelocity+(pdir*(pushing?.22:-.14)-t.angle)*.12)}
 else if(g&&(d||profAndando)&&!inW){wph+=lvl<0?.15:.16+avx*.045;const w=Math.sin(wph),a=lvl<0?.45:.7*Math.min(1,.5+avx/5);aimA(R.ll,w*a,.4);aimA(R.lr,-w*a,.4);aimA(R.al,-w*a*.9,.35);aimA(R.ar,w*a*.9,.35);aimA(R.h,Math.sin(wph*2)*.04,.3);Body.setAngularVelocity(t,t.angularVelocity+(face*.07-t.angle)*.06)}
 else if(!g&&!inW&&hang<0&&st==='play'){const f=-face,rs=avy<-1.5,fl=avy>1.5;
  if(rs){aimA(R.ar,f*2.6,.3);aimA(R.al,-f*.7,.3);aimA(R.lr,f*.95,.3);aimA(R.ll,-f*.55,.3)}
  else if(fl){aimA(R.ar,f*1.6,.25);aimA(R.al,-f*1.6,.25);aimA(R.lr,f*.35,.25);aimA(R.ll,-f*.3,.25)}
  else{aimA(R.ar,f*2.2,.25);aimA(R.al,-f*2.2,.25);aimA(R.lr,f*.75,.25);aimA(R.ll,-f*.2,.25)}
  Body.setAngularVelocity(t,t.angularVelocity+(face*(rs?.15:fl?.04:.08)*(d?1:.4)-t.angle)*.1)}
 else if(g&&landT>0&&!inW&&st==='play'){aimA(R.ll,.38,.4);aimA(R.lr,-.38,.4);aimA(R.al,1.0,.35);aimA(R.ar,-1.0,.35);Body.setAngularVelocity(t,t.angularVelocity+(face*.12-t.angle)*.15)}
 else if(g&&st==='play'){aimA(R.al,.06+Math.sin(fr*.05)*.05,.12);aimA(R.ar,-.06-Math.sin(fr*.05)*.05,.12)}
 // passos: um a cada troca de perna; o lado do som segue o movimento
 if(g&&(d&&avx>1||profAndando)&&!inW&&hang<0&&st==='play'){const n=Math.floor(wph/Math.PI);
  if(n!==stepN){stepN=n;const dr=t.velocity.x>0?1:-1;SFX.play(dr>0?'passoD':'passoE',1,dr*.85,.07)}}
 else stepN=null;
 if((puloTecla())&&g&&!inW&&fr-lastJ>(pw.kg>0?7:18)&&!onC&&hang<0&&st==='play'){
  R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x,y:pw.kg>0?-12.6:-9.9}));lastJ=fr;ground=-99;SFX.play(pw.kg>0?'kang':'jump')}
 if(g)djU=0;else if(pw.dj>0&&st==='play'&&nj&&!inW&&!onC&&hang<0&&fr-lastJ>8&&!djU){djU=1;lastJ=fr;SFX.play('djump');R.parts.forEach(b=>Body.setVelocity(b,{x:b.velocity.x,y:-9.4}));for(let i=0;i<8;i++)spl.push({x:t.position.x,y:t.position.y+30,vx:(hs(i+fr)-.5)*3,vy:1+hs(i*3+fr)*2,t:20})}
 if(g&&!inW&&st==='play')marca();
  if(st==='play')sons(t,inW);
  if(t.position.y>960)fallLoss('Ops! Você caiu.');
});

addEventListener('keydown',e=>{if(!document.getElementById('menu').hidden||!document.getElementById('rc').hidden)return;if(raceSt==='count'||frzUntil>fr){if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();return}keys[e.code]=1;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.code==='KeyR'){trail=[];load(lvl)}});
addEventListener('keyup',e=>{keys[e.code]=0});
[['bj','j'],['bd','d'],['bg','g']].forEach(([id,k])=>{const el=document.getElementById(id);
 el.addEventListener('pointerdown',e=>{e.preventDefault();btn[k]=1});
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>{btn[k]=0}))});

{const j=document.getElementById('joy'),k=j.firstElementChild;let id=null;
 const mv=e=>{const r=j.getBoundingClientRect(),max=r.width/2-18;let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const d=Math.hypot(x,y);if(d>max){x*=max/d;y*=max/d}k.style.transform='translate('+x+'px,'+y+'px)';btn.l=x<-max*.25?1:0;btn.r=x>max*.25?1:0;btn.cima=y<-max*.3?1:0;btn.baixo=y>max*.3?1:0};
 const z=document.getElementById('jz'),end=e=>{if(e.pointerId!==id)return;id=null;k.style.transform='';j.style.left=j.style.top=j.style.bottom='';btn.l=btn.r=btn.cima=btn.baixo=0};
 [z,j].forEach(el=>el.addEventListener('pointerdown',e=>{e.preventDefault();if(id!==null){if(!e.isPrimary||e.pointerId===id)return;end({pointerId:id})} // toque antigo que ficou preso
  id=e.pointerId;const h=j.offsetWidth/2;j.style.left=Math.max(8,e.clientX-h)+'px';j.style.top=Math.min(innerHeight-2*h-8,e.clientY-h)+'px';j.style.bottom='auto';try{j.setPointerCapture(id)}catch(_){}mv(e)}));
 j.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(v=>j.addEventListener(v,end));
 // o dedo pode sair da tela sem o controle receber o aviso
 ['pointerup','pointercancel'].forEach(v=>addEventListener(v,end,true));
 // saiu da aba, trocou de app ou abriu um menu do aparelho: solta tudo, senão o boneco anda sozinho
 const solta=()=>{for(const t in keys)keys[t]=0;end({pointerId:id});btn.l=btn.r=btn.cima=btn.baixo=btn.j=btn.d=btn.g=0};
 addEventListener('blur',solta);addEventListener('pagehide',solta);document.addEventListener('visibilitychange',()=>{if(document.hidden)solta()})}

function poly(b){cx.beginPath();const v=b.vertices;cx.moveTo(v[0].x,v[0].y);for(let i=1;i<v.length;i++)cx.lineTo(v[i].x,v[i].y);cx.closePath()}

const hs=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
function tree(tx,y,c,ink){cx.fillStyle='#7a5230';cx.fillRect(tx-6,y-48,12,52);cx.strokeStyle=ink;cx.lineWidth=3;cx.strokeRect(tx-6,y-48,12,52);
 [[0,-74,24],[-20,-54,19],[20,-54,19]].forEach(([dx,dy,r])=>{cx.beginPath();cx.arc(tx+dx,y+dy,r,0,7);cx.fillStyle=c('--strip');cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.18)';cx.beginPath();cx.arc(tx+dx-r*.3,y+dy-r*.3,r*.45,0,7);cx.fill()})}
function terrain(x,y,w,c){
 cx.fillStyle=c('--ground');cx.fillRect(x,y,w,600);
 cx.fillStyle='rgba(40,12,10,.38)';
 for(let i=0;i<w*.35;i++)cx.fillRect(x+4+hs(x+i)*(w-8),y+8+hs(x*3+i+.5)*580,2,1.5);
 cx.strokeStyle=c('--ink');cx.lineWidth=1.5;cx.strokeRect(x,y,w,600);
 for(let px=x+50;px<x+w-30;px+=130){if(hs(px*1.7)>.45){cx.fillStyle=c('--strip');cx.strokeStyle='#1d3a20';cx.lineWidth=1;for(let k=0;k<7;k++){const bx=px+k*4,hh=7+hs(px+k)*9;cx.beginPath();cx.moveTo(bx-3,y);cx.quadraticCurveTo(bx,y-hh,bx+(k%2?4:-2),y-hh-3);cx.lineTo(bx+3,y);cx.fill();cx.stroke()}}}
}
function draw(){
 const cs=getComputedStyle(document.documentElement),c0=n=>cs.getPropertyValue(n).trim();
 const TH={lava:['#3a0d0d','#ff5a1f','#7a1d12','#2a0a0a','#3b1a14'],saw:['#2b2f33','#6b7075','#454c4f','#1f2427','#4a3a30'],climb:['#6fa8ff','#e8f1ff','#9aa8c0','#6c7a99','#6b6460'],water:['#3aa0d8','#a6e8f0','#1f86a6','#0f4466','#7a5a40'],blade:['#6a5a8a','#c88aa0','#5a7a8a','#4a4468','#6a4036'],spike:['#c75a5a','#ffa77a','#6a9a80','#7a6a93','#85463b']};
 const K=['--sky','--sky2','--sea','--deep','--ground'];
 const hx=q=>{q=q.trim();if(q[0]!=='#')return[128,128,128];if(q.length===4)q='#'+q[1]+q[1]+q[2]+q[2]+q[3]+q[3];return[1,3,5].map(i=>parseInt(q.substr(i,2),16))};
 const px0=R.t.position.x;let zk=null;for(const k of['lava','saw','climb','water','blade','spike'])if(zones.some(z=>z.k===k&&px0>z.a&&px0<z.b)){zk=k;break}
 if(!cur){cur={};K.forEach(n=>cur[n]=hx(c0(n)))}
 K.forEach((n,i)=>{const tg=hx(zk?TH[zk][i]:c0(n));cur[n]=cur[n].map((v,j)=>v+(tg[j]-v)*.035)});
 const c=n=>cur[n]?'rgb('+cur[n].map(Math.round)+')':c0(n);
 cx.setTransform(DPR,0,0,DPR,0,0);
 const zc=window.camTroncos&&camTroncos();const shk=vfxShake(),cam=(lvl===101?Math.max(0,Math.min(R.t.position.x-W/S*(window.obraCamX?obraCamX(R.t.position.x,R.t.position.y):.42),3420-W/S)):Math.max(0,R.t.position.x-W/S*.35))+shk.x,off=lvl<0?H/S*.7-500+camY:(H/S>560?(H/S-560)*.5:0),hz=H*.3;{const ty=Math.max(-420,Math.min(lvl===98&&R.t.position.y>600&&caves.some(q=>R.t.position.x>q.x0&&R.t.position.x<q.x1)?400:lvl===101?640:330,R.t.position.y-(lvl===101?(window.obraCamY?obraCamY(R.t.position.y):330):380))),gr=fr-ground<8||hang>=0;if(camB===null||gr||ty>camB)camB=ty;else if(ty<camB-130)camB=ty+130;if(zc)camB=-300;camY+=(camB-camY)*.08}
 let g=cx.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,c('--sky'));g.addColorStop(1,c('--sky2'));cx.fillStyle=g;cx.fillRect(0,0,W,H);
 {const sx=W*.74,sy=H*.22,r=H*.07;g=cx.createRadialGradient(sx,sy,r*.4,sx,sy,r*4.5);g.addColorStop(0,'rgba(255,245,210,.85)');g.addColorStop(.25,'rgba(255,220,160,.35)');g.addColorStop(1,'rgba(255,220,160,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.fillStyle=TM.sun||'#fff6d8';cx.beginPath();cx.arc(sx,sy,r,0,7);cx.fill()}
 if(TM.fx==='neve'){cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<60;i++){const r=hs(i),x=(r*W+Math.sin(fr*.02+i)*20+fr*.3)%W,y=(fr*(.6+hs(i+3))+r*H*3)%H;cx.beginPath();cx.arc(x,y,1.5+hs(i+5)*1.8,0,7);cx.fill()}}
 else if(TM.fx==='estrelas'){for(let i=0;i<50;i++){const a=.4+.6*Math.abs(Math.sin(fr*.03+i));cx.fillStyle='rgba(255,255,230,'+a+')';cx.fillRect(hs(i+1)*W,hs(i+9)*H*.55,1.8,1.8)}}
 else if(TM.fx==='poeira'){cx.strokeStyle='rgba(255,230,180,.35)';cx.lineWidth=1.5;for(let i=0;i<26;i++){const x=(hs(i)*W+fr*(2+hs(i+2)*3))%W,y=hs(i+7)*H*.9;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-14-hs(i)*14,y);cx.stroke()}}
 const lay=(f,fn)=>{cx.setTransform(DPR*S,0,0,DPR*S,-cam*f*DPR*S,(off+100-camY*.4)*DPR*S);fn(cam*f)};
 const palm=(x,y,s)=>{cx.lineCap='round';cx.strokeStyle=cx.fillStyle;cx.lineWidth=3*s;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+2*s,y-34*s);cx.stroke();cx.lineWidth=2*s;for(let i=0;i<6;i++){const a=(i-2.5)*.55-Math.PI/2;cx.beginPath();cx.moveTo(x+2*s,y-34*s);cx.quadraticCurveTo(x+2*s+Math.cos(a)*16*s,y-34*s+Math.sin(a)*16*s-4*s,x+2*s+Math.cos(a)*26*s,y-34*s+Math.sin(a)*26*s+10*s);cx.stroke()}};
 const jungle=(f,base,col,al)=>lay(f,x0=>{cx.globalAlpha=al;cx.fillStyle=col;cx.beginPath();cx.moveTo(x0-20,800);for(let x=x0-20;x<=x0+W/S+40;x+=16)cx.lineTo(x,base+Math.sin(x*.006)*22+Math.sin(x*.014+1)*10);cx.lineTo(x0+W/S+40,800);cx.fill();for(let k=Math.floor(x0/70)-1;k<(x0+W/S)/70+1;k++){palm(k*70+hs(k)*40,base+8,.8+hs(k+5)*.7)}cx.globalAlpha=1});
 const sh=(n,k)=>'rgb('+cur[n].map(q=>Math.round(q*k))+')';
 lay(.05,x0=>{cx.fillStyle='rgba(255,255,255,.7)';for(let k=Math.floor((x0-fr*.2)/260)-1;k<(x0+W/S-fr*.2)/260+1;k++){const x=k*260+fr*.2+hs(k)*100,y=-50+hs(k+3)*140,z=.8+hs(k+9)*.7;[[0,0,46],[34,6,34],[-34,8,32],[14,-12,30]].forEach(([dx,dy,r])=>{cx.beginPath();cx.ellipse(x+dx*z,y+dy*z,r*z,r*z*.55,0,0,7);cx.fill()})}});
 const mtn=(f,base,amp,col,al,fq)=>lay(f,x0=>{cx.globalAlpha=al;cx.fillStyle=col;cx.beginPath();cx.moveTo(x0-20,900);for(let x=x0-20;x<=x0+W/S+40;x+=12)cx.lineTo(x,base-Math.abs(Math.sin(x*fq))*amp-Math.sin(x*fq*2.3+1)*amp*.3);cx.lineTo(x0+W/S+40,900);cx.fill();cx.globalAlpha=1});
 mtn(.1,330,120,c('--sea'),.85,.0042);mtn(.22,360,95,c('--deep'),.8,.007);if(TM.jr){if(lvl===100&&window.PANT)PANT.fundo(lay);else jungle(.2,345,'#47603a',.9);jungle(.36,392,'#2b3d22',1);lay(.6,x0=>{const n=cx.createLinearGradient(0,300,0,445);n.addColorStop(0,'rgba(196,206,150,0)');n.addColorStop(1,'rgba(196,206,150,.5)');cx.fillStyle=n;cx.fillRect(x0-20,300,W/S+60,145)});lay(.9,x0=>{const wg=cx.createLinearGradient(0,440,0,800);wg.addColorStop(0,'#55682a');wg.addColorStop(1,'#141d0c');cx.fillStyle=wg;cx.fillRect(x0-20,440,W/S+60,500)})}
 if(!TM.jr)lay(.4,x0=>{const hy=x=>365+Math.sin(x*.006)*22+Math.sin(x*.014+1)*10;cx.fillStyle=sh('--deep',.7);cx.beginPath();cx.moveTo(x0-20,900);for(let x=x0-20;x<=x0+W/S+40;x+=16)cx.lineTo(x,hy(x));cx.lineTo(x0+W/S+40,900);cx.fill();
  cx.fillStyle=sh('--deep',.5);for(let k=Math.floor(x0/38)-1;k<(x0+W/S)/38+1;k++){if(hs(k+2)<.3)continue;const x=k*38+hs(k)*20,y=hy(x)+4,z=.8+hs(k+5)*.9;for(let t=0;t<3;t++){cx.beginPath();cx.moveTo(x-(16-t*3)*z,y-t*13*z);cx.lineTo(x,y-(t*13+20)*z);cx.lineTo(x+(16-t*3)*z,y-t*13*z);cx.fill()}}});
 cx.setTransform(DPR*S,0,0,DPR*S,-cam*DPR*S,(off+100-camY+shk.y)*DPR*S);
 cx.lineJoin='round';
 const ink=c('--ink');
 if(lvl===101&&window.obraCenario)obraCenario(ink); // mapa 101: cenário por baixo dos objetos
 let hd=0;Composite.allBodies(world).forEach(b=>{
  if(lvl===101&&(b.label==='solid'||b.label==='goal'||b.label==='ec_caixa'))return;
  if(b.label==='solid'){if(!hd&&LV[lvl].hub){hd=1;drawHub(ink,c)}const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x,L=LV[lvl];
   if(0)for(let tx=x+110+hs(x)*60;tx<x+w-80;tx+=250+hs(tx)*90){if(!L.sp.some(s=>Math.abs(s[0]-tx)<80)&&!L.sw.some(s=>Math.abs(s[0]-tx)<80)&&Math.abs(L.g[0]-tx)>90)tree(tx,y,c,ink)}
   terrain(x,y,w,c)}
  else if(b.label==='crate'){if(gb!==b&&!gb&&st==='play'&&Math.hypot(R.t.position.x-b.position.x,R.t.position.y-b.position.y)<100){cx.save();cx.font='bold 12px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillStyle=c('--ui');cx.fillText('🤚 segure E p/ puxar',b.position.x,b.position.y-34);cx.restore()}poly(b);cx.fillStyle=c('--crate');cx.fill();cx.lineWidth=3;cx.strokeStyle=gb===b?'#ffd23f':ink;cx.stroke();
   const p=b.position;cx.save();cx.translate(p.x,p.y);cx.rotate(b.angle);cx.beginPath();cx.moveTo(-14,-14);cx.lineTo(14,14);cx.moveTo(14,-14);cx.lineTo(-14,14);cx.lineWidth=2;cx.stroke();cx.restore()}
  else if(b.label==='hz'&&b.plugin.k==='spike'){const x=b.position.x;cx.fillStyle=c('--hz');
   for(let i=0;i<3;i++){const sx=x-20+i*13.3;cx.beginPath();cx.moveTo(sx,b.bounds.max.y);cx.lineTo(sx+6.6,b.bounds.min.y);cx.lineTo(sx+13.3,b.bounds.max.y);cx.fill()}}
  else if(b.label==='hz'&&b.plugin.k==='chainsaw'){const p=b.position;cx.save();cx.translate(p.x,p.y);if(b.plugin.vt)cx.rotate(Math.PI/2);cx.lineWidth=2.5;cx.strokeStyle=ink;
   cx.fillStyle='#e8892b';cx.beginPath();(cx.roundRect||cx.rect).call(cx,-35,-10,26,20,5);cx.fill();cx.stroke();
   cx.fillStyle='#9aa3ab';cx.beginPath();(cx.roundRect||cx.rect).call(cx,-12,-6,47,12,6);cx.fill();cx.stroke();
   cx.fillStyle=ink;for(let i=0;i<9;i++){const tx=-10+((i*5.5+fr*2.4)%44);cx.fillRect(tx,-9,2.4,3);cx.fillRect(tx,6,2.4,3)}cx.restore()}
  else if(b.label==='rock'){const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x,h=Math.min(b.bounds.max.y-y,260);cx.fillStyle='#8b8f99';cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,10);cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();cx.fillStyle='rgba(255,255,255,.22)';cx.fillRect(x+6,y+8,w*.4,5);cx.fillStyle='rgba(0,0,0,.2)';for(let k=0;k<w/28;k++)cx.fillRect(x+8+hs(x+k)*(w-24),y+16+hs(k*3+x)*Math.max(1,h-30),12,3);cx.fillStyle='#4f9a4a';cx.fillRect(x+3,y,w-6,5)}
  else if(b.label==='coin'){if(b.plugin.got)return;const p=b.position,sx=Math.max(.15,Math.abs(Math.cos(fi*.07+p.x*.02)));cx.save();cx.translate(p.x,p.y+Math.sin(fi*.08+p.x)*3);cx.scale(sx,1);cx.fillStyle='#ffd23f';cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();cx.arc(0,0,10,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff3a0';cx.fillRect(-2,-5,4,10);cx.restore()}
  else if(lvl===100&&(birds.some(o=>o.b===b)||b.plugin&&b.plugin.k==='macaco')){}
  else if(lvl===100&&b.label==='hz'&&b.plugin.an&&!b.plugin.dead&&jrBravo(b.plugin)){jrMau(ink,b.position.x,b.position.y-30,()=>drawAnim(b,ink))}
  else if(b.label==='hz'&&b.plugin.an){drawAnim(b,ink)}
  else if(b.label==='hz'&&b.plugin.k==='goomba'){const p=b.position,dd=b.plugin.dead,w=Math.sin(fr*.3)*3;if(b.plugin.rm)return;cx.save();cx.translate(p.x,p.y+12);if(dd)cx.scale(1,.3);cx.lineWidth=2.5;cx.strokeStyle=ink;cx.lineJoin='round';cx.fillStyle='#2a1511';cx.beginPath();cx.ellipse(-8+w,-3,7,4,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(8-w,-3,7,4,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#f6d9a8';cx.fillRect(-6,-11,12,8);cx.fillStyle='#9a5b2c';cx.beginPath();cx.moveTo(-14,-8);cx.bezierCurveTo(-15,-32,15,-32,14,-8);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff';cx.fillRect(-9,-18,7,7);cx.fillRect(2,-18,7,7);cx.fillStyle='#000';cx.fillRect(-5,-15,3,5);cx.fillRect(2,-15,3,5);cx.lineWidth=2;cx.beginPath();cx.moveTo(-10,-21);cx.lineTo(-2,-18);cx.moveTo(10,-21);cx.lineTo(2,-18);cx.stroke();cx.restore()}
  else if(b.label==='hz'&&b.plugin.k==='fish'){const p=b.position,d=b.plugin.dir||1;cx.save();cx.translate(p.x,p.y);cx.scale(d,1);cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle='#e0534c';cx.beginPath();cx.moveTo(-10,0);cx.lineTo(-22,-8+Math.sin(fr*.4)*3);cx.lineTo(-22,8+Math.sin(fr*.4)*3);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.ellipse(0,0,15,10,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(8,3);cx.lineTo(11,8);cx.lineTo(14,3);cx.lineTo(17,7);cx.lineTo(18,2);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.arc(7,-3,3,0,7);cx.fill();cx.fillStyle='#111';cx.beginPath();cx.arc(8,-3,1.4,0,7);cx.fill();cx.restore()}
  else if(b.label==='hz'&&b.plugin.k==='bird'){const p=b.position,d=b.plugin.dir||1,fl=Math.sin(fr*.35+p.x*.05);cx.save();cx.translate(p.x,p.y);cx.scale(d,1);cx.lineWidth=2.5;cx.strokeStyle=ink;cx.lineJoin='round';
   cx.fillStyle='#2f3552';cx.beginPath();cx.moveTo(-10,0);cx.lineTo(-24,-5);cx.lineTo(-22,5);cx.closePath();cx.fill();cx.stroke();
   cx.fillStyle='#4a5280';cx.beginPath();cx.ellipse(0,0,13,9,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.arc(11,-5,6.5,0,7);cx.fill();cx.stroke();
   cx.fillStyle='#ffb02e';cx.beginPath();cx.moveTo(16,-7);cx.lineTo(25,-4);cx.lineTo(16,-2);cx.closePath();cx.fill();cx.stroke();
   cx.fillStyle='#fff';cx.beginPath();cx.arc(12.5,-6.5,2.2,0,7);cx.fill();cx.fillStyle='#111';cx.beginPath();cx.arc(13.2,-6.5,1,0,7);cx.fill();
   cx.fillStyle='#6b74b0';cx.beginPath();cx.moveTo(-7,-3);cx.lineTo(-1,-5-26*fl);cx.lineTo(7,-3);cx.closePath();cx.fill();cx.stroke();cx.restore()}
  else if(b.label==='hz'){const p=b.position;cx.save();cx.translate(p.x,p.y);cx.rotate(fr*.22);
   cx.fillStyle=c('--steel');cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();
   for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?19:28;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
   cx.closePath();cx.fill();cx.stroke();cx.fillStyle=c('--hz');cx.beginPath();cx.arc(0,0,6,0,7);cx.fill();cx.restore()}
  else if(b.label==='crumb'){const q=b.plugin,sh=q.t&&fr-q.t>15?Math.sin(fr*2.2)*2:0,x=q.x+sh,y=q.y,w=q.w;cx.fillStyle=q.st?'#8b8f99':'#8a6a48';cx.fillRect(x,y,w,20);cx.strokeStyle=ink;cx.lineWidth=2.5;cx.strokeRect(x,y,w,20);cx.lineWidth=1.5;for(let k=1;k<w/22;k++){cx.beginPath();cx.moveTo(x+k*22,y);cx.lineTo(x+k*22-3,y+20);cx.stroke()}cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(x+2,y+2,w-4,4)}
  else if(b.label==='heart'){if(b.plugin.got)return;const p=b.position,bob=Math.sin(fi*.08+p.x)*4;cx.save();cx.translate(p.x,p.y+bob);cx.fillStyle='rgba(255,240,150,.5)';cx.beginPath();cx.arc(0,0,20,0,7);cx.fill();cx.fillStyle='#e0334c';cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(0,9);cx.bezierCurveTo(-16,-2,-9,-14,0,-6);cx.bezierCurveTo(9,-14,16,-2,0,9);cx.fill();cx.stroke();cx.restore()}
  else if(b.label==='bub'){if(b.plugin.got)return;const p=b.position,r=14+Math.sin(fi*.1+p.x)*1.5;cx.fillStyle='rgba(190,235,255,.4)';cx.beginPath();cx.arc(p.x,p.y,r,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.stroke();cx.fillStyle='rgba(255,255,255,.9)';cx.beginPath();cx.arc(p.x-5,p.y-5,3,0,7);cx.fill()}
  else if(b.label==='pet'){cx.save();cx.translate(0,lvl<0?prof:0);drawPet(b,ink);cx.restore()}
  else if(b.label==='bridge'){const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x;cx.fillStyle='#a8743c';cx.fillRect(x,y,w,16);cx.strokeStyle=ink;cx.lineWidth=2.5;cx.strokeRect(x,y,w,16);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(x,y+10,w,6)}
  else if(b.label==='tnt'){const p=b.position,pl=b.plugin,lit=pl.lit>0?fr-pl.lit:-1;cx.save();cx.translate(p.x,p.y);cx.rotate(b.angle);
   cx.lineWidth=3;cx.strokeStyle=ink;cx.fillStyle=(lit>=0&&Math.floor(lit/6)%2)?'#ffd7c9':'#c8402c';cx.beginPath();(cx.roundRect||cx.rect).call(cx,-16,-21,32,42,7);cx.fill();cx.stroke();
   cx.fillStyle='#5a2a1c';cx.fillRect(-14.5,-12,29,4);cx.fillRect(-14.5,8,29,4);
   cx.fillStyle='#fff';cx.font='bold 11px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText('TNT',0,4);cx.textAlign='left';
   cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(0,-21);cx.quadraticCurveTo(5,-28,10,-27);cx.stroke();
   if(lit>=0){cx.fillStyle=lit%4<2?'#ffd23f':'#ff6b2a';cx.beginPath();cx.arc(10,-27,4+Math.sin(lit)*1.2,0,7);cx.fill()}
   cx.restore()}
  else if(b.label==='chest'){const p=b.position,o=b.plugin.open,tr=b.plugin.tr||0,CT=[{b:'#8a4f24',l:'#a8602c',h:'255,230,120',g:'#fff3a0'},{b:'#2a5f9e',l:'#3f7fc4',h:'120,190,255',g:'#d6f0ff'},{b:'#6b2fa0',l:'#ffd23f',h:'255,215,90',g:'#fff6b0'}][tr],pd=tr===2?70:140;cx.save();cx.translate(p.x,p.y+(o?0:Math.sin(fi*.06+p.x)*1.5));cx.lineWidth=2.5;cx.strokeStyle=ink;
   if(!o){const nr=Math.hypot(R.t.position.x-p.x,R.t.position.y-p.y)<230;cx.globalAlpha=nr?1:(tr===2?.35:.2);
    if(!nr&&fr%pd<16){cx.globalAlpha=Math.sin(fr%pd/16*Math.PI);cx.fillStyle=CT.g;cx.beginPath();cx.moveTo(0,-26);cx.lineTo(3,-17);cx.lineTo(12,-14);cx.lineTo(3,-11);cx.lineTo(0,-2);cx.lineTo(-3,-11);cx.lineTo(-12,-14);cx.lineTo(-3,-17);cx.closePath();cx.fill();cx.globalAlpha=tr===2?.35:.2}}
   if(!o){cx.fillStyle='rgba('+CT.h+','+(.2+.1*Math.sin(fi*.1))+')';cx.beginPath();cx.arc(0,0,26+tr*8,0,7);cx.fill()}
   cx.fillStyle=CT.b;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-18,-4,36,18,3);cx.fill();cx.stroke();
   if(o){cx.fillStyle='#ffd23f';cx.beginPath();cx.ellipse(0,-5,14,4.5,0,0,7);cx.fill();cx.stroke();cx.save();cx.translate(-18,-4);cx.rotate(-1.7);cx.fillStyle=CT.l;cx.beginPath();(cx.roundRect||cx.rect).call(cx,0,-12,36,12,4);cx.fill();cx.stroke();cx.restore()}
   else{cx.fillStyle=CT.l;cx.beginPath();cx.moveTo(-18,-4);cx.lineTo(-18,-10);cx.quadraticCurveTo(0,-23,18,-10);cx.lineTo(18,-4);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#ffd23f';cx.beginPath();(cx.roundRect||cx.rect).call(cx,-3.5,-8,7,9,2);cx.fill();cx.stroke()}
   if(tr===2&&!o){cx.fillStyle='#ff5ad0';[-9,9].forEach(gx=>{cx.beginPath();cx.arc(gx,-8,2.6,0,7);cx.fill();cx.stroke()})}
   cx.restore()}
  else if(b.label==='item'){const p=b.position,k=b.plugin.k,bob=Math.sin(fi*.08)*4;cx.save();cx.translate(p.x,p.y+bob);cx.fillStyle='rgba(255,240,150,.55)';cx.beginPath();cx.arc(0,0,20,0,7);cx.fill();cx.lineCap='round';
  if(k==='snorkel'){cx.beginPath();cx.moveTo(7,-2);cx.lineTo(7,-15);cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.strokeStyle=c('--cap');cx.lineWidth=3;cx.stroke();cx.beginPath();(cx.roundRect||cx.rect).call(cx,-11,-5,20,11,4);cx.fillStyle=c('--cap');cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();cx.beginPath();(cx.roundRect||cx.rect).call(cx,-9,-3,16,7,3);cx.fillStyle='rgba(200,240,250,.95)';cx.fill()}
  else{cx.beginPath();cx.moveTo(-6,-12);cx.lineTo(4,-12);cx.lineTo(4,0);cx.lineTo(12,5);cx.lineTo(12,11);cx.lineTo(-6,11);cx.closePath();cx.fillStyle='#e0334c';cx.fill();cx.lineWidth=2.5;cx.strokeStyle=ink;cx.stroke()}
  cx.restore()}
  else if(b.label==='spring'){const p=b.position,pl=b.plugin,by=b.bounds.max.y;if(pl.t>0)pl.t--;const hgt=26-14*(pl.t/12),py=by-hgt;cx.lineCap='round';cx.lineJoin='round';
   cx.beginPath();cx.moveTo(p.x,by);for(let i=1;i<=6;i++)cx.lineTo(p.x+(i%2?14:-14),by-hgt*i/6);cx.strokeStyle=ink;cx.lineWidth=7;cx.stroke();cx.strokeStyle='#c3ccd6';cx.lineWidth=3.5;cx.stroke();
   cx.lineWidth=2.5;cx.fillStyle='#e0334c';cx.beginPath();(cx.roundRect||cx.rect).call(cx,p.x-23,py-7,46,8,4);cx.fill();cx.stroke();
   cx.fillStyle='#555a66';cx.beginPath();(cx.roundRect||cx.rect).call(cx,p.x-23,by-4,46,6,3);cx.fill();cx.stroke()}
  else if(b.label==='lever'){const p=b.position,pl=b.plugin,by=b.bounds.max.y;pl.a+=((pl.on?1:-1)-pl.a)*.15;cx.save();cx.translate(p.x,by);cx.lineCap='round';
   if(!pl.on){cx.fillStyle='rgba(255,240,150,'+(.25+.15*Math.sin(fi*.1))+')';cx.beginPath();cx.arc(0,-20,26,0,7);cx.fill()}
   cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle='#555a66';cx.beginPath();(cx.roundRect||cx.rect).call(cx,-17,-9,34,9,3);cx.fill();cx.stroke();
   cx.rotate(pl.a*.85);cx.beginPath();cx.moveTo(0,-6);cx.lineTo(0,-32);cx.strokeStyle=ink;cx.lineWidth=7;cx.stroke();cx.strokeStyle='#c3ccd6';cx.lineWidth=4;cx.stroke();
   cx.beginPath();cx.arc(0,-34,7,0,7);cx.fillStyle=pl.on?'#3ad06a':'#e0334c';cx.fill();cx.lineWidth=2.5;cx.strokeStyle=ink;cx.stroke();if(pl.on&&gates[pl.i]&&!gates[pl.i].open){cx.strokeStyle='#ffd23f';cx.lineWidth=3.5;cx.beginPath();cx.arc(0,-34,12,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.01,1-(fr-pl.t)/LT));cx.stroke()}cx.restore()}
  else if(b.label==='gate'){const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x,h=b.bounds.max.y-y;cx.fillStyle='#7a6f66';cx.fillRect(x,y,w,h);
   cx.strokeStyle=ink;cx.lineWidth=1.5;for(let yy=y+22;yy<y+h;yy+=24){cx.beginPath();cx.moveTo(x,yy);cx.lineTo(x+w,yy);cx.moveTo(x+(((yy-y)/24)%2?w*.3:w*.7),yy-24);cx.lineTo(x+(((yy-y)/24)%2?w*.3:w*.7),yy);cx.stroke()}
   cx.fillStyle='#ffd23f';for(let k=0;k<3;k++)cx.fillRect(x,y+h-16-k*40,w,12);
   cx.lineWidth=3;cx.strokeRect(x,y,w,h)}
  else if(b.label==='goal'&&LV[lvl].hub){}
  else if(b.label==='goal'){const x=b.position.x,y=b.bounds.max.y;cx.strokeStyle=ink;cx.lineWidth=3;cx.fillStyle='#b9783f';cx.fillRect(x-22,y-14,28,14);cx.strokeRect(x-22,y-14,28,14);cx.fillStyle='#d8dde4';cx.fillRect(x-10.5,y-110,5,96);cx.strokeRect(x-10.5,y-110,5,96);cx.fillStyle='#2f9e44';cx.beginPath();cx.arc(x-8,y-113,6,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x-11,y-104);cx.lineTo(x-42+Math.sin(fr*.1)*3,y-92);cx.lineTo(x-11,y-80);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#e0334c';cx.beginPath();cx.arc(x-24,y-92,4,0,7);cx.fill()}
 });
 brs.forEach(q=>{if(q.k<q.n){const sw=q.w/q.n;cx.save();cx.setLineDash([10,8]);cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=3;cx.strokeRect(q.x+q.k*sw,q.y,q.w-q.k*sw,16);cx.restore()}});
 climbs.forEach(q=>{cx.fillStyle='rgba(50,30,25,.55)';cx.fillRect(q.x,q.y,q.w,q.h);for(let yy=q.y+14;yy<q.y+q.h;yy+=26){cx.beginPath();cx.arc(q.x+6+hs(yy)*8,yy,4.5,0,7);cx.fillStyle=['#ffd23f','#ff6b6b','#4fd1c5'][Math.floor(hs(yy*2)*3)];cx.fill();cx.lineWidth=1.5;cx.strokeStyle=ink;cx.stroke()}});
 ropes.forEach(q=>{const hx=q.ax+q.len*Math.sin(q.th),hy=q.ay+q.len*Math.cos(q.th);cx.lineCap='round';cx.strokeStyle=ink;cx.lineWidth=7;cx.beginPath();cx.moveTo(q.ax,q.ay);cx.lineTo(hx,hy);cx.stroke();cx.strokeStyle='#d8b27a';cx.lineWidth=4;cx.stroke();
  cx.lineWidth=2.5;cx.strokeStyle=ink;cx.fillStyle='#7a5230';cx.beginPath();cx.arc(q.ax,q.ay,8,0,7);cx.fill();cx.stroke();cx.fillStyle='#ffd23f';cx.beginPath();cx.arc(hx,hy,7,0,7);cx.fill();cx.stroke()});
 drawGhosts(ink);const pz=lvl<0?prof:0;
 if(lvl<0){cx.fillStyle='rgba(20,15,40,.28)';cx.beginPath();cx.ellipse(R.t.position.x,400+pz,17,5,0,0,7);cx.fill()}
 cx.save();cx.translate(0,pz);let sit=null;
 try{if(lvl<0&&mountEq&&st!=='dead'&&donos.has(mountEq)){sit=montar(mountEq,R.t.position.x,Math.max(R.ll.position.y,R.lr.position.y)+14,ink,face,R.ll,outfit.len==='calça'?outfit.pants:c('--skin'),acc.boots?'#e0334c':outfit.shoe,outfit.shoeT,R.al,c('--skin'),!maoNaCorda()&&!(slUp()&&face<0))}}catch(e){}
 try{drawKg(ink)}catch(e){}cx.globalAlpha=(inv>fr&&Math.floor(fr/5)%2)?.35:1;
 if(Math.abs(R.t.velocity.x)>.6)face=R.t.velocity.x>0?1:-1;const lim=st==='dead',dir=Math.max(-1,Math.min(1,R.t.velocity.x/3));
 const limb=(b,w,len,col,shoe)=>{const a=b.angle,p=b.position,l=(len-w)/2,dx=-Math.sin(a)*l,dy=Math.cos(a)*l;
  cx.lineCap='round';cx.beginPath();cx.moveTo(p.x-dx,p.y-dy);cx.lineTo(p.x+dx,p.y+dy);cx.strokeStyle=ink;cx.lineWidth=w+4;cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.stroke();
  if(shoe){drawShoe(p.x+dx+dir*1.5,p.y+dy+1,a,dir,acc.boots?'#e0334c':outfit.shoe,ink,outfit.shoeT)}};
 const baixo=agach*13,mao=maoNaCorda(),ang=giroAng();
 if(ang){const p=R.t.position;cx.translate(p.x,p.y);cx.rotate(ang);cx.translate(-p.x,-p.y)}
 cx.save();cx.translate(0,baixo);
 if(outfit.ac==='capa'){const tp=R.t.position,fo=-face*(8+Math.min(14,Math.abs(R.t.velocity.x)*3)),w=Math.sin(fr*.25)*3;cx.save();cx.translate(tp.x,tp.y);cx.rotate(R.t.angle);cx.fillStyle=outfit.hatc;cx.lineWidth=2.5;cx.strokeStyle=ink;cx.beginPath();cx.moveTo(-7,-14);cx.lineTo(7,-14);cx.quadraticCurveTo(fo,6,fo*1.9,26+w);cx.quadraticCurveTo(fo*.6,22+w,-1,20);cx.quadraticCurveTo(-4,4,-7,-14);cx.fill();cx.stroke();cx.restore()}
 const lc=outfit.len==='calça'?outfit.pants:c('--skin');if(!mao&&!(window.obraPuxa&&obraPuxa())&&!(slUp()&&face<0))(sit?0:limb(R.al,7,24,c('--skin')));if(!(kgS&&kgS.on)){[R.ll,R.lr].forEach((b,ki)=>{if(sit)return;if(!baixo)return limb(b,8,28,lc,1);const[x,y]=pernaDobrada(b,baixo,face,lc,ink);drawShoe(x+face*1.5,y+1,0,face,acc.boots?'#e0334c':outfit.shoe,ink,outfit.shoeT)})}
 const t=R.t;cx.save();cx.translate(t.position.x,t.position.y);cx.rotate(t.angle);if(sit)sit.tronco();
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.fillStyle=outfit.shirt;cx.fill();shirtPat(ink);roupaDeCima(ink);cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
 bottoms(outfit,ink);fzBody(outfit);
 cx.restore();
 if(sit)sit.perna();if(!mao&&!(slUp()&&face>0)&&!(window.obraPuxa&&obraPuxa()))(sit?bracoSentado(R.ar,face,c('--skin')):limb(R.ar,7,24,c('--skin')));
 const h=R.h,hp=h.position;cx.save();cx.translate(hp.x+(sit?sit.hdx:0),hp.y+(sit?sit.hdy:0));cx.rotate(h.angle);if(sit)cx.scale(sit.hs,sit.hs);
 {const gr=cx.createRadialGradient(-3,-4,1,0,0,12);gr.addColorStop(0,'#ffe3cc');gr.addColorStop(1,c('--skin'));
 cx.fillStyle=c('--skin');cx.lineWidth=2.5;cx.strokeStyle=ink;[-1,1].forEach(q=>{cx.beginPath();cx.arc(q*11,1,3.2,0,7);cx.fill();cx.stroke()});
 drawHair(ink,0);cx.beginPath();cx.arc(0,0,11,0,7);cx.fillStyle=gr;cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
 cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(-4,-7,3.5,1.8,-.5,0,7);cx.fill();
 cx.strokeStyle=outfit.hairc;cx.lineWidth=1.7;cx.beginPath();cx.moveTo(-7,-5.2);cx.quadraticCurveTo(-4.5,-7.4,-1.8,-5.8);cx.moveTo(1.8,-5.8);cx.quadraticCurveTo(4.5,-7.4,7,-5.2);cx.stroke();
 cx.strokeStyle='rgba(190,110,90,.8)';cx.lineWidth=1.3;cx.beginPath();cx.arc(dir*1.2,3.6,1.5,.3,Math.PI-.8);cx.stroke();drawHair(ink,1)}
 if(acc.snorkel&&snOn){cx.lineCap='round';cx.beginPath();cx.moveTo(9,-4);cx.lineTo(9,-27);cx.strokeStyle=ink;cx.lineWidth=5.5;cx.stroke();cx.strokeStyle=c('--cap');cx.lineWidth=3;cx.stroke();
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-5,20,10,4);cx.fillStyle=c('--cap');cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke();
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,-8,-3.5,16,7,3);cx.fillStyle='rgba(200,240,250,.9)';cx.fill();}
 
 cx.fillStyle='rgba(255,100,120,.42)';[-6.6,6.6].forEach(x=>{cx.beginPath();cx.ellipse(x,5.2,2.8,1.8,0,0,7);cx.fill()});
 if(lim){cx.strokeStyle='#3b2a2a';cx.lineWidth=1.6;cx.beginPath();[-4,4].forEach(x=>{cx.moveTo(x-2,-1);cx.lineTo(x+2,3);cx.moveTo(x+2,-1);cx.lineTo(x-2,3)});cx.stroke();cx.beginPath();cx.ellipse(0,6.5,2,2.6,0,0,7);cx.fillStyle='#3b2a2a';cx.fill()}
 else{const bl=fr%200<7;[-4.4,4.4].forEach(x=>{const ex=x+dir*.8;
  if(bl){cx.strokeStyle='#3b2a2a';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(ex-3,1.5);cx.quadraticCurveTo(ex,3.2,ex+3,1.5);cx.stroke();return}
  cx.beginPath();cx.ellipse(ex,1,3.4,4,0,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=.7;cx.strokeStyle='rgba(59,42,42,.55)';cx.stroke();
  cx.beginPath();cx.arc(ex+dir*1.1,1.4,2.5,0,7);cx.fillStyle='#5b3a24';cx.fill();cx.beginPath();cx.arc(ex+dir*1.1,1.4,1.2,0,7);cx.fillStyle='#111';cx.fill();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(ex+dir*1.1+.9,.4,.9,0,7);cx.fill();});
  cx.strokeStyle='#8a3a30';cx.lineWidth=1.8;cx.beginPath();cx.arc(dir*.6,4.6,3.2,.25,Math.PI-.25);cx.stroke()}
 drawHat(ink);fzHead(outfit);
 cx.restore();
 try{drawKgFront(ink)}catch(e){}
 try{drawSling(ink)}catch(e){}
 if(mao){bracoNaCorda(R.al,-1,mao,c('--skin'),ink);bracoNaCorda(R.ar,1,mao,c('--skin'),ink)}
 drawScarf(ink);drawJet(ink);drawFx(ink);cx.globalAlpha=1;cx.restore();cx.restore();
 ghostsFrente.forEach(g=>paintGhost(g,ink));
 Composite.allBodies(world).forEach(b=>{if(b.label!=='wt'&&b.label!=='lava')return;const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x,hh=b.bounds.max.y-y,lv=b.label==='lava';
  if(b.plugin&&b.plugin.sub){cx.fillStyle='rgba(20,90,150,.75)';cx.fillRect(x,y,w,hh);return}
  const gr=cx.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,lv?'rgba(255,170,40,.95)':'rgba(70,170,220,.55)');gr.addColorStop(1,lv?'rgba(220,50,20,.95)':'rgba(20,90,150,.75)');cx.fillStyle=gr;cx.fillRect(x,y,w,hh);
  cx.strokeStyle=lv?'#ffe08a':'rgba(255,255,255,.7)';cx.lineWidth=2.5;cx.beginPath();for(let px=0;px<=w;px+=8){const yy=y+Math.sin((px+fr*(lv?1.5:3))*.08)*(lv?2.5:3);px?cx.lineTo(x+px,yy):cx.moveTo(x,yy)}cx.stroke()});
 cx.lineCap='round';
 pools.filter(p=>p.h>150&&lvl!==101).forEach((p,pi)=>{const L0=LV[lvl];
  for(let i=0;i<5;i++){const dir=hs(pi*9+i)>.5?1:-1,sp=.5+hs(i+pi*3)*.7,xx=p.x+(((hs(i*7+pi)*p.w+dir*fr*sp)%p.w)+p.w)%p.w,yy=p.y+45+hs(i*5+pi*2)*(p.h-110)+Math.sin(fr*.05+i)*6;
   cx.save();cx.translate(xx,yy);cx.scale(dir,1);cx.fillStyle=['#ffb347','#ff8fab','#ffe66d','#7bdff2','#b2f7ef'][i%5];cx.strokeStyle=ink;cx.lineWidth=1.8;cx.beginPath();cx.ellipse(0,0,9,5.5,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-8,0);cx.lineTo(-15,-5+Math.sin(fr*.4+i)*2);cx.lineTo(-15,5+Math.sin(fr*.4+i)*2);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#111';cx.beginPath();cx.arc(4.5,-1.5,1.2,0,7);cx.fill();cx.restore()}
  for(let px=p.x+30;px<p.x+p.w-20;px+=46){const xx=px+hs(px)*20;if(L0.hl.some(h=>xx>h[0]-14&&xx<h[0]+h[2]+14)||L0.lg.some(g=>xx>g[0]-14&&xx<g[0]+g[2]+14)||L0.rk.some(r=>xx>r[0]-14&&xx<r[0]+r[2]+14)||L0.lev.some(l=>Math.abs(l[0]-xx)<60)||L0.ch.some(c=>Math.abs(c[0]-xx)<45)||L0.sp.some(q=>Math.abs(q[0]-xx)<40)||currents.some(c=>c.vy&&xx>c.x-12&&xx<c.x+c.w+12))continue;
   const fy=p.y+p.h,hh=26+hs(px*2)*24;cx.beginPath();cx.moveTo(xx,fy);for(let k=1;k<=5;k++)cx.lineTo(xx+Math.sin(fr*.05+k*.8+px)*(k*2.2),fy-hh*k/5);cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.strokeStyle=hs(px)>.5?'#3fae5a':'#2e8f6a';cx.lineWidth=3.2;cx.stroke()}});
 currents.forEach((c,ci)=>{cx.save();cx.beginPath();cx.rect(c.x,c.y,c.w,c.h);cx.clip();
  if(c.a){const dr=Math.sign(c.vx);cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1.8;for(let i=0;i<14;i++){const ly=c.y+hs(i+ci*7)*c.h,lx=c.x+(((hs(i*3)*c.w+dr*fr*(3+hs(i)*3))%c.w)+c.w)%c.w;cx.beginPath();cx.moveTo(lx,ly);cx.lineTo(lx-dr*(16+hs(i+4)*14),ly);cx.stroke()}cx.restore();return}
  if(c.vy){cx.fillStyle='rgba(255,255,255,.12)';cx.fillRect(c.x,c.y,c.w,c.h);for(let i=0;i<9;i++){const bx=c.x+8+hs(i+ci)*(c.w-16),by=c.y+c.h-((fr*(1.6+hs(i)*1.4)+hs(i*3)*c.h)%c.h);cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.6;cx.beginPath();cx.arc(bx+Math.sin(fr*.1+i)*4,by,2.5+hs(i+9)*3,0,7);cx.stroke()}}
  else{cx.fillStyle='rgba(255,255,255,.10)';cx.fillRect(c.x,c.y,c.w,c.h);const dr=Math.sign(c.vx),M=c.w+50;cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2.5;for(let k=0;k<Math.ceil(c.w/50)+1;k++){const ax=c.x+(((k*50+dr*fr*1.8)%M)+M)%M-25;for(const ay of[c.y+20,c.y+c.h-20]){cx.beginPath();cx.moveTo(ax-6*dr,ay-6);cx.lineTo(ax,ay);cx.lineTo(ax-6*dr,ay+6);cx.stroke()}}}
  cx.restore()});
 spl.forEach(q=>{cx.fillStyle='rgba(220,245,255,'+Math.min(1,q.t/15)+')';cx.beginPath();cx.arc(q.x,q.y,2.6,0,7);cx.fill()});
 booms=booms.filter(q=>fr-q.t<40);booms.forEach(q=>{const a=(fr-q.t)/40,r=30+a*110,gg=cx.createRadialGradient(q.x,q.y,r*.1,q.x,q.y,r);gg.addColorStop(0,'rgba(255,240,160,'+(1-a)+')');gg.addColorStop(.5,'rgba(255,120,30,'+.85*(1-a)+')');gg.addColorStop(1,'rgba(120,20,0,0)');cx.fillStyle=gg;cx.beginPath();cx.arc(q.x,q.y,r,0,7);cx.fill();
  for(let i=0;i<10;i++){const an=i*.628+hs(i)*.5,rr=r*(.6+hs(i+3)*.7);cx.fillStyle='rgba(255,200,80,'+(1-a)+')';cx.beginPath();cx.arc(q.x+Math.cos(an)*rr,q.y+Math.sin(an)*rr,4*(1-a)+1,0,7);cx.fill()}});
 try{jrBite(ink)}catch(e){}
  if(pname){const q={x:R.h.position.x,y:R.h.position.y+(lvl<0?prof:0)};cx.save();cx.font='bold 14px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';cx.strokeText(pname,q.x,q.y-54);cx.fillText(pname,q.x,q.y-54);cx.restore();drawTitulo(tituloAtual(),q.x,q.y-75)}
 if(stam<100){const q=R.h.position;cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(q.x-16,q.y-42,32,5);cx.fillStyle='#ffd23f';cx.fillRect(q.x-16,q.y-42,32*Math.max(0,stam)/100,5)}
 if(air<70){const q=R.h.position;cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(q.x-16,q.y-34,32,5);cx.fillStyle='#6fd3ff';cx.fillRect(q.x-16,q.y-34,32*air/70,5)}
 try{vfxWorld()}catch(e){}
 cx.setTransform(DPR,0,0,DPR,0,0);
 if(fxk!==zk){fxv-=.05;if(fxv<=0){fxk=zk;fxv=0}}else if(fxk)fxv=Math.min(1,fxv+.03);
 if(fxk&&fxv>0){cx.save();cx.globalAlpha=fxv;if(fxk==='lava'){cx.fillStyle='rgba(255,70,0,.1)';cx.fillRect(0,0,W,H)}
  for(let i=0;i<46;i++){const r=hs(i),r2=hs(i+7);let x,y,s=1+r*2.5;
   if(fxk==='lava'){x=(r*W+Math.sin(fr*.03+i)*20)%W;y=H-((fr*(.8+r2)+r*H)%H);cx.fillStyle=r2>.5?'#ffb030':'#ff5a1f'}
   else if(fxk==='saw'){x=(r*W+fr*(1+r2))%W;y=(fr*(1.5+r2*2)+r2*H)%H;cx.fillStyle='#d9b27a';s*=.8}
   else if(fxk==='climb'){x=W-((fr*(6+r2*8)+r*W)%W);y=r2*H;cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(x,y,18+r*30,1.5);continue}
   else if(fxk==='water'){x=r*W+Math.sin(fr*.05+i)*10;y=H-((fr*(.6+r2)+r*H)%H);cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1.2;cx.beginPath();cx.arc(x,y,s+1,0,7);cx.stroke();continue}
   else continue;
   cx.beginPath();cx.arc(x,y,s,0,7);cx.fill()}
  cx.restore()}
 raceHud();
 if(tt>0&&!msg){try{drawToast(c)}catch(e){}}
 if(msg){cx.font='bold 26px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillStyle=c('--ui');cx.fillText(msg,W/2,H*.28);cx.textAlign='left'}
}
const PACE=1,STEP=1000/60;let lastT=0,tacc=0,tsc=PACE;
function loop(now){now=now||performance.now();const dt=Math.min(100,now-(lastT||now));lastT=now;
 if(!paused){const tg=slowT>0?slowS:PACE;slowT-=dt;tsc+=(tg-tsc)*Math.min(1,dt/(tg<tsc?60:350));tacc+=dt*tsc;let n=0;while(tacc>=STEP&&n<3){Engine.update(engine,STEP);tacc-=STEP;n++}if(n>=3)tacc=0}
 draw();raceTick();requestAnimationFrame(loop)}


// ---- lobby: sala de portais (estilo Crash) ----
let hubL=0,started=false;
const HUBTH=30;THEMES[HUBTH]={n:'Sala de portais',fx:'poeira',sun:'#ffe9a0',v:{'--sky':'#3a2433','--sky2':'#e0663c','--sea':'#5a3a52','--deep':'#2c1b29','--ground':'#4b2e40','--strip':'#8a7a68'}};
// k = percurso (valor do seletor #rlsel); on:0 = portal selado
const PORTALS=[{x:630,k:100,on:1,nm:'Pântano do Jacaré',n:1,c:'#6dff6a',c2:'#ff9a1f'}].concat([{x:1106,k:98,on:1,nm:'Floresta Amazônica',n:2,c:'#2fe0d0',c2:'#6a3fd8'}],[1600,2060,2520,2980].map((x,i)=>({x,on:0,nm:'Em breve',n:i+3})));
// ---- ranking: 1º = 3 pts, 2º = 2 pts, 3º = 1 pt (só quem chega na bandeira pontua) ----
let myPts=0,ptsRace=0,lastGain=0,lastGainRace=0,lastBonus=0;try{myPts=Math.max(-9999,parseInt(localStorage.getItem('cambaleio-pts'),10)||0)}catch(e){}
function awardPts(){if(!myFin||ptsRace===raceId)return;ptsRace=raceId;lastBonus=0;if(trainMode){bump('t');lastGain=0;lastGainRace=raceId;tm+='  🎯 Treino: não conta pontos';tt=300;return}const pos=standings().findIndex(q=>q.me),g0=pos===0?3:pos===1?2:pos===2?1:0,bn=(typeof megaBonus==='function'&&megaBonus())?1:0,g=g0+bn;lastBonus=bn;if(bn&&window.CARTEIRA)CARTEIRA.bonus();bump('r');if(pos===0)bump('w');lastGain=g;lastGainRace=raceId;
 if(g){const wasNeg=myPts<0;myPts+=g;savePts();if(g0)logHist(g0,'Corrida: '+(pos+1)+'º lugar');if(bn)logHist(bn,'⭐ Bônus: todas as chaves e atalhos');pres(pubP());tm+='  🏆 +'+g+(g>1?' pontos':' ponto')+(bn?' (⭐ inclui +1 de bônus!)':'')+(wasNeg&&myPts>=0?'  🎩 Chapéu de mal perdedor removido!':'');tt=300}}

// ---- saiu no meio da corrida MULTIPLAYER: perde pontos (treino não perde) ----
// pontos negativos ficam só no histórico do perfil (ranking mostra no mínimo 0); negativo = chapéu de mal perdedor
const pubP=()=>({pts:Math.max(0,myPts),neg:myPts<0?1:0,mt:mountEq});
function savePts(){try{localStorage.setItem('cambaleio-pts',String(myPts))}catch(e){}}
let HIST=[];try{const a=JSON.parse(localStorage.getItem('cambaleio-hist')||'[]');if(Array.isArray(a))HIST=a.filter(h=>h&&Number.isFinite(h.d)&&typeof h.m==='string').slice(-30)}catch(e){}
function logHist(d,m){HIST.push({t:Date.now(),d,m:String(m).slice(0,60)});HIST=HIST.slice(-30);try{localStorage.setItem('cambaleio-hist',JSON.stringify(HIST))}catch(e){}}
let penMsg='';
function quitCost(){if(trainMode||myFin)return 0;return raceSt==='go'?2:raceSt==='count'?1:0}
function quitPenalty(why){const c=quitCost();if(!c)return;const was=myPts;myPts=Math.max(-9999,myPts-c);savePts();if(window.CARTEIRA)CARTEIRA.saiu();bump('x');logHist(-c,why||'Saiu da corrida multiplayer');pres(pubP());penMsg='🚪 Saiu da corrida: -'+c+(c>1?' pontos':' ponto')+(myPts<0&&was>=0?' • 🎩 Você ganhou o chapéu de mal perdedor!':'')}
addEventListener('pagehide',()=>{if(quitCost())quitPenalty('Fechou o jogo no meio da corrida')});
const ptsOf=p=>{const v=p&&p.presence?p.presence.pts:0;return Number.isFinite(v)?Math.max(0,Math.min(99999,Math.floor(v))):0};
// ---- praça do lobby: o boneco anda também para frente e para trás ----
let prof=40,profAndando=0;
const puloTecla=()=>!!(keys.Space||btn.j||(lvl>=0&&(keys.ArrowUp||keys.KeyW)));
function andarPraca(){
 if(lvl>=0){profAndando=0;return}
 if(paused||st!=='play')return;
 const v=((keys.ArrowDown||keys.KeyS||btn.baixo)?1:0)-((keys.ArrowUp||keys.KeyW||btn.cima)?1:0);
 prof=Math.max(0,Math.min(135,prof+v*1.6));profAndando=v}
const nearPortal=()=>{if(!R||prof>=60)return null;const x=R.t.position.x;return PORTALS.find(q=>Math.abs(x-q.x)<60)||null};
function enterPortal(){if(lvl>=0||raceSt!=='wait'||paused||connecting||!R||st!=='play')return;const P=nearPortal();if(!P)return;if(P.on){document.getElementById('rlsel').value=String(P.k);chooseMode()}else{tm='🔒 Este portal ainda está selado';tt=120}}
function makeHub(){const L={p:[[0,400,3300]],lv:[],it:[],sp:[],cr:[],sw:[],cs:[],cl:[],ro:[],lb:[],wt:[],lev:[],gt:[],sg:[],pr:[],bd:[],ch:[],tn:[],hl:[],lg:[],cu:[],bu:[],ht:[],cb:[],rk:[],ms:[],co:[],fi:[]};L.th=HUBTH;L.hub=1;L.lt=720;L.g=[3250,400];return L}
function goHub(){if(lvl>=0)hubL=lvl;lvl=-1;hearts=3;cp=null;if(!LV[-1])LV[-1]=makeHub();load(-1);updHud()}
function drawHub(ink,c){
 const gy=400,t=fr*.05,mx=R?R.t.position.x:0,x0=Math.max(-40,mx-760),x1=Math.min(3400,mx+1500);
 const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
 cx.save();cx.lineJoin='round';cx.lineCap='round';
 drawCidade(ink,x0,x1,mx);
 cx.save();cx.translate(868,62);cx.scale(.65,.65);cx.translate(-185,-133);
 // título CAMBALEIO
 {const T='CAMBALEIO',cols=['#ff5a3c','#ffb02e','#ffe24a','#7fe05a','#2fe0d0','#4a8fff','#b48cff','#ff6bb0','#ffb02e'];cx.font='900 46px "Trebuchet MS","Segoe UI",sans-serif';cx.textAlign='left';cx.lineJoin='round';
  const ws=[...T].map(ch=>cx.measureText(ch).width+2),tw=ws.reduce((a,b)=>a+b,0);let x=185-tw/2;
  cx.save();rr(x-20,100,tw+40,66,14);cx.fillStyle='rgba(20,10,18,.55)';cx.fill();cx.strokeStyle='#ffb02e';cx.lineWidth=4;cx.stroke();cx.restore();
  [...T].forEach((ch,i)=>{const y=148+Math.sin(fr*.06+i*.7)*3;cx.lineWidth=9;cx.strokeStyle=ink;cx.strokeText(ch,x,y);cx.fillStyle=cols[i];cx.fillText(ch,x,y);cx.lineWidth=1.5;cx.strokeStyle='rgba(255,255,255,.55)';cx.strokeText(ch,x-1,y-1);x+=ws[i]})}
 // selo Fase BETA
 {cx.save();cx.font='900 22px "Trebuchet MS","Segoe UI",sans-serif';cx.textAlign='center';cx.lineJoin='round';
  rr(105,174,160,36,11);cx.fillStyle='rgba(20,10,18,.75)';cx.fill();cx.strokeStyle='#ffb02e';cx.lineWidth=3;cx.stroke();
  cx.fillStyle='#fff';cx.fillText('Fase',143,200);
  rr(178,179,78,26,8);cx.fillStyle='#ffd23f';cx.fill();
  cx.fillStyle='#2a1511';cx.fillText('BETA',217,200);cx.restore()}
 cx.restore();
 // portais em forma de palácio
 PORTALS.forEach(P=>{const px=P.x;if(px<x0-140||px>x1+140)return;
  const on=P.on,parede=on?'#fbf1dc':'#b9b4c4',sombra=on?'#e6d3ae':'#9a93a8',telha=!on?'#6f6a80':P.k===98?'#1f9a6e':'#d9772a',ouro=on?'#ffc83d':'#a8a2b4';
  const bx=(x,y,w,h,c,r)=>{rr(px+x,y,w,h,r||2);cx.fillStyle=c;cx.fill();cx.strokeStyle=ink;cx.lineWidth=2.5;cx.stroke()};
  const tri=(p,c)=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(px+x,y):cx.moveTo(px+x,y));cx.closePath();cx.fillStyle=c;cx.fill();cx.strokeStyle=ink;cx.lineWidth=2.5;cx.stroke()};
  if(on){const gl=cx.createRadialGradient(px,320,20,px,320,150);gl.addColorStop(0,P.c+'66');gl.addColorStop(1,P.c+'00');cx.fillStyle=gl;cx.fillRect(px-150,170,300,240)}
  if(P.k===98)fachadaFloresta(px,ink);
  else if(P.k===100)fachadaPantano(px,ink);
  else{
  // torres laterais
  [-78,78].forEach(d=>{bx(d-22,226,44,168,parede);tri([[d-30,228],[d,158],[d+30,228]],telha);bx(d-30,222,60,9,ouro);
   cx.fillStyle=ouro;cx.beginPath();cx.arc(px+d,156,5,0,7);cx.fill();cx.stroke();[250,298].forEach(y=>bx(d-8,y,16,28,on?'#5aa9e6':'#5a5470',8))});
  // corpo, telhado e colunas
  bx(-62,240,124,154,sombra);tri([[-72,242],[0,184],[72,242]],telha);tri([[-46,232],[0,200],[46,232]],parede);bx(-70,238,140,10,ouro);
  [-52,52].forEach(d=>{bx(d-8,248,16,146,parede);bx(d-11,246,22,9,ouro)});
  }
  // porta em arco
  const arco=()=>{cx.beginPath();cx.moveTo(px-36,388);cx.lineTo(px-36,296);cx.arc(px,296,36,Math.PI,0);cx.lineTo(px+36,388);cx.closePath()};
  cx.save();arco();cx.clip();
  if(on){const g2=cx.createRadialGradient(px,328,4,px,328,70);g2.addColorStop(0,'#ffffff');g2.addColorStop(.35,P.c);g2.addColorStop(.8,P.c2);g2.addColorStop(1,'#1a0e30');cx.fillStyle=g2;cx.fillRect(px-40,255,80,140);
   cx.lineWidth=3;for(let i=0;i<4;i++){const a0=t*(1+i*.3)+i*1.6;cx.strokeStyle='rgba(255,255,255,'+(.6-i*.1)+')';cx.beginPath();for(let k=0;k<=22;k++){const r=4+k*2.1,a=a0+k*.24,x=px+Math.cos(a)*r*.6,y=328+Math.sin(a)*r;k?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}}
  else{cx.fillStyle='#3a3548';cx.fillRect(px-40,255,80,140);cx.strokeStyle='#a9aebb';cx.lineWidth=4;cx.setLineDash([8,5]);cx.beginPath();cx.moveTo(px-36,290);cx.lineTo(px+36,380);cx.moveTo(px+36,290);cx.lineTo(px-36,380);cx.stroke();cx.setLineDash([])}
  cx.restore();arco();cx.strokeStyle=ink;cx.lineWidth=8;cx.stroke();cx.strokeStyle=ouro;cx.lineWidth=4;cx.stroke();
  if(!on){cx.font='24px sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText('🔒',px,343)}
  // escadaria com tapete
  [0,1].forEach(i=>bx(-58-i*16,388+i*6,116+i*32,7,i?sombra:parede));
  if(on){cx.fillStyle='#d8344a';cx.beginPath();cx.moveTo(px-20,388);cx.lineTo(px+20,388);cx.lineTo(px+28,401);cx.lineTo(px-28,401);cx.closePath();cx.fill()}
  if(P.k===98)frenteFloresta(px,ink);else if(P.k===100)frentePantano(px,ink);
  placa(px,150,P.nm,ink,on||!!P.k);
  cx.textAlign='center';
  if(R&&st==='play'&&prof<60&&Math.abs(mx-px)<60){const m=on?(isTouch()?'Toque em 🚪 para entrar!':'Aperte ENTER para entrar!'):'🔒 Selado';cx.font='bold 13px "Trebuchet MS",sans-serif';const w2=cx.measureText(m).width+20;rr(px-w2/2,108,w2,23,10);cx.fillStyle='rgba(0,0,0,.75)';cx.fill();cx.fillStyle='#fff';cx.fillText(m,px,124)}
 });
 cx.textAlign='left';cx.restore()}

// ---- tela inicial (apelido + entrar) ----
let pname='';try{pname=localStorage.getItem('cambaleio-nome')||''}catch(e){}
const menu=document.getElementById('menu'),nmI=document.getElementById('nm');
function menuInfo(){const m=document.getElementById('mi');m.innerHTML='';[['🪙 '+coins],['Fase BETA'],...(deaths?[['Quedas: '+deaths]]:[])].forEach(([t])=>{const e=document.createElement('span');if(t==='Fase BETA'){e.className='fb';e.innerHTML='Fase <b>BETA</b>'}else e.textContent=t;m.append(e)});document.getElementById('mn').hidden=true;document.getElementById('ml').hidden=true}
const NICK=['Cambaleão','Pulador','Gelatina','Trapalhão','Foguete','Biscoito','Pipoca','Zé Tropeço','Mola','Pinguim','Jujuba','Tonto','Bolinha','Saltitante','Tchaco','Cometa'];
function rndNick(){nmI.value=NICK[Math.floor(Math.random()*NICK.length)]+(Math.random()<.6?Math.floor(Math.random()*90+10):'');updTag()}
function updTag(){document.getElementById('tg').textContent=nmI.value.replace(/\s+/g,' ').trim()||'Jogador'}
// ===== fantasias temáticas (coordenadas: cabeça de raio 11; tronco -10,-17,20x34) =====
function fzPoly(p,f){cx.beginPath();p.forEach((q,i)=>cx[i?'lineTo':'moveTo'](q[0],q[1]));cx.closePath();cx.fillStyle=f;cx.fill();cx.stroke()}
function fzOlho(x,y,r,f){cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=f;cx.fill();cx.stroke()}
function fzBody(o){const z=o.fz;if(!z)return;cx.save();cx.lineWidth=.8;cx.strokeStyle='#1c1208';
 if(z==='viking'||z==='jacare'){for(let y=-9;y<11;y+=5)for(let x=-8+((y+9)%10?2:0);x<9;x+=4)fzPoly([[x-2,y],[x,y-2],[x+2,y],[x,y+3]],z==='viking'?'#4d6b2a':'#5fa23c')}
 if(z==='viking'){[-9,-5,0,5,9].forEach(x=>fzOlho(x,-15,3.4,'#cbb89a'));cx.fillStyle='#5a3418';cx.fillRect(-10,10,20,4);fzOlho(0,12,2.6,'#e0b24c')}
 if(z==='jacare'){cx.beginPath();cx.ellipse(0,3,5,11,0,0,7);cx.fillStyle='#e6dc8c';cx.fill();cx.stroke()}
 if(z==='onca'){[[-6,-10],[5,-12],[0,-3],[-7,5],[6,3],[1,11]].forEach(p=>{fzOlho(p[0],p[1],2.3,'#b8741c');fzOlho(p[0],p[1],.8,'#2a1a08')})}
 if(z==='rena'){cx.beginPath();cx.ellipse(0,3,6,10,0,0,7);cx.fillStyle='#f3e2c4';cx.fill();cx.fillStyle='#c0283c';cx.fillRect(-10,-16,20,4);fzOlho(0,-10,2.5,'#ffd23f')}
 cx.restore()}
function fzHead(o){const z=o.fz;if(!z)return;cx.save();cx.lineWidth=1.2;cx.strokeStyle='#1c1208';
 const capuz=f=>{cx.beginPath();cx.arc(0,-2,13,Math.PI,0);cx.quadraticCurveTo(0,-9,-13,-2);cx.closePath();cx.fillStyle=f;cx.fill();cx.stroke()};
 if(z==='viking'){[-1,1].forEach(q=>{cx.beginPath();cx.moveTo(q*10,-9);cx.quadraticCurveTo(q*22,-10,q*19,-24);cx.quadraticCurveTo(q*16,-15,q*8,-14);cx.closePath();cx.fillStyle='#f3e7c8';cx.fill();cx.stroke()});capuz('#4d6b2a');cx.fillStyle='#8a5a2a';cx.fillRect(-12,-9,24,3);[-6,0,6].forEach(x=>fzPoly([[x-2,-12],[x,-16],[x+2,-12]],'#6d8f3a'))}
 if(z==='jacare'){[-8,-4,0,4,8].forEach(x=>fzPoly([[x-2,-13],[x,-18],[x+2,-13]],'#3f7a28'));capuz('#5fa23c');[-6,6].forEach(x=>{fzOlho(x,-15,3.6,'#ffe14d');fzOlho(x,-15,1.2,'#111')});[-7,-3,1,5].forEach(x=>fzPoly([[x,-7.5],[x+1.2,-4],[x+2.4,-7.5]],'#fff'))}
 if(z==='onca'){[-1,1].forEach(q=>{fzOlho(q*9,-13,4.5,'#eda22f');fzOlho(q*9,-13,2,'#5a2e10')});capuz('#eda22f');[[-7,-9],[0,-12],[7,-9]].forEach(p=>fzOlho(p[0],p[1],1.3,'#2a1a08'))}
 if(z==='rena'){cx.lineCap='round';[['#1c1208',4],['#a9713d',2.2]].forEach(([c,w])=>{cx.strokeStyle=c;cx.lineWidth=w;[-1,1].forEach(q=>{cx.beginPath();cx.moveTo(q*6,-12);cx.lineTo(q*12,-25);cx.moveTo(q*9,-19);cx.lineTo(q*16,-20);cx.stroke()})});cx.strokeStyle='#1c1208';cx.lineWidth=1.2;capuz('#8a5a32');fzOlho(0,-9,2.6,'#e0334c')}
 cx.restore()}
function fzAvatar(g,o){if(!o.fz)return;const so=cx;cx=g;try{g.save();g.translate(110,146);g.scale(3.4,1.53);fzBody(o);g.restore();g.save();g.translate(110,70);g.scale(4.1,4.1);fzHead(o);g.restore()}finally{cx=so}}
function drawAv(a,o,ps){a=a||document.getElementById('av');o=o||outfit;const g=a.getContext('2d'),ink='#2a1511';g.clearRect(0,0,220,260);g.lineWidth=5;g.lineJoin='round';g.lineCap='round';g.strokeStyle=ink;
 const rr=(x,y,w,h,r,f)=>{g.beginPath();(g.roundRect||g.rect).call(g,x,y,w,h,r);g.fillStyle=f;g.fill();g.stroke()};
 if(o.ac==='capa'){g.beginPath();g.moveTo(76,124);g.lineTo(144,124);g.quadraticCurveTo(168,170,190,220);g.quadraticCurveTo(110,238,30,220);g.quadraticCurveTo(52,170,76,124);g.closePath();g.fillStyle=o.hatc;g.fill();g.stroke()}
 {const L=o.gender==='feminino'&&o.len==='bermuda'?'saia':o.len;if(L==='calça'){const t=o.gender==='feminino'?190:176;rr(74,t,30,220-t,8,o.pants);rr(116,t,30,220-t,8,o.pants)}else{rr(79,176,22,46,8,'#fbd0b0');rr(119,176,22,46,8,'#fbd0b0');if((L==='short'&&o.gender!=='feminino')||L==='bermuda'){const y=L==='short'?201:209;g.beginPath();[[72,176],[148,176],[150,y],[114,y],[110,194],[106,y],[70,y]].forEach(([u,v])=>g.lineTo(u,v));g.closePath();g.fillStyle=o.pants;g.fill();g.stroke()}}}
  if(o.shoeT==='bota'){[[89,-1],[131,1]].forEach(([x,d])=>{g.beginPath();[[-15,200],[15,200],[15,216],[19,220],[19,231],[-15,231]].forEach(([u,y])=>g.lineTo(x+u*d,y));g.closePath();g.fillStyle=o.shoe;g.fill();g.stroke()})}else if(o.shoeT==='cano alto'){[[89,-1],[131,1]].forEach(([x,d])=>{g.beginPath();[[-14,204],[14,204],[14,214],[20,219],[20,231],[-14,231]].forEach(([u,y])=>g.lineTo(x+u*d,y));g.closePath();g.fillStyle=o.shoe;g.fill();g.stroke();rr(d<0?x-20:x-14,224,34,7,3,'#fff');g.beginPath();g.arc(x+d*13,224,7,Math.PI,0);g.fillStyle='#fff';g.fill();g.stroke();g.save();g.strokeStyle=o.shoe.toLowerCase()==='#ffffff'?ink:'#fff';g.lineWidth=2.5;g.beginPath();[209,215].forEach(y=>{g.moveTo(x-6,y);g.lineTo(x+6,y)});g.stroke();g.restore()})}else if(o.shoeT==='sapatilha'){rr(74,218,28,12,6,o.shoe);rr(118,218,28,12,6,o.shoe)}else{rr(70,214,34,16,7,o.shoe);rr(116,214,34,16,7,o.shoe)}
  const sk=o.len==='saia'||(o.gender==='feminino'&&o.len==='bermuda'),dr=o.len==='vestido',wp=o.gender==='feminino'&&(o.len==='short'||o.len==='calça');
 const torso=()=>{g.beginPath();if(sk||wp){g.moveTo(88,118);g.lineTo(132,118);g.quadraticCurveTo(150,120,148,138);g.lineTo(140,172);g.lineTo(80,172);g.lineTo(72,138);g.quadraticCurveTo(70,120,88,118);g.closePath()}else if(dr){g.moveTo(88,118);g.lineTo(132,118);g.quadraticCurveTo(150,120,148,138);g.lineTo(140,162);g.lineTo(166,202);g.quadraticCurveTo(110,214,54,202);g.lineTo(80,162);g.lineTo(72,138);g.quadraticCurveTo(70,120,88,118);g.closePath()}else(g.roundRect||g.rect).call(g,66,118,88,70,22)};{const wide=!(dr||sk||wp),ax=wide?76:82,hx=wide?55:62;g.save();g.beginPath();const hl=ps?ps.l:[hx,168],hr=ps?ps.r:[220-hx,168];g.moveTo(ax,134);g.lineTo(hl[0],hl[1]);g.moveTo(220-ax,134);g.lineTo(hr[0],hr[1]);g.strokeStyle=ink;g.lineWidth=21;g.stroke();g.strokeStyle='#fbd0b0';g.lineWidth=11;g.stroke();g.restore()}torso();g.fillStyle=o.shirt;g.fill();g.stroke();
 if(o.pat==='listras'){g.save();torso();g.clip();g.fillStyle='rgba(0,0,0,.28)';for(let y=124;y<(o.len==='vestido'?208:188);y+=16)g.fillRect(50,y,120,7);g.restore()}
 if(o.pat==='estrela'){g.fillStyle='#ffd23f';g.beginPath();for(let i=0;i<10;i++){const an=-Math.PI/2+i*Math.PI/5,r=i%2?7:17;g.lineTo(110+Math.cos(an)*r,152+Math.sin(an)*r)}g.closePath();g.fill();g.lineWidth=3;g.stroke();g.lineWidth=5}
 if(o.pat==='coração'){g.fillStyle='#ff6b8a';g.beginPath();g.moveTo(110,166);g.bezierCurveTo(90,150,98,132,110,142);g.bezierCurveTo(122,132,130,150,110,166);g.fill();g.lineWidth=3;g.stroke();g.lineWidth=5}
 if(o.pat==='bolinhas'){g.fillStyle='rgba(255,255,255,.75)';[[88,136],[116,132],[102,156],[132,160],[90,176],[120,178]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,5,0,7);g.fill()})}
 if(o.top){g.save();const L=(p,f,sem)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(!sem)g.closePath();if(f){g.fillStyle=f;g.fill()}g.stroke()};g.lineWidth=4;
  if(o.top==='jaqueta'){L([[92,119],[110,134],[128,119]],'#1f8a4a');L([[110,134],[110,170]],0,1);L([[80,150],[96,150],[96,162]],0,1);L([[140,150],[124,150],[124,162]],0,1);g.beginPath();g.arc(110,137,5,0,7);g.fillStyle='#ffd23f';g.fill();g.stroke()}
  if(o.top==='tunica'){g.fillStyle='#ffd23f';g.fillRect(104,120,12,66);L([[104,120],[104,170]],0,1);L([[116,120],[116,170]],0,1);g.fillRect(78,151,64,9);L([[90,120],[86,170]],0,1);L([[130,120],[134,170]],0,1);g.beginPath();g.arc(110,155,7,0,7);g.fillStyle='#e0334c';g.fill();g.stroke()}
  if(o.top==='terno'){L([[96,119],[110,156],[124,119]],'#f6fafa');L([[106,128],[114,128],[117,152],[110,162],[103,152]],'#e0334c');L([[92,119],[110,164],[128,119]],0,1)}
  if(o.top==='capuz'){g.beginPath();g.ellipse(110,124,33,12,0,0,7);g.fillStyle='#7a42c4';g.fill();g.stroke();L([[100,134],[99,152]],0,1);L([[120,134],[121,152]],0,1);[99,121].forEach(x=>{g.beginPath();g.arc(x,155,3.5,0,7);g.fillStyle='#fff';g.fill();g.stroke()});L([[90,162],[130,162],[136,172],[84,172]],0,0)}g.restore()}
 if(o.len==='vestido'){g.save();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(82,163);g.lineTo(138,163);g.stroke();g.restore()}
 if(sk){g.beginPath();g.moveTo(79,166);g.lineTo(141,166);g.lineTo(162,200);g.quadraticCurveTo(110,210,58,200);g.closePath();g.fillStyle=o.pants;g.fill();g.stroke();g.save();g.lineWidth=2.5;g.beginPath();[[96,86],[110,110],[124,134]].forEach(([u,v])=>{g.moveTo(u,175);g.lineTo(v,203)});g.stroke();g.restore()}
 if(wp){g.fillStyle=o.pants;if(o.len==='short'){g.beginPath();[[80,168],[140,168],[150,201],[114,201],[110,188],[106,201],[70,201]].forEach(([u,v])=>g.lineTo(u,v));g.closePath();g.fill();g.stroke()}else{g.beginPath();[[74,198],[80,168],[140,168],[146,198],[116,198],[110,186],[104,198]].forEach(([u,v])=>g.lineTo(u,v));g.closePath();g.fill();g.beginPath();g.moveTo(74,198);g.lineTo(80,168);g.lineTo(140,168);g.lineTo(146,198);g.moveTo(104,198);g.lineTo(110,186);g.lineTo(116,198);g.stroke()}}
  g.beginPath();g.arc(110,78,44,0,7);g.fillStyle='#fbd0b0';g.fill();g.stroke();
 if(o.hair==='moicano'){g.save();g.globalAlpha=.35;g.fillStyle=o.hairc;g.beginPath();g.arc(110,76,43,Math.PI*1.08,Math.PI*1.92);g.fill();g.restore();const pg=(pts,c)=>{g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle=c;g.fill()};pg([[97,60],[90,34],[91,14],[99,18],[101,2],[108,10],[114,-1],[120,10],[129,5],[129,20],[130,34],[123,60]],o.hairc);g.stroke();pg([[93,17],[99,18],[101,2],[108,10],[114,-1],[120,10],[127,7],[126,20],[110,26]],'#e8bd55')}
 else if(o.hair==='espetado'){g.beginPath();[[66,70],[58,34],[76,42],[76,14],[96,30],[110,4],[124,30],[146,14],[144,42],[164,34],[154,70],[138,54],[110,50],[82,54]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=o.hairc;g.fill();g.stroke()}
 else if(o.hair!=='careca'){g.beginPath();g.arc(110,70,46,Math.PI*1.05,Math.PI*1.95);if(o.hair==='longo'||o.hair==='franja'){g.lineTo(156,o.hair==='longo'?134:112);g.lineTo(140,o.hair==='longo'?134:112);g.lineTo(140,80);g.lineTo(80,80);g.lineTo(80,o.hair==='longo'?134:112);g.lineTo(64,o.hair==='longo'?134:112)}g.closePath();g.fillStyle=o.hairc;g.fill();g.stroke();if(o.hair==='coque'){g.beginPath();g.arc(110,26,15,0,7);g.fill();g.stroke()}if(o.hair==='topete'){g.beginPath();g.arc(124,28,13,0,7);g.fill();g.stroke()}
  if(o.hair==='franja'){g.beginPath();g.moveTo(66,76);g.quadraticCurveTo(110,62,154,76);g.lineTo(154,38);g.lineTo(66,38);g.closePath();g.fill();g.stroke()}
  if(o.hair==='rabo'){g.beginPath();g.ellipse(166,98,10,26,.3,0,7);g.fill();g.stroke()}
  if(o.hair==='chiquinhas'){[[56,100,.3],[164,100,-.3]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,11,24,r,0,7);g.fill();g.stroke()})}
  if(o.hair==='trança'){[[160,88,10],[164,108,9],[162,128,8],[164,146,7]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()})}}
 if(!o.costas){
 g.fillStyle='#fff';[-16,16].forEach(x=>{g.lineWidth=3.5;g.beginPath();g.ellipse(110+x,84,9,11,0,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(110+x,86,4.5,0,7);g.fill();g.fillStyle='#fff'});
 g.lineWidth=3.5;g.strokeStyle='#8a3a30';g.beginPath();if(ps&&ps.m==='feliz'){g.arc(110,96,14,0,Math.PI);g.closePath();g.fillStyle='#8a3a30';g.fill()}else if(ps&&ps.m==='triste'){g.arc(110,110,11,Math.PI+.35,-.35)}else g.arc(110,98,10,.25,Math.PI-.25);g.stroke();if(ps&&ps.m==='triste'){const y=98+ps.k*34;g.fillStyle='#58c6ff';[86,134].forEach(x=>{g.beginPath();g.arc(x,y,6,0,Math.PI);g.lineTo(x,y-12);g.closePath();g.fill()})}if(o.gender==='feminino'){g.strokeStyle=ink;g.lineWidth=3.5;g.beginPath();[-16,16].forEach(x=>{const q=x<0?-1:1;g.moveTo(110+x+q*8,78);g.lineTo(110+x+q*15,71);g.moveTo(110+x+q*9,85);g.lineTo(110+x+q*16,82)});g.stroke();g.fillStyle='#d8467a';g.beginPath();g.ellipse(110,101,8,3.2,0,0,7);g.fill()}g.strokeStyle=ink;g.lineWidth=5;
 if(o.ac==='óculos'||o.ac==='óculos gatinho'){const cat=o.ac==='óculos gatinho';g.fillStyle='#16161e';g.strokeStyle=cat?o.hatc:ink;g.lineWidth=4;g.beginPath();g.moveTo(106,80);g.lineTo(114,80);g.moveTo(82,80);g.lineTo(68,76);g.moveTo(138,80);g.lineTo(152,76);g.stroke();[-17,17].forEach(x=>{const q=x<0?-1:1,c=110+x;g.beginPath();if(cat){g.moveTo(c+q*16,68);g.lineTo(c-q*13,74);g.lineTo(c-q*11,98);g.lineTo(c+q*11,98);g.closePath()}else(g.roundRect||g.rect).call(g,c-13,71,26,27,9);g.fill();g.stroke();g.save();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;g.beginPath();g.moveTo(c-6,83);g.lineTo(c,77);g.stroke();g.restore()});g.strokeStyle=ink;g.lineWidth=5}
 }else if(o.hair!=='careca'&&o.hair!=='moicano'){g.beginPath();g.arc(110,76,45,Math.PI*.82,Math.PI*.18);g.quadraticCurveTo(110,o.hair==='longo'?150:108,110+45*Math.cos(Math.PI*.82),76+45*Math.sin(Math.PI*.82));g.fillStyle=o.hairc;g.fill();g.stroke()}
 if(o.ac==='brincos'){g.fillStyle='#ffd23f';g.lineWidth=3;[64,156].forEach(x=>{g.beginPath();g.arc(x,98,6,0,7);g.fill();g.stroke()});g.lineWidth=5}
 if(o.ac==='colar'&&!o.costas){g.save();g.fillStyle='#ffd23f';g.lineWidth=2;for(let i=0;i<=10;i++){const t=i/10;g.beginPath();g.arc(84+52*t,122+92*t*(1-t),4.2,0,7);g.fill();g.stroke()}g.fillStyle=o.hatc;g.lineWidth=3;g.beginPath();g.moveTo(110,164);g.bezierCurveTo(91,152,99,138,110,148);g.bezierCurveTo(121,138,129,152,110,164);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(105,150,2.5,0,7);g.fill();g.restore()}
 if(o.ac==='cachecol'){rr(120,120,20,46,6,o.hatc);rr(74,112,72,18,9,o.hatc);g.beginPath();[148,156].forEach(y=>{g.moveTo(122,y);g.lineTo(138,y)});g.stroke()}
 const h=((o===outfit&&myPts<0)||o.neg===1)?'__neg':o.hat;if(h==='__neg'){g.beginPath();g.moveTo(72,52);g.lineTo(148,52);g.lineTo(114,-2);g.closePath();g.fillStyle='#f4e7b2';g.fill();g.stroke();g.beginPath();g.moveTo(72,52);g.lineTo(148,52);g.lineTo(141,40);g.lineTo(79,40);g.closePath();g.fillStyle='#d6362f';g.fill();g.stroke();g.fillStyle='#d6362f';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('L',112,32)}
 else if(h==='boné'){g.beginPath();g.arc(110,60,46,Math.PI,0);g.closePath();g.fillStyle=o.hatc;g.fill();g.stroke();rr(110,56,56,10,5,o.hatc)}
 else if(h==='cartola'){rr(80,4,60,50,6,o.hatc);rr(81,36,58,10,2,'#d6362f');rr(58,48,104,11,5,o.hatc)}
 else if(h==='gorro'){g.beginPath();g.arc(110,58,46,Math.PI,0);g.closePath();g.fillStyle=o.hatc;g.fill();g.stroke();g.beginPath();g.arc(110,12,10,0,7);g.fillStyle='#fff';g.fill();g.stroke()}
 else if(h==='coroa'){g.beginPath();g.moveTo(80,46);g.lineTo(80,18);g.lineTo(95,32);g.lineTo(110,12);g.lineTo(125,32);g.lineTo(140,18);g.lineTo(140,46);g.closePath();g.fillStyle='#ffd23f';g.fill();g.stroke()}
 else if(h==='tiara'){g.lineCap='round';g.beginPath();g.arc(110,70,45,Math.PI*1.12,Math.PI*1.88);g.strokeStyle=ink;g.lineWidth=12;g.stroke();g.strokeStyle=o.hatc;g.lineWidth=6;g.stroke();g.fillStyle='#7fffee';g.beginPath();g.moveTo(110,14);g.lineTo(118,24);g.lineTo(110,34);g.lineTo(102,24);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=4;g.stroke()}
 else if(h==='flor'){[0,1,2,3,4].forEach(k=>{const a=k*1.2566;g.beginPath();g.arc(142+Math.cos(a)*11,36+Math.sin(a)*11,8,0,7);g.fillStyle=o.hatc;g.fill();g.stroke()});g.beginPath();g.arc(142,36,6,0,7);g.fillStyle='#ffd23f';g.fill();g.stroke()}
 else if(h==='boina'){g.beginPath();g.ellipse(116,38,50,20,-.12,0,7);g.fillStyle=o.hatc;g.fill();g.stroke();g.beginPath();g.arc(120,16,5,0,7);g.fill();g.stroke()}
 else if(h==='laço'){g.fillStyle=o.hatc;g.beginPath();g.moveTo(138,38);g.lineTo(162,22);g.lineTo(162,54);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(138,38);g.lineTo(114,22);g.lineTo(114,54);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(138,38,8,0,7);g.fill();g.stroke()}
 else if(h==='palha'){g.beginPath();g.ellipse(110,52,64,12,0,0,7);g.fillStyle='#e8c872';g.fill();g.stroke();rr(88,22,44,32,10,'#e8c872')}
 fzAvatar(g,o)}
function syncGs(){document.querySelectorAll('#gs button').forEach(b=>b.classList.toggle('s',b.dataset.g===outfit.gender))}
function setGender(v){if(v!=='masculino'&&v!=='feminino')return;outfit.gender=v;
 if(v==='feminino'){if(outfit.shoeT==='cano alto')outfit.shoeT='tênis';if(['curto','moicano','topete','espetado'].includes(outfit.hair))outfit.hair='longo';if(outfit.len==='bermuda')outfit.len='saia';
  if(outfit.shirt===OF0.shirt&&outfit.pants===OF0.pants){outfit.shirt='#ff8fab';outfit.pants='#9b5de5'}
  if(outfit.hat==='nenhum'){outfit.hat='laço';outfit.hatc='#e0334c'}}
 else{if(['longo','franja','rabo','chiquinhas','trança','topete','coque'].includes(outfit.hair))outfit.hair='curto';
  if(['saia','vestido','short'].includes(outfit.len))outfit.len='bermuda';
  if(outfit.shirt==='#ff8fab'&&outfit.pants==='#9b5de5'){outfit.shirt=OF0.shirt;outfit.pants=OF0.pants}
  if(['laço','tiara','flor','boina'].includes(outfit.hat))outfit.hat='nenhum';
  if(['óculos gatinho','brincos','colar'].includes(outfit.ac))outfit.ac='nenhum';
  if(outfit.shoeT==='sapatilha')outfit.shoeT='tênis'}
 try{localStorage.setItem('cambaleio-roupa',JSON.stringify(outfit))}catch(e){}
 syncGs();if(!menu.hidden)drawAv();if(pmode!=='rou')pres({o:cloneOutfit()})}
document.querySelectorAll('#gs button').forEach(b=>b.onclick=()=>setGender(b.dataset.g));
function openMenu(){quitPenalty();leaveRace();closeP();for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;paused=true;nmI.value=pname;updTag();menuInfo();if(penMsg){const e=document.createElement('span');e.textContent=penMsg;document.getElementById('mi').append(e);penMsg=''}syncGs();drawAv();menu.hidden=false;if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>{nmI.focus();nmI.select()},50)}
function startGame(){pname=nmI.value.replace(/\s+/g,' ').trim().slice(0,16)||'Jogador';try{localStorage.setItem('cambaleio-nome',pname)}catch(e){}nmI.blur();menu.hidden=true;started=true;enterRoom(document.getElementById('rm').value)}
document.getElementById('go').onclick=startGame;
nmI.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();startGame()}});
document.getElementById('mr').onclick=()=>openP('rou');
document.getElementById('rd').onclick=rndNick;
document.getElementById('wo').addEventListener('click',()=>{if(!menu.hidden){syncGs();drawAv()}});
nmI.addEventListener('input',updTag);
document.getElementById('mn').onclick=()=>{lvl=0;hubL=0;deaths=0;kills=0;goHub();menuInfo()};
document.getElementById('ml').onclick=()=>{goHub();menuInfo()};
document.getElementById('wx').addEventListener('click',()=>{if(!menu.hidden)drawAv()});
let quitAt=0;const mbm=document.getElementById('mbm');document.getElementById('mb').onclick=()=>{updMb();mbm.hidden=!mbm.hidden};document.addEventListener('pointerdown',e=>{if(!e.target.closest('#mb,#mbm'))mbm.hidden=true});document.getElementById('mbo').onclick=()=>{const c=quitCost();if(c&&Date.now()>quitAt){quitAt=Date.now()+3500;tm='⚠️ Sair da corrida multiplayer custa -'+c+(c>1?' pontos':' ponto')+'! Toque em 🏠 de novo para confirmar.';tt=220;mbm.hidden=true;return}quitAt=0;mbm.hidden=true;if(lvl<0)openMenu();else{quitPenalty();leaveRace();closeP();enterLobby()}};

// ================= MODO CORRIDA MULTIPLAYER =================
// Cada jogador roda a própria física; a sala em tempo real (presence) troca posições e a chegada.
// raceSt: off (menu) | wait (sala de espera) | count (contagem) | go (valendo) | over (resultado)
UP.sp=UP.sh=UP.dj=0;
let lastNames=[],lastCnt=0,held='',frzUntil=0,invUntil=0,slowUntil=0,atkN=0,seenAtk={},boxes=[],raceSt='off',raceId=0,raceN=1,goAt=0,myFin=0,endAt=0,RM=null,offPeers=null,roomCode='geral',joinedAt=0,seen={},ghosts={},lastPres=0,connecting=false,flagT=0;
try{document.getElementById('rm').value=localStorage.getItem('cambaleio-sala')||'geral'}catch(e){}
const rcEl=document.getElementById('rc'),rlEl=document.getElementById('rl'),rsEl=document.getElementById('rs'),rtEl=document.getElementById('rt'),rgoEl=document.getElementById('rgo');
const cleanNm=v=>(typeof v==='string'?v.replace(/\s+/g,' ').trim().slice(0,16):'')||'Jogador';
const hueOf=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%360;return h};
const fmtT=t=>(t/1000).toFixed(2)+'s';
const cloneOutfit=()=>JSON.parse(JSON.stringify(outfit));
function cleanOutfit(o){const r={...OF0};if(!o||typeof o!=='object')return r;const col=v=>typeof v==='string'&&/^#[0-9a-f]{3,8}$/i.test(v);['shirt','pants','shoe','hatc','hairc'].forEach(k=>{if(col(o[k]))r[k]=o[k]});
 const en=(k,l)=>{if(l.includes(o[k]))r[k]=o[k]};en('gender',['masculino','feminino']);en('shoeT',['tênis','sapatilha','bota','cano alto']);en('pat',['liso','listras','estrela','coração','bolinhas']);en('len',['bermuda','calça','saia','vestido','short']);en('hat',['nenhum','laço','tiara','flor','boina','boné','cartola','gorro','coroa','palha']);en('ac',['nenhum','óculos','óculos gatinho','brincos','colar','capa','cachecol']);en('hair',['curto','topete','longo','coque','careca','franja','rabo','chiquinhas','trança','moicano','espetado']);en('fz',['viking','jacare','onca','rena']);en('top',['','jaqueta','tunica','terno','capuz']);return r}
function pres(p){if(!RM)return;if(trainMode){p=Object.assign({},p);for(const k of ['r','n','p','fin','atk','go'])delete p[k];if(!Object.keys(p).length)return}try{const pr=RM.presence(p);if(pr&&pr.catch)pr.catch(()=>{})}catch(e){}}
let bots=[],botPeers=[],botLast=0,botDif='dificil',tops3=0;
try{const d=localStorage.getItem('cambaleio-botdif');if(d==='medio'||d==='dificil'||d==='avancado')botDif=d}catch(e){}
const peersNowRaw=()=>{try{return RM?RM.peers().map(p=>p.isMe&&!p.sameTab?Object.assign({},p,{isMe:false}):p):[]}catch(e){return[]}};
const peersNow=()=>{const a=peersNowRaw();return((trainMode||bots.some(b=>b.sub))&&botPeers.length&&(raceSt==='count'||raceSt==='go'||raceSt==='over'))?a.concat(botPeers):a};
let MINP=5;const GRP=5,CAP=25;
const shardName=(c,n)=>n<2?c:c.slice(0,16)+'-'+n;
const slotOf=p=>{const j=p&&p.presence&&Number.isFinite(p.presence.ja)?p.presence.ja:0;return j};
// posição desta sessão entre os membros do servidor (1 = mais antigo); > CAP => lotado
function myRank(){const me=myPeerId();if(!me)return 1;const L=[{id:String(me),ja:joinedAt}];peersNow().forEach(p=>{if(p.isMe||!p.presence||!p.presence.nm)return;L.push({id:String(p.peer),ja:slotOf(p)})});L.sort((a,b)=>a.ja-b.ja||(a.id<b.id?-1:a.id>b.id?1:0));return L.findIndex(x=>x.id===String(me))+1}
function roomNow(){let n=window.FANTASMA?0:1;peersNow().forEach(p=>{if(!p.isMe&&p.presence&&p.presence.nm)n++});return n}
// jogadores livres no lobby (fora de corrida); cada mapa comporta no máximo MINP (=5) jogadores
function playersNow(){let n=window.FANTASMA?0:1;peersNow().forEach(p=>{if(!p.isMe&&p.presence&&p.presence.nm&&!p.presence.r)n++});return n}
// grupo de 5 em que eu caio entre os jogadores livres (mais antigos primeiro); null se não fecha grupo
function myGroup(){const me=myPeerId();if(!me||window.FANTASMA)return null;const L=[{id:String(me),ja:joinedAt}];peersNow().forEach(p=>{if(p.isMe||!p.presence||!p.presence.nm||p.presence.r)return;L.push({id:String(p.peer),ja:slotOf(p)})});L.sort((a,b)=>a.ja-b.ja||(a.id<b.id?-1:a.id>b.id?1:0));const i=L.findIndex(x=>x.id===String(me)),c=Math.floor(i/GRP),g=L.slice(c*GRP,(c+1)*GRP);if(g.length<MINP)return null;return g.map(x=>x.id)}
const needMore=()=>playersNow()<MINP;
let autoAt=0,lobbyAt=0;
function autoTick(now){} // sem largada automática: só pelo botão Multiplayer
function pose(){if(!R)return null;const a=[face];R.parts.forEach(b=>a.push(Math.round(b.position.x*10)/10,Math.round((b.position.y+(lvl<0?prof:0))*10)/10,Math.round(b.angle*100)/100));return a}

async function connectRoom(code){
 if(RM&&roomCode===code){pres({nm:pname,o:cloneOutfit(),r:0,p:null,fin:null,go:null,ja:joinedAt,...pubP()});return}
 if(offPeers){offPeers();offPeers=null}
 try{CARTEIRA.enviar()}catch(e){}
 if(RM&&RM.leave){try{await RM.leave()}catch(e){}}
 RM=null;roomCode=code;seen={};ghosts={};
 let base=null;try{base=(window.claude&&window.claude.use)?await window.claude.use('room'):null}catch(e){base=null}
 if(!base)return;
 try{RM=await base.join('c-'+code)}catch(e){RM=base}
 joinedAt=Date.now();
 RM.onStart&&RM.onStart((r,n)=>{if(raceSt==='wait'||raceSt==='over'){trainMode=false;startRace(r,n)}});
 try{offPeers=RM.onPeers(()=>{scan();if(!rcEl.hidden)renderPanel();if(raceSt==='wait'&&lvl<0&&!connecting){const nm=peersNow().filter(p=>!p.isMe&&p.presence&&p.presence.nm).map(p=>cleanNm(p.presence.nm));const c=nm.length+1;if(c!==lastCnt){const add=nm.filter(n=>!lastNames.includes(n)),rem=lastNames.filter(n=>!nm.includes(n)),first=Date.now()-joinedAt<1500;lastNames=nm;lastCnt=c;lobbyMsg();if(!first&&(add.length||rem.length)){tm=(add.length?'👋 '+add.join(', ')+' entrou':'🚪 '+rem.join(', ')+' saiu')+' • '+c+'/'+MINP+' na sala';tt=300}}}},()=>{})}catch(e){}
 pres({nm:pname,o:cloneOutfit(),r:(raceSt==='count'||raceSt==='go')?raceId:0,go:null,ja:joinedAt,...pubP()});
}
const isTouch=()=>matchMedia('(pointer:coarse)').matches;
function lobbyMsg(){const go=isTouch()?'toque em 🚪':'aperte ENTER';tm=connecting?'Conectando à sala…':!RM?'Sem conexão em tempo real: não dá para largar sozinho. Recarregue a página para entrar na sala.':needMore()?'⏳ Aguardando jogadores: '+playersNow()+'/'+MINP+' na sala • chame os amigos com o código "'+roomCode+'"':'✅ Sala completa! A corrida começa em instantes (ou '+go+' no portal) ➜';tt=420}
function enterLobby(){SFX.fimStop();if(raceSt==='over')SFX.play('portalOut');restoreTrain();trainMode=false;lobbyAt=Date.now();autoAt=0;raceSt='wait';paused=false;rcEl.hidden=true;myFin=0;endAt=0;ghosts={};slowT=0;tsc=PACE;engine.gravity.y=1;curEv='';held='';stones=[];boxes=[];frzUntil=invUntil=slowUntil=0;VFX=[];shUntil={};document.getElementById('bs').style.display='none';document.getElementById('bf').style.display='none';for(const k in keys)keys[k]=0;goHub();lobbyMsg()}
async function enterRoom(raw){
 const code=String(raw||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,20)||'geral';
 document.getElementById('rm').value=code;try{localStorage.setItem('cambaleio-sala',code)}catch(e){}
 connecting=true;enterLobby();
 const to=setTimeout(()=>{connecting=false;lobbyMsg()},6000+0);
 let moved=0;
 try{
  for(let n=1;n<=40;n++){
   await connectRoom(shardName(code,n));
   if(!RM)break;
   await new Promise(r=>setTimeout(r,1400));
   if(myRank()<=CAP)break;
   moved++;
  }
 }catch(e){RM=null}
 clearTimeout(to);connecting=false;
 if(moved&&RM){lobbyMsg();tm='🔀 Servidor lotado ('+CAP+'/'+CAP+')! Você entrou em "'+roomCode+'"';tt=420}
 else if(raceSt==='wait'&&lvl<0)lobbyMsg();
}
function leaveRace(){SFX.fimStop();if(raceSt==='count'||raceSt==='go'||raceSt==='over')SFX.play('portalOut');restoreTrain();engine.gravity.y=1;curEv='';held='';stones=[];document.getElementById('bs').style.display='none';document.getElementById('bf').style.display='none';frzUntil=invUntil=slowUntil=0;VFX=[];shUntil={};boxes=[];if(raceSt==='count'||raceSt==='go'||raceSt==='over'||raceSt==='wait'){pres({r:0,p:null,lp:null,go:null,atk:null})}trainMode=false;raceSt='off';rcEl.hidden=true}

// detecta largada pedida por alguém da sala
function scan(){
 if(raceSt!=='wait'&&raceSt!=='over'&&raceSt!=='count')return;
 let best=null;
 peersNow().forEach(p=>{const g=p.presence&&p.presence.go;if(!g||typeof g.r!=='number'||typeof g.n!=='number')return;
  if(seen[p.peer]===g.r)return;seen[p.peer]=g.r;
  if(Date.now()-joinedAt<4000&&!p.isMe)return;
  if(Array.isArray(g.m)){const me=myPeerId();if(!me||g.m.indexOf(String(me))<0)return}
  if(g.r>raceId&&(!best||g.r>best.r))best={r:g.r,n:Math.max(0,(g.n>=98?g.n:Math.min(40,Math.floor(g.n))))}});
 if(best){trainMode=false;startRace(best.r,best.n)}
}
function requestStart(mode){
 if(connecting)return;
 const tr=mode==='train'||(mode===undefined&&trainMode);
 const v=document.getElementById('rlsel').value,n=v==='r'?1+Math.floor(Math.random()*6):+v;
 const r=Math.max(Date.now(),raceId+1);
 trainMode=tr;
 if(!tr){if(RM&&RM.fila){RM.fila(n);tm='⏳ Você está na fila do multiplayer…';tt=240}else{tm='Sem conexão com o servidor.';tt=240}return}
 if(RM&&RM.fila)RM.fila(null);
 startRace(r,n);
}
let chEl=null;
// ---- BOTS do modo treino: completam os 5 corredores (você + 4 bots) ----
const BOTD={
 medio:{lb:'Médio',v:165,catchUp:0,trip:1/14,tripDur:[.5,1.1],hit:.55,port:.3,tree:.2,fall:.14,dodge:.7,kill:.45,hold:2.5,maxPace:1.05,atk:['gelo','lento','inverter']},
 dificil:{lb:'Difícil',v:205,catchUp:.10,trip:1/24,tripDur:[.4,.8],hit:.3,port:.6,tree:.45,fall:.07,dodge:.88,kill:.7,hold:1.2,maxPace:1.12,atk:['gelo','lento','inverter','bomba']},
 avancado:{lb:'Bem avançado',v:245,catchUp:.24,trip:1/45,tripDur:[.25,.5],hit:.12,port:.88,tree:.75,fall:.03,dodge:.97,kill:.9,hold:.5,maxPace:1.2,atk:['gelo','lento','inverter','bomba','raio']}
};
Object.assign(BOTD.medio,{cave:.3,warp:.35,rope:.4,key:.5,shop:.6,lev:.8});
Object.assign(BOTD.dificil,{cave:.5,warp:.6,rope:.65,key:.75,shop:.85,lev:.9});
Object.assign(BOTD.avancado,{cave:.75,warp:.85,rope:.9,key:.95,shop:1,lev:1});
let bcoins=[];
// loja da largada: baladeira (10) e pedras (2 por 5)
function botBuy(b){if(!b.sling&&b.coins>=10){b.coins-=10;b.sling=1;b.ammo=Math.min(20,b.ammo+3)}while(b.sling&&b.coins>=2&&b.ammo<20){b.coins-=2;b.ammo=Math.min(20,b.ammo+5)}}
function botChest(b,now,big){const r=Math.random();
 if(big&&r<.4)b.coins+=15+Math.floor(Math.random()*20);
 else if(r<.55)b.turbo=now+5000;else if(r<.7)vfxHit('shield',b.peer);else if(r<.85)b.hp=Math.min(3,b.hp+1);else if(r<.93)botHurt(b,now,1);else{b.slowU=now+4000;b.slowF=.6}
 try{pickFx('box',b.x,b.y)}catch(er){}}
function botWarp(b,o,now){b.x=o.ex;b.jumpT=now;b.jDur=700;b.jH=130;try{SFX.play('portalIn',.4,0)}catch(er){}}
// corda: pega, balança e solta na plataforma seguinte
function botRope(b,now){const p=b.rp,r=p.r,u=(now-p.t0)/1800;
 if(u>=1){b.x=p.x2+30;b.rp=null;b.jumpT=now-120;b.jDur=600;b.jH=40;return}
 if(u<.15){const e=u/.15;b.x=p.x0+(r[0]+r[2]*Math.sin(-.78)-p.x0)*e;b.y=p.y0+(r[1]+r[2]*Math.cos(.78)+22-p.y0)*e;return}
 const th=-.78*Math.cos((u-.15)/.85*Math.PI);b.x=r[0]+r[2]*Math.sin(th);b.y=r[1]+r[2]*Math.cos(th)+22}
function botExtra(b,L,now,D){
 if(b.fly&&b.fly.until>now)return;
 const g=botGround(L,b.x,b);
 if(!b.shopped&&b.x>=190&&b.x<=240){b.shopped=1;if(Math.random()<D.shop){b.shopT=now+1000;botBuy(b)}}
 for(const q of bcoins){if(q.plugin.got)continue;const dx=q.position.x-b.x,dy=q.position.y-b.y;if(Math.abs(dx)>70||dy<-90||dy>50)continue;
  if(dy<-45&&dx>0&&dx<70)botJump(b,now);
  if(Math.abs(dx)<18&&(dy>-45||(b.jumpT&&now-b.jumpT<(b.jDur||700)))){q.plugin.got=1;b.coins++;try{pickFx('coin',q.position.x,q.position.y)}catch(er){}}}
 mkeyItems.forEach((q,i)=>{const k='k'+i;if(q.got||b.hz.has(k)||Math.abs(b.x-q.x)>26)return;b.hz.set(k,1);
  if(Math.random()<D.key){b.jumpT=now;b.jDur=1000;b.jH=200;b.keys.add(q.c);q.got=b;tm='🗝️ '+b.nm+' pegou a chave '+CN[q.c]+'!';tt=150;try{pickFx('key',q.x,q.y,BC[q.c])}catch(er){}}});
 caves.forEach((c,i)=>{const k='u'+i;if(b.hz.has(k)||b.cv||b.x<c.x0-110||b.x>c.x0-30)return;b.hz.set(k,1);
  if(Math.random()<D.cave&&(c.dc===undefined||b.keys.has(c.dc))){if(c.dc!==undefined)b.keys.delete(c.dc);b.cv=c}});
 if(b.cv){const c=b.cv,k='cc'+c.x0;
  if(c.cx&&!b.hz.has(k)&&Math.abs(b.x-c.cx)<30){b.hz.set(k,1);botChest(b,now,1)}
  if(b.x>=c.px-12){b.cv=null;b.fly={t0:now,until:now+1300,x0:b.x,dx:Math.max(60,c.x1-b.x-10)};b.jumpT=now;b.jDur=1300;b.jH=380;b.padCd=now+1600;try{SFX.play('cannon',.5,0)}catch(er){}}}
 (L.wt||[]).forEach((w,i)=>{const k='w'+i,wp=warps.find(o=>o.x>=w[0]&&o.x<=w[0]+w[2]),lv=(L.lev||[]).filter(q=>q[0]>=w[0]&&q[0]<=w[0]+w[2]);let e=b.hz.get(k);
  if(!e){if(b.x<w[0]-30||b.x>w[0]+w[2])return;e={plan:wp&&Math.random()<D.warp?'warp':lv.length&&Math.random()<D.lev?'lev':'skip',done:0};b.hz.set(k,e)}
  if(e.done)return;
  if(e.plan==='warp'&&wp&&g.wet&&b.x>=wp.x-12){e.done=1;botWarp(b,wp,now)}
  else if(e.plan==='lev')lv.forEach((q,j)=>{const kk='v'+i+'.'+j;if(b.hz.has(kk)||Math.abs(b.x-q[0])>14||!g.wet)return;b.hz.set(kk,1);b.dive={t0:now,dur:1500,d:Math.max(40,Math.min(320,q[1]-(w[1]+8)-30))}})});
 (L.ro||[]).forEach((r,i)=>{const k='r'+i;if(b.hz.has(k)||b.rp||b.x<r[0]-190||b.x>r[0]-120)return;b.hz.set(k,1);
  if(Math.random()<D.rope){const nx=L.p.find(q=>q[0]>r[0]);b.rp={r,t0:now,x0:b.x,y0:b.y,x2:nx?nx[0]:r[0]+160}}})}
const BOTS=[
 {nm:'🤖 Rex',sk:1.03,o:{gender:'masculino',shirt:'#e8433f',pants:'#2d3a8c',shoe:'#222222',hair:'moicano',hairc:'#222222'}},
 {nm:'🤖 Lia',sk:.99,o:{gender:'feminino',shirt:'#b36cf0',pants:'#f2c6ff',len:'bermuda',shoe:'#ffffff',hair:'rabo',hairc:'#7a3b1e',hat:'laço',hatc:'#ff5fa2'}},
 {nm:'🤖 Max',sk:1.01,o:{gender:'masculino',shirt:'#2fb15f',pants:'#333333',len:'calça',shoe:'#ffd23f',hair:'topete',hairc:'#5a3a2a',hat:'boné',hatc:'#ffd23f',ac:'óculos'}},
 {nm:'🤖 Duda',sk:.96,o:{gender:'feminino',shirt:'#ffb02e',pants:'#ffb02e',len:'vestido',shoe:'#222222',hair:'trança',hairc:'#111111',hat:'tiara',hatc:'#ffffff'}}
];
const botDifLabel=()=>'('+(BOTD[botDif]||BOTD.dificil).lb+')';
function setBotDif(d){if(!BOTD[d])d='dificil';botDif=d;try{localStorage.setItem('cambaleio-botdif',d)}catch(e){}
 if(chEl)chEl.querySelectorAll('#msd button').forEach(b=>{const on=b.dataset.d===d;b.style.background=on?'#ffd23f':'#d8cfd4';b.style.boxShadow=on?'0 0 0 3px #fff3dc':'none'})}
const _bR=(a,z)=>a+Math.random()*(z-a);
function botDie(b,now){
 if(b.dying)return;b.dying=now;mkeyItems.forEach(q=>{if(q.got===b)q.got=0});if(b.keys)b.keys.clear();b.held='';b.stun=now+1700;b.iced=0;b.slowU=0;b.inv=0;b.turbo=0;b.hp=0;b.tw=null;b.fly=null;b.cv=b.rp=b.dive=null;
 try{SFX.play('hurt',.4,0)}catch(er){}}
function botRespawn(b,now){
 const L=LV[lvl];b.x=Math.max(60,b.x-350);while(L&&b.x>60&&botGround(L,b.x,b).air)b.x=Math.max(60,b.x-20);b.y=L?botGround(L,b.x,b).y:359;b.hp=3;b.dying=0;b.stun=0;b.invU=now+2200;b.hz.clear();b.fallX=null;b.wasAir=0;b.tw=null;b.fly=null;b.padCd=0;b.cv=b.rp=b.dive=null;b.shopped=0}
function botHurt(b,now,n){if((shUntil[b.peer]||0)>fr||b.invU>now||b.dying)return;b.hp-=n;if(b.hp<=0)botDie(b,now);else{b.invU=now+1000}}
function botSurf(L){
 if(L._bs)return L._bs;
 const P=L.p.map(q=>[q[0],q[1],q[2]]),wt=L.wt||[],inW=x=>wt.some(w=>x>=w[0]&&x<=w[0]+w[2]),
  base=x=>{for(const q of L.p)if(x>=q[0]&&x<=q[0]+q[2])return q[1];return null};
 (L.rk||[]).forEach(q=>{const cxm=q[0]+q[2]/2;if(q[2]<40||inW(cxm))return;const b=base(cxm);
  if(q[3]>24||b===null||Math.abs(q[1]-b)<80)P.push([q[0],q[1],q[2]])});
 (L.cr||[]).forEach(q=>P.push([q[0]-20,q[1]-20,40]));
 (L.tn||[]).forEach(q=>P.push([q[0]-16,q[1]-21,32]));
 return L._bs=P}
function botJump(b,now,off){if(b.jumpT&&now-b.jumpT<(b.jDur||700))return;b.jumpT=now-(off||0);b.jDur=700;b.jH=85}
function botGround(L,x,b){ // {y,wet}
 if(b&&b.cv&&x>=b.cv.x0-30&&x<=b.cv.x1)return b.cv.ww&&x>=b.cv.wx&&x<=b.cv.wx+b.cv.ww?{y:658,wet:1}:{y:759,wet:0};const tw=b&&b.tw&&x>=b.tw.x0&&x<=b.tw.x1?b.tw:null;
 if(!tw)for(const w of (L.wt||[]))if(x>=w[0]&&x<=w[0]+w[2])return{y:w[1]+8,wet:1};
 const P=tw?tw.surf:botSurf(L);let prev=null,next=null,top=null;
 for(const q of P)if(x>=q[0]&&x<=q[0]+q[2]&&(top===null||q[1]<top))top=q[1];
 if(top!==null)return{y:top-41,wet:0};
 for(const q of P){if(q[0]+q[2]<x){if(!prev||q[0]+q[2]>prev[0]+prev[2])prev=q}else if(q[0]>x){if(!next||q[0]<next[0])next=q}}
 if(prev&&next){const e=prev[0]+prev[2],g=next[0]-e,u=(x-e)/g,H=70+Math.min(110,g*.18);return{y:(prev[1]+(next[1]-prev[1])*u)-41-4*u*(1-u)*H,wet:0,air:1}}
 return{y:((prev||next||[0,400])[1])-41,wet:0}}
function initBots(n){
 const L=LV[n];botLast=performance.now();
 bots=BOTS.map((d,i)=>{const x=40+i*9,g=L?botGround(L,x).y:359;return{peer:'bot-'+i,nm:d.nm,o:cleanOutfit(d.o),sk:d.sk*(.985+Math.random()*.03),ph:Math.random()*6,x,y:g,fin:0,stun:0,slowU:0,slowF:1,inv:0,turbo:0,trip:0,hp:3,hz:new Map(),coins:12,sling:0,ammo:0,shopped:0,shopT:0,keys:new Set(),cv:null,rp:null,dive:null,held:'',heldAt:0,jumpT:0,dying:0,invU:0,fallX:null,wasAir:0,ai:null}});
 botPeers=[];bcoins=Composite.allBodies(world).filter(q=>q.label==='coin');botTick(performance.now())}
function botPose(b,L,now){
 const g=botGround(L,b.x,b),T=now/1000;
 if(!b.rp){const dy=g.y-b.y;if(dy<-18&&!g.air)botJump(b,now);b.y+=dy*(dy<-18?.2:.35)}
 const jd=b.jDur||700,ju=b.jumpT&&now-b.jumpT<jd?(now-b.jumpT)/jd:-1;
 const run=!b.fin&&!(b.stun>now)&&raceSt==='go';
 const ph=b.x/46*6.2832,sw=run?Math.sin(ph):0;
 let lean=run?.1:0,aL=sw*.75,aR=-sw*.75,arL=-sw*.8,arR=sw*.8,bob=run&&!g.air&&ju<0?Math.abs(Math.cos(ph))*2.5:Math.sin(T*3+b.ph)*.8;
 if((g.air||ju>=0)&&run){aL=.7;aR=-.5;arL=-2.4;arR=2.4;lean=.05}
 if(ju>=0)bob+=Math.sin(ju*Math.PI)*(b.jH||85);
 if(g.wet){const s2=Math.sin(T*6+b.ph);aL=s2*.35;aR=-s2*.35;arL=-2.3+s2*.3;arR=2.3-s2*.3;lean=.05;bob=Math.sin(T*3+b.ph)*3}
 if(b.throwT&&now-b.throwT<450){const u=(now-b.throwT)/450;arR=2.6-u*3.4}
  if(b.rp){arL=-2.8;arR=2.8;aL=.25;aR=-.25;lean=0;bob=0}
 if(b.fin){arL=-2.6;arR=2.6;bob=Math.abs(Math.sin(T*7+b.ph))*6;aL=.15;aR=-.15}
 if(b.stun>now&&!b.fin){lean=Math.sin(T*22)*.12+(b.iced?0:.25);arL=-1;arR=1;aL=.3;aR=-.3}
 let dyY=0;if(b.dive){const u=(now-b.dive.t0)/b.dive.dur;if(u<1){dyY=Math.sin(u*Math.PI)*b.dive.d;lean=1.2;arL=-2.4;arR=2.4}else b.dive=null}if(b.dying){const t=(now-b.dying)/1000;dyY=-150*t+520*t*t;lean=t*7;arL=-2.4;arR=2.4;aL=.6;aR=-.6;bob=0}
 const tx=b.x,ty=b.y-bob+dyY,c=Math.cos(lean),sn=Math.sin(lean),rot=(ox,oy)=>[tx+ox*c-oy*sn,ty+ox*sn+oy*c];
 const lim=(ox,oy,a,h)=>{const p=rot(ox,oy);return[p[0]-Math.sin(a)*h,p[1]+Math.cos(a)*h,a+lean]};
 const hd=rot(0,-24);
 return[1,...lim(-8,-12,arL,11),...lim(8,-12,arR,11),...lim(-4,16,aL,12),...lim(4,16,aR,12),tx,ty,lean,hd[0],hd[1],lean*.6].map(v=>Math.round(v*100)/100)}
// ameaças à frente: espinhos, bichos que andam, serras/aranhas, pássaros/vespas
function botThreats(L){
 const a=[];
 (L.sp||[]).forEach((q,i)=>a.push({key:'s'+i,x:q[0],y:q[1],t:'sp'}));
 (L.lv||[]).forEach((q,i)=>a.push({key:'l'+i,x:q[0]+q[2]/2,y:q[1],t:'lv'}));
 gms.forEach(q=>{if(!q.b.plugin.dead)a.push({key:q.b,x:q.b.position.x,y:q.b.position.y,t:'walk',o:q.b,dir:q.d})});
 saws.forEach(q=>a.push({key:q.b,x:q.b.position.x,y:q.b.position.y,t:'saw'}));
 birds.forEach(q=>a.push({key:q.b,x:q.b.position.x,y:q.b.position.y,t:'fly'}));
 return a}
const BW={medio:[['stomp',.3],['jump',.4],['wait',.3]],dificil:[['stomp',.3],['stone',.25],['wait',.25],['jump',.2]],avancado:[['stone',.35],['stomp',.3],['wait',.2],['jump',.15]]};
function botPlanW(l){let r=Math.random();for(const q of l){if((r-=q[1])<0)return q[0]}return l[0][0]}
function botKillMon(m,b){if(m&&!m.plugin.dead){if(b)b.coins=(b.coins||0)+1;m.plugin.dead=fr;m.collisionFilter={category:0,mask:0,group:0};try{pickFx('stomp',m.position.x,m.position.y)}catch(er){}}}
function botBrain(b,now,D,thr){
 b.waiting=false;const jumping=()=>b.jumpT&&now-b.jumpT<700;
 for(const t of thr){
  const dx=t.x-b.x;if(dx>260||dx<-30)continue;
  let e=b.hz.get(t.key);
  if(!e){if(dx<0||(t.t!=='walk'&&dx>150))continue;
   const rk=b.ai&&b.ai.until>now?(b.ai.risk==='careful'?.5:b.ai.risk==='bold'?1.5:1):1,care=b.hp>=3?1:b.hp===2?.45:.15,pf=Math.min(.9,(t.t==='lv'?(b.boots?0:D.hit):(1-D.dodge)*care)*rk);let plan;
   if(t.t==='walk'){plan=botPlanW(BW[botDif]||BW.dificil);if(b.hp<3&&plan==='jump')plan='wait';if(plan==='stone'&&!(b.sling&&b.ammo>0))plan='kill'}
   else if(t.t==='sp'||t.t==='lv')plan=Math.random()>=pf?'jump':'hit';
   else plan=Math.random()>=pf?'wait':'hit';
   e={plan,done:0,since:0};b.hz.set(t.key,e)}
  if(e.done)continue;
  const air=t.t==='saw'||t.t==='fly';
  if(e.plan==='jump'){if(dx<85)botJump(b,now);if(dx<-8)e.done=1}
  else if(e.plan==='kill'){
   if(dx<70)botJump(b,now,200);
   if(dx<34){e.done=1;botKillMon(t.o,b)}}
  else if(e.plan==='stone'){
   if(dx<=260&&dx>=100&&!e.at){b.throwT=now;e.at=now+380;b.ammo=Math.max(0,(b.ammo||0)-1)}
   if(e.at&&now>=e.at){e.done=1;botKillMon(t.o,b)}
   else if(!e.at&&dx<100)e.plan='kill'}
  else if(e.plan==='wait'){
   if(dx>125)continue;
   if(!e.since)e.since=now;
   if(!air&&dx<45){e.plan='kill';continue}
   const safe=air?Math.abs(t.y-b.y)>52:t.dir*Math.sign(dx)>0;
   if(safe){e.plan=air?'pass':'kill'}
   else if(now-e.since>3500){e.plan=air?'jump':'kill'}
   else b.waiting=true}
  else if(e.plan==='pass'){if(dx<-8)e.done=1}
  else{if(Math.abs(dx)<22){e.done=1;if(t.t==='lv')botDie(b,now);else botHurt(b,now,1)}}
 }}
// ---- CÉREBRO IA (Claude): decide estratégia dos bots a cada ~3,5s; reflexos (pular, desviar) continuam locais ----
let aiS,aiBusy=0,aiNext=0,aiErr=0,aiShown=0;
async function aiInit(){if(aiS!==undefined)return;aiS=null;try{if(window.claude&&window.claude.use)aiS=await window.claude.use('sample')}catch(e){aiS=null}}
function aiStart(){aiErr=0;aiBusy=0;aiShown=0;aiNext=performance.now()+1500;aiInit()}
const aiClamp=(v,a,z)=>Math.max(a,Math.min(z,Number.isFinite(+v)?+v:1));
async function aiThink(now,px,thr){
 if(!aiS||aiBusy||now<aiNext||aiErr>=3||raceSt!=='go'||!trainMode)return;
 const D=BOTD[botDif]||BOTD.dificil,L=LV[lvl],rid=raceId;aiBusy=1;aiNext=now+3500;
 try{
  const st0={dificuldade:D.lb,fimX:Math.round(L.g[0]),jogador:{x:Math.round(px),chegou:!!myFin},
   bots:bots.map((b,i)=>b.fin||b.dying?null:{i,nome:b.nm,x:Math.round(b.x),vida:b.hp,poder:b.held||null,lugar:botRank(b,px)+1,
    ameacas:thr.filter(t=>t.x-b.x>0&&t.x-b.x<420).slice(0,3).map(t=>({tipo:t.t,dx:Math.round(t.x-b.x)})),
    jogadorDx:Math.round(px-b.x)}).filter(Boolean)};
  if(!st0.bots.length){aiBusy=0;return}
  const prompt='Você é o cérebro estratégico de bots numa corrida 2D de plataforma (modo treino). Reflexos como pular e desviar já são automáticos; você decide só a estratégia. Para cada bot devolva: pace (0.85 a '+D.maxPace+', 1 = normal; use mais quando está atrás, menos para poupar vida), use (true = usar o poder guardado agora, false = segurar, null = deixar automático), target ("player", "bot:N" ou "auto": quem atacar), risk ("careful"|"normal"|"bold": cuidado com bichos e buracos). Bots com vida baixa devem ser cuidadosos; bots em último lugar com poder de ataque devem atacar quem está logo à frente; líderes guardam escudo/turbo para perigos. Seja desafiador mas justo. Responda SOMENTE JSON: {"bots":[{"i":0,"pace":1,"use":null,"target":"auto","risk":"normal"}]}\nESTADO: '+JSON.stringify(st0);
  const r=await aiS.json(prompt,{modelTier:'quick',cache:false});
  if(rid!==raceId||!trainMode||raceSt!=='go')return;
  const n2=performance.now();
  (r&&Array.isArray(r.bots)?r.bots:[]).forEach(j=>{const b=bots[j&&j.i|0];if(!b||b.fin)return;
   b.ai={pace:aiClamp(j.pace,.85,D.maxPace),use:j.use===true?true:j.use===false?false:null,target:typeof j.target==='string'?j.target:'auto',risk:['careful','normal','bold'].includes(j.risk)?j.risk:'normal',until:n2+6000}});
  aiErr=0;if(!aiShown){aiShown=1;tm='🧠 Bots com IA do Claude ativados!';tt=200}
 }catch(e){aiErr++;if(e&&e.code==='rate_limited')aiNext=performance.now()+15000;if(e&&e.code==='not_granted')aiErr=9}
 finally{aiBusy=0}}
// atalhos e itens: canhão, portal, atalho nas árvores, mola com item, baús
function botShort(b,L,now,D,g){
 if(b.fly&&b.fly.until>now)return;
 pads.forEach(o=>{if(o.vy||(b.padCd||0)>now)return;if(Math.abs(b.x-o.x)<30&&Math.abs((b.y+41)-o.y)<30&&!g.wet){b.fly={t0:now,until:now+1300,x0:b.x,dx:820};b.jumpT=now;b.jDur=1300;b.jH=240;b.padCd=now+1600;try{SFX.play('cannon',.5,0)}catch(er){}}});
 ports.forEach((o,i)=>{const k='o'+i;let e=b.hz.get(k);const dx=o.x-b.x;
  if(!e){if(dx>170||dx<0)return;e={plan:Math.random()<D.port?'go':'skip',done:0};b.hz.set(k,e)}
  if(e.done||e.plan!=='go')return;
  if(dx<150&&!(b.jumpT&&now-b.jumpT<(b.jDur||700))){b.jumpT=now;b.jDur=800;b.jH=150}
  if(Math.abs(dx)<34&&b.jumpT&&now-b.jumpT>250){e.done=1;b.x=o.ex;b.jumpT=now;b.jDur=500;b.jH=30;try{SFX.play('portalIn',.4,0)}catch(er){}}});
 treeways.forEach((w,i)=>{if(!w.cr)return;const k='t'+i;if(b.hz.has(k)||b.x<w.x0||b.x>w.x0+80)return;
  const go=Math.random()<D.tree;b.hz.set(k,{done:1});if(go)b.tw={x0:w.x0,x1:w.x1,surf:w.cr.map(c=>[c.x,c.y,c.w])}});
 if(b.tw&&b.x>b.tw.x1)b.tw=null;
 (L.sg||[]).forEach((q,i)=>{const k='g'+i;if(!b.hz.has(k)&&Math.abs(b.x-q[0])<22){b.hz.set(k,{done:1});b.jumpT=now;b.jDur=1150;b.jH=260;
  const it=(L.it||[]).find(t=>Math.abs(t[0]-q[0])<110&&t[1]<q[1]);if(it){if(it[2]==='boots')b.boots=1;else if(it[2]==='snorkel')b.snork=1}}});
 (L.ch||[]).forEach((q,i)=>{const k='c'+i;if(b.hz.has(k)||Math.abs(b.x-q[0])>28)return;b.hz.set(k,{done:1});const r=Math.random();
  if(r<.45)b.turbo=now+5000;else if(r<.65)vfxHit('shield',b.peer);else if(r<.8)b.hp=Math.min(3,b.hp+1);else if(r<.9)botHurt(b,now,1);else b.slowU=now+4000,b.slowF=.6});
}
function botRank(b,px){let a=0;bots.forEach(o=>{if(o!==b&&o.x>b.x)a++});if(px>b.x)a++;return a}
function botPick(b,px){const pos=botRank(b,px)+1,n=bots.length+1,q=Math.random(),f=n>1?(pos-1)/(n-1):.5;
 if(f>.66)return q<.35?'raio':q<.65?'turbo':q<.85?'bomba':'gelo';
 if(f<.33)return q<.35?'escudo':q<.6?'gelo':q<.8?'bomba':q<.92?'inverter':'lento';
 return q<.18?'gelo':q<.36?'inverter':q<.54?'lento':q<.7?'bomba':q<.82?'turbo':q<.92?'escudo':'raio'}
function botTick(now){
 if(!(trainMode||bots.some(b=>b.sub))||!bots.length){if(botPeers.length)botPeers=[];return}
 if(raceSt!=='count'&&raceSt!=='go')return;
 const L=LV[lvl];if(!L||!L.g)return;
 const dt=Math.min(.05,Math.max(0,(now-botLast)/1000));botLast=now;
 const D=BOTD[botDif]||BOTD.dificil,px=R?R.t.position.x:0,gx=L.g[0];
 if(!paused&&raceSt==='go'){
  const thr0=botThreats(L);
  bots.forEach(b=>{const thr=(b.tw?thr0.filter(t=>t.x<b.tw.x0||t.x>b.tw.x1):thr0).filter(t=>!(t.y>600)===!b.cv);
   if(b.fin)return;
   if(b.dying){if(now-b.dying>1600)botRespawn(b,now);return}
    if(b.rp){botRope(b,now);return}
   const g=botGround(L,b.x,b);
   if(g.air&&!g.wet&&!(b.fly&&b.fly.until>now)){if(!b.wasAir){b.wasAir=1;b.fallX=Math.random()<D.fall?b.x+_bR(40,120):null}if(b.fallX!==null&&b.x>=b.fallX){botDie(b,now);return}}else b.wasAir=0;
   let v=D.v*b.sk*(1+.05*Math.sin(now/1000*.7+b.ph));
   const gap=px-b.x;if(gap>0)v*=1+D.catchUp*Math.min(1,gap/1400);
   if(b.ai&&b.ai.until>now)v*=b.ai.pace;
   if(g.wet)v*=(b.snork?1:.72);if(b.turbo>now)v*=1.5;if(b.slowU>now)v*=b.slowF;
   if(b.stun>now)v=0;else if(b.inv>now)v=-v*.4;
   if(b.stun<=now&&!(b.fly&&b.fly.until>now))botBrain(b,now,D,thr);
   // congelado/atordoado parado em cima de um perigo: encostou, perde vida
   if(b.stun>now&&!b.fin&&!b.dying&&(b.frzHit||0)<=now){for(const q of thr){const air=q.t==='saw'||q.t==='fly';if(Math.abs(q.x-b.x)>=26)continue;if(air?Math.abs(q.y-b.y)>=52:g.air)continue;if(q.t==='lv'){if(b.boots)continue;b.frzHit=now+1200;botDie(b,now);break}b.frzHit=now+1200;botHurt(b,now,1);break}}
   if(b.dying)return;
   if(b.waiting)v*=.45;if(b.shopT>now)v=0;if(b.dive)v*=.5
   {const g2=botGround(L,b.x,b);if(g2.air&&!g2.wet){b.waiting=false;if(v<=0)v=D.v*b.sk*.9}} // no ar o bot nunca para: termina o pulo
   if(b.fly&&b.fly.until>now){b.x=Math.min(gx-10,b.fly.x0+b.fly.dx*Math.min(1,(now-b.fly.t0)/1300))}
   else{if(b.tw)v*=.85;b.x=Math.max(40,b.x+v*dt)}
   botShort(b,L,now,D,g);botExtra(b,L,now,D);
   // pega as caixas ❓ do caminho
   if(!b.held)for(const bx of boxes){if((bx.t&&now<bx.t)||Math.abs(bx.x-b.x)>34)continue;bx.t=now+8000;b.held=botPick(b,px);b.heldAt=now;try{pickFx('box',bx.x,bx.y)}catch(er){}break}
   if(b.x>=gx-10){b.x=gx-10;b.fin=Math.max(1,Math.round(now-goAt))}
  });
  aiThink(now,px,thr0);
  botItems(now,px,thr0)}
 botPeers=bots.map(b=>({peer:b.peer,isMe:false,sameTab:false,presence:{nm:b.nm,r:raceId,n:raceN,p:(b.invU>now&&Math.floor(now/110)%2)?null:botPose(b,L,now),o:b.o,fin:b.fin?{r:raceId,t:b.fin}:null}}))}
// usa o poder guardado na hora certa
const RAIO_ALC=380; // alcance do raio dos bots (igual ao do jogador)
function botItems(now,px,thr){
 const D=BOTD[botDif]||BOTD.dificil;
 bots.forEach(b=>{
  const k=b.held,A=b.ai&&b.ai.until>now?b.ai:null;if(!k||b.fin||b.dying||b.stun>now||(!(A&&A.use===true)&&now-b.heldAt<D.hold*1000)||(A&&A.use===false&&now-b.heldAt<9000))return;
  const near=thr.some(t=>t.x-b.x>0&&t.x-b.x<230);
  if(k==='turbo'){if(!near&&!botGround(LV[lvl],b.x,b).wet){b.turbo=now+4000;b.held=''}return}
  if(k==='escudo'){if(near||now-b.heldAt>7000){vfxHit('shield',b.peer);b.held=''}return}
  if(k==='bomba'||k==='raio'){const m=thr.filter(t=>t.t==='walk'&&t.x-b.x>90&&t.x-b.x<300).sort((p,q)=>p.x-q.x)[0];
   if(m){b.held='';b.throwT=now;botKillMon(m.o,b);return}}
  const cands=[];if(b.x<px&&st==='play'&&!myFin)cands.push({me:1,d:px-b.x});
  bots.forEach(o=>{if(o!==b&&!o.fin&&o.x>b.x)cands.push({o,d:o.x-b.x})});
  cands.sort((p,q)=>p.d-q.d);let tg=cands[0];
  if(A&&A.target&&A.target!=='auto'){const w=A.target==='player'?cands.find(c=>c.me):cands.find(c=>c.o&&c.o.peer==='bot-'+A.target.slice(4));if(w)tg=w}
  if(!tg||tg.d>(k==='raio'?RAIO_ALC:950))return;
  b.held='';
  if(tg.me)applyAtk(k,b.nm,b.peer);
  else if(k==='raio'){vfxHit('raio',tg.o.peer,b.peer);botsHitBy({k,to:'*',r:raceId,rx:b.x,rr:RAIO_ALC},b);if(b.x<px&&px-b.x<=RAIO_ALC&&st==='play'&&!myFin)applyAtk(k,b.nm,b.peer)}
  else{vfxHit(k,tg.o.peer,b.peer);botsHitBy({k,to:tg.o.peer,r:raceId},b)}
 })}
// ataques do jogador contra os bots (no treino a presença é filtrada, então tratamos aqui)
function botsHitBy(a,from){
 if(!a||!ICON[a.k])return;const now=performance.now();
 bots.forEach(b=>{
  if(b===from||b.fin||(a.to!=='*'&&a.to!==b.peer))return;
  if(a.rr&&Math.abs(b.x-a.rx)>a.rr)return; // raio só pega quem está perto
  if((shUntil[b.peer]||0)>fr)return;
  const k=a.k;
  if(k==='gelo'){b.stun=now+2400;b.iced=1}
  else if(k==='lento'){b.slowU=now+5500;b.slowF=.5}
  else if(k==='inverter'){b.inv=now+2500}
  else if(k==='bomba'){b.stun=now+1000;b.iced=0;b.x=Math.max(40,b.x-140);botHurt(b,now,1)}
  else if(k==='raio'){b.stun=now+800;b.iced=0;b.slowU=now+3500;b.slowF=.55;botHurt(b,now,1)}
 })}
{const _pg=paintGhost;paintGhost=function(g,ink){_pg(g,ink);const b=bots.find(q=>q.nm===g.nm);if(!b||!trainMode)return;cx.save();cx.font='13px sans-serif';cx.textAlign='center';cx.fillText((b.ai&&b.ai.until>performance.now()?'🧠':'')+(b.dying?'💀':'❤️'.repeat(Math.max(0,b.hp)))+(b.dive?'🔧':b.cv?'🕳️':b.rp?'🪢':'')+(b.keys&&b.keys.size?'🗝️':'')+(b.sling?'🪃':'')+(b.coins?' 🪙'+b.coins:'')+(b.held?' '+(ICON[b.held]||''):''),g.cur[15],g.cur[16]-72);cx.restore()}}
{const _pres=pres;pres=function(p){try{if(trainMode&&p&&p.atk&&p.atk.r===raceId)botsHitBy(p.atk)}catch(e){}return _pres.apply(this,arguments)}}
{const _sr=startRace;startRace=function(r,n){_sr(r,n);tops3=0;if(trainMode){initBots(n);aiStart()}else{bots=[];botPeers=[]}}}

window.botSubstitui=m=>{
 if(trainMode||m.r!==raceId||(raceSt!=='count'&&raceSt!=='go'))return;
 const antes=bots;initBots(lvl);const b=bots[antes.length%bots.length];
 b.sub=1;b.peer='bot-sub-'+m.id;b.nm='🤖 '+(m.nm||'Bot');if(m.o)b.o=cleanOutfit(m.o);
 if(Number.isFinite(m.x)){b.x=m.x;if(LV[lvl])b.y=botGround(LV[lvl],b.x).y}
 bots=antes.concat(b);tm=b.nm+' entrou no lugar de quem saiu';tt=240};
const chOpen=()=>!!chEl&&chEl.style.display!=='none';
function closeChoose(){if(chEl)chEl.style.display='none';paused=!document.getElementById('menu').hidden}
function pickMode(m){if(!chOpen())return;closeChoose();if(raceSt!=='wait'||lvl>=0)return;requestStart(m)}
function chooseMode(){
 if(!chEl){
  chEl=document.createElement('div');chEl.id='modesel';
  chEl.style.cssText='position:fixed;inset:0;z-index:60;display:none;touch-action:manipulation;-webkit-user-select:none;user-select:none;align-items:center;justify-content:center;background:rgba(20,10,18,.6)';
  const bs='display:block;width:100%;margin:8px 0 0;padding:12px 14px;border-radius:12px;border:3px solid #1a0f14;font:bold 17px \'Trebuchet MS\',sans-serif;cursor:pointer;color:#2a1511;text-align:left',chip='flex:1;padding:9px 2px;border-radius:10px;border:3px solid #1a0f14;font:bold 13px \'Trebuchet MS\',sans-serif;cursor:pointer;color:#2a1511;background:#d8cfd4';
  chEl.innerHTML='<div style="background:#3a2438;border:4px solid #ffb02e;border-radius:16px;padding:18px 20px;max-width:92vw;width:380px;text-align:center;font-family:\'Trebuchet MS\',sans-serif;color:#fff3dc"><h3 style="margin:0 0 12px;color:#ffd23f;font-size:22px">Como quer jogar?</h3>'+
   '<button id="msm" style="'+bs+';background:#ffb02e">👥 Multiplayer<small id="msmd" style="display:block;font-weight:normal;font-size:12px;margin-top:2px"></small></button>'+
   '<button id="mst" style="'+bs+';background:#4fd1c5">🎯 Treino com bots<small style="display:block;font-weight:normal;font-size:12px;margin-top:2px">Você + 4 bots • sem pontos</small></button>'+
   '<div id="msd" style="display:none;gap:6px;margin:8px 0 0"><button data-d="medio" style="'+chip+'">🟡 Médio</button><button data-d="dificil" style="'+chip+'">🟠 Difícil</button><button data-d="avancado" style="'+chip+'">🔴 Bem avançado</button></div>'+
   '<button id="msc" style="'+bs+';background:#d8cfd4;text-align:center;font-size:14px">Cancelar</button></div>';
   document.body.appendChild(chEl);
   // segunda caixa: só com os níveis do treino
   const card=chEl.firstChild,box=card.cloneNode(false),msd=chEl.querySelector('#msd');box.id='msbox';box.style.display='none';
   box.innerHTML='<h3 style="margin:0 0 12px;color:#ffd23f;font-size:22px">🎯 Escolha o nível</h3>';
   msd.style.display='block';msd.querySelectorAll('button').forEach(b=>{b.style.display='block';b.style.width='100%';b.style.margin='8px 0 0';b.style.padding='13px';b.style.fontSize='17px'});box.appendChild(msd);
   const volta=chEl.querySelector('#msc').cloneNode(false);volta.id='msv';volta.textContent='⬅ Voltar';volta.onclick=()=>{box.style.display='none';card.style.display=''};box.appendChild(volta);chEl.appendChild(box);
   chEl.querySelector('#msm').onclick=()=>pickMode('multi');
  chEl.querySelector('#mst').onclick=()=>{card.style.display='none';box.style.display=''};
  chEl.querySelectorAll('#msd button').forEach(b=>b.onclick=()=>{setBotDif(b.dataset.d);pickMode('train')});
  chEl.querySelector('#msc').onclick=closeChoose;
  chEl.addEventListener('click',e=>{if(e.target===chEl)closeChoose()});
  addEventListener('keydown',e=>{if(!chOpen())return;if(e.code==='Digit1'||e.code==='Numpad1'){e.preventDefault();pickMode('multi')}else if(e.code==='Digit2'||e.code==='Numpad2'){e.preventDefault();chEl.querySelector('#mst').click()}else if(e.code==='Digit3'||e.code==='Numpad3'){e.preventDefault();if(chEl.querySelector('#msbox').style.display!=='none')chEl.querySelector('[data-d=medio]').click()}else if(e.code==='Digit4'||e.code==='Numpad4'){e.preventDefault();if(chEl.querySelector('#msbox').style.display!=='none')chEl.querySelector('[data-d=dificil]').click()}else if(e.code==='Digit5'||e.code==='Numpad5'){e.preventDefault();if(chEl.querySelector('#msbox').style.display!=='none')chEl.querySelector('[data-d=avancado]').click()}else if(e.code==='Escape'){e.preventDefault();if(chEl.querySelector('#msbox').style.display!=='none')chEl.querySelector('#msv').click();else closeChoose()}},true)
 }
 for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;
 setBotDif(botDif);chEl.querySelector('#msbox').style.display='none';chEl.firstChild.style.display='';
 chEl.querySelector('#msmd').textContent='Vale pontos • precisa de '+MINP+' jogadores ('+playersNow()+'/'+MINP+')';
 chEl.style.display='flex';paused=true;
}
let pfEl=null,pfPaused=false;
const pfOpen=()=>!!pfEl&&pfEl.style.display!=='none';
function closeProfile(){if(!pfEl)return;pfEl.style.display='none';if(pfPaused){paused=!document.getElementById('menu').hidden;pfPaused=false}}
function openProfile(){
 if(!pfEl){
  pfEl=document.createElement('div');pfEl.id='perfil';
  pfEl.style.cssText='position:fixed;inset:0;z-index:55;display:none;align-items:center;justify-content:center;background:rgba(20,10,18,.62);touch-action:manipulation;-webkit-user-select:none;user-select:none;padding:12px;box-sizing:border-box';
  pfEl.innerHTML='<div style="background:#3a2438;border:4px solid #ffb02e;border-radius:16px;padding:16px 18px;width:min(400px,100%);max-height:100%;overflow:auto;touch-action:pan-y;color:#fff3dc;font-family:\'Trebuchet MS\',sans-serif;text-align:center;box-sizing:border-box">'+
   '<div style="display:flex;align-items:center;gap:14px;text-align:left"><canvas id="pfav" width="220" height="260" style="width:84px;height:99px;background:rgba(255,255,255,.1);border-radius:12px;flex:none"></canvas>'+
   '<div style="min-width:0"><div id="pfnm" style="font-size:22px;font-weight:bold;color:#ffd23f;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div><div id="pfsl" style="font-size:13px;color:#e3b074;margin-top:2px"></div></div></div>'+
   '<div id="pfg" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px"></div>'+'<div id="pfh" style="margin-top:12px;text-align:left"></div>'+
   '<div style="display:flex;align-items:center;gap:10px;margin-top:12px;background:rgba(255,255,255,.08);border:2px solid rgba(255,176,46,.35);border-radius:12px;padding:8px 10px"><span style="font-size:18px">🔊</span><input id="pfvol" type="range" min="0" max="100" step="5" style="flex:1;min-width:0;accent-color:#ffb02e" aria-label="Volume"><button id="pfmu" type="button" style="border:0;border-radius:8px;padding:6px 10px;font-size:16px;cursor:pointer;background:#ffd23f;color:#2a1511" title="Mudo (M)">🔇</button></div>'+
   '<button id="pfx" style="margin-top:14px;width:100%;padding:11px;border-radius:12px;border:3px solid #1a0f14;background:#ffb02e;color:#2a1511;font:bold 16px \'Trebuchet MS\',sans-serif;cursor:pointer">Fechar (P)</button></div>';
  document.body.appendChild(pfEl);
  pfEl.querySelector('#pfx').onclick=closeProfile;
  pfEl.querySelector('#pfvol').oninput=e=>{SFX.setVol(e.target.value/100);SFX.play('coin');pfSnd()};
  pfEl.querySelector('#pfmu').onclick=()=>{SFX.toggleMute();pfSnd();if(!SFX.muted())SFX.play('coin')};
  pfEl.addEventListener('click',e=>{if(e.target===pfEl)closeProfile()})
 }
 for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;
 pfEl.querySelector('#pfnm').textContent=pname||'Jogador';
 pfEl.querySelector('#pfsl').textContent='Sala '+roomCode+' • '+roomNow()+' na sala';
 try{drawAv(pfEl.querySelector('#pfav'),outfit)}catch(e){}
 const T=[['🏆','Pontos',myPts],['🚪','Saídas no multiplayer',ST.x],['🪙','Moedas',coins],['🥇','Vitórias',ST.w],['🏁','Corridas',ST.r],['🎯','Treinos',ST.t],['💀','Mortes',ST.d],['🐛','Bichos derrotados',ST.k],['⚡','Poderes em rivais',ST.u],['💥','Vezes atingido',ST.h],['🧰','Baús abertos',cdone.size]];
 pfEl.querySelector('#pfg').innerHTML=T.map(([i,l,v])=>'<div style="background:rgba(255,255,255,.08);border:2px solid rgba(255,176,46,.35);border-radius:12px;padding:8px 6px"><div style="font-size:22px;font-weight:bold;color:#ffd23f">'+i+' '+(+v||0)+'</div><div style="font-size:12px;color:#e3b074">'+l+'</div></div>').join('');
 {const sl=pfEl.querySelector('#pfsl');if(myPts<0)sl.textContent+=' • 🎩 Mal perdedor';
  const hh=pfEl.querySelector('#pfh'),L=HIST.slice(-8).reverse(),pd=n=>String(n).padStart(2,'0');
  hh.innerHTML='<div style="font-size:13px;font-weight:bold;color:#ffd23f;margin-bottom:4px">📜 Histórico de pontos</div>'+(L.length?L.map(h=>{const d=new Date(h.t);return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:3px 0;border-bottom:1px solid rgba(255,176,46,.2)"><span style="color:#e3b074">'+pd(d.getDate())+'/'+pd(d.getMonth()+1)+' '+pd(d.getHours())+':'+pd(d.getMinutes())+' • '+h.m+'</span><b style="color:'+(h.d<0?'#ff6b6b':'#7dff9a')+'">'+(h.d>0?'+':'')+h.d+'</b></div>'}).join(''):'<div style="font-size:12px;color:#e3b074">Nada ainda.</div>')}
 pfSnd();
 pfPaused=raceSt!=='count'&&raceSt!=='go';if(pfPaused)paused=true;
 pfEl.style.display='flex'
}
function pfSnd(){if(!pfEl)return;const r=pfEl.querySelector('#pfvol'),m=pfEl.querySelector('#pfmu');if(r)r.value=Math.round(SFX.vol()*100);if(m){m.textContent=SFX.muted()?'🔇 Mudo':'🔊 Som';m.style.opacity=SFX.muted()?.7:1}}
function toggleProfile(){
 if(pfOpen()){closeProfile();return}
 if(!started||!document.getElementById('menu').hidden||!rcEl.hidden||paused||chOpen())return;
 const tu=document.getElementById('tut');if(tu&&getComputedStyle(tu).display!=='none')return;
 openProfile()
}
addEventListener('keydown',e=>{
 const t=e.target,tg=t&&t.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||(t&&t.isContentEditable))return;
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='KeyP'){if(e.repeat)return;e.preventDefault();toggleProfile()}
 else if(e.code==='KeyM'&&started&&!e.repeat){const m=SFX.toggleMute();tm=m?'🔇 Som desligado (M)':'🔊 Som ligado (M)';tt=100;pfSnd();if(!m)SFX.play('coin')}
 else if(e.code==='Escape'&&pfOpen()){e.preventDefault();closeProfile()}
},true);
(function(){const add=()=>{const b=document.createElement('button');b.id='prb';b.type='button';b.textContent='👤';b.title='Perfil (P)';b.setAttribute('aria-label','Perfil');
 b.style.cssText='position:fixed;right:182px;top:calc(env(safe-area-inset-top,0px) + 10px);width:48px;height:48px;border-radius:50%;border:0;background:var(--btn);color:var(--btnink);font-size:22px;z-index:5;touch-action:manipulation';
 b.onclick=()=>toggleProfile();document.body.appendChild(b)};
 document.body?add():addEventListener('DOMContentLoaded',add)})();
function startRace(r,n){
 if(pfEl&&pfEl.style.display!=='none'){pfEl.style.display='none';pfPaused=false}
 if(chEl)chEl.style.display='none';
 if(trainMode){if(!trSnap)trSnap={c:coins,d:[...cdone],u:JSON.parse(JSON.stringify(UP)),o:JSON.parse(JSON.stringify(own))}}else restoreTrain();
 SFX.play('portalIn');raceId=r;raceN=n;raceSt='count';goAt=performance.now()+3600;myFin=0;endAt=0;ghosts={};
 rcEl.hidden=true;paused=false;cdone.clear();cg.clear();cp=null;deaths=0;kills=0;hearts=3;slowT=0;tsc=PACE;
 trail=[];lvl=n;load(n);engine.gravity.y=1;curEv='';held='';if(trainMode)coins=12;sling=0;ammo=0;stones=[];aimT=null;shopMsg='';updHud();frzUntil=invUntil=slowUntil=0;VFX=[];shUntil={};seenAtk={};seenSh={};shUntil={};lastBeep=0;spawnBoxes(n);
 pres({r:raceId,n,fin:null,atk:null,lp:null,p:pose(),o:cloneOutfit(),nm:pname});
}
function standings(){
 const a=[];if(myFin)a.push({nm:pname,t:myFin,me:1});
 peersNow().forEach(p=>{if(p.isMe)return;const f=p.presence&&p.presence.fin;if(f&&f.r===raceId&&typeof f.t==='number'&&f.t>0)a.push({nm:cleanNm(p.presence.nm),t:f.t})});
 a.sort((x,y)=>x.t-y.t);return a}
function racers(){let n=(raceSt==='go'||raceSt==='count')?1:0;peersNow().forEach(p=>{if(!p.isMe&&p.presence&&p.presence.r===raceId&&raceId)n++});return n}
function raceTick(){
 const now=performance.now();
 autoTick(now);
 try{botTick(now)}catch(e){console.error('bot',e)}
 {const be=document.getElementById('be'),sh=lvl<0&&raceSt==='wait'&&!paused&&!connecting&&R&&st==='play'&&!!nearPortal();if(be.style.display!==(sh?'block':'none'))be.style.display=sh?'block':'none'}
 if(raceSt==='count'){const s3=Math.ceil((goAt-now)/1000);if(s3!==lastBeep&&s3>=1&&s3<=3){lastBeep=s3;SFX.play('beep')}}
 if(raceSt==='count'&&now>=goAt){SFX.play('go');raceSt='go';flagT=now;tm='Atalhos: pedras altas (ATALHO ➜), 🌳 copas das árvores, 🚀 canhões, CAVERNA ⬇ ou o 🌀 vórtice dentro da piscina!';tt=240;pres({p:pose(),go:null})}
 if(raceSt==='wait'&&lvl<0&&R&&!connecting&&now-lastPres>50){lastPres=now;pres({lp:pose(),an:animAtual(),z:Math.round(prof),k:Math.round(now)})}
 if(raceSt==='count'||raceSt==='go'){
  if(now-lastPres>50){lastPres=now;pres({p:pose(),an:animAtual(),k:Math.round(now)})}
  if(raceSt==='go')itemTick(now);
  const s=standings();
  if(trainMode&&bots.length){const bd=bots.every(b=>b.fin);
   if(s.length>=3&&!tops3){tops3=1;endAt=now+80000;tm='⏱️ Top 3 completo! Quem ficou para trás tem 1m20s para chegar.';tt=300}
   if(myFin){const e=now+(bd?1800:7000);endAt=endAt?Math.min(endAt,e):e}
   else if(bd&&endAt)endAt=Math.min(endAt,now+1800)}
  else{
  if(s.length&&!endAt)endAt=now+9000;
  if(s.length&&s.length>=racers())endAt=Math.min(endAt,now+2200);}
  if(endAt&&now>endAt&&raceSt==='go')showResults();
 }
}
function showResults(){engine.gravity.y=1;curEv='';stones=[];document.getElementById('bs').style.display='none';raceSt='over';paused=true;pres({r:0,p:null});rcEl.hidden=false;renderPanel()}

// ---- pódio da rodada (top 1, 2 e 3 por ordem de chegada) ----
let podRace=null,podList=[],podSig='',podSom=[];
let festaId=0,festaT0=0;
function festa(now){
 festaId=0;if(rcEl.hidden||raceSt!=='over')return;
 const calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,t=calmo?0:(now-festaT0)/1000;
 rcEl.querySelectorAll('canvas').forEach(c=>{if(!c._of)return;let ps,tf='';const k=c._lugar;
  if(k===1){ // campeao: pula, bomba os bracos e da uma pirueta
   const f=(t*1.7)%1,h=Math.sin(f*Math.PI),cic=t%3.2,giro=cic>2.4?(cic-2.4)/.8:0,sq=f<.12||f>.88?.86:1.04;
   ps={l:[34,96-h*36],r:[186,96-h*36],m:'feliz'};
   tf='translateY('+(-h*20)+'px) rotate('+(giro*360)+'deg) scale('+(2-sq)+','+sq+')'}
  else if(k===2){ // vice: danca de um lado pro outro, um braco de cada vez
   const w=Math.sin(t*6);ps={l:[36,128-w*44],r:[184,128+w*44],m:'feliz'};tf='translateX('+(w*6)+'px) rotate('+(w*9)+'deg)'}
  else if(k===3){ // terceiro: acena e da pulinhos
   const w=Math.sin(t*11);ps={l:[55,168],r:[182+w*16,82],m:'feliz'};tf='translateY('+(-Math.abs(Math.sin(t*4))*7)+'px)'}
  else{ // ficou de fora: chora de cabeca baixa
   ps={l:[78,184],r:[142,184],m:'triste',k:(t*1.3)%1};tf='translateX('+(Math.sin(t*18)*1.2)+'px) scaleY(.94)'}
  if(!calmo)c.style.transform=tf;try{drawAv(c,c._of,ps)}catch(e){}});
 if(!calmo)festaId=requestAnimationFrame(festa)}
function podium(ofFor){
 const el=document.getElementById('pod');
 const novo=podRace!==raceId||el.hidden;
 if(podRace!==raceId){podRace=raceId;podList=[]}
 // guarda quem ja chegou: quem sair da sala continua no pódio
 standings().forEach(q=>{if(!podList.some(o=>o.nm===q.nm&&!!o.me===!!q.me))podList.push({nm:q.nm,t:q.t,me:q.me,of:Object.assign({},ofFor(q.nm,q.me))})});
 podList.sort((a,b)=>a.t-b.t);
 const top=podList.slice(0,3),sig=raceId+'|'+top.map(q=>q.nm+q.t).join();
 el.hidden=false;
 if(!novo&&sig===podSig)return podList;
 podSig=sig;el.innerHTML='';el.classList.toggle('anim',novo);
 const mk=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls;if(txt)e.textContent=txt;return e};
 [1,0,2].forEach(i=>{const q=top[i],col=mk('div','col p'+(i+1)+(q&&q.me?' me':''));col.style.setProperty('--d',[1.1,.55,0][i]+'s');
  const who=mk('div','who');
  if(q){if(i===0)who.append(mk('div','tf','🏆'),mk('div','cr','👑'));const c=mk('canvas','');c.width=220;c.height=260;c.setAttribute('aria-hidden','true');c._of=q.of;c._lugar=i+1;try{drawAv(c,q.of)}catch(e){}
   const n=mk('span','n',q.nm+(q.me?' (você)':''));n.title=n.textContent;who.append(c,n,mk('span','t',fmtT(q.t)))}
  else who.append(mk('div','vz','?'),mk('span','t','vazio'));
  col.append(who,mk('div','bk',String(i+1)));el.append(col)});
 {const eu=top.findIndex(q=>q.me);el.prepend(mk('div','raios'));
  el.append(mk('div','faixa',eu===0?'VITÓRIA!':eu>0?'TOP '+(eu+1)+'!':'FIM DE CORRIDA!'))}
 if(top.length)[[14,22,1.7],[84,18,2.3],[28,40,2.9],[73,38,3.4]].forEach(([x,y,d],i)=>{const f=mk('div','fogo');f.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:'+d+'s;color:hsl('+(i*95+20)+',100%,68%)';el.append(f)});
 if(top.length)for(let i=0;i<40;i++){const f=mk('i','podcf');f.style.left=(i*2.5+1)+'%';f.style.background='hsl('+(i*67%360)+',90%,62%)';f.style.animationDelay=(1.4+(i*17%40)*.065)+'s';el.append(f)}
 if(novo){podSom.forEach(clearTimeout);podSom=[];
  [[2,'beep',300],[1,'beep',850]].forEach(([i,som,ms])=>{if(top[i])podSom.push(setTimeout(()=>{if(raceSt==='over')SFX.play(som)},ms))});
  // quem esta no podio ouve a fanfarra; quem ficou de fora, o som de derrota
  podSom.push(setTimeout(()=>{if(raceSt==='over')SFX.fim(top.some(q=>q.me)?'festa':'perdeu')},1400))}
 return podList}
function festaStart(){if(!festaId){festaT0=performance.now();festaId=requestAnimationFrame(festa)}}

function renderPanel(){
 const over=raceSt==='over';
 document.getElementById('lbp').hidden=over;if(!over)document.getElementById('pod').hidden=true;
 rtEl.textContent=over?'🏆 Resultado':'🏁 Sala '+roomCode;
 rlEl.innerHTML='';
 const ofFor=(nm,me)=>{if(me)return outfit;const p=peersNow().find(q=>!q.isMe&&q.presence&&cleanNm(q.presence.nm)===nm);if(p&&p.presence.o){const r=cleanOutfit(p.presence.o);if(p.presence.neg===1)r.neg=1;return r}return OF0};
 const add=(nm,hue,t,me)=>{const li=document.createElement('li');if(me)li.className='me';const av2=document.createElement('canvas');av2.width=220;av2.height=260;av2.setAttribute('aria-hidden','true');if(over){av2._of=ofFor(nm,me);av2._lugar=0;li.className+=' fora'}try{drawAv(av2,ofFor(nm,me))}catch(e){}const pd=document.createElement('span');pd.className='pd';const n=document.createElement('span');n.className='n';n.textContent=nm+(me?' (você)':'');n.title=n.textContent;li.append(av2,pd,n);if(t){const e=document.createElement('span');e.className='t';e.textContent=t;li.append(e)}rlEl.append(li)};
 if(over){
  const s=podium(ofFor);const ps=peersNow().filter(p=>!p.isMe&&p.presence&&p.presence.nm);
  s.slice(3).forEach((q,i)=>add((i+4)+'º '+q.nm,hueOf(q.nm),fmtT(q.t),q.me));
  const done=new Set(s.filter(q=>!q.me).map(q=>q.nm));
  if(!myFin)add(pname,hueOf(pname),'não chegou',1);
  ps.forEach(p=>{const n=cleanNm(p.presence.nm);if(!done.has(n)){const f=p.presence.fin;if(!(f&&f.r===raceId))add(n,hueOf(n),'não chegou',0)}});
  const w=s[0];rsEl.textContent=w?(w.me?'Você chegou primeiro na bandeira! 🎉':w.nm+' chegou primeiro na bandeira!'):'Ninguém chegou na bandeira.';
  if(trainMode)rsEl.textContent+=' 🎯 Treino: não conta pontos.';
  if(lastGainRace===raceId&&lastGain)rsEl.textContent+=' 🏆 Você ganhou +'+lastGain+(lastGain>1?' pontos!':' ponto!')+(lastBonus?' ⭐ Inclui +1 de bônus por pegar todas as chaves e abrir todos os atalhos!':'');
 }else{
  add(pname,hueOf(pname),'',1);
  peersNow().forEach(p=>{if(p.isMe||!p.presence||!p.presence.nm)return;const n=cleanNm(p.presence.nm);add(n,hueOf(n),p.presence.r?'correndo':'',0)});
  rsEl.textContent=connecting?'Conectando à sala…':RM?'Cada corrida leva 5 jogadores: quem apertar iniciar larga o seu grupo de 5 ao mesmo tempo. Vence quem tocar a bandeira primeiro! Pegue as caixas ❓ no caminho e use o poder (tecla F ou botão 🎯) nos rivais. Chame os amigos com o mesmo código de sala.':'Sem conexão em tempo real: você joga sozinho (treino). Para correr com amigos, abra o link compartilhado do jogo.';
 }
 if(over)festaStart();
 document.getElementById('rlb').hidden=!over;rgoEl.hidden=over;document.getElementById('rmn').hidden=over;document.getElementById('rlv').style.display=over?'none':'';const nm5=!trainMode&&needMore();rgoEl.textContent=trainMode?'🎯 Treinar de novo':nm5?'⏳ Aguardando jogadores ('+playersNow()+'/'+MINP+')':over?'🔁 Nova corrida':'🏁 Iniciar corrida';rgoEl.disabled=connecting||nm5;
 if(nm5&&!over)rsEl.textContent='A corrida só começa quando houver '+MINP+' jogadores livres na sala. Agora: '+playersNow()+'/'+MINP+'. Chame os amigos com o código "'+roomCode+'".';
}
rgoEl.onclick=()=>requestStart();document.getElementById('be').onclick=enterPortal;addEventListener('keydown',e=>{if((e.code==='Enter'||e.code==='NumpadEnter')&&document.getElementById('menu').hidden&&rcEl.hidden){e.preventDefault();enterPortal()}});document.getElementById('rlb').onclick=enterLobby;
document.getElementById('rmn').onclick=()=>openMenu();
document.getElementById('wx').addEventListener('click',()=>pres({o:cloneOutfit()}));
document.getElementById('rm').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();startGame()}});

// ---- fantasmas dos outros jogadores ----
// desenha o outro jogador 110 ms no passado, deslizando entre duas posições recebidas
function interpolar(g,tg,k,now){
 const temK=typeof k==='number'&&isFinite(k),key=(temK?k:'')+'|'+tg.join();
 let B=g.buf||(g.buf=[]);
 if(key!==g.key){g.key=key;
  if(temK){const d=now-k;g.off=g.off==null||d<g.off||d-g.off>1000?d:g.off+(d-g.off)*.02}
  const t=temK?k:now-(g.off||0),u=B[B.length-1],v=tg.slice(1,19);
  if(u&&(t<u.t-1000||Math.abs(u.v[13]-v[13])>400||Math.abs(u.v[14]-v[14])>400))B=g.buf=[];
  B.push({t,v});if(B.length>12)B.shift()}
 const rt=now-(g.off||0)-110;
 while(B.length>2&&B[1].t<=rt)B.shift();
 const a=B[0],b=B[1]||a,f=b.t>a.t?Math.max(0,Math.min(1.25,(rt-a.t)/(b.t-a.t))):1;
 g.cur=a.v.map((x,i)=>x+(b.v[i]-x)*f)}
// no lobby quem está mais à frente na praça (z maior) é desenhado depois do seu boneco
let ghostsFrente=[];
const fundoDe=p=>{const z=p&&p.presence?p.presence.z:0;return Number.isFinite(z)?z:0};
function drawGhosts(ink){
 ghostsFrente=[];
 const lob=raceSt==='wait'&&lvl<0;
 if(raceSt!=='count'&&raceSt!=='go'&&!lob)return;
 if(!lob){drawShort(ink);drawBoxes(ink)}
 (lob?[...peersNow()].sort((a,b)=>fundoDe(a)-fundoDe(b)):peersNow()).forEach(p=>{
  const pr=p.presence;if(p.isMe||!pr)return;
  const tg=lob?pr.lp:pr.p;if((lob?pr.r:pr.r!==raceId)||!Array.isArray(tg)||tg.length<19)return;
  const g=ghosts[p.peer]||(ghosts[p.peer]={cur:null,o:null,os:null});
  if(tg.some(v=>typeof v!=='number'||!isFinite(v)))return;
  if(g.os!==pr.o){g.os=pr.o;g.o=cleanOutfit(pr.o)}
  interpolar(g,tg,pr.k,performance.now());
  g.an=pr.an;g.mt=MONT_IDS.includes(pr.mt)?pr.mt:'';g.f=tg[0]<0?-1:1;g.neg=pr.neg===1;g.nm=cleanNm(pr.nm);g.tl=pr.tl;
  if(lob&&fundoDe(p)>prof)ghostsFrente.push(g);else paintGhost(g,ink)})}
const camadaG=document.createElement('canvas');
function paintGhost(g,ink){
 const P=g.cur,B=i=>({position:{x:P[i*3],y:P[i*3+1]},angle:P[i*3+2]}),al=B(0),ar=B(1),ll=B(2),lr=B(3),t=B(4),h=B(5),o=g.o,so=outfit,sf=face,dir=g.f,skin='#fbd0b0';
 // desenha o boneco inteiro numa camada à parte e só depois aplica a transparência,
 // para braços, pernas e cabelo não aparecerem um através do outro
 const main=cx,m=main.getTransform(),tam=Math.ceil(220*m.a),ox=Math.floor(m.a*t.position.x+m.e-tam/2),oy=Math.floor(m.d*t.position.y+m.f-tam/2);
 if(camadaG.width!==tam)camadaG.width=camadaG.height=tam;
 cx=camadaG.getContext('2d');cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,tam,tam);cx.setTransform(m.a,0,0,m.d,m.e-ox,m.f-oy);
 outfit=o;face=g.f;gNeg=!!g.neg;cx.save();cx.lineJoin='round';let sit=null;
 try{
  if(g.mt&&lvl<0){sit=montar(g.mt,t.position.x,Math.max(ll.position.y,lr.position.y)+14,ink,g.f,ll,o.len==='calça'?o.pants:skin,o.shoe,o.shoeT,al,skin,!(g.an&&Array.isArray(g.an.m)&&g.an.m.every(Number.isFinite)))}
  const limb=(b,w,len,col,shoe)=>{const a=b.angle,p=b.position,l=(len-w)/2,dx=-Math.sin(a)*l,dy=Math.cos(a)*l;cx.lineCap='round';cx.beginPath();cx.moveTo(p.x-dx,p.y-dy);cx.lineTo(p.x+dx,p.y+dy);cx.strokeStyle=ink;cx.lineWidth=w+4;cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.stroke();
   if(shoe){drawShoe(p.x+dx+dir*1.5,p.y+dy+1,a,dir,o.shoe,ink,o.shoeT)}};
  const an=g.an||{},num=v=>Number.isFinite(v)?v:0,baixo=Math.max(0,Math.min(1,num(an.a)))*13,mao=Array.isArray(an.m)&&an.m.every(Number.isFinite)?an.m:null;
  if(num(an.r)){cx.translate(t.position.x,t.position.y);cx.rotate(an.r);cx.translate(-t.position.x,-t.position.y)}
  cx.translate(0,baixo);
  const lc=o.len==='calça'?o.pants:skin;if(!mao)(sit?0:limb(al,7,24,skin));[ll,lr].forEach((b,ki)=>{if(sit){if(ki===0)return;const[x,y]=pernaSentada(b,dir,sit,lc,ink,ki*3);return drawShoe(x+dir*1.5,y+1,0,dir,o.shoe,ink,o.shoeT)}if(!baixo)return limb(b,8,28,lc,1);const[x,y]=pernaDobrada(b,baixo,dir,lc,ink);drawShoe(x+dir*1.5,y+1,0,dir,o.shoe,ink,o.shoeT)});
  cx.save();cx.translate(t.position.x,t.position.y);cx.rotate(t.angle);if(sit)sit.tronco();
  cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.fillStyle=o.shirt;cx.fill();shirtPat(ink);roupaDeCima(ink);cx.beginPath();(cx.roundRect||cx.rect).call(cx,-10,-17,20,34,8);cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
  bottoms(o,ink);fzBody(o);cx.restore();
  if(sit)sit.perna();if(!mao)(sit?bracoSentado(ar,dir,skin):limb(ar,7,24,skin));
  cx.save();cx.translate(h.position.x+(sit?sit.hdx:0),h.position.y+(sit?sit.hdy:0));cx.rotate(h.angle);if(sit)cx.scale(sit.hs,sit.hs);
  cx.fillStyle=skin;cx.lineWidth=2.5;cx.strokeStyle=ink;[-1,1].forEach(q=>{cx.beginPath();cx.arc(q*11,1,3.2,0,7);cx.fill();cx.stroke()});
  drawHair(ink,0);cx.beginPath();cx.arc(0,0,11,0,7);cx.fillStyle=skin;cx.fill();cx.lineWidth=3;cx.strokeStyle=ink;cx.stroke();
  // rosto igual ao do seu boneco
  cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(-4,-7,3.5,1.8,-.5,0,7);cx.fill();
  cx.strokeStyle=o.hairc;cx.lineWidth=1.7;cx.beginPath();cx.moveTo(-7,-5.2);cx.quadraticCurveTo(-4.5,-7.4,-1.8,-5.8);cx.moveTo(1.8,-5.8);cx.quadraticCurveTo(4.5,-7.4,7,-5.2);cx.stroke();
  cx.fillStyle='rgba(255,100,120,.42)';[-6.6,6.6].forEach(x=>{cx.beginPath();cx.ellipse(x,5.2,2.8,1.8,0,0,7);cx.fill()});
  [-4.4,4.4].forEach(x=>{const ex=x+dir*.8;
   if(fr%200<7){cx.strokeStyle='#3b2a2a';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(ex-3,1.5);cx.quadraticCurveTo(ex,3.2,ex+3,1.5);cx.stroke();return}
   cx.beginPath();cx.ellipse(ex,1,3.4,4,0,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=.7;cx.strokeStyle='rgba(59,42,42,.55)';cx.stroke();
   cx.beginPath();cx.arc(ex+dir*1.1,1.4,2.5,0,7);cx.fillStyle='#5b3a24';cx.fill();cx.beginPath();cx.arc(ex+dir*1.1,1.4,1.2,0,7);cx.fillStyle='#111';cx.fill();
   cx.fillStyle='#fff';cx.beginPath();cx.arc(ex+dir*1.1+.9,.4,.9,0,7);cx.fill()});
  cx.strokeStyle='#8a3a30';cx.lineWidth=1.8;cx.beginPath();cx.arc(dir*.6,4.6,3.2,.25,Math.PI-.25);cx.stroke();
  drawHair(ink,1);drawHat(ink);fzHead(o);cx.restore();
  if(mao){bracoNaCorda(al,-1,mao,skin,ink);bracoNaCorda(ar,1,mao,skin,ink)}
 }finally{outfit=so;face=sf;gNeg=null;cx.restore();cx=main}
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=.85;cx.drawImage(camadaG,ox,oy);cx.restore();
 cx.save();cx.font='bold 14px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='hsl('+hueOf(g.nm)+',90%,82%)';cx.strokeText(g.nm,h.position.x,h.position.y-54);cx.fillText(g.nm,h.position.x,h.position.y-54);cx.restore()}


// ---- poderes ----
const ICON={gelo:'🧊',inverter:'🌀',lento:'🐌',bomba:'💥',raio:'⚡',turbo:'🚀',escudo:'🛡️'},INAME={gelo:'Gelo',inverter:'Inversor',lento:'Lentidão',bomba:'Bomba',raio:'Raio',turbo:'Turbo',escudo:'Escudo'},EVT={lua:'🌙 GRAVIDADE BAIXA! Voe alto!',pulo:'🦘 SUPER PULO para todos!'};let curEv='',windDir=1,evEnd=0;
function myPos(){const mx=R.t.position.x;let a=0,n=1;peersNow().forEach(p=>{const q=p.presence;if(p.isMe||!q||q.r!==raceId||!Array.isArray(q.p))return;n++;if(q.p[13]>mx)a++});return{pos:a+1,n}}
function pickKind(){const{pos,n}=myPos(),b=n>1?(pos-1)/(n-1):.5,q=Math.random();if(b>.66)return q<.35?'raio':q<.65?'turbo':q<.85?'bomba':'gelo';if(b<.33)return q<.35?'escudo':q<.6?'gelo':q<.8?'bomba':q<.92?'inverter':'lento';return q<.18?'gelo':q<.36?'inverter':q<.54?'lento':q<.7?'bomba':q<.82?'turbo':q<.92?'escudo':'raio'}
function spawnBoxes(n){boxes=[];const L=LV[n];if(!L)return;L.p.forEach(([x,y,w],i)=>{if(i===0||w<200)return;boxes.push({x:x+w*.4,y:y-48,t:0});if(w>=340)boxes.push({x:x+w*.78,y:y-48,t:0})})}
function drawBoxes(ink){const now=performance.now();boxes.forEach((b,i)=>{if(b.t&&now<b.t)return;const by=Math.sin(now*.004+i)*4;cx.save();cx.translate(b.x,b.y+by);cx.fillStyle='rgba(255,240,150,.35)';cx.beginPath();cx.arc(0,0,28,0,7);cx.fill();cx.rotate(Math.sin(now*.003+i)*.12);cx.fillStyle='#ffd23f';cx.lineWidth=3;cx.strokeStyle=ink;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-16,-16,32,32,7);cx.fill();cx.stroke();cx.fillStyle='#2a1511';cx.font='bold 22px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText('?',0,8);cx.restore()})}
const myPeerId=()=>{const m=peersNow().find(p=>p.isMe&&p.sameTab);return m?m.peer:null};
function itemTick(now){
 shortTick(now);stoneTick();
 {const el=(now-goAt)/1000-12,k=Math.floor(el/24),ph=el-k*24;let ev='';if(el>=0&&ph<8){ev=['lua','vento','pulo'][Math.floor(hs(raceId%9973+k*7.3)*3)];if(lvl===101&&ev!=='vento')ev=''}
  if(ev!==curEv){const pe=curEv;curEv=ev;engine.gravity.y=ev==='lua'?.45:1;if(ev){windDir=k%2?-1:1;tm=ev==='vento'?(windDir>0?'💨 VENTO A FAVOR! Corra!':'💨 VENTANIA CONTRA! Segure firme!'):EVT[ev];tt=200;try{SFX.play('ev_'+ev,1,ev==='vento'?windDir*.6:0)}catch(er){}}else if(pe){try{SFX.play('ev_fim')}catch(er){}}}
  evEnd=ev?goAt+(12+k*24+8)*1000:0;
  if(R&&st==='play'){if(ev==='vento')R.parts.forEach(q=>Body.setVelocity(q,{x:q.velocity.x+.07*windDir,y:q.velocity.y}));if(ev==='pulo')pw.kg=Math.max(pw.kg,30)}}
 if(R&&st==='play'&&!held){const t=R.t.position;for(const b of boxes){if(b.t&&now<b.t)continue;if(Math.hypot(t.x-b.x,t.y-b.y)<40){b.t=now+8000;held=pickKind();pickFx('box',b.x,b.y);tm='📦 Poder: '+ICON[held]+' '+INAME[held]+'! Aperte F ou 🎯 para usar';tt=200;break}}}
 const me=myPeerId();
 peersNow().forEach(p=>{const q=p.presence&&p.presence.sh;if(p.isMe||!q||typeof q.i!=='number'||q.r!==raceId||seenSh[p.peer]===q.i)return;seenSh[p.peer]=q.i;vfxHit('shield',p.peer)});
 peersNow().forEach(p=>{const a=p.presence&&p.presence.atk;if(p.isMe||!a||typeof a.i!=='number')return;if(seenAtk[p.peer]===a.i)return;seenAtk[p.peer]=a.i;
  if(a.r!==raceId||!ICON[a.k])return;
   const toMe=a.to==='*'||(me&&a.to===me);
   if(a.to==='*'){peersNow().forEach(q=>{if(q.isMe||q.peer===p.peer)return;const pr=q.presence;if(pr&&pr.r===raceId)vfxHit('raio',q.peer,p.peer)})}
   else if(!toMe)vfxHit(a.k,a.to,p.peer);
   if(toMe)applyAtk(a.k,cleanNm(a.f),p.peer)})}

// ---- animações dos poderes contra jogadores ----
const FXDUR={gelo:150,inverter:300,lento:330,raio:90,bomba:46,block:34,shatter:24,shield:360};
const FXCOL={gelo:'#8fe3ff',inverter:'#c070ff',lento:'#9be15d',bomba:'#ff8a2e',raio:'#ffe94d'};
function vfxPos(who){
 if(who==='me'){if(!R)return null;const t=R.t.position,h=R.h.position;return{x:t.x,y:t.y,hx:h.x,hy:h.y}}
 const g=ghosts[who];if(!g||!g.cur)return null;
 return{x:g.cur[12],y:g.cur[13],hx:g.cur[15],hy:g.cur[16]}}
function sfxPan(dx){return Math.max(-.9,Math.min(.9,dx/700))}
function vfxStart(e){
 {let dx=0;try{const P=e.who==='me'?null:vfxPos(e.who);if(P&&R)dx=P.x-R.t.position.x}catch(er){}
  const vv=(e.who==='me'?1:.45)*Math.max(.35,1-Math.abs(dx)/1800),pn=e.who==='me'?0:sfxPan(dx);
  SFX.play(e.k,vv,pn);
  if(e.k==='gelo'||e.k==='inverter'||e.k==='lento'||e.k==='bomba'||e.k==='raio')SFX.play('impact',vv,pn)}
 if(e.who!=='me')return;
 if(e.k==='bomba'){vfxShk=18;vfxFl=.6;vfxFlC='255,170,60'}
 else if(e.k==='raio'){vfxShk=12;vfxFl=.95;vfxFlC='255,255,210'}
 else if(e.k==='gelo'){vfxFl=.5;vfxFlC='170,225,255'}
 else if(e.k==='block'){vfxFl=.25;vfxFlC='120,220,255'}}
function vfxHit(k,who,src){
 if(!FXDUR[k])return;who=String(who);
 if(k==='shield'){if(who==='me')return;shUntil[who]=fr+360;for(const e of VFX)if(e.k==='shield'&&e.who===who)e.dead=1}
 else if(who!=='me'&&k!=='block'&&(shUntil[who]||0)>fr){k='block';src=null}
 const sp=(k==='raio'||k==='block'||!src)?null:vfxPos(String(src));
 if(sp){VFX.push({k:'proj',pk:k,who,sx:sp.hx,sy:sp.hy,t0:fr,dur:16});{let dx=0;try{if(String(src)!=='me'&&R)dx=sp.hx-R.t.position.x}catch(er){}SFX.play('throw',(String(src)==='me'||who==='me')?1:.5*Math.max(.4,1-Math.abs(dx)/1800),sfxPan(dx))}}
 else{const e={k,who,t0:fr,dur:FXDUR[k]};VFX.push(e);vfxStart(e)}
 VFX=VFX.filter(e=>!e.dead);if(VFX.length>60)VFX.splice(0,VFX.length-60)}
function vfxShake(){if(vfxShk<=0)return{x:0,y:0};const m=vfxShk;vfxShk-=1;return{x:(Math.random()-.5)*m*.9,y:(Math.random()-.5)*m*.9}}
const VF={
 proj(e,a,P){const u=a/e.dur,ex=P.x,ey=P.y,arc=v=>Math.sin(v*Math.PI)*70,x=e.sx+(ex-e.sx)*u,y=e.sy+(ey-e.sy)*u-arc(u);
  for(let i=1;i<=6;i++){const v=Math.max(0,u-i*.045);cx.globalAlpha=.5*(1-i/7);cx.fillStyle=FXCOL[e.pk]||'#fff';cx.beginPath();cx.arc(e.sx+(ex-e.sx)*v,e.sy+(ey-e.sy)*v-arc(v),11-i,0,7);cx.fill()}
  cx.globalAlpha=1;cx.translate(x,y);cx.rotate(a*.5);cx.font='34px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(ICON[e.pk]||'✨',0,0)},
 gelo(e,a,P){const pop=Math.min(1,a/10),sc=.6+.4*(1-Math.pow(1-pop,3)),left=e.dur-a,fade=Math.min(1,left/12),cr=left<30,w=58*sc,h=104*sc,sh=cr?Math.sin(a*2.4)*1.8:0;
  cx.translate(P.x+sh,P.y+4);cx.globalAlpha=.92*fade;
  cx.fillStyle='rgba(205,240,255,.85)';cx.strokeStyle='#9fd9f5';cx.lineWidth=2.5;
  [[-w*.32,-8,-22],[0,0,-32],[w*.32,8,-22]].forEach(([x,dx,dy])=>{cx.beginPath();cx.moveTo(x-9,-h/2+2);cx.lineTo(x+dx,-h/2+dy);cx.lineTo(x+9,-h/2+2);cx.closePath();cx.fill();cx.stroke()});
  const g=cx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'rgba(215,245,255,.75)');g.addColorStop(.5,'rgba(150,215,250,.38)');g.addColorStop(1,'rgba(190,235,255,.62)');
  cx.fillStyle=g;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-w/2,-h/2,w,h,16);cx.fill();cx.stroke();
  cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=3;cx.beginPath();cx.moveTo(-w*.28,-h*.36);cx.lineTo(-w*.28,-h*.08);cx.moveTo(-w*.12,-h*.4);cx.lineTo(-w*.12,-h*.3);cx.stroke();
  if(cr){cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=2;cx.beginPath();cx.moveTo(-6,-h*.4);cx.lineTo(4,-h*.18);cx.lineTo(-8,0);cx.lineTo(6,h*.2);cx.lineTo(-2,h*.4);cx.stroke()}
  for(let i=0;i<6;i++){const an=a*.05+i*1.05,sx=Math.cos(an)*(w*.8+Math.sin(a*.1+i)*6),sy=Math.sin(an)*h*.5;cx.globalAlpha=fade*(.5+.5*Math.sin(a*.3+i*2));cx.fillStyle='#fff';cx.beginPath();cx.moveTo(sx,sy-6);cx.lineTo(sx+2,sy-2);cx.lineTo(sx+6,sy);cx.lineTo(sx+2,sy+2);cx.lineTo(sx,sy+6);cx.lineTo(sx-2,sy+2);cx.lineTo(sx-6,sy);cx.lineTo(sx-2,sy-2);cx.closePath();cx.fill()}},
 inverter(e,a,P){const fade=Math.min(1,a/12,(e.dur-a)/15);cx.globalAlpha=fade;
  for(let i=0;i<5;i++){const an=a*.16+i*Math.PI*2/5,x=P.hx+Math.cos(an)*24,y=P.hy-24+Math.sin(an)*7;cx.fillStyle=i%2?'#ffd23f':'#c070ff';cx.strokeStyle='#2a1511';cx.lineWidth=1.5;cx.beginPath();for(let k=0;k<10;k++){const r=k%2?3.2:7,t=k*Math.PI/5-Math.PI/2;cx.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r)}cx.closePath();cx.fill();cx.stroke()}
  cx.save();cx.translate(P.hx,P.hy-50);cx.rotate(a*.2);cx.font='26px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('🌀',0,0);cx.restore();
  cx.translate(P.x,P.y+42);cx.strokeStyle='rgba(192,112,255,.85)';cx.lineWidth=3;
  for(let s=0;s<2;s++){cx.beginPath();for(let k=0;k<40;k++){const t=k/40,an=a*.12+t*Math.PI*3+s*Math.PI,r=4+t*34;cx.lineTo(Math.cos(an)*r,Math.sin(an)*r*.28)}cx.stroke()}},
 lento(e,a,P){const fade=Math.min(1,a/14,(e.dur-a)/20),fy=P.y+42;cx.globalAlpha=fade;
  cx.fillStyle='rgba(120,200,60,.75)';cx.strokeStyle='#4f8a2a';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(P.x,fy,34+Math.sin(a*.08)*3,8,0,0,7);cx.fill();cx.stroke();
  for(let i=0;i<5;i++){const ph=(a*.025+i*.2)%1,x=P.x+(i-2)*9,y=P.y-20+ph*60;cx.fillStyle='rgba(140,220,70,'+(1-ph)*fade+')';cx.beginPath();cx.ellipse(x,y,3,4+ph*3,0,0,7);cx.fill()}
  cx.globalAlpha=fade;cx.font='26px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('🐌',P.hx+Math.sin(a*.05)*6,P.hy-40+Math.sin(a*.1)*3)},
 raio(e,a,P){
  if(a<14){const x=P.hx,y=P.hy-12,top=y-700,pts=[[x,top]];let yy=top;while(yy<y){yy+=45+hs(e.t0+yy)*30;pts.push([x+(hs(e.t0*3+yy)-.5)*60,Math.min(yy,y)])}pts[pts.length-1][0]=x;cx.globalAlpha=a%2?1:.65;
   [[14,'rgba(255,230,60,.35)'],[7,'rgba(255,245,140,.8)'],[3,'#fff']].forEach(([w,c])=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();pts.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke()});
   const gg=cx.createRadialGradient(x,y,2,x,y,70);gg.addColorStop(0,'rgba(255,255,200,.9)');gg.addColorStop(1,'rgba(255,230,60,0)');cx.fillStyle=gg;cx.fillRect(x-70,y-70,140,140)}
  cx.globalAlpha=Math.min(1,(e.dur-a)/20);cx.strokeStyle='#ffe94d';cx.lineWidth=2.5;
  for(let i=0;i<5;i++){const ang=Math.random()*7;cx.beginPath();cx.moveTo(P.x+Math.cos(ang)*14,P.y+4+Math.sin(ang)*30);for(let k=1;k<4;k++)cx.lineTo(P.x+Math.cos(ang)*(14+k*9)+(Math.random()-.5)*10,P.y+4+Math.sin(ang)*(30+k*12)+(Math.random()-.5)*10);cx.stroke()}},
 bomba(e,a,P){const u=a/e.dur,x=P.x,y=P.y,r=20+u*95,gg=cx.createRadialGradient(x,y,r*.1,x,y,r);
  gg.addColorStop(0,'rgba(255,250,200,'+(1-u)+')');gg.addColorStop(.4,'rgba(255,150,40,'+.85*(1-u)+')');gg.addColorStop(1,'rgba(200,40,20,0)');cx.fillStyle=gg;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
  cx.strokeStyle='rgba(255,230,170,'+(1-u)+')';cx.lineWidth=6*(1-u)+1;cx.beginPath();cx.arc(x,y,10+u*130,0,7);cx.stroke();
  for(let i=0;i<14;i++){const an=i*.449+hs(i+e.t0)*.4,d=(60+hs(i*3+e.t0)*90)*u;cx.fillStyle=i%3?'rgba(255,190,60,'+(1-u)+')':'rgba(70,50,40,'+(1-u)+')';cx.beginPath();cx.arc(x+Math.cos(an)*d,y+Math.sin(an)*d+u*u*60,4*(1-u)+1.5,0,7);cx.fill()}
  for(let i=0;i<5;i++){cx.fillStyle='rgba(60,50,50,'+.5*(1-u)+')';cx.beginPath();cx.arc(x+(i-2)*16,y-u*50-i*3,10+u*16,0,7);cx.fill()}
  if(u<.5){cx.globalAlpha=1-u*2;cx.font=(46+u*60)+'px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('💥',x,y)}},
 block(e,a,P){const u=a/e.dur,r=42+u*18;cx.globalAlpha=1-u;cx.strokeStyle='#8fe8ff';cx.lineWidth=5;cx.fillStyle='rgba(120,220,255,.22)';cx.beginPath();cx.arc(P.x,P.y+4,r,0,7);cx.fill();cx.stroke();
  cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(P.x,P.y+4,r-8,-2.4,-1.2);cx.stroke();cx.font='26px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('🛡️',P.x,P.y-r-8)},
 shield(e,a,P){const left=e.dur-a;if(left<40&&Math.floor(a/4)%2)return;const fade=Math.min(1,a/10),r=54+Math.sin(a*.15)*2,g=cx.createRadialGradient(P.x,P.y+4,r*.45,P.x,P.y+4,r);
  g.addColorStop(0,'rgba(120,210,255,.04)');g.addColorStop(1,'rgba(120,210,255,.32)');cx.globalAlpha=fade;cx.fillStyle=g;cx.beginPath();cx.arc(P.x,P.y+4,r,0,7);cx.fill();
  cx.lineWidth=3;cx.strokeStyle='rgba(90,190,255,.9)';cx.stroke();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2.5;cx.beginPath();cx.arc(P.x,P.y+4,r-7,a*.05,a*.05+1.1);cx.stroke()},
 shatter(e,a,P){const u=a/e.dur;for(let i=0;i<12;i++){const an=i*.52+hs(i+e.t0)*.4,sp=40+hs(i*5+e.t0)*70;cx.save();cx.translate(P.x+Math.cos(an)*sp*u,P.y+4+Math.sin(an)*sp*u+u*u*80);cx.rotate(an+u*4);cx.globalAlpha=1-u;cx.fillStyle='rgba(200,240,255,.9)';cx.strokeStyle='#9fd9f5';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-6,5);cx.lineTo(0,-8);cx.lineTo(6,5);cx.closePath();cx.fill();cx.stroke();cx.restore()}}
};
function vfxWorld(){
 drawPK();
 if(!VFX.length)return;
 const next=[];
 for(const e of VFX){
  const a=fr-e.t0;
  if(a<0){next.push(e);continue}
  if(a>=e.dur){
   if(e.k==='proj'){const n={k:e.pk,who:e.who,t0:fr,dur:FXDUR[e.pk]};vfxStart(n);next.push(n)}
   else if(e.k==='gelo'){SFX.play('shatter',e.who==='me'?.8:.4);next.push({k:'shatter',who:e.who,t0:fr,dur:FXDUR.shatter,at:vfxPos(e.who)})}
   continue}
  next.push(e);
  const P=(e.k==='shatter'&&e.at)||vfxPos(e.who);if(!P)continue;
  cx.save();cx.lineJoin='round';cx.lineCap='round';
  try{VF[e.k](e,a,P)}catch(er){}
  cx.restore()}
 VFX=next}
function vfxScreen(){
 if(vfxFl>0){cx.fillStyle='rgba('+vfxFlC+','+Math.min(1,vfxFl)+')';cx.fillRect(0,0,W,H);vfxFl=Math.max(0,vfxFl-.045)}
 const lv=k=>{let m=0;for(const e of VFX)if(e.who==='me'&&e.k===k){const a=fr-e.t0;if(a>=0&&a<e.dur)m=Math.max(m,Math.min(1,a/12,(e.dur-a)/20))}return m};
 [['gelo','190,235,255',.6],['inverter','170,90,255',.4],['lento','120,220,60',.35],['raio','255,230,80',.3]].forEach(([k,col,al])=>{const m=lv(k);if(m<=0)return;
  const gr=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba('+col+',0)');gr.addColorStop(1,'rgba('+col+','+al*m*(k==='inverter'?.7+.3*Math.sin(fr*.15):1)+')');cx.fillStyle=gr;cx.fillRect(0,0,W,H)})}

// ---- animações de coleta de itens ----
const PKD={coin:34,heart:60,bub:26,key:70,box:46,chest:70,stomp:24,pop:24};
function pickFx(k,x,y,col){SFX.play(k);PK.push({k,x,y,col,t0:fr,dur:PKD[k]||40});if(PK.length>40)PK.shift()}
const pkSparks=(x,y,u,n,r,col,sz,seed)=>{cx.fillStyle=col;for(let i=0;i<n;i++){const an=i*6.283/n+hs(i+seed)*.5,d=r*(.4+hs(i*3+seed)*.6)*Math.sqrt(u);cx.globalAlpha=1-u;cx.beginPath();cx.arc(x+Math.cos(an)*d,y+Math.sin(an)*d+u*u*18,sz*(1-u*.6),0,7);cx.fill()}cx.globalAlpha=1};
const pkRing=(x,y,r,col,w,al)=>{cx.globalAlpha=Math.max(0,al);cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke();cx.globalAlpha=1};
const pkLbl=(x,y,txt,col,al)=>{cx.globalAlpha=Math.max(0,al);cx.font='bold 18px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.textBaseline='alphabetic';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.65)';cx.fillStyle=col;cx.strokeText(txt,x,y);cx.fillText(txt,x,y);cx.globalAlpha=1};
const pkStar=(x,y,r,rot,col)=>{cx.fillStyle=col;cx.beginPath();for(let k=0;k<8;k++){const rr=k%2?r*.4:r,t=rot+k*Math.PI/4;cx.lineTo(x+Math.cos(t)*rr,y+Math.sin(t)*rr)}cx.closePath();cx.fill()};
const PKF={
 coin(e,a,u){pkRing(e.x,e.y,8+u*30,'#ffd23f',3*(1-u)+1,1-u);pkSparks(e.x,e.y,u,7,34,'#fff3a0',3,e.t0);pkLbl(e.x,e.y-14-u*34,'+1','#ffd23f',1-u*u)},
 heart(e,a,u){pkRing(e.x,e.y,10+u*46,'#ff6b8a',4*(1-u)+1,1-u);cx.font='20px sans-serif';cx.textAlign='center';cx.textBaseline='middle';
  for(let i=0;i<5;i++){const v=Math.min(1,u*1.1);cx.globalAlpha=1-u;cx.fillText('❤️',e.x+(i-2)*14+Math.sin(a*.15+i)*4,e.y-v*(30+i*8))}cx.globalAlpha=1;pkLbl(e.x,e.y-52-u*20,'+1 ❤️','#ff9fb3',1-u*u)},
 bub(e,a,u){pkRing(e.x,e.y,8+u*26,'#bfeaff',2.5,1-u);for(let i=0;i<5;i++){cx.globalAlpha=1-u;cx.strokeStyle='#fff';cx.lineWidth=1.8;cx.beginPath();cx.arc(e.x+(i-2)*9,e.y-u*40-i*5,3+i%3,0,7);cx.stroke()}cx.globalAlpha=1},
 key(e,a,u){const c=e.col||'#ffd23f';pkRing(e.x,e.y,10+u*60,c,4*(1-u)+1,1-u);pkRing(e.x,e.y,4+u*36,'#fff',2,1-u);
  for(let i=0;i<8;i++)pkStar(e.x+Math.cos(i*.785)*(20+u*50),e.y+Math.sin(i*.785)*(20+u*50),5*(1-u)+1,a*.2+i,'rgba(255,240,150,'+(1-u)+')');
  cx.save();cx.globalAlpha=1-u*u;cx.translate(e.x,e.y-u*55);cx.rotate(Math.sin(a*.25)*.5);cx.scale(1+u*.4,1+u*.4);cx.font='34px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('🗝️',0,0);cx.restore();
  pkLbl(e.x,e.y-72-u*10,'CHAVE!',c,(1-u)*2)},
 box(e,a,u){for(let i=0;i<10;i++){const an=i*.628;cx.globalAlpha=(1-u)*.8;cx.strokeStyle='#ffe066';cx.lineWidth=3;cx.beginPath();cx.moveTo(e.x+Math.cos(an)*(10+u*20),e.y+Math.sin(an)*(10+u*20));cx.lineTo(e.x+Math.cos(an)*(24+u*50),e.y+Math.sin(an)*(24+u*50));cx.stroke()}
  cx.globalAlpha=1;const cc=['#ff6b6b','#4fd1c5','#ffd23f','#b06cff'];
  for(let i=0;i<12;i++){const an=i*.52+hs(i+e.t0),d=(30+hs(i*3+e.t0)*40)*Math.sqrt(u);cx.save();cx.translate(e.x+Math.cos(an)*d,e.y+Math.sin(an)*d+u*u*30);cx.rotate(a*.3+i);cx.globalAlpha=1-u;cx.fillStyle=cc[i%4];cx.fillRect(-3,-2,6,4);cx.restore()}
  cx.globalAlpha=1-u*u;cx.font='28px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('❓',e.x,e.y-u*40);cx.globalAlpha=1},
 chest(e,a,u){const gg=cx.createRadialGradient(e.x,e.y-10,4,e.x,e.y-10,70);gg.addColorStop(0,'rgba(255,230,120,'+.8*(1-u)+')');gg.addColorStop(1,'rgba(255,200,60,0)');cx.fillStyle=gg;cx.fillRect(e.x-70,e.y-80,140,140);
  for(let i=0;i<9;i++){const an=-1.57+(i-4)*.28,sp=70+hs(i+e.t0)*60,t=u*1.4;cx.globalAlpha=Math.max(0,1-u);cx.fillStyle='#ffd23f';cx.strokeStyle='#8a5a00';cx.lineWidth=1.5;cx.beginPath();cx.arc(e.x+Math.cos(an)*sp*t,e.y-10+Math.sin(an)*sp*t+120*t*t,5,0,7);cx.fill();cx.stroke()}
  cx.globalAlpha=1;pkSparks(e.x,e.y-10,u,10,60,'#fff7b0',3,e.t0+5)},
 stomp(e,a,u){pkSparks(e.x,e.y,u,8,36,'#e8e0d0',4,e.t0);pkLbl(e.x,e.y-10-u*26,'+1','#ffd23f',1-u)},
 pop(e,a,u){pkRing(e.x,e.y,6+u*24,'#fff',3,1-u);pkSparks(e.x,e.y,u,6,28,'#ffd23f',3,e.t0)}
};
function drawPK(){
 if(!PK.length)return;
 PK=PK.filter(e=>fr-e.t0<e.dur);
 for(const e of PK){const a=Math.max(0,fr-e.t0);cx.save();cx.lineJoin='round';cx.lineCap='round';try{PKF[e.k](e,a,a/e.dur)}catch(er){}cx.restore()}}
function applyAtk(k,from,src){
 if(st!=='play')return;
 if(pw.sh>0){vfxHit('block','me');tm='🛡️ Seu escudo bloqueou o ataque de '+from+'!';tt=160;return}
 bump('h');vfxHit(k,'me',k==='raio'?null:src);if(k==='gelo')frzUntil=fr+150;else if(k==='inverter')invUntil=fr+300;else if(k==='lento')slowUntil=fr+330;
 else if(k==='bomba'){R.parts.forEach(q=>Body.setVelocity(q,{x:-5,y:-13}));ground=-99;lastJ=fr}
 else if(k==='raio'){slowUntil=fr+240;frzUntil=fr+60}
 tm=ICON[k]+' '+from+' usou '+INAME[k]+' em você!';tt=170;slowT=0}
const ATK_RANGE=380,ATK_RANGE_Y=200,ATK_FAIL_CD=45,ATK_MAX=.9,ATK_MIN=.35;let atkFailUntil=0; // alcance do poder: horizontal, vertical e espera (frames) após tentar de longe
function useItem(){
 if(raceSt!=='go'||!held||st!=='play'||frzUntil>fr||!R)return;
 if(held==='turbo'||held==='escudo'){if(held==='turbo'){pw.sp=240;SFX.play('turbo');tm='🚀 TURBO por 4s!'}else{pw.sh=360;SFX.play('shield');tm='🛡️ Escudo por 6s!';if(!trainMode)pres({sh:{i:++shN,r:raceId}})}tt=130;held='';updHud();return}
 if(fr<atkFailUntil)return;
 const mx=R.t.position.x,my=R.t.position.y,near=[];
 peersNow().forEach(p=>{const q=p.presence;if(p.isMe||!q||q.r!==raceId||!Array.isArray(q.p)||typeof q.p[13]!=='number')return;if(q.fin&&q.fin.r===raceId&&q.fin.t>0)return;
  const dx=Math.abs(q.p[13]-mx),dy=Math.abs((typeof q.p[14]==='number'?q.p[14]:my)-my);
  if(dx>ATK_RANGE||dy>ATK_RANGE_Y)return;near.push({peer:p.peer,d:Math.hypot(dx,dy*1.6),dx,dy,nm:cleanNm(q.nm)})});
 if(!near.length){atkFailUntil=fr+ATK_FAIL_CD;tm='🎯 Longe demais! Chegue perto de um rival para usar o poder.';tt=120;return}
 near.sort((a,b)=>a.d-b.d);const tg=near[0],to=tg.peer,nm=tg.nm,blocked=(shUntil[String(to)]||0)>fr;
 const ch=Math.max(ATK_MIN,Math.min(ATK_MAX,ATK_MAX-(ATK_MAX-ATK_MIN)*.7*(tg.dx/ATK_RANGE)-(ATK_MAX-ATK_MIN)*.3*(tg.dy/ATK_RANGE_Y)));
 if(Math.random()>ch){SFX.play('cast');tm='💨 Errou '+nm+'! ('+Math.round(ch*100)+'% de chance)';tt=130;held='';updHud();return}
 pres({atk:{i:++atkN,k:held,to,r:raceId,f:pname,b:blocked?1:0}});if(!blocked){bump('u');kills++}updHud();
 SFX.play('cast');vfxHit(held,to,'me');
 tm=blocked?'🛡️ '+nm+' bloqueou seu '+INAME[held]+'!':ICON[held]+' '+INAME[held]+' acertou '+nm+'!';tt=140;held=''}
addEventListener('keydown',e=>{if(e.code==='KeyF'||e.code==='KeyQ'){if(!document.getElementById('menu').hidden||!rcEl.hidden||paused)return;e.preventDefault();useItem()}});
document.getElementById('bp').addEventListener('pointerdown',e=>{e.preventDefault();useItem()});

// ---- atalhos: portais em plataformas altas e canhões turbo ----
let ports=[],pads=[],portCd=0,padCd=0;
function spawnShortcuts(n){ports=[];pads=[];const L=LV[n];if(!L)return;const P=L.p,N=P.length;
 const mk=(x,y,w,h)=>{const b=Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Composite.add(world,b)};
 [1,Math.floor(N*.35),Math.floor(N*.6)].forEach((i,k)=>{const q=P[i];if(!q||q[2]<330||ports.some(o=>o.i===i))return;const e=Math.min(i+3+k,N-1),t=P[e];if(!t||e<=i+1)return;
  const lx=q[0]+q[2]-100,ly=q[1]-110;mk(lx,ly,80,22);ports.push({i,x:lx+40,y:ly-40,ex:t[0]+26,ey:t[1]-70})});
 P.forEach(([x,y,w],i)=>{if(i>0&&i<N-1&&w>=250&&i%2===0&&!ports.some(o=>o.i===i))pads.push({x:x+w-70,y})})}
const _ld=load;load=function(n){_ld(n);treeways=[];warps=[];if(raceSt==='count'||raceSt==='go'){spawnPaths(n);spawnCaves(n);spawnTreeways(n);spawnPoolWarp(n)}};
let routes=[],treeways=[],warps=[];
function spawnPaths(n){routes=[];pads=[];ports=[];const L=LV[n];if(!L)return;const P=L.p,N=P.length;
 const mk=(x,y,w)=>{const b=Bodies.rectangle(x+w/2,y+11,w,22,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Composite.add(world,b);return b};
 [1,Math.floor(N*.35),Math.floor(N*.6)].forEach((i,k)=>{const q=P[i];if(!q||q[2]<330||routes.some(r=>r.i===i))return;const e=Math.min(i+3+k,N-1),t=P[e];if(!t||e<=i+1)return;
  const gy=q[1],lx=q[0]+q[2]-100,x0=lx+175,x1=t[0]-120,top=Math.min(gy,t[1])-230;if(x1-x0<380)return;
  const steps=Math.max(3,Math.round((x1-x0)/190)),sw=(x1-x0)/steps,bs=[mk(lx,gy-110,80)];
  for(let j=0;j<=steps;j++){const rise=gy-150-45*j,fall=t[1]-110-45*(steps-j);let y=Math.max(top,Math.max(rise,fall));if(j>0&&j<steps&&j%2)y-=16;bs.push(mk(x0+j*sw,y,100))}
  routes.push({i,x:lx+40,y:gy-190,x0:lx,x1:t[0],bs})});
 P.forEach(([x,y,w],i)=>{if(i>0&&i<N-1&&w>=250&&i%2===0&&!routes.some(o=>o.i===i))pads.push({x:x+w-70,y})})}
let caves=[];
function spawnCaves(n){caves=[];const L=LV[n];if(!L||n===100)return;const P=L.p,N=P.length;
 const bad=(x0,x1)=>['lv','wt','hl','lg'].some(k=>(L[k]||[]).some(e=>e[0]<x1+60&&e[0]+(e[2]||0)>x0-60));
 const mk=(x,y,w,h)=>{const b=Bodies.rectangle(x+w/2,y+h/2,w,h,{isStatic:true,friction:.8});b.label='rock';b.plugin={};Composite.add(world,b)};
 [Math.max(2,Math.floor(N*.22)),Math.floor(N*.72)].forEach(i=>{const q=P[i],e=Math.min(i+3,N-1),t=P[e];if(!q||!t||e<i+2||!P.slice(i,e+1).every(p=>p[1]===400))return;
  const x0=q[0]+q[2],x1=t[0],pe=P[e-1],gs=pe[0]+pe[2];if(x1-x0<700||caves.some(c=>x0<c.x1&&x1>c.x0)||bad(x0,x1+90))return;
  const wx=x0+(x1-x0)*.4,ww=Math.min(420,(x1-x0)*.4);
  mk(x0-24,600,24,200);mk(x0-24,800,x1-x0+118,30);mk(x1+70,600,24,200);
  const wb=Bodies.rectangle(wx+ww/2,725,ww,150,{isStatic:true,isSensor:true});wb.label='wt';Composite.add(world,wb);pools.push({x:wx,y:650,w:ww,h:150});
  for(let bx=wx+70;bx<wx+ww;bx+=140){const b=Bodies.circle(bx,740,14,{isStatic:true,isSensor:true});b.label='bub';b.plugin={got:0};Composite.add(world,b)}
  const key=n+':cv'+i,ch=Bodies.rectangle(x0+(wx-x0)*.55,784,40,32,{isStatic:true,isSensor:true});ch.label='chest';ch.plugin={open:cdone.has(key)?1:0,key,tr:1};Composite.add(world,ch);
  const px=gs+(x1-gs)/2;pads.push({x:px,y:800,vx:3,vy:-17});
  caves.push({x0,x1:x1+70,wx,ww,px,cx:x0+(wx-x0)*.55});routes.push({x:x0-45,y:330,t:'CAVERNA ⬇'},{x:px,y:700,t:'SAÍDA ⬆'})})}
function shortTick(now){if(!R||st!=='play')return;const t=R.t.position;
 if(portCd<=now)for(const o of ports)if(Math.hypot(t.x-o.x,t.y-o.y)<34){const dx=o.ex-t.x,dy=o.ey-t.y;R.parts.forEach(q=>{Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy});Body.setVelocity(q,{x:0,y:0})});portCd=now+1200;ground=-99;tm='🌀 ATALHO! Você pulou para frente!';tt=150;break}
 if(padCd<=now)for(const o of pads)if(Math.abs(t.x-o.x)<30&&t.y>o.y-95&&t.y<o.y-8&&fr-ground<6){R.parts.forEach(q=>Body.setVelocity(q,{x:o.vx||11,y:o.vy||-12}));ground=-99;lastJ=fr;padCd=now+800;SFX.play('cannon');tm=o.vy?'⬆ Saindo da caverna! Segure →':'🚀 Canhão turbo!';tt=70;break}}
function drawShort(ink){const now=performance.now();drawStall(ink);
 caves.forEach(c=>{const g=cx.createLinearGradient(0,600,0,800);g.addColorStop(0,'rgba(20,10,14,.78)');g.addColorStop(1,'rgba(45,28,30,.55)');cx.fillStyle=g;cx.fillRect(c.x0,600,c.x1-c.x0,200)});
 routes.forEach(o=>{cx.save();cx.translate(o.x,o.y+Math.sin(now*.006)*3);cx.fillStyle='#ffd23f';cx.strokeStyle=ink;cx.lineWidth=3;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-44,-14,88,28,8);cx.fill();cx.stroke();cx.fillStyle='#2a1511';cx.font='bold 14px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillText(o.t||'ATALHO ➜',0,5);cx.restore()});
 if(aimT&&sling&&ammo>0&&raceSt==='go'&&!aimT.plugin.dead){const p=aimT.position,r=22+Math.sin(now*.01)*3;cx.save();cx.strokeStyle='#ff4f4f';cx.lineWidth=3;cx.beginPath();cx.arc(p.x,p.y,r,0,7);[[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,c])=>{cx.moveTo(p.x+a*(r-6),p.y+c*(r-6));cx.lineTo(p.x+a*(r+6),p.y+c*(r+6))});cx.stroke();cx.restore()}
 stones.forEach(s=>{cx.beginPath();cx.arc(s.x,s.y,4.5,0,7);cx.fillStyle='#8b8f99';cx.fill();cx.lineWidth=2;cx.strokeStyle=ink;cx.stroke()});
 pads.forEach(o=>{cx.save();cx.translate(o.x,o.y);cx.fillStyle='#2b3a55';cx.strokeStyle=ink;cx.lineWidth=2.5;cx.beginPath();(cx.roundRect||cx.rect).call(cx,-28,-8,56,8,3);cx.fill();cx.stroke();cx.fillStyle='#ffd23f';for(let k=0;k<3;k++){const a=(Math.floor(now/120)+k)%3;cx.globalAlpha=a===0?1:.45;cx.beginPath();cx.moveTo(-16+k*12,-7);cx.lineTo(-8+k*12,-4);cx.lineTo(-16+k*12,-1);cx.lineTo(-13+k*12,-4);cx.closePath();cx.fill()}cx.restore()});
 ports.forEach(o=>{const s=1+Math.sin(now*.006)*.06;[[o.x,o.y,'#b48cff','#6a3fd8'],[o.ex,o.ey,'#8fe3ff','#1f86a6']].forEach(([x,y,c1,c2],j)=>{cx.save();cx.translate(x,y);cx.scale(s,s);cx.fillStyle=c1;cx.globalAlpha=.3;cx.beginPath();cx.arc(0,0,40,0,7);cx.fill();cx.globalAlpha=1;cx.beginPath();cx.ellipse(0,0,20,34,0,0,7);cx.fillStyle=c2;cx.fill();cx.lineWidth=4;cx.strokeStyle=c1;cx.stroke();cx.rotate(now*.004);cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,9,0,4);cx.stroke();cx.restore();if(j===0){cx.save();cx.font='bold 12px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';cx.strokeText('ATALHO',x,y-48);cx.fillText('ATALHO',x,y-48);cx.restore()}})})}

// ---- loja da largada: baladeira e pedras (só contra bichos do mapa) ----
let sling=0,ammo=0,stones=[],lastShot=0,shotAt=-99,shotA=0;
const BICHO=['goomba','besouro','escorpiao','cobra','pinguim','lobo','caranguejo','morcego','vespa','bird','aranha','fish'];
function nearShop(){return !!R&&st==='play'&&raceSt==='go'&&Math.abs(R.t.position.x-212)<56&&R.t.position.y>300&&R.t.position.y<430}
petshop=function(){const box=document.getElementById('wo');box.innerHTML='';
 const H=t=>{const r=document.createElement('div');r.className='r';r.textContent=t;box.append(r)};
 H('🪙 Suas moedas: '+coins+(shopMsg?' — '+shopMsg:''));H('Munição: 🪨 '+ammo+'/20');
 const o=document.createElement('div');o.className='o';box.append(o);
 const B=(lab,pr,fn)=>{const b=document.createElement('button');b.textContent=lab+' • 🪙'+pr;b.onclick=()=>{if(coins<pr)shopMsg='Moedas insuficientes!';else{coins-=pr;sc();fn();shopMsg='Comprado!'}updHud();petshop()};o.append(b)};
 if(!sling)B('🪃 Baladeira (+3 pedras)',10,()=>{sling=1;ammo=Math.min(20,ammo+3)});else if(ammo<20)B('🪨 5 pedras',2,()=>{ammo=Math.min(20,ammo+5)});else H('Munição cheia!');
 H(sling?'Mira automática! Aperte X ou 🪨 quando houver um bicho por perto (alvo vermelho).':'Compre a baladeira para atirar.');H('Só acerta os bichos do mapa. Nunca acerta jogadores.')};
function killBicho(b){const p=b.plugin;if(p.walk){p.dead=fr;b.collisionFilter={category:0,mask:0,group:0}}else{p.dead=fr;Composite.remove(world,b)}coins++;bump('k');pickFx('pop',b.position.x,b.position.y);sc();updHud();tm='🎯 Acertou! +1 🪙';tt=70}
let aimT=null;const AIMR=340;
function findAim(){if(!R||!sling||ammo<=0){aimT=null;return}const h=R.h.position;let best=null,bd=AIMR;Composite.allBodies(world).forEach(b=>{if(b.label!=='hz'||!b.plugin||!BICHO.includes(b.plugin.k)||b.plugin.dead)return;const pl=b.plugin;pl.v={x:pl.lp?b.position.x-pl.lp.x:0,y:pl.lp?b.position.y-pl.lp.y:0};pl.lp={x:b.position.x,y:b.position.y};const d=Math.hypot(b.position.x-h.x,b.position.y-h.y);if(d<bd){bd=d;best=b}});aimT=best}
function shoot(){const now=performance.now();if(raceSt!=='go'||!sling||ammo<=0||st!=='play'||paused||now-lastShot<350||frzUntil>fr||!R)return;
 if(!aimT||aimT.plugin.dead){tm='🎯 Sem bichos por perto! Chegue mais perto.';tt=80;return}
 lastShot=now;ammo--;SFX.play('sling');const h=R.h.position,b=aimT,v=b.plugin.v||{x:0,y:0};let t=12,tx=b.position.x,ty=b.position.y;for(let k=0;k<3;k++){t=Math.max(8,Math.hypot(tx-h.x,ty-h.y)/10);tx=b.position.x+v.x*t;ty=b.position.y+v.y*t}
 const dx=tx-h.x,dy=ty-h.y;stones.push({x:h.x,y:h.y,vx:dx/t,vy:dy/t-.08*(t+1),l:0});shotAt=fr;shotA=Math.atan2(dy,dx);if(Math.abs(dx)>6)face=dx>0?1:-1}
function stoneTick(){document.getElementById('bs').style.display=nearShop()?'block':'none';document.getElementById('bf').style.display=sling?'':'none';findAim();
 if(!stones.length)return;const all=Composite.allBodies(world),sd=all.filter(b=>b.label==='solid'||b.label==='rock'||b.label==='tcrown'||b.label==='bridge'||b.label==='gate'),bz=all.filter(b=>b.label==='hz'&&b.plugin&&BICHO.includes(b.plugin.k)&&!b.plugin.dead);
 stones=stones.filter(s=>{s.vy+=.16;s.x+=s.vx;s.y+=s.vy;s.l++;if(s.l>140||s.y>1000)return false;if(Matter.Query.point(sd,{x:s.x,y:s.y}).length)return false;for(const b of bz){if(Math.hypot(b.position.x-s.x,b.position.y-s.y)<30){killBicho(b);return false}}return true})}
function drawStall(ink){
 const L=LV[lvl];if(!L)return;
 const X=205,Y=L.p[0][1],t=fr,near=nearShop();
 cx.save();cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle=ink;cx.lineWidth=2.5;
 const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
 // brilho
 let g=cx.createRadialGradient(X,Y-80,6,X,Y-80,120);g.addColorStop(0,'rgba(255,225,150,.42)');g.addColorStop(1,'rgba(255,225,150,0)');cx.fillStyle=g;cx.fillRect(X-130,Y-210,260,220);
 // tapete azul
 cx.fillStyle='#2a6f8f';cx.beginPath();cx.ellipse(X,Y-2,62,6,0,0,7);cx.fill();cx.stroke();
 // fundo de madeira
 cx.fillStyle='#8a5a48';cx.fillRect(X-52,Y-112,104,112);cx.strokeRect(X-52,Y-112,104,112);
 cx.strokeStyle='rgba(20,10,18,.28)';cx.lineWidth=1.5;cx.beginPath();for(let i=1;i<5;i++){cx.moveTo(X-52+i*20.8,Y-112);cx.lineTo(X-52+i*20.8,Y)}cx.stroke();
 cx.strokeStyle=ink;cx.lineWidth=2.5;
 // postes
 cx.fillStyle='#b9783f';[X-60,X+52].forEach(x=>{cx.fillRect(x,Y-132,8,132);cx.strokeRect(x,Y-132,8,132)});
 // alvo na parede
 [[17,'#fff'],[12,'#e04a4a'],[7,'#fff'],[3.5,'#e04a4a']].forEach(([r,c])=>{cx.fillStyle=c;cx.beginPath();cx.arc(X-24,Y-76,r,0,7);cx.fill();if(r===17)cx.stroke()});
 cx.strokeStyle='#fff3dc';cx.lineWidth=3;cx.beginPath();cx.moveTo(X-24,Y-76);cx.lineTo(X-14,Y-86);cx.stroke();cx.strokeStyle=ink;cx.lineWidth=2.5;
 // baladeira pendurada balançando
 cx.save();cx.translate(X+26,Y-102);cx.rotate(Math.sin(t*.05)*.1);cx.strokeStyle='#e8d8b8';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,10);cx.stroke();cx.textAlign='center';cx.font='28px sans-serif';cx.fillText('🪃',0,38);cx.restore();
 // balcão
 cx.fillStyle='#c98b4e';rr(X-58,Y-30,116,30,5);cx.fill();cx.stroke();
 cx.fillStyle='#4fc3e0';cx.fillRect(X-54,Y-14,108,4);
 cx.fillStyle='#e0a56a';rr(X-62,Y-37,124,9,3);cx.fill();cx.stroke();
 // pirâmide de pedras
 [[-44,-40],[-30,-40],[-16,-40],[-37,-49],[-23,-49],[-30,-58]].forEach(([dx,dy],k)=>{cx.fillStyle=k%2?'#9aa3ad':'#b8c0c8';cx.beginPath();cx.ellipse(X+dx,Y+dy,7.5,5.5,0,0,7);cx.fill();cx.stroke()});
 // sacola de pedras e escudo
 cx.textAlign='center';cx.font='19px sans-serif';cx.fillStyle='#fff';cx.fillText('🎒',X+12,Y-40);cx.fillText('🛡️',X+38,Y-40);
 // toldo azul-petróleo e creme
 const aw=21.5,ax=X-64.5;
 for(let i=0;i<6;i++){cx.fillStyle=i%2?'#fff3dc':'#2a8fa8';cx.beginPath();cx.moveTo(ax+i*aw,Y-146);cx.lineTo(ax+(i+1)*aw,Y-146);cx.lineTo(ax+(i+1)*aw,Y-124);cx.arc(ax+(i+.5)*aw,Y-124,aw/2,0,Math.PI,false);cx.closePath();cx.fill();cx.stroke()}
 cx.fillStyle='#1d5a73';rr(X-70,Y-154,140,11,4);cx.fill();cx.stroke();
 // placa
 cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.moveTo(X-32,Y-154);cx.lineTo(X-32,Y-170);cx.moveTo(X+32,Y-154);cx.lineTo(X+32,Y-170);cx.stroke();
 cx.fillStyle='#3a2438';rr(X-62,Y-196,124,28,9);cx.fill();cx.strokeStyle='#ffb02e';cx.lineWidth=3;cx.stroke();
 cx.font='900 13.5px "Trebuchet MS","Segoe UI",sans-serif';cx.lineWidth=4;cx.strokeStyle=ink;cx.strokeText('EQUIPAMENTOS',X,Y-177);cx.fillStyle='#ffd23f';cx.fillText('EQUIPAMENTOS',X,Y-177);
 // brilhos
 [[-66,-118,0],[68,-150,1.7],[60,-60,3.1]].forEach(([dx,dy,ph])=>{const a=.35+.65*Math.abs(Math.sin(t*.05+ph)),r=3+3*a;cx.fillStyle='rgba(255,246,190,'+a+')';cx.beginPath();cx.moveTo(X+dx,Y+dy-r*1.6);cx.lineTo(X+dx+r*.5,Y+dy-r*.5);cx.lineTo(X+dx+r*1.6,Y+dy);cx.lineTo(X+dx+r*.5,Y+dy+r*.5);cx.lineTo(X+dx,Y+dy+r*1.6);cx.lineTo(X+dx-r*.5,Y+dy+r*.5);cx.lineTo(X+dx-r*1.6,Y+dy);cx.lineTo(X+dx-r*.5,Y+dy-r*.5);cx.closePath();cx.fill()});
 // dica ao chegar perto
 if(near){const by=Y-232+Math.sin(t*.12)*3,tx=(typeof isTouch==='function'&&isTouch())?'🛒 Toque no botão':'🛒 Aperte B';cx.fillStyle='rgba(0,0,0,.7)';rr(X-66,by,132,24,10);cx.fill();cx.fillStyle='#fff';cx.font='bold 13px "Trebuchet MS",sans-serif';cx.fillText(tx,X,by+17)}
 cx.restore()}
addEventListener('keydown',e=>{if(!document.getElementById('menu').hidden||!rcEl.hidden)return;if(e.code==='KeyB'&&raceSt==='go'&&(nearShop()||pmode==='pet')){e.preventDefault();openP('pet')}else if(e.code==='KeyX'&&!paused){e.preventDefault();shoot()}});
document.getElementById('bs').addEventListener('click',()=>openP('pet'));
document.getElementById('bf').addEventListener('pointerdown',e=>{e.preventDefault();shoot()});

// ---- HUD da corrida (tela) ----
function raceHud(){
 if(raceSt!=='count'&&raceSt!=='go'||!R||!LV[lvl])return;
 const now=performance.now(),gx=LV[lvl].g[0],bw=Math.min(380,W-40),bx=(W-bw)/2,by=82,rota=lvl===101&&window.obraRota,fim=rota?rota.total:gx,ini=rota?0:60,pr=x=>bx+Math.max(0,Math.min(1,(x-ini)/(fim-ini)))*bw; // nos mapas de ida e volta, x vira distância percorrida
 cx.save();cx.lineCap='round';cx.lineJoin='round';
 cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=10;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx+bw,by);cx.stroke();
 cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=5;cx.stroke();
 cx.font='18px sans-serif';cx.textAlign='center';cx.fillText('🏁',bx+bw,by-8);
 const ent=[{me:1,x:rota?rota.dist(R.t.position.x,R.t.position.y):R.t.position.x,t:myFin,nm:pname}];
 peersNow().forEach(p=>{const q=p.presence;if(p.isMe||!q||q.r!==raceId||!Array.isArray(q.p)||typeof q.p[13]!=='number')return;const f=q.fin&&q.fin.r===raceId&&q.fin.t>0?q.fin.t:0;ent.push({me:0,x:f?fim:rota?rota.dist(q.p[13],q.p[14]):q.p[13],t:f,nm:cleanNm(q.nm)})});
 ent.forEach(e=>{if(e.t)e.x=fim});
 ent.filter(e=>!e.me).forEach(e=>{cx.beginPath();cx.arc(pr(e.x),by,6,0,7);cx.fillStyle='hsl('+hueOf(e.nm)+',80%,58%)';cx.fill();cx.lineWidth=2;cx.strokeStyle='#fff';cx.stroke()});
 const me=ent[0];cx.beginPath();cx.arc(pr(me.x),by,8.5,0,7);cx.fillStyle='#ffd23f';cx.fill();cx.lineWidth=3;cx.strokeStyle='#2a1511';cx.stroke();
 if(ent.length>1){const ord=ent.slice().sort((a,b)=>(a.t&&b.t)?a.t-b.t:a.t?-1:b.t?1:b.x-a.x),pos=ord.indexOf(me)+1;
  cx.font='bold 16px "Trebuchet MS",sans-serif';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';const tx='Posição: '+pos+'º de '+ent.length;cx.strokeText(tx,W/2,by+28);cx.fillText(tx,W/2,by+28)}
 // contagem / largada
 const rem=goAt-now;let big='',col='#fff';
 if(raceSt==='count'){big=rem>3000?'Preparar…':String(Math.ceil(rem/1000));if(rem>3000)col='#ffd23f'}
 else if(now-flagT<900){big='VAI!';col='#7CFC8A'}
 if(big){cx.font='800 '+(big.length>2?56:120)+'px "Trebuchet MS",sans-serif';cx.lineWidth=10;cx.strokeStyle='rgba(0,0,0,.55)';cx.fillStyle=col;cx.strokeText(big,W/2,H*.42);cx.fillText(big,W/2,H*.42)}
 // vencedor
 const s=standings();
 if(s.length){const w=s[0],tx=w.me?'🏆 Você chegou primeiro!':'🏆 '+w.nm+' chegou na bandeira!';
  cx.font='bold 24px "Trebuchet MS",sans-serif';cx.lineWidth=6;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#ffd23f';cx.strokeText(tx,W/2,H*.3);cx.fillText(tx,W/2,H*.3);
  if(endAt){const sec=Math.max(0,Math.ceil((endAt-now)/1000));cx.font='bold 15px "Trebuchet MS",sans-serif';cx.fillStyle='#fff';const t2=myFin?'Aguardando os outros… '+sec+'s':'A corrida acaba em '+sec+'s!';cx.lineWidth=4;cx.strokeText(t2,W/2,H*.3+28);cx.fillText(t2,W/2,H*.3+28)}}
 if(raceSt==='go'&&sling){cx.font='bold 17px "Trebuchet MS",sans-serif';cx.textAlign='left';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';cx.strokeText('🪃 🪨'+ammo,W/2+38,by+70);cx.fillText('🪃 🪨'+ammo,W/2+38,by+70)}
 // item guardado
 if(raceSt==='go'){cx.font='34px sans-serif';cx.textAlign='center';cx.fillStyle='rgba(0,0,0,.4)';cx.beginPath();(cx.roundRect||cx.rect).call(cx,W/2-30,by+40,60,46,12);cx.fill();cx.lineWidth=2.5;cx.strokeStyle=held?'#ffd23f':'rgba(255,255,255,.5)';cx.stroke();cx.fillStyle='#fff';cx.fillText(held?ICON[held]:'·',W/2,by+74);if(held){cx.font='bold 12px "Trebuchet MS",sans-serif';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.6)';cx.strokeText('F / 🎯',W/2,by+100);cx.fillText('F / 🎯',W/2,by+100)}}
 if(curEv&&raceSt==='go'){const sc=Math.max(0,Math.ceil((evEnd-now)/1000)),nm=curEv==='lua'?'🌙 Gravidade baixa':curEv==='pulo'?'🦘 Super pulo':windDir>0?'💨 Vento a favor':'💨 Ventania contra';cx.font='bold 17px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#8fe3ff';cx.strokeText('EVENTO: '+nm+' '+sc+'s',W/2,by+124);cx.fillText('EVENTO: '+nm+' '+sc+'s',W/2,by+124)}
 try{vfxScreen()}catch(e){}
 // efeitos sofridos
 if(frzUntil>fr){cx.fillStyle='rgba(140,210,255,.28)';cx.fillRect(0,0,W,H)}
 [[frzUntil,'🧊 CONGELADO!'],[invUntil,'🌀 Controles invertidos!'],[slowUntil,'🐌 Lento!']].filter(e=>e[0]>fr).forEach((e,i)=>{cx.font='bold 22px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';cx.strokeText(e[1],W/2,H*.62+i*30);cx.fillText(e[1],W/2,H*.62+i*30)});
 cx.restore()}


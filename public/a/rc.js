// Corrida RC: modalidade 3D isolada (não toca na física nem nos mapas do jogo 2D)
(()=>{
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const LARG=9,MURO=21,VOLTAS=3;
let pausado,R3,cena,cam,ov,hud,mapa,P,N,cars,me,cajus,obst,poeira,fase,t,tempo,dono,carro0,controle,au,antes,id=0;
const K={};

const el=(css,txt='',pai=ov,tag='div')=>{const e=document.createElement(tag);e.style.cssText=css;e.textContent=txt;pai.appendChild(e);return e};
const mat=c=>new THREE.MeshLambertMaterial({color:c});
function m(geo,cor,x=0,y=0,z=0,pai=cena){const o=new THREE.Mesh(geo,mat(cor));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;pai.add(o);return o}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cil=(a,b,h,s=10)=>new THREE.CylinderGeometry(a,b,h,s);
function placa(txt,fundo,w,h){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle=fundo;g.fillRect(0,0,256,128);g.fillStyle='#fff6df';g.font='bold 34px Trebuchet MS';g.textAlign='center';txt.split('|').forEach((s,i)=>g.fillText(s,128,55+i*42));return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:2}))}

const pos=(i,off=0)=>{i=((Math.round(i)%N)+N)%N;const p=P[i];return V3(p.x+p.nx*off,0,p.z+p.nz*off)};
const rumo=i=>{const p=P[((i%N)+N)%N];return Math.atan2(-p.nz,p.nx)};
function pista(){
  const curva=new THREE.CatmullRomCurve3([[0,0],[0,90],[35,140],[100,135],[120,85],[85,45],[115,0],[170,-35],[150,-100],[80,-110],[55,-65],[20,-95]].map(([x,z])=>V3(x,0,z)),true);
  N=600;P=[];for(let i=0;i<N;i++){const a=curva.getPointAt(i/N),d=curva.getTangentAt(i/N);P.push({x:a.x,z:a.z,nx:d.z,nz:-d.x})}
  const fita=(a,b,y,cor,de=0,ate=N)=>{const v=[],ix=[];for(let i=de;i<=ate;i++){for(const o of[a,b]){const q=pos(i,o);v.push(q.x,y,q.z)}const k=(i-de)*2;if(i<ate)ix.push(k,k+1,k+2,k+1,k+3,k+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:cor,side:2}));o.receiveShadow=true;cena.add(o)};
  fita(-LARG,LARG,.05,0x6d5a5e);fita(-LARG,LARG,.08,0xb07a47,210,330);// trecho de terra
  fita(-LARG-.8,-LARG,.1,0xf4e3c1);fita(LARG,LARG+.8,.1,0xf4e3c1);
  for(let i=0;i<N;i+=12)fita(-.25,.25,.11,0xffc93c,i,i+5);
}
function cenario(){
  let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const longe=(x,z,d)=>P.every(p=>(p.x-x)**2+(p.z-z)**2>d*d);
  const chao=m(new THREE.PlaneGeometry(900,900),0xd99a5b,60,0,0);chao.rotation.x=-Math.PI/2;
  for(let n=0;n<330;n++){const x=rnd()*440-160,z=rnd()*420-200;
    if(n<60){if(!longe(x,z,42))continue;let r=8+rnd()*12,y=0;for(let k=0;k<3;k++){const h=7+rnd()*9;m(cil(r*.75,r,h,7),[0xb5552f,0xcf6d3a,0xe08a4b][k],x,y+h/2,z);y+=h;r*=.72}}
    else if(longe(x,z,LARG+5)){const h=2+rnd()*3;m(cil(.45,.55,h),0x3f8a5a,x,h/2,z);m(box(2,.45,.45),0x3f8a5a,x,h*.6,z);m(cil(.3,.3,1.3),0x3f8a5a,x+.9,h*.6+.6,z)}}
  // vila, posto, moinhos e outdoors ao lado da pista
  const lado=(i,off,f)=>{const g=new THREE.Group();g.position.copy(pos(i,off));g.rotation.y=rumo(i);cena.add(g);f(g)};
  [[35,-20,'ARMAZÉM',0x9c5b45],[52,20,'SALOON',0x5f7f86],[68,-20,'HOTEL',0xc99a4a],[82,20,'BANCO',0x8a6a8f]].forEach(([i,o,n,c])=>lado(i,o,g=>{m(box(8,7,9),c,0,3.5,0,g);m(box(8.6,2,9.6),0x5a3425,0,8,0,g);const p=placa(n,'#5a3425',7,2.6);p.position.set(o>0?-4.2:4.2,6,0);p.rotation.y=o>0?-Math.PI/2:Math.PI/2;g.add(p)}));
  lado(150,19,g=>{m(box(9,.7,12),0xd8d0c0,0,6,0,g);for(const z of[-4,4]){m(cil(.3,.3,6),0x777777,0,3,z,g);m(box(1.2,2.4,.8),0xb8392e,-2,1.2,z,g)}});
  for(const[i,o]of[[120,26],[400,-28]])lado(i,o,g=>{m(cil(.3,1.6,16,4),0x6b4a35,0,8,0,g);for(let k=0;k<8;k++){const p=m(box(.3,4.5,1),0xe9e1d0,0,0,0,g);p.position.set(Math.sin(k*.785)*2.4,16+Math.cos(k*.785)*2.4,1);p.rotation.z=-k*.785}});
  for(const[i,tx]of[[20,'SUCO DE CAJU|bem gelado'],[260,'CAMBALEIO|corrida RC'],[470,'ÚLTIMO POSTO|a 2 km']])lado(i,17,g=>{for(const x of[-4,4])m(cil(.25,.25,6),0x6b4a35,x,3,0,g);const p=placa(tx,'#1f6f78',12,6);p.position.y=8;p.rotation.y=Math.PI;g.add(p)});
  // túnel de rocha
  for(let i=352;i<=384;i+=4)lado(i,0,g=>{for(const x of[-13,13])m(box(5,10,7),i%8?0xa84c2c:0xbd5e35,x,5,0,g);m(box(31,3,7),0xb5552f,0,11.5,0,g)});
  lado(0,0,g=>{for(const x of[-10,10])m(cil(.4,.4,9),0x333333,x,4.5,0,g);const p=placa('LARGADA','#b8392e',20,3);p.position.y=8;p.rotation.y=Math.PI;g.add(p);for(let a=0;a<18;a++)for(let b=0;b<2;b++)m(box(1,.05,1),(a+b)%2?0x222222:0xffffff,a-8.5,.15,b,g)});
  for(const i of[180,430])lado(i,0,g=>{const r=m(box(LARG*1.4,.5,6),0x8b5a32,0,.8,0,g);r.rotation.x=-.25});
}
function carro(cor){const g=new THREE.Group(),corpo=new THREE.Group();g.add(corpo);
  m(box(1.7,.5,3),cor,0,.9,0,corpo);m(box(1.2,.6,1.2),cor,0,1.4,-.3,corpo);m(box(1,.35,.1),0xbfe6ff,0,1.5,.35,corpo);m(box(2,.15,.6),0x222222,0,1.6,-1.6,corpo);
  m(cil(.04,.04,1.8),0x222222,.6,2.3,-1,corpo);m(new THREE.SphereGeometry(.14),0xff3b30,.6,3.2,-1,corpo);
  const rodas=[];for(const[x,z]of[[-1.1,1.1],[1.1,1.1],[-1.1,-1.1],[1.1,-1.1]]){const eixo=new THREE.Group();eixo.position.set(x,.55,z);const r=m(cil(.55,.55,.5,12),0x262223,0,0,0,eixo);r.rotation.z=Math.PI/2;m(box(.52,.7,.15),0xe9e1d0,0,0,0,eixo);g.add(eixo);rodas.push(eixo)}
  cena.add(g);return{g,corpo,rodas}}
function boneco(){const g=new THREE.Group(),o=typeof outfit==='object'?outfit:{};const c=(v,d)=>new THREE.Color(v||d);
  for(const x of[-.35,.35])m(box(.5,1.3,.5),c(o.pants,'#1f86a6'),x,.65,0,g);m(box(1.4,1.4,.8),c(o.shirt,'#f6fafa'),0,2,0,g);m(new THREE.SphereGeometry(.7,14,12),0xf0bd8f,0,3.3,0,g);m(new THREE.SphereGeometry(.73,14,8,0,6.3,0,1.3),c(o.hairc,'#2a1a12'),0,3.35,0,g);
  cena.add(g);return g}

function novo(){
  cena=new THREE.Scene();cena.background=new THREE.Color(0xf2b98a);cena.fog=new THREE.Fog(0xf2b98a,120,420);
  cena.add(new THREE.HemisphereLight(0xbfd4ff,0x9a5a35,.7));const sol=new THREE.DirectionalLight(0xffd9a0,.9);sol.position.set(-60,90,30);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:250});cena.add(sol,sol.target);cena.userData.sol=sol;
  pista();cenario();
  cars=[['Você',0xe0334c,48],['Faísca',0x2f8fd0,44],['Poeira',0xf2a51f,46],['Trovão',0x7a4fd8,47]].map(([nome,cor,max],k)=>{const i=N-6-k*4,off=k%2?4:-4,q=pos(i,off);return{...carro(cor),nome,cor,max,x:q.x,z:q.z,y:0,vy:0,h:rumo(i),vx:0,vz:0,i,total:i-N,off,base:off,boost:0,carga:0,fim:0}});
  me=cars[0];
  cajus=[];for(let i=40;i<N;i+=45){const q=pos(i,Math.sin(i)*5);const o=m(new THREE.SphereGeometry(.7,10,8),0xffb000,q.x,1.2,q.z);m(new THREE.TorusGeometry(.3,.18,6,10),0x7a4a22,0,.75,0,o);cajus.push({o,volta:0})}
  obst=[[95,-4],[165,3],[240,-3],[300,4],[335,-5],[455,2],[540,-4]].map(([i,off])=>{const q=pos(i,off);m(cil(.9,.9,1.8),0x8b4a2b,q.x,.9,q.z);return{x:q.x,z:q.z,i,off}});
  poeira=Array.from({length:90},()=>{const o=m(new THREE.SphereGeometry(.35,5,4),0xe8c090,0,-9,0);o.material.transparent=true;o.castShadow=false;return{o,v:0}});
  // área de preparação: o boneco caminha até o carrinho
  carro0=pos(me.i,me.off);dono=boneco();dono.position.copy(pos(me.i-14,-6));
  me.g.position.copy(carro0);me.g.rotation.y=me.h;controle=m(box(.9,.5,.3),0x222222,0,-9,0);
  fase='prep';t=0;tempo=0;antes=performance.now();
}

function guiar(c){ // IA: mira à frente, muda de faixa para desviar e ultrapassar
  let faixa=c.base;
  for(const o of obst){const d=(o.i-c.i+N)%N;if(d<30&&Math.abs(o.off-faixa)<3.5)faixa=o.off>0?o.off-6:o.off+6}
  for(const r of cars)if(r!==c){const d=r.total-c.total;if(d>0&&d<10&&Math.abs(r.off-faixa)<3)faixa=r.off>0?r.off-5:r.off+5}
  const q=pos(c.i+16,cl(faixa,-7,7));let a=Math.atan2(q.x-c.x,q.z-c.z)-c.h;a=Math.atan2(Math.sin(a),Math.cos(a));
  return{ac:Math.abs(a)>.6&&Math.hypot(c.vx,c.vz)>28?0:1,dir:cl(a*3,-1,1),drift:0}}
function fisica(c,e,dt){
  let fx=Math.sin(c.h),fz=Math.cos(c.h),v=c.vx*fx+c.vz*fz,lat=c.vx*fz-c.vz*fx;
  const chao=c.y<=.01,fora=Math.abs(c.off)>LARG+.8,max=(c.boost>0?c.max*1.35:c.max)*(fora?.55:1);
  if(chao){v+=(e.ac>0?30:e.ac<0?(v>0?-55:-16):-v*.6)*dt;if(c.boost>0)v+=35*dt;v=cl(v,-14,Math.max(max,v-40*dt));
    c.h+=e.dir*cl(v/14,-1,1)*(e.drift?2.5:1.8)*dt;lat*=Math.exp(-(e.drift?2.2:9)*dt)}
  if(e.drift&&chao&&e.dir&&v>20)c.carga=Math.min(1,c.carga+dt*.7);else if(!e.drift){if(c.carga>.35)c.boost=c.carga*1.6;c.carga=0}
  c.boost-=dt;c.vx=fx*v+fz*lat;c.vz=fz*v-fx*lat;c.x+=c.vx*dt;c.z+=c.vz*dt;
  // progresso: só procura perto do ponto anterior, então não dá para cortar caminho
  let melhor=c.i,dm=1e9;for(let k=-15;k<=15;k++){const j=(c.i+k+N)%N,d=(P[j].x-c.x)**2+(P[j].z-c.z)**2;if(d<dm){dm=d;melhor=j}}
  let passo=melhor-c.i;if(passo>N/2)passo-=N;if(passo<-N/2)passo+=N;c.total+=passo;c.i=melhor;
  const p=P[c.i];c.off=(c.x-p.x)*p.nx+(c.z-p.z)*p.nz;
  if(Math.abs(c.off)>(c.i>345&&c.i<390?10:MURO)){const lim=c.i>345&&c.i<390?10:MURO,s=c.off-Math.sign(c.off)*lim;c.x-=p.nx*s;c.z-=p.nz*s;c.vx*=.95;c.vz*=.95}
  if(chao&&v>25&&[180,430].some(r=>Math.abs(c.i-r)<3)&&Math.abs(c.off)<7)c.vy=v*.3;
  c.vy-=35*dt;c.y+=c.vy*dt;if(c.y<0){if(c.vy<-6)c.mola=.35;c.y=0;c.vy=0}
  for(const o of obst){const dx=c.x-o.x,dz=c.z-o.z,d=Math.hypot(dx,dz);if(d<2.2&&c.y<1.5){c.x=o.x+dx/d*2.2;c.z=o.z+dz/d*2.2;c.vx*=.6;c.vz*=.6}}
  for(const r of cars)if(r!==c){const dx=c.x-r.x,dz=c.z-r.z,d=Math.hypot(dx,dz)||1;if(d<2.8&&Math.abs(c.y-r.y)<1.5){const s=(2.8-d)/2;c.x+=dx/d*s;c.z+=dz/d*s;r.x-=dx/d*s;r.z-=dz/d*s;c.vx+=dx/d*2;c.vz+=dz/d*2}}
  c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.h;c.mola=(c.mola||0)*Math.exp(-6*dt);
  c.corpo.position.y=-c.mola+(chao&&fora?Math.random()*.12:0);c.corpo.rotation.z=cl(lat*.015,-.2,.2);
  c.rodas.forEach((r,k)=>{r.rotation.order='YXZ';r.rotation.x+=v*dt*1.8;r.rotation.y=k<2?e.dir*.45:0});
  if(chao&&(fora||e.drift||c.i>210&&c.i<330)&&Math.abs(v)>15){const f=poeira.find(f=>f.v<=0);if(f){f.v=1;f.o.position.set(c.x-fx*2,.4,c.z-fz*2)}}
}
const ordem=()=>[...cars].sort((a,b)=>(a.fim||1e9)-(b.fim||1e9)||b.total-a.total);
const fmt=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}.${s*10%10|0}`;

function passo(dt){
  t+=dt;const f=V3(Math.sin(me.h),0,Math.cos(me.h));let alvo,olho,k=4;
  if(fase==='prep'){
    const d=carro0.clone().sub(dono.position),perto=d.length()<4;
    const ax=(K.ArrowUp||K.KeyW?1:0),gx=(K.ArrowLeft||K.KeyA?1:0)-(K.ArrowRight||K.KeyD?1:0);
    dono.rotation.y+=gx*3*dt;if(ax){dono.position.add(V3(Math.sin(dono.rotation.y),0,Math.cos(dono.rotation.y)).multiplyScalar(9*dt));dono.position.y=Math.abs(Math.sin(t*10))*.2}
    if(t<dt*2){dono.rotation.y=Math.atan2(d.x,d.z)}
    hud.msg.textContent=perto?'Aperte E para pegar o controle':'Ande até o carrinho vermelho (setas ou WASD)';
    if(perto&&K.KeyE){fase='pega';t=0;hud.msg.textContent='';controle.position.copy(me.g.position).y=2}
    const df=V3(Math.sin(dono.rotation.y),0,Math.cos(dono.rotation.y));olho=dono.position.clone().addScaledVector(df,-11).setY(7);alvo=dono.position.clone().setY(2);
  }else if(fase==='pega'){ // levanta o carrinho, pega o controle e põe o carrinho no chão
    me.g.position.copy(carro0).y=Math.sin(Math.min(1,t/2)*Math.PI)*3;
    controle.position.copy(dono.position).add(V3(0,2.1,0)).addScaledVector(V3(Math.sin(dono.rotation.y),0,Math.cos(dono.rotation.y)),.8);controle.rotation.y=dono.rotation.y;
    olho=carro0.clone().addScaledVector(f,8+t).add(V3(6,4,0));alvo=carro0.clone().setY(1.5);
    if(t>2.4){fase='conta';t=0;dono.position.copy(pos(me.i-6,-LARG-3));controle.position.copy(dono.position).y=2.1;me.g.position.y=0}
  }else{
    if(fase==='conta'){hud.msg.textContent=t<1?'':t<4?String(4-Math.floor(t)):'';if(t>=4){fase='corrida';t=0}}
    if(fase!=='conta'){
      if(!me.fim)tempo+=dt;
      for(const c of cars){
        const eu=c===me&&!me.fim&&!window.RC.auto;
        fisica(c,eu?{ac:(K.ArrowUp||K.KeyW?1:0)-(K.ArrowDown||K.KeyS?1:0),dir:(K.ArrowLeft||K.KeyA?1:0)-(K.ArrowRight||K.KeyD?1:0),drift:K.Space?1:0}:guiar(c),dt);
        if(!c.fim&&c.total>=N*VOLTAS)c.fim=c===me?tempo:tempo+1e-3}
      if(t<1.2&&fase==='corrida')hud.msg.textContent='VAI!';else if(fase==='corrida')hud.msg.textContent='';
      for(const q of cajus){const volta=Math.floor(me.total/N)+2;if(q.volta!==volta){q.o.visible=true;if(Math.hypot(q.o.position.x-me.x,q.o.position.z-me.z)<2.5){q.volta=volta;me.n=(me.n||0)+1;me.boost=Math.max(me.boost,.5)}}else q.o.visible=false;q.o.rotation.y+=2*dt}
      if(me.fim&&fase==='corrida'){fase='fim';t=0;resultado()}
    }
    const v=Math.hypot(me.vx,me.vz),p=me.g.position;
    if(fase==='fim'){olho=p.clone().add(V3(Math.sin(t*.5)*10,5,Math.cos(t*.5)*10));alvo=p.clone().setY(1)}
    else{olho=p.clone().addScaledVector(f,-10).setY(p.y+4.6);alvo=p.clone().addScaledVector(f,6).setY(p.y+1.5);k=fase==='conta'?2:14;
      if(Math.abs(me.off)>LARG)olho.y+=Math.random()*.25}
    cam.fov=62+v*.3+(me.boost>0?8:0);cam.updateProjectionMatrix();
  }
  cam.position.lerp(olho,1-Math.exp(-k*dt));cam.lookAt(alvo);
  if(fase==='corrida')cam.rotateZ((K.ArrowLeft||K.KeyA?-.03:0)+(K.ArrowRight||K.KeyD?.03:0));
  for(const q of poeira)if(q.v>0){q.v-=dt*1.6;q.o.position.y+=dt*2;q.o.scale.setScalar(2-q.v);q.o.material.opacity=Math.max(0,q.v*.7);if(q.v<=0)q.o.position.y=-9}
  const sol=cena.userData.sol,foco=fase==='prep'?dono.position:me.g.position;sol.target.position.copy(foco);sol.position.copy(foco).add(V3(-60,90,30));
  if(au){const v=Math.hypot(me.vx,me.vz);au.o.frequency.value=55+v*4;au.g.gain.value=fase==='corrida'?.03+v*.0006:0}
  desenharHud();
}
function desenharHud(){
  const pl=ordem();hud.tempo.textContent='⏱ '+fmt(tempo);hud.cajus.textContent='🟠 × '+(me.n||0);
  hud.volta.textContent='Volta '+cl(Math.floor(me.total/N)+1,1,VOLTAS)+'/'+VOLTAS;hud.pos.textContent=(pl.indexOf(me)+1)+'º';
  hud.lista.textContent=pl.map((c,i)=>`${i+1}. ${c.nome}`).join('\n');
  hud.vel.textContent=Math.round(Math.hypot(me.vx,me.vz)*2)+' km/h';hud.barra.style.width=(me.boost>0?100:me.carga*100)+'%';
  const g=mapa.getContext('2d'),X=x=>170-x*.8,Y=z=>140-z*.8;g.clearRect(0,0,200,240);g.strokeStyle='#fff8';g.lineWidth=8;g.beginPath();P.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.z)):g.moveTo(X(p.x),Y(p.z)));g.closePath();g.stroke();
  for(const c of[...cars].reverse()){g.fillStyle='#'+c.cor.toString(16).padStart(6,'0');g.beginPath();g.arc(X(c.x),Y(c.z),c===me?7:5,0,7);g.fill()}
}
function resultado(){const d=el('position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#2a1511ee;padding:22px 34px;border-radius:16px;text-align:center;white-space:pre-line;pointer-events:auto');hud.fim=d;
  const pl=ordem(),p=pl.indexOf(me)+1;el('font-size:30px',p===1?'Vitória!':'Você chegou em '+p+'º',d);
  el('margin:12px 0',pl.map((c,i)=>`${i+1}º ${c.nome}  ${c.fim?fmt(c.fim):'ainda na pista'}`).join('\n'),d);
  for(const[n,f]of[['Correr de novo',()=>{fechar();abrir()}],['Voltar ao lobby',fechar]])el('margin:6px;padding:10px 16px;font:inherit',n,d,'button').onclick=f}
const tecla=e=>{e.stopImmediatePropagation();e.preventDefault();K[e.code]=e.type==='keydown';if(e.code==='Escape')fechar()};
const tam=()=>{R3.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
function abrir(){
  if(!window.THREE){alert('Sem conexão para carregar o 3D.');return}
  ov=el('position:fixed;inset:0;z-index:99999;font:bold 20px Trebuchet MS,sans-serif;color:#fff6df;text-shadow:0 2px 3px #000;user-select:none;touch-action:none','',document.body);
  R3=new THREE.WebGLRenderer({antialias:true});R3.shadowMap.enabled=true;R3.setPixelRatio(Math.min(devicePixelRatio,1.5));ov.appendChild(R3.domElement);
  cam=new THREE.PerspectiveCamera(62,1,.5,900);tam();novo();cam.position.copy(dono.position).setY(12);
  const h=css=>el('position:absolute;white-space:pre;pointer-events:none;'+css);
  hud={tempo:h('top:12px;left:14px;font-size:28px'),cajus:h('top:12px;left:44%'),volta:h('top:12px;right:14px;font-size:28px'),lista:h('top:64px;left:14px;font-size:16px'),pos:h('bottom:90px;left:18px;font-size:64px;color:#ffb000'),vel:h('bottom:12px;right:14px'),msg:h('top:28%;width:100%;text-align:center;font-size:34px;white-space:normal')};
  const b=h('bottom:40px;right:14px;width:140px;height:10px;border:2px solid #fff');hud.barra=el('height:100%;background:#ffb000','',b);
  mapa=el('position:absolute;right:6px;bottom:64px;width:120px;pointer-events:none','',ov,'canvas');mapa.width=200;mapa.height=240;
  el('position:absolute;top:52px;right:14px;font:inherit;font-size:14px','Sair (Esc)',ov,'button').onclick=fechar;
  if(matchMedia('(pointer:coarse)').matches)[['◀','ArrowLeft','left:12px'],['▶','ArrowRight','left:90px'],['▲','ArrowUp','right:160px'],['▼','ArrowDown','right:238px'],['E','KeyE','left:45%'],['↯','Space','left:190px']].forEach(([n,c,x])=>{const bt=el('position:absolute;bottom:12px;width:68px;height:68px;border-radius:50%;background:#0006;color:#fff;font-size:24px;touch-action:none;'+x,n,ov,'button');bt.onpointerdown=()=>K[c]=true;bt.onpointerup=bt.onpointercancel=bt.onpointerleave=()=>K[c]=false});
  try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type='sawtooth';g.gain.value=0;o.connect(g).connect(a.destination);o.start();au={a,o,g}}catch(e){}
  addEventListener('keydown',tecla,true);addEventListener('keyup',tecla,true);addEventListener('resize',tam);
  if(typeof paused!=='undefined'){pausado=paused;paused=true}
  const eu=++id,loop=agora=>{if(eu!==id)return;passo(cl((agora-antes)/1000,0,.04));antes=agora;R3.render(cena,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
function fechar(){id++;removeEventListener('keydown',tecla,true);removeEventListener('keyup',tecla,true);removeEventListener('resize',tam);for(const k in K)delete K[k];au&&au.a.close();au=null;R3.dispose();R3.forceContextLoss();ov.remove();if(typeof paused!=='undefined')paused=pausado}
window.RC={abrir,fechar,auto:false,passo:dt=>passo(dt),estado:()=>({fase,tempo,total:cars.map(c=>+(c.total/N).toFixed(2))}),tecla:(c,v)=>K[c]=v};
// botão visível só no lobby
const bt=el('position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:40;padding:10px 18px;border-radius:12px;background:#e0334c;color:#fff;border:2px solid #2a1511;font:bold 16px Trebuchet MS,sans-serif','🏎️ Corrida RC',document.body,'button');
bt.onclick=abrir;setInterval(()=>{const menu=document.getElementById('menu');bt.hidden=!(typeof lvl!=='undefined'&&lvl<0&&(window.CFG||{}).rc!==false&&menu&&menu.hidden)},400);bt.hidden=true;
})();

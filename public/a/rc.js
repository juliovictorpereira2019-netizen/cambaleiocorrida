// Corrida RC: modalidade 3D isolada (não toca na física nem nos mapas do jogo 2D)
(()=>{
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const LARG=9,MURO=21,VOLTAS=3;
const AT=[493,566],PONTE=[262,292];let online=0,envio=0,extra=[],festaN=0,pausado,rd,cena,cam,ov,hud,mapa,P,N,cars,me,cajus,obst,poeira,fase,t,tempo,dono,carro0,controle,au,antes,id=0;
const K={};

const el=(css,txt='',pai=ov,tag='div')=>{const e=document.createElement(tag);e.style.cssText=css;e.textContent=txt;pai.appendChild(e);return e};
const mat=c=>new THREE.MeshLambertMaterial({color:c}),TRACO=new THREE.LineBasicMaterial({color:0x3a1d12});
function m(geo,cor,x=0,y=0,z=0,pai=cena){const o=new THREE.Mesh(geo,mat(cor));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;pai.add(o);
  if(/^(Box|Cylinder|Cone|Dodecahedron)/.test(geo.type)){geo.computeBoundingSphere();const r=geo.boundingSphere.radius;if(r>1.3&&r<30)o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,35),TRACO))}return o}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cil=(a,b,h,s=10)=>new THREE.CylinderGeometry(a,b,h,s);
function placa(txt,fundo,w,h,f=34){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle=fundo;g.fillRect(0,0,256,128);g.fillStyle='#fff6df';g.font=`bold ${f}px Trebuchet MS`;g.textAlign='center';txt.split('|').forEach((s,i)=>g.fillText(s,128,(f>34?100:55)+i*42));return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:2}))}

const limite=i=>Math.min(MURO,...[[PONTE[0],PONTE[1],5.5],[312,338,5.5],[346,389,10]].map(([a,b,w])=>w+Math.max(0,a-i,i-b)*.55));
function tex(cor,forca=30,rep=1){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle=cor;g.fillRect(0,0,64,64);for(let i=0;i<700;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*forca/100})`;g.fillRect(Math.random()*64,Math.random()*64,1+Math.random()*3,1+Math.random()*2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
const veste=(o,t)=>{o.material.color.set(0xffffff);o.material.map=t;return o};
const pos=(i,off=0)=>{i=((Math.round(i)%N)+N)%N;const p=P[i];return V3(p.x+p.nx*off,0,p.z+p.nz*off)};
const rumo=i=>{const p=P[((i%N)+N)%N];return Math.atan2(-p.nz,p.nx)};
function pista(){
  const curva=new THREE.CatmullRomCurve3([[0,0],[0,90],[35,140],[100,135],[120,85],[85,45],[115,0],[170,-35],[150,-100],[80,-110],[55,-65],[20,-95]].map(([x,z])=>V3(x,0,z)),true);
  N=600;P=[];for(let i=0;i<N;i++){const a=curva.getPointAt(i/N),d=curva.getTangentAt(i/N);P.push({x:a.x,z:a.z,nx:d.z,nz:-d.x})}
  const fita=(a,b,y,cor,de=0,ate=N)=>{const v=[],ix=[];for(let i=de;i<=ate;i++){for(const o of[a,b]){const q=pos(i,o);v.push(q.x,y,q.z)}const k=(i-de)*2;if(i<ate)ix.push(k,k+1,k+2,k+1,k+3,k+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(v.filter((_,n)=>n%3!==1).map(n=>n/7),2));const o=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:cor,side:2}));o.receiveShadow=true;cena.add(o);return o};
  veste(fita(-LARG,LARG,.05,0),tex('#6b6470',6));const terra=tex('#b07a47');veste(fita(-LARG,LARG,.08,0,210,PONTE[0]),terra);veste(fita(-LARG,LARG,.08,0,PONTE[1],330),terra);veste(fita(-6,6,.14,0,...PONTE),tex('#8b5a32',55));// trecho de terra
  fita(-LARG-.8,-LARG,.1,0xf4e3c1);fita(LARG,LARG+.8,.1,0xf4e3c1);
  for(let i=0;i<N;i+=12)fita(-.25,.25,.11,0xffc93c,i,i+5);
}
function cenario(){
  let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const A=pos(AT[0]),B=pos(AT[1]),rota=[...P,...Array.from({length:30},(_,k)=>A.clone().lerp(B,k/29))];const longe=(x,z,d)=>rota.every(p=>(p.x-x)**2+(p.z-z)**2>d*d);
  const chao=m(new THREE.PlaneGeometry(900,900),0xd99a5b,60,0,0);chao.rotation.x=-Math.PI/2;veste(chao,tex('#e6a95e',7,110));const rocha=tex('#d9824a',9,3);
  // atalho secreto: trilha apagada, portal de pedra e o caju dourado no meio
  const dir=B.clone().sub(A),ang=Math.atan2(dir.x,dir.z),meio=A.clone().lerp(B,.5);
  const trilha=m(box(8,.04,dir.length()-14),0xbd8350,meio.x,.03,meio.z);trilha.rotation.y=ang;
  for(const u of[.3,.7]){const g=new THREE.Group();g.position.copy(A).lerp(B,u);g.rotation.y=ang;cena.add(g);for(const x of[-7,7])veste(m(box(3,7,3),0,x,3.5,0,g),rocha);veste(m(box(17,2,3),0,0,8,0,g),rocha)}
  // ponte sobre o rio e desfiladeiro estreito
  for(let i=PONTE[0];i<=PONTE[1];i+=3){const q=pos(i),r=m(box(44,.02,4),0x2f7fa8,q.x,.02,q.z);r.rotation.y=rumo(i);for(const o of[-6.3,6.3]){const s=pos(i,o);m(box(.5,2,.5),0x5a3425,s.x,1,s.z);const c=m(box(.3,.3,3.6),0x6b4a35,s.x,1.9,s.z);c.rotation.y=rumo(i)}}
  for(let i=312;i<=338;i+=3)for(const o of[-9,9]){const q=pos(i,o);veste(m(new THREE.DodecahedronGeometry(3+rnd()*1.5),0,q.x,2,q.z),rocha)}
  for(let i=0;i<N;i+=4)for(const l of[-1,1]){const q=pos(i,l*(limite(i)+1.2));
    if(i>=PONTE[0]&&i<=PONTE[1]||l<0&&i>N-27&&i<N-4||!longe(q.x,q.z,0)||P.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<Math.min(LARG+1,limite(i)))||Array.from({length:30},(_,k)=>A.clone().lerp(B,k/29)).some(a=>a.distanceTo(q)<8))continue;
    m(box(.45,1.6,.45),0x6b4a35,q.x,.8,q.z);const r=m(box(.2,.3,5),0x8b5a32,q.x,1.2,q.z);r.rotation.y=rumo(i)}
  // céu em degradê, sol e nuvens
  const c=document.createElement('canvas');c.width=2;c.height=256;const g2=c.getContext('2d'),gr=g2.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#3fa9ee');gr.addColorStop(.5,'#cdeeff');g2.fillStyle=gr;g2.fillRect(0,0,2,256);cena.background=new THREE.CanvasTexture(c);
  for(let n=0;n<26;n++){const o=m(new THREE.SphereGeometry(9,8,6),0xffffff,rnd()*600-240,70+rnd()*30,rnd()*600-300);o.scale.set(2+rnd(),.35,1);o.material.emissive.set(0x9aa8b0);o.material.fog=false;o.castShadow=false}
  for(let n=0;n<330;n++){const x=rnd()*440-160,z=rnd()*420-200;
    if(n<60){if(!longe(x,z,42))continue;let r=8+rnd()*12,y=0;for(let k=0;k<3;k++){const h=7+rnd()*9;veste(m(cil(r*.75,r,h,7),0,x,y+h/2,z),rocha).material.color.set([0xe0a080,0xffd2a8,0xfff0d8][k]);y+=h;r*=.72}}
    else if(longe(x,z,MURO+3)&&[pos(N-16,-30),pos(N-14,31)].every(q=>Math.hypot(q.x-x,q.z-z)>18)){cacto(x,z,3+rnd()*3)}}
  // vila, posto, moinhos e outdoors ao lado da pista
  const lado=(i,off,f)=>{const g=new THREE.Group();g.position.copy(pos(i,off));g.rotation.y=rumo(i);cena.add(g);f(g)};
  [[35,-29,'ARMAZÉM',0x9c5b45],[52,29,'SALOON',0x5f7f86],[68,-29,'HOTEL',0xc99a4a],[82,29,'BANCO',0x8a6a8f]].forEach(([i,o,n,c])=>lado(i,o,g=>{m(box(8,7,9),c,0,3.5,0,g);m(box(8.6,2,9.6),0x5a3425,0,8,0,g);const p=placa(n,'#5a3425',7,2.6);p.position.set(o>0?-4.2:4.2,6,0);p.rotation.y=o>0?-Math.PI/2:Math.PI/2;g.add(p)}));
  lado(150,29,g=>{m(box(9,.7,12),0xd8d0c0,0,6,0,g);for(const z of[-4,4]){m(cil(.3,.3,6),0x777777,0,3,z,g);m(box(1.2,2.4,.8),0xb8392e,-2,1.2,z,g)}});
  for(const[i,o]of[[120,26],[400,-28]])lado(i,o,g=>{m(cil(.3,1.6,16,4),0x6b4a35,0,8,0,g);for(let k=0;k<8;k++){const p=m(box(.3,4.5,1),0xe9e1d0,0,0,0,g);p.position.set(Math.sin(k*.785)*2.4,16+Math.cos(k*.785)*2.4,1);p.rotation.z=-k*.785}});
  for(const[i,tx]of[[20,'SUCO DE CAJU|bem gelado'],[260,'CAMBALEIO|corrida RC'],[470,'ÚLTIMO POSTO|a 2 km']])lado(i,26,g=>{for(const x of[-4,4])m(cil(.25,.25,6),0x6b4a35,x,3,0,g);const p=placa(tx,'#1f6f78',12,6);p.position.y=8;p.rotation.y=Math.PI;g.add(p)});
  // túnel de rocha
  for(let i=352;i<=384;i+=4)lado(i,0,g=>{for(const x of[-13,13])m(box(5,10,7),i%8?0xa84c2c:0xbd5e35,x,5,0,g);m(box(31,3,7),0xb5552f,0,11.5,0,g)});
  largada(lado,m);
  for(const i of[180,430])lado(i,0,g=>{const r=m(box(LARG*1.4,.5,6),0x8b5a32,0,.8,0,g);r.rotation.x=-.25});
}
function cacto(x,z,h){const g=new THREE.Group(),v=0x4f9d3a;g.position.set(x,0,z);cena.add(g);
  const gomo=(px,y,alt,r)=>{m(cil(r,r,alt,8),v,px,y+alt/2,0,g);m(new THREE.SphereGeometry(r,8,6),v,px,y+alt,0,g)};
  gomo(0,0,h,.7);for(const d of[-1,1]){m(box(1.2,.6,.6),v,d*.9,h*(.45+d*.08),0,g);gomo(d*1.4,h*(.4+d*.08),h*.3,.4)}}
// área de largada: tudo que é volumoso fica fora da cerca (mais de 23 do centro)
function largada(lado){
  const A=cena.userData.a={luzes:[],bandeiras:[],torcida:[]},cores=[0xe0334c,0xffc93c,0x2f8fd0,0x3ad06a,0xf6fafa];
  const xadrez=(w,h)=>{const c=document.createElement('canvas');c.width=64;c.height=40;const g=c.getContext('2d');for(let i=0;i<40;i++){g.fillStyle=(i%8+(i/8|0))%2?'#1c1c20':'#f6fafa';g.fillRect(i%8*8,(i/8|0)*8,8,8)}return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),side:2}))};
  const trelica=(g,x,y,len,deitada)=>{const t=new THREE.Group();t.position.set(x,y,0);if(deitada)t.rotation.z=-Math.PI/2;g.add(t);for(const a of[-.55,.55])for(const b of[-.55,.55])m(box(.18,len,.18),0x9aa6b4,a,len/2,b,t);for(let k=.8;k<len;k+=1.6)for(const b of[-.55,.55]){const d=m(box(.1,1.9,.1),0x6f7a88,0,k,b,t);d.rotation.z=k%3.2<1.6?.65:-.65}};
  const pneus=(g,x,z,n)=>{for(let k=0;k<n;k++){const p=m(new THREE.TorusGeometry(.85,.38,8,14),k%3===2?0xe0334c:0x222226,x,.38+k*.72,z,g);p.rotation.x=Math.PI/2}};
  lado(0,0,g=>{
    for(const x of[-11.5,11.5]){m(box(1.6,11,1.6),0x30333d,x,5.5,0,g);m(box(2.4,.5,2.4),0x3a3f49,x,.25,0,g);const f=xadrez(3.2,2);f.position.set(x+1.6,12.6,0);g.add(f);A.bandeiras.push(f);m(cil(.08,.08,3),0xdddddd,x,12.4,0,g)}
    m(box(24.6,4.8,1),0xe0334c,0,9,0,g);for(const x of[-10,10]){const q=xadrez(4,4.4);q.position.set(x,9,-.56);g.add(q)}const p=placa('LARGADA','#e0334c',15,4.4,44);p.position.set(0,9,-.56);p.rotation.y=Math.PI;g.add(p);
    for(let k=0;k<3;k++){const l=m(new THREE.SphereGeometry(.55,12,10),0x3a1010,(k-1)*1.7,5.6,-.7,g);A.luzes.push(l)}m(box(5.6,1.6,.5),0x1c1c20,0,5.6,-.3,g);
    for(let a=0;a<18;a++)for(let b=0;b<3;b++)m(box(1,.05,1),(a+b)%2?0x1c1c20:0xf6fafa,a-8.5,.15,b-1,g);
    const luz=new THREE.PointLight(0xfff0c0,.8,45);luz.position.set(0,9,-5);g.add(luz)});
  // vagas numeradas
  for(let k=0;k<4;k++)lado(N-6-k*4,k%2?4:-4,g=>{for(const x of[-2,2])m(box(.25,.04,4),0xf6fafa,x,.14,0,g);m(box(4.25,.04,.25),0xffc93c,0,.14,2,g);const n=placa(String(k+1),'#2a1511',2.4,1.2,104);n.rotation.set(-Math.PI/2,0,Math.PI);n.position.set(0,.18,-2.8);g.add(n)});
  // cones e varais de bandeirinhas
  for(let i=N-30;i<=N+18;i+=6)for(const x of[-10.6,10.6])lado(i,x,g=>{m(cil(.08,.5,1.3),0xff7a1a,0,.65,0,g);m(cil(.24,.32,.25),0xf6fafa,0,.75,0,g);m(box(1.1,.12,1.1),0x222226,0,.06,0,g)});
  for(const i of[N-34,N-22,N-10])lado(i,0,g=>{for(const x of[-23,23])m(cil(.2,.2,10),0x6b4a35,x,5,0,g);for(let k=0;k<22;k++){const x=k*2.1-22,f=m(new THREE.ConeGeometry(.55,1.2,3),cores[k%5],x,9.4-Math.cos(x/23*1.57)*1.3,0,g);f.rotation.x=Math.PI;A.bandeiras.push(f)}});
  for(let i=14;i<N-40;i+=55)for(const l of[-1,1])lado(i,l*(limite(i)+2.6),g=>{m(cil(.14,.14,7),0x30333d,0,3.5,0,g);const f=xadrez(2.2,3.4);f.position.set(l*-1.2,5.2,0);g.add(f);A.bandeiras.push(f)});
  lado(8,25,g=>{for(const x of[-4,4])m(box(.7,7,.7),0x6b4a35,x,3.5,0,g);m(box(10,5,.5),0x8b5a32,0,6,0,g);const p=placa('RC|RACING','#8b5a32',9,4.4);p.position.set(0,6,-.3);p.rotation.y=Math.PI;g.add(p)});
  // garagem de RC
  lado(N-16,-30,g=>{m(box(11,.2,18),0x8d8a86,0,.1,0,g);m(box(.5,8,18),0x2f6f7a,-5.2,4,0,g);for(const z of[-8.8,8.8]){m(box(10,8,.5),0x2f6f7a,-.3,4,z,g);m(box(.5,8,.5),0x3a3f49,5,4,z,g)}m(box(11.8,.6,19),0xe0334c,0,8.3,0,g);
    const p=placa('OFICINA RC|peças e pilhas','#2a1511',11,3);p.position.set(5.6,7,0);p.rotation.y=Math.PI/2;g.add(p);
    m(box(2,.3,9),0x8b5a32,-3.6,2,-2,g);for(const z of[-6,2])m(box(1.6,2,.3),0x5a3425,-3.6,1,z,g);
    for(let k=0;k<6;k++){m(box(.15,1.6-k%3*.3,.35),0xcfd6dc,-4.85,4.4,-6+k*1.6,g);m(box(.9,.5,.9),cores[k%5],-3.6,2.4,-5.5+k*1.4,g)}
    for(const[x,z,h]of[[0,6.5,2],[-2.4,6.8,1.4],[.2,4.2,1.2]]){m(box(2,h,2),0xb98a4e,x,h/2+.2,z,g);m(box(2.05,.2,.4),0x6b4a35,x,h+.2,z,g)}
    const c=carro(0x3ad06a);g.add(c.g);c.g.position.set(1,1,-4);c.g.rotation.y=.7;m(box(2,1,2.4),0x3a3f49,1,.5,-4,g);
    pneus(g,3.5,7.6,4);pneus(g,1.6,8,2);pneus(g,3.6,-7.6,3)});
  // arquibancada com torcida, e barreiras de pneus
  lado(N-14,28,g=>{for(let d=0;d<3;d++){m(box(2.6,1.2+d*1.2,20),d%2?0x3a3f49:0x5f6775,d*2.6,.6+d*.6,0,g);for(let k=0;k<9;k++){const t=new THREE.Group();t.position.set(d*2.6,1.2+d*1.2,k*2.2-8.8);g.add(t);m(box(.9,1.1,1),cores[(k+d*2)%5],0,.55,0,t);m(new THREE.SphereGeometry(.48,8,6),[0xf0bd8f,0xc68a5e,0x8a5a3a][(k*7+d)%3],0,1.55,0,t);A.torcida.push(t)}}
    for(const z of[-10.5,10.5])m(cil(.15,.15,9),0x9aa6b4,6,4.5,z,g);m(box(6,.3,22),0xffc93c,4,9,0,g)});
  for(const[i,x]of[[N-27,-25],[N-2,-25],[N-27,25],[10,25]])lado(i,x,g=>{pneus(g,0,0,3);pneus(g,0,2,2)});
  // marcador em volta do seu carrinho
  lado(N-6,-4,g=>{const a=new THREE.Group();g.add(a);const r=m(new THREE.TorusGeometry(2.6,.14,6,28),0xffc93c,0,.25,0,a);r.rotation.x=Math.PI/2;const s=m(new THREE.ConeGeometry(.7,1.4,4),0xffc93c,0,5,0,a);s.rotation.x=Math.PI;for(const o of[r,s]){o.material.emissive.set(0xaa7700);o.castShadow=false}A.marca=a;A.seta=s});
}
function ambiente(){const A=cena.userData.a,agora=performance.now()/1000,antesDaCorrida=fase==='intro'||fase==='sofa';
  hud.msg.style.top=fase==='prep'?'13%':'28%';
  for(const e of[hud.tempo,hud.cajus,hud.volta,hud.lista,hud.pos,hud.vel,hud.barra.parentNode,mapa])e.style.visibility=antesDaCorrida?'hidden':'visible';
  A.luzes.forEach((l,k)=>{const verde=fase==='corrida'||fase==='fim',acesa=verde||fase==='conta'&&t>=1+k;l.material.color.set(verde?0x3ad06a:acesa?0xff3b30:0x3a1010);l.material.emissive.set(verde?0x1f8a4a:acesa?0xaa1100:0)});
  A.bandeiras.forEach((f,k)=>f.rotation.y=Math.sin(agora*3+k*.7)*.35);
  A.torcida.forEach((p,k)=>p.children[1].position.y=1.55+Math.max(0,Math.sin(agora*5+k*1.9))*(fase==='prep'?.15:.45));
  dono.visible=fase==='fim';A.marca.visible=false;A.seta.position.y=5+Math.sin(agora*5)*.5;
}
// kart: o = roupa de quem dirige (sem o, fica vazio). Frente em +z
function carro(cor,o){const g=new THREE.Group(),corpo=new THREE.Group();g.add(corpo);
  const liso=(c,b=60)=>new THREE.MeshPhongMaterial({color:c,shininess:b,specular:0x555555});
  const peca=(geo,c,x,y,z,pai=corpo,b)=>{const q=new THREE.Mesh(geo,liso(c,b));q.position.set(x,y,z);q.castShadow=true;pai.add(q);return q};
  const bola=(r,c,x,y,z,sx=1,sy=1,sz=1,pai=corpo)=>{const q=peca(new THREE.SphereGeometry(r,16,12),c,x,y,z,pai);q.scale.set(sx,sy,sz);return q};
  const tubo=(r,h,c,x,y,z,pai=corpo,b)=>{const q=peca(new THREE.CylinderGeometry(r,r,h,12),c,x,y,z,pai,b);q.rotation.x=Math.PI/2;return q};
  const escuro=0x26242a,cromo=0xd5dde5;
  peca(box(1.5,.25,3),escuro,0,.6,0);
  bola(.8,cor,0,.9,1.25,1,.55,1.1);bola(.3,0xffc93c,0,1.22,1.6,1,.3,1.6); // bico
  for(const d of[-1,1]){tubo(.36,1.5,cor,d*.82,.85,-.1);bola(.36,cor,d*.82,.85,.65);bola(.36,cor,d*.82,.85,-.85);
    tubo(.17,.9,cromo,d*.45,1.15,-1.75,corpo,120);tubo(.11,.05,escuro,d*.45,1.15,-2.22)}
  tubo(.14,2.2,cromo,0,.75,2.05,corpo,120).rotation.set(0,0,Math.PI/2); // para-choque
  peca(box(1.1,.75,.7),0x6f7a88,0,1,-1.25);bola(.62,cor,0,1.45,-.75,1,1.15,.45); // motor e banco
  if(o){const pele=0xfbd0b0,camisa=o.shirt||cor,cabelo=o.hairc||'#5a3422',chapeu=o.hatc||cor;
    bola(.48,camisa,0,1.6,-.3,1,1.15,.8);
    const cab=new THREE.Group();cab.position.set(0,2.55,-.25);corpo.add(cab);
    bola(.6,pele,0,0,0,1,1,1,cab);
    for(const d of[-1,1]){bola(.15,0xffffff,d*.2,.05,.52,1,1.25,.6,cab);bola(.07,escuro,d*.2,.04,.62,1,1,1,cab);
      const braco=peca(new THREE.CylinderGeometry(.13,.13,1,8),camisa,d*.45,1.7,.15);braco.rotation.set(1.25,0,d*.3);bola(.17,pele,d*.3,1.55,.62)}
    peca(new THREE.TorusGeometry(.13,.04,6,12,Math.PI),0x8a3a30,0,-.2,.56,cab).rotation.z=Math.PI;
    const meia=(r,c,y)=>peca(new THREE.SphereGeometry(r,16,8,0,Math.PI*2,0,Math.PI*.42),c,0,y,-.02,cab);
    if(o.hair!=='careca')meia(.64,cabelo,.02).rotation.x=-.35;
    if(o.hat==='coroa'){peca(new THREE.CylinderGeometry(.34,.34,.22,12),0xffd23f,0,.64,0,cab);for(let k=0;k<5;k++)peca(new THREE.ConeGeometry(.1,.3,6),0xffd23f,Math.sin(k*1.257)*.28,.86,Math.cos(k*1.257)*.28,cab)}
    else if(o.hat&&o.hat!=='nenhum'){meia(.66,chapeu,.06);if(o.hat==='boné')peca(box(.7,.08,.45),chapeu,0,.3,.66,cab)}
    peca(new THREE.TorusGeometry(.32,.07,8,18),escuro,0,1.55,.7).rotation.x=-.45}
  const rodas=[];for(const[x,z,r,l]of[[-1.2,1.2,.55,.55],[1.2,1.2,.55,.55],[-1.3,-1.15,.72,.75],[1.3,-1.15,.72,.75]]){const eixo=new THREE.Group();eixo.position.set(x,r,z);
    const de=Math.sign(x),lado=(geo,c,px,b)=>{const q=peca(geo,c,px,0,0,eixo,b);q.rotation.z=Math.PI/2;return q};
    lado(new THREE.CylinderGeometry(r*.82,r*.82,l,18),escuro,0,8);
    for(const k of[-1,1]){const t=peca(new THREE.TorusGeometry(r*.8,r*.2,8,18),escuro,k*l*.36,0,0,eixo,8);t.rotation.y=Math.PI/2}
    lado(new THREE.CylinderGeometry(r*.5,r*.5,.1,18),cromo,de*(l/2+.04),120);lado(new THREE.CylinderGeometry(r*.18,r*.18,.14,10),cor,de*(l/2+.08));
    peca(box(.04,r*.85,.1),0x6f7a88,de*(l/2+.11),0,0,eixo);
    g.add(eixo);rodas.push(eixo)}
  const fogo=[-.45,.45].map(x=>{const f=m(new THREE.ConeGeometry(.24,1.4,8),0xffc93c,x,1.15,-2.9,corpo);f.rotation.x=-Math.PI/2;f.material.emissive.set(0xff5500);f.visible=false;return f});
  cena.add(g);return{g,corpo,rodas,fogo,o}}
// personagem 2D do próprio jogo, com o controle na mão
function boneco(){const g=new THREE.Group(),av=document.createElement('canvas'),c=document.createElement('canvas');av.width=c.width=220;av.height=c.height=260;
  const tx=new THREE.CanvasTexture(c);tx.minFilter=THREE.LinearFilter;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,alphaTest:.1,fog:false}));sp.center.set(.5,.11);sp.scale.set(5.6,6.6,1);g.add(sp);
  const sombra=new THREE.Mesh(new THREE.CircleGeometry(1.4,20),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3}));sombra.rotation.x=-Math.PI/2;sombra.position.y=.13;g.add(sombra);cena.add(g);g.userData={av,c,tx,sp};return g}
// braços e controle por cima do personagem (usado na corrida e no lobby)
function segurando(x,camisa,maos,alta,ctl,vira,acel,tt){
  maos.forEach(([hx,hy],k)=>{const d=k?1:-1;x.lineCap='round';x.beginPath();x.moveTo(110+d*32,134);x.quadraticCurveTo(110+d*(alta?88:66),alta?118:178,hx,hy);x.strokeStyle='#2a1511';x.lineWidth=19;x.stroke();x.strokeStyle=camisa;x.lineWidth=11;x.stroke();x.beginPath();x.arc(hx,hy,10,0,7);x.fillStyle='#fbd0b0';x.fill();x.strokeStyle='#2a1511';x.lineWidth=4;x.stroke()});
  if(!ctl)return;x.save();x.translate(...ctl);x.rotate(vira*.25);x.lineWidth=4;x.strokeStyle='#2a1511';
  x.beginPath();x.moveTo(20,-12);x.lineTo(34,-46);x.stroke();x.fillStyle='#e0334c';x.beginPath();x.arc(34,-48,5,0,7);x.fill();x.stroke();
  x.fillStyle='#30333d';x.beginPath();(x.roundRect||x.rect).call(x,-32,-15,64,32,10);x.fill();x.stroke();
  for(const k of[-16,16]){x.fillStyle='#cfd6dc';x.beginPath();x.arc(k+(k<0?0:-vira*4),2-(k<0&&acel?5:0),7,0,7);x.fill();x.stroke()}
  x.fillStyle=Math.sin(tt*8)>0?'#3ad06a':'#1f5c36';x.fillRect(-3,-9,6,6);x.restore()}

// ===== barraca da Corrida RC no lobby 2D =====
const LX=1352,dupla=[0,1].map(()=>{const c=document.createElement('canvas');c.width=220;c.height=260;return c});
function barraca(ink){
  const tt=fr/60;
  if(fr%3===0||!dupla[0].pronto)dupla.forEach((c,k)=>{const o=k?{...outfit,gender:'feminino',hair:'chiquinhas',hairc:'#7a3f1d',len:'saia',shirt:'#ff8fab',pants:'#9b5de5',hat:'laço',hatc:'#e0334c',ac:'nenhum',top:'',neg:0}:outfit,
    s=Math.sin(tt*5+k*2),festa=k&&Math.sin(tt*.9)>.6,maos=festa?[[40,90+s*14],[180,90-s*14]]:[[80,172+s*3],[140,172-s*3]];
    drawAv(c,o,{l:[90,140],r:[130,140],m:'feliz'});segurando(c.getContext('2d'),o.shirt,maos,festa,festa?null:[110,168],s*.6,s>0,tt);c.pronto=1});
  const caixa=(x,y,w,h,f,r=4)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r);cx.fillStyle=f;cx.fill();cx.stroke()};
  cx.save();cx.translate(LX,400);cx.lineJoin='round';cx.strokeStyle=ink;cx.lineWidth=2.5;
  for(const x of[-112,104])caixa(x,-176,8,176,'#9aa6b4',2);
  caixa(-116,-196,232,34,'#b8392e',8);for(let k=0;k<24;k++){cx.fillStyle=(k%2)?'#1c1c20':'#f6fafa';cx.fillRect(-108+k*9,-162,9,7)}
  cx.font='900 19px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillStyle='#ffe9a8';cx.fillText('🏁 CORRIDA RC 🏁',0,-173);
  dupla.forEach((c,k)=>cx.drawImage(c,k?14:-98,-118+Math.sin(tt*3+k*2)*1.5,88,104));
  caixa(-108,-22,216,22,'#8a5a3a');
  // carrinho dando voltas na bancada
  const u=Math.sin(tt*1.3),dir=Math.cos(tt*1.3)<0?-1:1;cx.translate(u*72,-30);cx.scale(dir,1);
  caixa(-17,-9,34,10,'#e0334c');caixa(-8,-17,17,9,'#bfe6ff');cx.beginPath();cx.moveTo(-13,-9);cx.lineTo(-19,-27);cx.stroke();
  for(const x of[-11,11]){cx.beginPath();cx.arc(x,2,6,0,7);cx.fillStyle='#262223';cx.fill();cx.stroke();cx.beginPath();cx.moveTo(x,2);cx.lineTo(x+Math.cos(fr*.5)*5,2+Math.sin(fr*.5)*5);cx.strokeStyle='#e9e1d0';cx.stroke();cx.strokeStyle=ink}
  cx.restore();
}
const perto=()=>typeof lvl!=='undefined'&&lvl<0&&R&&Math.abs(R.t.position.x-LX)<130;
if(typeof drawHub==='function'){const antigo=drawHub;drawHub=function(ink,c){antigo(ink,c);if((window.CFG||{}).rc!==false)try{barraca(ink)}catch(e){}}}
addEventListener('keydown',e=>{if(e.code==='KeyB'&&!bt.hidden&&!(ov&&ov.isConnected))abrir()});

function animar(){
  const{av,c,tx,sp}=dono.userData,x=c.getContext('2d'),vira=(K.ArrowLeft||K.KeyA?1:0)-(K.ArrowRight||K.KeyD?1:0),acel=K.ArrowUp||K.KeyW;
  const andando=fase==='prep'&&(acel||vira),festa=fase==='fim'&&ordem()[0]===me,ergue=fase==='pega'&&t<1.6,s=Math.sin(t*(andando?10:14));
  const cy=andando?172:ergue?26:168,cx=andando?150:110;
  const maos=festa?[[36,90+s*14],[184,90-s*14]]:andando?[[52,166+s*16],[cx,cy+8]]:[[cx-30,cy+4-(acel?s*3:0)],[cx+30,cy+4+(acel?s*3:0)]];
  try{drawAv(av,outfit,{l:[90,140],r:[130,140],m:fase==='fim'&&!festa?'triste':'feliz'})}catch(e){}
  x.clearRect(0,0,220,260);x.save();x.translate(110,130);x.rotate(fase==='corrida'?-vira*.09:andando?s*.04:0);x.translate(-110,-130+(fase==='pega'||festa?0:Math.sin(t*3)*2));if(andando||fase==='conta'&&t<1.6){const p=Math.sin(performance.now()/1000*12)*16;x.drawImage(av,0,0,220,192,0,0,220,192);x.drawImage(av,0,192,110,68,0,192-Math.max(0,p),110,68);x.drawImage(av,110,192,110,68,110,192-Math.max(0,-p),110,68)}else x.drawImage(av,0,0);
  segurando(x,outfit.shirt,maos,ergue||festa,festa?null:[cx,cy],vira,acel,t);
  x.restore();tx.needsUpdate=true;
  sp.position.y=festa?Math.abs(Math.sin(t*6))*1.5:ergue?Math.sin(t/1.6*Math.PI)*.8:0;
  const r=hud.retrato,rg=r.getContext('2d');r.hidden=fase!=='corrida';if(!r.hidden){rg.clearRect(0,0,220,200);rg.drawImage(c,0,0)}
}

function novo(){
  cena=new THREE.Scene();cena.background=new THREE.Color(0x8fd3f7);cena.fog=new THREE.Fog(0xcfe9f5,200,560);
  cena.add(new THREE.HemisphereLight(0xffffff,0xd99a5b,.65));const sol=new THREE.DirectionalLight(0xfff2d8,.65);sol.position.set(-60,90,30);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:250});cena.add(sol,sol.target);cena.userData.sol=sol;
  pista();cenario();enfeites();poderes();dinamica();
  extra=[];online=0;
  cars=[['Você',0xe0334c,48],['Faísca',0x2f8fd0,44],['Poeira',0xf2a51f,46],['Trovão',0x7a4fd8,47]].map(([nome,cor,max],k)=>{const i=N-6-k*4,off=k%2?4:-4,q=pos(i,off);return{...carro(cor,k?{shirt:cor,hat:'boné',hatc:cor}:outfit),nome,cor,max,x:q.x,z:q.z,y:0,vy:0,h:rumo(i),vx:0,vz:0,i,total:i-N,off,base:off,boost:0,carga:0,fim:0}});
  me=cars[0];
  cajus=[];for(let i=40;i<N;i+=45){const q=pos(i,Math.sin(i)*5);const o=m(new THREE.SphereGeometry(.7,10,8),0xffb000,q.x,1.2,q.z);m(new THREE.TorusGeometry(.3,.18,6,10),0x7a4a22,0,.75,0,o);cajus.push({o,volta:0})}
  {const q=pos(AT[0]).lerp(pos(AT[1]),.5),o=m(new THREE.OctahedronGeometry(1.3),0xffd700,q.x,1.5,q.z);o.material.emissive.set(0x886600);cajus.push({o,volta:0,vale:5})}
  obst=[[95,-4],[165,3],[240,-3],[300,4],[335,-5],[455,2],[540,-4]].map(([i,off])=>{const q=pos(i,off);m(cil(.9,.9,1.8),0x8b4a2b,q.x,.9,q.z);return{x:q.x,z:q.z,i,off}});
  poeira=Array.from({length:90},()=>{const o=m(new THREE.SphereGeometry(.35,5,4),0xe8c090,0,-9,0);o.material.transparent=true;o.castShadow=false;return{o,v:0}});
  // área de preparação: o boneco caminha até o carrinho
  carro0=pos(me.i,me.off);dono=boneco();dono.position.copy(pos(me.i-9,-15));
  me.g.position.copy(carro0);me.g.rotation.y=me.h;controle=m(box(.9,.5,.3),0x222222,0,-9,0);
  fase='sofa';t=0;tempo=0;controle.visible=false;antes=performance.now();
}

function enfeites(){ // setas antes das curvas fechadas e balões no céu
  const seta=d=>placa(d>0?'❮❮❮':'❯❯❯','#c92f45',6,2.4,60);let ult=-99;
  for(let i=0;i<N;i+=6){let d=rumo((i+18)%N)-rumo(i);d=Math.atan2(Math.sin(d),Math.cos(d));
    if(Math.abs(d)<.55||i-ult<36)continue;ult=i;const j=(i+16)%N,g=seta(d);g.position.copy(pos(j,-Math.sign(d)*(limite(j)+3))).setY(2.6);g.rotation.y=rumo(i)+Math.PI;cena.add(g)}
  [0xe0334c,0x2f8fd0,0xffc93c,0x7a4fd8].forEach((cor,k)=>{const q=pos(k*N/4+30,k%2?55:-55),y=30+k*4;
    m(new THREE.SphereGeometry(5,14,12),cor,q.x,y,q.z);m(box(2,1.6,2),0x8a5a3b,q.x,y-8,q.z)});
}

// ===== poderes: caixas na pista, um item por vez =====
const PODER={turbo:'🚀 Turbo',missil:'🎯 Míssil',bomba:'💣 Bomba',escudo:'🛡️ Escudo'},ALCANCE=38;
let caixas=[],tiros=[];
function poderes(){
  const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');g.fillStyle='#ffa21f';g.fillRect(0,0,64,64);g.strokeStyle='#5a3422';g.lineWidth=8;g.strokeRect(0,0,64,64);g.fillStyle='#fff';g.font='bold 44px Trebuchet MS';g.textAlign='center';g.fillText('?',32,48);
  const mt=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)});tiros=[];caixas=[];
  for(const i of[75,205,405,525])for(const off of[-4.5,0,4.5]){const o=new THREE.Mesh(box(1.5,1.5,1.5),mt);o.position.copy(pos(i,off)).y=1.3;cena.add(o);caixas.push({o,volta_em:0})}
}
const alvoDe=c=>{let melhor=null,dm=ALCANCE;for(const r of cars)if(r!==c&&!r.fim){const dx=r.x-c.x,dz=r.z-c.z,d=Math.hypot(dx,dz);if(d<dm&&(dx*Math.sin(c.h)+dz*Math.cos(c.h))/(d||1)>.7){dm=d;melhor=r}}return melhor};
function lancar(tipo,x,z,h,alvo,autor){ // tipo 0 = míssil, 1 = bomba
  const o=tipo?m(new THREE.SphereGeometry(.8,12,10),0x26242a,x,.8,z):m(new THREE.ConeGeometry(.45,1.8,10),0xe0334c,x,1.2,z);
  if(tipo)m(box(.2,.5,.2),0xffc93c,0,.95,0,o);else{o.rotation.order='YXZ';o.rotation.set(Math.PI/2,h,0)}
  tiros.push({o,tipo,h,alvo,autor,vida:tipo?15:1.1,idade:0});
}
function usar(c){
  const p=c.item;c.item=null;
  if(p==='turbo')c.boost=2.2;
  else if(p==='escudo')c.escudo=6;
  else{const tipo=p==='bomba'?1:0,d=tipo?-3.5:2.5,x=c.x+Math.sin(c.h)*d,z=c.z+Math.cos(c.h)*d,a=tipo?null:alvoDe(c);lancar(tipo,x,z,c.h,a,c);
    if(online&&c===me&&window.RCNET)RCNET({pw:[tipo,+x.toFixed(2),+z.toFixed(2),+c.h.toFixed(2),a&&a.vaga!=null?a.vaga:-1]})}
}
function passoPoderes(dt){
  for(const q of caixas){q.volta_em-=dt;q.o.visible=q.volta_em<=0;q.o.rotation.y+=2*dt;if(!q.o.visible)continue;
    for(const c of cars)if(!c.remoto&&Math.hypot(c.x-q.o.position.x,c.z-q.o.position.z)<2.2){q.volta_em=5;
      if(!c.item){const n=Object.keys(PODER);c.item=n[Math.random()*n.length|0];c.espera=c===me?.8:1+Math.random()*3}break}}
  for(const c of cars){
    if(c.escudo>0){c.escudo-=dt;if(!c.bolha){c.bolha=new THREE.Mesh(new THREE.SphereGeometry(2.6,14,10),new THREE.MeshBasicMaterial({color:0x7fe0ff,transparent:true,opacity:.28}));c.bolha.position.y=1.4;c.g.add(c.bolha)}}
    if(c.bolha)c.bolha.visible=c.escudo>0;
    if(c.item)c.espera-=dt;
    if(c!==me&&!c.remoto&&c.item&&c.espera<=0&&(c.item!=='missil'||alvoDe(c)))usar(c)}
  if(me.item&&me.espera<=0&&!me.fim&&!(me.atord>0)&&K.KeyE){usar(me);K.KeyE=false}
  for(const t of tiros){t.vida-=dt;t.idade+=dt;const o=t.o.position;
    if(!t.tipo){if(t.alvo){let a=Math.atan2(t.alvo.x-o.x,t.alvo.z-o.z)-t.h;a=Math.atan2(Math.sin(a),Math.cos(a));t.h+=cl(a,-1.7*dt,1.7*dt)}o.x+=Math.sin(t.h)*68*dt;o.z+=Math.cos(t.h)*68*dt;t.o.rotation.y=t.h}
    if(t.tipo&&t.idade<.4)continue;
    for(const c of cars){if(c===t.autor||c.y>2||Math.hypot(c.x-o.x,c.z-o.z)>2.2)continue;t.vida=0;
      if(!c.remoto){if(c.escudo>0)c.escudo=0;else{c.atord=1.4;c.boost=0;c.carga=0}}break}}
  tiros=tiros.filter(t=>t.vida>0||(cena.remove(t.o),false));
}

// ===== pista dinâmica: turbos, pedras rolantes, marretas e gêiseres =====
let vivos,relogio=0;
function dinamica(){
  relogio=0;vivos={turbos:[],pedras:[],marretas:[],jatos:[]};
  const seta=placa('▲▲▲','#1f6fd0',4.4,4.4,64).material;
  for(const[i,off]of[[20,0],[58,-3],[272,0],[545,3]]){const g=new THREE.Group();g.position.copy(pos(i,off)).y=.2;g.rotation.y=rumo(i)+Math.PI;
    const q=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.4),seta);q.rotation.x=-Math.PI/2;g.add(q);cena.add(g);vivos.turbos.push({i,off,q})}
  for(const[i,fase0]of[[125,0],[478,2.4]]){const o=m(new THREE.DodecahedronGeometry(1.7),0x9a6b4a,0,1.7,0);vivos.pedras.push({i,fase0,o})}
  for(const[i,fase0]of[[225,0],[320,1.6]]){const g=new THREE.Group();g.position.copy(pos(i));g.rotation.y=rumo(i);cena.add(g);
    for(const x of[-10,10])m(box(1,11,1),0x6b4a35,x,5.5,0,g);m(box(21,1,1),0x6b4a35,0,11,0,g);
    const braco=new THREE.Group();braco.position.y=11;g.add(braco);m(box(.3,9,.3),0x30333d,0,-4.5,0,braco);m(box(2.6,2.6,2.6),0xe0334c,0,-9.4,0,braco);vivos.marretas.push({i,fase0,braco})}
  for(const[i,off,fase0]of[[255,-3,0],[465,3,1.5]]){const q=pos(i,off);m(cil(1.6,1.9,.4),0x5a3425,q.x,.2,q.z);
    const o=m(cil(1,1.3,6,10),0x9fe3ff,q.x,3,q.z);o.material.transparent=true;o.material.opacity=.7;vivos.jatos.push({x:q.x,z:q.z,fase0,o})}
}
function atingir(c){if(c.imune>0)return;c.imune=3;if(c.escudo>0)c.escudo=0;else{c.atord=1.2;c.boost=0;c.carga=0}}
function passoDinamica(dt){
  if(fase!=='conta')relogio+=dt;
  const locais=cars.filter(c=>!c.remoto);for(const c of locais)c.imune-=dt;
  for(const v of vivos.turbos){v.q.scale.setScalar(1+Math.sin(relogio*8)*.08);
    for(const c of locais)if(c.y<.1&&Math.abs(c.i-v.i)<3&&Math.abs(c.off-v.off)<2.8)c.boost=Math.max(c.boost,1.1)}
  for(const v of vivos.pedras){const a=relogio*1.1+v.fase0,off=Math.sin(a)*(LARG-1.5);v.o.position.copy(pos(v.i,off)).y=1.7;v.o.rotation.set(0,rumo(v.i),-off/1.7);
    for(const c of locais)if(c.y<2.5&&Math.hypot(c.x-v.o.position.x,c.z-v.o.position.z)<2.7)atingir(c)}
  for(const v of vivos.marretas){const a=Math.sin(relogio*1.7+v.fase0)*.95;v.braco.rotation.z=a;
    const q=pos(v.i,Math.sin(a)*9.4),alto=11-Math.cos(a)*9.4;
    for(const c of locais)if(alto<3.5&&c.y<2.5&&Math.hypot(c.x-q.x,c.z-q.z)<2.4)atingir(c)}
  for(const v of vivos.jatos){const liga=(relogio+v.fase0)%3.5<1.2;v.o.scale.set(1,liga?1:.08,1);v.o.position.y=liga?3:.45;
    if(liga)for(const c of locais)if(c.y<.1&&Math.hypot(c.x-v.x,c.z-v.z)<2)c.vy=15}
}

function guiar(c){ // IA: mira à frente, muda de faixa para desviar e ultrapassar
  let faixa=c.base;
  for(const o of obst){const d=(o.i-c.i+N)%N;if(d<30&&Math.abs(o.off-faixa)<3.5)faixa=o.off>0?o.off-6:o.off+6}
  for(const r of cars)if(r!==c){const d=r.total-c.total;if(d>0&&d<10&&Math.abs(r.off-faixa)<3)faixa=r.off>0?r.off-5:r.off+5}
  const w=Math.min(7,limite((c.i+16)%N)-2),q=pos(c.i+16,cl(faixa,-w,w));let a=Math.atan2(q.x-c.x,q.z-c.z)-c.h;a=Math.atan2(Math.sin(a),Math.cos(a));
  return{ac:Math.abs(a)>.6&&Math.hypot(c.vx,c.vz)>28?0:1,dir:cl(a*3,-1,1),drift:0}}
function fisica(c,e,dt){
  if(c.atord>0){c.atord-=dt;e={ac:0,dir:0,drift:0};const k=Math.exp(-2.5*dt);c.vx*=k;c.vz*=k}c.corpo.rotation.y=c.atord>0?c.atord*9:0;
  let fx=Math.sin(c.h),fz=Math.cos(c.h),v=c.vx*fx+c.vz*fz,lat=c.vx*fz-c.vz*fx;
  const chao=c.y<=.01,fora=Math.abs(c.off)>LARG+.8,max=(c.boost>0?c.max*1.35:c.max)*(fora?.55:1);
  if(chao){v+=(e.ac>0?30:e.ac<0?(v>0?-55:-16):-v*.6)*dt;if(c.boost>0)v+=35*dt;v=cl(v,-14,Math.max(max,v-40*dt));
    c.h+=e.dir*cl(v/14,-1,1)*(e.drift?2.5:1.8)*dt;lat*=Math.exp(-(e.drift?2.2:9)*dt)}
  if(e.drift&&chao&&e.dir&&v>20)c.carga=Math.min(1,c.carga+dt*.7);else if(!e.drift){if(c.carga>.35)c.boost=c.carga*1.6;c.carga=0}
  c.boost-=dt;c.vx=fx*v+fz*lat;c.vz=fz*v-fx*lat;c.x+=c.vx*dt;c.z+=c.vz*dt;
  // progresso: só procura perto do ponto anterior, então não dá para cortar caminho
  let melhor=c.i,dm=1e9;for(let k=-15;k<=15;k++){const j=(c.i+k+N)%N,d=(P[j].x-c.x)**2+(P[j].z-c.z)**2;if(d<dm){dm=d;melhor=j}}
  const A=pos(AT[0]),B=pos(AT[1]),dx=B.x-A.x,dz=B.z-A.z,u=((c.x-A.x)*dx+(c.z-A.z)*dz)/(dx*dx+dz*dz),lado=((c.x-A.x)*dz-(c.z-A.z)*dx)/Math.hypot(dx,dz);
  c.atalho=u>0&&u<1&&c.i>AT[0]-20&&c.i<AT[1]+20&&(c.atalho||Math.abs(c.off)>LARG-2&&Math.abs(lado)<6);
  if(c.atalho){melhor=Math.round(AT[0]+u*(AT[1]-AT[0]));const s=lado-cl(lado,-6,6);c.x-=dz/Math.hypot(dx,dz)*s;c.z+=dx/Math.hypot(dx,dz)*s}
  let passo=melhor-c.i;if(passo>N/2)passo-=N;if(passo<-N/2)passo+=N;c.total+=passo;c.i=melhor;
  const p=P[c.i];c.off=(c.x-p.x)*p.nx+(c.z-p.z)*p.nz;
  if(c.atalho)c.off=0;const lim=limite(c.i);if(Math.abs(c.off)>lim){const s=c.off-Math.sign(c.off)*lim;const k=Math.sign(s)*Math.min(Math.abs(s),25*dt),fora=(c.vx*p.nx+c.vz*p.nz)*Math.sign(s);c.x-=p.nx*k;c.z-=p.nz*k;if(fora>0){c.vx-=p.nx*Math.sign(s)*fora;c.vz-=p.nz*Math.sign(s)*fora;c.vx*=.98;c.vz*=.98}}
  if(chao&&v>25&&[180,430].some(r=>Math.abs(c.i-r)<3)&&Math.abs(c.off)<7)c.vy=v*.3;
  c.vy-=35*dt;c.y+=c.vy*dt;if(c.y<0){if(c.vy<-6)c.mola=.35;c.y=0;c.vy=0}
  for(const o of obst){const dx=c.x-o.x,dz=c.z-o.z,d=Math.hypot(dx,dz);if(d<2.2&&c.y<1.5){c.x=o.x+dx/d*2.2;c.z=o.z+dz/d*2.2;c.vx*=.6;c.vz*=.6}}
  for(const r of cars)if(r!==c){const dx=c.x-r.x,dz=c.z-r.z,d=Math.hypot(dx,dz)||1;if(d<2.8&&Math.abs(c.y-r.y)<1.5){const s=(2.8-d)/2;c.x+=dx/d*s;c.z+=dz/d*s;r.x-=dx/d*s;r.z-=dz/d*s;c.vx+=dx/d*2;c.vz+=dz/d*2}}
  c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.h;c.mola=(c.mola||0)*Math.exp(-6*dt);
  c.fogo.forEach(f=>{f.visible=c.boost>0;f.scale.y=.7+Math.random()*.6});c.corpo.position.y=-c.mola+(chao&&fora?Math.random()*.12:0);c.corpo.rotation.z=cl(lat*.015,-.2,.2);
  c.rodas.forEach((r,k)=>{r.rotation.order='YXZ';r.rotation.x+=v*dt*1.8;r.rotation.y=k<2?e.dir*.45:0});
  if(chao&&(fora||e.drift||c.i>210&&c.i<330)&&Math.abs(v)>15){const f=poeira.find(f=>f.v<=0);if(f){f.v=1;f.o.position.set(c.x-fx*2,.4,c.z-fz*2)}}
}
const ordem=()=>[...cars].sort((a,b)=>(a.fim||1e9)-(b.fim||1e9)||b.total-a.total);
const fmt=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}.${s*10%10|0}`;

function passo(dt){
  t+=dt;const f=V3(Math.sin(me.h),0,Math.cos(me.h));let alvo,olho,k=4;
  const cine=fase==='intro';hud.faixas.forEach(b=>b.style.height=cine?'9%':'0');hud.titulo.hidden=fase!=='intro';
  if(fase==='intro'){ // sobrevoo da pista antes de chegar ao personagem
    const c=pos(N-10),a=rumo(0)+Math.PI-1.1+t*.45,r=52-t*6;olho=c.clone().add(V3(Math.sin(a)*r,26-t*3.6,Math.cos(a)*r));alvo=c.setY(4);k=4;
    if(t>4.5||t>.4&&(K.KeyE||K.Enter)){fase='sofa';t=0;K.KeyE=K.Enter=false}
  }else if(fase==='sofa'){ // a câmera já fica na largada: é o que aparece na TV
    const q=me.g.position;olho=q.clone().addScaledVector(f,-10).setY(5.5);alvo=q.clone().addScaledVector(f,7).setY(1.2);k=30;hud.msg.textContent='';
    if(t>SOFA||!online&&t>.6&&(K.KeyE||K.Enter)){fase='conta';t=0;K.KeyE=K.Enter=false;dono.position.copy(pos(me.i-3,-LARG-3))}
  }else{
    if(fase==='conta'&&cena.userData.de)dono.position.copy(cena.userData.de).lerp(pos(me.i-3,-LARG-3),cl(t/1.6,0,1));
    if(fase==='conta'){hud.msg.textContent=t<1?'':t<4?String(4-Math.floor(t)):'';if(t>=4){fase='corrida';t=0}}
    if(fase!=='conta'){
      if(!me.fim)tempo+=dt;
      for(const c of cars){
        if(c.remoto){rede_mover(c,dt);continue}
        const eu=c===me&&!me.fim&&!window.RC.auto;
        fisica(c,eu?{ac:(K.ArrowUp||K.KeyW?1:0)-(K.ArrowDown||K.KeyS?1:0),dir:(K.ArrowLeft||K.KeyA?1:0)-(K.ArrowRight||K.KeyD?1:0),drift:K.Space?1:0}:guiar(c),dt);
        if(!c.fim&&c.total>=N*VOLTAS)c.fim=c===me?tempo:tempo+1e-3}
      passoPoderes(dt);passoDinamica(dt);
      if(t<1.2&&fase==='corrida')hud.msg.textContent='VAI!';else if(fase==='corrida')hud.msg.textContent='';
      for(const q of cajus){const volta=Math.floor(me.total/N)+2;if(q.volta!==volta){q.o.visible=true;if(Math.hypot(q.o.position.x-me.x,q.o.position.z-me.z)<2.5){q.volta=volta;me.n=(me.n||0)+(q.vale||1);me.boost=Math.max(me.boost,.5)}}else q.o.visible=false;q.o.rotation.y+=2*dt}
      cars=cars.filter(c=>!c.remoto||Date.now()-c.visto<3000||(cena.remove(c.g),false));
      if(me.fim&&fase==='corrida'){fase='fim';t=0;resultado();podio()}
    }
    const v=Math.hypot(me.vx,me.vz),p=me.g.position;
    if(fase==='fim'){olho=festaN.clone().add(V3(Math.sin(t*.4)*18,8,Math.cos(t*.4)*18));alvo=festaN.clone().setY(-3);k=3}
    else{olho=p.clone().addScaledVector(f,-10).setY(p.y+4.6);alvo=p.clone().addScaledVector(f,6).setY(p.y+1.5);k=fase==='conta'?2:14;
      if(Math.abs(me.off)>LARG)olho.y+=Math.random()*.25}
    cam.fov=62+v*.3+(me.boost>0?8:0);cam.updateProjectionMatrix();
  }
  cam.position.lerp(olho,1-Math.exp(-k*dt));cam.lookAt(alvo);
  if(fase==='corrida')cam.rotateZ((K.ArrowLeft||K.KeyA?-.03:0)+(K.ArrowRight||K.KeyD?.03:0));
  for(const q of poeira)if(q.v>0){q.v-=dt*1.6;q.o.position.y+=dt*2;q.o.scale.setScalar(2-q.v);q.o.material.opacity=Math.max(0,q.v*.7);if(q.v<=0)q.o.position.y=-9}
  const sol=cena.userData.sol,foco=fase==='prep'?dono.position:me.g.position;sol.target.position.copy(foco);sol.position.copy(foco).add(V3(-60,90,30));
  if(au){const v=Math.hypot(me.vx,me.vz);au.o.frequency.value=55+v*4;au.g.gain.value=fase==='corrida'?.03+v*.0006:0}
  for(const e of extra){e.o.position.y-=e.v*dt;e.o.rotation.x+=4*dt;if(e.o.position.y<0)e.o.position.y=14}
  if(online&&fase!=='prep'&&(envio+=dt)>.08&&window.RCNET){envio=0;RCNET({s:[me.x,me.z,me.y,me.h,me.total,me.i,me.fim,me.vaga].map(v=>+v.toFixed(2))})}
  hud.junto.hidden=!window.RCNET||fase==='conta'||fase==='corrida';
  animar();ambiente();desenharHud();
}
function rede_mover(c,dt){const s=c.alvo,k=1-Math.exp(-12*dt);c.x+=(s[0]-c.x)*k;c.z+=(s[1]-c.z)*k;c.y=s[2];c.h=s[3];c.total=s[4];c.i=s[5];c.fim=s[6];c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.h}
const CORES=[0xe0334c,0x2f8fd0,0xf2a51f,0x7a4fd8,0x3ad06a,0xff8fab,0xf6fafa,0x222222];
function largarJuntos(vaga){ // corrida só entre pessoas: sai a IA, cada um na sua vaga do grid
  fechar();abrir();online=1;cars.forEach(c=>cena.remove(c.g));const i=N-6-(vaga>>1)*5,off=vaga%2?4:-4,q=pos(i,off);
  me={...carro(CORES[vaga%8],outfit),nome:'Você',cor:CORES[vaga%8],max:47,x:q.x,z:q.z,y:0,vy:0,h:rumo(i),vx:0,vz:0,i,total:i-N,off,base:off,boost:0,carga:0,fim:0,vaga};
  cars=[me];me.g.position.copy(q);me.g.rotation.y=me.h;carro0=q;dono.position.copy(pos(i-6,-LARG-3));fase='sofa';t=0;cam.position.copy(q).setY(10)}
function rede(msg){if(!ov||!ov.isConnected)return;if(msg.pw){if(online){const[tipo,x,z,h,v]=msg.pw;lancar(tipo,x,z,h,cars.find(c=>c.vaga===v&&!c.remoto)||cars.find(c=>c.remoto&&c.alvo&&c.alvo[7]===v),cars.find(c=>c.remoto===msg.id))}return}if(msg.go){largarJuntos(msg.vaga|0);turmaSala=msg.turma||[];return}if(!online)return;
  let c=cars.find(c=>c.remoto===msg.id);if(!c){const cor=CORES[(msg.s[7]|0)%8];c={...carro(cor,(turmaSala[msg.s[7]|0]||{}).o||{shirt:cor}),remoto:msg.id,nome:msg.nm,cor,x:msg.s[0],z:msg.s[1],vx:0,vz:0};cars.push(c)}c.alvo=msg.s;c.visto=Date.now()}
function podio(){const base=pos(8,-30),top=ordem().slice(0,3);
  top.forEach((c,k)=>{const h=[4,2.8,2][k],x=base.x+[0,-5,5][k];m(box(4.6,h,4.6),[0xffc93c,0xcfd6dc,0xc9824a][k],x,h/2,base.z);const v=carro(c.cor,c.o);v.g.position.set(x,h,base.z)});
  extra=Array.from({length:160},(_,n)=>{const o=m(box(.3,.05,.2),CORES[n%6],base.x+Math.random()*24-12,Math.random()*14,base.z+Math.random()*16-8);o.castShadow=false;return{o,v:2+Math.random()*3}});festaN=base}

function desenharHud(){
  hud.poder.hidden=!me.item||!!me.fim;hud.poder.textContent=!me.item?'':me.espera>0?'🎲 …':PODER[me.item]+'  [E]';
  const pl=ordem();hud.tempo.textContent='⏱ '+fmt(tempo);hud.cajus.textContent='🟠 × '+(me.n||0);
  hud.volta.textContent='Volta '+cl(Math.floor(me.total/N)+1,1,VOLTAS)+'/'+VOLTAS;hud.pos.textContent=(pl.indexOf(me)+1)+'º';
  hud.lista.textContent=pl.map((c,i)=>`${i+1}. ${c.nome}`).join('\n');
  hud.vel.textContent=Math.round(Math.hypot(me.vx,me.vz)*2)+' km/h';hud.barra.style.width=(me.boost>0?100:me.carga*100)+'%';
  const g=mapa.getContext('2d'),X=x=>170-x*.8,Y=z=>140-z*.8;g.clearRect(0,0,200,240);g.strokeStyle='#fff8';g.lineWidth=8;g.beginPath();P.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.z)):g.moveTo(X(p.x),Y(p.z)));g.closePath();g.stroke();
  for(const c of[...cars].reverse()){g.fillStyle='#'+c.cor.toString(16).padStart(6,'0');g.beginPath();g.arc(X(c.x),Y(c.z),c===me?7:5,0,7);g.fill()}
}
function resultado(){const d=el('position:absolute;left:50%;bottom:12px;transform:translateX(-50%);max-height:48%;overflow:auto;background:#2a1511ee;padding:22px 34px;border-radius:16px;text-align:center;white-space:pre-line;pointer-events:auto');hud.fim=d;
  const pl=ordem(),p=pl.indexOf(me)+1;el('font-size:30px',p===1?'Vitória!':'Você chegou em '+p+'º',d);
  el('margin:12px 0',pl.map((c,i)=>`${i+1}º ${c.nome}  ${c.fim?fmt(c.fim):'ainda na pista'}`).join('\n'),d);
  for(const[n,f]of[['Correr de novo',()=>{fechar();abrir()}],['Voltar ao lobby',fechar]])el('margin:6px;padding:10px 16px;font:inherit',n,d,'button').onclick=f}
const tecla=e=>{e.stopImmediatePropagation();e.preventDefault();K[e.code]=e.type==='keydown';if(e.code==='Escape')fechar()};
const tam=()=>{rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
function abrir(){
  if(!window.THREE){alert('Sem conexão para carregar o 3D.');return}
  ov=el('position:fixed;inset:0;z-index:99999;font:bold 20px Trebuchet MS,sans-serif;color:#fff6df;text-shadow:0 2px 3px #000;user-select:none;touch-action:none','',document.body);
  rd=new THREE.WebGLRenderer({antialias:true});rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.setPixelRatio(Math.min(devicePixelRatio,1.5));ov.appendChild(rd.domElement);
  tela2d=el('position:absolute;inset:0;width:100%;height:100%','',ov,'canvas');
  cam=new THREE.PerspectiveCamera(62,1,1.5,900);tam();novo();cam.position.copy(dono.position).setY(12);
  const h=css=>el('position:absolute;white-space:pre;pointer-events:none;'+css);
  hud={tempo:h('top:12px;left:14px;font-size:28px'),cajus:h('top:12px;left:44%'),volta:h('top:12px;right:14px;font-size:28px'),lista:h('top:64px;left:14px;font-size:16px'),pos:h('bottom:90px;left:18px;font-size:64px;color:#ffb000'),vel:h('bottom:12px;right:14px'),msg:h('top:28%;width:100%;text-align:center;font-size:34px;white-space:normal')};
  const b=h('bottom:40px;right:14px;width:140px;height:10px;border:2px solid #fff');hud.barra=el('height:100%;background:#ffb000','',b);
  hud.faixas=['top:0','bottom:0'].map(p=>el('position:absolute;left:0;width:100%;height:0;background:#000;transition:height .4s;pointer-events:none;'+p));
  hud.titulo=h('top:14%;width:100%;text-align:center;font-size:clamp(40px,9vw,84px);color:#ffc93c;text-shadow:0 5px 0 #2a1511');hud.titulo.textContent='Corrida RC';el('font-size:18px;color:#fff6df;text-shadow:0 2px 3px #000','toque ou aperte E para pular',hud.titulo);
  ov.addEventListener('pointerdown',()=>{if(fase==='intro'&&t>.4){fase='sofa';t=0}});
  hud.retrato=el('position:absolute;left:8px;bottom:170px;width:104px;pointer-events:none','',ov,'canvas');hud.retrato.width=220;hud.retrato.height=200;
  mapa=el('position:absolute;right:6px;bottom:64px;width:120px;pointer-events:none','',ov,'canvas');mapa.width=200;mapa.height=240;
  hud.poder=el('position:absolute;left:50%;top:58px;transform:translateX(-50%);padding:8px 18px;border-radius:14px;background:#2a1511cc;border:3px solid #ffc93c;white-space:nowrap;pointer-events:none','',ov);hud.poder.hidden=true;
  hud.junto=el('position:absolute;top:96px;right:14px;font:inherit;font-size:15px','Largar juntos (sala)',ov,'button');hud.junto.onclick=()=>window.RCNET&&RCNET({go:1});
  el('position:absolute;top:52px;right:14px;font:inherit;font-size:14px','Sair (Esc)',ov,'button').onclick=fechar;
  if(matchMedia('(pointer:coarse)').matches)[['◀','ArrowLeft','left:12px'],['▶','ArrowRight','left:90px'],['▲','ArrowUp','right:160px'],['▼','ArrowDown','right:238px'],['E','KeyE','left:45%'],['↯','Space','left:190px']].forEach(([n,c,x])=>{const bt=el('position:absolute;bottom:12px;width:68px;height:68px;border-radius:50%;background:#0006;color:#fff;font-size:24px;touch-action:none;'+x,n,ov,'button');bt.onpointerdown=()=>K[c]=true;bt.onpointerup=bt.onpointercancel=bt.onpointerleave=()=>K[c]=false});
  try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type='sawtooth';g.gain.value=0;o.connect(g).connect(a.destination);o.start();au={a,o,g}}catch(e){}
  addEventListener('keydown',tecla,true);addEventListener('keyup',tecla,true);addEventListener('resize',tam);
  if(typeof paused!=='undefined'){pausado=paused;paused=true}
  const eu=++id,loop=agora=>{if(eu!==id)return;passo(cl((agora-antes)/1000,0,.04));antes=agora;rd.render(cena,cam);sala();requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
function fechar(){id++;removeEventListener('keydown',tecla,true);removeEventListener('keyup',tecla,true);removeEventListener('resize',tam);for(const k in K)delete K[k];au&&au.a.close();au=null;rd.dispose();rd.forceContextLoss();ov.remove();if(typeof paused!=='undefined')paused=pausado}
window.RC={rede,abrir,fechar,auto:false,passo:dt=>passo(dt),estado:()=>({x:me.x,z:me.z,fase,tempo,total:cars.map(c=>+(c.total/N).toFixed(2))}),tecla:(c,v)=>K[c]=v};
// ===== entrada 2D: turma no sofá, de costas, jogando na TV =====
const SOFA=5.5;let tela2d,turmaSala=[];
const avc=document.createElement('canvas');avc.width=220;avc.height=260;
function sala(){
  const c=tela2d;c.hidden=fase!=='sofa';if(c.hidden)return;
  const W=innerWidth,H=innerHeight;if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  const x=c.getContext('2d'),suave=v=>{v=cl(v,0,1);return v*v*(3-2*v)},ink='#2a1511';
  const poli=(pts,f,l=1)=>{x.beginPath();pts.forEach(([a,b])=>x.lineTo(a,b));x.closePath();x.fillStyle=f;x.fill();if(l)x.stroke()};
  const caixa=(a,b,w,h,f,r=6)=>{x.beginPath();(x.roundRect||x.rect).call(x,a,b,w,h,r);x.fillStyle=f;x.fill();x.stroke()};
  const bola=(a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill();x.stroke()};
  const texto=(s,a,b,t2,cor='#fff6df')=>{x.font=`bold ${t2}px Trebuchet MS,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeText(s,a,b);x.fillStyle=cor;x.fillText(s,a,b);x.lineWidth=3};
  const cacto=(a,b,k)=>{caixa(a-7*k,b-60*k,14*k,60*k,'#4f9d3a',7*k);for(const d of[-1,1]){caixa(a+d*16*k-5*k,b-48*k,10*k,24*k,'#4f9d3a',5*k);caixa(a+Math.min(0,d*16*k),b-30*k,16*k,9*k,'#4f9d3a',4*k)}};
  // TV em 16:9; no fim a câmera entra nela
  const tx=366,ty=238,tw=228,th=128,e=Math.min(W/960,H/540),z=suave((t-SOFA+1.6)/1.6),liga=suave((t-1.4)/.5);
  const fim=Math.max(W/tw,H/th),esc=e+(fim-e)*z;
  x.setTransform(1,0,0,1,0,0);x.translate(W/2,H/2);x.scale(esc,esc);x.translate(-480,-(270+(ty+th/2-270)*z));
  x.strokeStyle=ink;x.lineWidth=3;x.lineJoin='round';
  // céu, mesas do deserto, pista e largada
  x.fillStyle='#6cc4f5';x.fillRect(-1500,-1500,3960,1700);x.fillStyle='#eeb567';x.fillRect(-1500,165,3960,2000);
  for(const[a,w,h]of[[-60,150,110],[130,90,140],[320,70,155],[470,120,90],[690,100,120],[880,160,135]])poli([[a-w/2,168],[a-w/4,168-h],[a+w/4,168-h],[a+w/2,168]],'#c9753f',0);
  for(const[a,b]of[[260,45],[520,58]]){x.fillStyle='#fff';x.beginPath();for(const[d,r]of[[-22,14],[0,21],[23,13]]){x.moveTo(a+d+r,b);x.arc(a+d,b,r,0,7)}x.fill()}
  poli([[600,168],[640,168],[700,200],[960,250],[960,310],[620,215]],'#6d5f66',0);
  for(const[a,b,k]of[[95,170,.9],[215,185,.7],[385,190,1.3],[440,175,.8],[900,190,.9]])cacto(a,b,k);
  for(const a of[575,855])caixa(a,55,20,180,'#30333d',2);
  caixa(575,40,300,46,'#e0334c');texto('LARGADA',725,73,30);
  caixa(680,90,92,26,'#30333d');['#ff3b30','#ffa21f','#ffa21f','#3ad06a'].forEach((f,k)=>bola(695+k*21,103,8,f));
  for(let i=0;i<22;i++){const a=i*46-20,b=50+Math.sin(i*1.3)*6+14;if(a>540&&a<860)continue;poli([[a,b],[a+32,b],[a+16,b+30]],['#e0334c','#2f8fd0','#ffc93c','#3ad06a'][i%4])}
  caixa(30,135,135,80,'#8a5a3b');texto('RC',98,170,30);texto('RACING',98,200,26);
  // deck de madeira e cerca
  x.fillStyle='#b8703c';x.fillRect(-1500,330,3960,2000);x.lineWidth=2;for(let a=-9;a<=9;a++){x.beginPath();x.moveTo(480+a*75,330);x.lineTo(480+a*165,620);x.stroke()}x.lineWidth=3;
  for(const b of[292,318])caixa(-20,b,1000,11,'#8a4f2a',3);for(let a=10;a<970;a+=95)caixa(a,275,16,72,'#8a4f2a',3);
  // estante com os carrinhos, cacto, troféu, pneus e cones
  caixa(158,240,142,146,'#8a5a3b');['#e0334c','#2f8fd0','#7a4fd8'].forEach((f,k)=>{const b=268+k*44;caixa(166,b+12,126,7,'#5a3422',2);caixa(200,b-10,56,15,f);caixa(215,b-22,26,13,f);bola(212,b+6,8,'#26242a');bola(246,b+6,8,'#26242a')});
  cacto(135,362,1.3);caixa(110,358,50,36,'#c9603a');
  caixa(618,335,70,45,'#8a5a3b');poli([[632,290],[674,290],[665,318],[658,322],[662,335],[644,335],[648,322],[641,318]],'#ffc93c');
  for(let k=0;k<3;k++)caixa(706,362-k*23,76,22,'#26242a',10);
  for(const a of[95,845]){caixa(a-32,412,64,13,'#30333d');poli([[a-22,412],[a-6,358],[a+6,358],[a+22,412]],'#ff6a1f');poli([[a-15,390],[a-10,374],[a+10,374],[a+15,390]],'#fff',0)}
  // móvel e TV
  caixa(345,378,270,32,'#8a4f2a');caixa(465,366,30,14,'#17181d',2);caixa(tx-9,ty-9,tw+18,th+18,'#17181d');
  x.fillStyle='#0b0d12';x.fillRect(tx,ty,tw,th);
  const f=rd.domElement,sw=Math.min(f.width,f.height*tw/th),sh=sw*th/tw;
  x.globalAlpha=liga;x.drawImage(f,(f.width-sw)/2,(f.height-sh)/2,sw,sh,tx,ty,tw,th);
  // tapete, jogadores de costas e sofá
  x.globalAlpha=1-z;
  poli([[240,430],[720,430],[800,535],[160,535]],'#b32c33');poli([[262,440],[698,440],[764,525],[196,525]],'#c9433f');
  const turma=online&&turmaSala.length?turmaSala.map((p,k)=>({nm:p.nm,o:k===me.vaga?outfit:typeof cleanOutfit==='function'?cleanOutfit(p.o):outfit})):[{o:outfit}];
  const n=turma.length,k2=Math.min(1,3.6/n)*.95,vao=150*k2,pega=suave((t-.5)/.8);
  turma.forEach(({o,nm},k)=>{
    const px=480+(k-(n-1)/2)*vao,pula=liga*Math.sin(t*9+k*2)*2;
    try{drawAv(avc,{...o,costas:1,pat:['estrela','coração'].includes(o.pat)?'':o.pat,top:['capuz','tunica'].includes(o.top)?o.top:''},{l:[52,168],r:[220-52+pega*4,168-pega*36]})}catch(err){}
    x.save();x.translate(px-110*k2,452-175*k2+pula);x.scale(k2,k2);x.drawImage(avc,0,0);
    const cx=180,cy=64+(1-pega)*96+40; // controle na mão
    x.lineWidth=4;caixa(cx-25,cy-13,50,28,'#30333d',12);x.beginPath();x.moveTo(cx+12,cy-13);x.lineTo(cx+20,cy-34);x.stroke();
    bola(cx-10,cy,5,'#cfd6dc');bola(cx+11,cy,5,liga>.5?'#3ad06a':'#777');bola(cx-8,cy+16,9,'#fbd0b0');
    x.restore();x.lineWidth=3;
    if(nm)texto(k===me.vaga?'Você':nm,px,448-175*k2,15);
  });
  const sl=Math.max(330,n*vao+90);
  caixa(480-sl/2,432,sl,92,'#d63a35',20);for(const d of[-1,1])caixa(480+d*sl/2-28,458,56,72,'#b32c33',16);
  texto('🎮 Pegue o controle e prepare-se para a corrida!',480,215,21);
  x.globalAlpha=1;x.setTransform(1,0,0,1,0,0);
  const p=cl(t/(SOFA-1.6),0,1),bw=Math.min(420,W*.7),bx=(W-bw)/2,by=H-42;
  x.lineWidth=4;x.strokeStyle=ink;caixa(bx,by,bw,20,'#fff6df',10);if(p>.03)caixa(bx,by,bw*p,20,'#ffc93c',10);
  texto('Carregando pista… '+Math.round(p*100)+'%',W/2,by-10,18);
}

// botão visível só no lobby
const bt=el('position:fixed;left:50%;transform:translateX(-50%);bottom:110px;z-index:40;padding:10px 18px;border-radius:12px;background:#e0334c;color:#fff;border:2px solid #2a1511;font:bold 16px Trebuchet MS,sans-serif','🏎️ Correr (B)',document.body,'button');
bt.onclick=abrir;setInterval(()=>{const menu=document.getElementById('menu');bt.hidden=!(perto()&&(window.CFG||{}).rc!==false&&menu&&menu.hidden)},400);bt.hidden=true;
})();

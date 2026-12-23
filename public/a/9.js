// ===== looks prontos (estilo aventureiro e estilo caçador), moedas de evento e loja =====
const LOOKS=(()=>{
  const m=(id,nome,desc,p)=>({id,nome,desc,p}),W='#ffffff';
  return[
   m('aventureiro','Aventureiro','jaqueta verde, short e botas',{gender:'masculino',top:'jaqueta',shirt:'#3fcf6a',pants:'#e8c872',len:'bermuda',shoeT:'bota',shoe:'#8a5a3a',hat:'nenhum',ac:'nenhum',hair:'espetado',hairc:'#2a1a14'}),
   m('guerreiro','Guerreiro','túnica de combate e calça clara',{gender:'masculino',top:'tunica',shirt:'#4f8fd8',pants:'#e8c872',hair:'curto',hairc:'#e8c872',len:'calça',shoeT:'bota',shoe:'#8a5a3a',hat:'nenhum',ac:'nenhum'}),
   m('cavaleiro','Cavalheiro','terno, gravata e óculos',{gender:'masculino',top:'terno',shirt:'#2a2a35',pants:'#2a2a35',len:'calça',shoe:'#2a2a35',shoeT:'tênis',hair:'curto',hairc:'#2a1a14',hat:'nenhum',ac:'óculos'}),
   m('moletom','Moletom','capuz e calça escura',{gender:'masculino',top:'capuz',shirt:'#9b5de5',pants:'#2a2a35',len:'calça',shoe:'#ffffff',shoeT:'tênis',hair:'curto',hairc:'#8a5a3a',hat:'nenhum',ac:'nenhum'}),
   m('ruinas','Caçador de Ruínas','chapéu, colete e lenço',{gender:'masculino',shirt:'#7a8a4a',pants:'#b49a62',len:'calça',shoe:'#5e3b20',shoeT:'bota',hair:'curto',hairc:'#4b2e1a',hat:'palha',hatc:'#b9783a',ac:'cachecol'}),
   m('arqueiro','Arqueiro da Mata','capuz verde e botas',{gender:'masculino',shirt:'#3f9a4e',pants:'#5a4328',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'curto',hairc:'#6b3d1c',hat:'gorro',hatc:'#2f7a3f',ac:'nenhum'}),
   m('monstros','Caçador de Monstros','capa vermelha e armadura',{gender:'masculino',shirt:'#4a5163',pants:'#3a3f4e',len:'calça',shoe:'#2a2a34',shoeT:'bota',hair:'curto',hairc:'#e9e2d0',hat:'nenhum',hatc:'#c0283c',ac:'capa'}),
   m('noturno','Caçador Noturno','óculos e gorro de vigia',{gender:'masculino',shirt:'#33406a',pants:'#2a2f44',len:'calça',shoe:'#1d1f2c',shoeT:'bota',hair:'curto',hairc:'#1d2a4a',hat:'gorro',hatc:'#1d2a4a',ac:'óculos'}),
   m('aventureiro-f','Aventureiro','jaqueta verde, short e botas',{gender:'feminino',top:'jaqueta',shirt:'#3fcf6a',pants:'#e8c872',len:'short',shoeT:'bota',shoe:'#8a5a3a',hat:'nenhum',ac:'nenhum',hair:'rabo',hairc:'#2a1a14'}),
   m('guerreiro-f','Guerreiro','túnica de combate e calça clara',{gender:'feminino',top:'tunica',shirt:'#4f8fd8',pants:'#f6fafa',len:'short',shoeT:'bota',shoe:'#8a5a3a',hat:'nenhum',ac:'nenhum',hair:'longo',hairc:'#e8c872'}),
   m('cavaleiro-f','Cavalheiro','terno, gravata e óculos',{gender:'feminino',top:'terno',shirt:'#2a2a35',pants:'#2a2a35',len:'calça',shoe:'#2a2a35',shoeT:'sapatilha',hair:'coque',hairc:'#2a1a14',hat:'nenhum',ac:'óculos'}),
   m('moletom-f','Moletom','capuz e calça escura',{gender:'feminino',top:'capuz',shirt:'#9b5de5',pants:'#2a2a35',len:'calça',shoe:'#ffffff',shoeT:'tênis',hair:'chiquinhas',hairc:'#8a5a3a',hat:'nenhum',ac:'nenhum'}),
   m('ruinas-f','Caçadora de Ruínas','chapéu, colete e lenço',{gender:'feminino',shirt:'#7a8a4a',pants:'#b49a62',len:'short',shoe:'#5e3b20',shoeT:'bota',hair:'trança',hairc:'#2a1a14',hat:'palha',hatc:'#b9783a',ac:'cachecol'}),
   m('arqueiro-f','Arqueira da Mata','capuz verde e botas',{gender:'feminino',shirt:'#3f9a4e',pants:'#5a4328',len:'saia',shoe:'#4a2e18',shoeT:'bota',hair:'longo',hairc:'#6b3d1c',hat:'gorro',hatc:'#2f7a3f',ac:'nenhum'}),
   m('monstros-f','Caçadora de Monstros','capa vermelha e armadura',{gender:'feminino',shirt:'#4a5163',pants:'#3a3f4e',len:'saia',shoe:'#2a2a34',shoeT:'bota',hair:'longo',hairc:'#e9e2d0',hat:'nenhum',hatc:'#c0283c',ac:'capa'}),
   m('noturno-f','Caçadora Noturna','óculos e coque',{gender:'feminino',shirt:'#33406a',pants:'#2a2f44',len:'short',shoe:'#1d1f2c',shoeT:'bota',hair:'coque',hairc:'#3a2a5a',hat:'nenhum',hatc:'#16161e',ac:'óculos gatinho'}),
   m('viking','Viking do Jacaré','couro de jacaré, pele e chifres',{gender:'masculino',shirt:'#35491f',pants:'#4a2e18',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'curto',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'viking'}),
   m('viking-f','Viking do Jacaré','couro de jacaré, pele e chifres',{gender:'feminino',shirt:'#35491f',pants:'#4a2e18',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'longo',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'viking'}),
   m('jacare','Jacaré','capuz com olhos e dentes',{gender:'masculino',shirt:'#4c8a32',pants:'#3f7a28',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'curto',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'jacare'}),
   m('jacare-f','Jacaré','capuz com olhos e dentes',{gender:'feminino',shirt:'#4c8a32',pants:'#3f7a28',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'longo',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'jacare'}),
   m('onca','Onça-pintada','capuz de onça e pintas',{gender:'masculino',shirt:'#eda22f',pants:'#c98420',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'curto',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'onca'}),
   m('onca-f','Onça-pintada','capuz de onça e pintas',{gender:'feminino',shirt:'#eda22f',pants:'#c98420',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'longo',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'onca'}),
   m('rena','Rena de Natal','galhadas e nariz vermelho',{gender:'masculino',shirt:'#8a5a32',pants:'#6b4224',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'curto',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'rena'}),
   m('rena-f','Rena de Natal','galhadas e nariz vermelho',{gender:'feminino',shirt:'#8a5a32',pants:'#6b4224',len:'calça',shoe:'#4a2e18',shoeT:'bota',hair:'longo',hairc:'#6b3d1c',hat:'nenhum',ac:'nenhum',fz:'rena'})]})();
let evCoins=0,donos=new Set(),lastCoin=null;
try{evCoins=+(localStorage.getItem('cambaleio-evento')||0)||0;JSON.parse(localStorage.getItem('cambaleio-lendarias')||'[]').forEach(i=>donos.add(i))}catch(e){}
const salvaEv=()=>{try{localStorage.setItem('cambaleio-evento',evCoins);localStorage.setItem('cambaleio-lendarias',JSON.stringify([...donos]))}catch(e){}hudEv()};
const cfgLook=id=>(window.CFG&&CFG.looks&&CFG.looks[id])||{on:/^(aventureiro|guerreiro|cavaleiro|moletom|viking|jacare|onca|rena)/.test(id),tipo:'lendaria',preco:100};
const liberado=id=>cfgLook(id).tipo!=='lendaria'||donos.has(id);
function hudEv(){const bar=document.querySelector('.hp')&&document.querySelector('.hp').parentNode;if(!bar)return;
 const on=!!(window.CFG&&CFG.recurso&&CFG.recurso[lvl]==='evento');let h=document.getElementById('hud-ev');
 if(!on&&evCoins<=0){if(h)h.remove();return}
 if(!h||h.parentNode!==bar){if(h)h.remove();h=document.createElement('div');h.id='hud-ev';h.className='hp';h.title='Moedas de evento';bar.append(h)}
 const txt='🎟️ '+evCoins+(on?' EVENTO':'');if(h.textContent!==txt){h.textContent=txt;h.classList.toggle('on',on)}}
// no mapa em modo evento, toda moeda ganha vira moeda de evento
{const _se=shortTick;shortTick=function(now){try{
  if(lastCoin===null||lastCoin>coins)lastCoin=coins;
  if(!trainMode&&window.CFG&&CFG.recurso&&CFG.recurso[lvl]==='evento'){const d=coins-lastCoin;if(d>0){evCoins+=d;coins=lastCoin;sc();salvaEv();updHud()}}
  lastCoin=coins}catch(e){}_se(now)}}
function vestir(id){const l=LOOKS.find(x=>x.id===id);if(!l)return;outfit=Object.assign({},OF0,l.p);try{localStorage.setItem('cambaleio-roupa',JSON.stringify(outfit))}catch(e){}}
{const _w=wardrobe;wardrobe=function(){
  const box=document.getElementById('wo');
  _w();
  const no=(t,txt,fn,css)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(fn)e.onclick=fn;if(css)e.style.cssText=css;return e};
  const sec=no('div','',null,'margin-bottom:10px');
  const fem=outfit.gender==='feminino',lista=LOOKS.filter(l=>l.id.endsWith('-f')===fem&&cfgLook(l.id).on&&liberado(l.id));
  if(lista.length){sec.append(no('div','Looks prontos (um toque)',null,'font-weight:bold;margin-bottom:4px'));
    const g=no('div','',null,'display:grid;grid-template-columns:1fr 1fr;gap:6px');
    lista.forEach(l=>g.append(no('button',l.nome+(cfgLook(l.id).tipo==='lendaria'?' ⭐':''),()=>{vestir(l.id);wardrobe()},'padding:8px 4px;border-radius:10px;border:2px solid #2fbf6a;background:#fff;color:#2a1511;font-size:13px')));
    sec.append(g)}
  box.prepend(sec)}}
setInterval(hudEv,300);
// ===== carteira: quando o servidor protege os valores, o que vale é o que ele manda =====
const CARTEIRA=(()=>{
 let comprando='',ativa=false,base=null,seq=0,fila=[],bonus=0;
 const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 const mandar=m=>{if(window.enviarSrv)window.enviarSrv(m)};
 function enviarGanhos(){
  if(!ativa||trainMode||!base)return;
  const g={moedas:coins-base.c,evento:evCoins-base.e,mortes:Math.max(0,ST.d-base.d),bonus};
  if(!g.moedas&&!g.evento&&!g.mortes&&!g.bonus)return;
  g.n=++seq;fila.push(g);base={c:coins,e:evCoins,d:ST.d};bonus=0;mandar(Object.assign({t:'ganho'},g))}
 setInterval(enviarGanhos,400);
 return{
  get ativa(){return ativa},
  entrada(){return{carteira:ler('cambaleio-carteira')||'',antigo:{coins,ev:evCoins,w:ST.w,r:ST.r,d:ST.d,x:ST.x,pts:myPts,donos:[...donos]}}},
  receber(m){
   if(!ativa){ativa=true}else enviarGanhos();
   if(!m.ack){fila=[];seq=0}else fila=fila.filter(g=>g.n>m.ack);
   const d=m.d,soma=k=>fila.reduce((a,g)=>a+g[k],0);
   const c=Math.max(0,d.coins+soma('moedas')),e=Math.max(0,d.ev+soma('evento'));
   if(trainMode){if(trSnap)trSnap.c=c}else coins=c;
   evCoins=e;donos=new Set(d.donos);ST.w=d.w;ST.r=d.r;ST.x=d.x;ST.d=d.d+soma('mortes');myPts=d.pts;lastCoin=null;
   base={c:coins,e:evCoins,d:ST.d};
   try{localStorage.setItem('cambaleio-carteira',m.token);localStorage.setItem('cambaleio-stats',JSON.stringify(ST))}catch(x){}
   if(!trainMode)sc();savePts();salvaEv();try{updHud()}catch(x){}
   if(mountEq&&!donos.has(mountEq)){mountEq='';salvarMont();pres({mt:''})}
    if(comprando&&donos.has(comprando)){if(/^montaria-/.test(comprando)){mountEq=comprando;salvarMont();pres({mt:mountEq})}else{vestir(comprando);pres({o:cloneOutfit()})}comprando=''}
   if(pmode==='cig'&&!wp.hidden)cigShop()},
  enviar:enviarGanhos,
  bonus(){bonus=1},
  saiu(){if(ativa)mandar({t:'saiu'})},
  comprar(id){if(!ativa)return false;comprando=id;enviarGanhos();mandar({t:'comprar',id});return true}}})();
window.CARTEIRA=CARTEIRA;

// ===== pódio do lobby: os 3 primeiros em pontos da sala, em pedestais =====
const PODX=868,_pdC=new Map();
function pdAvatar(of){const k=JSON.stringify(of);let c=_pdC.get(k);if(!c){c=document.createElement('canvas');c.width=220;c.height=260;try{drawAv(c,of)}catch(e){}_pdC.set(k,c);if(_pdC.size>40)_pdC.delete(_pdC.keys().next().value)}return c}
function topoPts(){const L=[{nm:pname,o:cloneOutfit(),pts:Math.max(0,myPts),me:1}];
 peersNow().forEach(p=>{if(p.isMe||!p.presence||!p.presence.nm)return;L.push({nm:cleanNm(p.presence.nm),o:cleanOutfit(p.presence.o),pts:Math.max(0,+p.presence.pts||0)})});
 L.sort((a,b)=>b.pts-a.pts||(a.nm<b.nm?-1:a.nm>b.nm?1:0));return L.slice(0,3)}
function drawPodiumLobby(ink){
 if(lvl>=0)return;const top=topoPts().filter(q=>q.pts>0),Y=400,t=fr;cx.save();cx.lineJoin='round';cx.lineCap='round';cx.textAlign='center';
 const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
 // placa do ranking
 cx.font='900 13px "Trebuchet MS",sans-serif';const titulo='🏆 Sala '+roomCode,tw=cx.measureText(titulo).width+22;
 cx.fillStyle='#3a2438';rr(PODX-tw/2,Y-176,tw,23,8);cx.fill();cx.strokeStyle='#ffb02e';cx.lineWidth=2.5;cx.stroke();
 cx.fillStyle='#ffd23f';cx.fillText(titulo,PODX,Y-160);
 // base de pedra
 cx.fillStyle='#8c8a98';cx.strokeStyle=ink;cx.lineWidth=2.5;rr(PODX-126,Y-10,252,10,5);cx.fill();cx.stroke();
 // [colocação, posição, altura, cor]
 [[0,0,50,'#ffd23f'],[1,-80,35,'#d6dde6'],[2,80,24,'#d8884a']].forEach(([i,dx,h,col])=>{
  const x=PODX+dx,topY=Y-10-h,q=top[i];
  cx.fillStyle='#5b6a80';cx.strokeStyle=ink;cx.lineWidth=2.5;rr(x-28,topY,56,h,4);cx.fill();cx.stroke();
  cx.fillStyle=col;rr(x-32,topY-4,64,8,4);cx.fill();cx.stroke();
  cx.font='900 14px "Trebuchet MS",sans-serif';cx.lineWidth=3;cx.strokeText(String(i+1),x,topY+19);cx.fillText(String(i+1),x,topY+19);
  if(q){const bob=Math.sin(t*.06+i*2)*1.5;cx.drawImage(pdAvatar(q.o),x-26,topY-60+bob,52,61);
   cx.font='bold 11px "Trebuchet MS",sans-serif';const tx=q.nm.slice(0,8)+' · '+q.pts,w=Math.min(78,cx.measureText(tx).width+10);
   cx.fillStyle='rgba(20,10,18,.75)';rr(x-w/2,topY-78,w,15,5);cx.fill();cx.fillStyle=q.me?'#ffd23f':'#fff3dc';cx.fillText(tx,x,topY-67,w-6);
   if(i===0){cx.font='16px sans-serif';cx.fillText('👑',x,topY-82)}}});
 cx.restore()}
{const _dh4=drawHub;drawHub=function(ink,c){_dh4(ink,c);try{drawPodiumLobby(ink)}catch(e){}}}

// ---- novos atalhos: caminho por cima das árvores e vórtice dentro da piscina ----
function addChest(key,x,y,tr){const b=Bodies.rectangle(x,y-16,40,32,{isStatic:true,isSensor:true});b.label='chest';b.plugin={open:cdone.has(key)?1:0,key,tr};Composite.add(world,b)}
function spawnTreeways(n){treeways=[];const L=LV[n];if(!L||isMap())return;const P=L.p,N=P.length;
 const mk=(x,y,w)=>{const b=Bodies.rectangle(x+w/2,y+11,w,22,{isStatic:true,friction:.8});b.label='tcrown';b.plugin={};Composite.add(world,b)};
 const plan=(i,e)=>{const q=P[i],t=P[e];if(!q||!t||q[2]<300||e<=i+1)return null;
  const gy=q[1],lx=q[0]+q[2]-100,x0=lx+175,x1=t[0]-120,top=Math.min(gy,t[1])-230;if(x1-x0<380)return null;
  const steps=Math.max(3,Math.round((x1-x0)/190)),sw=(x1-x0)/steps,cr=[{x:lx,y:gy-110,w:80}];
  for(let j=0;j<=steps;j++){const rise=gy-150-45*j,fall=t[1]-110-45*(steps-j);let y=Math.max(top,Math.max(rise,fall));if(j>0&&j<steps&&j%2)y-=16;cr.push({x:x0+j*sw,y,w:100})}
  return{i,e,gy,lx,x0:lx,x1:t[0],cr}};
 const solids=[...(L.rk||[]).map(r=>[r[0],r[1],r[2],r[3]]),...(L.lg||[]).map(g=>[g[0],g[1],g[2],200]),...(L.ms||[]).map(m=>[m[0]-m[2]/2-m[3],m[1]-m[4],m[2]+2*m[3],22+2*m[4]]),...P.map(p=>[p[0],p[1],p[2],200])];
 const free=pl=>{const a=pl.x0-20,b=pl.x1+20;
  if(routes.some(r=>r.x1!==undefined&&a<r.x1+30&&b>r.x0-30))return 0;
  if(caves.some(c=>a<c.x1+40&&b>c.x0-40))return 0;
  if((L.wt||[]).some(w=>a<w[0]+w[2]+20&&b>w[0]-20))return 0;
  if((L.gt||[]).some(g=>g[0]>a-50&&g[0]<b+50))return 0;
  return pl.cr.every(c=>!solids.some(r=>c.x-20<r[0]+r[2]&&c.x+c.w+20>r[0]&&c.y-30<r[1]+r[3]&&c.y+52>r[1]))};
 const cands=[];for(let i=1;i<N-3;i++)for(const e of[i+3,i+4]){const pl=plan(i,e);if(pl&&free(pl))cands.push(pl)}
 cands.sort((a,b)=>hs(n*5.3+a.i*1.9+a.e)-hs(n*5.3+b.i*1.9+b.e));
 cands.forEach(pl=>{if(treeways.length>=2||treeways.some(w=>pl.x0<w.x1+700&&pl.x1>w.x0-700))return;
  pl.cr.forEach(c=>mk(c.x,c.y,c.w));treeways.push(pl);routes.push({x:pl.lx+40,y:pl.gy-190,t:'ATALHO 🌳'});
  pads=pads.filter(p=>!(p.y===pl.gy&&p.x>pl.lx-40&&p.x<pl.lx+120))});
 if(!treeways.length){const rs=routes.filter(r=>r.bs&&r.bs.length),r=rs[Math.floor(rs.length/2)];
  if(r){const cr=r.bs.map(b=>{const x=b.bounds.min.x,y=b.bounds.min.y,w=b.bounds.max.x-x;Composite.remove(world,b);mk(x,y,w);return{x,y,w}});treeways.push({x0:r.x0,x1:r.x1,cr});r.t='ATALHO 🌳'}}
 treeways.forEach((w,k)=>{if(hs(n*7.7+k*3.3+1)<.3)return;const c=w.cr[Math.floor(w.cr.length/2)],t=hs(n*2.9+k*5.1);addChest(n+':tw'+k,c.x+c.w/2,c.y,t>.85?2:t>.5?1:0)})}
function drawTreeways(ink){if(!treeways.length||isMap())return;const L=LV[lvl];if(!L)return;
 treeways.forEach(w=>w.cr.forEach(c=>{const mx=c.x+c.w/2,p=L.p.find(p=>mx>=p[0]&&mx<=p[0]+p[2]),fy=p?p[1]+4:c.y+300,tw=c.w<90?14:18,len=Math.max(10,fy-c.y-14);
  cx.save();cx.lineJoin='round';
  if(p){cx.fillStyle='#7a5230';cx.fillRect(mx-tw/2,c.y+14,tw,len);cx.strokeStyle=ink;cx.lineWidth=3;cx.strokeRect(mx-tw/2,c.y+14,tw,len);
   cx.fillStyle='#7a5230';cx.beginPath();cx.moveTo(mx-tw/2,fy);cx.lineTo(mx-tw/2-12,fy+2);cx.lineTo(mx-tw/2,fy-16);cx.moveTo(mx+tw/2,fy);cx.lineTo(mx+tw/2+12,fy+2);cx.lineTo(mx+tw/2,fy-16);cx.fill()}
  else{const g=cx.createLinearGradient(0,c.y+14,0,c.y+300);g.addColorStop(0,'#7a5230');g.addColorStop(1,'rgba(122,82,48,0)');cx.fillStyle=g;cx.fillRect(mx-tw/2,c.y+14,tw,286)}
  const x=c.x-14,y=c.y-2,ww=c.w+28;cx.fillStyle='#2f7a38';cx.strokeStyle=ink;cx.lineWidth=3;
  [[.18,24,14],[.5,30,17],[.82,24,14]].forEach(([f,dy,r])=>{cx.beginPath();cx.arc(x+ww*f,y+dy,r,0,7);cx.fill();cx.stroke()});
  cx.fillStyle='#3f9a45';cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,ww,30,14);cx.fill();cx.stroke();
  cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(x+12,y+6,ww*.4,5);cx.fillStyle='#ff4f6a';[.3,.68].forEach((f,k)=>{cx.beginPath();cx.arc(x+ww*f,y+20+k*3,3.2,0,7);cx.fill()});
  cx.restore()}))}
function spawnPoolWarp(n){warps=[];const L=LV[n];if(!L||isMap())return;
 (L.wt||[]).forEach(([x,y,ww,d])=>{d=d||90;if(d<250)return;const g=(L.gt||[]).find(g=>g[0]>x+ww&&g[0]<x+ww+300);if(!g)return;const fl=y+d;
  const bad=[...(L.rk||[]).map(r=>[r[0],r[1],r[2],r[3]]),...(L.lg||[]).map(q=>[q[0],q[1],q[2],200]),...(L.hl||[]).map(h=>[h[0],fl,h[2],h[3]]),...(L.cu||[]).map(c=>[c[0],c[1],c[2],c[3]]),
   ...(L.sw||[]).map(s=>[s[0]-s[2]-45,s[1]-s[3]-45,2*s[2]+90,2*s[3]+90]),...(L.fi||[]).map(f=>[f[2],f[4],f[3]-f[2],f[5]-f[4]]),...(L.sp||[]).map(q=>[q[0]-30,q[1]-40,60,40]),
   ...(L.lev||[]).map(q=>[q[0]-35,q[1]-60,70,70]),...(L.ch||[]).map(q=>[q[0]-40,q[1]-60,80,60])];
  const ok=(px,py,m)=>!bad.some(r=>px>r[0]-m&&px<r[0]+r[2]+m&&py>r[1]-m&&py<r[1]+r[3]+m);
  for(const[f0,mg]of[[.4,55],[.4,38],[.12,38],[.12,26]])for(const py of[y+d*.42,y+d*.62,y+75,fl-60])for(let px=x+ww*f0;px<=x+ww-110;px+=24)if(ok(px,py,mg)){warps.push({x:px,y:py,ex:g[0]+95,ey:g[1]-70,gy:g[1]});const wi=warps.length-1;if(hs(n*4.3+wi*2.7+x*.01)>.25)for(let dx=0;dx<=480;dx+=24)for(const sg of[1,-1]){const q=px+sg*dx;if(q>x+60&&q<x+ww-60&&ok(q,fl-24,20)){const t=hs(n*1.7+wi*3.1);addChest(n+':pw'+wi,q,fl,t>.8?2:t>.45?1:0);return}}return}})}
function warpTick(now){if(!R||st!=='play'||!warps.length||isMap()||portCd>now)return;const t=R.t.position;
 for(const o of warps)if(Math.hypot(t.x-o.x,t.y-o.y)<40){const dx=o.ex-t.x,dy=o.ey-t.y;R.parts.forEach(q=>{Body.setPosition(q,{x:q.position.x+dx,y:q.position.y+dy});Body.setVelocity(q,{x:2,y:-8})});
  portCd=now+1200;ground=-99;tm='🌀 ATALHO DA PISCINA! O vórtice te cuspiu para fora!';tt=150;for(let i=0;i<14;i++)spl.push({x:o.ex,y:o.gy,vx:(hs(i+fr)-.5)*5,vy:-3-hs(i*3+fr)*4,t:36});break}}
function drawWarps(ink){if(!warps.length||isMap())return;const now=performance.now();
 warps.forEach(o=>{cx.save();cx.translate(o.x,o.y);cx.scale(1+Math.sin(now*.006)*.08,1+Math.sin(now*.006)*.08);cx.globalAlpha=.3;cx.fillStyle='#8ff0ff';cx.beginPath();cx.arc(0,0,44,0,7);cx.fill();cx.globalAlpha=1;
  cx.fillStyle='#0b4a6b';cx.beginPath();cx.arc(0,0,26,0,7);cx.fill();cx.lineWidth=4;cx.strokeStyle='#8ff0ff';cx.stroke();cx.rotate(now*.005);cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2.5;cx.beginPath();
  for(let a=0;a<12;a+=.3){const r=a*2;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.stroke();cx.restore();
  cx.save();cx.font='bold 12px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.lineJoin='round';cx.strokeStyle='rgba(0,0,0,.6)';cx.fillStyle='#fff';cx.strokeText('ATALHO 🌀',o.x,o.y-52);cx.fillText('ATALHO 🌀',o.x,o.y-52);
  cx.strokeText('SAÍDA 💦',o.ex,o.gy-60);cx.fillText('SAÍDA 💦',o.ex,o.gy-60);
  cx.fillStyle='rgba(80,190,235,.8)';cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.ellipse(o.ex,o.gy-3,34,7,0,0,7);cx.fill();cx.stroke();
  cx.fillStyle='rgba(220,245,255,.9)';for(let i=0;i<6;i++){const ph=((now*.0016+i/6)%1),yy=o.gy-6-Math.sin(ph*Math.PI)*34,xx=o.ex+(i-2.5)*7+Math.sin(i*2.1)*3;cx.beginPath();cx.arc(xx,yy,2.4,0,7);cx.fill()}cx.restore()})}
const _ds2=drawShort;drawShort=function(ink){_ds2(ink);espinhosAtalho();drawTreeways(ink);drawWarps(ink)};
const _st2=shortTick;shortTick=function(now){_st2(now);warpTick(now)};

// ---- loja de roupas no lobby ----
const WSX=390;
const nearWard=()=>prof<60&&!!R&&st==='play'&&lvl<0&&raceSt==='wait'&&!paused&&Math.abs(R.t.position.x-WSX)<80;
function drawWardStall(ink){
 const X=WSX,Y=400,t=fr,near=nearWard();
 cx.save();cx.lineJoin='round';cx.lineCap='round';cx.strokeStyle=ink;cx.lineWidth=2.5;
 const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
 // brilho quente de lampião
 let g=cx.createRadialGradient(X,Y-80,6,X,Y-80,120);g.addColorStop(0,'rgba(255,190,110,.5)');g.addColorStop(1,'rgba(255,190,110,0)');cx.fillStyle=g;cx.fillRect(X-130,Y-210,260,220);
 // tapete
 cx.fillStyle='#d8467a';cx.beginPath();cx.ellipse(X,Y-2,60,6,0,0,7);cx.fill();cx.stroke();
 // fundo de madeira
 cx.fillStyle='#8a5a48';cx.fillRect(X-52,Y-112,104,112);cx.strokeRect(X-52,Y-112,104,112);
 cx.strokeStyle='rgba(20,10,18,.28)';cx.lineWidth=1.5;cx.beginPath();for(let i=1;i<5;i++){cx.moveTo(X-52+i*20.8,Y-112);cx.lineTo(X-52+i*20.8,Y)}cx.stroke();
 cx.strokeStyle=ink;cx.lineWidth=2.5;
 // postes
 cx.fillStyle='#b9783f';[X-60,X+52].forEach(x=>{cx.fillRect(x,Y-132,8,132);cx.strokeRect(x,Y-132,8,132)});
 // arara com camisetas balançando
 const rodY=Y-92;cx.strokeStyle='#e8d8b8';cx.lineWidth=3;cx.beginPath();cx.moveTo(X-52,rodY);cx.lineTo(X+52,rodY);cx.stroke();cx.strokeStyle=ink;cx.lineWidth=2.2;
 [['hsl('+((t*.5)%360)+',85%,65%)',-32],[outfit.shirt,0],['hsl('+((t*.5+140)%360)+',85%,65%)',32]].forEach(([c,dx],k)=>{
  cx.save();cx.translate(X+dx,rodY);cx.rotate(Math.sin(t*.05+k*1.9)*.07);
  cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,5);cx.stroke();
  const w=26;cx.fillStyle=c;cx.beginPath();cx.moveTo(-w/2,5+w*.25);cx.lineTo(-w*.2,5);cx.lineTo(-w*.08,5+w*.12);cx.lineTo(w*.08,5+w*.12);cx.lineTo(w*.2,5);cx.lineTo(w/2,5+w*.25);cx.lineTo(w*.36,5+w*.45);cx.lineTo(w*.26,5+w*.38);cx.lineTo(w*.26,5+w*.9);cx.lineTo(-w*.26,5+w*.9);cx.lineTo(-w*.26,5+w*.38);cx.lineTo(-w*.36,5+w*.45);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='rgba(255,255,255,.55)';if(k===1){cx.fillRect(-w*.26+1,5+w*.5,w*.52-2,3);cx.fillRect(-w*.26+1,5+w*.62,w*.52-2,3)}
  cx.restore()});
 // balcão
 cx.fillStyle='#c98b4e';rr(X-58,Y-30,116,30,5);cx.fill();cx.stroke();
 cx.fillStyle='#ffd23f';cx.fillRect(X-54,Y-14,108,4);
 cx.fillStyle='#e0a56a';rr(X-62,Y-37,124,9,3);cx.fill();cx.stroke();
 // pilha de roupas, tênis e boné no balcão
 cx.fillStyle=outfit.pants;rr(X-46,Y-49,26,12,2);cx.fill();cx.stroke();cx.fillStyle=outfit.shirt;rr(X-45,Y-60,24,11,2);cx.fill();cx.stroke();
 cx.textAlign='center';cx.font='19px sans-serif';cx.fillStyle='#fff';cx.fillText('👟',X+4,Y-40);cx.fillText('🧢',X+34,Y-40);
 // toldo listrado com babado
 const aw=21.5,ax=X-64.5;
 for(let i=0;i<6;i++){cx.fillStyle=i%2?'#fff3dc':'#d8467a';cx.beginPath();cx.moveTo(ax+i*aw,Y-146);cx.lineTo(ax+(i+1)*aw,Y-146);cx.lineTo(ax+(i+1)*aw,Y-124);cx.arc(ax+(i+.5)*aw,Y-124,aw/2,0,Math.PI,false);cx.closePath();cx.fill();cx.stroke()}
 cx.fillStyle='#8a3a5a';rr(X-70,Y-154,140,11,4);cx.fill();cx.stroke();
 // placa
 placa(X,Y-184,'Roupas',ink,1);
 // brilhos
 [[-64,-118,0],[66,-150,1.7],[58,-60,3.1]].forEach(([dx,dy,ph])=>{const a=.35+.65*Math.abs(Math.sin(t*.05+ph)),r=3+3*a;cx.fillStyle='rgba(255,246,190,'+a+')';cx.beginPath();cx.moveTo(X+dx,Y+dy-r*1.6);cx.lineTo(X+dx+r*.5,Y+dy-r*.5);cx.lineTo(X+dx+r*1.6,Y+dy);cx.lineTo(X+dx+r*.5,Y+dy+r*.5);cx.lineTo(X+dx,Y+dy+r*1.6);cx.lineTo(X+dx-r*.5,Y+dy+r*.5);cx.lineTo(X+dx-r*1.6,Y+dy);cx.lineTo(X+dx-r*.5,Y+dy-r*.5);cx.closePath();cx.fill()});
 // dica ao chegar perto
 if(near){const by=Y-232+Math.sin(t*.12)*3,tx=(typeof isTouch==='function'&&isTouch())?'👕 Toque no botão':'👕 Aperte B';cx.fillStyle='rgba(0,0,0,.7)';rr(X-66,by,132,24,10);cx.fill();cx.fillStyle='#fff';cx.font='bold 13px "Trebuchet MS",sans-serif';cx.fillText(tx,X,by+17)}
 cx.restore()}
const _dh3=drawHub;drawHub=function(ink,c){_dh3(ink,c);drawWardStall(ink)};
setInterval(()=>{const b=document.getElementById('bw'),sh=nearWard()&&document.getElementById('menu').hidden&&document.getElementById('rc').hidden,d=sh?'block':'none';if(b.style.display!==d)b.style.display=d},120);

{const _op=openP;openP=function(m){const was=wp.hidden;_op(m);const on=!wp.hidden&&pmode==='rou';wp.classList.remove('out');if(on){wp.classList.remove('wr');void wp.offsetWidth;wp.classList.add('wr');wp.scrollTop=0;const w=document.getElementById('wo');w.scrollTop=0}else wp.classList.remove('wr')};
 const _cp=closeP;closeP=function(){wp.classList.remove('wr','out');_cp()};
 document.getElementById('wx').onclick=()=>{if(wp.classList.contains('wr')&&!wp.hidden){wp.classList.add('out');setTimeout(closeP,350)}else closeP()}}
{const b=document.getElementById('bw');
 b.addEventListener('click',()=>openP('rou'));
 b.addEventListener('touchend',e=>{e.preventDefault();openP('rou')},{passive:false})}
{const _wd=wardrobe;wardrobe=function(){_wd();const box=document.getElementById('wo'),pv=document.createElement('div');pv.className='wv';const cp=document.createElement('canvas');cp.width=220;cp.height=260;pv.append(cp);box.prepend(pv);
 const draw=()=>{try{drawAv(cp,outfit)}catch(e){}};draw();
 box.querySelectorAll('.o button').forEach(b=>b.addEventListener('click',()=>{draw();setTimeout(draw,0)}))}}
// ===== guarda-roupa: prévia, abas com ícones, cartões e cores =====
{let aba='boneco';
 const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
 const NOMES={masculino:'menino',feminino:'menina',tunica:'túnica'};
 const AREA={gender:[40,10,140,190],hair:[45,0,130,130],hat:[45,0,130,110],pat:[60,112,100,80],len:[58,160,104,74],shoeT:[60,190,100,46],ac:[50,45,120,130]};
 const boneco=(troca,area)=>{const c=el('canvas'),t=el('canvas'),[x,y,w,h]=area;t.width=220;t.height=260;try{drawAv(t,Object.assign({},outfit,troca))}catch(e){}c.width=w;c.height=h;c.getContext('2d').drawImage(t,x,y,w,h,0,0,w,h);return c};
 const camisa=pat=>{const c=el('canvas');c.width=c.height=80;const g=c.getContext('2d'),forma=()=>{g.beginPath();[[24,10],[34,8],[40,14],[46,8],[56,10],[74,24],[64,38],[57,34],[57,70],[23,70],[23,34],[16,38],[6,24]].forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
  g.lineJoin='round';g.strokeStyle='#2a1511';g.lineWidth=4;forma();g.fillStyle=outfit.shirt;g.fill();g.save();forma();g.clip();
  if(pat==='listras'){g.fillStyle='rgba(0,0,0,.28)';for(let y=20;y<72;y+=12)g.fillRect(0,y,80,5)}
  if(pat==='bolinhas'){g.fillStyle='#fff';[[30,30],[50,28],[40,46],[30,60],[52,58]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,4,0,7);g.fill()})}
  g.restore();forma();g.stroke();
  if(pat==='estrela'){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?6:14;g.lineTo(40+Math.cos(a)*r,42+Math.sin(a)*r)}g.closePath();g.fillStyle='#ffd23f';g.fill();g.stroke()}
  if(pat==='coração'){g.beginPath();g.moveTo(40,56);g.bezierCurveTo(18,40,28,24,40,34);g.bezierCurveTo(52,24,62,40,40,56);g.fillStyle='#ff6b8a';g.fill();g.stroke()}
  return c};
 const ABAS=[['boneco','Boneco','gender'],['cabelo','Cabelo','hair'],['chapeu','Chapéu','hat'],['blusa','Blusa','pat'],['calca','Calça','len'],['extras','Extras','ac']];
 const GRUPOS={boneco:[['Personagem','gender']],cabelo:[['Penteado','hair'],['Cor do cabelo','hairc']],chapeu:[['Chapéu','hat'],['Cor do chapéu e dos extras','hatc']],
  blusa:[['Estampa','pat'],['Cor da blusa','shirt']],calca:[['Modelo','len'],['Cor','pants'],['Calçado','shoeT'],['Cor do calçado','shoe']],extras:[['Acessório','ac'],['Cor dos extras','hatc']]};
 const salvar=()=>{try{localStorage.setItem('cambaleio-roupa',JSON.stringify(outfit))}catch(e){}};
 const escolher=(k,v)=>{if(k==='gender'){setGender(v);outfit.top=''}else{outfit[k]=v;if(k==='hat'||k==='top'||k==='shirt')outfit.fz='';if(k==='shirt'||k==='pat')outfit.top=''}salvar();pres({o:cloneOutfit()});wardrobe()};
 wardrobe=function(){
  const box=document.getElementById('wo'),velho=box.querySelector('.gr-painel'),rolagem=velho&&box.dataset.aba===aba?velho.scrollTop:0;
  box.innerHTML='';box.className='gr';box.dataset.aba=aba;
  const pv=el('div','gr-pv'),cp=el('canvas');cp.width=220;cp.height=260;try{drawAv(cp,outfit)}catch(e){}pv.append(cp);
  const abas=el('div','gr-abas'),painel=el('div','gr-painel');
  ABAS.forEach(([id,nome,k])=>{const b=el('button',aba===id?'on':'');b.type='button';b.append(k==='pat'?camisa('liso'):boneco(k==='hat'?{hat:'boné'}:k==='ac'?{ac:'óculos'}:{},AREA[k]),el('span','',nome));b.onclick=()=>{aba=id;wardrobe()};abas.append(b)});
  const grade=()=>{const g=el('div','gr-grade');painel.append(g);return g};
  const cartao=(g,img,nome,sel,fn)=>{const b=el('button','gr-item'+(sel?' s':''));b.type='button';b.append(img,el('span','',nome));if(sel)b.append(el('i','','✓'));b.onclick=fn;g.append(b)};
  const opcoes=WRf();
  GRUPOS[aba].forEach(([titulo,k])=>{painel.append(el('h4','',titulo));
   const lista=(opcoes.find(o=>o[1]===k)||[])[2]||(k==='hatc'||k==='shirt'?PAL:[]);
   if(lista[0]&&lista[0][0]==='#'){const c=el('div','gr-cores');lista.forEach(v=>{const b=el('button',outfit[k]===v?'s':'');b.type='button';b.style.background=v;b.setAttribute('aria-label',v);b.onclick=()=>escolher(k,v);c.append(b)});painel.append(c);return}
   const g=grade();lista.forEach(v=>cartao(g,k==='pat'?camisa(v):boneco({[k]:v},AREA[k]),NOMES[v]||v,outfit[k]===v,()=>escolher(k,v)))});
  if(aba==='boneco'){const fem=outfit.gender==='feminino',looks=LOOKS.filter(l=>l.id.endsWith('-f')===fem&&cfgLook(l.id).on&&liberado(l.id));
   if(looks.length){painel.append(el('h4','','Looks prontos'));const g=grade();looks.forEach(l=>cartao(g,boneco(Object.assign({},OF0,l.p),[30,0,160,240]),l.nome,Object.keys(l.p).every(k=>outfit[k]===l.p[k]),()=>{vestir(l.id);pres({o:cloneOutfit()});wardrobe()}))}
   else painel.append(el('p','','Os looks especiais são vendidos pelo Cigano, na praça.'))}
  box.append(pv,abas,painel);painel.scrollTop=rolagem}}
addEventListener('keydown',e=>{if(e.code!=='KeyB'||!document.getElementById('menu').hidden||!document.getElementById('rc').hidden)return;if(nearWard()||pmode==='rou'){e.preventDefault();openP('rou')}});

// ===== cigano do lobby: vende as roupas lendárias =====
const CIGX=150;
const nearCig=()=>prof<60&&!!R&&st==='play'&&lvl<0&&raceSt==='wait'&&!paused&&Math.abs(R.t.position.x-CIGX)<66;
let cigSel='';
const cigOutfit=l=>Object.assign({},OF0,l.p);
function montariasShop(box,no){
 const cfg=(window.CFG&&CFG.montarias)||{};
 box.append(no('div','🛸 Montarias (só enfeite, aparecem no lobby)','font-weight:bold;margin:10px 0 6px'));
 const g=no('div','','display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-bottom:8px');
 MONTS.forEach(m=>{const c=cfg[m.id]||{on:true,preco:m.preco};if(c.on===false)return;
  const tem=donos.has(m.id),eq=mountEq===m.id;
  const card=no('div','','display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px;border-radius:12px;background:rgba(40,20,30,.75);border:3px solid '+(eq?'#ffd23f':'rgba(255,255,255,.15)'));
  const img=no('canvas','','width:100%;max-width:92px;height:auto;aspect-ratio:110/70;pointer-events:none');img.width=110;img.height=70;
  {const main=cx;cx=img.getContext('2d');try{cx.fillStyle='rgba(255,255,255,.08)';cx.fillRect(0,0,110,70);{const an=ANIM[m.id]||/formiga|urso/.test(m.id);cx.save();if(an){cx.translate(55,66);cx.scale(.6,.6);drawMont(m.id,0,0,'#2a1511',1)}else drawMont(m.id,55,40,'#2a1511',1);cx.restore()}}catch(e){}finally{cx=main}}
  const b=no('button',tem?(eq?'Guardar':'Montar'):c.preco+' 🎟️','width:100%;padding:6px 4px;border-radius:10px;border:2px solid #ff9a1f;font-weight:bold;color:#2a1511;background:'+(tem?'#8ff0a8':evCoins>=c.preco?'#ffd23f':'#ddd'));
  card.append(img,no('div',m.nome,'font-size:11.5px;text-align:center;line-height:1.15;flex:1'),b);
  b.onclick=e=>{e.stopPropagation();
   if(!tem){if(evCoins<c.preco){b.textContent='Faltam '+(c.preco-evCoins)+' 🎟️';return}
    if(CARTEIRA.comprar(m.id)){b.textContent='Comprando…';return}
    evCoins-=c.preco;donos.add(m.id);salvaEv()}
   mountEq=eq?'':m.id;salvarMont();pres({mt:mountEq});cigShop()};
  g.append(card)});
 box.append(g)}
function cigShop(){
 const box=document.getElementById('wo'),topo=box.scrollTop;box.innerHTML='';box.className='';
 const no=(t,txt,css,cls)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(css)e.style.cssText=css;if(cls)e.className=cls;return e};
 const lend=LOOKS.filter(l=>cfgLook(l.id).on&&cfgLook(l.id).tipo==='lendaria');
 // prévia grande, igual ao guarda-roupa
 const pv=no('div','','','wv'),cp=no('canvas');cp.width=220;cp.height=260;const nome=no('div','','font-weight:bold;font-size:13px;margin-top:4px');pv.append(cp,nome);box.append(pv);
 const ver=l=>{try{drawAv(cp,l?cigOutfit(l):outfit)}catch(e){}nome.textContent=l?l.nome:'Seu visual'};
 box.append(no('div','“Tenho peças raras da estrada. Toque numa para provar!”','font-style:italic;margin-bottom:8px'));
 box.append(no('div','🎟️ Suas moedas de evento: '+evCoins,'font-weight:bold;margin-bottom:8px'));
 if(!lend.length)box.append(no('div','Nenhuma roupa lendária à venda agora.'));
 const g=no('div','','display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-bottom:8px');
 lend.forEach(l=>{const c=cfgLook(l.id),tem=donos.has(l.id),sel=cigSel===l.id;
  const card=no('div','','display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px;border-radius:12px;cursor:pointer;background:rgba(40,20,30,.75);border:3px solid '+(sel?'#ffd23f':'rgba(255,255,255,.15)'));
  const img=no('canvas','','width:100%;max-width:92px;height:auto;aspect-ratio:220/260;pointer-events:none');img.width=220;img.height=260;try{drawAv(img,cigOutfit(l))}catch(e){}
  const b=no('button',tem?'Vestir':c.preco+' 🎟️','width:100%;padding:6px 4px;border-radius:10px;border:2px solid #ff9a1f;font-weight:bold;color:#2a1511;background:'+(tem?'#8ff0a8':evCoins>=c.preco?'#ffd23f':'#ddd'));
  card.append(img,no('div',l.nome+(l.id.endsWith('-f')?' (menina)':''),'font-size:11.5px;text-align:center;line-height:1.15;flex:1'),b);
  card.onclick=()=>{cigSel=l.id;[...g.children].forEach(x=>x.style.borderColor='rgba(255,255,255,.15)');card.style.borderColor='#ffd23f';ver(l)};
  b.onclick=e=>{e.stopPropagation();cigSel=l.id;if(!donos.has(l.id)){if(evCoins<c.preco){card.onclick();b.textContent='Faltam '+(c.preco-evCoins)+' 🎟️';return}if(CARTEIRA.comprar(l.id)){b.textContent='Comprando…';cigSel=l.id;return}evCoins-=c.preco;donos.add(l.id);salvaEv()}vestir(l.id);pres({o:cloneOutfit()});cigShop()};
  g.append(card)});
 box.append(g);montariasShop(box,no);box.append(no('div','Ganhe moedas de evento jogando nos portais em modo evento.','font-size:12px;opacity:.7'));
 ver(lend.find(l=>l.id===cigSel));box.scrollTop=topo}
{const _op=openP;openP=function(m){if(m!=='cig')return _op(m);if(paused&&pmode===m){closeP();return}
 paused=true;pmode=m;wp.hidden=false;wp.classList.remove('wr','out','shop');void wp.offsetWidth;wp.classList.add('wr');for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;
 wp.querySelector('h3').textContent='🔮 Cigano: roupas lendárias';cigSel='';cigShop();wp.scrollTop=0;document.getElementById('wo').scrollTop=0}}
function drawCigano(ink){
 if(lvl>=0)return;const X=CIGX,Y=400,t=fr;cx.save();cx.lineJoin='round';cx.lineCap='round';cx.textAlign='center';cx.strokeStyle=ink;cx.lineWidth=2.5;
 const rr=(x,y,w,h,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r)};
 const poly=(p,c)=>{cx.fillStyle=c;cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(X+x,Y+y):cx.moveTo(X+x,Y+y));cx.closePath();cx.fill();cx.stroke()};
 const oval=(x,y,rx,ry,c)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(X+x,Y+y,rx,ry,0,0,7);cx.fill();cx.stroke()};
 // tenda
 poly([[-62,0],[-52,-96],[0,-132],[52,-96],[62,0]],'#5b2a6e');
 poly([[-30,0],[-22,-98],[0,-132],[22,-98],[30,0]],'#2c1330');
 poly([[-60,-92],[0,-136],[60,-92],[50,-84],[36,-94],[24,-84],[12,-94],[0,-84],[-12,-94],[-24,-84],[-36,-94],[-50,-84]],'#e0a82e');
 // cigano: corpo, colete, faixa, cabeça, lenço, bigode e argola
 poly([[-18,-24],[-14,-60],[14,-60],[18,-24]],'#f6fafa');
 poly([[-16,-24],[-13,-60],[-4,-60],[-7,-24]],'#2f7a5a');poly([[16,-24],[13,-60],[4,-60],[7,-24]],'#2f7a5a');
 oval(0,-73,13,14,'#d9a077');
 poly([[-14,-77],[-12,-90],[0,-94],[12,-90],[14,-77]],'#c0283c');poly([[12,-80],[22,-68],[15,-66]],'#c0283c');
 cx.fillStyle=ink;[-5,5].forEach(x=>{cx.beginPath();cx.arc(X+x,Y-73,1.8,0,7);cx.fill()});
 cx.lineWidth=3;cx.strokeStyle='#2a1a14';cx.beginPath();cx.moveTo(X-8,Y-64);cx.quadraticCurveTo(X-3,Y-69,X,Y-66);cx.quadraticCurveTo(X+3,Y-69,X+8,Y-64);cx.stroke();
 cx.strokeStyle='#ffd23f';cx.lineWidth=2;cx.beginPath();cx.arc(X-13,Y-66,3.5,0,7);cx.stroke();cx.strokeStyle=ink;cx.lineWidth=2.5;
 // balcão com toalha e bola de cristal
 cx.fillStyle='#8a3a5a';rr(X-44,Y-30,88,30,4);cx.fill();cx.stroke();
 cx.fillStyle='#ffd23f';for(let i=-36;i<=36;i+=12){cx.beginPath();cx.arc(X+i,Y-20,2.5,0,7);cx.fill()}
 const g=cx.createRadialGradient(X+22,Y-42,2,X+22,Y-42,24);g.addColorStop(0,'rgba(170,230,255,'+(.7+.25*Math.sin(t*.07))+')');g.addColorStop(1,'rgba(170,140,255,0)');cx.fillStyle=g;cx.fillRect(X-2,Y-66,48,44);
 oval(22,-42,11,11,'#a9d8ff');
 // placa
 placa(X,Y-152,'Cigano',ink,1);
 if(nearCig()){const by=Y-198+Math.sin(t*.12)*3,tx=(typeof isTouch==='function'&&isTouch())?'🔮 Toque no botão':'🔮 Aperte B';cx.fillStyle='rgba(0,0,0,.75)';rr(X-66,by,132,24,10);cx.fill();cx.fillStyle='#fff';cx.font='bold 13px "Trebuchet MS",sans-serif';cx.fillText(tx,X,by+17)}
 cx.restore()}

// ===== decoração de Natal do lobby (NATAL=false desliga) =====
const natalOn=()=>!(window.CFG&&CFG.natal===false);
function drawArvore(ink,x,s){
 const t=fr;cx.save();cx.translate(x,400);cx.scale(s,s);cx.lineJoin='round';cx.strokeStyle=ink;cx.lineWidth=2.5;
 cx.fillStyle='#7a4a2a';cx.fillRect(-9,-20,18,20);cx.strokeRect(-9,-20,18,20);
 [[-16,52,56],[-48,44,52],[-80,34,48]].forEach(([y,w,h])=>{cx.fillStyle='#247a3c';cx.beginPath();cx.moveTo(-w,y);cx.quadraticCurveTo(0,y+12,w,y);cx.lineTo(0,y-h);cx.closePath();cx.fill();cx.stroke()});
 [[-30,-24],[4,-19],[31,-25],[-17,-50],[20,-52],[-6,-78],[14,-86],[-12,-98],[2,-44]].forEach(([bx,by],i)=>{cx.fillStyle=['#ff4d5e','#ffd23f','#5ad1ff'][i%3];cx.globalAlpha=.65+.35*Math.sin(t*.08+i*1.7);cx.beginPath();cx.arc(bx,by,4,0,7);cx.fill();cx.globalAlpha=1;cx.stroke()});
 cx.fillStyle='#ffd23f';cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:12;cx.lineTo(Math.cos(a)*r,-132+Math.sin(a)*r)}cx.closePath();cx.fill();cx.stroke();
 [[-44,22,'#e0334c','#ffd23f'],[-20,15,'#2a7fbf','#fff'],[28,19,'#fff3dc','#e0334c']].forEach(([px,w,c,f])=>{cx.fillStyle=c;cx.fillRect(px,-w,w,w);cx.strokeRect(px,-w,w,w);cx.fillStyle=f;cx.fillRect(px+w/2-2,-w,4,w)});
 cx.restore()}
function drawNatal(ink){
 if(!natalOn()||lvl>=0)return;const t=fr,mx=R?R.t.position.x:0,x0=Math.max(-40,mx-760),x1=Math.min(3400,mx+1500);
 cx.save();cx.lineCap='round';
 // neve leve
 cx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){const fx=x0+((hs(i+11)*2300+Math.sin(t*.02+i)*14)%(x1-x0)),fy=95+((hs(i+29)*305+t*(.35+hs(i+41)*.35))%305);cx.beginPath();cx.arc(fx,fy,1.4+hs(i+5),0,7);cx.fill()}
 cx.restore();
}
{const _dh5=drawHub;drawHub=function(ink,c){_dh5(ink,c);try{drawNatal(ink);drawCigano(ink)}catch(e){}}}
{const b=document.getElementById('bc');
 b.addEventListener('click',()=>openP('cig'));
 b.addEventListener('touchend',e=>{e.preventDefault();openP('cig')},{passive:false})}
setInterval(()=>{const b=document.getElementById('bc'),sh=nearCig()&&document.getElementById('menu').hidden&&document.getElementById('rc').hidden,d=sh?'block':'none';if(b.style.display!==d)b.style.display=d},120);
addEventListener('keydown',e=>{if(e.code!=='KeyB'||!document.getElementById('menu').hidden||!document.getElementById('rc').hidden)return;if(nearCig()||pmode==='cig'){e.preventDefault();openP('cig')}});

// ===== fachadas temáticas dos portais =====
function pincel(px,ink){
 const caminho=p=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(px+x,y):cx.moveTo(px+x,y));cx.closePath()};
 const fim=c=>{cx.fillStyle=c;cx.fill();cx.strokeStyle=ink;cx.lineWidth=2.5;cx.stroke()};
 return{poly:(p,c)=>{caminho(p);fim(c)},
  box:(x,y,w,h,c,r)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,px+x,y,w,h,r||2);fim(c)},
  el:(x,y,rx,ry,c,a)=>{cx.beginPath();cx.ellipse(px+x,y,rx,ry,a||0,0,7);fim(c)},
  linha:(x1,y1,x2,y2,c,w,curva)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(px+x1,y1);cx.quadraticCurveTo(px+(x1+x2)/2+(curva||0),(y1+y2)/2,px+x2,y2);cx.stroke()}}}
// Pântano do Jacaré: palafitas, telhado de palha, jacaré, taboas e água
function fachadaPantano(px,ink){
 const p=pincel(px,ink);
 const palha=(x,y,w,h)=>{p.poly([[x-w,y],[x,y-h],[x+w,y],[x+w*.66,y-5],[x+w*.33,y+6],[x,y-4],[x-w*.33,y+6],[x-w*.66,y-5]],'#b89a4a');[-.55,-.2,.2,.55].forEach(k=>p.linha(x,y-h+4,x+w*k,y-3,'#7a6428',1.5))};
 [-78,78].forEach(d=>{
  [-17,17].forEach(k=>p.box(d+k-4,330,8,66,'#5a3d24'));p.linha(d-17,340,d+17,388,'#5a3d24',5);p.linha(d+17,340,d-17,388,'#5a3d24',5);
  p.box(d-24,244,48,92,'#7d6a3e',4);[-12,0,12].forEach(k=>p.linha(d+k,246,d+k,334,'rgba(30,20,10,.5)',2));p.box(d-29,330,58,9,'#5a3d24');
  p.el(d,284,11,13,'#2c2112');p.el(d,284,6,8,'#d6ff6a');palha(d,248,36,66);
  [[-18,262],[16,318]].forEach(([x,y])=>p.el(d+x,y,9,5,'#6a8a3a'))});
 p.box(-60,246,120,148,'#66603a',6);for(let x=-46;x<60;x+=16)p.linha(x,248,x,392,'rgba(25,18,8,.45)',2);
 [-58,48].forEach(x=>p.box(x,244,10,150,'#4a3420',3));palha(0,248,76,62)}
function frentePantano(px,ink){
 const p=pincel(px,ink),pisca=fr%170<8;
 // jacaré sobre a porta
 p.el(0,246,40,19,'#4f9a3a');[-24,24].forEach(x=>{p.el(x,230,12,12,'#4f9a3a');if(!pisca){p.el(x,229,7,7,'#ffe14a');p.el(x,229,2,6,'#1a140c')}else p.linha(x-6,229,x+6,229,'#1a140c',2.5)});
 p.box(-31,248,62,20,'#62b047',10);[-9,9].forEach(x=>p.el(x,253,3,2.5,'#24421c'));
 for(let x=-27;x<27;x+=9)p.poly([[x,267],[x+9,267],[x+4.5,277]],'#fff8e6');
 [-40,-28,28,40].forEach(x=>p.el(x,244,3,3,'#3a7a2c'));
 // água, vitórias-régias, taboas e cipó de musgo
 [-86,86].forEach(x=>{p.el(x,397,40,7,'#4a7a5a');p.el(x-12,396,11,3.5,'#62b047');p.el(x+14,398,8,3,'#62b047')});
 [-104,-94,-62,64,96,106].forEach((x,i)=>{const h=36+(i*13)%26,b=Math.sin(fr*.03+i)*2.5;p.linha(x,398,x+b,398-h,'#4f7a2c',3,b);p.box(x+b-3.5,398-h-4,7,17,'#7a4a24',4)});
 [[-52,276,34],[52,282,44],[-92,252,30],[92,256,24]].forEach(([x,y,c],i)=>p.linha(x,y,x+Math.sin(fr*.03+i)*3,y+c,'#7a9a4a',4,4))}

// ===== placas douradas e lojas maiores =====
function placa(x,y,txt,ink,on){cx.save();cx.font='900 15px "Trebuchet MS",sans-serif';cx.textAlign='center';cx.lineJoin='round';const w=cx.measureText(txt).width+30;
 const r=(a,b,c,d,e)=>{cx.beginPath();(cx.roundRect||cx.rect).call(cx,a,b,c,d,e)};
 r(x-w/2,y-15,w,30,9);cx.fillStyle=on?'#1f5a43':'#5a5470';cx.fill();cx.strokeStyle=ink;cx.lineWidth=6;cx.stroke();cx.strokeStyle=on?'#ffc83d':'#b9b4c4';cx.lineWidth=3;cx.stroke();
 [-1,1].forEach(k=>{cx.beginPath();cx.arc(x+k*w/2,y,6,0,7);cx.fillStyle=on?'#ffc83d':'#b9b4c4';cx.fill();cx.strokeStyle=ink;cx.lineWidth=2;cx.stroke()});
 cx.lineWidth=4;cx.strokeStyle=ink;cx.strokeText(txt,x,y+5);cx.fillStyle=on?'#ffe9a8':'#e8e4ee';cx.fillText(txt,x,y+5);cx.restore()}
{const maior=(fn,gx)=>function(ink){cx.save();cx.translate(gx,400);cx.scale(1.12,1.12);cx.translate(-gx,-400);try{fn(ink)}finally{cx.restore()}};
 drawWardStall=maior(drawWardStall,WSX);drawCigano=maior(drawCigano,CIGX)}

// ===== cenário do lobby: cidade no céu =====
function drawCidade(ink,x0,x1,mx){
 const t=fr,gy=400;cx.save();cx.lineJoin='round';cx.lineCap='round';
 const box=(x,y,w,h,c,r)=>{cx.fillStyle=c;cx.beginPath();(cx.roundRect||cx.rect).call(cx,x,y,w,h,r||0);cx.fill()};
 const el=(x,y,rx,ry,c)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill()};
 const poly=(p,c)=>{cx.fillStyle=c;cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fill()};
 const vis=(x,m)=>x>x0-m&&x<x1+m;
 // céu
 let g=cx.createLinearGradient(0,-200,0,gy);g.addColorStop(0,'#0b1566');g.addColorStop(.45,'#1f5fc4');g.addColorStop(.8,'#7fd8e6');g.addColorStop(1,'#d8f6e8');
 cx.fillStyle=g;cx.fillRect(x0,-700,x1-x0,gy+700);
 for(let i=0;i<60;i++){const x=x0+hs(i+3)*(x1-x0),y=-150+hs(i+17)*300;cx.globalAlpha=.4+.6*Math.abs(Math.sin(t*.03+i));el(x,y,1.3,1.3,'#fff')}cx.globalAlpha=1;
 // lua
 g=cx.createRadialGradient(880,80,60,880,80,150);g.addColorStop(0,'rgba(140,210,255,.45)');g.addColorStop(1,'rgba(140,210,255,0)');cx.fillStyle=g;cx.fillRect(730,-70,300,300);
 el(880,80,92,92,'#5fb4f0');[[845,55,17],[910,40,11],[862,120,23],[925,108,9],[830,98,8]].forEach(([x,y,r])=>el(x,y,r,r*.85,'#4a9ce0'));
 // rochas distantes
 for(let x=Math.floor(x0/190)*190;x<x1+190;x+=190){const h=90+hs(x)*120,w=34+hs(x+2)*30;cx.globalAlpha=.55;box(x,320-h,w,h,'#2d5fae',10);box(x-12,320-h*.7,w*.6,18,'#2d5fae',7);box(x+w*.6,320-h*.45,w*.7,16,'#2d5fae',7)}cx.globalAlpha=1;
 // nuvens
 for(let x=Math.floor(x0/130)*130;x<x1+130;x+=130){const y=322+hs(x+5)*30,d=Math.sin(t*.01+x)*6;cx.globalAlpha=.9;el(x+d,y,70,30,'#fff');el(x+40+d,y-18,38,28,'#fff');el(x-34+d,y-8,34,22,'#eefaff')}cx.globalAlpha=1;
 cx.strokeStyle=ink;cx.lineWidth=2;
 const ilha=(x,y,w)=>{poly([[x-w,y],[x+w,y],[x+w*.55,y+34],[x+w*.1,y+68],[x-w*.5,y+40]],'#6a5a8a');cx.stroke();box(x-w-4,y-10,2*w+8,14,'#eef8ff',7);cx.stroke()};
 // ilha do balão
 [190,1900].forEach(ix=>{if(!vis(ix,120))return;const y=232+Math.sin(t*.02+ix)*4;ilha(ix,y,78);
  [-52,-26,48].forEach((d,i)=>{box(ix+d-3,y-24,6,16,'#6b4226');poly([[ix+d-16,y-20],[ix+d,y-52-i*4],[ix+d+16,y-20]],'#2f8a5a');cx.stroke()});
  const by=y-92+Math.sin(t*.035)*5;cx.beginPath();cx.moveTo(ix,by+26);cx.lineTo(ix-8,y-28);cx.moveTo(ix,by+26);cx.lineTo(ix+22,y-28);cx.stroke();
  el(ix+8,by,42,30,'#fff3dc');cx.stroke();el(ix+8,by,15,30,'#e0334c');cx.stroke();box(ix-4,y-30,28,20,'#a5683a',4);cx.stroke()});
 // ilha da casa nevada
 [1390,2450].forEach(ix=>{if(!vis(ix,130))return;const y=262+Math.sin(t*.02+ix)*4;ilha(ix,y,86);
  box(ix-50,y-70,100,62,'#f7b6cc',3);cx.stroke();poly([[ix-62,y-68],[ix,y-124],[ix+62,y-68]],'#c0392b');cx.stroke();poly([[ix-24,y-102],[ix,y-124],[ix+24,y-102],[ix+10,y-106],[ix,y-99],[ix-11,y-107]],'#fff');
  box(ix-74,y-92,24,84,'#fbe0ea',2);cx.stroke();poly([[ix-80,y-90],[ix-62,y-134],[ix-44,y-90]],'#8a4fe0');cx.stroke();
  box(ix-12,y-42,24,34,'#6b3d1c',10);cx.stroke();[-34,34].forEach(d=>{box(ix+d-9,y-52,18,18,'#ffe58a',4);cx.stroke()})});
 const M='#f4f1ea',S='#c9c6d6';
 // árvore de Natal no centro da praça
 drawArvore(ink,PODX,1.75);
 // jardim, mureta e balões
 cx.fillStyle='#6fbf4a';cx.fillRect(x0,388,x1-x0,12);
 for(let x=Math.floor(x0/120)*120;x<x1+120;x+=120){if(Math.abs(x-PODX)<60)continue;
  box(x,372,120,7,'#e0b64a',3);cx.stroke();box(x+4,362,13,38,S,3);cx.stroke();box(x+1,356,19,8,M,3);cx.stroke()}
 for(let x=Math.floor(x0/240)*240+75;x<x1+100;x+=240){if(Math.abs(x-PODX)<170)continue;
  [[-14,390,13],[0,382,16],[15,390,12]].forEach(([d,y,r])=>el(x+d,y,r,r*.85,'#2f8a3f'));[[-12,386],[2,377],[14,391]].forEach(([d,y])=>el(x+d,y,3,3,'#fff'))}
 [255,515,765,1000,1260,1500,1850].forEach((x,n)=>{if(!vis(x,40))return;const y=346+(n%2)*10,cor=['#e0334c','#2f9a5a','#ff6bb0'][n%3];cx.strokeStyle='#fff';cx.lineWidth=5;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,398);cx.stroke();el(x,y,17,17,'#fff');cx.strokeStyle=cor;cx.lineWidth=5;cx.beginPath();for(let k=0;k<=26;k++){const a=k*.45,r=k*.55;cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}cx.stroke();cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,17,0,7);cx.stroke()});
 [270,510,1010,1370,2000].forEach((x,n)=>{if(!vis(x,60))return;[['#ff6bb0',-12,-78],['#b48cff',8,-96],['#5ad1ff',20,-68]].forEach(([c,dx,dy],i)=>{const bx=x+dx+Math.sin(t*.03+i+n)*3,by=372+dy;cx.lineWidth=1;cx.beginPath();cx.moveTo(x,372);cx.lineTo(bx,by+14);cx.stroke();cx.lineWidth=2;el(bx,by,11,14,c);cx.stroke();el(bx-4,by-5,2.5,4,'rgba(255,255,255,.7)')})});
 cx.restore()}
// piso do lobby: calçada de pedra, tapete e emblema
{const _tr=terrain;terrain=function(x,y,w,c){const L=LV[lvl];if(!L||!L.hub)return _tr(x,y,w,c);
 cx.save();const pg=cx.createLinearGradient(0,y,0,y+170);pg.addColorStop(0,'#b9bdd0');pg.addColorStop(1,'#e6e3ea');cx.fillStyle=pg;cx.fillRect(x,y,w,400);
 cx.beginPath();cx.rect(x,y,w,400);cx.clip();cx.strokeStyle='rgba(70,70,110,.18)';cx.lineWidth=1.5;cx.beginPath();
 [18,42,72,108,150].forEach(d=>{cx.moveTo(x,y+d);cx.lineTo(x+w,y+d)});for(let k=Math.floor((x-300)/90)*90;k<x+w+300;k+=90){cx.moveTo(k,y);cx.lineTo(k+(k-PODX)*.45,y+170)}cx.stroke();
 [[300,80,'#eef0f6'],[255,67,'#c9cddd'],[215,56,'#f2f1f6'],[110,29,'#dfe1ec']].forEach(([rx,ry,cor])=>{cx.fillStyle=cor;cx.beginPath();cx.ellipse(PODX,y+78,rx,ry,0,0,7);cx.fill();cx.strokeStyle='#e0b64a';cx.lineWidth=2.5;cx.stroke()});
 cx.fillStyle='#e0b64a';cx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?.38:1;cx.lineTo(PODX+Math.cos(a)*100*r,y+78+Math.sin(a)*27*r)}cx.closePath();cx.fill();
 for(let k=Math.floor(x/37)*37;k<x+w;k+=37){if(hs(k)<.45)continue;cx.fillStyle=['#e0334c','#ffd23f','#3a8fe0','#2f9a5a'][Math.floor(hs(k+1)*4)];cx.fillRect(k,y+8+hs(k+2)*120,5,3)}
 cx.fillStyle='#2a1511';cx.fillRect(x,y-1,w,3);cx.restore()}}

// cartão do jogador no HUD: retrato e apelido
{const h=document.getElementById('hud'),pt=document.createElement('div'),cv2=document.createElement('canvas'),nm=document.createElement('div');pt.id='hpt';nm.id='hnm';cv2.width=220;cv2.height=260;pt.append(cv2);h.prepend(pt,nm);let ant='';
 const at=()=>{try{const n=pname||'Jogador',k=JSON.stringify(outfit)+n;if(k===ant)return;ant=k;nm.textContent=n;drawAv(cv2,outfit)}catch(e){ant=''}};at();setInterval(at,500)}

// ===== música de Natal: sinos, guizos e baixo (Jingle Bells, domínio público) =====
function jingleNatal(c,dest,t0){
 const B=60/112,F={C:261.63,D:293.66,E:329.63,F:349.23,G:392},
  mel='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4';
 const nota=(f,t,d,g,tipo)=>{const o=c.createOscillator(),v=c.createGain();o.type=tipo||'sine';o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(dest);o.start(t);o.stop(t+d+.05)};
 let t=t0;
 mel.split(' ').forEach(p=>{const f=F[p[0]]*2,d=+p.slice(1)*B;nota(f,t,Math.max(.35,d*1.3),.16);nota(f*2.76,t,.22,.028);nota(f/2,t,d,.045,'triangle');t+=d});
 const ruido=c.createBuffer(1,Math.floor(c.sampleRate*.07),c.sampleRate),a=ruido.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
 const baixo=[130.81,130.81,130.81,130.81,174.61,130.81,146.83,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81];
 baixo.forEach((f,i)=>{const q=t0+i*4*B;nota(f/2,q,B*1.6,.14,'triangle');nota(f*.749,q+2*B,B*1.4,.09,'triangle')});
 for(let i=0;i<baixo.length*8;i++){const s=c.createBufferSource(),h=c.createBiquadFilter(),v=c.createGain();s.buffer=ruido;h.type='highpass';h.frequency.value=6500;v.gain.value=i%2?.05:.1;s.connect(h);h.connect(v);v.connect(dest);s.start(t0+i*B/2)}
 return t}

// ===== títulos por vitórias e mortes =====
const TITULOS_PADRAO=[{"id":"estreante","nome":"Estreante","icone":"🌱","tipo":"vitorias","meta":1,"raridade":"comum","desc":"Cruzou a chegada em primeiro pela primeira vez.","on":true},{"id":"veloz","nome":"Pé de Vento","icone":"💨","tipo":"vitorias","meta":5,"raridade":"raro","desc":"Já sabe o caminho do pódio.","on":true},{"id":"campeao","nome":"Campeão","icone":"🏆","tipo":"vitorias","meta":15,"raridade":"epico","desc":"Os rivais já decoraram as suas costas.","on":true},{"id":"lenda","nome":"Lenda da Pista","icone":"👑","tipo":"vitorias","meta":50,"raridade":"lendario","desc":"Ninguém cambaleia tão rápido.","on":true},{"id":"tropecao","nome":"Tropeção","icone":"🤕","tipo":"mortes","meta":10,"raridade":"comum","desc":"Todo mundo cai. Você cai com estilo.","on":true},{"id":"gato","nome":"Sete Vidas","icone":"🐱","tipo":"mortes","meta":50,"raridade":"raro","desc":"Caiu, levantou, caiu de novo.","on":true},{"id":"tombos","nome":"Rei dos Tombos","icone":"💫","tipo":"mortes","meta":150,"raridade":"epico","desc":"O chão já te chama pelo nome.","on":true},{"id":"fenix","nome":"Fênix","icone":"🔥","tipo":"mortes","meta":500,"raridade":"lendario","desc":"Quinhentas quedas e nenhuma desistência.","on":true}];
const RARIDADE={comum:['Comum','#cfd6e0'],raro:['Raro','#5ad1ff'],epico:['Épico','#c88bff'],lendario:['Lendário','#ffd23f']};
const TIPOT={vitorias:['w','vitórias'],mortes:['d','mortes'],corridas:['r','corridas']};
const titulos=()=>(window.CFG&&Array.isArray(CFG.titulos)?CFG.titulos:TITULOS_PADRAO).filter(t=>t.on!==false&&RARIDADE[t.raridade]&&TIPOT[t.tipo]);
const progresso=t=>ST[TIPOT[t.tipo][0]]|0;
const ler=(k,p)=>{try{const v=localStorage.getItem(k);return v===null?p:v}catch(e){return p}};
const gravar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let escolhaT=ler('cambaleio-titulo','');   // '' = automático, 'nenhum' = escondido
function tituloAtual(){if(escolhaT==='nenhum')return null;const meus=titulos().filter(t=>progresso(t)>=t.meta),e=meus.find(t=>t.id===escolhaT);if(e)return e;
 const ordem=Object.keys(RARIDADE);return meus.sort((a,b)=>ordem.indexOf(b.raridade)-ordem.indexOf(a.raridade)||b.meta-a.meta)[0]||null}
function drawTitulo(t,x,y){if(!t)return;const cor=RARIDADE[t.raridade][1],txt=(t.icone?t.icone+' ':'')+t.nome;cx.save();cx.font='800 11px "Trebuchet MS",sans-serif';cx.textAlign='center';const w=cx.measureText(txt).width+16;
 if(t.raridade==='lendario'){cx.shadowColor=cor;cx.shadowBlur=8+Math.sin(fr*.1)*4}
 cx.beginPath();(cx.roundRect||cx.rect).call(cx,x-w/2,y-9,w,17,8);cx.fillStyle='rgba(20,16,44,.9)';cx.fill();cx.strokeStyle=cor;cx.lineWidth=1.5;cx.stroke();cx.shadowBlur=0;cx.fillStyle=cor;cx.fillText(txt,x,y+3.5);cx.restore()}
{const _pg=paintGhost;paintGhost=function(g,ink){_pg(g,ink);const t=g.tl&&titulos().find(q=>q.id===g.tl);if(t&&g.cur)drawTitulo(t,g.cur[15],g.cur[16]-75)}}
// painel dos títulos
{const no=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
 const b=no('button','🏅');b.id='ttb';b.type='button';b.title='Títulos';b.setAttribute('aria-label','Títulos');
 const tela=no('div',null,'tit');tela.id='tit';tela.hidden=true;document.body.append(b,tela);
 const fechar=()=>{tela.hidden=true;paused=!document.getElementById('menu').hidden};
 const montar=()=>{const rola=tela.firstChild?tela.firstChild.scrollTop:0,caixa=no('div',null,'tc'),atual=tituloAtual(),todos=titulos(),x=no('button','✕','tx');x.onclick=fechar;
  const topo=no('div',null,'th');topo.append(no('h3','🏅 Títulos'),x);caixa.append(topo,no('p','🥇 '+(ST.w|0)+' vitórias  •  💀 '+(ST.d|0)+' mortes  •  🏁 '+(ST.r|0)+' corridas','tst'));
  const modo=no('div',null,'tm');[['','Automático (o mais raro)'],['nenhum','Esconder título']].forEach(([v,r])=>{const q=no('button',r,escolhaT===v?'on':'');q.onclick=()=>{escolhaT=v;gravar('cambaleio-titulo',v);montar()};modo.append(q)});caixa.append(modo);
  Object.entries({vitorias:'Conquistas de corrida',mortes:'Conquistas de tombos',corridas:'Conquistas de participação'}).forEach(([tipo,nome])=>{const l=todos.filter(t=>t.tipo===tipo).sort((a,b)=>a.meta-b.meta);if(!l.length)return;caixa.append(no('h4',nome));
   l.forEach(t=>{const p=progresso(t),tem=p>=t.meta,uso=atual&&atual.id===t.id,c=no('div',null,'tcard'+(tem?'':' off'));c.style.setProperty('--c',RARIDADE[t.raridade][1]);
    const info=no('div',null,'ti'),bar=no('div',null,'tb'),f=no('i');f.style.width=Math.min(100,p/t.meta*100)+'%';bar.append(f);
    info.append(no('b',t.nome),no('small',RARIDADE[t.raridade][0],'tr'),no('span',t.desc),bar,no('small',(tem?'Conquistado':'Faltam '+(t.meta-p))+' • '+Math.min(p,t.meta)+'/'+t.meta+' '+TIPOT[t.tipo][1]));
    const q=no('button',uso?'Em uso':tem?'Usar':'🔒');q.disabled=!tem||uso;q.onclick=()=>{escolhaT=t.id;gravar('cambaleio-titulo',t.id);montar()};
    c.append(no('div',t.icone,'tic'),info,q);caixa.append(c)})});
  tela.replaceChildren(caixa);caixa.scrollTop=rola};
 b.onclick=()=>{if(!tela.hidden)return fechar();closeP();paused=true;for(const k in keys)keys[k]=0;btn.l=btn.r=btn.j=btn.d=btn.g=0;tela.hidden=false;montar()};
 tela.onclick=e=>{if(e.target===tela)fechar()};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!tela.hidden)fechar()});
 // aviso de título novo + envio do título para os outros jogadores
 let vistos=ler('cambaleio-titulos-vistos',null),enviado='';vistos=vistos===null?null:vistos.split(',');
 setInterval(()=>{try{
  const meus=titulos().filter(t=>progresso(t)>=t.meta);
  if(vistos===null){vistos=meus.map(t=>t.id);gravar('cambaleio-titulos-vistos',vistos.join())}
  const novos=meus.filter(t=>!vistos.includes(t.id));
  if(novos.length&&!document.getElementById('tit-novo')&&document.getElementById('menu').hidden){const t=novos[0],a=no('div');a.id='tit-novo';a.style.setProperty('--c',RARIDADE[t.raridade][1]);
   a.append(no('small','NOVO TÍTULO!'),no('b',t.icone+' '+t.nome),no('span',t.desc));document.body.append(a);setTimeout(()=>a.remove(),4500);SFX.play('win');vistos.push(t.id);gravar('cambaleio-titulos-vistos',vistos.join())}
  const t=tituloAtual(),dados={tl:t?t.id:'',tw:ST.w|0,td:ST.d|0},sig=JSON.stringify(dados)+(RM?roomCode:'-');
  if(RM&&sig!==enviado){enviado=sig;pres(dados)}
 }catch(e){}},1000)}

// ---- loja de equipamentos: painel redesenhado ----
petshop=function(){
 const box=document.getElementById('wo');box.innerHTML='';
 const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
 const top=el('div','sh-top');top.append(el('div','sh-coin','<i>🪙</i>'+coins));
 if(sling){const am=el('div','sh-am','🪨 '+ammo+'/20');const pp=el('div','sh-pips');for(let k=0;k<20;k++)pp.append(el('u',k<ammo?'on':''));am.append(pp);top.append(am)}
 box.append(top);
 if(shopMsg)box.append(el('div','sh-msg'+(/insuf/i.test(shopMsg)?' bad':''),shopMsg));
 const item=(ic,nome,desc,pr,fn,off)=>{
  const c=el('div','sh-it');c.append(el('div','sh-ic',ic));c.append(el('div','sh-tx','<b>'+nome+'</b><span>'+desc+'</span>'));
  const b=el('button','sh-bt');b.type='button';
  if(off){b.textContent=off;b.disabled=true}
  else{b.textContent='🪙 '+pr;if(coins<pr)b.classList.add('poor');
   b.onclick=()=>{if(coins<pr)shopMsg='Moedas insuficientes!';else{coins-=pr;sc();fn();shopMsg='Comprado!'}updHud();petshop()}}
  c.append(b);box.append(c)};
 item('🪃','Baladeira','Mira automática nos bichos do mapa. Vem com 3 pedras.',10,()=>{sling=1;ammo=Math.min(20,ammo+3)},sling?'✓ Comprada':'');
 item('🪨','Pacote de pedras','+5 pedras de munição (máx. 20). Exige a baladeira.',2,()=>{ammo=Math.min(20,ammo+5)},!sling?'🔒 Bloqueado':ammo>=20?'Cheio':'');
 box.append(el('div','sh-tip',sling?'🎯 Aperte <b>X</b> (ou 🪨) quando houver um bicho por perto, com o alvo vermelho.<br>Só acerta os bichos do mapa, nunca jogadores.':'Compre a baladeira para poder atirar nos bichos do mapa.'))};

load(0);loop();openMenu();
setInterval(()=>{const want=started&&document.getElementById('menu').hidden&&lvl<0&&raceSt!=='go'&&raceSt!=='count';try{SFX.music(want)}catch(e){}},500);
setInterval(()=>{try{const amz=started&&document.getElementById('menu').hidden&&lvl>=0&&!paused&&(isMap()||(TM&&TM.n==='Amazônia'));let un=0,pr=0;
 if(amz&&R){const p=R.t.position;un=p.y>560?1:0;const L=LV[lvl],end=L&&L.g?L.g[0]:0;pr=end>0?Math.max(0,Math.min(1,p.x/end)):0}
 SFX.amb(!!amz,un,pr);
 SFX.mapa(started&&!paused&&document.getElementById('menu').hidden&&(raceSt==='count'||raceSt==='go')&&(typeof natalOn!=='function'||natalOn())?lvl:null);
 SFX.swamp(!!(started&&document.getElementById('menu').hidden&&lvl===100&&!paused))}catch(e){}},250);


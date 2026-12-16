
// ---- desenha a capa com os personagens do próprio jogo ----
(()=>{
const c=document.getElementById('cpi');if(!c)return;
const g=c.getContext('2d'),ink='#2a1511';
const sky=g.createLinearGradient(0,0,0,630);sky.addColorStop(0,'#3f7fd0');sky.addColorStop(1,'#ffd9a8');g.fillStyle=sky;g.fillRect(0,0,1120,630);
g.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<12;i++){g.beginPath();g.moveTo(560,250);const a=i*Math.PI/6;g.arc(560,250,900,a,a+.22);g.fill()}
const hill=(col,d)=>{g.fillStyle=col;g.fill(new Path2D(d))};
hill('#5c9a52','M0 430Q200 300 440 420T880 380T1120 400V630H0Z');
hill('#3f7d3a','M0 500Q280 390 560 480T1120 450V630H0Z');
hill('#85463b','M0 570Q330 525 660 560T1120 545V630H0Z');
g.lineWidth=7;g.strokeStyle=ink;g.beginPath();g.moveTo(1040,556);g.lineTo(1040,330);g.stroke();
for(let y=0;y<3;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?ink:'#fff';g.fillRect(960+x*20,332+y*20,20,20)}
const base={...outfit,gender:'masculino',hair:'curto',len:'bermuda',ac:'nenhum',pat:'liso',shoeT:'tênis',neg:0};
const av=document.createElement('canvas');av.width=220;av.height=260;
[[{shirt:'#ff8fab',pants:'#9b5de5',gender:'feminino',hair:'chiquinhas',hairc:'#7a3f1d',len:'saia',hat:'laço',hatc:'#e0334c'},40,300,1.05,-.16],
 [{shirt:'#ffd23f',pants:'#1f86a6',hat:'boné',hatc:'#e0334c',pat:'estrela'},430,275,1.28,.1],
 [{shirt:'#4fc27a',pants:'#3a2438',hat:'gorro',hatc:'#7a4fd8',pat:'listras'},750,320,1,.2]
].forEach(([o,x,y,k,r])=>{drawAv(av,{...base,...o},{l:[34,96],r:[186,104],m:'feliz'});g.save();g.translate(x+110*k,y+130*k);g.rotate(r);g.drawImage(av,-110*k,-130*k,220*k,260*k);g.restore()});
const done=()=>{document.getElementById('cpb')&&(document.getElementById('cpb').style.backgroundImage='url('+c.toDataURL('image/jpeg',.7)+')')};
const logo=document.querySelector('#mc h1 svg').cloneNode(true);logo.removeAttribute('style');logo.setAttribute('width','900');logo.setAttribute('height','520');
const img=new Image();img.onload=()=>{g.drawImage(img,300,-8,520,520*520/900);done()};img.onerror=done;
img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(logo));
})();

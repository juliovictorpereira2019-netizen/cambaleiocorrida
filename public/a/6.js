
/* ================= CHAT DA SALA ================= */
(function(){
const menu=document.getElementById('menu');
const W=document.createElement('div');W.id='chw';W.hidden=true;
W.innerHTML='<button id="chb" type="button" aria-label="Chat" title="Chat (T)">💬<i hidden>0</i></button><div id="chf" aria-live="polite"></div>'+
'<div id="chp" hidden role="dialog" aria-label="Chat da sala"><div class="ch-h"><h4>💬 Chat</h4><small></small><button class="ch-x" type="button" aria-label="Fechar chat">✕</button></div>'+
'<div id="chl"></div><div class="ch-q"></div>'+
'<div class="ch-f"><input id="chi" type="text" maxlength="120" placeholder="Diga algo… (Enter envia)" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="send" aria-label="Mensagem"><button id="chs" type="button" aria-label="Enviar">➤</button></div></div>';
document.body.appendChild(W);
const $=s=>W.querySelector(s);
const btn=$('#chb'),badge=btn.querySelector('i'),feed=$('#chf'),pan=$('#chp'),list=$('#chl'),inp=$('#chi'),title=pan.querySelector('h4'),cnt=pan.querySelector('small');
['👋','😂','🔥','👏','😮','GG'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{send(t==='GG'?'GG! 🏆':t);};pan.querySelector('.ch-q').appendChild(b)});

const clean=v=>String(v==null?'':v).replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,120);
const hue=n=>'hsl('+hueOf(n)+',80%,68%)';
let unread=0,lastSend=0,lastId=0,myOut=[],known={},lastRoom=null,offNoted=false;
const BUB={};
const isOpen=()=>!pan.hidden;

function addMsg(name,text,me,sys){
  const d=document.createElement('div');d.className='cm'+(me?' me':'')+(sys?' sys':'');
  if(sys)d.textContent=text;else{const b=document.createElement('b');b.textContent=name;b.style.color=hue(name);const s=document.createElement('span');s.textContent=text;d.append(b,s)}
  const near=list.scrollHeight-list.scrollTop-list.clientHeight<40;
  list.appendChild(d);while(list.children.length>60)list.removeChild(list.firstChild);
  if(near||me)list.scrollTop=list.scrollHeight;
  if(sys)return;
  BUB[name]={t:text,at:performance.now(),until:performance.now()+6000,lines:null};
  if(!isOpen()){
    const f=document.createElement('div');f.className='cf';const b=document.createElement('b');b.textContent=name;b.style.color=hue(name);f.append(b,document.createTextNode(text));
    feed.appendChild(f);while(feed.children.length>3)feed.removeChild(feed.firstChild);const ms=Math.min(10000,4000+70*String(text).length);f.style.animationDelay='0s,'+(ms-500)+'ms';setTimeout(()=>f.remove(),ms);
    if(!me){unread++;badge.textContent=unread>9?'9+':unread;badge.hidden=false}
  }
}
function send(raw){
  const txt=clean(raw);if(!txt)return false;
  const now=Date.now();
  if(now-lastSend<700){inp.classList.remove('nope');void inp.offsetWidth;inp.classList.add('nope');return false}
  lastSend=now;
  const me=(typeof pname==='string'&&pname)||'Jogador';
  addMsg(me,txt,true,false);
  if(typeof RM!=='undefined'&&RM){
    lastId=Math.max(Date.now(),lastId+1);myOut.push({i:lastId,x:txt});myOut=myOut.slice(-4);pres({ch:myOut});
  }else if(!offNoted){offNoted=true;addMsg('',' Sem conexão em tempo real: só você vê as mensagens.',false,true)}
  return true;
}
function open(focus){
  pan.hidden=false;btn.classList.add('on');unread=0;badge.hidden=true;feed.innerHTML='';
  try{for(const k in keys)keys[k]=0}catch(e){}
  try{btn.blur();}catch(e){}
  list.scrollTop=list.scrollHeight;
  if(focus!==false)setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},30);
}
function close(){pan.hidden=true;btn.classList.remove('on');try{inp.blur()}catch(e){}}
function doSend(){if(send(inp.value))inp.value=''}
btn.onclick=()=>isOpen()?close():open();
pan.querySelector('.ch-x').onclick=close;
$('#chs').onclick=()=>{doSend();try{inp.focus({preventScroll:true})}catch(e){}};

// o chat captura o teclado enquanto você digita: o jogo não recebe as teclas
addEventListener('keydown',e=>{
  if(document.activeElement!==inp)return;
  e.stopImmediatePropagation();
  if(e.isComposing)return;
  if(e.key==='Enter'){e.preventDefault();doSend()}
  else if(e.key==='Escape'){e.preventDefault();close()}
},true);
addEventListener('keyup',e=>{if(document.activeElement===inp)e.stopImmediatePropagation()},true);
// T abre o chat
addEventListener('keydown',e=>{
  if(e.code!=='KeyT'||e.ctrlKey||e.metaKey||e.altKey||W.hidden)return;
  const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT'))return;
  const tut=document.getElementById('tut'),wp=document.getElementById('wp');
  if((tut&&!tut.hidden)||(wp&&!wp.hidden))return;
  e.preventDefault();open();
});

// recebe mensagens dos outros jogadores (a presença de cada um carrega as últimas mensagens)
setInterval(()=>{
  if(W.hidden)return;
  try{
    if(typeof roomCode!=='undefined'&&roomCode!==lastRoom){
      if(lastRoom!==null){addMsg('','Você entrou na sala "'+roomCode+'"',false,true);}
      lastRoom=roomCode;known={};myOut=[];offNoted=false;title.textContent='💬 Sala '+roomCode;
    }
    const ps=(typeof RM!=='undefined'&&RM)?peersNow():[];
    cnt.textContent='👥 '+Math.max(1,ps.length)+(RM?'':' · offline');
    for(const p of ps){
      if(p.isMe)continue;
      const raw=p.presence&&p.presence.ch;
      const items=Array.isArray(raw)?raw.filter(m=>m&&typeof m.i==='number'&&isFinite(m.i)&&typeof m.x==='string').slice(-4):[];
      const mx=items.reduce((a,m)=>Math.max(a,m.i),0);
      if(!(p.peer in known)){known[p.peer]=mx;continue}
      const nw=items.filter(m=>m.i>known[p.peer]).sort((a,b)=>a.i-b.i);
      if(nw.length){known[p.peer]=mx;const nm=cleanNm(p.presence.nm);nw.forEach(m=>{const t=clean(m.x);if(t)addMsg(nm,t,false,false)})}
    }
  }catch(e){}
},400);

// balões de fala sobre os personagens
function wrap(t,max){
  const ws=t.split(' '),out=[];let cur='';
  const fit=s=>cx.measureText(s).width<=max;
  for(let w of ws){
    while(!fit(w)&&w.length>1){let k=w.length-1;while(k>1&&!fit(w.slice(0,k)))k--;if(cur){out.push(cur);cur=''}out.push(w.slice(0,k));w=w.slice(k)}
    const tr=cur?cur+' '+w:w;if(fit(tr))cur=tr;else{out.push(cur);cur=w}
  }
  if(cur)out.push(cur);
  if(out.length>3){out.length=3;out[2]=out[2].replace(/.{0,2}$/,'…')}
  return out;
}
function bubble(name,x,y){
  const b=BUB[name];if(!b)return;
  const now=performance.now();if(now>b.until){delete BUB[name];return}
  cx.save();cx.font='bold 13px "Trebuchet MS","Segoe UI",sans-serif';
  if(!b.lines){b.lines=wrap(b.t,150);b.w=Math.max(...b.lines.map(l=>cx.measureText(l).width))+18}
  const lh=16,h=b.lines.length*lh+10,w=b.w,a=Math.min(1,(b.until-now)/600),pop=Math.min(1,(now-b.at)/160);
  cx.globalAlpha=a;cx.translate(x,y);const sc=.6+.4*pop+(pop<1?0:0);cx.scale(sc,sc);
  cx.lineJoin='round';cx.lineWidth=2.5;cx.strokeStyle='#2a1511';cx.fillStyle='rgba(255,252,244,.97)';
  cx.beginPath();(cx.roundRect||cx.rect).call(cx,-w/2,-h,w,h,10);cx.fill();cx.stroke();
  cx.beginPath();cx.moveTo(-6,-1.5);cx.lineTo(0,8);cx.lineTo(6,-1.5);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(-6,-1);cx.lineTo(0,8);cx.lineTo(6,-1);cx.stroke();
  cx.fillStyle='#fffcf4';cx.fillRect(-5,-3.5,10,4);
  cx.fillStyle='#2a1511';cx.textAlign='center';cx.textBaseline='middle';
  b.lines.forEach((l,i)=>cx.fillText(l,0,-h+5+lh/2+i*lh));
  cx.restore();
}
const own=()=>{try{if(R&&typeof pname==='string'&&BUB[pname||'Jogador'])bubble(pname||'Jogador',R.h.position.x,R.h.position.y-34+(lvl<0?prof:0))}catch(e){}};
try{
  const _dh=drawHub;drawHub=function(ink,c){_dh(ink,c);own()};
  const _dg=drawGhosts;drawGhosts=function(ink){_dg(ink);if(raceSt==='count'||raceSt==='go')own()};
  const _pg=paintGhost;paintGhost=function(g,ink){_pg(g,ink);try{if(g&&g.cur&&g.nm)bubble(g.nm,g.cur[15],g.cur[16]-34)}catch(e){}};
}catch(e){}

// o chat só aparece depois de entrar (menu fechado)
const sync=()=>{W.hidden=!menu.hidden;if(W.hidden)close()};
new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['hidden']});sync();
window.cambaleioChat={open,close,send};
})();

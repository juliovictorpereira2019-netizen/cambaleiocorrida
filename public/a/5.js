
/* ================= TUTORIAL DE DICAS ================= */
(function(){
const KEY='cambaleio-tutorial-ok';
let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch(e){}
const touch=()=>matchMedia('(pointer:coarse)').matches;
const kb=t=>'<kbd>'+t+'</kbd>';

const flagSq=(()=>{let s='';for(let r=0;r<3;r++)for(let c=0;c<6;c++)s+='<rect x="'+(62+c*8)+'" y="'+(32+r*8)+'" width="8" height="8" fill="'+((r+c)%2?'#1a0e15':'#fff')+'"/>';return s})();
const art1='<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+
'<circle cx="160" cy="38" r="46" fill="#fff6c8" opacity=".35"/>'+
'<path d="M0 112Q70 70 140 104T320 92V150H0Z" fill="#2d7a62" opacity=".85"/>'+
'<rect y="125" width="320" height="25" fill="#5a3a3a"/><rect y="125" width="320" height="4" fill="#3f7d3a"/>'+
'<line x1="62" y1="28" x2="62" y2="125" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/><circle cx="62" cy="27" r="4" fill="#ffd23f"/>'+
'<g class="fl">'+flagSq+'</g>'+
'<g font-family="Trebuchet MS,Arial,sans-serif" font-weight="800" text-anchor="middle">'+
'<rect x="152" y="79" width="46" height="46" rx="4" fill="#cfd6e4" stroke="#1a0e15" stroke-width="3"/><text x="175" y="110" font-size="20" fill="#2a1511">2º</text><text class="pts" x="175" y="70" font-size="15" fill="#ffd23f">+2</text>'+
'<rect x="200" y="62" width="46" height="63" rx="4" fill="#ffd23f" stroke="#1a0e15" stroke-width="3"/><text x="223" y="100" font-size="22" fill="#2a1511">1º</text><text class="pts" x="223" y="52" font-size="18" fill="#fff">+3</text>'+
'<rect x="248" y="92" width="46" height="33" rx="4" fill="#d98b4a" stroke="#1a0e15" stroke-width="3"/><text x="271" y="116" font-size="18" fill="#2a1511">3º</text><text class="pts" x="271" y="83" font-size="15" fill="#ffd23f">+1</text></g>'+
'<g><rect class="cf" x="120" y="0" width="6" height="6" fill="#ff4d5e"/><rect class="cf" x="190" y="0" width="6" height="6" fill="#7fffee" style="animation-delay:-1s"/><rect class="cf" x="250" y="0" width="6" height="6" fill="#ffd23f" style="animation-delay:-2s"/><rect class="cf" x="290" y="0" width="6" height="6" fill="#fff" style="animation-delay:-.5s"/></g></svg>';

const art2k='<div><div class="kg"><span></span><kbd class="kk d2">W</kbd><span></span><kbd class="kk">A</kbd><kbd class="kk d3">S</kbd><kbd class="kk d4">D</kbd><kbd class="kk d2 sp">ESPAÇO</kbd></div></div>';
const art2t='<div class="pad"><div><i>◀</i><i>▶</i></div><div><i>▼</i><i>▲</i></div></div>';
const art3='<div class="pt3"><div class="gr"></div><div class="pl">🔒</div><div class="pr"></div><div class="rn">🏃</div><div class="en">__EN__</div></div>';
const art4='<div class="bx"><div class="q">?</div>'+
[['⚡','-78px','-34px','0s'],['🎈','78px','-30px','.8s'],['🚀','-60px','34px','1.6s'],['🦘','62px','38px','2.4s'],['🛡️','0px','-56px','3.2s']].map(a=>'<s style="--x:'+a[1]+';--y:'+a[2]+';animation-delay:'+a[3]+'">'+a[0]+'</s>').join('')+'</div>';
const art5='<div class="tiles"><div><em>🪢</em>Corda</div><div><em>🧗</em>Parede</div><div><em>🔼</em>Mola</div><div><em>📦</em>Caixa</div></div>';
const art6='<div class="hs"><div class="hr"><span>❤️</span><span>❤️</span><span>❤️</span></div><div class="cr"><i>🪙</i>Moedas<i>🪙</i></div></div>';

const steps=()=>{const T=touch();return[
{g:'linear-gradient(#ffb347,#ff7a3c 55%,#b8416a)',art:art1,t:'Bem-vindo ao Cambaleio! 🏁',
 p:'Todo mundo larga junto na mesma fase. Quem tocar a bandeira primeiro, vence!',
 rows:[['🥇','<b>1º lugar</b> ganha 3 pontos'],['🥈','<b>2º lugar</b> ganha 2 pontos'],['🥉','<b>3º lugar</b> ganha 1 ponto'],['⭐','<b>Bônus +1 ponto:</b> pegue <b>todas as chaves</b> 🗝️, abra <b>todos os atalhos</b> 🚪 e chegue na bandeira']]},
{g:'linear-gradient(#4f8fd8,#9cc4f0)',art:T?art2t:art2k,t:'Mexa-se!',
 p:T?'Use os botões na tela para controlar o seu personagem.':'Use o teclado para controlar o seu personagem.',
 rows:T?[['◀ ▶','<b>Andar</b> para os lados'],['▲','<b>Pular</b>'],['▼','<b>Mergulhar</b> (e descer na água)']]
       :[[kb('A')+kb('D'),'<b>Andar</b> (ou ◀ ▶)'],[kb('Espaço'),'<b>Pular</b> (ou W / ▲)'],[kb('S'),'<b>Mergulhar</b> (ou ▼)']]},
{g:'linear-gradient(#2a1a5a,#7a4fd8)',art:art3.replace('__EN__',T?'toque em <span style="font-size:18px">🚪</span>':kb('ENTER')+' para entrar'),t:'Largue pelo portal',
 p:'No lobby, ande até um portal brilhante e entre para abrir a corrida.',
 rows:[['🌀','Cada mapa leva <b>5 jogadores</b>: com 5 livres na sala, quem apertar <b>Iniciar</b> larga o <b>grupo de 5</b> ao mesmo tempo (a sala comporta até 25)'],['🔒','Portais com <b>cadeado</b> ainda não abriram'],['👥','Use o <b>mesmo código de sala</b> para correr com os amigos'],['💬','<b>Chat:</b> '+(T?'toque em 💬':'aperte '+kb('T'))+' para falar com a sala']]},
{g:'linear-gradient(#1d5a73,#2b8aa3)',art:art4,t:'Pegue as caixas ❓',
 p:'Cada caixa guarda um poder. Gelo, Inversor, Lentidão, Bomba e Raio acertam <b>um rival por perto</b>: quanto mais perto e alinhado, maior a chance de acertar!',
 rows:T?[['🎯','Toque para <b>usar o poder</b> guardado'],['🪨','<b>Atirar pedra</b> quando o botão aparecer'],['🤚','Segure para <b>puxar caixas</b>']]
       :[[kb('F')+kb('Q'),'<b>Usar o poder</b> guardado'],[kb('X'),'<b>Atirar pedra</b>'],[kb('E')+kb('Shift'),'Segure para <b>empurrar e puxar</b> caixas']],
 chips:['⚡ Velocidade','🎈 Balão','🚀 Jetpack','🦘 Canguru','🛡️ Escudo']},
{g:'linear-gradient(#3f7d3a,#1f4a2a)',art:art5,t:'Domine o percurso',
 p:'A floresta é cheia de truques. Aprenda a usar cada um:',
 rows:[['🪢','<b>Cordas</b> te agarram sozinhas'],['🧗','Paredes com <b>pinos coloridos</b> dá para escalar'],['🔼','<b>Molas</b> te lançam lá no alto'],['📦','<b>Caixas</b> podem ser empurradas e puxadas']]},
{g:'linear-gradient(#b8416a,#5a2a4a)',art:art6,t:'Cuide dos corações',
 p:'Você começa com 3 corações. Cuidado com o que encostar!',
 rows:[['💥','Armadilhas, bichos e quedas <b>tiram 1 coração</b>'],['🛡️','O <b>escudo</b> te protege de tudo isso'],['🛒','Gaste moedas na <b>Loja de Equipamentos</b> '+(T?'(toque em 🛒)':'(aperte '+kb('B')+' perto dela)')+' e compre baladeira e pedras'],['👕','Troque a <b>roupa</b> na <b>loja de roupas</b> do lobby '+(T?'(toque em 👕)':'('+kb('B')+')')]]}
]};

const C=document.createElement('div');C.id='tut';C.hidden=true;
C.setAttribute('role','dialog');C.setAttribute('aria-modal','true');C.setAttribute('aria-labelledby','tt-h');
C.innerHTML='<div class="tt-card"><div class="tt-top"><span class="tt-ct"></span><button class="tt-skip" type="button">Pular ✕</button></div>'+
'<div class="tt-bar"><i></i></div><div class="tt-stage"></div><div class="tt-body"></div>'+
'<div class="tt-foot"><button class="tt-prev" type="button" aria-label="Voltar">◀</button><div class="tt-dots" role="tablist"></div><button class="tt-next" type="button"></button></div>'+
'<label class="tt-chk"><input type="checkbox"> Não mostrar de novo ao entrar</label></div>';
document.body.appendChild(C);
const $=s=>C.querySelector(s);
const stage=$('.tt-stage'),body=$('.tt-body'),ct=$('.tt-ct'),bar=$('.tt-bar i'),prev=$('.tt-prev'),next=$('.tt-next'),dots=$('.tt-dots'),chk=$('.tt-chk input'),card=$('.tt-card');

let S=[],i=0,lastFocus=null;
function render(dir){
  const s=S[i],n=S.length;
  C.style.setProperty('--d',dir||1);
  stage.style.setProperty('--g',s.g);
  stage.innerHTML='<div class="tt-art" aria-hidden="true">'+s.art+'</div>';
  body.style.animation='none';void body.offsetWidth;body.style.animation='';
  body.innerHTML='<h2 id="tt-h">'+s.t+'</h2><p class="tt-p">'+s.p+'</p><ul class="tt-rows">'+s.rows.map(r=>'<li><span class="ic">'+r[0]+'</span><span>'+r[1]+'</span></li>').join('')+'</ul>'+(s.chips?'<div class="chips">'+s.chips.map(c=>'<span>'+c+'</span>').join('')+'</div>':'');
  ct.innerHTML='Dica <b>'+(i+1)+'</b> de '+n;
  bar.style.width=((i+1)/n*100)+'%';
  prev.disabled=i===0;
  const last=i===n-1;next.textContent=last?'Bora correr! 🏁':'Próxima ▶';next.classList.toggle('fin',last);
  dots.innerHTML='';S.forEach((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Dica '+(k+1));if(k===i)b.className='on';b.onclick=()=>go(k);dots.appendChild(b)});
}
function go(k){if(k<0||k>=S.length||k===i)return;const d=k>i?1:-1;i=k;render(d)}
function save(){try{localStorage.setItem(KEY,'1')}catch(e){}seen=true}
function open(){
  if(!C.hidden)return;
  S=steps();i=0;chk.checked=false;lastFocus=document.activeElement;render(1);C.hidden=false;
  addEventListener('keydown',onKey,true);addEventListener('keyup',onKey,true);
  setTimeout(()=>next.focus({preventScroll:true}),60);
}
function close(done){
  if(C.hidden)return;
  if(done||chk.checked)save();
  C.hidden=true;removeEventListener('keydown',onKey,true);removeEventListener('keyup',onKey,true);
  try{if(lastFocus&&lastFocus.focus&&lastFocus.offsetParent!==null&&lastFocus.tagName!=='INPUT')lastFocus.focus({preventScroll:true})}catch(e){}
}
function onKey(e){
  // o tutorial captura o teclado: o jogo não recebe teclas enquanto ele está aberto
  e.stopImmediatePropagation();
  if(e.type!=='keydown')return;
  const tgt=e.target,native=tgt&&(tgt.tagName==='BUTTON'||tgt.tagName==='INPUT');
  if(e.key==='Escape'){e.preventDefault();close(false)}
  else if(e.key==='ArrowRight'){e.preventDefault();i===S.length-1?close(true):go(i+1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}
  else if((e.key==='Enter'||e.key===' ')&&!native){e.preventDefault();i===S.length-1?close(true):go(i+1)}
  else if(e.key==='Tab'){
    const f=[...C.querySelectorAll('button:not([disabled]),input')];if(!f.length)return;
    const a=document.activeElement,ix=f.indexOf(a);
    if(e.shiftKey&&(ix<=0)){e.preventDefault();f[f.length-1].focus()}
    else if(!e.shiftKey&&(ix===f.length-1||ix<0)){e.preventDefault();f[0].focus()}
  }else if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();
}
next.onclick=()=>{i===S.length-1?close(true):go(i+1)};
prev.onclick=()=>go(i-1);
$('.tt-skip').onclick=()=>close(false);
C.addEventListener('mousedown',e=>{if(e.target===C)close(false)});
// deslizar no celular
let tx=null;
card.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
card.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>55){dx<0?(i===S.length-1?close(true):go(i+1)):go(i-1)}},{passive:true});

// botões para reabrir as dicas: no HUD e no menu
const hb=document.createElement('button');hb.id='hb';hb.setAttribute('aria-label','Dicas');hb.title='Dicas';hb.textContent='💡';hb.onclick=open;document.body.appendChild(hb);
const mrow=document.getElementById('mrow');
if(mrow){const m=document.createElement('button');m.type='button';m.id='mdc';m.textContent='💡 Dicas';m.onclick=open;mrow.appendChild(m)}

// ao entrar (menu some) mostra as dicas, a menos que a pessoa já tenha concluído
const menu=document.getElementById('menu');
new MutationObserver(()=>{if(menu.hidden&&!seen&&C.hidden)setTimeout(()=>{if(menu.hidden&&!seen)open()},450)}).observe(menu,{attributes:true,attributeFilter:['hidden']});
window.cambaleioDicas=open;
})();

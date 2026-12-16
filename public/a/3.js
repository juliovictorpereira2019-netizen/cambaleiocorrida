
(()=>{
const je=document.getElementById('je'),cp=document.getElementById('cp'),bt=document.getElementById('cpj');
// enquanto a abertura está na tela, o teclado não chega no jogo
const block=e=>{if(e.key==='Tab')return;e.stopImmediatePropagation()};
addEventListener('keydown',block,true);
let gone=false;
const skip=()=>{if(gone)return;gone=true;je.classList.add('out');setTimeout(()=>{je.remove();bt.focus({preventScroll:true})},480)};
je.onclick=skip;setTimeout(skip,2800);
bt.onclick=()=>{cp.remove();removeEventListener('keydown',block,true);if(!matchMedia('(pointer:coarse)').matches){const n=document.getElementById('nm');n.focus();n.select()}};
})();

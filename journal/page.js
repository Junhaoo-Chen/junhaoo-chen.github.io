const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const box=$('dialog'),motion=$('input'),reduce=matchMedia('(prefers-reduced-motion: reduce)')

const player=box.querySelector('video'), stops=[]
box.onclose=()=>{player.pause();player.removeAttribute('src');player.load()}
reduce.onchange=()=>{motion.checked=!reduce.matches;settings()}
function settings(){
 stops.forEach(stop=>stop())
 document.body.classList.toggle('still', !motion.checked)
}
motion.checked=!reduce.matches
motion.onchange=settings
settings()
all('article').forEach(row=>{
 const art=row.querySelector('.art'),source=art.querySelector('img')
 const clip=art.querySelector('video')
 if(clip){
  let timer,active=false
  function stop(){
   active=false;clearTimeout(timer);clip.pause();art.classList.remove('playing')
   if(clip.readyState)clip.currentTime=0
  }
  stops.push(stop)
  function start(){
   if(!motion.checked||reduce.matches||box.open||active)return
   active=true
   timer=setTimeout(()=>{clip.muted=true;clip.play().catch(stop)},160)
  }
  clip.onplaying=()=>{if(active)art.classList.add('playing')}
  clip.onended=stop
  art.onpointerenter=e=>{if(e.pointerType==='mouse')start()}
  art.onpointerleave=art.onblur=stop
  art.onfocus=()=>{if(art.matches(':focus-visible'))start()}
 }
 function enlarge(){
  stops.forEach(stop=>stop())
  player.hidden=!clip;box.querySelector('img').hidden=!!clip
  if(clip){player.poster=source.src;player.src=clip.src;player.play().catch(()=>{})}
  box.querySelector('img').src=source.src;box.querySelector('img').alt=source.alt
  box.querySelector('p').textContent=source.alt;box.showModal()
 }
 art.onclick=enlarge;row.querySelector('.show').onclick=enlarge
})
box.onclick=e=>{if(e.target===box)box.close()}

const doc=document.documentElement;document.querySelector('.lang').onclick=()=>{doc.lang=doc.lang==='de'?'en':'de';try{localStorage.fgLang=doc.lang}catch{};window.dispatchEvent(new Event('langchanged'))}
const dlg=document.querySelector('#zoom'),big=dlg.querySelector('img')
document.querySelectorAll('.plates button').forEach(el=>el.onclick=()=>{big.src=el.firstChild.src;big.alt=el.firstChild.alt;dlg.showModal()})
dlg.onclick=()=>dlg.close()
const titleEl=document.querySelector('title'),titleEn=titleEl.textContent
const labels=['alt','aria-label','content'].flatMap(attr=>Array.from(document.querySelectorAll('[data-'+attr+'-de]'),el=>[el,attr,el.getAttribute(attr),el.getAttribute('data-'+attr+'-de')]))
function localizePage(){
 const german=doc.lang==='de'
 document.title=german?titleEl.dataset.de:titleEn
 for(const [el,attr,en,de] of labels)el.setAttribute(attr,german?de:en)
}
window.addEventListener('langchanged',localizePage)
localizePage()
const poster=document.querySelector('.poster')
if(poster){
 const prints=[...poster.querySelectorAll('.print')]
 let index=0, down=null
 function show(n){
  index=(n+prints.length)%prints.length
  for(const [i,page] of prints.entries()){
   page.classList.toggle('chosen',i===index)
   page.inert=i!==index
   page.setAttribute('aria-hidden',String(page.inert))
  }
  poster.dataset.color=prints[index].dataset.print
 }
 poster.querySelectorAll('button[data-move]').forEach(btn=>btn.onclick=()=>show(index+Number(btn.dataset.move)))
 poster.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  const wasLink=e.target.closest('.legend')
  show(index+(e.key==='ArrowLeft'?-1:1))
  if(wasLink)prints[index].querySelector('.title-link').focus({preventScroll:true})
  e.preventDefault()
 })
 poster.addEventListener('touchstart',e=>{
  down=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null
 },{passive:true})
 poster.addEventListener('touchend',e=>{
  if(!down)return
  const dx=e.changedTouches[0].clientX-down[0],dy=e.changedTouches[0].clientY-down[1]
  down=null
  if(Math.abs(dx)>55&&Math.abs(dx)>1.65*Math.abs(dy)){if(e.cancelable)e.preventDefault();show(index+(dx<0?1:-1))}
 },{passive:false})
 const grid=document.querySelector('.grid'),switches=[...document.querySelectorAll('[data-layout]')]
 for(const sw of switches)sw.onclick=()=>{
  grid.classList.toggle('index-mode',sw.dataset.layout==='list')
  switches.forEach(btn=>btn.setAttribute('aria-pressed',String(sw===btn)))
 }

 const hover=matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
 for(const video of document.querySelectorAll('[data-film]')){
  let timer=0,active=false
  const fig=video.parentElement
  function leave(){
   clearTimeout(timer);active=false;video.pause();video.classList.remove('playing')
  }
  fig.addEventListener('pointerenter',()=>{
   if(!hover.matches||navigator.connection?.saveData)return
   active=true
   timer=setTimeout(async()=>{
    if(!video.hasAttribute('src'))video.src=video.dataset.film
    video.muted=true
    try{await video.play();if(active)video.classList.add('playing');else video.pause()}catch{}
   },290)
  })
  fig.addEventListener('pointerleave',leave)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{if(!items[0].isIntersecting)leave()}).observe(fig)
 }
}
const light=document.querySelector('#light')
if(light){
 light.oninput=()=>light.parentElement.style.setProperty('--split',light.value+'%')
 light.oninput()
}
const screenDialog=document.querySelector('#screen')
if(screenDialog){
 const video=screenDialog.querySelector('video'),title=screenDialog.querySelector('#film-title')
 const shut=()=>screenDialog.close()
 screenDialog.querySelector('.close-film').onclick=shut
 screenDialog.onclick=e=>{if(e.target===screenDialog)shut()}
 screenDialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
 document.querySelectorAll('[data-watch]').forEach(btn=>btn.onclick=()=>{
  const slug=btn.dataset.watch,details=btn.parentElement.querySelector('.title-link')
  title.href=details.href
  title.textContent=details.querySelector('h2').innerText
  video.src=slug+'/film.mp4'
  video.poster=slug+'/0.webp'
  screenDialog.showModal()
  video.play().catch(()=>{})
 })
}

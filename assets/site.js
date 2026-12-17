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

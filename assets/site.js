const doc=document.documentElement;document.querySelector('.lang').onclick=()=>{doc.lang=doc.lang==='de'?'en':'de';try{localStorage.fgLang=doc.lang}catch{};window.dispatchEvent(new Event('langchanged'))}
const dlg=document.querySelector('#zoom'),big=dlg.querySelector('img')
document.querySelectorAll('.plates button').forEach(el=>el.onclick=()=>{big.src=el.firstChild.src;big.alt=el.firstChild.alt;dlg.showModal()})
dlg.onclick=()=>dlg.close()

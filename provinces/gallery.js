const finder=document.querySelector('.finder')
const search=finder.querySelector('input')
const count=finder.querySelector('output')
const places=document.querySelectorAll('.place')

function filterPlaces(){
 const match=plateSearch(search.value)
 let matches=0
 for(const card of places){
  card.hidden=!match(card.querySelector('strong').textContent+'|'+card.querySelector('span').textContent,true)
  if(!card.hidden)matches++
 }
 for(const section of document.querySelectorAll('.directory section')){
  section.hidden=!section.querySelector('.place:not([hidden])')
 }
 count.value=matches+' '+(matches===1 && document.documentElement.lang==='en'?'design':count.dataset.unit)
 document.getElementById('noPlace').hidden=matches!==0
}
search.addEventListener('input',()=>{
 const pinned=finder.getBoundingClientRect().top<=0
 filterPlaces()
 if(pinned)finder.parentElement.querySelector('h1').scrollIntoView({block:'start'})
})
search.addEventListener('keydown',event=>{
 if(event.key==='Enter'&&!event.isComposing)search.blur()
})
window.addEventListener('pageshow',filterPlaces)
finder.hidden=false

if(location.protocol==='file:'){
 for(const link of document.links)link.href=link.href.replace(/\/(?=#|$)/,'/index.html')
}

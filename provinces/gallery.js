const finder=document.querySelector('.finder')
const search=finder.querySelector('input')
const count=finder.querySelector('output')
const places=document.querySelectorAll('.place')
const normalize=text=>text.toLowerCase().replace(/[\s-]+/g,'')

function filterPlaces(){
 const query=normalize(search.value)
 let matches=0
 for(const card of places){
  card.hidden=!normalize(card.textContent).includes(query)
  if(!card.hidden)matches++
 }
 for(const section of document.querySelectorAll('.directory section')){
  section.hidden=!section.querySelector('.place:not([hidden])')
 }
 count.value=matches+' '+(matches===1 && document.documentElement.lang==='en'?'design':count.dataset.unit)
 document.getElementById('noPlace').hidden=matches!==0
}
search.addEventListener('input',filterPlaces)
window.addEventListener('pageshow',filterPlaces)
finder.hidden=false

if(location.protocol==='file:'){
 for(const link of document.links)link.href=link.href.replace(/\/(?=#|$)/,'/index.html')
}

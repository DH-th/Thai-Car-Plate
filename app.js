const $=id=>document.getElementById(id)
const icons={
share:'M12 15V3m-4.5 4.5L12 3l4.5 4.5M5 11H4v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8h-1',
copy:'M9 9h11v12H9zM15 6V3H4v12h2',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
heart:'M20.5 5.6a5.5 5.5 0 0 0-7.8 0l-.7.8-.8-.8a5.5 5.5 0 0 0-7.8 7.8L12 21.6l8.5-8.2a5.5 5.5 0 0 0 0-7.8Z',
expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
left:'m14.5 6-6 6 6 6',right:'m9.5 6 6 6-6 6',
reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12.3h.1M10 12.3h.1M14 12.3h.1M18 12.3h.1M9 16h6',
pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
check:'m5 12 5 5 9-10',x:'m6 6 12 12M6 18 18 6'
}
function icon(key,size=19){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>'}
let lang=document.documentElement.lang,filter=0,limit=18,list=[],timer
const localFile=location.protocol==='file:'
// Keep all asset paths rooted at the same directory after a language switch.
document.querySelector('base').href=document.baseURI
const defaults={id:1,area:1,prefix:'1กก',num:'8888',code:'10'}
let state={...defaults},saved=[]
function normalizePlate(s){
 const d=design(s.id)
 if(d.region){s.area=d.region;s.code=busCodes[d.region]}
 const fallback=d.layout==='dip'?'01':d.prefix||defaults.prefix
 s.prefix=cleanPrefix(d,s.prefix)||fallback
 return s
}
try{
 saved=JSON.parse(localStorage.plateStudio||'[]').filter(s=>design(s.id))
 if(localFile&&['en','th'].includes(localStorage.plateLanguage))lang=localStorage.plateLanguage
}catch{}
const tr=str=>str.split('|')[lang==='th'?1:0]||str.split('|')[0]
const dialog=document.querySelector('dialog')
function tip(el,t){el.title=tr(t);el.setAttribute('aria-label',tr(t))}
function toast(msg){$('toast').textContent=tr(msg);clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2200)}
function modal(title){$('heading').textContent=tr(title);$('body').replaceChildren();dialog.showModal()}
$('close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function button(txt,action,parent){const b=document.createElement('button');b.textContent=txt;b.onclick=action;parent.append(b);return b}
function options(el,items){el.replaceChildren(...items.map(([v,t])=>new Option(t,v)))}
function localize(l){
 lang=l;document.documentElement.lang=l
 if(localFile)try{localStorage.plateLanguage=l}catch{}
 for(const el of document.querySelectorAll('[data-i],[data-icon],[data-tip]')){
 const {i,icon:key,tip:t}=el.dataset
 if(el.tagName==='META'){el.content=tr(i);continue}
 el.innerHTML=(key?icon(key,key==='reset'?16:19):'')+(i?tr(i):'')
 if(t)tip(el,t)
 }
 for(const el of document.querySelectorAll('[data-alt]'))el.alt=tr(el.dataset.alt)
 $('provinceGallery').href=(l==='en'?'en/':'')+'provinces/'+(localFile?'index.html':'')
 for(const id of ['en','th']){
  $(id).classList.toggle('selected',l===id)
  if(l===id)$(id).setAttribute('aria-current','page')
  else $(id).removeAttribute('aria-current')
 }
 const canonical=document.querySelector('link[hreflang="'+l+'"]').href
 document.querySelector('link[rel=canonical]').href=canonical
 const og=key=>document.querySelector('meta[property="og:'+key+'"]')
 og('url').content=canonical
 og('title').content=document.title
 og('description').content=document.querySelector('meta[name=description]').content
 og('locale').content=l==='th'?'th_TH':'en_US'
 window.plateStats?.page()
 $('saved').setAttribute('aria-label',tr($('saved').dataset.i))
 $('search').placeholder=tr('Search backgrounds|ค้นหาพื้นหลัง')
 $('search').setAttribute('aria-label',$('search').placeholder)
 options($('province'),provinces.slice(1).map((p,i)=>[i+1,p[l]]).sort((a,b)=>a[1].localeCompare(b[1],l)))
 options($('type'),[['graphic',tr('Graphic auction plate|ป้ายประมูลกราฟิก')],['81',tr('Personalized · Gold|ป้ายข้อความพิเศษสีทอง')],['79',tr('Auction · Van|ป้ายประมูลรถตู้')],['80',tr('Auction · Pickup|ป้ายประมูลรถกระบะ')],...designs.filter(d=>!d.region).map(d=>[d.id,tr(d.name)])])
 sync()
}
function gallery(){
 $('filters').replaceChildren()
 groups.forEach((g,i)=>{
 const b=button(tr(g),()=>{filter=i;limit=18;gallery()},$('filters'))
 b.classList.toggle('selected',filter===i);b.setAttribute('aria-pressed',filter===i)
 })
 const query=$('search').value.trim().toLowerCase()
 list=designs.filter(d=>(!filter||d.group===filter||(filter===3&&d.id>78))&&d.name.toLowerCase().includes(query))
 $('grid').replaceChildren()
 for(const d of list.slice(0,limit)){
 const el=button('',()=>choose(d),$('grid')),active=d.id===state.id
 el.className='tile'+(active?' selected':'');el.setAttribute('aria-pressed',active)
 const box=document.createElement('span')
 box.className='thumb';box.style.backgroundImage=d.region?d.bg:'none'
 if(!d.region){const mini=document.createElement('canvas')
 box.append(mini)
 render(mini,{...defaults,id:d.id,prefix:d.layout==='dip'?'01':d.prefix||'กก',num:'1234'},.55)}
 if(active)box.insertAdjacentHTML('beforeend','<i>'+icon('check',15)+'</i>')
 el.append(box,tr(d.name))
 }
 if(!list.length)$('grid').innerHTML='<div class="empty">'+tr('No matching designs|ไม่พบแบบที่ค้นหา')+'</div>'
 $('more').hidden=limit>=list.length
 $('more').textContent=tr('Show more|แสดงเพิ่มเติม')+' ('+Math.max(0,list.length-limit)+')'
}
function choose(d){
 const old=design(state.id)
 if(d.id===state.id){sync();return}
 if(d.layout==='dip')state.prefix=old.layout==='dip'?state.prefix:'01'
 else if(d.prefix)state.prefix=d.prefix
 else if(old.prefix||old.layout==='dip')state.prefix=defaults.prefix
 state.id=d.id
 if(d.layout==='bus'||d.layout==='single')state.num=state.num.slice(0,d.layout==='bus'?4:6)
 else state.num=state.num.slice(0,4)
 sync()
}
function indexOfPlate(){
 const current=JSON.stringify(state)
 return saved.findIndex(p=>JSON.stringify(normalizePlate({...p}))===current)
}
function paint(){
 $('plate').setAttribute('aria-label',[tr(design(state.id).name),state.prefix,state.num].join(' '))
 render($('plate'),{...state}).then(()=>{$('initialPlate').hidden=true})
 const liked=indexOfPlate()!==-1
 $('save').classList.toggle('liked',liked)
 $('save').setAttribute('aria-pressed',liked)
 tip($('save'),liked?'Remove saved plate|ลบป้ายที่บันทึก':'Save plate|บันทึกป้าย')
}
function sync(){
 normalizePlate(state)
 const d=design(state.id),dip=d.layout==='dip',bus=d.layout==='bus'
 $('type').value=d.region&&d.id<=78?'graphic':d.id
 $('swatch').style.background=d.bg
 $('swatch').style.borderBottom=d.region?'':'3px solid '+d.ink
 $('prefix').value=state.prefix;$('num').value=state.num;$('province').value=state.area
 $('num').maxLength=d.layout==='single'?6:4
 $('prefix').maxLength=prefixLimit(d)
 $('prefix').inputMode=dip||bus?'numeric':'text'
 $('keys').hidden=dip||bus
 $('prefixLabel').textContent=tr(dip?'Mission code|รหัสประเทศ':bus?'Series|หมวดเลข':'Prefix (1–3)|หมวดอักษร (1–3)')
 $('provinceField').hidden=dip||d.layout==='single'
 $('province').disabled=!!d.region
 $('province').title=d.region?tr($('provinceLock').dataset.tip):''
 $('codeField').hidden=!bus
 $('code').value=state.code
 $('current').textContent=tr(d.name)
 gallery();paint()
}
$('provinceField').insertAdjacentHTML('afterend','<div id="codeField" class="field"><label for="code" data-i="Province code|รหัสจังหวัด"></label><input id="code" inputmode="numeric" maxlength="3"></div>')
for(const key of ['prefix','num','code'])$(key).oninput=e=>{
 const el=e.target
 if(key==='prefix'){
  const value=cleanPrefix(design(state.id),el.value)
  if(value!==el.value)el.value=value
 }
 else if(el.inputMode==='numeric')el.value=el.value.replace(/[๐-๙]/g,x=>x.charCodeAt(0)-3664).replace(/\D/g,'')
 state[key]=el.value;paint()
}
$('province').onchange=e=>{
 const region=design(state.id).region
 if(region){e.target.value=region;return}
 state.area=+e.target.value;state.code=busCodes[state.area];$('code').value=state.code;paint()
}
$('type').onchange=e=>{
 filter=0;$('search').value=''
 choose(design(e.target.value==='graphic'?state.area:(Number(e.target.value)||e.target.value)))
}
$('search').oninput=()=>{limit=18;gallery()}
$('more').onclick=()=>{limit+=24;gallery()}
function cycle(step){
 const pool=list.length&&list.some(d=>d.id===state.id)?list:designs
 const idx=(pool.findIndex(d=>d.id===state.id)+step+pool.length)%pool.length
 limit=Math.max(limit,idx+1);choose(pool[idx])
}
$('prev').onclick=()=>cycle(-1);$('next').onclick=()=>cycle(1)
for(const id of ['th','en']){
 if(localFile)$(id).href+='index.html'
 $(id).onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
  if(!localFile&&lang!==id)history.pushState(null,'',$(id).href)
  e.preventDefault()
  if(lang!==id)localize(id)
 }
}
if(!localFile)window.addEventListener('popstate',()=>localize(location.pathname.endsWith('/en/')||location.pathname.endsWith('/en/index.html')?'en':'th'))
for(const btn of document.querySelectorAll('[data-example]')){
 btn.onclick=()=>{
  const {example,prefix,number}=btn.dataset
  state={...defaults,id:example==='car'?example:Number(example),prefix,num:number}
  filter=0;limit=18;$('search').value=''
  sync()
  $('prefix').focus({preventScroll:true})
  document.querySelector('h1').scrollIntoView({behavior:'smooth'})
 }
}
$('reset').onclick=()=>{state={...defaults};filter=0;limit=18;$('search').value='';sync()}
$('expand').onclick=async()=>{
 const scene=$('scene')
 if(document.fullscreenElement)return document.exitFullscreen()
 if(scene.classList.contains('full'))return scene.classList.remove('full')
 try{await scene.requestFullscreen()}catch{scene.classList.add('full')}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('scene').classList.remove('full')})
$('keys').onclick=()=>{
 modal('Thai keyboard|แป้นพิมพ์ไทย')
 const node=document.createElement('div');node.className='keyboard';$('body').append(node)
 const keys=Array.from('1234567890กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮะาัำิีึืุูเแโใไ่้๊๋์',x=>button(x,()=>change(state.prefix+x),node))
 const erase=button('⌫',()=>change(state.prefix.slice(0,-1)),node)
 const done=button(tr('Done|เสร็จ'),()=>dialog.close(),$('body'))
 done.className='back'
 function change(v){
  state.prefix=cleanPrefix(design(state.id),v)
  $('prefix').value=state.prefix
  $('heading').textContent=(state.prefix||tr('Prefix|หมวดอักษร'))+' · '+state.prefix.length+'/'+$('prefix').maxLength
  for(const key of keys)key.disabled=state.prefix.length>=$('prefix').maxLength
  erase.disabled=done.disabled=!state.prefix
  paint()
 }
 change(state.prefix)
}
function validPrefix(){
 if(state.prefix)return true
 toast('Enter a prefix first|กรุณากรอกหมวดทะเบียนก่อน')
 $('prefix').focus()
 return false
}
$('download').onclick=async()=>{
 if(!validPrefix())return
 const canvas=document.createElement('canvas')
 try{
 await render(canvas,{...state})
 const a=document.createElement('a');a.download='Thai-plate-'+state.num+'.png';a.href=canvas.toDataURL('image/png');a.click()
 window.plateStats?.event('plate_download')
 }catch{toast('Download failed. Open via localhost.|ดาวน์โหลดไม่สำเร็จ กรุณาเปิดผ่าน localhost')}
}
function persist(){try{localStorage.plateStudio=JSON.stringify(saved)}catch{toast('Saved for this session only|บันทึกเฉพาะครั้งนี้')}paint()}
$('save').onclick=()=>{
 if(!validPrefix())return
 const i=indexOfPlate()
 if(i<0){saved.unshift({...state});toast('Plate saved|บันทึกป้ายแล้ว')}
 else{saved.splice(i,1);toast('Plate removed|ลบป้ายแล้ว')}
 persist()
}
$('designer').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
$('saved').onclick=()=>{
 modal('Saved plates|ป้ายที่บันทึก')
 if(!saved.length){$('body').innerHTML='<div class="empty">'+tr('Tap the heart beside Download PNG to save a plate on this device.|แตะรูปหัวใจข้างปุ่มดาวน์โหลดเพื่อบันทึกป้ายในอุปกรณ์นี้')+'</div>';return}
 const grid=document.createElement('div');grid.className='savedGrid';$('body').append(grid)
 saved.forEach((s,i)=>{
 const cell=document.createElement('div');grid.append(cell)
 const b=button('',()=>{state={...s};filter=0;$('search').value='';sync();dialog.close()},cell)
 const cv=document.createElement('canvas');b.append(cv);tip(b,'Edit|แก้ไข');render(cv,normalizePlate({...s}))
 button(tr('Remove|ลบ'),()=>{saved.splice(i,1);persist();dialog.close();$('saved').click()},cell)
 })
}
$('about').onclick=()=>{
 modal('Sources & typography|แหล่งข้อมูลและแบบอักษร')
 $('body').innerHTML='<a href="https://tabienrod.com/allplate.pdf" target="_blank">Tabienrod · DLT</a> · <a href="https://www.tabienonline.com/category/graphic" target="_blank">Tabien Online / Tiewtabien</a> · <a href="https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Thailand" target="_blank">'+tr('Plate formats|รูปแบบป้ายทะเบียน')+'</a><p>'+tr('Artwork and colors vary by edition. Plate lettering is reconstructed from photographs and recognition templates. Unsupported text uses a fallback font. The original die shapes may differ. Official seals are omitted. Service abbreviations replace insignia. This tool does not validate registrations.|ภาพและสีแตกต่างตามรุ่น จำลองตัวอักษรจากภาพถ่ายป้ายจริงและภาพต้นแบบสำหรับระบบอ่านป้าย ใช้แบบอักษรสำรองเมื่อไม่มีภาพต้นแบบ รูปทรงอาจต่างจากแม่พิมพ์จริง งดตราราชการและใช้ตัวย่อแทนตราหน่วยงาน ไม่มีการตรวจสอบหมายเลขทะเบียน')+'</p><label for="font">'+tr('Try a local plate font for this session|ลองใช้ฟอนต์จากเครื่องสำหรับครั้งนี้')+'</label><input id="font" type="file" accept=".ttf,.otf,.woff,.woff2">'
 $('font').onchange=async e=>{
 try{const f=new FontFace('UserPlate',await e.target.files[0].arrayBuffer());await f.load();for(const old of document.fonts)if(old.family==='UserPlate')document.fonts.delete(old);document.fonts.add(f);custom=true;paint();dialog.close()}catch{toast('Cannot load font|ไม่สามารถโหลดฟอนต์ได้')}
 }
 if(custom)button(tr('Restore lettering|คืนค่าแบบอักษร'),()=>{custom=false;paint();dialog.close()},$('body'))
}
// Gallery links select artwork only. No registration details go into the URL.
const linkedDesign=location.hash.match(/^#design-(\d{1,2})$/)
if(linkedDesign && designs.some(d=>d.region && d.id===Number(linkedDesign[1]))){
 state.id=Number(linkedDesign[1])
}
localize(lang)

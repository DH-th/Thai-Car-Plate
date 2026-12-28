// PlateStudio only loads the Google tag on the public site after an opt-in.
;(()=>{
 const id='G-54QSDWY8CM'
 if(location.origin!=='https://chokdeets.com'||!/^G-[A-Z0-9]+$/.test(id))return
 const key='plateStudio.analytics.v1'
 // Switching languages changes the URL before some visitors make their choice.
 const campaign=new URLSearchParams(location.search)
 const allowedEvents=new Set(['plate_download','share_image_download','share_image_copy',
  'share_click_instagram','share_click_facebook','share_click_line','share'])
 const notice=document.createElement('aside')
 notice.className='wrap metricsNotice'
 notice.innerHTML=`<div class="metricsText"><span></span>
   <button type="button" aria-expanded="false" aria-controls="metricsInfo"></button>
   <p id="metricsInfo" hidden><span></span> <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"></a></p>
  </div><div class="metricsChoices"><button type="button"></button><button type="button"></button></div>`
 const more=notice.querySelector('.metricsText button')
 const info=notice.querySelector('#metricsInfo')
 function expand(open){
  info.hidden=!open
  more.setAttribute('aria-expanded',String(open))
 }
 more.onclick=()=>expand(info.hidden)
 const [decline,accept]=notice.querySelectorAll('.metricsChoices button')
 const settings=document.createElement('button')
 settings.className='metricsSettings'
 settings.type='button'
 document.querySelector('header').after(notice)
 document.querySelector('main').after(settings)
 let choice='',loaded=false,lastPage='',initialized=false,editing=false
 try{choice=localStorage.getItem(key)||''}catch{}
 function labels(){
  const th=document.documentElement.lang==='th'
  settings.textContent=th?'ตั้งค่าคุกกี้':'Cookie settings'
  notice.setAttribute('aria-label',settings.textContent)
  notice.querySelector('span').textContent=th?
   'อนุญาตให้ใช้คุกกี้ Google Analytics เพื่อวัดการใช้งานเว็บไซต์ไหม':
   'Allow Google Analytics cookies to measure site usage?'
  more.textContent=th?'รายละเอียด':'Details'
  info.querySelector('span').textContent=th?
   'เราวัดจำนวนผู้เข้าชม ประเทศ แหล่งที่มา เวลาที่ใช้งาน การดาวน์โหลดและการแชร์ โดยไม่ส่งหมวดอักษรหรือเลขทะเบียนให้ Google คุณเปลี่ยนใจได้ที่ตั้งค่าคุกกี้ด้านล่าง':
   'We measure visits, country, traffic sources, active time, downloads and sharing. We exclude plate letters and numbers. Change your choice in Cookie settings at the bottom of the page.'
  notice.querySelector('a').textContent=th?'นโยบายความเป็นส่วนตัวของ Google':'Google privacy policy'
  decline.textContent=th?'ไม่อนุญาต':'Decline'
  accept.textContent=th?'อนุญาต':'Allow'
  accept.setAttribute('aria-pressed',choice==='yes')
  decline.setAttribute('aria-pressed',choice==='no')
 }
 function tag(){window.dataLayer.push(arguments)}
 function view(){
  if(choice!=='yes'||!loaded)return
  const url=document.querySelector('link[rel=canonical]').href
  if(url===lastPage)return
  const fields={page_location:url,page_title:document.title}
  if(lastPage)fields.page_referrer=lastPage
  else{
   if(document.referrer){
    try{fields.page_referrer=new URL(document.referrer).origin+'/'}catch{}
   }
   // Preserve attribution without forwarding arbitrary URL parameters or hashes.
   if(campaign.has('qr')){
    fields.campaign_source='plate_card'
    fields.campaign_medium='qr'
    fields.campaign_name='plate_share'
   }
   for(const field of ['source','medium','campaign']){
    const value=campaign.get('utm_'+field)
    if(value&&/^[a-z0-9_-]{1,64}$/i.test(value))fields[field==='campaign'?'campaign_name':'campaign_'+field]=value
   }
  }
  tag('set',{...fields,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false})
  if(!initialized){
   tag('js',new Date())
   initialized=true
  }
  if(!lastPage)tag('config',id,{send_page_view:false,allow_google_signals:false,
   allow_ad_personalization_signals:false,cookie_domain:location.hostname})
  lastPage=url
  tag('event','page_view',fields)
 }
 function start(){
  window['ga-disable-'+id]=false
  if(!loaded){
   window.dataLayer=window.dataLayer||[]
   window.gtag=tag
   tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',
    ad_user_data:'denied',ad_personalization:'denied'})
   const script=document.createElement('script')
   script.async=true
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
   loaded=true
  }else tag('consent','update',{analytics_storage:'granted'})
  view()
 }
 function stop(){
  window['ga-disable-'+id]=true
  if(loaded)tag('consent','update',{analytics_storage:'denied'})
  lastPage=''
  for(const name of ['_ga','_ga_'+id.slice(2)]){
   document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'
   document.cookie=name+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; Secure; SameSite=Lax'
  }
 }
 function apply(value){
  const changed=value!==choice
  choice=value
  labels()
  notice.hidden=choice==='yes'||choice==='no'
  if(notice.hidden){
   expand(false)
   if(editing)settings.focus()
   editing=false
  }
  if(!changed)return
  if(choice==='yes')start()
  else stop()
 }
 function choose(value){
  try{localStorage.setItem(key,value)}catch{}
  apply(value)
 }
 settings.onclick=()=>{
  editing=true
  notice.hidden=false
  expand(true)
  notice.scrollIntoView({block:'center'})
  more.focus({preventScroll:true})
 }
 decline.onclick=()=>choose('no')
 accept.onclick=()=>choose('yes')
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue||'')})
 window.addEventListener('pageshow',e=>{
  if(e.persisted){
   try{apply(localStorage.getItem(key)||'')}catch{}
  }
 })
 window.plateStats={
  page(){labels();view()},
  event(name){
   if(choice!=='yes'||!loaded||!allowedEvents.has(name))return
   const fields={page_location:lastPage,page_title:document.title}
   if(name==='share')Object.assign(fields,{method:'Web Share',content_type:'image',item_id:'plate_card'})
   tag('event',name,fields)
  }
 }
 labels()
 notice.hidden=choice==='yes'||choice==='no'
 if(choice==='yes')start()
})()

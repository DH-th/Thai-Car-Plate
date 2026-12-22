// Keep the original PNG export independent of the square social artwork.
const networks=[
 {name:'Instagram',url:'https://www.instagram.com/',
  mark:'<defs><linearGradient id="ig" x1="0" y1="1" x2=".7" y2="0"><stop stop-color="#ffb92c"/><stop offset=".5" stop-color="#ef2455"/><stop offset="1" stop-color="#9238df"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#ig)"/><g stroke="white" stroke-width="2.2" fill="none"><rect x="5.5" y="5.5" width="21" height="21" rx="6"/><circle cx="16" cy="16" r="5"/></g><circle cx="22" cy="10" r="1.5" fill="white"/>',
  help:'Save the image, then choose it in a new Instagram post or story.|บันทึกภาพแล้วเลือกภาพในโพสต์หรือสตอรี่ใหม่บน Instagram'},
 {name:'Facebook',url:'https://www.facebook.com/',
  mark:'<circle cx="16" cy="16" r="16" fill="#0866ff"/><path fill="white" d="M18.7 32V19h4.4l.7-5h-5.1v-3q0-2.5 2.7-2.5h2.6V4.2Q22 4 20.2 4q-6.9 0-6.9 6.7V14H9v5h4.3v13Z"/>',
  help:'Save the image, then add it to a Facebook post using Photo/video.|บันทึกภาพแล้วเลือก รูปภาพ/วิดีโอ ในโพสต์ Facebook'},
 {name:'LINE',url:'https://line.me/R/nv/cameraRoll/single',
  mark:'<rect width="32" height="32" rx="8" fill="#06c755"/><path fill="white" d="M29 15c0-5.6-5.8-10-13-10S3 9.4 3 15c0 5 4.8 9 11.2 9.9.9.1 1.3.4 1 1.6l-.3 1.6c-.1.9.2 1 1 .7C21.2 26.4 29 20.6 29 15Z"/><text x="16" y="18" text-anchor="middle" fill="#06c755" font-family="Arial,sans-serif" font-size="9" font-weight="900">LINE</text>',
  help:'Save the image and attach it in a LINE chat, or paste it from your clipboard.|บันทึกภาพแล้วแนบในแชท LINE หรือวางภาพจากคลิปบอร์ด'}
]

function drawShareWatermark(ctx,width,height){
 // Align the diagonals across the plate and skyline, clear of the QR footer.
 const dx=width/3,dy=height/5
 ctx.save()
 ctx.beginPath()
 ctx.rect(0,0,width,height)
 ctx.clip()
 ctx.font='800 32px DM'
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 ctx.fillStyle='rgba(23,46,89,.15)'
 ctx.strokeStyle='rgba(255,255,255,.23)'
 ctx.lineWidth=1.5
 ctx.lineJoin='round'
 for(let y=dy/2;y<height;y+=dy){
  for(let x=dx/2;x<width;x+=dx){
   ctx.save()
   ctx.translate(x,y)
   ctx.rotate(-Math.atan2(dy,dx))
   ctx.strokeText(shareCode.domain,0,0,dx*.8)
   ctx.fillText(shareCode.domain,0,0,dx*.8)
   ctx.restore()
  }
 }
 ctx.restore()
}

async function shareArtwork(plate){
 const source=document.createElement('canvas'),sky=new Image()
 sky.src=typeof offline==='undefined'?'assets/skyline.svg':offline.scene
 await Promise.all([render(source,plate),sky.decode(),document.fonts.load('800 52px DM')])
 const card=document.createElement('canvas')
 card.width=card.height=1080
 const ctx=card.getContext('2d')
 ctx.fillStyle='white'
 ctx.fillRect(0,0,1080,1080)
 const sceneHeight=810
 ctx.drawImage(sky,0,0,card.width,sceneHeight)
 const scale=Math.min(914/source.width,658/source.height)
 const w=source.width*scale,h=source.height*scale
 ctx.save()
 ctx.imageSmoothingQuality='high'
 ctx.shadowColor='rgba(15,33,80,.32)'
 ctx.shadowBlur=38
 ctx.shadowOffsetY=24
 ctx.drawImage(source,(1080-w)/2,382-h/2,w,h)
 ctx.restore()
 drawShareWatermark(ctx,card.width,sceneHeight)

 // Reuse the site's mark and wordmark, leaving the QR quiet zone white.
 ctx.save()
 ctx.translate(72,879)
 ctx.scale(1.12,1.12)
 ctx.fillStyle='#315eff'
 ctx.beginPath()
 ctx.roundRect(0,2,39,32,10)
 ctx.fill()
 ctx.fillStyle='white'
 ctx.fill(new Path2D('M6 26L15 10H18L13 26ZM34 26L25 10H22L27 26Z'))
 ctx.strokeStyle='white'
 ctx.lineWidth=2
 ctx.stroke(new Path2D('M20 11v3m0 3v3m0 3v4'))
 ctx.restore()
 ctx.font='850 36px DM'
 ctx.fillStyle='#131d35'
 ctx.fillText('Plate',129,912)
 ctx.fillStyle='#315df5'
 ctx.fillText('Studio',129+ctx.measureText('Plate').width,912)
 ctx.fillStyle='#131d35'
 ctx.font='750 61px DM'
 ctx.fillText(shareCode.domain,70,994,640)
 const grid=shareCode.rows,unit=Math.floor(266/grid.length)
 const edge=grid.length*unit
 grid.forEach((row,y)=>{
  for(let x=0;x<row.length;x++)if(row[x]==='1'){
   ctx.fillRect(1008-edge+(x+4)*unit,Math.round(945-edge/2)+y*unit,unit,unit)
  }
 })
 return new Promise((resolve,reject)=>card.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG export failed')),'image/png'))
}

let shareURL
dialog.addEventListener('close',()=>{
 if(shareURL)URL.revokeObjectURL(shareURL)
 shareURL=null
 dialog.classList.remove('sharing')
})
$('share').onclick=async()=>{
 if(!validPrefix())return
 const plate={...state}
 dialog.classList.add('sharing')
 modal('Share your plate|แชร์ป้ายทะเบียน')
 const root=document.createElement('div')
 $('body').append(root)
 root.innerHTML='<div class="sharePreview"><img alt=""></div><div class="networks"></div><p class="shareNote" role="status"></p><div class="shareTools"></div>'
 const note=root.querySelector('.shareNote'),preview=root.querySelector('img')
 const services=root.querySelector('.networks'),tools=root.querySelector('.shareTools')
 note.textContent=tr('Preparing image…|กำลังสร้างภาพ…')
 let blob
 try{blob=await shareArtwork(plate)}catch{
  note.textContent=tr('Could not prepare the image. Close this window and try again.|สร้างภาพไม่สำเร็จ กรุณาปิดหน้าต่างนี้แล้วลองอีกครั้ง')
  root.querySelector('.sharePreview').hidden=true
  return
 }
 if(!dialog.open||!root.isConnected)return
 shareURL=URL.createObjectURL(blob)
 preview.src=shareURL
 preview.alt=tr('Plate with diagonal website watermark and QR code|ภาพป้ายทะเบียนพร้อมลายน้ำชื่อเว็บไซต์แนวทแยงและคิวอาร์โค้ด')+' · '+plate.prefix+' '+plate.num
 const filename='PlateStudio-'+(plate.num||'plate')+'.png'
 let payload
 try{
  const files=[new File([blob],filename,{type:'image/png'})]
  if(navigator.share&&navigator.canShare?.({files}))payload={files}
 }catch{}
 note.textContent=tr(payload?
  'Tap a platform, then select its app in the share sheet.|แตะแพลตฟอร์ม แล้วเลือกแอปในเมนูแชร์ของอุปกรณ์':
  'Choose a platform to download the image, then upload it in the app.|เลือกแพลตฟอร์มเพื่อดาวน์โหลดภาพ แล้วอัปโหลดในแอป')

 let downloaded=false
 function saveImage(){
  const a=document.createElement('a')
  a.href=shareURL
  a.download=filename
  a.click()
  downloaded=true
 }
 function instructions(network){
  note.textContent=tr(network.help)+' '
  if(network.name==='LINE'&&!/Android|iPhone|iPad/i.test(navigator.userAgent))return
  const open=document.createElement('a')
  open.href=network.url
  open.target='_blank'
  open.rel='noopener noreferrer'
  open.textContent=tr('Open |เปิด ')+network.name+' ↗'
  note.append(open)
 }
 for(const network of networks){
  const btn=button(network.name,async()=>{
   if(!payload){
    if(!downloaded)saveImage()
    instructions(network)
    return
   }
   try{
    // Call directly from the click. Waiting for canvas export here loses
    // transient user activation on mobile browsers.
    await navigator.share(payload)
   }catch{
    instructions(network)
   }
  },services)
  btn.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32">'+network.mark+'</svg>')
 }
 const download=button(tr('Save image|บันทึกภาพ'),saveImage,tools)
 download.id='saveImage'
 download.insertAdjacentHTML('afterbegin',icon('download',18))
 if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){
  const copy=button(tr('Copy image|คัดลอกภาพ'),async()=>{
   try{
    await navigator.clipboard.write([new ClipboardItem({'image/png':blob})])
    note.textContent=tr('Image copied. Paste it into your post or chat.|คัดลอกภาพแล้ว วางภาพในโพสต์หรือแชทได้เลย')
   }catch{note.textContent=tr('Copy unavailable. Use Save image.|คัดลอกไม่ได้ กรุณาใช้ปุ่มบันทึกภาพ')}
  },tools)
  copy.id='copyImage'
  copy.insertAdjacentHTML('afterbegin',icon('copy',18))
 }
}

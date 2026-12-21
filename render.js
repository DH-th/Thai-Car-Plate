let custom=false
// Optical bounds come from the source masks, not a fixed-width font cell.
const paths=new Map()
function glyphPath(key){
 if(!paths.has(key))paths.set(key,new Path2D(lettering[key][2]))
 return paths.get(key)
}
const fontsReady=Promise.all([document.fonts.load('600 100px Loop','กขกรุงเทพมหานคร'),document.fonts.load('600 100px DM','TC')])
async function render(canvas,s,resolution=3){
 const d=design(s.id),im=picture(d),token=Symbol()
 canvas.token=token
 await fontsReady
 if(im)await im.decode()
 if(canvas.token!==token)return
 const test=d.layout==='testBike',bike=d.layout==='bike'||test,bus=d.layout==='bus',dip=d.layout==='dip',single=d.layout==='single'
 const W=bike?430:760,H=bike?550:dip?216:single?250:bus?380:342
 canvas.width=W*resolution;canvas.height=H*resolution
 const c=canvas.getContext('2d')
 c.scale(resolution,resolution)
 function frame(n,color){
 c.fillStyle=color;c.beginPath();c.roundRect(n,n,W-2*n,H-2*n,Math.max(3,18-n));c.fill()
 }
 function grad(...colors){
 const g=c.createLinearGradient(0,0,0,H)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 frame(0,'#444756');frame(1.6,grad('#ffffff','#85868d','#ececf3','#696871','#2b2c34'))
 frame(4,'#c1c3cb');frame(6,d.ink);frame(11,'white')
 c.clip()
 if(im)c.drawImage(im,10,10,W-20,H-20)
 else {c.fillStyle=d.bg;c.fillRect(0,0,W,H)}
 c.fillStyle=grad('#ffffff38','#ffffff00','#00000008','#ffffff12','#00000018');c.fillRect(0,0,W,H)
 c.lineJoin='round';c.lineCap='round'
 // Passenger plates use a tighter letter pitch than the serial digits.
 const passenger=d.layout==='car'
 const color=d.ink,province=provinces[s.area].th
 function label(str,x,y,w,h,weight=600){
 if(!str)return
 c.save()
 c.font=weight+' 100px '+(custom?'UserPlate,':'')+'Loop, DM, sans-serif'
 const m=c.measureText(str),width=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,height=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 if(width>0&&height>0){
 c.translate(x,y);c.scale(w/width,h/height)
 const left=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,base=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
 c.fillStyle='#ffffffaa';c.fillText(str,left,base+1.3);c.fillStyle=color;c.fillText(str,left,base)
 }
 c.restore()
 }
 function stamp(key,x,y,w,h){
  const [gw,gh]=lettering[key],path=glyphPath(key)
  c.save()
  c.translate(x-w/2,y-h/2)
  c.scale(w/gw,h/gh)
  c.save()
  c.translate(0,1.35*gh/h)
  c.fillStyle='#ffffffad'
  c.fill(path,'evenodd')
  c.restore()
  c.fillStyle=color
  c.fill(path,'evenodd')
  c.restore()
 }
 function line(str,h){
  const clusters=[]
  for(const ch of str.replaceAll('ำ','ํา')){
   if(/[ัิ-ฺ็-๎]/.test(ch)&&clusters.length)clusters.at(-1).marks.push(ch)
   else clusters.push({letter:ch,marks:[]})
  }
  const symbols=clusters.map(({letter,marks})=>{
   const key=bus&&/[0-9]/.test(letter)?'T'+letter:letter
   if(!lettering[key])return {key,w:h*(letter==='.' ? .16 : .56),h:letter==='.'?h*.16:h,dy:letter==='.'?h*.42:0,marks}
   const [gw,gh]=lettering[key]
   const height=bus?h:h*gh/226
   const rise='ปฝฟชซศสโใ'.includes(letter)
   const drop='ญฎฏฐ'.includes(letter)
   return {key,w:height*gw/gh,h:height,marks,dy:rise?(h-height)/2:drop?(height-h)/2:0}
  })
  let width=0
  for(const [i,item] of symbols.entries()){
   const next=symbols[i+1]
   item.gap=0
   if(next){
    const digits=Number(/^[0-9]$/.test(item.key))+Number(/^[0-9]$/.test(next.key))
    const pitch=[18,21,22.25][digits]
    // Leave a little more air before the two full bowls of 8.
    const bearing=digits===2&&next.key==='8'?1.9:0
    item.gap=passenger?h/134*(pitch+bearing):h*(bus ? .105 : .126)
   }
   if(passenger){
    const offset={'ก':.8,'ฒ':-.7,'8':1.6,'4':.2}
    item.dy+=(offset[item.key]||0)*h/134
   }
   width+=item.w+item.gap
  }
  return {symbols,width}
 }
 function reg(str,x,y,w,h){
  if(!str)return
  if(custom||Array.from(str).some(v=>!lettering[v]&&!/[A-Z.ำ]/.test(v))){label(str,x,y,w,h,550);return}
  if(/[โใัำิ-ู็-์]/.test(str)) {
   const stacked=/[ัิ-ื][่-์]/.test(str)
   y+=h*(stacked ? .17 : .12);h*=stacked ? .67 : .76
  }
  const {symbols,width}=line(str,h)
  const ratio=Math.min(w/width,1.08)
  let pos=x-width*ratio/2
  for(const item of symbols){
   const itemWidth=item.w*ratio,cx=pos+itemWidth/2
   if(lettering[item.key])stamp(item.key,cx,y+item.dy,itemWidth,item.h)
   else label(item.key,cx,y+item.dy,itemWidth,item.h,550)
   let above=y-h*.55
   for(const mark of item.marks){
    const [mw,mh]=lettering[mark]
    const height=h*mh/226,width=h*mw/226*ratio
    const lower='ุู'.includes(mark)
    stamp(mark,cx+(itemWidth-width)*.39,lower?y+h*.55+height/2:above-height/2,width,height)
    if(!lower)above-=height+h*.04
   }
   pos+=itemWidth+item.gap*ratio
  }
 }
 function region(y,h,max){
  const key='P'+s.area
  if(custom||!lettering[key]){
   label(province,W/2,y,Math.min(max,Math.max(h*2.25,province.length*h*.55)),h,650)
   return
  }
  const [w0,h0,,top]=lettering[key]
  if(passenger && key!=='P1'){
   y+=2.5
   h=76.8
  }
  const scale=Math.min(h/128,100/h0)
  const cy=y+(top+h0/2-114)*scale
  stamp(key,W/2+(passenger ? .65 : 0),cy,Math.min(max,w0*scale),h0*scale)
 }
 // The press keeps two independent groups. In particular a narrow 1 does
 // not move its neighbours and a short serial stays in the right register.
 function passengerRow(prefix,serial){
  const three=prefix.length===3
  const wideLast='ฒญฌณ'.includes(prefix.at(-1))
  const left=three?(wideLast?[82.5,182,291.5]:[78,178,287]):[132,241]
  const center=serial.length===4?547.5:550
  const pitch=89
  const draw=(key,x)=>{
   const [gw,gh]=lettering[key]
   const digit=/[0-9]/.test(key)
   const extended='ชซศสปฝฟ'.includes(key)
   const low='ญฎฏฐ'.includes(key)
   const measured='4กฒ89'.includes(key)
   let height=measured?gh*134/226:digit?135:136
   let width=measured?gw*134/226:digit?(key==='1'?42:70):Math.min(99,gw*.625)
   let y=113+({'ก':.8,'ฒ':-.7,'8':1.6,'4':.2}[key]||0)
   if(extended||low){
    height=gh*136/224
    y+=(height-136)*(low ? .5 : -.5)
   }
   if(key==='ญ'||key==='ฌ')width=98
   if(key==='ฐ')height=158
   if(key==='ง')width=72
   stamp(key,x,y,width,height)
  }
  Array.from(prefix).forEach((k,j)=>draw(k,left[j]))
  Array.from(serial).forEach((k,j)=>draw(k,center+pitch*(j-(serial.length-1)/2)+(k==='8'?1.2:k==='9'?-1:0)))
 }
 const a=s.prefix,b=s.num
 if(test){reg(a,215,106,Math.min(340,a.length*96),120);reg(b,215,274,Math.min(360,b.length*97),143);region(439,76,371)}
 else if(bike){reg(a,215,122,Math.min(349,104*a.length),156);region(261,60,381);reg(b,215,411,Math.min(367,96*b.length),167)}
 else if(dip){reg(d.prefix,154,61,51,66);reg(a,154,153,Math.min(167,a.length*50),76);label('-',283,108,66,13);reg(b,527,108,Math.min(364,b.length*95),153)}
 else if(bus){label('THAILAND',380,59,260,46,750);reg(s.code,665,58,Math.min(115,35*s.code.length),49);reg(a,173,185,Math.min(221,a.length*90),155);label('-',301,185,36,14);reg(b,515,185,Math.min(349,b.length*90),155);region(312,64,580)}
 else if(passenger&&!custom&&/^[0-9]?[ก-ฮ]{2}$/.test(a)&&Array.from(a).every(k=>lettering[k])&&/^[0-9]{1,4}$/.test(b)){
  passengerRow(a,b)
  region(265.5,75,610)
 }
 else{
 const y=single?H/2:/[ปฝฟ]/.test(a)?119:passenger?113:111,h=single?148:134
 let left=Math.min(380,line(a,h).width),right=line(b,h).width,gap=a&&b?(passenger?39.1:40):0
 const scale=Math.min(1,676/Math.max(1,left+right+gap))
 left*=scale;right*=scale;gap*=scale
 const mid=W/2+(passenger ? 1.3 : 0)
 reg(a,mid-(right+gap)/2,y,left,h)
 reg(b,mid+(left+gap)/2,y,right,h)
 if(d.layout==='travel'){label('THAILAND',362,268,340,66,750);reg(travelCodes[s.area],653,269,travelCodes[s.area].length*35,59)}
 else if(!single)region(265.5,75,610)
 }
}

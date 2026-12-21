const groups=['All|ทั้งหมด','Provincial|จังหวัด','Standard|ทั่วไป','Special|พิเศษ']
const black='#141414',white='#fcfcfa',green='#006337',blue='#123f97',red='#bb1621',yellow='#ffce18',aqua='#50afd6'
const designs=[]
function add(id,name,group=2,bg=white,ink=black,layout='car',prefix='',region=0){
 designs.push({id,name,group,bg,ink,layout,prefix,region})
}
const featured=[1,38,66,64,2,11,81,45,12,5,79,80,23,56,72,13,43,46]
for(const id of [...featured,...provinces.map((_,i)=>i).filter(i=>i&&!featured.includes(i))]){
 const area=id>78?1:id,p=provinces[area]
 const version={1:' · V1',81:' · Gold| · ทอง',79:' · Van| · รถตู้',80:' · Pickup| · กระบะ'}[id]?.split('|')||[]
 add(id,p.en+(version[0]||'')+'|'+p.th+(version[1]||version[0]||''),1,'url(assets/provinces/'+id+'.webp)',id===79?blue:id===80?green:black,'car','',area)
}
add('car','Private car|รถยนต์ส่วนบุคคล')
add('van','Private van|รถตู้ส่วนบุคคล',2,white,blue,'car','นข')
add('pickup','Pickup truck|รถกระบะ',2,white,green,'car','บก')
add('trike','Private tricycle|สามล้อส่วนบุคคล',2,white,red,'car','สก')
add('bike','Motorcycle|รถจักรยานยนต์',2,white,black,'bike')
add('temp','Dealer / temporary|ป้ายแดง',3,'#ef3236',black,'car','ก')
add('taxi','Taxi|รถแท็กซี่',3,yellow,black,'car','ทข')
add('taxi2','Intercity taxi|แท็กซี่ต่างจังหวัด',3,yellow,red)
add('tuk','Tuk-tuk|รถตุ๊กตุ๊ก',3,yellow,green,'car','สก')
add('mini','Mini truck taxi|รถสี่ล้อเล็กรับจ้าง',3,yellow,blue)
add('hire','Tourist / rental service|รถบริการท่องเที่ยวและให้เช่า',3,'#009785',white)
add('farm','Tractor / agriculture|รถแทรกเตอร์และรถเกษตร',3,'#fc9025')
add('trailer','Trailer|รถพ่วง',3,'#fc9025')
add('roller','Road roller|รถบดถนน',3,'#fc9025')
add('public','Motorcycle taxi|จักรยานยนต์สาธารณะ',3,yellow,black,'bike')
add('bus','Private bus / truck|รถบัสและรถบรรทุกส่วนบุคคล',3,white,black,'bus','80')
add('truck','Commercial bus / truck|รถบัสและรถบรรทุกรับจ้าง',3,yellow,black,'bus','70')
add('dip','Diplomatic|คณะทูต',3,white,black,'dip','ท')
add('consul','Consular|กงสุล',3,aqua,white,'dip','ก')
add('staff','Embassy staff|เจ้าหน้าที่สถานทูต',3,aqua,white,'dip','พ')
add('org','International organization|องค์การระหว่างประเทศ',3,aqua,white,'dip','อ')
add('tc','Test vehicle|รถทดสอบ',3,white,black,'car','TC')
add('qc','Quality control|รถทดสอบคุณภาพ',3,white,black,'car','QC')
add('royal','Royal Household|สำนักพระราชวัง',3,black,white,'single','รยล')
add('king','Royal vehicle|รถยนต์พระที่นั่ง',3,white,black,'car','1ด')
add('police','Police|ตำรวจ',3,'#771934',white,'single','ตร.')
add('army','Military|รถทหาร',3,black,white,'single','ทบ.')
add('combat','Military · combat|รถทหารรบ',3,white,red,'single','ทบ.')
const design=id=>designs.find(d=>d.id===id)
const prefixLimit=d=>d.layout==='bus'?2:3
function cleanPrefix(d,value){
 let text=String(value??'').replace(/\s/g,'')
 if(d.id==='royal'&&text==='ร.ย.ล.')text='รยล'
 if(d.layout==='bus'||d.layout==='dip')text=text.replace(/[๐-๙]/g,x=>x.charCodeAt(0)-3664).replace(/\D/g,'')
 return text.slice(0,prefixLimit(d))
}
const pictures={}
function picture(d){
 if(!d.region)return
 if(!pictures[d.id]){
 const im=new Image()
 im.src=typeof offline!=='undefined'?offline[d.id]:'assets/provinces/'+d.id+'.webp'
 pictures[d.id]=im
 }
 return pictures[d.id]
}
add('travel','International travel|ป้ายระหว่างประเทศ',3,white,black,'travel','AA')
add('tcBike','Test motorcycle|จักรยานยนต์ทดสอบ',3,white,black,'testBike','TC')
add('qcBike','Motorcycle QC|จักรยานยนต์ทดสอบคุณภาพ',3,white,black,'testBike','QC')
const travelCodes='- 01 18 17 16 15 13 12 11 10 14 23 24 25 26 22 21 20 27 35 34 36 33 32 31 30 37 401 45 42 41 40 47 48 46 44 43 49 52 55 56 60 57 54 53 50 51 67 68 64 62 61 63 65 66 73 71 70 72 74 75 76 77 84 85 83 86 82 81 80 92 93 91 90 94 95 96 402 951'.split(' ')
const busCodes='- 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 30 31 32 33 34 35 36 37 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 67 70 71 72 73 74 75 76 77 80 81 82 83 84 85 86 90 91 92 93 94 95 96 38 95'.split(' ')

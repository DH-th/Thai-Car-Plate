// Match Thai plate phrases as well as bare province names in both searches.
function plateSearch(input){
 const compact=value=>value.toLowerCase().replace(/[\s·-]+/g,'')
 const raw=compact(input)
 const graphic=/^(?:พื้นหลัง|ลาย|รูป)?(?:ป้ายทะเบียนประมูล|ป้ายทะเบียนกราฟ(?:ิก|ฟิก|ฟิค)|ป้ายกราฟ(?:ิก|ฟิก|ฟิค)|ป้ายประมูล(?:กราฟิก)?|ทะเบียนประมูล|ทะเบียนกราฟ(?:ิก|ฟิก|ฟิค))/
 const onlyGraphic=graphic.test(raw)
 const name=raw.replace(graphic,'').replace(/^(?:พื้นหลัง)?(?:ป้ายทะเบียนรถเลขสวย|ป้ายทะเบียนรถยนต์|ป้ายทะเบียนรถ|ป้ายทะเบียนสวย|ป้ายทะเบียน|ทะเบียนรถสวย|ป้ายจังหวัด|ป้าย|ทะเบียน)/,'')
  .replace(/^(?:แต่ละจังหวัด|ทุกจังหวัด|77จังหวัด|จังหวัด|จ\.)/,'').replace(/\./g,'')
 const aliases=new Map([
  ['กทม','bangkok'],['กรุงเทพฯ','bangkok'],['bkk','bangkok'],['krungthep','bangkok'],
  ['โคราช','นครราชสีมา'],['korat','นครราชสีมา'],['khorat','นครราชสีมา'],
  ['แปดริ้ว','ฉะเชิงเทรา'],['รถกระบะ','กระบะ']
 ])
 const query=aliases.get(name)||name
 return (label,isGraphic)=>{
  if(onlyGraphic&&!isGraphic)return false
  const value=compact(label)
  return value.includes(query)||value.includes(raw)
 }
}

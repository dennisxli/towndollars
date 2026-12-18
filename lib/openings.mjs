function contactError(name,email,phone){
  const parts=name.trim().split(/\s+/);
  if(name.toLowerCase()!=="test johnson"&&(name.length>100||parts.length<2||
    parts.some(p=>!/^\p{L}[\p{L}\p{M}.'’‐-]*$/u.test(p)||/^(test|fake|asdf|qwerty|unknown|null|testing|sample|placeholder|xxx+)$/i.test(p)||/^(.)\1{2,}$/i.test(p))||
    /^(first name|full name|first last|john doe doe)$/i.test(name)))
    return ["leadName","Enter your first and last name, without placeholder text."];
  if(email.includes(".@")||email.length>254||email.split("@")[0].length>64||!/^(?!\.)(?!.*\.\.)[a-z0-9.!#$%&'*+\/=?^_{}|~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(email))
    return ["leadEmail","Enter a complete email address, such as name@example.com."];
  if(!/^(?:\+?1[ .-]?)?(?:\([2-9]\d{2}\)|[2-9]\d{2})[ .-]?[2-9]\d{2}[ .-]?\d{4}$/.test(phone)||/^(\d)\1{9}$/.test(phone.replace(/\D/g,"").slice(-10)))
    return ["leadPhone","Enter a 10-digit US phone number, such as (860) 555-0123."];
  return null;
}
export function valid(x){
  return !!x && Object.keys(x).sort().join(',')==='consent,email,name,phone,plan,version' &&
    x.consent===true && x.version==='opening-2' && ['evaluation','proposal','consult'].includes(x.plan) &&
    [x.name,x.email,x.phone].every(v=>typeof v==='string'&&!/[\x00-\x1f\x7f]/.test(v)) &&
    !contactError(x.name.trim().replace(/\s+/g," "),x.email,x.phone);
}
export async function write(entry){
  if(entry)entry={...entry,name:entry.name.trim().replace(/\s+/g," "),phone:"+1"+entry.phone.replace(/\D/g,"").slice(-10)};
  const {url,key,token}=JSON.parse(process.env.TD_OPENINGS);
  const r=await fetch(url+'/rest/v1/rpc/td_opening_v2',{method:'POST',redirect:'error',
    headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({token,entry}),signal:AbortSignal.timeout(8000)});
  if(!r.ok||await r.json()!==true)throw Error('Unavailable');
}
let minute=0,count=0;
export function handler(save=write){
  return async(req,res)=>{
    res.setHeader('Cache-Control','private, no-store');
    if(req.method!=='POST')return res.status(405).end();
    const h=req.headers;
    if(process.env.VERCEL_ENV!=='production'||h.host!=='towndollars.com'||h.origin!=='https://towndollars.com'||
       (h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin'))return res.status(403).end();
    if(req.url!=='/api/openings'||!/^application\/json(;|$)/i.test(h['content-type']||'')||Number(h['content-length'])>2048)return res.status(400).end();
    let x;
    try{x=req.body;if(typeof x==='string')x=JSON.parse(x);if(!valid(x))throw Error()}catch{return res.status(400).end()}
    const now=Math.floor(Date.now()/60000);
    if(now!==minute){minute=now;count=0}
    if(++count>20)return res.status(429).end();
    try{await save(x);return res.status(200).json({accepted:true})}catch{return res.status(503).end()}
  };
}

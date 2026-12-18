export function valid(x){
  return !!x && Object.keys(x).sort().join(',')==='consent,email,name,phone,plan,version' &&
    x.consent===true && x.version==='opening-1' && ['evaluation','proposal','consult'].includes(x.plan) &&
    [x.name,x.email,x.phone].every(v=>typeof v==='string'&&!/[\x00-\x1f\x7f]/.test(v)) &&
    x.name.trim().length>0 && x.name.length<=100 && x.email.length<=254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email) &&
    (!x.phone||(/^[+0-9 ().-]{7,30}$/.test(x.phone)&&/^[0-9]{7,15}$/.test(x.phone.replace(/\D/g,''))));
}
export async function write(entry){
  const {url,key,token}=JSON.parse(process.env.TD_OPENINGS);
  const r=await fetch(url+'/rest/v1/rpc/td_opening_v1',{method:'POST',redirect:'error',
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

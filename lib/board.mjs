export function valid(x){
  return !!x && Object.keys(x).sort().join(',')==='consent,email,version' &&
    x.version==='board-1' && typeof x.consent==='boolean' && typeof x.email==='string' &&
    x.email.length<=254 && x.email.split('@')[0].length<=64 && !x.email.includes('.@') &&
    /^(?!\.)(?!.*\.\.)[a-z0-9.!#$%&'*+\/=?^_{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(x.email);
}
export async function writeBoard(entry){
  const {url,key,token}=JSON.parse(process.env.TD_OPENINGS);
  const r=await fetch(url+'/rest/v1/rpc/td_board_v1',{method:'POST',redirect:'error',
    headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({token,entry}),signal:AbortSignal.timeout(8000)});
  if(!r.ok||await r.json()!==true)throw Error('Unavailable');
}
let minute=0,count=0;
export function boardHandler(save=writeBoard){
  return async(req,res)=>{
    res.setHeader('Cache-Control','private, no-store');
    if(req.method!=='POST')return res.status(405).end();
    const h=req.headers;
    if(process.env.VERCEL_ENV!=='production'||h.host!=='towndollars.com'||h.origin!=='https://towndollars.com'||
       (h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin'))return res.status(403).end();
    if(req.url!=='/api/board'||!/^application\/json(;|$)/i.test(h['content-type']||'')||Number(h['content-length'])>2048)return res.status(400).end();
    let x;
    try{x=req.body;if(typeof x==='string')x=JSON.parse(x);if(!valid(x))throw Error()}catch{return res.status(400).end()}
    const now=Math.floor(Date.now()/60000);
    if(now!==minute){minute=now;count=0}
    if(++count>20)return res.status(429).end();
    try{await save(x);return res.status(200).json({accepted:true})}catch{return res.status(503).end()}
  };
}

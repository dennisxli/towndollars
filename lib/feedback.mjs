import {valid as validEmail} from './board.mjs';
export function valid(x){
  return !!x && Object.keys(x).sort().join(',')==='category,consent,email,message,name,receipt,topic,version' &&
    x.version==='feedback-1' && x.consent===true &&
    ['Feedback','Suggestion','Correction'].includes(x.category) &&
    ['General','Tax calculation','Spending breakdown','Property record','Official links and appeals','Accessibility'].includes(x.topic) &&
    typeof x.receipt==='string' && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(x.receipt) &&
    typeof x.name==='string' && x.name.length<=100 && /\p{L}/u.test(x.name) && !/[<>\u0000-\u001f\u007f]/.test(x.name) &&
    typeof x.message==='string' && x.message.trim().length>=3 && x.message.length<=1200 && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(x.message) &&
    validEmail({version:'board-1',email:x.email,consent:true});
}
export async function writeFeedback(entry){
  const {url,key,token}=JSON.parse(process.env.TD_OPENINGS);
  const r=await fetch(url+'/rest/v1/rpc/td_feedback_v1',{method:'POST',redirect:'error',
    headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({token,entry}),signal:AbortSignal.timeout(8000)});
  if(!r.ok||await r.json()!==true)throw Error('Unavailable');
}
let minute=0,count=0;
export function feedbackHandler(save=writeFeedback){
  return async(req,res)=>{
    res.setHeader('Cache-Control','private, no-store');
    if(req.method!=='POST')return res.status(405).end();
    const h=req.headers;
    if(process.env.VERCEL_ENV!=='production'||h.host!=='towndollars.com'||h.origin!=='https://towndollars.com'||
       (h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin'))return res.status(403).end();
    if(req.url!=='/api/feedback'||!/^application\/json(;|$)/i.test(h['content-type']||'')||Number(h['content-length'])>8192)return res.status(400).end();
    let x;
    try{x=req.body;if(typeof x==='string')x=JSON.parse(x);if(!valid(x))throw Error()}catch{return res.status(400).end()}
    const now=Math.floor(Date.now()/60000);
    if(now!==minute){minute=now;count=0}
    if(++count>20)return res.status(429).end();
    try{await save(x);return res.status(200).json({accepted:true})}catch{return res.status(503).end()}
  };
}

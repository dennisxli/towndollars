// The versioned server copy is compared with the exact HTML by tools/check.cjs.
import { createHash } from 'node:crypto';
import disclosure from './disclosure.json' with { type: 'json' };

const sha256 = data => createHash('sha256').update(JSON.stringify(data),'utf8').digest('hex');
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function validate(body) {
  return !!body && typeof body === 'object' && !Array.isArray(body)
    && Object.keys(body).sort().join(',') === 'checked,plan,reference,version'
    && body.checked === true && body.version === disclosure.version
    && typeof body.reference === 'string' && idPattern.test(body.reference)
    && typeof body.plan === 'string' && Object.hasOwn(disclosure.packages, body.plan);
}

// A technical probe is available only from the deployment test harness, never from input.
export async function record(body, storage, probe=false) {
  if (!validate(body)) throw Error('Invalid input');
  const payload = {
    kind: probe ? 'Storage test only' : 'Anonymous disclosure acknowledgment',
    reference: body.reference, serverTime: new Date().toISOString(),
    version: disclosure.version, package: disclosure.packages[body.plan],
    terms: disclosure.terms, acknowledgment: disclosure.acknowledgment, checked: !probe,
    collection: 'Optional package disclosure checkbox', retentionDays: probe ? 1 : 730
  };
  const receipt={...payload,sha256:sha256(payload)};
  const path=(probe?'checks/':'acknowledgments/')+body.reference+'.json';
  try {
    await storage.put(path,JSON.stringify(receipt), {
      access:'private', allowOverwrite:false, addRandomSuffix:false,
      contentType:'application/json', ttlDays:payload.retentionDays
    });
    return receipt;
  } catch {
    // A retry after an interrupted response can only return the same acknowledgment.
    const previous=await storage.get(path,{access:'private',useCache:false});
    if (!previous?.stream) throw Error('Receipt unavailable');
    const {sha256:digest,...found}=await new Response(previous.stream).json();
    if (typeof found.serverTime!=='string' || digest!==sha256(found) ||
        digest!==sha256({...payload,serverTime:found.serverTime})) throw Error('Conflict');
    return {...found,sha256:digest};
  }
}

export function handler(storage){
  // Bound bursts per warm function without tracking visitors or keeping IP addresses.
  let minute=0, used=0;
  return async function acknowledge(req,res) {
    res.setHeader('Cache-Control','private, no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    if (req.method!=='POST') {
      res.setHeader('Allow','POST');
      return res.status(405).end();
    }
    if (process.env.VERCEL_ENV!=='production' || req.headers.origin!=='https://towndollars.com' ||
        req.headers.host!=='towndollars.com' || (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin'))
      return res.status(403).end();
    const contentType=(req.headers['content-type']||'').split(';')[0].trim().toLowerCase();
    const length=req.headers['content-length'];
    if (req.url!=='/api/acknowledgment' || contentType!=='application/json' ||
        (length!==undefined && (!/^\d{1,3}$/.test(length) || Number(length)>256)))
      return res.status(400).end();
    let body;
    try {
      body=req.body;
      if (typeof body==='string') {
        if (Buffer.byteLength(body)>256) return res.status(400).end();
        body=JSON.parse(body);
      }
      if (!validate(body) || Buffer.byteLength(JSON.stringify(body))>256) return res.status(400).end();
    } catch { return res.status(400).end() }
    const current=Math.floor(Date.now()/60000);
    if (minute!==current){minute=current;used=0}
    if (++used>40) return res.status(429).end();
    try {
      const receipt=await record(body,storage);
      return res.status(201).json(receipt);
    } catch {
      // Neither submissions nor internal provider errors belong in logs or responses.
      return res.status(503).end();
    }
  };
}

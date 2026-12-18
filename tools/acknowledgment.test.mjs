// No network. Verify the production handler against a write-once memory store.
import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { handler, record } from "../lib/acknowledgment.mjs";
import terms from "../lib/disclosure.json" with { type: "json" };

const storage = () => {
  const data=new Map();
  return {data,async put(key,value,options){
    if (data.has(key)) throw Error("occupied");
    data.set(key,{value,options});
  },async get(key){
    return data.has(key)?{stream:new Response(data.get(key).value).body}:null;
  }};
};
const request=(plan="evaluation")=>({checked:true,plan,reference:randomUUID(),version:terms.version});
const headers={origin:"https://towndollars.com",host:"towndollars.com","sec-fetch-site":"same-origin",
  "content-length":"124","content-type":"application/json"};
async function run(fn,body,changes={}){
  const res={setHeader(){},status(code){this.code=code;return this},end(){},json(data){this.data=data}};
  await fn({method:"POST",url:"/api/acknowledgment",headers,body,...changes},res);
  return res;
}
process.env.VERCEL_ENV="production";
test("accepts same-origin JSON with charset and optional length, rejects unknown origins and large or malformed bodies",async()=>{
  const store=storage(),fn=handler(store);
  const h={...headers,"content-type":"application/json; charset=UTF-8"};
  delete h["content-length"];
  const body=JSON.stringify(request());
  for(const origin of ["null",undefined,"https://example.com"])
    assert.equal((await run(fn,body,{headers:{...h,origin}})).code,403);
  for(const invalid of [body+" ".repeat(257),null,"{","[]","false"])
    assert.equal((await run(fn,invalid,{headers:h})).code,400);
  assert.equal(store.data.size,0);
  assert.equal((await run(fn,body,{headers:h})).code,201);
  assert.equal(store.data.size,1);
});
test("all packages, exact server time and content, private, retry-safe records",async()=>{
  for(const plan of Object.keys(terms.packages)){
    const store=storage(), fn=handler(store),body=request(plan);
    const before=Date.now(),receipt=await run(fn,body);
    assert.equal(receipt.code,201);
    const {sha256,...payload}=receipt.data;
    assert.deepEqual(payload.terms,terms.terms);
    assert.equal(payload.package,terms.packages[plan]);
    assert.equal(payload.acknowledgment,terms.acknowledgment);
    assert(payload.checked&&Date.parse(payload.serverTime)>=before);
    assert.equal(sha256,createHash("sha256").update(JSON.stringify(payload)).digest("hex"));
    const stored=store.data.get("acknowledgments/"+body.reference+".json");
    assert.equal(stored.options.access,"private");
    assert.equal(stored.options.allowOverwrite,false);
    assert.equal(stored.options.ttlDays,730);
    assert.deepEqual(JSON.parse(stored.value),receipt.data);
    assert.deepEqual((await run(fn,body)).data,receipt.data);
    assert.equal((await run(fn,{...body,plan:plan==="consult"?"proposal":"consult"})).code,503);
    assert.equal(store.data.size,1);
    assert(!/address|owner|parcel|email|ip|useragent|answers/i.test(Object.keys(payload).join(" ")));
  }
});
test("refuses extra fields, unconfirmed or outdated terms, previews, cross-site and reads",async()=>{
  const store=storage(),fn=handler(store),body=request();
  for(const change of [{address:"test"},{email:"test"},{price:10},{plan:"constructor"},{plan:"__proto__"},
    {reference:"bad"},{plan:[]},{checked:false},{version:"old"},{checked:"true"},{probe:true}])
    assert.equal((await run(fn,{...body,...change})).code,400);
  for(const h of [{origin:"https://example.com"},{"sec-fetch-site":"cross-site"},{host:"example.com"},
    {"content-type":"text/plain"},{"content-length":"900"}])
    assert([400,403].includes((await run(fn,body,{headers:{...headers,...h}})).code));
  assert.equal((await run(fn,body,{method:"GET"})).code,405);
  assert.equal((await run(fn,body,{url:"/api/acknowledgment?ref=x"})).code,400);
  process.env.VERCEL_ENV="preview";
  assert.equal((await run(fn,body)).code,403);process.env.VERCEL_ENV="production";
  assert.equal(store.data.size,0);
});
test("failure returns no receipt and synthetic checks are separate",async()=>{
  const store=storage();
  assert.equal((await run(handler({}),request())).code,503);
  const probe=await record(request(),store,true);
  assert.equal(probe.checked,false);
  assert.equal(probe.retentionDays,1);
  assert([...store.data.keys()][0].startsWith("checks/"));
});

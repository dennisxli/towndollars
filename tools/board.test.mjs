import {test} from 'node:test';
import assert from 'node:assert/strict';
import {boardHandler,valid} from '../lib/board.mjs';
const body={version:'board-1',email:'uat@example.invalid',consent:true};
test('Only explicit signup or removal and a valid email',()=>{
 assert.ok(valid(body)&&valid({...body,consent:false}));
 for(const change of [{consent:null},{consent:'yes'},{email:'a@b'},{email:'foo..bar@a.com'},{address:'house'},{version:'opening-2'}])
   assert.ok(!valid({...body,...change}));
});
test('Board requests fail closed and never return an email',async()=>{
 process.env.VERCEL_ENV='production';
 const headers={host:'towndollars.com',origin:'https://towndollars.com','content-type':'application/json'};
 const req={headers,body,url:'/api/board',method:'POST'};
 const res={setHeader(){},status(n){this.code=n;return this},end(){},json(j){assert.deepEqual(j,{accepted:true})}};
 let calls=0;
 const h=boardHandler(async()=>calls++);
 await h({...req,headers:{...headers,origin:'https://example.org'}},res);assert.equal(res.code,403);
 await h({...req,body:{}},res);assert.equal(res.code,400);assert.equal(calls,0);
 await h(req,res);assert.equal(res.code,200);assert.equal(calls,1);
 await boardHandler(async()=>{throw Error()})(req,res);assert.equal(res.code,503);
});

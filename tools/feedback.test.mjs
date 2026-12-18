import {test} from 'node:test';
import assert from 'node:assert/strict';
import {valid,feedbackHandler} from '../lib/feedback.mjs';
import {randomUUID} from 'node:crypto';
const body={category:'Feedback',topic:'General',name:'Test',email:'uat@example.invalid',message:'Test message',consent:true,version:'feedback-1',receipt:randomUUID()};
test('Explicit, limited, categorized feedback only',()=>{
 for(const category of ['Suggestion','Feedback','Correction'])assert.ok(valid({...body,category}));
 for(const change of [{email:'a@b'},{consent:false},{receipt:'bad'},{topic:'invalid'},{category:'Lead'},{name:' '},{message:'  '},{message:'a'.repeat(1201)},{address:'hidden'}])assert.ok(!valid({...body,...change}));
});
test('Feedback requires same origin and successful storage',async()=>{
 process.env.VERCEL_ENV='production';
 const headers={host:'towndollars.com',origin:'https://towndollars.com','content-type':'application/json'};
 const req={headers,body,url:'/api/feedback',method:'POST'};
 const res={setHeader(){},status(n){this.code=n;return this},end(){},json(j){assert.deepEqual(j,{accepted:true})}};
 let calls=0;
 const h=feedbackHandler(async()=>calls++);
 await h({...req,headers:{...headers,origin:'https://example.org'}},res);assert.equal(res.code,403);
 await h({...req,body:{}},res);assert.equal(res.code,400);assert.equal(calls,0);
 await h(req,res);assert.equal(res.code,200);assert.equal(calls,1);
 await feedbackHandler(async()=>{throw Error()})(req,res);assert.equal(res.code,503);
});

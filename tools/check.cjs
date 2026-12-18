/* Run with node tools/check.cjs. No packages or network necessary. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const groups = JSON.parse(html.match(/<script type="application\/json" id="parcels">([^<]+)<\/script>/)[1]);
const records = Object.values(groups).flat();
assert.equal(records.length,21435);
assert.equal(new Set(records.map(r=>r[1])).size,records.length);
const source=html.match(/<script type="application\/json" id="parcels">([^<]+)<\/script>/)[1];
const digest = require('node:crypto').createHash('sha256').update(source).digest('hex');
assert.equal(digest,'ea2fc353e70f2104ba46cf7c672e93be6c47fa2940cc57cf35540fe000606485',
  'Compare a new source edition with the town PDF and review before replacing the approved digest.');
const addresses = new Map();
for(const [street,units] of Object.entries(groups)) {
  for(const [num,pid,page,...values] of units) {
    assert(/^\d/.test(num) && Number.isInteger(pid) && page>=1 && page<=489);
    assert.equal(values.length,2,'Expected prior and proposed values');
    assert(values.every(v=>Number.isSafeInteger(v) && v>0),'Missing market value');
    const key=street+' '+num;
    addresses.set(key,(addresses.get(key)||0)+1);
  }
}
assert.equal(addresses.size,21071);
assert.equal([...addresses.values()].filter(n=>n>1).length,131);
const logic=html.slice(html.indexOf('function taxFor('),html.indexOf('function renderBudget('));
const {taxFor,allocate}=Function(logic+'; return {taxFor,allocate}')();
for(const [market,expected] of [[500000,1636950],[620000,2029818]]) {
  const {assessed,annual}=taxFor(market,46.77);
  assert.equal(assessed,market*7/10);
  assert.equal(Math.round(annual*100),expected);
  console.log(market,assessed,'expected',expected/100,'actual',annual.toFixed(2));
}
const sample=Function(html.slice(html.indexOf('const TOWNS ='),html.indexOf('const byId ='))+';return TOWNS["west-hartford"]')();
for(let market=200000;market<=1200000;market+=10000) {
  for(const rate of [46.77,sample.mill]){
    const {annual}=taxFor(market,rate);
    assert.equal(Math.round(annual*100),market*7*Math.round(rate*100)/10000);
    const parts=allocate(annual,sample.cats);
    assert.equal(parts.reduce((x,y)=>x+y,0),Math.round(annual));
  }
}
assert(!/localStorage|sessionStorage|navigator.sendBeacon|fetch\(|XMLHttpRequest|<script[^>]+src=|<form\b/.test(html));
assert(html.includes('not a financial audit')&&html.includes('Illustrative figures only.'));
console.log('PASS · directory coverage, full slider, allocation, disclosure and privacy checks');

// Exercise the reviewed data and verify the deployed comparison matches the source files.
assert(html.includes('const CURRENT_RATE = 46.77;'));
assert.equal(require('./packages/build.cjs')(html), html, 'Run node tools/packages/build.cjs');
assert(html.includes('id="understand">Understand my tax bill'));
for(const id of ['topAppeal','receiptAppeal','appealStart']) {
  const tag=html.match(new RegExp('<a [^>]*id="'+id+'"[^>]*>'))[0];
  assert(tag.includes('href="#deadlines"'));
}
assert(!/planDraft|<form\b|type="submit"|<iframe|<script[^>]+src=/.test(html));
assert(html.includes("form-action 'none'") && html.includes("connect-src 'none'"));
for (const price of ['$49.99','$99.99','$299']) {
  assert(html.includes('class="plan-price">'+price+'</strong>'));
  assert(html.includes('<b>'+price+'</b>'));
}
assert(html.includes('30-minute consultation'));
assert(html.includes('id="packageLink" href="#services"'));
assert.equal(html.match(/<a [^>]*href="#services"/g).length,3);
assert(html.includes('id="restore"') && html.includes('id="editReceipt"'));
console.log('PASS · report digest, full coverage, editable receipt, appeal links and price cards');

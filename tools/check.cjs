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
const logic=html.slice(html.indexOf('function taxFor('),html.indexOf('const ledger='));
const {taxFor,allocate}=Function(logic+'; return {taxFor,allocate}')();
for(const [market,expected] of [[500000,1636950],[620000,2029818]]) {
  const {assessed,annual}=taxFor(market,46.77);
  assert.equal(assessed,market*7/10);
  assert.equal(Math.round(annual*100),expected);
  console.log(market,assessed,'expected',expected/100,'actual',annual.toFixed(2));
}
const ledger=JSON.parse(html.match(/<script type="application\/json" id="budgetData">([^<]+)<\/script>/)[1]);
assert.deepEqual(ledger,require('../data/west-hartford-fy27.json'),'Budget data and embedded copy differ');
const root=ledger.root;
assert.equal(root.amount,387312715);
assert.equal(root.prior,367732066);
assert.equal(root.actual,351997871);
assert.equal(root.children[0].amount,226156566);
function verify(row,level=0){
  assert(row.label && row.amount>0 && Number.isInteger(row.amount) && row.page>0);
  if(!row.children)return 1;
  assert.equal(row.children.reduce((sum,x)=>sum+x.amount,0),row.amount,row.label);
  return row.children.reduce((sum,x)=>sum+verify(x,level+1),0);
}
assert.equal(verify(root),598);
assert.equal(verify(root.children[0]),68);
function verifyAllocation(row,cents){
  if(!row.children)return;
  const parts=allocate(cents,row.children);
  assert.equal(parts.reduce((x,y)=>x+y,0),cents);
  parts.forEach((n,i)=>{
    assert(Math.abs(n-cents*row.children[i].amount/row.amount)<1);
    verifyAllocation(row.children[i],n);
  });
}
for(let market=200000;market<=1200000;market+=10000) {
  const {annual}=taxFor(market,46.77);
  assert.equal(Math.round(annual*100),market*7*4677/10000);
  verifyAllocation(root,Math.round(annual*100));
}
for(const n of [0,1,349,1200678,69999299930])verifyAllocation(root,n);
assert(!/localStorage|sessionStorage|navigator.sendBeacon|XMLHttpRequest|<script[^>]+src=|<form\b/.test(html));
assert(html.includes('not a financial audit')&&html.includes('My share is illustrative.'));
console.log('PASS · directory coverage, full slider, allocation, disclosure and privacy checks');

// Exercise the reviewed data and verify the deployed comparison matches the source files.
assert(html.includes('const CURRENT_RATE = 46.77;'));
assert.equal(require('./packages/build.cjs')(html), html, 'Run node tools/packages/build.cjs');
assert(html.includes('id="understand">Understand my tax bill'));
for(const id of ['topAppeal','receiptAppeal','appealStart']) {
  const tag=html.match(new RegExp('<a [^>]*id="'+id+'"[^>]*>'))[0];
  assert(tag.includes(id==='receiptAppeal'?'href="#services"':'href="#deadlines"'));
}
assert(!/planDraft|<form\b|type="submit"|<iframe|<script[^>]+src=/.test(html));
assert(html.includes("form-action 'none'") && html.includes("connect-src https://towndollars.com/api/acknowledgment;"));
for (const price of ['$49.99','$99.99','$299']) {
  assert(html.includes('class="plan-price">'+price+'</strong>'));
  assert(html.includes('<b>'+price+'</b>'));
}
assert(html.includes('30-minute consultation'));
assert(html.includes('id="packageLink" href="#services"'));
assert.equal(html.match(/<a [^>]*href="#services"/g).length,4);
assert(html.includes('id="restore"') && html.includes('id="editReceipt"'));
console.log('PASS · report digest, full coverage, editable receipt, appeal links and price cards');

assert(html.includes('Reservations are closed.') && html.includes('50% deposit') && !html.includes('$10 deposit'));
assert(!html.match(/<input [^>]*id="acknowledge"[^>]*checked/i));
assert(html.match(/<button [^>]*data-plan=/g).length===3);
assert(html.includes('No outcome is guaranteed.'));
assert(!html.includes('44.42')&&!html.includes('328 million'));
console.log('PASS · 598 funded lines, every cent reconciled, 68 school accounts, disclosure and reservation limits');

assert.equal(require('./budget-build.cjs')(html),html);
assert.equal((html.match(/fetch\(/g)||[]).length,1);
assert(html.includes('fetch("/api/acknowledgment",'));
assert(html.includes('body:JSON.stringify({plan:key,version:disclosureVersion,checked:true,reference})'));
assert(html.includes('credentials:"omit"'));
assert(html.includes('referrerPolicy:"strict-origin"'));
const datesAndPrices=html.slice(html.indexOf('function offerWindow('),html.indexOf('function refreshAvailability('));
const {offerWindow,splitPrice}=Function(datesAndPrices+'; return {offerWindow,splitPrice}')();
for(const [at,closed,current] of [
  ['2027-01-01T04:59:59.999Z',true,true],['2027-01-01T05:00:00Z',false,true],
  ['2027-01-16T04:59:59.999Z',false,true],['2027-01-16T05:00:00Z',false,false]
])assert.deepEqual(offerWindow(Date.parse(at)),{closed,current});
for(const [price,deposit,balance] of [[4999,2500,2499],[9999,5000,4999],[29900,14950,14950]]){
  assert.deepEqual(splitPrice(price),{deposit,balance});
  assert.equal(deposit+balance,price);
}
assert(html.includes('datetime="2027-01-15"')&&html.includes("No payment today."));
console.log("PASS · availability, Eastern cutoffs and deposits + balances");
const contract=require('../lib/disclosure.json');
assert(html.includes('const disclosureVersion="'+contract.version+'";'));
const label=id=>html.split('id="'+id+'">')[1].split(/<\/(?:span|p)>/)[0].replace(/<[^>]+>/g,'');
assert.deepEqual(['scopeTerms','scopeLimits','scopeStatus','scopeRecord'].map(label),contract.terms);
assert.equal(label("scopeCheck"),contract.acknowledgment);
for(const [key,name] of Object.entries(contract.packages)){
  const [title,price]=html.split('id="'+key+'Name">')[1].split('</strong>')[0].split(/<\/h3>\s*<strong class="plan-price">/);
  assert.equal(name,title+" · "+price);
}
console.log("PASS · exact terms, checkbox, plan and scope match server version",contract.version);

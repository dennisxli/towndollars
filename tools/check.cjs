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
assert(!/sessionStorage|navigator.sendBeacon|XMLHttpRequest|<script[^>]+src=/.test(html));
assert(html.includes('not a financial audit')&&html.includes('My share is illustrative.'));
console.log('PASS · directory coverage, full slider, allocation, disclosure and privacy checks');

// Exercise the reviewed data and verify the deployed comparison matches the source files.
assert(html.includes('const CURRENT_RATE = 46.77;'));
assert.equal(require('./packages/build.cjs')(html), html, 'Run node tools/packages/build.cjs');
assert(html.includes('id="understand">Check my assessment'));
for(const id of ['topAppeal','receiptAppeal']) {
  const tag=html.match(new RegExp('<a [^>]*id="'+id+'"[^>]*>'))[0];
  assert(tag.includes('href="#deadlines"'));
}
assert(!/planDraft|<iframe|<script[^>]+src=/.test(html));
assert(html.includes("form-action 'none'") && html.includes("connect-src https://towndollars.com/api/acknowledgment https://towndollars.com/api/openings https://towndollars.com/api/board https://towndollars.com/api/feedback https://towndollars.com/_vercel/insights/view https://towndollars.com/_vercel/insights/event;"));
for (const price of ['$49.99','$99.99','$299']) {
  assert(html.includes('class="plan-price">'+price+'</strong>'));
  assert(html.includes('<b>'+price+'</b>'));
}
assert(html.includes('30-minute consultation'));
assert(html.includes('href="#services" class="help"'));
assert(html.includes('id="receiptOffer" hidden') && html.includes('href="#evaluationPackage">See the planned $49.99 evaluation'));
assert(html.includes('id="evaluationSample"') && html.includes('href="#evaluationSample">Read a fictional sample evaluation'));
assert(html.includes('class="primary" id="viewOnly">Continue to notification form without saving'));
assert.equal((html.match(/>Request opening notification<span/g)||[]).length,3);
assert.equal(html.match(/<a [^>]*href="#services"/g).length,1);
assert(html.includes('id="restore"') && html.includes('id="editReceipt"'));
console.log('PASS · report digest, full coverage, editable receipt, appeal links and price cards');

assert(!html.includes('deposit') && html.includes('Notify me when available'));
assert.equal(html.match(/<form /g).length,3);
assert(html.includes('required id="leadConsent"') && html.includes('fetch("/api/openings"'));
assert(!html.match(/<input [^>]*id="acknowledge"[^>]*checked/i));
assert(html.match(/<button [^>]*data-plan=/g).length===3);
assert(html.includes('No outcome is guaranteed.'));
assert(!html.includes('44.42')&&!html.includes('328 million'));
console.log('PASS · 598 funded lines, every cent reconciled, 68 school accounts, disclosure and reservation limits');

assert.equal(require('./budget-build.cjs')(html),html);
assert.equal((html.match(/fetch\(/g)||[]).length,4);
assert(html.includes('fetch("/api/board",') && html.includes('id="boardConsent" required'));
assert(html.includes('fetch("/api/acknowledgment",'));
assert(html.includes('body:JSON.stringify({plan:key,version:disclosureVersion,checked:true,reference})'));
assert(html.includes('credentials:"omit"'));
assert(html.includes('referrerPolicy:"strict-origin"'));
assert(html.includes('2027-01-01T00:00:00-05:00'));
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

const validator=fs.readFileSync(require('node:path').join(__dirname,'../lib/openings.mjs'),'utf8').split('export function valid')[0];
assert(html.includes(validator));
assert(html.includes('id="leadPhone" required'));
assert(html.includes("Email me once if an appointment opens for this package within 90 days. I’m not agreeing to calls, texts or other marketing. No purchase is required."));

const history=ledger.history;
assert.deepEqual(history.district,[190158676,200062772,214051800,226156566]);
assert.deepEqual(history['5']['5112'],[72945106,74855930,77784910]);
assert.equal(history['5']['5151'][1],null);
assert.equal(history.town.length,580);
const recorded=new Set(history.town.map(row=>JSON.stringify(row.slice(0,3))));
assert.equal(recorded.size,580);
function checkSeries(row,source=0){
  source=row.source??source;
  if(source===1)assert.equal(history[row.page][row.code||row.label].length,3);
  else if(row.actual==null)assert(recorded.delete(JSON.stringify([row.page,row.label,row.amount])));
  (row.children||[]).forEach(r=>checkSeries(r,source));
}
checkSeries(root);
assert(!recorded.size);
console.log('PASS · historical schedules, no duplicate town keys or implicit zeros');

assert(html.includes('id="servicesTitle">Optional professional assistance</h2>'));
assert(html.includes('id="officialRoute" href="https://www.westhartfordct.gov/government-services/boards-commisions/board-of-assessment-appeals"'));
assert(html.includes('href="#municipalities">Partner with TownDollars') && html.includes('id="municipalities"'));
assert(html.includes('fetch("/api/feedback",') && html.includes('id="feedbackConsent" required'));

// The only storage check is a fail-closed guard against existing attribution.
assert.equal((html.match(/localStorage/g)||[]).length,1);
assert(html.includes('Object.hasOwn(window.localStorage,"__va_attribution")'));
assert(html.includes("script-src 'unsafe-inline' https://towndollars.com/_vercel/insights/script.js;"));
assert(html.includes('client.src="/_vercel/insights/script.js"'));
assert(html.includes('window.va("beforeSend"'));
assert(html.includes('client.dataset.disableAutoTrack="1"'));
assert(!/window\.va\("(identify|group|enableCookie)"/.test(html));

/* Run with node tools/check.cjs. No packages or network necessary. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const groups = JSON.parse(html.match(/<script type="application\/json" id="parcels">([^<]+)<\/script>/)[1]);
const records = Object.values(groups).flat();
assert.equal(records.length,21435);
assert.equal(new Set(records.map(r=>r[1])).size,records.length);
const addresses = new Map();
for(const [street,units] of Object.entries(groups)) {
  for(const [num,pid,page,...values] of units) {
    assert(/^\d/.test(num) && Number.isInteger(pid) && page>=1 && page<=489);
    assert.equal(values.length,0,'Public directory must not include review-only values');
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

// Keep the noncommercial deployment and the standalone price comparison distinct.
const withPackages = require('./packages/build.cjs');
const preview = withPackages(html);
assert(!html.includes('id="services"') && !html.includes('$49.99'));
for (const page of [html,preview]) {
  assert(page.includes('id="understand">Understand my tax bill'));
  assert(page.includes('href="#deadlines" id="appealStart"'));
  assert(!/planDraft|<form\b|type="submit"|<iframe|<script[^>]+src=/.test(page));
  assert(page.includes("form-action 'none'") && page.includes("connect-src 'none'"));
}
for (const price of ['$49.99','$99.99','$299']) {
  assert(preview.includes('class="plan-price">'+price+'</strong>'));
  assert(preview.includes('<b>'+price+'</b>'));
}
assert(preview.includes('30-minute consultation'));
assert(preview.includes('id="packageLink" href="#services"'));
assert.equal(preview.match(/<a [^>]*href="#services"/g).length,3);
assert.equal(preview.match(/<script[^>]*>[\s\S]*?<\/script>/g).join(''), html.match(/<script[^>]*>[\s\S]*?<\/script>/g).join(''));
console.log('PASS · free site, three package links, matching prices and unchanged scripts');

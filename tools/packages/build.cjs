// Keep the two package components in the static page in sync with their sources.
// Running this tool writes a local file only. It never deploys or calls an API.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file),'utf8');
function withPackages(page) {
  const section = read('section.html');
  const cards = [...section.matchAll(/<article id="(\w+)"[^>]+>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>\s*<strong class="plan-price">([^<]+)<\/strong>/g)];
  if(cards.length!==3) throw Error('Expected all three package prices');
  // Use the same labels and prices for the compact phone index and the cards.
  const links=cards.map(([,id,name,price]) =>
    '<a href="#'+id+'"><span>'+name+'</span><b>'+price+'</b></a>').join('');
  const comparison=section.replace('<!-- package-jumps -->',() =>
    '<div class="package-jumps" role="group" aria-label="Jump to a package">'+links+'</div>');
  const css='/* packages:start */\n'+read('section.css')+'/* packages:end */';
  const cardsHtml='<!-- packages:start -->\n'+comparison+'<!-- packages:end -->';
  function update(start,end,content) {
    const a=page.indexOf(start), b=page.indexOf(end);
    if(a<0 || b<=a || page.lastIndexOf(start)!==a || page.lastIndexOf(end)!==b)
      throw Error('Missing or duplicated component '+start);
    page=page.slice(0,a)+content+page.slice(b+end.length);
  }
  update('/* packages:start */','/* packages:end */',css);
  update('<!-- packages:start -->','<!-- packages:end -->',cardsHtml);
  return page;
}
module.exports=withPackages;
if(require.main===module) {
  const result=withPackages(read('../../index.html'));
  const file=path.join(__dirname,'../../index.html');
  if(fs.readFileSync(file,'utf8')!==result) fs.writeFileSync(file,result);
  console.log('Package section synchronized.');
}

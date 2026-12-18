// A local comparison based on the current free site. Never publish this automatically.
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
  const slots = [
    ['</style>\n</head>',read('section.css')+'\n</style>\n</head>'],
    ['<a href="#budget">Spending</a>', '<a href="#services">Packages</a><a href="#budget">Spending</a>'],
    ['<!-- package-action -->','<a id="packageLink" href="#services">Compare packages <svg aria-hidden="true"><use href="#arrow"/></svg></a>'],
    ['<!-- package-guide -->','<a href="#services" class="help">Compare packages from $49.99 →</a>'],
    ['<!-- package-comparison -->',comparison]
  ];
  for (const [slot,content] of slots) {
    if(page.split(slot).length!==2) throw Error('Expected one slot for '+slot);
    page=page.replace(slot,()=>content);
  }
  return page;
}
module.exports=withPackages;
if(require.main===module) {
  const result=withPackages(read('../../index.html'));
  const file=path.join(__dirname,'Packages-Preview.html');
  fs.writeFileSync(file,result);
  console.log(file);
}

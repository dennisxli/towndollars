// Keep the dated ledger and the offline receipt in sync. No network access.
// Use verify_source.py separately to recheck each figure against the official PDFs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

function validate({adopted, checked, sources, root}) {
  assert.equal(adopted, '2026-04-20');
  assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
  assert(checked >= adopted);
  const editions = [
    ['resources.finalsite.net', '3426a3006cb02ced33bf006f0194e465f165eebd55c9aaf171c8dbbdd77fac59'],
    ['drive.google.com', 'd62860c1ce56eb0b37ab616615ac94522d9a67fc2647c5374fb5faef3e7318eb']
  ];
  assert.equal(sources.length, editions.length);
  sources.forEach(({title, url, sha256, accessed}, i) => {
    const link = new URL(url);
    assert(title && link.protocol === 'https:' && link.hostname === editions[i][0]);
    assert.equal(sha256, editions[i][1], 'Review changed PDF edition');
    assert(Number.isFinite(Date.parse(accessed)), 'Missing retrieval time');
  });
  const [schools, services, capital] = root.children;
  assert.deepEqual(root.children.map(x => x.amount), [226156566, 143835219, 17320930]);
  assert.deepEqual([root.actual, root.prior, root.amount], [351997871, 367732066, 387312715]);
  assert.deepEqual([schools, services, capital].map(x => x.children.length), [4, 17, 2]);
  const codes = new Set();
  let lines = 0;
  // A school appropriation has a town citation. Only the breakdown inherits WHPS.
  function visit(row, parent, inherited = 0) {
    const id = row.source === undefined ? inherited : row.source;
    assert.equal(id, parent === schools ? 1 : inherited, 'Incorrect source for ' + row.label);
    const expected = row === services ? 3 : row === root || parent === root || parent === services ? 45 :
      parent === capital ? 66 : undefined;
    assert(Number.isInteger(row.page) && (expected ? row.page === expected :
      id === 1 ? row.page >= 5 && row.page <= 7 : row.page >= 70 && row.page <= 334),
      'Invalid PDF page for ' + row.label);
    assert(typeof row.label === 'string' && row.label.trim() && Number.isSafeInteger(row.amount) && row.amount > 0);
    if (!row.children) {
      lines++;
      if (id === 1) {
        assert(/^5\d{3}$/.test(row.code) && !codes.has(row.code), 'Invalid or repeated WHPS account');
        codes.add(row.code);
      }
      return;
    }
    assert(Array.isArray(row.children) && row.children.length);
    assert.equal(new Set(row.children.map(x => x.label)).size, row.children.length, 'Duplicate under ' + row.label);
    const keys = row === root || row === services ? ['actual', 'prior', 'amount'] : ['amount'];
    for (const key of keys) {
      assert(row.children.every(x => Number.isSafeInteger(x[key])));
      assert.equal(row.children.reduce((sum, x) => sum + x[key], 0), row[key], row.label + ' ' + key);
    }
    row.children.forEach(child => visit(child, row, id));
  }
  visit(root);
  assert.equal(lines, 598);
  assert.equal(codes.size, 68);
}

function withBudget(page) {
  const ledger = JSON.parse(read('data/west-hartford-fy27.json'));
  validate(ledger);
  const start = '<script type="application/json" id="budgetData">';
  const pos = page.indexOf(start);
  const end = page.indexOf('</script>', pos + start.length);
  if (pos < 0 || pos !== page.lastIndexOf(start) || end < 0 || page.slice(pos + start.length, end).includes('<'))
    throw Error('Missing, duplicated or malformed budgetData script');
  // Escaping all less-than signs prevents even a literal closing script tag.
  const json = JSON.stringify(ledger).replace(/</g, '\\u003c');
  return page.slice(0, pos + start.length) + json + page.slice(end);
}

module.exports = withBudget;
if (require.main === module) {
  const page = read('index.html');
  const result = withBudget(page);
  if (process.argv.includes('--check')) {
    assert(result === page, 'Run node tools/budget-build.cjs to synchronize index.html');
  } else if (result !== page) {
    fs.writeFileSync(path.join(__dirname, '..', 'index.html'), result);
  }
  console.log('Budget verified and synchronized. All 598 funded lines reconcile.');
}

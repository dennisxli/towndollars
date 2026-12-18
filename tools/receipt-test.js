// Run on a disposable local copy of the page. This script replaces network functions.
// Reload the tab after testing. The console should report COMPLETE followed by a count and zero failures.
(async function testTownAutofill() {
  const $ = id => document.getElementById(id);
  const txt = id => $(id).textContent.trim();
  const visible = id => !!$(id) && $(id).getClientRects().length > 0 &&
    getComputedStyle($(id)).visibility !== 'hidden';
  const numeric = id => Number($(id).value.replace(/[$,\s]/g, ''));
  const failures = [], attempts = [];
  let count = 0;
  function check(ok, name) {
    count++;
    if (!ok) {
      failures.push(name);
      console.error('FAIL', name);
    }
  }
  function input(id, value) {
    $(id).value = value;
    $(id).dispatchEvent(new Event('input', {bubbles:true}));
  }
  function key(key) {
    $('address').dispatchEvent(new KeyboardEvent('keydown', {key, bubbles:true, cancelable:true}));
  }
  function searchFor(value) {
    $('address').focus();
    input('address', value);
  }
  function layout(stage) {
    const root = document.documentElement;
    check(root.scrollWidth <= root.clientWidth + 1, stage+' no overflow');
    if (visible('ticket')) check($('ticket').scrollWidth <= $('ticket').clientWidth + 2,
      stage+' receipt fits');
  }
  function source(page) {
    const a = $('pageLink');
    const link = new URL(a.href);
    check(visible('pageLink') && link.protocol === 'https:' &&
      /(^|\.)(finalsite\.net|westhartfordct\.gov)$/i.test(link.hostname) &&
      /\.pdf$/i.test(link.pathname) && !link.search && link.hash === '#page='+page,
      'official page '+page);
  }
  const sensitive = /Abbotsford|Arnold Way|\bPID\b/i;
  const amended = /edit|override|amend|adjust|custom|personal|manual|your (?:entries|entry|changes|notice|figures|value|input)|entered|modified|updated by you/i;
  function privacy(stage) {
    const print = txt('printReceipt');
    check(!sensitive.test(print), stage+' print without address or identifier');
    if (typeof receiptText === 'string') check(!sensitive.test(receiptText), stage+' copy without address or identifier');
    check(!location.search && !sensitive.test(decodeURIComponent(location.hash)), stage+' clean URL');
  }
  function empty(stage) {
    check(!visible('results') && !txt('rAnnual') && !txt('oldM') && !txt('newM') &&
      !txt('oldA') && !txt('newA'), stage+' no stale figures');
    check(!/\$\d/.test(txt('printReceipt')) && !/\$\d/.test(txt('receiptStatus')),
      stage+' no stale print or live announcement');
    if (typeof receiptText === 'string') check(!receiptText, stage+' no stale copy');
  }
  function firstParcel(stage) {
    check(visible('results') && visible('ticket') && visible('rAnnual'), stage+' automatic receipt');
    check(numeric('valueInput') === 230800 && numeric('nextInput') === 393200 &&
      numeric('rateInput') === 46.77, stage+' exact prefill');
    check(txt('oldM') === '$230,800' && txt('newM') === '$393,200', stage+' market');
    check(txt('oldA') === '$161,560' && txt('newA') === '$275,240', stage+' assessment');
    check(txt('gap').includes('162,400') && txt('assessedGap').includes('113,680'), stage+' deltas');
    check(txt('rAnnual') === '$7,556.16', stage+' prior tax');
    check(txt('receiptStatus') && $('receiptStatus').matches('[role="status"],[aria-live]'),stage+' live status');
    check(/town|report|revaluation|nov|official/i.test(txt('basis')), stage+' report attribution');
    check(txt('printReceipt').includes('7,556.16') && /page 1\b/.test(txt('printReceipt')),
      stage+' print with original source');
    source(1);
    privacy(stage);
    layout(stage);
  }
  try {
    // Protect a local test even if network or persistent-storage code is added later.
    window.fetch = () => {attempts.push('fetch');return Promise.reject(Error('network blocked'));};
    XMLHttpRequest.prototype.send = () => attempts.push('XHR');
    navigator.sendBeacon = () => {attempts.push('beacon');return false;};
    Storage.prototype.setItem = () => attempts.push('storage');
    window.open = () => {attempts.push('window.open');return null;};
    document.addEventListener('submit', e => {e.preventDefault();attempts.push('submit');}, true);
    document.addEventListener('securitypolicyviolation', e => attempts.push(e.violatedDirective));
    const csp = document.querySelector('meta[http-equiv="Content-Security-Policy"]').content;
    check(csp.includes("connect-src https://towndollars.com/api/acknowledgment https://towndollars.com/api/openings;") && csp.includes("form-action 'none'"),'no direct form navigation, two private endpoints');
    check(!document.querySelector('form:not(#openingForm),script[src],iframe'),'no live embeds');
    layout('initial');
    searchFor('105 a');
    check(visible('addressList') && $('addressList').children.length > 1,'partial suggestions');
    empty('partial');
    searchFor('105 Abbotsford Ave, West Hartford CT');
    check($('addressList').children.length === 1, 'abbreviation and city');
    key('ArrowDown');
    check(!!$('address').getAttribute('aria-activedescendant'),'keyboard highlight');
    key('Enter');
    check(!visible('addressList') && txt('pid').includes('3'),'selected parcel');
    firstParcel('original');
    const originalBasis = txt('basis');
    if (!visible('valueInput')) {
      check(visible('manual'),'editor trigger reachable');
      $('editReceipt').click();
    }
    for (const id of ['valueInput','nextInput','rateInput','resetBtn'])
      check(visible(id) && !$(id).disabled && !$(id).readOnly,'editable '+id);
    input('nextInput','400,000');
    check(txt('newM') === '$400,000' && txt('newA') === '$280,000','proposed amendment');
    check(txt('rAnnual') === '$7,556.16','proposed amendment leaves tax unchanged');
    check(txt('basis') !== originalBasis && amended.test(txt('basis')), 'amendment attributed to user');
    check(amended.test(txt('printReceipt')) && txt('printReceipt').includes('400,000'),
      'printed amendment identified');
    source(1);
    privacy('amended');
    input('valueInput','$500,000');
    check(txt('oldA') === '$350,000' && txt('rAnnual') === '$16,369.50','prior amendment recalculates');
    input('rateInput','40');
    check(txt('rAnnual') === '$14,000.00' && txt('newA') === '$280,000','rate amendment');
    input('rateInput','');
    check(!visible('rAnnual') && visible('newA') && !txt('rAnnual'),'missing rate preserves comparison only');
    input('rateInput','46.77');
    input('valueInput','620000');
    check(txt('oldA') === '$434,000' && txt('rAnnual') === '$20,298.18','second prior amendment');
    layout('editor');
    input('nextInput','12,3');
    check($('nextInput').getAttribute('aria-invalid') === 'true','malformed amended value flagged');
    empty('invalid amendment');
    $('resetBtn').click();
    firstParcel('reset');
    check(txt('basis') === originalBasis,'reset removes user attribution');
    searchFor('26 Arnold Way');
    empty('new search');
    check(!visible('pageLink') && !numeric('valueInput') && !numeric('nextInput'),'no previous parcel after edit');
    const options = Array.from($('addressList').children);
    check(options.length > 1 && new Set(options.map(el => el.textContent)).size === options.length,
      'same address options distinguishable by PID');
    key('Enter');
    empty('ambiguous Enter');
    const chosen = options.find(el => /\b1132\b/.test(el.textContent));
    check(chosen && chosen.isConnected,'specific PID still available');
    chosen.click();
    check(txt('pid').includes('1132') && txt('oldM') === '$6,200' && txt('newM') === '$9,300',
      'selected PID determines same-address values');
    source(24);
    privacy('same address');
    searchFor('PID 2');
    key('Enter');
    check(txt('oldM') === '$182,900' && txt('newM') === '$309,500' && txt('rAnnual') === '$5,987.96',
      'new property uses its own values and original rate');
    source(1);
    privacy('second address');
    $('clearAddress').click();
    empty('clear');
    check(!$('address').value && !$('valueInput').value && !$('nextInput').value &&
      !visible('pageLink') && !txt('pid'),'clear removes selected source and values');
    searchFor('000000 No Matching Road');
    check(!visible('addressList') && !!txt('addressStatus'), 'no-match feedback');
    empty('no match');
    await new Promise(resolve => setTimeout(resolve, 120));
    check(!attempts.length, 'no network or storage calls '+attempts.join(','));
    layout('end');
  } catch (error) {
    check(false, String(error));
    console.error(error.stack);
  }
  console.error('COMPLETE', count, failures.length, failures.join(' | '));
})();

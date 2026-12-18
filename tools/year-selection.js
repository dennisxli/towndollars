// Run on a clean page in an isolated browser. No requests or submissions.
(async()=>{
  const get=id=>document.getElementById(id);
  const check=(value,why)=>{if(!value)throw Error(why)};
  location.hash="municipalities";
  await new Promise(r=>setTimeout(r,100));
  check(!get("municipalities").hidden&&get("about").hidden&&get("townContent").hidden,"Partnership page");
  location.hash="budget";
  await new Promise(r=>setTimeout(r,100));
  get("yearsBtn").click();
  const picks=[...get("yearPick").querySelectorAll("input")];
  check(picks.map(p=>+p.checked).join("")==="0011","Two budgets by default");
  get("schools").open=true;
  get("schoolFilter").value="5112";
  get("schoolFilter").dispatchEvent(new Event("input"));
  const account=document.querySelector('[data-search^="5112"]');
  for(let mask=1;mask<16;mask++){
    const selected=i=>Boolean(mask&(1<<i));
    picks.forEach((p,i)=>p.checked=selected(i));
    get("yearPick").dispatchEvent(new Event("change"));
    check(picks.some(p=>p.disabled)===(picks.filter(p=>p.checked).length===1),"Last choice");
    const expected=["72,945,106","74,855,930","77,784,910","81,528,591"];
    const text=account.innerText;
    expected.forEach((n,i)=>check(text.includes(n)===selected(i),"Selection "+mask+" amount "+n));
    check(text.includes("WHPS budget change")===(selected(2)&&selected(3)),"Comparable fiscal years");
    check(document.documentElement.scrollWidth<=innerWidth,"Horizontal overflow");
  }
  get("recentYears").click();
  get("segMine").click();
  check(get("totalYears").hidden&&get("segMine").getAttribute("aria-pressed")==="true","Restore current share");
  return "PASS: 15 combinations, partnership navigation, share mode";
})()

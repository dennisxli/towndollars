// Run in an isolated test browser. This never submits a real disclosure.
(async function(){
  const $=id=>document.getElementById(id);
  const checks=[],failed=[];
  const test=(pass,msg)=>{checks.push(msg);if(!pass){failed.push(msg);console.error("FAIL",msg)}};
  const next=()=>new Promise(resolve=>setTimeout(resolve,80));
  const input=(key,text)=>{ $(key).value=text;$(key).dispatchEvent(new Event("input")); };
  const layout=stage=>test(document.documentElement.scrollWidth<=document.documentElement.clientWidth+1,"overflow "+stage);
  const cents=el=>Number(el.textContent.replace(/\D/g,""));
  try{
    const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);
    test(new Set(ids).size===ids.length,"unique IDs");
    for(const a of document.querySelectorAll('a[href^="#"]'))test(!!$(a.hash.slice(1)),'anchor '+a.hash);
    for(const n of document.querySelectorAll('[aria-controls],[aria-describedby],[aria-labelledby]'))
      for(const key of ["aria-controls","aria-describedby","aria-labelledby"])
        for(const id of (n.getAttribute(key)||"").split(/\s+/).filter(Boolean))test(!!$(id),'IDREF '+id);
    test($("receiptAppeal").hash==="#deadlines"&&$("topAppeal").hash==="#deadlines","help paths");
    test(document.body.innerText.includes("not a financial audit")&&document.body.innerText.includes("My share is illustrative"),"disclosures");
    test(document.querySelectorAll(".expense").length===598,"line count");
    test(document.querySelectorAll(".expense a[href*='#page=']").length===598,"direct links");
    test(cents($("stackTotal"))===387312715,"fund");
    test($("egChange").textContent.includes("25%"),"example");
    $("billCompare").open=true;
    input("pastBill","$12,000");
    for(const [bill,expected] of [["13800","$150.00 more per month"],["10800","$100.00 less per month"],["12000","stayed the same"],["-100","positive"],["10,0","positive"]]){
      input("nowBill",bill);
      test($("billDiff").textContent.includes(expected),"compare "+bill);
    }
    layout("annual bill comparison");
    $("billCompare").open=false;
    $("segMine").click();
    test($("basisNote").textContent.includes("Example only")&&cents($("stackTotal"))===1636950,"example");
    $("segTown").click();
    $("manual").click();
    input("rateInput","46.77");
    for(const [market,expected] of [["500000",1636950],["620000",2029818]]){
      input("valueInput",market);
      $("segMine").click();
      test(cents($("stackTotal"))===expected&&cents($("rAnnual"))===expected,market+" expected "+expected);
      test(!$("basisNote").textContent.includes("Example only"),"linked receipt");
      input("nextInput","725000");test(cents($("stackTotal"))===expected,"never tax proposal");
      $("segTown").click();
    }
    input("valueInput","bad");$("segMine").click();
    test($("basisNote").textContent.includes("Example only"),"invalid resets");
    $("segTown").click();
    input("valueInput","500000");
    for(const [v,trend] of [["510000","higher"],["490000","lower"],["500000",undefined]]){
      input("nextInput",v);
      test($("assessedGap").dataset.trend===trend&&$("newA").dataset.trend===trend,"assessment direction");
      test($("gap").dataset.trend!=="higher","market alone is ambiguous");
      test(!$("rAnnual").dataset.trend,"manual entry has no historical tax baseline");
    }
    test(!!document.querySelector("#budget .trend-up"),"budget change cue");
    input("address","PID 2");$("addressList").firstElementChild.click();
    test(!$("nowBill").value&&!$("pastBill").value&&!$("billDiff").textContent,"clear bill inputs");
    $("budgetJump").onclick();
    test($("segMine").getAttribute("aria-pressed")==="true"&&!$("basisNote").textContent.includes("Example only"),"personalized spending");
    $("segTown").click();
    $("editReceipt").click();input("valueInput","500000");
    test($("rAnnual").dataset.trend==="higher"&&!$("estimateChange").hidden,"higher estimate");
    input("valueInput","100000");test($("rAnnual").dataset.trend==="lower","lower estimate");
    $("restore").click();test(!$("rAnnual").dataset.trend&&$("estimateChange").hidden,"reset color");
    location.hash="schools";await next();
    test($("schools").open,"direct link");
    input("schoolFilter","5112");
    const matches=[...$("schools").querySelectorAll("[data-search]")].filter(el=>!el.hidden);
    test(matches.length===1&&matches[0].textContent.includes("$81,528,591")&&matches[0].querySelector("a").href.endsWith("#page=5"),"teacher account");
    input("schoolFilter","absent-zzz");test($("schoolCount").textContent.includes("No match"),"no match");
    input("schoolFilter","");test(!$("schools").querySelector("[data-search][hidden]"),"clear filter");
    document.querySelectorAll("#budget details,#services details").forEach(el=>el.open=true);
    layout("all open");
    for(const mode of ["segMine","segTown"]){
      $(mode).click();layout(mode);
      test($(mode).getAttribute("aria-pressed")==="true","toggle");
      function reconcile(row,total){
        if(!row.children)return;
        test(row.children.reduce((sum,n)=>sum+cents(n.display),0)===total,"reconciliation "+row.label);
        row.children.forEach(n=>reconcile(n,cents(n.display)));
      }
      reconcile(fund,cents($("stackTotal")));
    }
    const csv=budgetCSV();test(csv.split("\r\n").filter(row=>row.startsWith('"Detail"')).length===598,"CSV");
    test(csv.includes('5112')&&csv.includes('81528591')&&csv.includes(ledger.sources[0].sha256),"provenance");
    for(const btn of document.querySelectorAll("[data-plan]")){
      btn.click();
      test(!$("disclosurePanel").hidden&&!$("acknowledge").checked&&document.activeElement===$("scopeTitle"),"initial disclosure");
      test($("scopePlan").textContent.includes(btn.closest("article").querySelector(".plan-price").textContent),"package price");
      layout("terms");
      $("viewOnly").click();
      test(!$("availabilityStep").hidden&&$("termsStep").hidden&&document.activeElement===$("availabilityTitle"),"availability without saving");
      test($("savedCopy").hidden&&$("saveConfirmation").hidden&&!acknowledgmentCopies.has(btn.dataset.plan),"no passive consent");
      test($("openingPackage").textContent===$("scopePlan").textContent,"package");
      test(!$("leadConsent").checked&&$("leadConsent").required&&$("leadEmail").required&&$("leadName").required&&$("leadPhone").required,"consent");
      test($("freeNext").hash==="#deadlines"&&!$("openingForm").checkValidity(),"free path and required fields");
      $("leadName").value="Test Johnson";$("leadPhone").value="8605550123";$("leadEmail").value="qa@example.invalid";
      test(!$("openingForm").checkValidity(),"permission required");
      $("leadConsent").checked=true;test($("openingForm").checkValidity(),"valid with phone");
      $("openingForm").reset();
      layout("availability");
      $("reviewAgain").click();
      test(!$("termsStep").hidden&&$("availabilityStep").hidden&&!$("acknowledge").checked,"back to disclosure");
      if(location.protocol==="file:"){
        $("acknowledge").click();
        test(!$("ackDownload").hidden&&!$("savedCopy").hidden&&$("savedStatus").textContent.includes("No record was sent.")&&!$("availabilityStep").hidden,"local acknowledgment");
        const record=acknowledgmentCopies.get(btn.dataset.plan);
        test(record.checked&&!!record.reference&&record.terms[1].includes("No outcome")&&!JSON.stringify(record).includes("725000"),"receipt scope");
        layout("saved copy");
        $("reviewAgain").click();
        test(!$("resumeTerms").hidden&&$("acknowledge").checked,"resume");
        $("resumeTerms").click();
        test(document.activeElement===$("availabilityTitle")&&acknowledgmentCopies.get(btn.dataset.plan)===record,"receipt retained");
        $("reviewAgain").click();
        $("acknowledge").click();test($("ackDownload").hidden,"clear local");
      }
      $("closeDisclosure").click();test(document.activeElement===btn,"return focus");
    }
    $("alertBtn").click();$("packetBtn").click();test(!$("alertToast").hidden&&!$("checklist").hidden,"free tools");
    document.querySelector(".plan-questions input").click();
    for(const name of ["hartford","simsbury","farmington","glastonbury"]){
      $("changeTown").click();document.querySelector('[data-town="'+name+'"]').click();
      test($("townContent").hidden&&!$("unavailable").hidden,"other town");
      $("viewWest").click();test(!$("townContent").hidden&&$("unavailable").hidden,"return");
    }
    test(!document.querySelector(".plan-questions input:checked"),"clear questions");
    location.hash="about";await next();test(!$("about").hidden&&$("townContent").hidden,"about");layout("about");
    location.hash="deadlines";await next();test(!$("townContent").hidden&&$("about").hidden,"guide");
    $("suggestion").value="<b>escaped</b>";prepareNote();test(!$("note").querySelector("b"),"note plain text");
    test(!document.querySelector("form:not(#openingForm):not(#boardForm):not(#feedbackForm),script[src],iframe"),"no payment forms");
  }catch(error){console.error("ERROR",error.stack);failed.push("error")}
  console.error("COMPLETE",checks.length,failed.length,failed.join(" | "));
})();

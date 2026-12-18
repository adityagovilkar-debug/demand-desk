/* ===================== TRANSPORTS: FOLD THE ONES ALREADY IN PRODUCTION =====================
   A demand with many transports scrolls forever, though most of them are long in production.
   One switch (remembered) folds every transport and ToC that has reached production
   behind a single line, in the Transport map and in the cards. The last one to get there stays
   in view as a point of reference. Numbers keep their place in the release order. */
const trFoldOn=()=>viewPref("trFold","0")==="1";
/* "in production" = it reached the production system of its own landscape (H01 for a transport
   bound for H0x, H11 for H1x — its destinations' landscapes, else its origin's), or it reached its
   go-live target. The demand's single go-live target alone is not enough: one demand can carry
   transports for several landscapes, each with its own production system. */
const trProdDigit=()=>{const p=(state.settings.tiers||[]).find(x=>x.d==="1");return p?p.d:"1";};
const trIsProd=sys=>!!sys&&String(sys).slice(-1)===trProdDigit();
function trLands(tr){const d=(tr.dest||[]).filter(x=>x&&x!==tr.system);return [...new Set((d.length?d:[tr.system]).map(landscapeOf).filter(Boolean))];}
function trInProd(t,tr){if(trComplete(t,tr))return true;const L=trLands(tr);if(!L.length)return false;const R=reachedSystems(t,tr);return L.every(l=>R.has(l+trProdDigit()));}
/* the day a transport got to production (or its last destination) */
function trDoneDate(t,tr){const T=trTargets(t,tr);let d="";effectiveSyncs(t,tr).forEach(s=>{if((T.includes(s.system)||trIsProd(s.system))&&s.date&&s.date>d)d=s.date;});return d;}
/* a ToC is done when everything bundled in it is; an empty one when it reached a production system or the go-live target */
function tocDone(t,c){const mem=t.transports.filter(x=>x.tocId===c.id);if(mem.length)return mem.every(x=>trInProd(t,x));const g=goliveTargetFor(t);return c.syncs.some(s=>s.system&&(s.system===g||trIsProd(s.system)));}
function tocDoneDate(c){return c.syncs.reduce((d,s)=>s.date&&s.date>d?s.date:d,"");}
/* what to fold: every finished one except the latest to reach production (a tie goes to the later one in the list) */
function trFoldPlan(t){const done=t.transports.filter(x=>trInProd(t,x)),tocs=(t.tocs||[]).filter(c=>tocDone(t,c));
  let ref=null,rd="";done.forEach(x=>{const d=trDoneDate(t,x);if(!ref||d>=rd){ref=x;rd=d;}});
  let cref=null,cd="";tocs.forEach(c=>{const d=tocDoneDate(c);if(!cref||d>=cd){cref=c;cd=d;}});
  const can=done.length>1||tocs.length>1,on=can&&trFoldOn();
  return {can,on,done:done.length,tocsDone:tocs.length,ref,refDate:rd,cref,crefDate:cd,
    hideTr:new Set(on?done.filter(x=>x!==ref).map(x=>x.id):[]),hideToc:new Set(on?tocs.filter(c=>c!==cref).map(c=>c.id):[])};}
const trFoldN=(n,one,many)=>n+" "+(n===1?one:many);
function trFoldBtn(P){if(!P.can)return "";
  return `<button class="sm trfold-b ${P.on?"on":""}" title="${P.on?"Show every transport again":"Fold away the transports and ToCs already in production — the last one to get there stays as a reference"}">${P.on?"↧ Show all":`↥ Fold ${Math.max(0,P.done-1)+Math.max(0,P.tocsDone-1)} in production`}</button>`;}
function trFoldDots(n){return `<span class="fdots" aria-hidden="true">${"<i></i>".repeat(Math.min(n,40))}</span>`;}
/* the line that stands in for what's folded */
function trFoldBarHTML(P,what){const nT=what!=="toc"?P.hideTr.size:0,nC=what!=="tr"?P.hideToc.size:0;if(!nT&&!nC)return "";
  const parts=[nT?trFoldN(nT,"transport","transports"):"",nC?trFoldN(nC,"ToC","ToCs"):""].filter(Boolean).join(" and ");
  const ref=what==="toc"?(P.cref?`last: <span class="mono">${esc(P.cref.number||"(unnumbered ToC)")}</span>${P.crefDate?" on "+shortD(P.crefDate):""}`:"")
    :(P.ref?`last: <span class="mono">${esc(P.ref.number||"(unnumbered)")}</span>${P.refDate?" on "+shortD(P.refDate):""}`:"");
  return `<div class="trfold-bar" title="Show them all">${trFoldDots(nT+nC)}<span><b>${parts} already in production</b> · folded${ref?" · "+ref:""}</span><span class="go">Show all</span></div>`;}
/* the transport cards: the switch in the heading, the folded line on top, the reference card marked */
function trFoldCards(body,host,P){const slot=body.querySelector("#trFoldSlot");if(slot)slot.innerHTML=trFoldBtn(P);
  const bar=trFoldBarHTML(P,"tr");if(bar)host.insertAdjacentHTML("afterbegin",bar);}
function trFoldMark(card,P,x,toc){const isRef=P.on&&(toc?P.cref===x:P.ref===x);if(!isRef)return;const d=toc?P.crefDate:P.refDate;
  card.classList.add("trref");card.querySelector(".trtop").insertAdjacentHTML("afterend",`<div class="trref-note"><i></i>Last ${toc?"ToC":"transport"} to reach production${d?" · "+shortD(d):""} — kept in view as a reference</div>`);}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".trfold-b,.trfold-bar");if(!b)return;
  const fromCards=!!b.closest("#trList,#tocList,#trFoldSlot"),turnOn=!trFoldOn()&&!b.classList.contains("trfold-bar");
  setViewPref("trFold",turnOn?"1":"0");renderDetail();
  if(fromCards){const l=document.getElementById("trList");if(l&&l.previousElementSibling)l.previousElementSibling.previousElementSibling.scrollIntoView({block:"start"});}
  toast(turnOn?"Transports already in production are folded — this stays on for every demand":"Showing every transport");});

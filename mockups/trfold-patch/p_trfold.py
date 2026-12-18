# Fold the transports already in production — the edits to the existing code.
#   python p_trfold.py mock  -> applies them to a copy of DemandDesk.html -> mockups/trfold.html (invented data)
#   python p_trfold.py src   -> applies them to src/ and copies the new files in (after approval)
import sys, shutil
D = r"C:/Users/Aditya/Desktop/Aditya/Claude/demand-desk/"
P = D + "mockups/trfold-patch/"
EDITS = [
 ("js/05-demands.js",
  '<div class="sec-title"><h3>Transport requests</h3><div class="ln"></div><button class="sm" id="runSheet"',
  '<div class="sec-title"><h3>Transport requests</h3><div class="ln"></div><span id="trFoldSlot"></span><button class="sm" id="runSheet"'),
 ("js/05-demands.js",
  'const host=body.querySelector("#trList");host.innerHTML="";const cidx=clashIndex();',
  'const host=body.querySelector("#trList");host.innerHTML="";const cidx=clashIndex(),FP=trFoldPlan(t);'),
 ("js/05-demands.js",
  "    t.transports.forEach((tr,idx)=>{\n      const toc=tocFor(t,tr);const reached=reachedSystems(t,tr);",
  "    trFoldCards(body,host,FP);\n    t.transports.forEach((tr,idx)=>{if(FP.hideTr.has(tr.id))return;\n      const toc=tocFor(t,tr);const reached=reachedSystems(t,tr);"),
 ("js/05-demands.js",
  '      const q=s=>card.querySelector(s);\n      if(benchOn())DK.scope(q(".trroute")',
  '      trFoldMark(card,FP,tr);const q=s=>card.querySelector(s);\n      if(benchOn())DK.scope(q(".trroute")'),
 ("js/05-demands.js",
  '    const host=body.querySelector("#tocList");host.innerHTML="";\n    const tocs=t.tocs||[];',
  '    const host=body.querySelector("#tocList");host.innerHTML="";\n    const tocs=t.tocs||[],FP=trFoldPlan(t);'),
 ("js/05-demands.js",
  "    tocs.forEach(c=>{\n      const members=t.transports.filter(tr=>tr.tocId===c.id);",
  '    {const bar=trFoldBarHTML(FP,"toc");if(bar)host.insertAdjacentHTML("afterbegin",bar);}\n    tocs.forEach(c=>{if(FP.hideToc.has(c.id))return;\n      const members=t.transports.filter(tr=>tr.tocId===c.id);'),
 ("js/05-demands.js",
  '      const q=s=>card.querySelector(s);\n      q(".cnum").onchange',
  '      trFoldMark(card,FP,c,true);const q=s=>card.querySelector(s);\n      q(".cnum").onchange'),
 ("js/19-bench-demands.js",
  '<tr class="mtr ${mem?"mem":""} ${trOpen.has(tr.id)?"sel":""}"',
  '<tr class="mtr ${mem?"mem":""} ${trOpen.has(tr.id)?"sel":""} ${FP.on&&FP.ref===tr?"ref":""}"'),
 ("js/19-bench-demands.js",
  'let rows="";const inToc=new Set();',
  'let rows="";const inToc=new Set(),FP=trFoldPlan(t);'),
 ("js/19-bench-demands.js",
  "(t.tocs||[]).forEach(c=>{const mem=t.transports.filter(x=>x.tocId===c.id);mem.forEach(m=>inToc.add(m.id));",
  "(t.tocs||[]).forEach(c=>{const mem=t.transports.filter(x=>x.tocId===c.id);mem.forEach(m=>inToc.add(m.id));if(FP.hideToc.has(c.id)&&mem.every(m=>FP.hideTr.has(m.id)))return;"),
 ("js/19-bench-demands.js",
  "mem.forEach(m=>rows+=row(m,true));});\n  t.transports.forEach(tr=>{if(!inToc.has(tr.id))rows+=row(tr,false);});",
  "mem.forEach(m=>{if(!FP.hideTr.has(m.id))rows+=row(m,true);});});\n  t.transports.forEach(tr=>{if(!inToc.has(tr.id)&&!FP.hideTr.has(tr.id))rows+=row(tr,false);});\n  {const bar=trFoldBarHTML(FP,\"all\");if(bar)rows=`<tr class=\"mfold\"><td colspan=\"${cols.length+3}\">${bar}</td></tr>`+rows;}"),
 ("js/19-bench-demands.js",
  '<h3>Transport map</h3><div class="ln"></div><span class="faint" style="font-size:10.5px">click a transport to edit it below</span>',
  '<h3>Transport map</h3><div class="ln"></div><span class="faint" style="font-size:10.5px">click a transport to edit it below</span>${trFoldBtn(FP)}'),
 ("js/19-bench-demands.js",
  'rows+=`<tr class="toc"><td class="sq">ToC</td>',
  'rows+=`<tr class="toc ${FP.on&&FP.cref===c?"ref":""}"><td class="sq">ToC</td>'),
]
def apply(text, files=None):
    for f, a, b in EDITS:
        if files is not None and f not in files: continue
        assert text.count(a) == 1, (f, a[:70], text.count(a))
        text = text.replace(a, b)
    return text

if sys.argv[1:] == ["src"]:
    for f in sorted({e[0] for e in EDITS}):
        s = open(D + "src/" + f, encoding="utf-8").read()
        open(D + "src/" + f, "w", encoding="utf-8", newline="\n").write(apply(s, {f}))
    shutil.copy(P + "14k-trfold.js", D + "src/js/14k-trfold.js")
    shutil.copy(P + "18-trfold.css", D + "src/css/18-trfold.css")
    print("applied to src")
    sys.exit()

# ---------- the mockup ----------
s = apply(open(D + "DemandDesk.html", encoding="utf-8").read())
mock = open(D + "mockups/mockdata.js", encoding="utf-8").read()
EXTRA = r'''
/* 10421 with a long history: 24 transports, 20 of them long in production, 4 new ones not moved yet, 3 ToCs */
function mockDataFold(){const d=mockData(),T=todayStr(),Dd=n=>efAdd(T,n),t=d.tasks.find(x=>x.id==="m1");
  const names=["CC filter","Selection screen","ALV layout","Authorisation check","Rounding fix","Totals by cost centre","Variant handling","Text elements","Header totals","Mail on completion","Performance — index","Exit for cost centre","Defaults","Error messages","Spool output","Hotfix: totals","Hotfix: sort","Archive selection","Field catalogue","Footer note","CC hierarchy","Interface hook","Bug: empty selection","Help texts"];
  t.transports=[];t.tocs=[{id:"c1",number:"H03K900499",desc:"ToC — first wave to every landscape",syncs:[["H02",-60],["H01",-58]].map(([s,n])=>({system:s,date:Dd(n)}))},
    {id:"c2",number:"H03K900547",desc:"ToC — hotfixes",syncs:[["H02",-40],["H01",-39]].map(([s,n])=>({system:s,date:Dd(n)}))},
    {id:"c3",number:"H03K900581",desc:"ToC — hierarchy change",syncs:[["H02",-1]].map(([s,n])=>({system:s,date:Dd(n)}))}];
  names.forEach((nm,i)=>{const n=i+1,num="H03K9004"+String(10+i*3).padStart(2,"0"),age=-90+i*3.4|0;
    const done=n<=20,toc=n<=6?"c1":(n===16||n===17)?"c2":(n===21||n===22)?"c3":"";
    const syncs=toc?[]:done?[{system:"H02",date:Dd(age+1)},{system:"H01",date:Dd(age+2)}]:(n===23?[{system:"H02",date:Dd(-2)}]:[]);
    t.transports.push({id:"tr"+n,number:num,desc:"HR : 10421 : "+nm+" : AG"+String(n).padStart(2,"0"),system:"H03",released:n!==24,kind:"workbench",client:"",syncs,tocId:toc,toc:"",objectIds:[],dest:[],notes:"",addedOn:Dd(age),releasedOn:n!==24?Dd(age):""});});
  return d;}
const MOCK_NOTES=[
 ["Fold them","10421 has 24 transports and 3 ToCs. ↥ Fold (in the Transport map's heading, or by Transport requests) folds the 19 transports and 1 ToC already in production into one line; the 4 still to move stay, with the last one to reach production (#20) kept as a reference. The numbers keep their place.",()=>{setViewPref("trFold","1");view="demands";activeId="m1";activeTab="transports";renderApp();}],
 ["The cards below","The same fold in the transport cards and the ToC cards: one dashed line for everything in production (click it to show all), then the reference card marked ‘Last transport to reach production’.",()=>{setViewPref("trFold","1");view="demands";activeId="m1";activeTab="transports";renderApp();setTimeout(()=>{const l=document.getElementById("trList");if(l)l.scrollIntoView({block:"start"});},200);}],
 ["Show all","↧ Show all (or clicking the folded line) brings every transport back. The choice is remembered for every demand.",()=>{setViewPref("trFold","0");view="demands";activeId="m1";activeTab="transports";renderApp();}]];
function mockPanel(){let p=document.getElementById("mockPanel");if(!p){p=document.createElement("div");p.id="mockPanel";document.body.appendChild(p);}
  p.innerHTML=`<div class="h"><b>MOCKUP · FOLD TRANSPORTS IN PRODUCTION</b><button class="sm ghost" id="mkMin">${p.classList.contains("min")?"Show":"Hide"}</button></div><div class="body"><p>A demand with many transports: the ones already in production fold away, the last one to get there stays as a reference. Invented sample data; nothing is read or saved.</p><ol>${MOCK_NOTES.map(([t,d],i)=>`<li><b>${t}</b><span>${d}</span><button class="sm" data-i="${i}">Show me</button></li>`).join("")}</ol></div>`;
  p.querySelector("#mkMin").onclick=()=>{p.classList.toggle("min");mockPanel();};
  p.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{document.getElementById("modalRoot").innerHTML="";MOCK_NOTES[+b.dataset.i][2]();});}
'''
CSS = r'''
  #mockPanel{position:fixed;right:14px;bottom:34px;width:380px;max-height:calc(100vh - 110px);overflow:auto;z-index:90;background:var(--paper);color:var(--ink);border:2px solid var(--pen-2);border-radius:6px;padding:12px 14px;font-size:12.5px;box-shadow:0 8px 30px rgba(0,0,0,.25)}
  #mockPanel.min .body{display:none}#mockPanel .h{display:flex;justify-content:space-between;align-items:center}#mockPanel .h b{letter-spacing:.14em;font-size:10.5px}
  #mockPanel p{color:var(--ink-2);font-size:11.5px;margin:6px 0 8px}#mockPanel ol{margin:0;padding-left:18px}#mockPanel li{margin:0 0 10px;line-height:1.45}
  #mockPanel li b{display:block}#mockPanel li span{display:block;color:var(--ink-2)}#mockPanel li button{margin-top:4px}
'''
a = "const SELFTEST=/[?&]selftest\\b/.test(location.search);"; assert s.count(a) == 1
s = s.replace(a, "const SELFTEST=true;   /* MOCKUP: a sandbox — invented data, nothing is read or saved */")
b = "  if(SELFTEST){seedState();renderApp();runSelfTest();return;}"; assert s.count(b) == 1
s = s.replace(b, """  if(SELFTEST){state=migrate(mockDataFold());applyTheme("bench-paper");setViewPref("trFold","1");view="demands";activeId="m1";activeTab="transports";renderApp();mockPanel();return;}""")
c = "boot();\n</script>"; assert s.count(c) == 1
s = s.replace(c, mock + "\n" + open(P + "14k-trfold.js", encoding="utf-8").read() + "\n" + EXTRA + "\nboot();\n</script>")
i = s.index("</style>"); s = s[:i] + open(P + "18-trfold.css", encoding="utf-8").read() + CSS + s[i:]
s = s.replace("<title>Demand Desk", "<title>MOCKUP · Demand Desk", 1)
open(D + "mockups/trfold.html", "w", encoding="utf-8", newline="\n").write(s)
print("mockup written")

# builds demand-desk/mockups/meridian-app.html: the real app (DemandDesk.html as built) with the
# Meridian layer laid over it, on invented data; nothing is read or saved
D = r"C:/Users/Aditya/Desktop/Aditya/Claude/demand-desk/"
P = D + "mockups/meridian-app-patch/"
s = open(D + "DemandDesk.html", encoding="utf-8").read()
mock = open(D + "mockups/mockdata.js", encoding="utf-8").read()
layer_js = open(P + "meridian-layer.js", encoding="utf-8").read()
layer_css = open(P + "meridian-layer.css", encoding="utf-8").read()
EXTRA = r'''
function mockDataMeridian(){const d=mockData(),T=todayStr(),Dd=n=>efAdd(T,n),t=id=>d.tasks.find(x=>x.id===id);
  /* half a year of hours, so the 26-week ridgeline has something to plot */
  const act=["Analysis","Build","Testing","Debug / fix"],ids=["m5","m8","m6","m1","m5","m8"];
  for(let i=71;i<=185;i++){const dd=Dd(-i),g=efDow(dd);if(g===0||g===6)continue;if(i>=120&&i<=126)continue;
    d.efforts.push({date:dd,hours:1,bucket:"mtg",activity:"Meetings & admin"});d.efforts.push({date:dd,hours:2+((i*7)%5),taskId:ids[i%ids.length],activity:act[i%act.length]});if(i%3===0)d.efforts.push({date:dd,hours:1.5,taskId:ids[(i+1)%ids.length],activity:"Build"});}
  d.efforts.push({date:T,hours:1.5,taskId:"m1",activity:"Testing",note:"Sample work"},{date:T,hours:1,bucket:"mtg",activity:"Meetings & admin"});
  /* objects shared between demands, so the constellation has neighbours (and one clash) */
  t("m3").objects=[{id:"o31",name:"ZTRV_DELEGATE",type:"Class",action:"Created"},{id:"o32",name:"ZTRV_MAIL_TPL",type:"Smart form",action:"Modified"}];
  t("m4").objects=[{id:"o41",name:"ZTRV_MAIL_TPL",type:"Smart form",action:"Modified"}];
  t("m5").objects=[{id:"o51",name:"ZHR_ORG_SYNC",type:"Program",action:"Modified"},{id:"o52",name:"ZCL_HR_CC_FILTER",type:"Class",action:"Modified"}];
  t("m6").objects=[{id:"o61",name:"ZHR_TIME_PREMIUM",type:"Function module",action:"Modified"},{id:"o62",name:"ZHR_PAYROLL_RPT",type:"Report",action:"Modified"}];
  t("m8").objects=[{id:"o81",name:"ZHR_PAYROLL_RPT",type:"Report",action:"Modified"},{id:"o82",name:"ZHR_PENSION_EXTR",type:"Program",action:"Modified"}];
  t("m6").waiting={on:"Time team",since:Dd(-9)};t("m3").waiting={on:"Travel desk",since:Dd(-2)};
  /* one transport reached QA today, so a train rides in */
  t("m1").transports[2].syncs=[{system:"H02",date:T}];
  t("m1").docs={ts:{state:"todo"},ut:{state:"todo"},fs:[{title:"FS Payroll report — cost-centre selection v2",by:"Payroll team",url:"https://example.invalid/sites/payroll/FS_10421_v2.docx"}]};
  t("m6").docs={ts:{state:"done",url:"https://example.invalid/sites/hr/TS_10402.docx",date:Dd(-20)},ut:{state:"todo"},fs:[]};
  return d;}
const MOCK_NOTES=[
 ["Power-on","The page draws its frame, the name assembles from dust, then the workspace sweeps in.",()=>{view="today";renderApp();mdBoot();}],
 ["Today prints like a teleprinter","Rows feed in one by one with a cursor. New rows print when they arrive; the rest stay put.",()=>{MD.seen.clear();view="today";renderApp();setTimeout(()=>{const a=document.getElementById("agenda");if(a)a.scrollIntoView({block:"start",behavior:"smooth"});},60);}],
 ["✓ Done lasers it out","Click ✓ Done on ‘Check QA results’ — a saffron laser cuts the row away and its dots fly into the hours dial below. It's the same action as today, only shown.",()=>{view="today";renderApp();setTimeout(()=>{const a=document.getElementById("agenda");if(a)a.scrollIntoView({block:"start",behavior:"smooth"});},60);}],
 ["Instruments","The day as a dial of half-hours, the week beside it; 26 weeks drawn as a pulsar ridgeline (hover a week); who you're waiting on, further out the longer it's been — click one to open it.",()=>{view="today";renderApp();setTimeout(()=>document.getElementById("mdInst").scrollIntoView({block:"center",behavior:"smooth"}),80);}],
 ["Transit","Every transport on its landscape's line, DEV → QA → PROD. Hollow = not released; one that moved in the last day rides in; the freeze is hatched over PROD. Click a train for its demand.",()=>{view="today";renderApp();setTimeout(()=>document.getElementById("mdTransitU").scrollIntoView({block:"center",behavior:"smooth"}),80);}],
 ["A demand, in full","10421 as you work it. The Journey is a seismogram — hours a day, status bands above, transports and notes below (hover a day). Objects become a constellation of who else touches them (red wave = clash). Each transport gets its route. Below: the same description, working note, insights, Latest, documents — all editable.",()=>{view="demands";activeId="m1";activeTab="overview";renderApp();}],
 ["Maintaining the details","✎ Edit, the tabs (Subtasks, Objects, Transports, Effort, Reference…), the Next action band, Context ⟩ — all the real thing in the new frame. This opens the edit form.",()=>{view="demands";activeId="m1";activeTab="overview";renderApp();setTimeout(()=>openTaskModal(state.tasks.find(x=>x.id==="m1")),200);}],
 ["Another demand","10402 (a bug): its seismogram shows the rework, and it shares ZHR_PAYROLL_RPT with 10421 and 10310.",()=>{view="demands";activeId="m6";activeTab="overview";renderApp();}],
 ["Paper / Backlit","Both modes, same pieces.",()=>{const dk=document.documentElement.getAttribute("data-mode")==="dark";applyTheme(dk?"bench-paper":"bench-backlit");DK.readColors();renderApp();}]];
function mockPanel(){let p=document.getElementById("mockPanel");if(!p){p=document.createElement("div");p.id="mockPanel";document.body.appendChild(p);}
  p.innerHTML=`<div class="h"><b>MOCKUP · MERIDIAN ON THE REAL APP</b><button class="sm ghost" id="mkMin">${p.classList.contains("min")?"Show":"Hide"}</button></div><div class="body"><p>Your actual Demand Desk — every workspace, tab, form and button works — with the Meridian pieces added where they help. No orrery. Invented sample data; nothing is read or saved.</p><ol>${MOCK_NOTES.map(([t,d],i)=>`<li><b>${t}</b><span>${d}</span><button class="sm" data-i="${i}">Show me</button></li>`).join("")}</ol></div>`;
  p.querySelector("#mkMin").onclick=()=>{p.classList.toggle("min");mockPanel();};
  p.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{document.getElementById("modalRoot").innerHTML="";MOCK_NOTES[+b.dataset.i][2]();});}
'''
CSS = r'''
  #mockPanel{position:fixed;right:14px;bottom:34px;width:390px;max-height:calc(100vh - 110px);overflow:auto;z-index:90;background:var(--paper);color:var(--ink);border:1px solid var(--pen-4);border-radius:4px;padding:12px 14px;font-size:12.5px;box-shadow:0 8px 30px rgba(0,0,0,.35)}
  #mockPanel.min .body{display:none}#mockPanel .h{display:flex;justify-content:space-between;align-items:center;gap:10px}#mockPanel .h b{letter-spacing:.14em;font-size:10.5px;font-family:var(--mono)}
  #mockPanel p{color:var(--ink-2);font-size:11.5px;margin:6px 0 8px}#mockPanel ol{margin:0;padding-left:18px}#mockPanel li{margin:0 0 10px;line-height:1.45}
  #mockPanel li b{display:block}#mockPanel li span{display:block;color:var(--ink-2)}#mockPanel li button{margin-top:4px}
'''
a = "const SELFTEST=/[?&]selftest\\b/.test(location.search);"; assert s.count(a) == 1
s = s.replace(a, "const SELFTEST=true;   /* MOCKUP: a sandbox — invented data, nothing is read or saved */")
b = "  if(SELFTEST){seedState();renderApp();runSelfTest();return;}"; assert s.count(b) == 1
s = s.replace(b, """  if(SELFTEST){motionPref=()=>"show";state=migrate(mockDataMeridian());applyTheme("bench-backlit");DK.readColors();view="today";renderApp();mockPanel();mdStart();mdBoot();return;}""")
c = "boot();\n</script>"; assert s.count(c) == 1
s = s.replace(c, mock + "\n" + EXTRA + "\n" + layer_js + "\nboot();\n</script>")
i = s.index("</style>"); s = s[:i] + layer_css + CSS + s[i:]
s = s.replace("<title>Demand Desk", "<title>MOCKUP · Meridian · Demand Desk", 1)
open(D + "mockups/meridian-app.html", "w", encoding="utf-8", newline="\n").write(s)
print("mockup written", len(s))

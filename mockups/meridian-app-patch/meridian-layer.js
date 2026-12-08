/* ===================== MERIDIAN LAYER (mockup only) =====================
   The real Demand Desk with the Meridian pieces laid over it — no orrery.
   Today: the agenda prints like a teleprinter, ✓ Done lasers the row out and its dots fly
   into an hours dial; an instruments row (hours dial, 26-week ridgeline, waiting sonar);
   a transit map of every transport on its line. A demand: the Journey becomes a seismogram,
   objects and who else touches them become a constellation, every transport gets its route.
   Behind it all a dot field that bends round the cursor. Everything else is the app as it is. */
const MD={mx:-999,my:-999,rips:[],seen:new Set(),teleOn:false,dial:null,dialPing:0,hov:null,hits:{},lastDemand:null,dz0:0,cons:null,consFor:null,raf:0};
const MD_PEN={open:"pen-2",progress:"pen-4",bug:"pen-1",delivered:"pen-3",closed:"ink-3"};
const MD_ST=["DEV","QA","PROD"];
const mdCol=k=>DK.C[k]||k;
function mdA(hex,a){hex=String(hex||"#888");if(hex[0]!=="#")return hex;const n=parseInt(hex.slice(1).padEnd(6,"0").slice(0,6),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
function mdFit(cv){const dpr=window.devicePixelRatio||1,w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight);
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);}
  const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.clearRect(0,0,w,h);return {c,w,h};}
function mdDot(c,x,y,r,col,a=1){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(.1,r),0,6.2832);c.fill();c.globalAlpha=1;}
function mdRing(c,x,y,r,col,a=1,lw=1){c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(x,y,Math.max(.1,r),0,6.2832);c.stroke();c.globalAlpha=1;}
function mdT(c,tx,x,y,o={}){DK.label(c,String(tx),x,y,Object.assign({font:DK.MONO,size:8.5,weight:500,spacing:1.4,align:"left",color:mdCol("ink-3")},o));c.globalAlpha=1;}
const mdGlow=(c,col,b)=>{c.shadowColor=col;c.shadowBlur=b;},mdNoGlow=c=>{c.shadowBlur=0;};
const mdEase=p=>{p=Math.max(0,Math.min(1,p));return 1-Math.pow(1-p,3);};
const mdHash=s=>{let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return (h>>>0)/4294967295;};
const mdActive=t=>["open","progress","bug"].includes(t.status);
const mdOpen=(t,tab)=>{view="demands";activeId=t.id;activeTab=tab||"overview";renderApp();};
/* a system name like H03 → landscape H0, stage DEV (3) / QA (2) / PROD (1) */
function mdStage(sys){const m=/^([A-Za-z]+\d)(\d)$/.exec(sys||"");if(!m)return null;const d=+m[2];const st=d===3?0:d===2?1:d===1?2:null;return st==null?null:{land:m[1].toUpperCase(),st};}
function mdReach(t,tr){const dest=(tr.dest||[]).map(mdStage).find(Boolean),home=dest?{land:dest.land,st:0}:mdStage(tr.system);if(!home)return null;let r=0,at=tr.releasedOn||"";
  effectiveSyncs(t,tr).forEach(s=>{const g=mdStage(s.system);if(g&&g.land===home.land&&g.st>r){r=g.st;at=s.date;}});return {land:home.land,reach:r,at,released:!!tr.released};}
function mdHoursOn(d,id){return efSum(state.efforts.filter(e=>e.date===d&&(!id||e.taskId===id)));}

/* ===================== the dot field behind everything ===================== */
function mdField(now){const cv=document.getElementById("mdField");if(!cv)return;MD.rips=MD.rips.filter(r=>now-r.t<1400);
  const sig=MD.mx+","+MD.my+","+innerWidth+","+innerHeight+","+mdCol("ink-4");if(!MD.rips.length&&sig===MD.fieldSig)return;MD.fieldSig=sig;const {c,w,h}=mdFit(cv),P=24,col=mdCol("ink-4");
  for(let x=P/2;x<w;x+=P)for(let y=P/2;y<h;y+=P){let dx=x-MD.mx,dy=y-MD.my,d=Math.hypot(dx,dy),px=x,py=y,a=.55,r=.9;
    if(d<150){const k=(1-d/150)**2;px+=dx/(d||1)*k*16;py+=dy/(d||1)*k*16;a=.55+k*.45;r=.9+k*.9;}
    MD.rips.forEach(rp=>{const R=(now-rp.t)*.9,q=Math.hypot(x-rp.x,y-rp.y)-R;if(q>-36&&q<36){const k=1-Math.abs(q)/36,f=1-(now-rp.t)/1400;r+=k*1.6*f;a=Math.min(1,a+k*f);}});
    mdDot(c,px,py,r,col,a);}}
function mdRipple(x,y){MD.rips.push({x,y,t:performance.now()});}
addEventListener("mousemove",e=>{MD.mx=e.clientX;MD.my=e.clientY;},{passive:true});
addEventListener("mouseleave",()=>{MD.mx=MD.my=-999;});

/* ===================== Today ===================== */
function mdToday(){const ag=document.getElementById("agenda");if(!ag)return;
  if(!document.getElementById("mdInst")){ag.insertAdjacentHTML("afterend",`
    <div class="md-row" id="mdInst">
      <div class="ck-unit md-u"><div class="ck-head"><h2>Hours today</h2><span class="ck-meta" id="mdHrsMeta"></span></div><canvas id="mdDial" class="md-cv" style="height:178px"></canvas></div>
      <div class="ck-unit md-u"><div class="ck-head"><h2>26 weeks</h2><span class="ck-meta" id="mdRidgeMeta">hover a week</span></div><canvas id="mdRidge" class="md-cv" style="height:178px"></canvas></div>
      <div class="ck-unit md-u"><div class="ck-head"><h2>Waiting on others</h2><span class="ck-meta" id="mdSonarMeta"></span></div><canvas id="mdSonar" class="md-cv" style="height:178px"></canvas></div>
    </div>
    <div class="ck-unit md-u" id="mdTransitU"><div class="ck-head"><h2>Transit</h2><span class="ck-meta" id="mdTrMeta"></span></div><canvas id="mdTransit" class="md-cv"></canvas></div>`);
    mdWireHits("mdSonar");mdWireHits("mdTransit");mdWireRidge();}
  mdTele(ag);}
/* the agenda prints itself — once per row, like a teleprinter */
function mdTele(ag){ag.querySelectorAll(".ag-row").forEach((row,i)=>{const w=row.querySelector(".ag-what");if(!w||row.classList.contains("md-feed"))return;const key=w.textContent.trim()+"|"+(row.querySelector(".ag-of")||{}).textContent;
    if(MD.seen.has(key))return;MD.seen.add(key);const html=w.innerHTML,text=w.textContent;row.classList.add("md-feed");row.style.animationDelay=(i*110)+"ms";
    w.innerHTML=`<span class="md-typed"></span><i class="md-caret"></i>`;const out=w.firstChild;let k=0;
    const step=()=>{if(!w.isConnected)return;k+=2;out.textContent=text.slice(0,k);if(k<text.length)setTimeout(step,16);else setTimeout(()=>{if(w.isConnected)w.innerHTML=html;},260);};
    setTimeout(step,i*110+180);});}
/* ✓ Done — once the step is really gone (after the app's own "time it took / next step" box),
   the row is lasered out where it stood and its dots fly into the hours dial */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".ag-acts button");if(!b||!/done/i.test(b.textContent))return;
  const row=b.closest(".ag-row");if(!row)return;const dot=row.querySelector(".ag-k i");
  clearTimeout(MD.pendT);MD.pendT=setTimeout(mdLaserCheck,400);MD.pend={r:row.getBoundingClientRect(),text:row.querySelector(".ag-what").textContent.trim(),col:dot?getComputedStyle(dot).backgroundColor:mdCol("pen-4"),t:Date.now()};},true);
function mdLaserCheck(){const p=MD.pend;if(!p)return;if(Date.now()-p.t>180000){MD.pend=null;return;}if(document.querySelector("#modalRoot .modal-bg,.ask-bg")){clearTimeout(MD.pendT);MD.pendT=setTimeout(mdLaserCheck,150);return;}
  const still=[...document.querySelectorAll("#agenda .ag-what")].some(w=>w.textContent.trim()===p.text);MD.pend=null;if(still)return;mdLaser(p);}
function mdLaser(p){const r=p.r,g=document.createElement("div");g.className="md-ghost";
  g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;g.innerHTML=`<span>${esc(p.text)}</span><i class="md-laser"></i>`;
  document.body.appendChild(g);g.animate([{clipPath:"inset(0 0 0 0)"},{clipPath:"inset(0 0 0 100%)"}],{duration:700,delay:120,easing:"cubic-bezier(.6,0,.3,1)",fill:"both"});
  g.querySelector(".md-laser").animate([{left:"0%"},{left:"100%"}],{duration:700,delay:120,easing:"cubic-bezier(.6,0,.3,1)",fill:"both"}).onfinish=()=>g.remove();
  for(let i=0;i<10;i++)setTimeout(()=>mdSpark(r.left+r.width*(i/10),r.top+r.height/2,p.col,i),140+i*62);
  mdRipple(r.left+r.width/2,r.top+r.height/2);}
function mdSpark(x0,y0,col,i){const to=document.getElementById("mdDial");if(!to)return;const tr=to.getBoundingClientRect(),x1=tr.left+tr.width*.3,y1=tr.top+tr.height*.55,d=document.createElement("i");
  d.className="mo-dot";d.style.cssText=`background:${col};width:6px;height:6px;z-index:120`;document.body.appendChild(d);
  d.animate([{transform:`translate(${x0}px,${y0}px)`},{transform:`translate(${(x0+x1)/2+(i%2?40:-40)}px,${Math.min(y0,y1)-90}px)`,offset:.45},{transform:`translate(${x1}px,${y1}px) scale(.5)`}],{duration:900,easing:"cubic-bezier(.3,.1,.2,1)",fill:"both"}).onfinish=()=>{d.remove();MD.dialPing=performance.now();};}

/* the hours dial: half-hour dots round a gauge, a needle, a matrix readout, the week beside it */
function mdDial(now){const cv=document.getElementById("mdDial");if(!cv)return;const {c,w,h}=mdFit(cv),C=DK.C,real=mdHoursOn(todayStr()),day=EF_DAY||8;
  const dt=Math.min(.25,(now-(MD.dialT||now))/1000);MD.dialT=now;MD.dial=MD.dial==null?0:MD.dial+(real-MD.dial)*Math.min(1,dt*3.2);if(Math.abs(real-MD.dial)<.02)MD.dial=real;const v=MD.dial,cx=Math.min(w*.3,120),cy=h*.56,R=Math.min(h*.42,cx-14),N=day*2,a0=Math.PI*.75,span=Math.PI*1.5,ping=Math.max(0,1-(now-MD.dialPing)/600);
  for(let i=0;i<N;i++){const a=a0+span*(i+.5)/N,on=i<Math.round(v*2),x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
    if(on){mdGlow(c,C["pen-4"],8+ping*14);mdDot(c,x,y,3.4+ping*1.4,C["pen-4"]);mdNoGlow(c);}else mdDot(c,x,y,2.2,C["ink-4"]);}
  [0,2,4,6,8].forEach(k=>{if(k>day)return;const a=a0+span*k/day;mdT(c,k,cx+Math.cos(a)*(R+13),cy+Math.sin(a)*(R+13),{align:"center",size:7.5});});
  const an=a0+span*Math.min(1,v/day);c.strokeStyle=C.ink;c.lineWidth=1.4;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*(R-12),cy+Math.sin(an)*(R-12));c.stroke();mdDot(c,cx,cy,3,C.ink);
  const s=(Math.round(v*2)/2).toFixed(1);V2.matrixText(c,C,s,cx-V2.matrixLayout(s).cols*2.4,cy+R*.32,4.8,C.ink);mdT(c,"OF "+day+" H",cx,cy+R*.32+44,{align:"center",size:7.5});
  /* the week */
  const mon=efMon(todayStr()),x0=Math.max(cx*2+24,w*.62);["M","T","W","T","F"].forEach((L,i)=>{const d=efAdd(mon,i),hh=mdHoursOn(d),y=22+i*31,isT=d===todayStr(),fut=d>todayStr();
    mdT(c,L,x0,y,{color:isT?C.ink:C["ink-3"],weight:isT?700:500});for(let k=0;k<12;k++){const a=-Math.PI/2+k/12*6.2832,on=!fut&&k<Math.round(Math.min(1,hh/day)*12);mdDot(c,x0+30+Math.cos(a)*9,y+Math.sin(a)*9,on?1.9:1.1,on?(isT?C["pen-4"]:C["ink-2"]):C["ink-4"]);}
    mdT(c,fut?"—":efFh(hh),x0+48,y,{size:9,color:isT?C.ink:C["ink-2"]});});
  const m=document.getElementById("mdHrsMeta");if(m)m.textContent=efFh(real)+" h logged · "+efFh(Math.max(0,day-real))+" h to a full day";}

/* 26 weeks as a pulsar would plot it — every row a week, its peaks the days you worked */
function mdRidgeData(){const mon=efMon(todayStr()),rows=[];for(let w=25;w>=0;w--){const m=efAdd(mon,-7*w),days=[];for(let i=0;i<7;i++)days.push(mdHoursOn(efAdd(m,i)));rows.push({m,days,tot:days.reduce((a,b)=>a+b,0)});}return rows;}
function mdRidge(now){const cv=document.getElementById("mdRidge");if(!cv)return;const {c,w,h}=mdFit(cv),C=DK.C;if(!MD.ridge||now-MD.ridgeT>5000){MD.ridge=mdRidgeData();MD.ridgeT=now;}
  const rows=MD.ridge,top=40,gap=(h-top-10)/rows.length,L=14,Rr=w-14,S=90,hov=MD.ridgeHov;
  rows.forEach((r,ri)=>{const base=top+ri*gap,pts=[];for(let k=0;k<=S;k++){const x=L+(Rr-L)*k/S,u=k/S*7;let y=0;
      r.days.forEach((hh,di)=>{if(!hh)return;const q=u-(di+.5);y+=hh*Math.exp(-q*q*3.2)*(1+.35*Math.sin(u*9+ri*1.7+now*.0012*(ri===rows.length-1?3:0)));});
      y+=Math.abs(Math.sin(k*1.31+ri*2.1))*.25;pts.push([x,base-y*gap*.42]);}
    c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.lineTo(Rr,base+2);c.lineTo(L,base+2);c.closePath();c.fillStyle=C.paper;c.fill();
    const cur=ri===rows.length-1,on=hov===ri;c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=on||cur?C["pen-4"]:C["ink-2"];c.lineWidth=on?1.6:1;
    if(cur||on)mdGlow(c,C["pen-4"],8);c.stroke();mdNoGlow(c);});
  ["M","T","W","T","F","S","S"].forEach((d,i)=>mdT(c,d,L+(Rr-L)*(i+.5)/7,10,{align:"center",size:7.5}));
  const m=document.getElementById("mdRidgeMeta");if(m){const r=rows[hov??rows.length-1];m.textContent=(hov==null?"this week":"week of "+efSh(r.m))+" · "+efFh(r.tot)+" h";}}
function mdWireRidge(){const cv=document.getElementById("mdRidge");if(!cv)return;cv.onmousemove=e=>{const r=cv.getBoundingClientRect(),y=e.clientY-r.top,rows=26,gap=(r.height-50)/rows;MD.ridgeHov=Math.max(0,Math.min(rows-1,Math.round((y-40)/gap)));};cv.onmouseleave=()=>MD.ridgeHov=null;}

/* waiting on others — distance from the centre is how long you've waited */
function mdWaits(){const out=[];state.tasks.forEach(t=>{if(mdActive(t)&&t.waiting&&t.waiting.on)out.push({who:t.waiting.on,since:t.waiting.since,what:demandLabel(t),go:()=>mdOpen(t)});});
  (state.jobs||[]).forEach(j=>{if(j.status!=="done"&&j.waiting&&j.waiting.on)out.push({who:j.waiting.on,since:j.waiting.since,what:j.title,go:()=>{view="jobs";activeJobId=j.id;renderApp();}});});return out;}
function mdSonar(now){const cv=document.getElementById("mdSonar");if(!cv)return;const {c,w,h}=mdFit(cv),C=DK.C,cx=w/2,cy=h-14,R=Math.min(w/2-16,h-30),W=mdWaits(),sw=(now/2600)%1*Math.PI-Math.PI;
  for(let k=1;k<=3;k++){const rr=(.3+.62*k/3)*R;c.globalAlpha=.9;c.strokeStyle=C["ink-4"];c.lineWidth=1;c.beginPath();c.arc(cx,cy,rr,Math.PI,0);c.stroke();mdT(c,(k*7)+" d",cx+rr-3,cy-6,{size:7,align:"right"});}
  const gr=c.createConicGradient?c.createConicGradient(sw-.6,cx,cy):null;if(gr){gr.addColorStop(0,mdA(C["pen-3"],0));gr.addColorStop(.095,mdA(C["pen-3"],.28));gr.addColorStop(.096,mdA(C["pen-3"],0));c.fillStyle=gr;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,Math.PI,0);c.fill();}
  c.strokeStyle=mdA(C["pen-3"],.8);c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(sw)*R,cy+Math.sin(sw)*R);c.stroke();
  MD.hits.mdSonar=[];W.sort((p,q)=>String(p.since).localeCompare(String(q.since)));W.forEach((b,bi)=>{const d=Math.max(0,-daysUntil(b.since||todayStr())),a=Math.PI+.35+(bi+.5)/W.length*(Math.PI-.7),r=(.3+.62*Math.min(1,d/21))*R,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
    let lag=sw-a;while(lag<0)lag+=Math.PI*2;const lit=Math.max(.35,1-lag/2.2),hot=MD.hov&&MD.hov.id==="mdSonar"&&MD.hov.b===b;
    if(lag<.25)mdRing(c,x,y,4+lag*40,C["pen-3"],1-lag*4);mdGlow(c,C["pen-3"],10*lit);mdDot(c,x,y,hot?5:3.6,d>7?C["pen-1"]:C["pen-3"],lit);mdNoGlow(c);
    const lb=b.who+" · "+d+" d",lw=lb.length*5.4,rt=x>cx||x-8-lw<4;mdT(c,lb,x+(rt?8:-8),y+(bi%2?12:-10),{size:8,align:rt?"left":"right",color:hot?C.ink:C["ink-2"]});MD.hits.mdSonar.push({x,y,r:12,b,tip:b.what+" — waiting on "+b.who+", "+d+" d",go:b.go});});
  if(!W.length)mdT(c,"NOBODY TO CHASE",cx,cy-R/2,{align:"center"});
  const m=document.getElementById("mdSonarMeta");if(m)m.textContent=W.length+" waiting · click one to open it";}

/* every transport on its landscape's line: DEV → QA → PROD */
function mdTrains(){const out=[];state.tasks.forEach(t=>{if(t.status==="closed")return;(t.transports||[]).forEach(tr=>{const r=mdReach(t,tr);if(!r)return;
    if(r.reach===2&&r.at&&daysUntil(r.at)<-6)return;out.push({t,tr,...r});});});return out;}
function mdFreezes(){return (state.playbook||[]).filter(p=>p.kind==="freeze"&&p.to>=todayStr()&&daysUntil(p.from)<=45);}
function mdTransit(now){const cv=document.getElementById("mdTransit");if(!cv)return;const T=mdTrains(),lands=[...new Set(T.map(x=>x.land))].sort(),C=DK.C;
  const want=Math.max(90,40+lands.length*46);if(Math.abs(cv.clientHeight-want)>2)cv.style.height=want+"px";const {c,w,h}=mdFit(cv),x0=190,x1=w-120,SX=k=>x0+(x1-x0)*k/2,LC=["pen-2","pen-5","pen-6","pen-3","pen-1"];
  MD_ST.forEach((s,k)=>mdT(c,s,SX(k),12,{align:"center",size:8,spacing:2}));MD.hits.mdTransit=[];
  lands.forEach((L,li)=>{const y=50+li*46,col=C[LC[li%LC.length]];mdT(c,L+" LANDSCAPE",14,y,{color:col,size:8.5});
    c.globalAlpha=.85;c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.globalAlpha=1;
    mdFreezes().forEach(f=>{const prod=(f.systems||[]).some(s=>{const g=mdStage(s);return g&&g.land===L&&g.st===2;});if(!prod)return;const fx=SX(2);c.save();c.beginPath();c.rect(fx-40,y-13,80,26);c.clip();c.strokeStyle=mdA(C["pen-2"],.45);
      for(let k=-30;k<120;k+=7){c.beginPath();c.moveTo(fx-40+k,y-13);c.lineTo(fx-40+k-26,y+13);c.stroke();}c.restore();const dn=daysUntil(f.from);mdT(c,dn>0?"FREEZE IN "+dn+" D":"FROZEN TO "+efSh(f.to).toUpperCase(),fx-40,y-21,{size:7.5,color:C["pen-2"]});});
    MD_ST.forEach((s,k)=>{mdDot(c,SX(k),y,7,C.paper);mdRing(c,SX(k),y,7,col,1,2);});
    const here=T.filter(x=>x.land===L);[0,1,2].forEach(st=>{const q=here.filter(x=>x.reach===st).slice(0,7);if(here.filter(x=>x.reach===st).length>7)mdT(c,"+"+(here.filter(x=>x.reach===st).length-7),SX(st)-14-7*11-4,y,{align:"right",size:7.5});q.forEach((x,qi)=>{
      const fresh=x.at&&daysUntil(x.at)>=-1&&st>0,p=fresh?mdEase(((now-MD.dz0)%6000)/1800):1,from=SX(st-1+(fresh?0:1)),to=SX(st)-14-qi*11,px=fresh?from+(to-from)*p:to;
      const hot=MD.hov&&MD.hov.id==="mdTransit"&&MD.hov.b===x,pc=x.t.status==="bug"?C["pen-1"]:C.ink;
      if(fresh&&p<1){c.strokeStyle=mdA(pc,.5);c.lineWidth=2;c.beginPath();c.moveTo(Math.max(from,px-40),y);c.lineTo(px,y);c.stroke();}
      if(x.released){mdGlow(c,pc,hot?12:4);mdDot(c,px,y,hot?4.6:3.4,pc);mdNoGlow(c);}else{mdDot(c,px,y,3.4,C.paper);mdRing(c,px,y,3.4,pc,1,1.2);}
      if(hot)mdT(c,x.tr.number+" · "+demandLabel(x.t),px,y+15,{align:"center",size:8,color:C.ink});
      MD.hits.mdTransit.push({x:px,y,r:8,b:x,tip:`${x.tr.number} · ${demandLabel(x.t)} — at ${MD_ST[st]}${x.at?" since "+efSh(x.at):""}${x.released?"":" · not released"}`,go:()=>mdOpen(x.t,"transports")});});});
    const n=here.length,inProd=here.filter(x=>x.reach===2).length;mdT(c,inProd+"/"+n+" IN PROD",x1+48,y,{size:8,color:C["ink-2"]});});
  if(!lands.length)mdT(c,"NO TRANSPORTS ON THE MOVE",w/2,h/2,{align:"center"});
  const m=document.getElementById("mdTrMeta");if(m)m.textContent=T.length+" transports · ○ not released · a train that moved in the last day rides in · click one";}

/* hover + click for canvases that carry hit lists */
function mdWireHits(id){const cv=document.getElementById(id);if(!cv)return;const find=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return (MD.hits[id]||[]).find(p=>Math.hypot(p.x-x,p.y-y)<p.r);};
  cv.onmousemove=e=>{const p=find(e);MD.hov=p?{id,b:p.b}:(MD.hov&&MD.hov.id===id?null:MD.hov);cv.style.cursor=p?"pointer":"";cv.title=p?p.tip:"";};
  cv.onmouseleave=()=>{if(MD.hov&&MD.hov.id===id)MD.hov=null;};cv.onclick=e=>{const p=find(e);if(p&&p.go){mdRipple(e.clientX,e.clientY);p.go();}};}

/* ===================== a demand ===================== */
function mdDemand(){const t=state.tasks.find(x=>x.id===activeId);if(!t||activeTab!=="overview")return;
  if(MD.lastDemand!==t.id){MD.lastDemand=t.id;MD.dz0=performance.now();MD.cons=null;const id=document.querySelector("#detail .bh-id");if(id)V2.decode(id,id.textContent,45);
    const m=document.querySelector("main");if(m){const r=m.getBoundingClientRect();mdRipple(r.left+r.width/2,r.top+80);}}
  const jr=document.querySelector("#detailBody .bsec.jr");if(jr&&!jr.querySelector("#mdSeis")){jr.classList.add("md-jr");const st=jr.querySelector(".sec-title");
    st.insertAdjacentHTML("afterend",`<canvas id="mdSeis" class="md-cv" style="height:150px"></canvas>`);const sp=st.querySelector("span.faint");if(sp)sp.textContent="hours a day since it arrived · status above · events below · hover a day";mdWireSeis();}
  const ov=document.querySelector("#detailBody .ov4");if(ov&&!document.getElementById("mdPair")){ov.insertAdjacentHTML("afterend",`<div class="md-pair" id="mdPair">
      <div class="bsec md-sec"><div class="sec-title"><h3>Objects</h3><div class="ln"></div><span class="faint">who else touches them · red wave = clash · click one</span></div><canvas id="mdCons" class="md-cv" style="height:250px"></canvas></div>
      <div class="bsec md-sec"><div class="sec-title"><h3>Routes</h3><div class="ln"></div><span class="faint">DEV → QA → PROD · click one</span></div><canvas id="mdRoutes" class="md-cv"></canvas></div></div>`);
    mdWireHits("mdCons");mdWireHits("mdRoutes");}}
function mdStatusBands(t,from,to){const ev=(t.timeline||[]).filter(e=>e.type==="status"&&e.to).map(e=>({d:isoTs(e.ts),s:e.to})).sort((a,b)=>a.d.localeCompare(b.d));
  const out=[];let cur="open",d0=from;ev.forEach(e=>{if(e.d<=d0){cur=e.s;return;}out.push({s:cur,a:d0,b:e.d});cur=e.s;d0=e.d;});out.push({s:cur,a:d0,b:to});return out;}
function mdSeis(now){const cv=document.getElementById("mdSeis");if(!cv)return;const t=state.tasks.find(x=>x.id===activeId);if(!t)return;const {c,w,h}=mdFit(cv),C=DK.C;
  const to=todayStr(),from=t.receivedDate&&t.receivedDate<to?t.receivedDate:efAdd(to,-30),days=[];for(let d=from;d<=to&&days.length<180;d=efAdd(d,1))days.push(d);
  const N=days.length,L=36,Rr=w-12,top=30,base=h-34,X=i=>L+(Rr-L)*(i/(Math.max(1,N-1))),prog=mdEase((now-MD.dz0)/1500),hrs=days.map(d=>mdHoursOn(d,t.id)),mx=Math.max(4,...hrs);
  mdStatusBands(t,from,to).forEach(b=>{const a=days.indexOf(b.a),z=b.b>=to?N-1:days.indexOf(b.b);if(a<0)return;const xa=X(a),xb=X(Math.max(a,z));const col=C[MD_PEN[b.s]||"ink-3"];
    c.fillStyle=mdA(col,.9);c.fillRect(xa,top-14,Math.max(1,Math.min(xb,L+(Rr-L)*prog)-xa),4);const lb=b.s==="progress"?"IN PROGRESS":b.s.toUpperCase();if(L+(Rr-L)*prog>xa&&xb-xa>lb.length*5.4+6)mdT(c,lb,xa,top-22,{size:7,color:col});});
  for(let k=0;k<=2;k++){const y=base-(base-top)*k/2;c.strokeStyle=C.rule;c.lineWidth=1;c.beginPath();c.moveTo(L,y);c.lineTo(Rr,y);c.stroke();mdT(c,Math.round(mx*k/2)+"h",L-6,y,{align:"right",size:7.5});}
  c.strokeStyle=C["pen-4"];c.lineWidth=1.25;mdGlow(c,C["pen-4"],6);c.beginPath();const S=10,tot=(N-1)*S;
  for(let k=0;k<=tot*prog;k++){const i=Math.floor(k/S),f=(k%S)/S,v=hrs[i]||0,env=Math.sin(f*Math.PI),j=v?Math.sin(k*2.3+mdHash(t.id)*9)*env*v*.45+(mdHash(k+t.id)-.5)*.5:(mdHash(k)-.5)*.25;
    const x=L+(Rr-L)*k/Math.max(1,tot),y=base-Math.max(-.6,v*env*.85+j)/mx*(base-top);k?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();mdNoGlow(c);
  const hx=L+(Rr-L)*prog;c.strokeStyle=C.ink;c.lineWidth=1;c.beginPath();c.moveTo(hx,top-8);c.lineTo(hx,base+4);c.stroke();mdDot(c,hx,base+4,2.6,C.ink);
  /* events under the trace: transports reaching a system, notes */
  const ev=[];t.transports.forEach(tr=>effectiveSyncs(t,tr).forEach(s=>{if(s.date>=from)ev.push({d:s.date,k:"tr",tx:(tr.number||"TR")+" → "+s.system});}));
  (t.timeline||[]).forEach(e=>{if(e.type==="note"){const d=isoTs(e.ts);if(d>=from)ev.push({d,k:"note",tx:e.note});}});
  ev.forEach(e=>{const i=days.indexOf(e.d);if(i<0||X(i)>hx)return;const x=X(i);if(e.k==="tr"){c.fillStyle=C["pen-2"];c.fillRect(x-1,base+10,2,8);}else mdDot(c,x,base+14,2.4,C["ink-2"]);});
  mdT(c,efSh(from).toUpperCase(),L,h-6,{size:7.5});mdT(c,"TODAY",Rr,h-6,{size:7.5,align:"right"});
  const hv=MD.seisHov;if(hv!=null&&hv<N){const x=X(hv),d=days[hv],es=ev.filter(e=>e.d===d);c.strokeStyle=mdA(C.ink,.5);c.setLineDash([2,3]);c.beginPath();c.moveTo(x,top-8);c.lineTo(x,base);c.stroke();c.setLineDash([]);
    const lines=[efSh(d)+" · "+efFh(hrs[hv])+" h",...es.slice(0,3).map(e=>e.tx.slice(0,46))],bw=Math.max(...lines.map(s=>s.length))*5.6+16,bx=Math.min(x+8,w-bw-4);
    c.fillStyle=C.paper;c.strokeStyle=C["rule-strong"];c.fillRect(bx,top,bw,16+lines.length*13);c.strokeRect(bx+.5,top+.5,bw,16+lines.length*13);lines.forEach((s,i)=>mdT(c,s,bx+8,top+14+i*13,{size:8,color:i?C["ink-2"]:C.ink}));}}
function mdWireSeis(){const cv=document.getElementById("mdSeis");if(!cv)return;cv.onmousemove=e=>{const t=state.tasks.find(x=>x.id===activeId);if(!t)return;const r=cv.getBoundingClientRect(),to=todayStr(),from=t.receivedDate&&t.receivedDate<to?t.receivedDate:efAdd(to,-30);
    const N=Math.min(180,Math.round((new Date(to)-new Date(from))/864e5)+1);MD.seisHov=Math.round((e.clientX-r.left-36)/(r.width-48)*(N-1));if(MD.seisHov<0||MD.seisHov>=N)MD.seisHov=null;};cv.onmouseleave=()=>MD.seisHov=null;}
/* the constellation: this demand, its objects, every other demand that touches them */
function mdConsBuild(t){const nodes=[{id:"me",k:"me",x:0,y:0,t}],edges=[],low=s=>String(s||"").trim().toUpperCase(),objs=(t.objects||[]).filter(o=>low(o.name)),n=objs.length;
  objs.forEach((o,i)=>{const nm=low(o.name),a=-Math.PI/2+.35+i*2*Math.PI/Math.max(1,n);nodes.push({id:"o:"+nm,k:"obj",name:o.name,type:o.type,a,x:Math.cos(a)*.48,y:Math.sin(a)*.48});edges.push(["me","o:"+nm,0]);
    const others=state.tasks.filter(x=>x!==t&&(x.objects||[]).some(p=>low(p.name)===nm));
    others.forEach((x,j)=>{if(!nodes.find(q=>q.id===x.id)){const b=a+(j-(others.length-1)/2)*.42;nodes.push({id:x.id,k:"other",t:x,a:b,x:Math.cos(b),y:Math.sin(b)});}edges.push(["o:"+nm,x.id,mdActive(t)&&mdActive(x)?1:0]);});});
  const N=id=>nodes.find(q=>q.id===id);return {nodes,edges,N};}
function mdCons(now){const cv=document.getElementById("mdCons");if(!cv)return;const t=state.tasks.find(x=>x.id===activeId);if(!t)return;const {c,w,h}=mdFit(cv),C=DK.C;
  if(!MD.cons||MD.consFor!==t.id+"|"+(t.objects||[]).length){MD.cons=mdConsBuild(t);MD.consFor=t.id+"|"+(t.objects||[]).length;}const {nodes,edges,N}=MD.cons;
  const cx=w/2,cy=h/2+4,Rx=Math.max(60,w/2-120),Ry=Math.max(50,h/2-34),p=mdEase((now-MD.dz0-200)/1200);
  const P=n=>{const fl=n.k==="me"?0:2.5;return [cx+(n.x*Rx+Math.sin(now*.0006+mdHash(n.id)*6)*fl)*p,cy+(n.y*Ry+Math.cos(now*.0005+mdHash(n.id)*6)*fl)*p];};
  [.48,1].forEach(k=>{c.globalAlpha=1;c.strokeStyle=C.rule;c.lineWidth=1;c.beginPath();c.ellipse(cx,cy,Rx*k*p+.1,Ry*k*p+.1,0,0,6.2832);c.stroke();});MD.hits.mdCons=[];
  edges.forEach(([a,b,cl])=>{const [x1,y1]=P(N(a)),[x2,y2]=P(N(b));if(cl){const L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L;c.strokeStyle=C["pen-1"];c.lineWidth=1.3;c.beginPath();
      for(let k=0;k<=50;k++){const q=k/50,amp=Math.sin(q*Math.PI)*5*Math.sin(q*26-now*.012);const x=x1+(x2-x1)*q+nx*amp,y=y1+(y2-y1)*q+ny*amp;k?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
    else{c.strokeStyle=C["ink-3"];c.lineWidth=1;c.setLineDash([2,3]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);}});
  nodes.forEach(n=>{const [x,y]=P(n),out=n.k==="me"?0:Math.cos(n.a),al=out<-.2?"right":out>.2?"left":"center",ox=al==="right"?-10:al==="left"?10:0,oy=al==="center"?(Math.sin(n.a)<0?-16:16):0;
    if(n.k==="obj"){c.fillStyle=C.paper;c.strokeStyle=C.ink;c.lineWidth=1.2;c.fillRect(x-5,y-5,10,10);c.strokeRect(x-5,y-5,10,10);mdT(c,n.name,x+ox,y+oy-4,{size:8.5,color:C.ink,align:al});if(n.type)mdT(c,n.type,x+ox,y+oy+7,{size:7,color:C["ink-3"],align:al});return;}
    const col=C[MD_PEN[n.t.status]||"ink-3"],r=n.k==="me"?11:6,hot=MD.hov&&MD.hov.id==="mdCons"&&MD.hov.b===n;mdGlow(c,col,n.k==="me"?20:hot?14:6);mdDot(c,x,y,hot?r+2:r,col);mdNoGlow(c);
    if(n.k==="me"){const q=(now/1700)%1;mdRing(c,x,y,r+q*26,col,1-q);mdT(c,n.t.demandId||"this",x,y+r+11,{align:"center",size:8.5,color:C["pen-4"]});}else mdT(c,demandLabel(n.t),x+ox*1.2,y+oy,{align:al,size:8.5,color:hot?C.ink:C["ink-2"]});
    if(n.k==="other")MD.hits.mdCons.push({x,y,r:12,b:n,tip:demandLabel(n.t)+" — "+n.t.title+" ("+n.t.status+")",go:()=>mdOpen(n.t)});});
  if(nodes.length===1)mdT(c,"NO OBJECTS YET — ADD THEM UNDER OBJECTS",cx,cy+36,{align:"center"});}
/* routes: one rail per transport, how far it has got */
function mdRoutes(now){const cv=document.getElementById("mdRoutes");if(!cv)return;const t=state.tasks.find(x=>x.id===activeId);if(!t)return;const trs=t.transports||[],C=DK.C;
  const want=Math.max(90,44+trs.length*36);if(Math.abs(cv.clientHeight-want)>2)cv.style.height=want+"px";const {c,w,h}=mdFit(cv),x0=Math.min(150,w*.34),x1=w-74;MD.hits.mdRoutes=[];
  MD_ST.forEach((s,k)=>mdT(c,s,x0+(x1-x0)*k/2,12,{align:"center",size:8,spacing:2}));
  trs.forEach((tr,i)=>{const r=mdReach(t,tr)||{reach:0,released:!!tr.released,land:"?"},y=38+i*36,p=mdEase((now-MD.dz0-300-i*160)/1300),reach=r.reach*p,col=C[r.reach===2?"pen-3":"pen-4"];
    mdT(c,tr.number||"(no number)",10,y-5,{size:9.5,color:C.ink,weight:600});mdT(c,(r.land||"")+" · "+(tr.released?"released":"not released"),10,y+8,{size:7.5,color:tr.released?C["ink-3"]:C["pen-1"]});
    c.strokeStyle=C["ink-4"];c.lineWidth=2;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+(x1-x0)*reach/2,y);c.stroke();
    MD_ST.forEach((s,k)=>{const x=x0+(x1-x0)*k/2,on=k<=reach+.001;mdDot(c,x,y,5.5,on?col:C.paper);mdRing(c,x,y,5.5,on?col:C["ink-3"],1,1.4);});
    const hx=x0+(x1-x0)*reach/2;mdGlow(c,col,12);mdDot(c,hx,y,2.6,C.paper);mdNoGlow(c);mdT(c,r.reach===2?"IN PROD":"NEXT · "+MD_ST[r.reach+1],x1+12,y,{size:8,color:r.reach===2?C["pen-3"]:C["pen-4"]});
    MD.hits.mdRoutes.push({x:hx,y,r:14,b:tr,tip:(tr.desc||tr.number)+" — click to open Transports",go:()=>{activeTab="transports";renderApp();}});});
  if(!trs.length)mdT(c,"NO TRANSPORTS YET",w/2,h/2,{align:"center"});}

/* ===================== power-on ===================== */
function mdBoot(){let o=document.getElementById("mdBoot");if(o)o.remove();o=document.createElement("div");o.id="mdBoot";o.innerHTML=`<i class="f t"></i><i class="f r"></i><i class="f b"></i><i class="f l"></i><canvas></canvas><div class="cap">LOCAL · OFFLINE · ${esc(String(state.tasks.length))} DEMANDS ON FILE</div>`;
  document.body.appendChild(o);const cv=o.querySelector("canvas"),t0=performance.now(),C=DK.C,word="DEMAND DESK",parts=[];
  const step=now=>{if(!o.isConnected)return;const {c,w,h}=mdFit(cv),p=(now-t0)/2300,cell=Math.min(12,w/(V2.matrixLayout(word).cols+4)),ww=V2.matrixLayout(word).cols*cell,x=(w-ww)/2,y=h/2-cell*3.5;
    if(!parts.length){const off=document.createElement("canvas"),oc=off.getContext("2d");off.width=w;off.height=h;V2.matrixText(oc,C,word,x,y,cell,"#000");const d=oc.getImageData(0,0,w,h).data;
      for(let yy=0;yy<h;yy+=Math.max(2,Math.round(cell/2)))for(let xx=0;xx<w;xx+=Math.max(2,Math.round(cell/2)))if(d[(yy*w+xx)*4+3]>120)parts.push({tx:xx,ty:yy,sx:Math.random()*w,sy:Math.random()*h,dl:Math.random()*.35});}
    parts.forEach(q=>{const k=mdEase((p-q.dl)/.55);mdDot(c,q.sx+(q.tx-q.sx)*k,q.sy+(q.ty-q.sy)*k,k>.98?cell*.22:1.2,k>.98?C.ink:C["pen-4"],.35+k*.65);});
    if(p<1.25)requestAnimationFrame(step);else{o.classList.add("go");setTimeout(()=>{o.remove();if(typeof moPowerOn==="function"&&view==="today")moPowerOn();},700);}};requestAnimationFrame(step);}

/* ===================== the loop ===================== */
function mdLoop(now){MD.raf=requestAnimationFrame(mdLoop);if(document.hidden)return;
  try{mdField(now);if(view==="today"){mdDial(now);mdRidge(now);mdSonar(now);mdTransit(now);}else if(view==="demands"){mdSeis(now);mdCons(now);mdRoutes(now);}}catch(e){console.error(e);}}
function mdAfter(){document.documentElement.classList.add("md-on");if(view==="today"){mdToday();mdLaserCheck();}else if(view==="demands")mdDemand();if(view!=="demands")MD.lastDemand=null;}
moDoneFly=function(){MO.origin=null;};   /* the laser + sparks above replace the plain fly on Today */
function mdStart(){if(!document.getElementById("mdField")){const f=document.createElement("canvas");f.id="mdField";document.body.prepend(f);}
  const d=document.getElementById("detail");if(d)new MutationObserver(()=>{if(!MD.obsPend){MD.obsPend=1;requestAnimationFrame(()=>{MD.obsPend=0;try{mdAfter();}catch(e){console.error(e);}});}}).observe(d,{childList:true,subtree:true});
  mdAfter();if(!MD.raf)MD.raf=requestAnimationFrame(mdLoop);}

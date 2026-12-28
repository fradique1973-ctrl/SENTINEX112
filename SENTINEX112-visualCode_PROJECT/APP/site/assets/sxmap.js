/* SENTINEX · motor do mapa interativo (dados simulados) */
(function(w){
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const LV=["","Baixo","Moderado","Elevado","Extremo"],KC=["","#35C28B","#F2D14B","#FF9A1F","#F0384B"];
const X=l=>(l+9.7)*58,Y=a=>(42.2-a)*72;
const PL=[[-8.85,41.87],[-8.2,42.15],[-7.6,41.95],[-7.0,41.93],[-6.55,41.98],[-6.2,41.6],[-6.45,41.2],[-6.9,40.9],[-6.85,40.6],[-7.05,40.3],[-7.0,39.95],[-7.5,39.65],[-7.2,38.9],[-7.4,38.3],[-7.1,37.95],[-7.4,37.17],[-7.9,37.0],[-8.95,37.0],[-8.87,37.95],[-8.9,38.5],[-9.2,38.42],[-9.5,38.78],[-9.4,39.35],[-9.07,39.6],[-8.87,40.15],[-8.7,40.65],[-8.7,41.15],[-8.85,41.7]].map(([o,a])=>[X(o),Y(a)]);
const CT=[["Viana do Castelo",-8.83,41.69],["Braga",-8.42,41.55],["Bragança",-6.76,41.8],["Vila Real",-7.75,41.3],["Porto",-8.61,41.15],["Viseu",-7.91,40.66],["Guarda",-7.27,40.54],["Coimbra",-8.42,40.2],["Castelo Branco",-7.5,39.82],["Leiria",-8.8,39.74],["Santarém",-8.69,39.24],["Lisboa",-9.14,38.72],["Portalegre",-7.43,39.29],["Évora",-7.9,38.57],["Setúbal",-8.89,38.52],["Beja",-7.86,38.01],["Faro",-7.93,37.02]];
const inside=(x,y)=>{let c=false;for(let i=0,j=PL.length-1;i<PL.length;j=i++){const[a,b]=PL[i],[d,e]=PL[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const R=7,DX=R*Math.sqrt(3),DY=R*1.5,H=[];
for(let j=0;j<60;j++)for(let i=0;i<40;i++){const x=i*DX+(j%2?DX/2:0)+4,y=j*DY+6;if(!inside(x,y))continue;
 const lo=x/58-9.7,la=42.2-y/72,nz=Math.abs((Math.sin(i*12.9898+j*78.233)*43758.5453)%1),
 v0=.18+.46*clamp((lo+9.1)/2.7,0,1)+.12*(la<40.2)+.24*nz,
 elev=clamp(.3+.4*clamp((lo+9)/2.6,0,1)+.22*Math.sin(lo*5.1+la*3.3)+.16*Math.sin(la*7.7-lo*2.4),0,1);
 let z=CT[0],b=1e9;CT.forEach(c=>{const d=(c[1]-lo)**2+(c[2]-la)**2;if(d<b){b=d;z=c}});
 H.push({x,y,v0,lo,la,nz,elev,z:z[0],nb:[],hot:0,id:H.length+1})}
H.forEach((a,i)=>{for(let j=i+1;j<H.length;j++)if(Math.hypot(a.x-H[j].x,a.y-H[j].y)<DX*1.2){a.nb.push(j);H[j].nb.push(i)}});
const near=(lo,la)=>{let b=1e9,k=0;H.forEach((h,i)=>{const d=(X(lo)-h.x)**2+(Y(la)-h.y)**2;if(d<b){b=d;k=i}});return k};
const HOT=[near(-7.55,40.35),near(-7.6,38.2),near(-8.3,37.3)];HOT.forEach(i=>H[i].hot=1);
const BASE=near(-8.42,40.2);
const f=t=>.5+.5*Math.cos((((16+t)%24)-15)/24*2*Math.PI);
const risk=(i,t)=>H[i].hot?clamp(.6+.4*f(t),0,1):clamp(H[i].v0*(.55+.45*f(t))+.04*Math.sin(t/7+i),0,1);
const lvl=r=>r<.42?1:r<.58?2:r<.76?3:4;
H.forEach(h=>{h.v=h.hot?.9:h.v0;h.lv=h.hot?4:lvl(h.v0)});
const AL=[{h:HOT[0],t:"há 2 min",c:91},{h:HOT[1],t:"há 9 min",c:84},{h:HOT[2],t:"há 17 min",c:77},{h:near(-8.1,39.9),t:"há 32 min",c:0},{h:near(-7.9,40.9),t:"há 1 h",c:0}];
const temp=(i,t)=>Math.round(8+18*f(t)+8*clamp((H[i].lo+9.1)/2.7,0,1));
const humid=(i,t)=>Math.round(clamp(78-44*f(t)-14*clamp((H[i].lo+9.1)/2.7,0,1),12,95));
const windA=t=>-50+t*2.5,windKmh=t=>Math.round(10+7*f(t));
const SECT=["N","NE","E","SE","S","SO","O","NO"],brg=a=>SECT[Math.round(((a+90+360)%360)/45)%8];
const hh=t=>String((16+Math.round(t))%24).padStart(2,"0")+":00";
const tlabel=t=>(t?`+${t} h · `:"Agora · ")+hh(t);
function tcol(T){const st=[[10,[59,130,246]],[22,[242,209,75]],[31,[255,106,0]],[40,[240,56,75]]];let k=0;while(k<st.length-2&&T>st[k+1][0])k++;const[a,ca]=st[k],[b,cb]=st[k+1],u=clamp((T-a)/(b-a),0,1);return`rgb(${ca.map((c,n)=>Math.round(c+(cb[n]-c)*u)).join(",")})`}
const hexPath=h=>{let d="";for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-30);d+=(k?"L":"M")+(h.x+(R-.4)*Math.cos(a)).toFixed(1)+" "+(h.y+(R-.4)*Math.sin(a)).toFixed(1)}return d+"Z"};

/* Modelo de propagação: vento, declive, combustível e humidade (risco), barreiras de baixo risco */
const PAR={base:.22,wind:.30,risk:.45,r0:.40,life:3,smol:.5,night:.30};
function simulate(start,t0,seed){const arr=new Map([[start,0]]);let sd=seed;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let s=1;s<=24;s++){const t=Math.min(48,t0+s),a=windA(t)*Math.PI/180,wx=Math.cos(a),wy=Math.sin(a),wk=windKmh(t)/17;
  for(const[i,ai]of[...arr]){const age=s-ai;if(age>12)continue;const fa=age<=PAR.life?1:PAR.smol;const hi=H[i];
   for(const j of hi.nb){if(arr.has(j))continue;const hj=H[j],dx=hj.x-hi.x,dy=hj.y-hi.y,d=Math.hypot(dx,dy),dot=(dx*wx+dy*wy)/d,r=risk(j,t),slope=clamp((hj.elev-hi.elev)*2.2,-.25,.35),bar=lvl(r)==1?.45:1;
    const p=clamp((PAR.base+PAR.wind*dot*wk+PAR.risk*(r-PAR.r0)+slope)*bar*fa*(PAR.night+(1-PAR.night)*f(t)),.02,.8);if(rnd()<p)arr.set(j,s)}}}
 return arr}
function montecarlo(start,t0,N){N=N||48;const runs=[];for(let k=0;k<N;k++)runs.push(simulate(start,t0,1000+k*97));
 const sz=runs.map((r,k)=>[r.size,k]).sort((a,b)=>a[0]-b[0]);return{runs,rep:runs[sz[N>>1][1]],N}}

function create(o){
 const svg=o.svg,tipEl=o.tip,box=svg.parentElement,ev={},st={layer:"risk",t:0,sel:HOT[0],mine:null,sim:null,drone:null,playing:false};
 const M={H,HOT,AL,LV,KC,BASE,near,X,Y,hexPath,clamp,lvl,state:st,tlabel,hh,brg,windA,windKmh,temp,humid,tcol,
  risk:i=>risk(i,st.t),level:i=>lvl(risk(i,st.t))};
 M.on=(e,fn)=>(ev[e]||(ev[e]=[])).push(fn);const emit=(e,a)=>(ev[e]||[]).forEach(fn=>fn(a));
 svg.innerHTML='<g class="g-hx"></g><g class="g-pr"></g><g class="g-wd"></g><g class="g-fx"></g>';
 svg.setAttribute("viewBox","0 0 215 390");
 const q=s=>svg.querySelector(s);
 q(".g-hx").innerHTML=H.map((h,i)=>`<path class="hx" data-i="${i}" style="animation-delay:${Math.round(h.y*3.2)}ms" d="${hexPath(h)}" tabindex="-1" role="button" aria-label="Zona ${h.z}"/>`).join("");
 q(".g-pr").innerHTML=H.map(h=>`<path class="pr" d="${hexPath(h)}"/>`).join("");
 q(".g-wd").innerHTML=H.map((h,i)=>i%3?"":`<g class="wa" data-i="${i}" style="display:none"><path class="wl" d="M-5 0H4"/><path class="wh" d="M1.5 -2L4.5 0L1.5 2"/></g>`).join("");
 q(".g-fx").innerHTML=HOT.map(i=>`<circle class="rip" cx="${H[i].x}" cy="${H[i].y}" r="6"/><circle class="rip" style="animation-delay:1.2s" cx="${H[i].x}" cy="${H[i].y}" r="6"/><circle cx="${H[i].x}" cy="${H[i].y}" r="1.8" fill="#fff" pointer-events="none"/>`).join("")+'<g class="g-df"></g>';
 const EL=[...svg.querySelectorAll(".hx")],PR=[...svg.querySelectorAll(".pr")],WA=[...svg.querySelectorAll(".wa")];
 const simH=()=>st.sim?st.t-st.sim.t0:-1;
 M.simInfo=()=>{const s=st.sim;if(!s)return null;const h=simH();if(h<0)return{h,wait:true,t0:s.t0};
  const burned=[...s.rep].filter(([,a])=>a<=h).sort((p,r)=>p[1]-r[1]),names=[...new Set(burned.map(([i])=>H[i].z))];
  let thr=0;for(let j=0;j<H.length;j++){const a=s.rep.get(j);if(a!==undefined&&a<=h)continue;let c=0;for(const r of s.runs){const x=r.get(j);if(x!==undefined&&x>h&&x<=h+6)c++}if(c/s.N>=.5)thr++}
  return{h,n:burned.length,names,thr,wind:`${brg(windA(st.t))} · ${windKmh(st.t)} km/h`}};
 M.zoneProb=i=>{const s=st.sim;if(!s)return null;if(i===s.start)return{p:1,eta:0,h:0,origin:true};const h=Math.max(0,simH());let c=0,sum=0;for(const r of s.runs){const x=r.get(i);if(x!==undefined){c++;sum+=x}}return{p:c/s.N,eta:c?sum/c:null,h}};
 M.paint=()=>{const{layer,t,sel,sim,mine}=st,h0=simH();
  EL.forEach((el,i)=>{const r=risk(i,t),lv=lvl(r);H[i].cur={r,lv};let fill,op=1,burn=false;
   if(layer=="temp")fill=tcol(temp(i,t));else{fill=KC[lv];if(layer=="wind")op=.4}
   let pr=0;
   if(sim&&h0>=0){const a=sim.rep.get(i);if(a!==undefined&&a<=h0){const age=h0-a;fill=age<2?"#FF6A00":age<5?"#8a2f12":"#2b1a14";op=1;burn=age<2}else{op=Math.min(op,.5);let c=0;for(const r of sim.runs){const x=r.get(i);if(x!==undefined&&x>h0&&x<=h0+6)c++}pr=c/sim.N}}
   el.style.fill=fill;el.style.opacity=op;el.classList.toggle("burn",burn);el.classList.toggle("sel",i==sel);el.classList.toggle("me",i==mine);
   PR[i].style.opacity=pr>.06?Math.min(.75,pr*.95):0});
  const a=windA(t);WA.forEach(g=>{const h=H[+g.dataset.i];g.setAttribute("transform",`translate(${h.x} ${h.y}) rotate(${a}) scale(1.5)`);g.style.display=layer=="wind"?"":"none"});
  emit("change",st)};
 M.setLayer=l=>{st.layer=l;M.paint()};M.setT=t=>{st.t=clamp(+t,0,48);M.paint()};M.select=(i,fly)=>{st.sel=i;M.paint();emit("select",i);if(fly)M.flyTo(H[i].x,H[i].y,64)};M.setMine=i=>{st.mine=i;M.paint()};
 M.play=()=>{if(M._pt){clearInterval(M._pt);M._pt=null;st.playing=false}else{st.playing=true;M._pt=setInterval(()=>{M.setT((st.t+1)%49)},320)}emit("play",st.playing)};
 const nearestHot=i=>H[i].hot?i:HOT.reduce((a,b)=>Math.hypot(H[b].x-H[i].x,H[b].y-H[i].y)<Math.hypot(H[a].x-H[i].x,H[a].y-H[i].y)?b:a,HOT[0]);
 M.toggleSim=()=>{if(st.sim){st.sim=null;M.paint();emit("sim",null);return false}const s=nearestHot(st.sel);st.sel=s;const mc=montecarlo(s,st.t,48);st.sim={start:s,t0:st.t,...mc};M.paint();emit("sim",st.sim);return true};
 /* drone */
 let raf=0;
 M.sendDrone=()=>{cancelAnimationFrame(raf);const tg=nearestHot(st.sel),A=H[BASE],B=H[tg],dist=Math.hypot(A.x-B.x,A.y-B.y)*1.5,eta=Math.max(1,Math.round(dist/70*60)),g=q(".g-df");st.sel=tg;
  g.innerHTML=`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#FF6A00" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" opacity=".8"/><circle cx="${A.x}" cy="${A.y}" r="2.6" fill="none" stroke="#fff" vector-effect="non-scaling-stroke"/><g class="dr"><circle r="6" fill="none" stroke="#FF6A00" stroke-dasharray="2 2" class="spin" vector-effect="non-scaling-stroke"/><circle r="2.4" fill="#FFB070"/><path d="M-4 -4L4 4M4 -4L-4 4" stroke="#FF6A00" stroke-width="1.2" vector-effect="non-scaling-stroke"/></g><text class="dl" font-size="5.5" fill="#fff" font-family="IBM Plex Sans,sans-serif"></text>`;
  const dr=g.querySelector(".dr"),dl=g.querySelector(".dl"),t0=performance.now(),D=7000;
  (function step(now){const u=clamp((now-t0)/D,0,1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,x=A.x+(B.x-A.x)*e,y=A.y+(B.y-A.y)*e,rem=Math.max(0,Math.round(eta*(1-e)));
   dr.setAttribute("transform",`translate(${x} ${y})`);dl.setAttribute("x",x+8);dl.setAttribute("y",y-5);dl.textContent=u<1?`AIR-07 · ETA ${rem} min`:"AIR-07 em posição";
   st.drone={target:B.z,eta:rem,done:u>=1};emit("drone",st.drone);
   if(u<1)raf=requestAnimationFrame(step);else g.insertAdjacentHTML("afterbegin",`<circle class="scan" cx="${B.x}" cy="${B.y}" r="12"/>`)})(t0);M.paint()};
 M.droneHTML=()=>{const d=st.drone;if(!d)return"";return d.done?`<span class="tag">DRONE AIR-07</span><p style="margin-top:4px">Em posição sobre <b>${d.target}</b>. A analisar imagem térmica e a confirmar a deteção.</p>`:`<span class="tag">DRONE AIR-07</span><p style="margin-top:4px">A voar desde Coimbra para <b>${d.target}</b>. Chegada estimada: <b>${d.eta} min</b> (simulado).</p>`};
 /* gráfico de previsão */
 M.spark=(i,wd,ht)=>{wd=wd||300;ht=ht||62;let d="";for(let k=0;k<=48;k++)d+=(k?"L":"M")+(k/48*wd).toFixed(1)+" "+(ht-risk(i,k)*ht*.88-4).toFixed(1);const x=st.t/48*wd;
  return`<svg viewBox="0 0 ${wd} ${ht}" style="width:100%;height:auto;margin-top:6px" aria-hidden="true"><defs><linearGradient id="sxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6A00" stop-opacity=".45"/><stop offset="1" stop-color="#FF6A00" stop-opacity="0"/></linearGradient></defs><path d="${d}L${wd} ${ht}L0 ${ht}Z" fill="url(#sxg)"/><path d="${d}" fill="none" stroke="#FF6A00" stroke-width="1.6"/><line x1="${x}" x2="${x}" y1="0" y2="${ht}" stroke="currentColor" stroke-width="1"/></svg>`};
 M.peak=i=>{let pk=0,ph=0;for(let k=0;k<=48;k++){const r=risk(i,k);if(r>pk){pk=r;ph=k}}return{lv:lvl(pk),h:hh(ph)}};
 M.legend=()=>st.layer=="temp"?[10,22,31,40].map(T=>`<span><i style="background:${tcol(T)}"></i>${T} °C</span>`).join(""):[1,2,3,4].map(l=>`<span><i style="background:${KC[l]}"></i>${LV[l]}</span>`).join("")+(st.layer=="wind"?'<span style="color:#9fd3ff">→ vento</span>':"")+(st.sim?'<span><i style="background:#FF6A00;opacity:.6"></i>prob. de propagação (6 h)</span>':"");
 /* zoom, arrastar e gestos de pinça */
 let vb={x:0,y:0,w:215,h:390},fly=0;const ptrs=new Map();let down=null,moved=0,pinch=null,lastTap=0,lastTapXY=[0,0];
 const setVB=()=>{if(vb.w>=214){vb.x=0;vb.y=0}vb.x=clamp(vb.x,-30,245-vb.w);vb.y=clamp(vb.y,-30,420-vb.h);svg.setAttribute("viewBox",`${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`);svg.style.touchAction=vb.w<205?"none":"pan-y"};
 const toS=(cx,cy)=>{const p=svg.createSVGPoint();p.x=cx;p.y=cy;return p.matrixTransform(svg.getScreenCTM().inverse())};
 const zoomAt=(p,k)=>{const nw=clamp(vb.w*k,36,215),nh=nw*390/215;vb.x=p.x-(p.x-vb.x)*nw/vb.w;vb.y=p.y-(p.y-vb.y)*nh/vb.h;vb.w=nw;vb.h=nh;setVB()};
 M.zoom=k=>zoomAt({x:vb.x+vb.w/2,y:vb.y+vb.h/2},k);M.zoomed=()=>vb.w<205;M.vb=()=>({...vb});
 M.flyTo=(x,y,wd)=>{cancelAnimationFrame(fly);const h=wd*390/215,tx=x-wd/2,ty=y-h/2,s={...vb},t0=performance.now();(function stp(n){const u=clamp((n-t0)/600,0,1),e=1-Math.pow(1-u,3);vb.w=s.w+(wd-s.w)*e;vb.h=vb.w*390/215;vb.x=s.x+(tx-s.x)*e;vb.y=s.y+(ty-s.y)*e;setVB();if(u<1)fly=requestAnimationFrame(stp)})(t0)};
 M.reset=()=>M.flyTo(107.5,195,215);
 svg.addEventListener("wheel",e=>{e.preventDefault();zoomAt(toS(e.clientX,e.clientY),e.deltaY<0?.85:1.18)},{passive:false});
 const dist=()=>{const[a,b]=[...ptrs.values()];return Math.hypot(a.x-b.x,a.y-b.y)},ctr=()=>{const[a,b]=[...ptrs.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
 svg.addEventListener("pointerdown",e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});try{svg.setPointerCapture(e.pointerId)}catch(_){}
  if(ptrs.size==1){down=e.target.closest(".hx");moved=0}else if(ptrs.size==2){pinch={d:dist(),c:ctr()};moved=99}});
 svg.addEventListener("pointermove",e=>{const p=ptrs.get(e.pointerId);
  if(!p){const hx=e.target.closest&&e.target.closest(".hx");if(tipEl&&hx&&e.pointerType=="mouse"){const i=+hx.dataset.i,r=box.getBoundingClientRect(),zp=M.zoneProb(i),lv=lvl(risk(i,st.t));tipEl.style.display="block";tipEl.style.left=Math.min(e.clientX-r.left+14,r.width-190)+"px";tipEl.style.top=(e.clientY-r.top+14)+"px";tipEl.innerHTML=`<b>${H[i].z}</b> · ${LV[lv]} · ${temp(i,st.t)} °C${zp&&zp.p>0?` · propagação ${Math.round(zp.p*100)}%`:""}`}else if(tipEl)tipEl.style.display="none";return}
  if(tipEl)tipEl.style.display="none";
  if(ptrs.size==2&&pinch){ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const d=dist(),c=ctr(),k=svg.getScreenCTM().a;zoomAt(toS(c.x,c.y),pinch.d/d);vb.x-=(c.x-pinch.c.x)/k;vb.y-=(c.y-pinch.c.y)/k;setVB();pinch={d,c};return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  if(moved>6&&(e.buttons&1||e.pointerType=="touch")){const k=svg.getScreenCTM().a;vb.x-=dx/k;vb.y-=dy/k;setVB()}});
 const up=e=>{const had=ptrs.delete(e.pointerId);if(!had)return;if(ptrs.size<2)pinch=null;
  if(ptrs.size==0){if(moved<=6&&down&&e.type=="pointerup"){const i=+down.dataset.i,n=Date.now();
    if(n-lastTap<320&&Math.hypot(e.clientX-lastTapXY[0],e.clientY-lastTapXY[1])<30){M.select(i,true);lastTap=0}else{M.select(i);lastTap=n;lastTapXY=[e.clientX,e.clientY]}}
   down=null}};
 svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
 svg.addEventListener("pointerleave",e=>{if(tipEl&&e.pointerType=="mouse")tipEl.style.display="none"});
 setVB();
 return M}
w.SX={PAR,H,HOT,AL,LV,KC,X,Y,near,hexPath,clamp,lvl,create,tlabel,brg,windA,windKmh,temp,humid};
})(window);

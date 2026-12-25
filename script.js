"use strict";
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const voyage=$(".voyage"), scene=$(".scene"), ocean=$(".ocean"), terminal=$(".terminal"), digital=$("#digital"), copies=$$(".scene-copy"), steps=$$(".steps button");
const labels=["OPEN OCEAN / 01","PORT SYSTEM / 02","DIGITAL TWIN / 03"], values=["18.4 kn","06 / 08","76%"], hudTitles=["VESSEL // HL-024","BERTH // ROT-04","YARD // OPTIMIZED"], subs=["Steady heading • 061°","Cranes synchronized","Sample utilization"];
let target=0, progress=0, chapter=-1, pointerX=0,pointerY=0,parX=0,parY=0;
function scrollUpdate(){target=clamp(-voyage.getBoundingClientRect().top/Math.max(1,voyage.offsetHeight-scene.offsetHeight))}
window.addEventListener("scroll",scrollUpdate,{passive:true});window.addEventListener("resize",scrollUpdate);scrollUpdate();
scene.addEventListener("pointermove",e=>{pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2});scene.addEventListener("pointerleave",()=>{pointerX=pointerY=0});
function setChapter(c){if(chapter===c)return;chapter=c;copies.forEach((el,i)=>{el.classList.toggle("active",i===c);el.setAttribute("aria-hidden",i===c?"false":"true");el.inert=i!==c});steps.forEach((b,i)=>{b.classList.toggle("active",i===c);b.setAttribute("aria-pressed",i===c?"true":"false")});$("#phaseLabel").textContent=labels[c];$("#count").textContent="0"+(c+1);$("#hudValue").textContent=values[c];$("#hudTitle").textContent=hudTitles[c];$("#hudSub").textContent=subs[c]}
steps.forEach((b,i)=>b.addEventListener("click",()=>window.scrollTo({top:voyage.offsetTop+([0,.49,.9][i])*(voyage.offsetHeight-scene.offsetHeight),behavior:reduced?"auto":"smooth"})));
setChapter(0);
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.08});$$(".reveal").forEach((el,i)=>{if(el.classList.contains("module"))el.style.transitionDelay=(i%3)*90+"ms";observer.observe(el)});
const menu=$(".menu-toggle"), navlinks=$("#navlinks");
menu.addEventListener("click",()=>{const state=navlinks.classList.toggle("open");menu.setAttribute("aria-expanded",state)});
$$("nav a").forEach(a=>a.addEventListener("click",()=>{navlinks.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
const dialog=$("#demoDialog");$$("[data-demo]").forEach(b=>b.addEventListener("click",()=>dialog.showModal()));$("#closeDemo").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});$$("[data-target]").forEach(b=>b.addEventListener("click",()=>{dialog.close();$(b.dataset.target).scrollIntoView({behavior:reduced?"auto":"smooth"})}));
$("#year").textContent=new Date().getFullYear();
function surface(canvas){const ctx=canvas.getContext("2d");let w=0,h=0,d=1;function resize(){const rect=canvas.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)}new ResizeObserver(resize).observe(canvas);resize();return {canvas,ctx,get w(){return w},get h(){return h}}}
const heroSurface=surface(digital), portSurface=surface($("#terminalCanvas")), globeSurface=surface($("#globe"));
const rand=(x)=>{const n=Math.sin(x*127.1+311.7)*43758.5453;return n-Math.floor(n)};
function drawPort(s,t,opt={}){
 const {ctx,w,h}=s;ctx.clearRect(0,0,w,h);
 const ang=opt.angle??-.58, zoom=opt.zoom??1, pitch=opt.pitch??.55, unit=Math.min(w/24,h/16)*zoom, cx=w*(opt.hero?.69:.5),cy=h*(opt.hero?.55:.54);
 function project(x,y,z=0){const X=x*Math.cos(ang)-y*Math.sin(ang),Y=x*Math.sin(ang)+y*Math.cos(ang);return [cx+X*unit,cy+Y*unit*pitch-z*unit*.95]}
 function poly(points,fill,stroke,width=1){const p=points.map(a=>project(...a));ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(a=>ctx.lineTo(...a));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
 function line(a,b,col,width=1){const p=project(...a),q=project(...b);ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()}
 function box(x,y,z,a,b,c,colors,wire=false){
  const [top,left,right,edge]=colors;const f=wire?null:top;
  const sides=[{v:[[x,y,z],[x+a,y,z],[x+a,y,z+c],[x,y,z+c]],c:left},{v:[[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+c],[x+a,y,z+c]],c:right},{v:[[x+a,y+b,z],[x,y+b,z],[x,y+b,z+c],[x+a,y+b,z+c]],c:left},{v:[[x,y+b,z],[x,y,z],[x,y,z+c],[x,y+b,z+c]],c:right}];
  sides.sort((p,q)=>p.v.reduce((sum,a)=>sum+project(...a)[1],0)-q.v.reduce((sum,a)=>sum+project(...a)[1],0));for(const side of sides)poly(side.v,wire?null:side.c,edge,.8);
  poly([[x,y,z+c],[x+a,y,z+c],[x+a,y+b,z+c],[x,y+b,z+c]],f,edge,.8)
 }
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.66);glow.addColorStop(0,"#165552");glow.addColorStop(1,"#031216");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 for(let n=-30;n<=30;n++){line([n,-30,0],[n,30,0],"#6ef4d914",.65);line([-30,n,0],[30,n,0],"#6ef4d914",.65)}
 poly([[-10,-7,0],[10,-7,0],[10,6,0],[-10,6,0]],"#173b3c","#4caaa27a",1.2);
 poly([[-10,-7,0],[10,-7,0],[10,-5.35,0],[-10,-5.35,0]],"#325251","#70cfc54c");
 for(let n=-9;n<10;n+=1.4){line([n,-7,0.02],[n+.6,-5.5,.02],"#adcbb965")}
 for(let y=-3.5;y<6;y+=3.1){line([-9.5,y,.02],[9.5,y,.02],"#77c9bf5e",1.5);for(let x=-9;x<9;x+=1.4)line([x,y+.2,.025],[x+.55,y+.2,.025],"#b8cbac6a")}
 const cargo=[];
 for(let x=-8.8;x<9;x+=2.25)for(let y=-2.8;y<5.8;y+=1.25){if(Math.abs(y-.95)<.55||Math.abs(x)<.6)continue;const n=(x+10)*8+(y+5)*4;cargo.push({x,y,z:1+Math.floor(rand(n)*3),n})}
 const palette=[["#64aaa1","#275f5d","#377974","#8bcac09a"],["#d1965e","#77553b","#aa7345","#e9b8868a"],["#406d70","#24484e","#31575d","#67999b9a"],["#72c3b3","#326c60","#438c80","#8adfd1ad"]];
 cargo.sort((a,b)=>project(a.x,a.y)[1]-project(b.x,b.y)[1]);
 const wire=Boolean(opt.wire);cargo.forEach(({x,y,z,n})=>{const col=palette[Math.floor(rand(n+9)*palette.length)];for(let z0=0;z0<z;z0++)box(x,y,z0*.55,1.78,.8,.49,wire?["","","","#52f4da9c"]:col,wire)});
 // Ship alongside the quay.
 const hull=[[-9,-9.7,.04],[7.8,-9.7,.04],[9.4,-8.72,.04],[7.8,-7.7,.04],[-9,-7.7,.04]];
 const deck=hull.map(p=>[p[0],p[1],1.02]);poly(hull,"#102f39","#6da4ad7c");for(let i=0;i<hull.length;i++){let j=(i+1)%hull.length;poly([hull[i],hull[j],deck[j],deck[i]],wire?null:"#21454c","#73b3bc9a")};poly(deck,wire?null:"#52747a","#8bc0c4a0");
 for(let x=-6.7;x<7;x+=2.1)for(let y=-9.22;y<-7.8;y+=.73){for(let z=0;z<2;z++)box(x,y,1.05+z*.47,1.8,.62,.42,wire?["","","","#5ef7e2b2"]:palette[Math.floor(rand(x+y+4)*palette.length)],wire)}
 box(-8.7,-9.45,1,1.35,1.45,1.13,["#becfd0","#587b80","#789ca0","#c4e1e0a2"],wire);line([-8,-8.6,2.1],[-8,-8.6,3.17],"#a5d9d6",1.5);
 // Ship-to-shore cranes and their moving spreaders.
 for(let i=0;i<4;i++){let x=-6+i*4.1,y=-4.9,zz=4.15;const c=wire?"#69ecdbce":"#e6ae69";
   for(const dx of [-.55,.55]){for(const dy of [0,1.28])line([x+dx,y+dy,0],[x+dx,y+dy,zz],c,1.6);line([x+dx,y+1.28,zz],[x+dx,-9.55,zz],c,2);line([x+dx,y+1.28,zz],[x+dx,y,zz+1.1],c,1);line([x+dx,y,zz+1.1],[x+dx,-9.55,zz],c,1.2)}
   line([x-.55,y,zz],[x+.55,y,zz],c,2);line([x-.55,y+1.28,2.0],[x+.55,y+1.28,2.0],c,1.4);
   const phase=(Math.sin(t*.00055+i*1.8)+1)*.5,ty=mix(-8.9,-4.1,phase),lift=2.8+0.5*Math.sin(t*.001+i);
   line([x,ty,zz],[x,ty,lift],"#e5c18b",1.4);box(x-.4,ty-.25,lift-.45,.8,.5,.4,["#ffc67b","#976130","#bd894f","#ffe1a3"],wire);
 }
 // Cargo vehicles and route markers.
 for(let i=0;i<5;i++){const x=-9+((t*.00095+i*3.8)%18),y=-4.1;box(x,y,.04,.73,.36,.28,["#a4f5d9","#3e8a7b","#66bca4","#b9ffe3"],wire);line([x-.15,y+.2,.07],[x-1.4,y+.2,.07],"#67f1df55",2)}
 if(opt.hero){for(let i=0;i<8;i++){const p=project(-9+i*2.4,5.9,.01);ctx.fillStyle="#7df8e2";ctx.fillRect(p[0]-2,p[1]-2,4,4)}const yy=(t*.035)%h;let scan=ctx.createLinearGradient(0,yy-35,0,yy+35);scan.addColorStop(0,"#6df7df00");scan.addColorStop(.5,"#6df7df30");scan.addColorStop(1,"#6df7df00");ctx.fillStyle=scan;ctx.fillRect(0,yy-35,w,70)}
}
let angle=-.58,angleTarget=-.58,zoom=1,zoomTarget=1,paused=false,simTime=0,last=0,drag=null;
const views=[[-.58,1],[-1.05,1.25],[-.12,1.21]];
$$(".view-btn").forEach((b,i)=>b.addEventListener("click",()=>{$$(".view-btn").forEach((el,j)=>el.classList.toggle("active",j===i));angleTarget=views[i][0];zoomTarget=views[i][1]}));
portSurface.canvas.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")return;drag=e.clientX;portSurface.canvas.setPointerCapture(e.pointerId)});portSurface.canvas.addEventListener("pointermove",e=>{if(drag===null)return;angleTarget+=(e.clientX-drag)*.006;drag=e.clientX});["pointerup","pointercancel","lostpointercapture"].forEach(x=>portSurface.canvas.addEventListener(x,()=>drag=null));
$("#pause").addEventListener("click",()=>{paused=!paused;$("#pause").textContent=paused?"▶":"Ⅱ";$("#pause").setAttribute("aria-label",paused?"Resume simulation":"Pause simulation");$(".sim-status span:nth-child(2)").innerHTML=(paused?"Simulation paused":"Simulation running")+"<br><small>Illustrative live data</small>"});
const routes=[{name:"Singapore → Rotterdam",desc:"Linking Southeast Asia with Northern Europe's major maritime gateways via the Indian Ocean.",points:[[1.29,103.85],[5,84],[10,65],[16,56],[25,38],[31,32],[36,19],[36,-5],[48,-14],[52,4]],focus:56},{name:"New York → Rotterdam",desc:"An Atlantic connection between North America's eastern seaboard and Europe's logistics network.",points:[[40.7,-74],[42,-57],[46,-38],[49,-20],[50,-7],[52,4]],focus:-33},{name:"Yokohama → Los Angeles",desc:"A Pacific crossing linking East Asian production hubs with the US West Coast.",points:[[35.4,139.6],[37,153],[43,174],[45,195],[42,215],[34,-118.2]],focus:190}];
let routeIndex=0, globeLon=56,globeTarget=56;
$$(".route").forEach((b,i)=>b.addEventListener("click",()=>{routeIndex=i;globeTarget=routes[i].focus;$$(".route").forEach((x,j)=>x.classList.toggle("active",j===i));$("#routeName").textContent=routes[i].name;$("#routeDescription").textContent=routes[i].desc}));
const rad=Math.PI/180;
// Stylized continent outlines, rendered on the globe via sampled polygons.
const continents=[
[[72,-168],[63,-150],[57,-135],[49,-126],[33,-118],[24,-109],[20,-99],[9,-83],[20,-81],[29,-82],[39,-73],[48,-60],[58,-65],[66,-82],[72,-100],[71,-132]],
[[12,-78],[4,-81],[-10,-78],[-20,-69],[-32,-72],[-52,-70],[-56,-66],[-45,-53],[-24,-46],[-12,-35],[1,-48]],
[[71,-53],[79,-73],[83,-40],[73,-20],[61,-42]],
[[37,-9],[45,-10],[50,1],[58,6],[72,26],[66,52],[52,60],[44,42],[38,30],[37,14],[43,5]],
[[36,-6],[31,-12],[15,-17],[5,-11],[-1,10],[-17,13],[-35,20],[-33,30],[-18,39],[-5,40],[11,50],[20,36],[31,33],[36,19]],
[[72,28],[75,60],[71,95],[77,125],[65,165],[58,173],[48,144],[36,139],[25,120],[12,110],[3,103],[9,82],[24,72],[25,58],[36,45],[52,60]],
[[-11,113],[-19,115],[-35,116],[-39,145],[-29,153],[-16,146],[-10,142],[-20,129]],
[[-5,96],[-8,105],[-6,119],[-4,125],[-9,142],[-5,153],[0,137],[2,111]]
];
function globe(s,t){
 const {ctx,w,h}=s;ctx.clearRect(0,0,w,h);let R=Math.min(w,h)*.41,cx=w*.5,cy=h*.52,tilt=19*rad;
 const project=(lat,lon)=>{let l=lat*rad,d=(lon-globeLon)*rad;let X=Math.cos(l)*Math.sin(d),Y=Math.sin(l)*Math.cos(tilt)-Math.cos(l)*Math.cos(d)*Math.sin(tilt),Z=Math.sin(l)*Math.sin(tilt)+Math.cos(l)*Math.cos(d)*Math.cos(tilt);return [cx+X*R,cy-Y*R,Z]};
 let grd=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.38);grd.addColorStop(0,"#224d49");grd.addColorStop(.75,"#0d2829");grd.addColorStop(1,"#0d282900");ctx.fillStyle=grd;ctx.fillRect(0,0,w,h);
 ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle="#0d2c30";ctx.fill();ctx.strokeStyle="#65c5bb78";ctx.lineWidth=1.2;ctx.stroke();
 function trace(points,col,width=1){ctx.beginPath();let on=false;for(const pt of points){let [x,y,z]=project(...pt);if(z<0){on=false;continue}if(on)ctx.lineTo(x,y);else{ctx.moveTo(x,y);on=true}}ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()}
 for(let lat=-75;lat<=75;lat+=15)trace(Array.from({length:181},(_,i)=>[lat,-180+i*2]),"#58c8be27");
 for(let lon=-180;lon<180;lon+=15)trace(Array.from({length:91},(_,i)=>[-90+i*2,lon]),"#58c8be27");
 // Geographic outlines drawn with subdivision to avoid crossing the back hemisphere.
 function interpolatePath(points,closed=false){let arr=[];for(let i=0;i<points.length-(closed?0:1);i++){let a=points[i],b=points[(i+1)%points.length],dl=b[1]-a[1];if(dl>180)dl-=360;if(dl<-180)dl+=360;for(let j=0;j<18;j++){let f=j/18;arr.push([mix(a[0],b[0],f),a[1]+dl*f])}}arr.push(closed?points[0]:points[points.length-1]);return arr}
 continents.forEach(c=>trace(interpolatePath(c,true),"#89e3cf93",1.35));
 routes.forEach((r,i)=>{const path=interpolatePath(r.points);trace(path,i===routeIndex?"#70f7dd":"#5e949248",i===routeIndex?2:1);
 if(i===routeIndex){const pos=path[Math.floor((t*.009)%path.length)],p=project(...pos);if(p[2]>0){ctx.shadowBlur=16;ctx.shadowColor="#7dfbde";ctx.fillStyle="#b5ffe9";ctx.beginPath();ctx.arc(p[0],p[1],4,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}}
 for(const p of [r.points[0],r.points.at(-1)]){const [x,y,z]=project(...p);if(z>0){ctx.beginPath();ctx.arc(x,y,i===routeIndex?4:2.4,0,Math.PI*2);ctx.fillStyle=i===routeIndex?"#9dffe5":"#718f8d";ctx.fill();if(i===routeIndex){ctx.beginPath();ctx.arc(x,y,7+(Math.sin(t*.003)+1)*2,0,Math.PI*2);ctx.strokeStyle="#67f1df6e";ctx.stroke()}}}});
 ctx.beginPath();ctx.ellipse(cx,cy,R*1.23,R*.45,-.34,0,Math.PI*2);ctx.strokeStyle="#64d8ca21";ctx.setLineDash([3,8]);ctx.stroke();ctx.setLineDash([]);
}
let metricUpdate=0;const visible=el=>{const r=el.getBoundingClientRect();return r.top<innerHeight+100&&r.bottom>-100};
function tick(ts){
 const delta=Math.min(32,ts-last||16);last=ts;if(!paused&&!reduced)simTime+=delta;
 progress=reduced?target:mix(progress,target,.075);parX=mix(parX,pointerX,.035);parY=mix(parY,pointerY,.035);
 const b=smooth((progress-.19)/.23),d=smooth((progress-.62)/.23);
 ocean.style.opacity=1-b;terminal.style.opacity=b*(1-d);digital.style.opacity=d;
 ocean.style.transform="translate("+(-parX*8)+"px,"+(-parY*5)+"px) scale("+(1.035+progress*.21)+")";
 terminal.style.transform="translate("+(-parX*8)+"px,"+(-parY*5)+"px) scale("+(1.035+(progress-.36)*.17)+")";
 $(".scene-progress i").style.transform="scaleX("+progress+")";
 setChapter(progress<.34?0:progress<.72?1:2);
 if(d>.004&&visible(scene))drawPort(heroSurface,reduced?0:ts,{hero:true,angle:-.57+progress*.45,zoom:1.37,pitch:.54,wire:true});
 if(visible(portSurface.canvas)){angle=mix(angle,angleTarget,reduced?1:.08);zoom=mix(zoom,zoomTarget,reduced?1:.08);drawPort(portSurface,simTime,{angle,zoom});if(!paused&&!reduced&&ts-metricUpdate>1800){metricUpdate=ts;$("#moves").textContent=Math.round(128+Math.sin(simTime*.00065)*7);let v=Math.round(76+Math.sin(simTime*.00031)*4);$("#berth").innerHTML=v+"<small>%</small>";$(".meter i").style.width=v+"%"}}
 if(visible(globeSurface.canvas)){globeLon=mix(globeLon,globeTarget,reduced?1:.045);globe(globeSurface,reduced?0:ts)}
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick);

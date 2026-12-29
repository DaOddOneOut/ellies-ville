// Design your own: 20oz tumbler and mousepad.
// Everything is placed in "units": 200 units = 1 inch on the printed piece.
// To match Lisa's own templates, change "inches" (width, height) and "price" here.
{
const ITEMS={
tumbler:{name:'20oz tumbler',inches:[9.3,8.2],price:4500,wrap:true,key:'ev-tumbler-1',view:[300,560],title:'Design your own tumbler',intro:'Pick a design or upload your own, then add photos and words. The flat template wraps all the way around a 20oz tumbler.'},
pad:{name:'Mousepad',inches:[9.4,7.9],price:1600,wrap:false,key:'ev-pad-1',view:[380,350],title:'Design your own mousepad',intro:'Pick a design or upload your own, then add photos and words. The flat template is the top of the mousepad.'}};
const SAFE=.25*200,DPI=300,TAU=Math.PI*2;
let M='tumbler',W=0,H=0;const it=()=>ITEMS[M],seams=()=>it().wrap?[-W,0,W]:[0];
const $=i=>document.getElementById(i),flat=$('dflat'),fx=flat.getContext('2d'),cup=$('dcup'),cx=cup.getContext('2d');
const COL=[['#d6167c','Fuchsia'],['#0a78e3','Blue'],['#0759ad','Deep blue'],['#7a3fc0','Purple'],['#e0a92e','Gold'],['#e23b3b','Red'],['#14264a','Navy'],['#ffffff','White']];
const FONT=[['League Spartan','Bold',700],['Pacifico','Script',400],['Playfair Display','Classic',700],['Caveat','Handwritten',700]];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;

/* ---------- shapes, drawn about 0,0 at roughly 200 units wide ---------- */
const heart=c=>{c.beginPath();c.moveTo(0,85);c.bezierCurveTo(-130,0,-95,-95,-42,-85);c.quadraticCurveTo(-10,-80,0,-45);c.quadraticCurveTo(10,-80,42,-85);c.bezierCurveTo(95,-95,130,0,0,85);c.fill()};
const star=c=>{c.beginPath();for(let i=0;i<10;i++){const r=i%2?42:100,a=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill()};
const spark=c=>{c.beginPath();c.moveTo(0,-100);c.quadraticCurveTo(12,-12,100,0);c.quadraticCurveTo(12,12,0,100);c.quadraticCurveTo(-12,12,-100,0);c.quadraticCurveTo(-12,-12,0,-100);c.fill()};
const flower=(c,k)=>{for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5);c.fillStyle=k;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-62,-30,-52,-104,0,-94);c.bezierCurveTo(52,-104,62,-30,0,0);c.fill();c.strokeStyle='#14264a26';c.lineWidth=5;c.beginPath();c.moveTo(0,-14);c.lineTo(0,-64);c.stroke();c.restore()}c.fillStyle='#ffd35c';c.beginPath();c.arc(0,0,17,0,TAU);c.fill()};
const fly=(c,k)=>{for(const m of[-1,1]){c.save();c.scale(m,1);c.fillStyle=k;c.beginPath();c.moveTo(4,0);c.bezierCurveTo(20,-95,105,-95,98,-38);c.bezierCurveTo(95,-6,45,6,4,6);c.fill();c.beginPath();c.moveTo(4,4);c.bezierCurveTo(60,4,88,34,66,64);c.bezierCurveTo(46,88,12,56,4,18);c.fill();c.fillStyle='#ffffff8c';for(const[x,y,r]of[[70,-46,13],[42,-34,8],[48,42,10]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.strokeStyle='#14264a';c.lineWidth=4;c.beginPath();c.moveTo(2,-34);c.quadraticCurveTo(10,-66,28,-72);c.stroke();c.restore()}c.fillStyle='#14264a';c.beginPath();c.ellipse(0,4,7,42,0,0,TAU);c.fill()};
const crown=(c,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(-84,56);c.lineTo(-100,-40);c.lineTo(-48,4);c.lineTo(0,-72);c.lineTo(48,4);c.lineTo(100,-40);c.lineTo(84,56);c.closePath();c.fill();for(const[x,y]of[[-100,-46],[0,-80],[100,-46]]){c.beginPath();c.arc(x,y,13,0,TAU);c.fill()}c.fillStyle='#ffffffb0';for(const x of[-46,0,46]){c.beginPath();c.arc(x,34,9,0,TAU);c.fill()}};
const STK={heart:['Heart',(c,k)=>{c.fillStyle=k;heart(c)}],star:['Star',(c,k)=>{c.fillStyle=k;star(c)}],spark:['Sparkle',(c,k)=>{c.fillStyle=k;spark(c)}],flower:['Flower',flower],fly:['Butterfly',fly],crown:['Crown',crown]};
// draws across the seam, so patterns meet where the wrap joins
const put=(c,x,y,s,r,f)=>{for(const o of[-W,0,W]){if(x+o<-s*140||x+o>W+s*140)continue;c.save();c.translate(x+o,y);c.rotate(r);c.scale(s,s);f(c);c.restore()}};
const wash=(c,...s)=>{const g=c.createLinearGradient(0,0,0,H);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));c.fillStyle=g;c.fillRect(0,0,W,H)};
const leaf=(c,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(50,-46,120,0);c.quadraticCurveTo(50,46,0,0);c.fill()};

/* ---------- ready-made designs ---------- */
const BG={
bloom:['Garden bloom',c=>{const r=rng(11);wash(c,'#fff0f7','#ffe0ee','#ffd0e5');for(const[y,d]of[[70,1],[H-70,-1]])for(let i=0;i<26;i++){const x=i*W/26,yy=y+d*(r()*130-50);put(c,x,yy,.9+r()*.5,r()*TAU,q=>leaf(q,i%2?'#2f8f6b':'#58b28d'))}for(const[y,d]of[[80,1],[H-80,-1]])for(let i=0;i<20;i++)put(c,i*W/20+r()*40,y+d*(r()*170-60),.55+r()*.55,r()*TAU,q=>flower(q,['#d6167c','#ef4fa3','#ff9ccb','#fff'][i%4]))}],
fly:['Butterfly sky',c=>{const r=rng(5);wash(c,'#c9a8ee','#e6d3fa','#bfe2ff');for(let i=0;i<46;i++)put(c,r()*W,r()*H,.06+r()*.1,0,q=>{q.fillStyle='#ffffffd0';spark(q)});for(let i=0;i<18;i++){const e=i%2?r()*430:H-r()*430;put(c,(i+.5)*W/18,e,.55+r()*.75,r()*1.2-.6,q=>fly(q,['#7a3fc0','#d6167c','#0a78e3','#b58be6'][i%4]))}}],
beach:['Beach sunset',c=>{wash(c,'#ff7eb0','#ffb27a','#ffe2a0','#ffe2a0');c.fillStyle='#fff3cf';c.beginPath();c.arc(W/2,H*.6,250,0,TAU);c.fill();c.fillStyle='#0a78e3';c.fillRect(0,H*.66,W,H);c.fillStyle='#ffffff55';const r=rng(9);for(let i=0;i<40;i++){const y=H*.68+r()*H*.17;put(c,r()*W,y,1,0,q=>q.fillRect(-60,0,60+r()*90,7))}c.fillStyle='#f7d7a8';c.beginPath();c.moveTo(0,H*.87);for(let x=0;x<=W;x+=20)c.lineTo(x,H*.87+Math.sin(x/W*TAU*2)*22);c.lineTo(W,H);c.lineTo(0,H);c.fill();for(const[x,h,m]of[[110,820,1],[W-250,700,-1],[520,560,-1]])put(c,x,H*.93,1,0,q=>{q.scale(m,1);q.strokeStyle='#14264a';q.lineWidth=30;q.lineCap='round';q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(70,-h*.5,30,-h);q.stroke();for(const a of[-2.9,-2.4,-1.8,-1.1,-.5,.1,.5,2.9]){q.save();q.translate(30,-h);q.rotate(a);q.scale(2.1,1);leaf(q,'#14264a');q.restore()}})}],
hearts:['Sweet hearts',c=>{wash(c,'#e8338f','#c40f6d');const r=rng(21);for(let y=0;y<9;y++)for(let x=0;x<10;x++)put(c,(x+(y%2)*.5)*W/10,y*H/8,.3+r()*.22,r()*.8-.4,q=>{q.fillStyle=['#ffffff','#ff9ccb','#ffd35c','#ffffff66'][(x+y*3)%4];heart(q)})}],
marble:['Gold marble',c=>{c.fillStyle='#fdfbf9';c.fillRect(0,0,W,H);const r=rng(33);for(let i=0;i<16;i++){const y0=r()*H*1.3-H*.15,a=60+r()*120,p=r()*TAU,g=i%3==0;c.strokeStyle=g?'#d9a534':['#d9d5da','#ead2dd'][i%2];c.lineWidth=g?6+r()*7:14+r()*26;c.globalAlpha=g?.95:.55;c.beginPath();for(let x=-20;x<=W+20;x+=10){const t=x/W*TAU;c.lineTo(x,y0+Math.sin(t+p)*a+Math.sin(t*3+p*2)*a*.35+Math.sin(t*8+p)*9)}c.stroke()}c.globalAlpha=1}],
stripe:['Shop stripes',c=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);const n=24;for(let i=0;i<n;i+=2){c.fillStyle=i%4?'#8cc8ff':'#d6167c';c.fillRect(i*W/n,0,W/n,H)}c.fillStyle='#fffffff2';c.fillRect(0,H*.3,W,H*.4);c.fillStyle='#d6167c';c.fillRect(0,H*.3,W,10);c.fillRect(0,H*.7-10,W,10)}],
plain:['Plain color',(c,k)=>{c.fillStyle=k;c.fillRect(0,0,W,H)}]};
const cache={};const bgc=(id,k)=>{const n=M+id+(id=='plain'?k:'');if(!cache[n]){const c=mk(W,H);BG[id][1](c.getContext('2d'),k);cache[n]=c}return cache[n]};

/* ---------- state ---------- */
const imgs={};let uid=1,sel=-1,guides=true,hist=[],at=-1,mouse=true,rot=0,tab='designs',spin=0;
const starter=k=>k=='pad'?{bg:'bloom',bc:'#bfe2ff',L:[{t:'txt',text:"Nia's Desk",f:1,c:'#d6167c',o:1,x:W/2,y:H*.46,s:1.7,r:-.05},{t:'txt',text:'good ideas live here',f:3,c:'#14264a',o:0,x:W/2,y:H*.63,s:.95,r:-.05}]}
:{bg:'fly',bc:'#bfe2ff',L:[{t:'txt',text:'Grandma',f:1,c:'#7a3fc0',o:1,x:W/2,y:H*.47,s:1.25,r:-.05},{t:'txt',text:'loved every day',f:3,c:'#14264a',o:0,x:W/2,y:H*.565,s:.62,r:-.05}]};
let S=null;const saved={};
const copy=o=>JSON.parse(JSON.stringify(o));
const setFont=(c,l)=>{const f=FONT[l.f];c.font=`${f[2]} 150px "${f[0]}",${l.f==1||l.f==3?'cursive':'sans-serif'}`;c.textAlign='center';c.textBaseline='middle'};
const lines=l=>(l.text||' ').split('\n');
const size=l=>{if(l.t=='img'){const i=imgs[l.i];return[400,i?400*i.h/i.w:400]}if(l.t=='stk')return[210,200];setFont(fx,l);return[Math.max(60,...lines(l).map(t=>fx.measureText(t).width))+30,lines(l).length*165+20]};
const paint=(c,l)=>{const[w,h]=size(l);if(l.t=='img'){if(imgs[l.i])c.drawImage(imgs[l.i].el,-w/2,-h/2,w,h)}else if(l.t=='stk')STK[l.k][1](c,l.c);else{setFont(c,l);lines(l).forEach((t,i)=>{const y=(i-(lines(l).length-1)/2)*165;if(l.o){c.strokeStyle=l.c=='#ffffff'?'#14264a':'#fff';c.lineWidth=22;c.lineJoin='round';c.strokeText(t,0,y)}c.fillStyle=l.c;c.fillText(t,0,y)})}};
const art=(c,k)=>{c.setTransform(k,0,0,k,0,0);c.drawImage(bgc(S.bg,S.bc),0,0,W,H);for(const l of S.L)for(const o of seams()){const[w,h]=size(l),q=Math.hypot(w,h)/2*l.s;if(l.x+o+q<0||l.x+o-q>W)continue;c.save();c.translate(l.x+o,l.y);c.rotate(l.r);c.scale(l.s,l.s);paint(c,l);c.restore()}};

/* ---------- flat template ---------- */
const tex=mk(1240,1000),tc=tex.getContext('2d');
const px=()=>W/(flat.clientWidth||600); // units per css pixel
const drawFlat=()=>{const d=Math.min(2,devicePixelRatio||1),w=Math.round((flat.clientWidth||600)*d);if(flat.width!=w){flat.width=w;flat.height=Math.round(w*H/W)}
 art(fx,w/W);const u=px();
 if(guides){fx.lineWidth=1.5*u;fx.strokeStyle='#14264a';fx.setLineDash([7*u,6*u]);fx.strokeRect(SAFE,SAFE,W-SAFE*2,H-SAFE*2);fx.strokeStyle='#ffffffcc';fx.lineDashOffset=6.5*u;fx.strokeRect(SAFE,SAFE,W-SAFE*2,H-SAFE*2);fx.setLineDash([]);fx.lineDashOffset=0}
 const l=S.L[sel];if(l){const[a,b]=size(l),w2=a*l.s/2,h2=b*l.s/2;fx.save();fx.translate(l.x,l.y);fx.rotate(l.r);fx.strokeStyle='#fff';fx.lineWidth=5*u;fx.strokeRect(-w2,-h2,w2*2,h2*2);fx.strokeStyle='#0759ad';fx.lineWidth=2*u;fx.strokeRect(-w2,-h2,w2*2,h2*2);fx.fillStyle='#d6167c';fx.strokeStyle='#fff';fx.lineWidth=3*u;fx.beginPath();fx.arc(w2,h2,12*u,0,TAU);fx.fill();fx.stroke();fx.restore()}};

/* ---------- turning tumbler ---------- */
let CW=300,CH=560;
const drawCup=()=>{const d=2;if(cup.width!=CW*d||cup.height!=CH*d){cup.width=CW*d;cup.height=CH*d}cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,CW,CH);if(M=='pad')return drawPad();
 const bw=172,bh=bw*Math.PI*H/W,x0=(CW-bw)/2,y0=48,k=11,m=CW/2;
 cx.fillStyle='#14264a24';cx.beginPath();cx.ellipse(m+8,y0+bh+15,bw*.62,17,0,0,TAU);cx.fill();
 cx.fillStyle='#b9c4d4';cx.beginPath();cx.ellipse(m,y0+bh+5,bw/2-2,k,0,0,TAU);cx.fill();
 for(let i=0;i<bw;i+=.5){const n=(i+.25)/bw*2-1,th=Math.asin(n),t2=Math.asin(Math.min(1,n+1/bw));let u=(.5+(rot+th)/TAU)%1;if(u<0)u++;const sw=Math.max(.8,(t2-th)/TAU*tex.width);cx.drawImage(tex,Math.min(u*tex.width,tex.width-sw),0,sw,tex.height,x0+i,y0+k*Math.sqrt(1-n*n),.9,bh)}
 const g=cx.createLinearGradient(x0,0,x0+bw,0);for(const[p,c]of[[0,'#0a1a3a70'],[.13,'#0a1a3a18'],[.24,'#ffffff66'],[.33,'#ffffff10'],[.7,'#0a1a3a00'],[.9,'#0a1a3a30'],[1,'#0a1a3a80']])g.addColorStop(p,c);
 cx.fillStyle=g;cx.beginPath();cx.ellipse(m,y0,bw/2,k,0,Math.PI,0,true);cx.lineTo(x0+bw,y0+bh);cx.ellipse(m,y0+bh,bw/2,k,0,0,Math.PI);cx.closePath();cx.fill();
 cx.strokeStyle='#d6167c';cx.lineWidth=9;cx.beginPath();cx.moveTo(m+22,y0-6);cx.lineTo(m+34,2);cx.stroke();
 cx.fillStyle='#8fa1bb';cx.beginPath();cx.ellipse(m,y0+3,bw/2+3,k+2,0,0,TAU);cx.fill();cx.fillStyle='#dfe8f3';cx.beginPath();cx.ellipse(m,y0-6,bw/2+3,k+2,0,0,TAU);cx.fill();cx.fillStyle='#b4c3d8';cx.beginPath();cx.ellipse(m,y0-5,bw/2-9,k-3,0,0,TAU);cx.fill()};
// mousepad seen from a chair: each row of the design is drawn a little wider than the one above
const drawPad=()=>{const m=CW/2,top=36,hh=262,wa=150,wb=182,x=q=>wa+(wb-wa)*q,c=16;
 const edge=o=>{cx.beginPath();cx.moveTo(m-wa+c,top+o);cx.lineTo(m+wa-c,top+o);cx.quadraticCurveTo(m+wa,top+o,m+x(c/hh),top+c+o);cx.lineTo(m+x(1-c/hh),top+hh-c+o);cx.quadraticCurveTo(m+wb,top+hh+o,m+wb-c,top+hh+o);cx.lineTo(m-wb+c,top+hh+o);cx.quadraticCurveTo(m-wb,top+hh+o,m-x(1-c/hh),top+hh-c+o);cx.lineTo(m-x(c/hh),top+c+o);cx.quadraticCurveTo(m-wa,top+o,m-wa+c,top+o);cx.closePath()};
 cx.fillStyle='#14264a1f';edge(14);cx.fill();cx.fillStyle='#1b2233';edge(6);cx.fill();
 cx.save();edge(0);cx.clip();for(let y=0;y<hh;y+=.5){const q=y/hh,w=x(q);cx.drawImage(tex,0,Math.min(tex.height-1,(q*.93+q*q*.07)*tex.height),tex.width,1.6,m-w,top+y,w*2,.9)}
 const g=cx.createLinearGradient(0,top,CW,top+hh);g.addColorStop(0,'#ffffff40');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#0a1a3a1f');cx.fillStyle=g;cx.fillRect(0,0,CW,CH);cx.restore();
 if(mouse){cx.save();cx.translate(m+132,top+186);cx.rotate(.12);cx.fillStyle='#14264a33';cx.beginPath();cx.ellipse(5,9,32,49,0,0,TAU);cx.fill();const w=cx.createLinearGradient(-30,-40,30,50);w.addColorStop(0,'#fff');w.addColorStop(1,'#cfd9e8');cx.fillStyle=w;cx.beginPath();cx.ellipse(0,0,30,47,0,0,TAU);cx.fill();cx.strokeStyle='#8fa1bb';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-46);cx.lineTo(0,-8);cx.moveTo(-29,-8);cx.quadraticCurveTo(0,-2,29,-8);cx.stroke();cx.fillStyle='#d6167c';cx.beginPath();cx.ellipse(0,-26,3.5,8,0,0,TAU);cx.fill();cx.restore()}};
let queued=0,dirty=true;
const redraw=(design=true)=>{dirty=dirty||design;if(!queued)queued=requestAnimationFrame(()=>{queued=0;drawFlat();if(dirty){art(tc,tex.width/W);dirty=false}drawCup()})};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const turnTo=a=>{cancelAnimationFrame(spin);const f=rot;let e=a-f;e=((e+Math.PI)%TAU+TAU)%TAU-Math.PI;if(calm()){rot=a;return redraw(false)}const t0=performance.now();const go=t=>{const q=Math.min(1,(t-t0)/600);rot=f+e*(1-(1-q)**3);redraw(false);if(q<1)spin=requestAnimationFrame(go)};spin=requestAnimationFrame(go)};
$('dfront').onclick=()=>turnTo(0);$('dback').onclick=()=>turnTo(Math.PI);
$('dmouse').onclick=e=>{mouse=!mouse;e.currentTarget.setAttribute('aria-pressed',mouse);redraw(false)};
$('dspin').onclick=()=>{cancelAnimationFrame(spin);const f=rot,t0=performance.now();const go=t=>{const q=Math.min(1,(t-t0)/5000);rot=f+TAU*q;redraw(false);if(q<1)spin=requestAnimationFrame(go);else rot=f};if(calm())turnTo(rot+Math.PI/2);else spin=requestAnimationFrame(go)};
let cd=null;cup.onpointerdown=e=>{if(M=='pad')return;cancelAnimationFrame(spin);cd=[e.clientX,rot];cup.setPointerCapture(e.pointerId)};cup.onpointermove=e=>{if(cd){rot=cd[1]-(e.clientX-cd[0])/cup.clientWidth*CW/86;redraw(false)}};cup.onpointerup=cup.onpointercancel=()=>cd=null;
cup.onkeydown=e=>{if(M=='pad')return;const d={ArrowLeft:.2,ArrowRight:-.2}[e.key];if(d){e.preventDefault();rot+=d;redraw(false)}};

/* ---------- history and saving on this device ---------- */
let st;
const store=()=>{clearTimeout(st);if(!S)return;const I={};for(const l of S.L)if(l.t=='img'&&imgs[l.i])I[l.i]=imgs[l.i].src;try{localStorage.setItem(it().key,JSON.stringify({S,I}))}catch{}};
const keep=()=>{clearTimeout(st);st=setTimeout(store,500)};
const commit=()=>{hist=hist.slice(0,at+1);hist.push(copy(S));if(hist.length>60)hist.shift();at=hist.length-1;ui();redraw();keep()};
const step=d=>{if(hist[at+d]){at+=d;S=copy(hist[at]);sel=Math.min(sel,S.L.length-1);ui();redraw();keep()}};
$('dundo').onclick=()=>step(-1);$('dredo').onclick=()=>step(1);
$('dreset').onclick=()=>{S={bg:'plain',bc:'#ffffff',L:[]};sel=-1;commit();note('Cleared. Undo brings your design back.')};
$('dguide').onclick=e=>{guides=!guides;e.currentTarget.setAttribute('aria-pressed',guides);$('dmarks').hidden=!guides||!it().wrap;redraw(false)};
const note=t=>window.EV?.say(t);

/* ---------- moving things on the template ---------- */
const pt=e=>{const b=flat.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]};
const local=(l,x,y)=>{const a=x-l.x,b=y-l.y,c=Math.cos(-l.r),s=Math.sin(-l.r);return[a*c-b*s,a*s+b*c]};
const onHandle=(x,y)=>{const l=S.L[sel];if(!l)return false;const[a,b]=local(l,x,y),[w,h]=size(l);return Math.hypot(a-w*l.s/2,b-h*l.s/2)<24*px()};
const hit=(x,y)=>{for(let i=S.L.length-1;i>=0;i--){const l=S.L[i],[a,b]=local(l,x,y),[w,h]=size(l),p=6*px();if(Math.abs(a)<w*l.s/2+p&&Math.abs(b)<h*l.s/2+p)return i}return-1};
const P=new Map();let g=null;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
flat.addEventListener('touchstart',e=>{const[x,y]=pt(e.touches[0]);if(e.touches.length>1||onHandle(x,y)||hit(x,y)>=0)e.preventDefault()},{passive:false});
flat.onpointerdown=e=>{const[x,y]=pt(e);P.set(e.pointerId,[x,y]);try{flat.setPointerCapture(e.pointerId)}catch{}
 if(P.size==2&&S.L[sel]){const[a,b]=[...P.values()],l=S.L[sel];g={k:'pinch',d:Math.hypot(a[0]-b[0],a[1]-b[1]),a:Math.atan2(b[1]-a[1],b[0]-a[0]),s:l.s,r:l.r,mv:1};return}
 if(onHandle(x,y)){const l=S.L[sel];g={k:'size',d:Math.hypot(x-l.x,y-l.y),a:Math.atan2(y-l.y,x-l.x),s:l.s,r:l.r};return}
 const i=hit(x,y);if(i!=sel){sel=i;ui()}g=i<0?null:{k:'move',x:x-S.L[i].x,y:y-S.L[i].y};redraw(false)};
flat.onpointermove=e=>{const[x,y]=pt(e);if(!P.has(e.pointerId)){flat.style.cursor=onHandle(x,y)?'nwse-resize':hit(x,y)>=0?'move':'default';return}P.set(e.pointerId,[x,y]);const l=S.L[sel];if(!g||!l)return;g.mv=1;
 if(g.k=='move'){l.x=x-g.x;l.y=clamp(y-g.y,0,H);if(Math.abs(l.x-W/2)<12)l.x=W/2;l.x=clamp(l.x,0,W)}
 else{let a,b;if(g.k=='size')a=Math.hypot(x-l.x,y-l.y),b=Math.atan2(y-l.y,x-l.x);else{const[p,q]=[...P.values()];if(!q)return;a=Math.hypot(p[0]-q[0],p[1]-q[1]);b=Math.atan2(q[1]-p[1],q[0]-p[0])}l.s=clamp(g.s*a/g.d,.12,8);let r=g.r+b-g.a;r=Math.atan2(Math.sin(r),Math.cos(r));l.r=Math.abs(r)<.04?0:r}
 sync();redraw()};
flat.onpointerup=flat.onpointercancel=e=>{P.delete(e.pointerId);if(g?.mv&&!P.size)commit();if(!P.size&&S.L[sel])reveal();if(!P.size||g?.k=='pinch'&&P.size<2)g=null};
flat.onkeydown=e=>{const l=S.L[sel];if(!l)return;const n=e.shiftKey?50:10,m={ArrowLeft:[-n,0],ArrowRight:[n,0],ArrowUp:[0,-n],ArrowDown:[0,n]}[e.key];if(m){e.preventDefault();l.x=clamp(l.x+m[0],0,W);l.y=clamp(l.y+m[1],0,H);commit()}else if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();drop()}};
const add=l=>{S.L.push({x:W/2,y:H/2,s:1,r:0,...l});sel=S.L.length-1;turnTo(0);commit();reveal()};
// bring the edit panel into view if the controls were scrolled further down
const reveal=()=>{const a=$('dtools').getBoundingClientRect().top,b=$('dstage').getBoundingClientRect(),y=matchMedia('(max-width:680px)').matches?b.bottom+12:b.top;if(a<y-4)scrollBy(0,a-y)};
const drop=()=>{S.L.splice(sel,1);sel=-1;commit()};

/* ---------- photos ---------- */
const load=(src,id)=>new Promise((ok,no)=>{const el=new Image();el.onload=()=>{imgs[id]={el,src,w:el.naturalWidth,h:el.naturalHeight};ok(id)};el.onerror=no;el.src=src});
const take=async files=>{for(const f of files){if(!/^image\/(png|jpeg|webp|gif)$/.test(f.type)){note('Please use a JPG, PNG or WebP picture');continue}
 const u=URL.createObjectURL(f),el=new Image();try{await new Promise((a,b)=>{el.onload=a;el.onerror=b;el.src=u});const k=Math.min(1,3000/Math.max(el.naturalWidth,el.naturalHeight)),c=mk(Math.round(el.naturalWidth*k),Math.round(el.naturalHeight*k));c.getContext('2d').drawImage(el,0,0,c.width,c.height);const id='p'+Date.now()+uid++;await load(f.type=='image/jpeg'?c.toDataURL('image/jpeg',.9):c.toDataURL('image/png'),id);const h=400*c.height/c.width;add({t:'img',i:id,s:Math.min(1.7,H*.6/h)})}catch{note("That picture couldn't be opened")}URL.revokeObjectURL(u)}};
$('dfile').onchange=e=>{take([...e.target.files]);e.target.value=''};
const box=$('design');box.addEventListener('dragover',e=>e.preventDefault());box.addEventListener('drop',e=>{e.preventDefault();take([...e.dataTransfer.files])});

/* ---------- controls ---------- */
const sw=(cur,n)=>COL.map(([c,t])=>`<button type="button" class="sw" data-${n}="${c}" aria-pressed="${c==cur}" aria-label="${t}" style="background:${c}"></button>`).join('');
for(const b of document.querySelectorAll('#dtabs button'))b.onclick=()=>{tab=b.dataset.t;tabs()};
const tabs=()=>{for(const b of document.querySelectorAll('#dtabs button'))b.setAttribute('aria-pressed',b.dataset.t==tab);for(const p of document.querySelectorAll('[data-p]'))p.hidden=p.dataset.p!=tab};
$('dbgs').innerHTML=Object.keys(BG).filter(k=>k!='plain').map(k=>`<button type="button" class="bg" data-bg="${k}"><canvas width="186" height="164"></canvas>${BG[k][0]}</button>`).join('');
const thumbs=()=>{for(const b of $('dbgs').children)b.firstChild.getContext('2d').drawImage(bgc(b.dataset.bg,''),0,0,186,164)};
for(const b of $('dbgs').children)b.onclick=()=>{S.bg=b.dataset.bg;commit()};
$('dbc').onclick=e=>{const c=e.target.dataset.bc;if(c){S.bg='plain';S.bc=c;commit()}};
$('dstk').innerHTML=Object.keys(STK).map(k=>`<button type="button" class="bg" data-k="${k}"><canvas width="120" height="100"></canvas>${STK[k][0]}</button>`).join('');
for(const b of $('dstk').children){const c=b.firstChild.getContext('2d');c.translate(60,50);c.scale(.42,.42);STK[b.dataset.k][1](c,'#d6167c');b.onclick=()=>add({t:'stk',k:b.dataset.k,c:'#d6167c',s:1.2,x:W/2+(uid++%5-2)*110,y:H*.25})}
$('dtadd').onclick=()=>{add({t:'txt',text:'Your text',f:0,c:'#d6167c',o:1,y:H*.5,s:.9});$('dtext').focus({preventScroll:true});$('dtext').select()};
$('dtext').oninput=e=>{const l=S.L[sel];if(l){l.text=e.target.value;names();warn();redraw()}};$('dtext').onchange=()=>commit();
$('dfonts').onclick=e=>{const f=e.target.dataset.f,l=S.L[sel];if(f&&l){l.f=+f;commit()}};
$('dlc').onclick=e=>{const c=e.target.dataset.lc,l=S.L[sel];if(c&&l){l.c=c;commit()}};
$('dout').onchange=e=>{const l=S.L[sel];if(l){l.o=e.target.checked?1:0;commit()}};
$('dsize').oninput=e=>{const l=S.L[sel];if(l){l.s=1.05**+e.target.value;warn();redraw()}};$('drot').oninput=e=>{const l=S.L[sel];if(l){l.r=e.target.value*Math.PI/180;redraw()}};
$('dsize').onchange=$('drot').onchange=()=>commit();
$('ddone').onclick=()=>{sel=-1;ui();redraw(false)};$('ddel').onclick=()=>drop();$('ddup').onclick=()=>{const l=copy(S.L[sel]);l.x=(l.x+90)%W;l.y=clamp(l.y+90,0,H);S.L.push(l);sel=S.L.length-1;commit()};
$('dup').onclick=()=>{const l=S.L.splice(sel,1)[0];sel=Math.min(S.L.length,sel+1);S.L.splice(sel,0,l);commit()};
$('ddown').onclick=()=>{const l=S.L.splice(sel,1)[0];sel=Math.max(0,sel-1);S.L.splice(sel,0,l);commit()};
$('dbk').onclick=()=>{const l=S.L[sel],b=l.x>W*.25&&l.x<W*.75;l.x=b?0:W/2;commit();turnTo(b?Math.PI:0)};
$('dfill').onclick=()=>{const l=S.L.splice(sel,1)[0],[w,h]=size(l);l.s=Math.max(W/w,H/h);l.r=0;l.x=W/2;l.y=H/2;S.L.unshift(l);sel=0;commit()};
$('dlist').onclick=e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.i;ui();redraw(false)}};
const nm=l=>l.t=='txt'?`“${(l.text||'Empty text').replace(/\n/g,' ').slice(0,18).trim()}”`:l.t=='img'?'Photo':STK[l.k][0];
const names=()=>{const L=$('dlist');L.replaceChildren(...S.L.map((l,i)=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent=nm(l);b.setAttribute('aria-pressed',i==sel);return b}));$('dnone').hidden=S.L.length>0};
const sync=()=>{const l=S.L[sel];if(l){$('dsize').value=Math.log(l.s)/Math.log(1.05);$('drot').value=Math.round(l.r*180/Math.PI);warn()}};
const blurry=l=>l.t=='img'&&imgs[l.i]&&imgs[l.i].w/(400*l.s/200)<150;
const over=l=>{if(l.t!='txt')return false;const[w,h]=size(l),s=Math.abs(Math.sin(l.r)),c=Math.abs(Math.cos(l.r)),q=(s*w+c*(h-40))*l.s/2,p=(c*(w-30)+s*h)*l.s/2;return l.y-q<SAFE||l.y+q>H-SAFE||!it().wrap&&(l.x-p<SAFE||l.x+p>W-SAFE)};
const warn=()=>{const l=S.L[sel],b=S.L.some(blurry),o=S.L.some(over);$('dwarn').textContent=l&&blurry(l)?'This photo may print blurry at this size. Make it smaller or use a larger picture.':l&&over(l)?'This text is outside the dashed line and could be cut off.':l&&it().wrap&&l.t=='txt'&&size(l)[0]*l.s>W*.42?"These words wrap around the sides, so they can't all be seen from the front.":b?'One of your photos may print blurry.':o?'Some text is outside the dashed line and could be cut off.':'';$('dwarn').hidden=!$('dwarn').textContent};
const ui=()=>{const l=S.L[sel];names();$('dedit').hidden=!l;$('dpick').hidden=!!l;if(l)$('dename').textContent=l.t=='txt'?'Edit text':l.t=='img'?'Edit photo':'Edit '+STK[l.k][0].toLowerCase();
 for(const b of $('dbgs').children)b.setAttribute('aria-pressed',b.dataset.bg==S.bg);$('dbc').innerHTML=sw(S.bg=='plain'?S.bc:'','bc');
 $('dundo').disabled=at<1;$('dredo').disabled=at>=hist.length-1;
 if(l){$('dtx').hidden=l.t!='txt';$('dcol').hidden=l.t=='img';$('dfill').hidden=l.t!='img';if(l.t=='txt'){if($('dtext').value!=l.text)$('dtext').value=l.text;$('dout').checked=!!l.o;$('dfonts').innerHTML=FONT.map((f,i)=>`<button type="button" data-f="${i}" aria-pressed="${i==l.f}" style="font-family:'${f[0]}'">${f[1]}</button>`).join('')}if(l.t!='img')$('dlc').innerHTML=sw(l.c,'lc');$('dbk').hidden=!it().wrap;$('dbk').textContent=l.x>W*.25&&l.x<W*.75?'Move to back':'Move to front';sync()}warn()};
for(const b of document.querySelectorAll('#dview button'))b.onclick=()=>{box.dataset.v=b.dataset.v;for(const o of document.querySelectorAll('#dview button'))o.setAttribute('aria-pressed',o==b);redraw(false)};

/* ---------- finish: print file and bag ---------- */
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});
const crc=b=>{let c=~0>>>0;for(const x of b)c=crcT[(c^x)&255]^c>>>8;return(~c)>>>0};
// writes the print resolution into the PNG, so it opens at its real size
const withDpi=async blob=>{const b=new Uint8Array(await blob.arrayBuffer()),k=new Uint8Array(21),v=new DataView(k.buffer),m=Math.round(DPI/.0254);v.setUint32(0,9);k.set([112,72,89,115],4);v.setUint32(8,m);v.setUint32(12,m);k[16]=1;v.setUint32(17,crc(k.subarray(4,17)));return new Blob([b.subarray(0,33),k,b.subarray(33)],{type:'image/png'})};
$('dsave').hidden=!!window.claude;
$('dsave').onclick=async()=>{const c=mk(Math.round(it().inches[0]*DPI),Math.round(it().inches[1]*DPI));art(c.getContext('2d'),c.width/W);const b=await withDpi(await new Promise(r=>c.toBlob(r,'image/png'))),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`my-${M=='pad'?'mousepad':'tumbler'}-design.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);note('Print file saved to your device')};
$('dform').onsubmit=e=>{e.preventDefault();cancelAnimationFrame(spin);const r=rot;rot=0;art(tc,tex.width/W);drawCup();const c=mk(160,160),q=c.getContext('2d');q.fillStyle='#d5ecff';q.fillRect(0,0,160,160);if(M=='pad')q.drawImage(cup,3,9,154,142);else q.drawImage(cup,40,4,80,149);rot=r;redraw();window.EV.add({id:M,t:it().name+', your design',p:it().price,c:'#0a78e3',img:c.toDataURL('image/jpeg',.85)});$('dok').checked=false};

/* ---------- switching between items ---------- */
const measure=k=>{M=k;W=it().inches[0]*200;H=it().inches[1]*200};
const use=k=>{if(S){store();saved[M]={S,hist,at}}measure(k);tex.height=Math.round(tex.width*H/W);[CW,CH]=it().view;rot=0;sel=-1;cancelAnimationFrame(spin);
 const o=saved[k];if(o.hist)({S,hist,at}=o);else{S=o.S;hist=[copy(S)];at=0}
 box.dataset.m=k;flat.style.aspectRatio=W+'/'+H;cup.style.aspectRatio=CW+'/'+CH;box.style.setProperty('--cr',CW/CH);$('dtitle').textContent=it().title;$('dintro').textContent=it().intro;
 $('dmarks').hidden=!guides||!it().wrap;$('dturn').hidden=!it().wrap;$('dmouse').hidden=it().wrap;$('dadd').textContent=`Add to bag, GY$${it().price.toLocaleString('en-US')}`;
 $('dbest').textContent=`${it().inches.map(v=>Math.round(v*DPI)).join(' by ')} pixels`;$('dcupv').textContent=it().wrap?'On the tumbler':'On the desk';
 cup.setAttribute('aria-label',it().wrap?'Your design on a tumbler. Drag or use the arrow keys to turn it':'Your design on a mousepad');
 for(const b of document.querySelectorAll('#ditem button'))b.setAttribute('aria-pressed',b.dataset.m==k);thumbs();ui();redraw()};
for(const b of document.querySelectorAll('#ditem button'))b.onclick=()=>b.dataset.m!=M&&use(b.dataset.m);
// any link to #design can carry data-item to open the right one
document.addEventListener('click',e=>{const a=e.target.closest('a[data-item]');if(a&&ITEMS[a.dataset.item]&&a.dataset.item!=M)use(a.dataset.item)});
addEventListener('pagehide',store);
const near=new IntersectionObserver(e=>document.body.classList.toggle('designing',e[0].isIntersecting),{rootMargin:'-45% 0px -45% 0px'});near.observe($('dwork'));

/* ---------- start ---------- */
const go=async()=>{for(const k in ITEMS){measure(k);let s=starter(k);try{const d=JSON.parse(localStorage.getItem(it().key));if(d?.S?.L&&BG[d.S.bg]){await Promise.all(Object.entries(d.I||{}).map(([i,q])=>load(q,i).catch(()=>{})));s=d.S;s.L=s.L.filter(l=>l.t!='img'||imgs[l.i])}}catch{}saved[k]={S:s}}
 tabs();use('tumbler');const ro=new ResizeObserver(()=>redraw(false));ro.observe(flat);
 Promise.all(FONT.map(f=>document.fonts.load(`${f[2]} 40px "${f[0]}"`))).then(()=>{ui();redraw()}).catch(()=>{})};
go();
}

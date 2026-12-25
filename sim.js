'use strict';
/* Drawing kit for the 2D simulations. Every scene is drawn in units where the shorter half of the stage is 100,
   so anything inside -100..100 on both axes always fits. y points down.
   Add a topic with K(tags, level, id, name, hook, intro, cards, inPractice, maths, quiz, slider, draw). */
const topics=[];
const PAL={quantum:{f:['#3f2c82','#563aa3','#2c2060'],i:'#ffffff',a:'#ffd84a',b:'#ff86b5',c:'#7fe3ff',p:'#7a5be0'},
 relativity:{f:['#0f5257','#17665f','#0d3f4a'],i:'#ffffff',a:'#ffd166',b:'#ff9b85',c:'#9ff0e0',p:'#1f9a9e'},
 space:{f:['#1a1e42','#28306b','#111530'],i:'#ffffff',a:'#ffcf5c',b:'#ff8a70',c:'#8fc7ff',p:'#4f6fe0'},
 physics:{f:['#f7b24a','#f6a58a','#ffd166'],i:'#23140a',a:'#1a3fb0',b:'#a3122f',c:'#0a5f4d',p:'#d9701a'},
 maths:{f:['#f5d95a','#9fd6f2','#f7bccb','#b3e0c6'],i:'#17161f',a:'#c4211a',b:'#1b45b8',c:'#0a6b4b',p:'#1b6fc0'},
 psychology:{f:['#ffa6c9','#ffb89e','#f9c6e0'],i:'#2b0a1c',a:'#8a1148',b:'#2a2f9e',c:'#0b5f52',p:'#c22a72'},
 earth:{f:['#1f5f6b','#6b4a2a','#2f6a3c'],i:'#ffffff',a:'#ffd25e',b:'#ffab7a',c:'#a8e6ff',p:'#2f8f6b'},
 ai:{f:['#d6dcff','#e6dbff','#cfe6f7'],i:'#14162e',a:'#c2185b',b:'#2b3fd0',c:'#00695c',p:'#4a55e0'},
 machines:{f:['#f2e0bd','#f3a864','#a3d4c9','#ecbccb','#ccd973'],i:'#1d160c',a:'#b92c14',b:'#1d4a9e',c:'#0c6650',p:'#c4551a'},
 chemistry:{f:['#c3e363','#aedb6e','#d9ee8c'],i:'#18200a',a:'#b3122d',b:'#1d3fb0',c:'#0c5f4a',p:'#5b8410'},
 biology:{f:['#7c1f3a','#94304a','#5a1730'],i:'#ffffff',a:'#ffd25e',b:'#ff9db0',c:'#8fe0d0',p:'#c2375a'},
 computing:{f:['#1f3fae','#2c55cf','#182f80'],i:'#ffffff',a:'#ffd84a',b:'#ff9a9a',c:'#8ff0c8',p:'#3f6cf0'}};
const cnt={};
function K(tags,lv,id,name,hook,intro,cards,use,eq,quiz,ctl,draw){tags=tags.split(' ');const p=PAL[tags[0]],n=cnt[tags[0]]=(cnt[tags[0]]||0)+1;
 topics.push({id,name,tags,lv,hook,intro,cards,use,eq,quiz,ctl,draw,f:p.f[n%p.f.length],i:p.i,a:p.p,pal:p})}
let X2,g;
const TAU=Math.PI*2,rnd=Math.random,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,gauss=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(TAU*rnd()),
 range=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),fmt=(x,d=0)=>x.toLocaleString('en-AU',{maximumFractionDigits:d,minimumFractionDigits:d});
const Q=(o=.3)=>g.i=='#ffffff'?`rgba(255,255,255,${o})`:`rgba(20,16,20,${o})`;
function Ln(x,y,x1,y1,c=g.i,w=1.2,dash){X2.beginPath();X2.moveTo(x,y);X2.lineTo(x1,y1);X2.strokeStyle=c;X2.lineWidth=w;if(dash)X2.setLineDash(dash);X2.stroke();if(dash)X2.setLineDash([])}
function Ci(x,y,r,f,s,w=1.2){X2.beginPath();X2.arc(x,y,Math.max(0,r),0,TAU);if(f){X2.fillStyle=f;X2.fill()}if(s){X2.strokeStyle=s;X2.lineWidth=w;X2.stroke()}}
function Pl(p,c=g.i,w=1.2,close,f){if(!p.length)return;X2.beginPath();p.forEach((q,i)=>i?X2.lineTo(q[0],q[1]):X2.moveTo(q[0],q[1]));if(close)X2.closePath();if(f){X2.fillStyle=f;X2.fill()}if(c){X2.strokeStyle=c;X2.lineWidth=w;X2.lineJoin='round';X2.stroke()}}
function Fn(f,a,b,c=g.i,w=1.6,st=1){const p=[];for(let x=a;x<=b+1e-6;x+=st)p.push([x,f(x)]);Pl(p,c,w);return p}
function Tx(s,x,y,z=9,al='center',c=g.i){X2.font=`600 ${Math.max(z,13/g.k)}px Barlow,sans-serif`;X2.textAlign=al;X2.textBaseline='middle';X2.fillStyle=c;X2.fillText(s,x,y)}
/* a label that must stay readable: drawn last, on top of everything, kept inside the stage, with an outline in the background colour */
const LATE=[];
function Tb(s,x,y,z=9,al='center',c=g.i){X2.font=`600 ${Math.max(z,13/g.k)}px Barlow,sans-serif`;const w=X2.measureText(s).width,l=al=='center'?w/2:al=='right'?w:0,r=w-l,m=g.X-2;LATE.push([s,Math.max(-m+l,Math.min(m-r,x)),y,z,al,c])}
function late(){if(!LATE.length)return;X2.save();for(const a of LATE.splice(0)){X2.globalAlpha=1;X2.font=`600 ${Math.max(a[3],13/g.k)}px Barlow,sans-serif`;X2.textAlign=a[4];X2.textBaseline='middle';X2.lineJoin='round';X2.lineWidth=3.4;X2.strokeStyle=g.f;X2.strokeText(a[0],a[1],a[2]);Tx(...a)}X2.restore()}
function Ar(x,y,x1,y1,c=g.i,w=1.6,h=5){const a=Math.atan2(y1-y,x1-x);if(Math.hypot(x1-x,y1-y)<.5)return;Ln(x,y,x1-Math.cos(a)*h*.7,y1-Math.sin(a)*h*.7,c,w);Pl([[x1,y1],[x1-h*Math.cos(a-.45),y1-h*Math.sin(a-.45)],[x1-h*Math.cos(a+.45),y1-h*Math.sin(a+.45)]],0,0,1,c)}
function Rc(x,y,w,h,f,s,lw=1.2){if(f){X2.fillStyle=f;X2.fillRect(x,y,w,h)}if(s){X2.strokeStyle=s;X2.lineWidth=lw;X2.strokeRect(x,y,w,h)}}
/* small pixel picture, rebuilt only when `go` is true, then stretched to x,y,w,h */
function Im(s,key,n,m,go,f,x,y,w,h,smooth=true){let o=s[key];if(!o){o=s[key]=document.createElement('canvas');o.width=n;o.height=m;go=true}
 if(go){const q=o.getContext('2d'),d=q.createImageData(n,m),D=d.data;for(let j=0,p=0;j<m;j++)for(let i=0;i<n;i++,p+=4){const c=f(i,j);D[p]=c[0];D[p+1]=c[1];D[p+2]=c[2];D[p+3]=c[3]??255}q.putImageData(d,0,0)}
 X2.imageSmoothingEnabled=smooth;X2.drawImage(o,x,y,w,h);X2.imageSmoothingEnabled=true}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
/* tiny 3D: turn a point about y then x, return [x,y,depth] in stage units */
const turn=(p,ay,ax=.4)=>{const c=Math.cos(ay),s=Math.sin(ay),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,C=Math.cos(ax),S=Math.sin(ax);return[x,-(p[1]*C-z*S),p[1]*S+z*C]};
/* rough on-screen colour of a wavelength in nanometres */
const hueW=w=>{const P=[[380,280],[420,265],[450,235],[480,205],[495,175],[515,125],[550,95],[575,62],[590,48],[605,32],[625,12],[645,0],[800,0]];for(let i=1;i<P.length;i++)if(w<=P[i][0])return mix(P[i-1][1],P[i][1],clamp((w-P[i-1][0])/(P[i][0]-P[i-1][0])));return 0};
/* shared little helpers for later topics */
const Eq=(x,y,a,b,f,s,w=1.2,r=0)=>{X2.beginPath();X2.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);if(f){X2.fillStyle=f;X2.fill()}if(s){X2.strokeStyle=s;X2.lineWidth=w;X2.stroke()}};
const Man=(x,y,h,c)=>{Ci(x,y-h*.8,h*.17,c);Ln(x,y-h*.6,x,y-h*.3,c,h*.26);Ln(x-h*.07,y-h*.28,x-h*.09,y,c,h*.11);Ln(x+h*.07,y-h*.28,x+h*.09,y,c,h*.11)};
const Btn=(l,x,y,w=60)=>{Rc(x-w/2,y-9,w,18,g.i);Tx(l,x,y,9,'center',g.f);return!!g.tap&&Math.abs(g.tap.x-x)<w/2+3&&Math.abs(g.tap.y-y)<13};
/* width of a label in stage units */
const Tw=(l,z=9)=>{X2.font=`600 ${Math.max(z,13/g.k)}px Barlow,sans-serif`;return X2.measureText(l).width};
const ez=x=>{x=clamp(x);return x*x*(3-2*x)};
/* gear outline */
const Gear=(x,y,r,n,a,c,s)=>{const p=[];for(let i=0;i<n;i++)for(const[q,k]of[[-.28,.92],[-.17,1.08],[.17,1.08],[.28,.92]]){const b=a+(i+q)/n*TAU;p.push([x+r*k*Math.cos(b),y+r*k*Math.sin(b)])}Pl(p,s||g.i,1.2,1,c);Ci(x,y,r*.18,g.f,s||g.i,1)};

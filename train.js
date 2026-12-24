'use strict';
/* The Train button: a menu of small self-improvement tools. To add one, push {id, name, say, icon, stat, open} onto TOOLS.
   Records live in inside-things-train, one list for each tool: {react:[{t:when it finished, v:[five times in ms]}]} */
{
const $=i=>document.getElementById(i),D=$('td'),B=$('tb'),KEY='inside-things-train',S=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})(),keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,ms=v=>Math.round(v)+' ms',day=t=>new Date(t).toLocaleDateString('en-AU',{day:'numeric',month:'short'}),clock=t=>new Date(t).toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'});
let leave=null;/* what to tidy up when the current screen goes */
const page=(title,html)=>{leave?.();leave=null;D.classList.remove('trial');$('tt').textContent=title;B.innerHTML=html;D.scrollTop=0};

/* ---------- the menu ---------- */
const TOOLS=[{id:'react',name:'Reaction time',say:'Tap the moment the screen lights up. Five tries a go.',icon:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',stat:()=>R.length?`Best average ${ms(Math.min(...R.map(avg)))}`:'Not tried yet',open:()=>react()}];
function menu(){page('Train',`<p class="soft">Small tools for getting better at things, a little at a time.</p><div class="ts">${TOOLS.map(t=>`<button data-id="${t.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg><span><b>${t.name}</b>${t.say}<small>${t.stat()}</small></span></button>`).join('')}</div>`);
 B.querySelectorAll('.ts button').forEach(b=>b.onclick=()=>TOOLS.find(t=>t.id==b.dataset.id).open())}

/* ---------- reaction time ---------- */
const N=5,FAST=100,SLOW=2000,R=S.react=(Array.isArray(S.react)?S.react:[]).filter(r=>r&&r.t&&r.v?.length==N);
const avg=r=>mean(r.v),top=r=>Math.min(...r.v);let by='avg';const score=r=>by=='avg'?avg(r):top(r);
/* now: the session just finished, if there is one */
function react(now){
 const old=now?R.slice(0,-1):R,use=old.slice(-5),k=now&&use.length?Math.round(mean(use.map(avg)))-Math.round(avg(now)):0;
 const says=!now?'':!use.length?'That’s your first one saved. Do a few more and you’ll see a trend.':avg(now)<Math.min(...old.map(avg))?'Your best average yet.':!k?'Right on your recent average.':`${Math.abs(k)} ms ${k>0?'faster':'slower'} than your recent average.`;
 const third=Math.min(5,Math.floor(R.length/2)),gain=third>=3?Math.round(mean(R.slice(0,third).map(avg))-mean(R.slice(-third).map(avg))):null;
 page('Reaction time',`<button class="bk">All tools</button>${now?`<div class="now"><h3>${ms(avg(now))}</h3><p>average of ${N} tries. ${says}</p><ol>${now.v.map(v=>`<li${v==top(now)?' class="b"':''}>${v}${v==top(now)?'<small>fastest</small>':''}</li>`).join('')}</ol></div>`
 :`<p>The screen goes dark, then lights up yellow after a random wait. Tap as fast as you can. You get ${N} tries, and your times are saved.</p>`}
 <button class="big" id="tgo">${now?'Go again':'Start'}</button>
 ${R.length?`<dl><div><dt>Fastest tap</dt><dd>${ms(Math.min(...R.map(top)))}</dd></div><div><dt>Best average</dt><dd>${ms(Math.min(...R.map(avg)))}</dd></div><div><dt>Sessions</dt><dd>${R.length}</dd></div></dl>
 <h3>Your progress</h3>${gain==null?'':`<p>Your last ${third} sessions averaged ${gain?`${Math.abs(gain)} ms ${gain>0?'faster':'slower'} than`:'the same as'} your first ${third}.</p>`}<div class="md"><button data-by="avg">Average of ${N}</button><button data-by="top">Fastest of ${N}</button></div><div id="tch"></div><p class="soft" id="tsel" aria-live="polite"></p>
 <details><summary>Every session</summary><ul>${[...R].reverse().slice(0,200).map(r=>`<li><span>${day(r.t)}, ${clock(r.t)}<small>${r.v.join(', ')}</small></span><b>${ms(avg(r))}</b></li>`).join('')}</ul></details>`:''}
 <p class="soft">Most people land somewhere between 200 and 300 ms. Your phone adds a small delay of its own, so compare with yourself, not with other people.</p>`);
 B.querySelector('.bk').onclick=menu;$('tgo').onclick=test;if(!R.length)return;
 const show=()=>{B.querySelectorAll('[data-by]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.by==by));chart()};B.querySelectorAll('[data-by]').forEach(b=>b.onclick=()=>{by=b.dataset.by;show()});show();addEventListener('resize',chart);leave=()=>removeEventListener('resize',chart)}

/* the last 30 sessions, oldest on the left. Touch or drag to read one */
function chart(){const el=$('tch'),W=el.clientWidth,H=190,L=R.slice(-30),V=L.map(score),l=38,r=16,t=14,b=26;if(!W)return;
 const lo0=Math.min(...V),hi0=Math.max(...V),st=[10,20,50,100,200,500,1000].find(s=>(hi0-lo0+10)/s<=4)||1000;let lo=Math.floor((lo0-4)/st)*st,hi=Math.ceil((hi0+4)/st)*st;
 const X=i=>L.length<2?(l+W-r)/2:l+8+i*(W-l-r-8)/(L.length-1),Y=v=>t+(hi-v)/(hi-lo)*(H-t-b),ys=[];for(let v=lo;v<=hi;v+=st)ys.push(v);
 el.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="${by=='avg'?'Average':'Fastest'} time for your last ${L.length} sessions, from ${ms(V[0])} to ${ms(V.at(-1))}">${ys.map(v=>`<path class="g" d="M${l} ${Y(v)}H${W}"/><text x="${l-6}" y="${Y(v)+4.5}" text-anchor="end">${v}</text>`).join('')}<path class="ln" d="${V.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('')}"/>${L.length<13?V.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4"/>`).join(''):''}<circle id="tdot" r="7"/>${L.length>1?`<text x="${l}" y="${H-6}">${day(L[0].t)}</text><text x="${W-2}" y="${H-6}" text-anchor="end">${day(L.at(-1).t)}</text>`:''}</svg>`;
 const pick=i=>{const d=$('tdot');d.setAttribute('cx',X(i));d.setAttribute('cy',Y(V[i]));$('tsel').textContent=`${day(L[i].t)}, ${clock(L[i].t)}: ${ms(V[i])}. Lower is faster.`};pick(L.length-1);
 el.onpointerdown=el.onpointermove=e=>{const x=e.clientX-el.getBoundingClientRect().left;let n=0;L.forEach((_,i)=>{if(Math.abs(X(i)-x)<Math.abs(X(n)-x))n=i});pick(n)}}

/* one session. Times run from the frame that lights up to the moment the finger lands, not to when it lifts */
function test(){page('Reaction time','<button id="pad" aria-live="assertive"></button>');D.classList.add('trial');
 const P=$('pad'),got=[];let st='',t0=0,timer=0,raf=0,used=false,shown=0;
 const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf)},put=(s,big,small)=>{st=s;P.className=s;shown=performance.now();P.innerHTML=`<small>${got.length<N||s=='done'?`Try ${Math.min(N,got.length+(s=='done'?0:1))} of ${N}`:''}</small><b>${big}</b><span>${small}</span>`};
 const wait=()=>{stop();put('wait','Wait','Tap when it turns yellow');timer=setTimeout(()=>{raf=requestAnimationFrame(()=>{put('go','Tap','');t0=performance.now();timer=setTimeout(()=>put('miss','Missed it','No tap came. Tap to try that one again.'),SLOW)})},1500+Math.random()*3000)};
 /* true if this tap was part of the test, so the click that follows it is ignored */
 const land=e=>{if(st!='wait'&&st!='go')return false;const n=performance.now(),at=Math.abs(n-e.timeStamp)<1000?e.timeStamp:n,v=Math.round(at-t0),go=st=='go';stop();
  if(!go||v<FAST)put('miss','Too soon',go?'That was a guess, so it doesn’t count. Tap to try again.':'It hadn’t turned yellow yet. Tap to try again.');else{got.push(v);put('done',ms(v),got.length<N?'Tap for the next one':'Tap to see how you went')}return true};
 P.onpointerdown=e=>{if(e.isPrimary&&!e.button)used=land(e)};P.onkeydown=e=>{if(e.key!=' '&&e.key!='Enter')return;if(e.repeat)return e.preventDefault();used=land(e)};
 P.onclick=()=>{if(used){used=false;return}if(st=='wait'||st=='go'||performance.now()-shown<250)return;if(got.length<N)return wait();const s={t:Date.now(),v:got};R.push(s);keep();react(s)};
 /* leaving the app mid-try would ruin the time */
 const away=()=>{if(document.hidden&&(st=='wait'||st=='go')){stop();put('miss','Paused','Tap to try that one again.')}};document.addEventListener('visibilitychange',away);
 leave=()=>{stop();document.removeEventListener('visibilitychange',away)};wait();P.focus({preventScroll:true})}

$('trn').onclick=()=>{menu();D.showModal();D.scrollTop=0};$('tx').onclick=()=>D.close();D.addEventListener('close',()=>{leave?.();leave=null;B.innerHTML=''});
}

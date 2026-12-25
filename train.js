'use strict';
/* The Train button: a menu of small self-improvement tools. To add one, push an entry onto TOOLS (see the note there).
   Records live in inside-things-train, one list for each tool, oldest first. t is when the session finished:
   react {t, v:[five times in ms]}   num and pat {t, n: longest right}   sum {t, n: right, x: wrong}   read {t, w: words, ms, ok: right out of 4, ids: topics read}
   Any of them can also have g, a list of tag ids from TAGS. No g means a regular session. Guest scores are never written here.
   Colour never carries the meaning by itself: right and wrong always come with a tick, a cross or words, and lit and unlit differ a lot in brightness. */
{
const $=i=>document.getElementById(i),D=$('td'),B=$('tb'),KEY='inside-things-train',S=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})(),keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},pl=(n,w)=>`${n} ${w}${n==1?'':'s'}`,one=v=>Math.round(v*10)/10;
const day=t=>new Date(t).toLocaleDateString('en-AU',{day:'numeric',month:'short'}),clock=t=>new Date(t).toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'}),TICK='<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="Right"><path d="M4 13l5 5L20 6"/></svg>',CROSS='<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="Wrong"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* ---------- screens ---------- */
let bye=[];/* what to tidy up when the current screen goes: timers and listeners */
const clear=()=>{bye.forEach(f=>f());bye=[]},page=(title,html,trial)=>{clear();D.classList.toggle('trial',!!trial);$('tt').textContent=title;B.innerHTML=html;D.scrollTop=0};
const on=(el,ev,f)=>{el.addEventListener(ev,f);bye.push(()=>el.removeEventListener(ev,f))},after=(ms,f)=>{const i=setTimeout(f,ms);bye.push(()=>clearTimeout(i));return i};
/* a stopwatch that stands still while the app is in the background */
const watch=()=>{let from=performance.now(),had=0,run=!document.hidden;on(document,'visibilitychange',()=>{const n=performance.now();if(document.hidden){if(run)had+=n-from;run=false}else if(!run){from=n;run=true}});return()=>had+(run?performance.now()-from:0)};
/* Acts when the finger lands, which feels quicker than a click. A click with no pointer behind it is a keyboard or screen reader */
const press=(el,sel,f)=>{el.addEventListener('pointerdown',e=>{const b=e.target.closest(sel);if(b&&!e.button)f(b)});el.addEventListener('click',e=>{const b=e.target.closest(sel);if(b&&!e.detail)f(b)})};
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const PAD=`<div class="np">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button data-n="0" class="z">0</button><button data-n="x" aria-label="Delete">⌫</button></div>`;
const numpad=f=>{press(B.querySelector('.np'),'[data-n]',b=>f(b.dataset.n));on(D,'keydown',e=>{const k=e.key=='Backspace'?'x':/^\d$/.test(e.key)?e.key:'';if(k&&!e.repeat){e.preventDefault();f(k)}})};

/* ---------- the menu ----------
   metrics: what can be charted. f reads it from a record, fmt writes it out, cmp puts a difference into words, low means lower is better
   stats: three boxes. row: the small print for one session. go: starts a session, which calls save(id, record) as soon as it's over, then home(tool, record) */
const FAST=100/* a reaction quicker than this is most likely a guess, so the player is asked */,ms=v=>Math.round(v)+' ms',fastest=r=>Math.min(...r.v),wpm=r=>r.w/r.ms*6e4,best=(f,L)=>Math.max(...L.map(f)),usual=(f,L)=>mean(L.slice(-5).map(f));
const span=(w)=>[{name:'Longest',f:r=>r.n,fmt:v=>pl(one(v),w),cmp:(d,up)=>`${pl(d,w)} ${up?'longer':'shorter'} than`}];
const TOOLS=[
{id:'react',name:'Reaction time',say:'Tap the moment the screen lights up.',icon:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',valid:r=>r.v?.length==5,
 how:'The screen goes dark, then lights up after a random wait. Tap as fast as you can. You get 5 tries.',note:'Most people land somewhere between 200 and 300 ms. Your phone adds a small delay of its own, so compare with yourself, not with other people.',
 metrics:[{name:'Average of 5',f:r=>mean(r.v),fmt:ms,cmp:(d,up)=>`${Math.round(d)} ms ${up?'faster':'slower'} than`,low:1,dp:0},{name:'Fastest of 5',f:fastest,fmt:ms,low:1}],stats:L=>[['Fastest tap',ms(Math.min(...L.map(fastest)))],['Best average',ms(Math.min(...L.map(r=>mean(r.v))))]],row:r=>r.v.join(', ')+(fastest(r)<FAST?` · ${pl(r.v.filter(v=>v<FAST).length,'tap')} under ${FAST} ms`:''),under:'average of 5 tries',
 more:r=>`<ol>${r.v.map(v=>`<li${v==fastest(r)?' class="b"':''}>${v}${v<FAST?`<small>under ${FAST}</small>`:v==fastest(r)?'<small>fastest</small>':''}</li>`).join('')}</ol>`,go:()=>react()},
{id:'num',name:'Number memory',say:'Remember a longer and longer number.',icon:'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16"/>',valid:r=>r.n>=0,
 how:'A number shows for a few seconds, then goes. Type it back. Each time you get it right, the next one is a digit longer. Two misses at the same length and it’s over.',note:'About seven digits is usual for an adult. Saying it in chunks, like a phone number, gets most people further.',
 metrics:span('digit'),stats:L=>[['Longest',pl(best(r=>r.n,L),'digit')],['Last 5 average',one(usual(r=>r.n,L))]],row:()=>'',under:'your longest that time',go:()=>num()},
{id:'pat',name:'Pattern memory',say:'Watch the tiles, then tap them back in order.',icon:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',valid:r=>r.n>=0,
 how:'Tiles light up one after another. Tap them back in the same order. Each time you get it right, the next pattern is one longer. Two misses at the same length and it’s over.',note:'On a similar test with blocks, about five is usual for an adult.',
 metrics:span('tile'),stats:L=>[['Longest',pl(best(r=>r.n,L),'tile')],['Last 5 average',one(usual(r=>r.n,L))]],row:()=>'',under:'your longest that time',go:()=>pat()},
{id:'sum',name:'Mental maths',say:'As many sums as you can in 60 seconds.',icon:'<path d="M7 4v8M3 8h8M14 8h7M4 15l6 6M10 15l-6 6M14 18h7M17.500 14.500v.1M17.500 21.500v.1"/>',valid:r=>r.n>=0,
 how:'One sum at a time for 60 seconds. Get it right and the next one comes straight up. Get it wrong and you can type again right away. They get harder as you go.',note:'Every sprint gets harder at the same points, so your scores are fair to compare.',
 metrics:[{name:'Right',f:r=>r.n,fmt:v=>`${one(v)} right`,cmp:(d,up)=>`${d} ${up?'more':'fewer'} right than`}],stats:L=>[['Best',best(r=>r.n,L)+' right'],['Last 5 average',one(usual(r=>r.n,L))]],row:r=>pl(r.x||0,'wrong answer'),under:'in 60 seconds',
 more:(r,x)=>`<p>${r.x?pl(r.x,'wrong answer')+' along the way.':'No wrong answers.'}</p>${x?.length?`<h4>Worth another look</h4><ul class="wa">${x.slice(0,12).map(s=>{const[q,a]=s.split(' = ');return`<li>${q}<b>= ${a}</b></li>`}).join('')}</ul>`:''}`,go:()=>sum()},
{id:'read',name:'Speed reading',say:'Read against the clock, then prove it stuck.',icon:'<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',valid:r=>r.w>0&&r.ms>0,
 how:'Read two short topics at your best pace, then answer 4 questions on them. You need 3 right for the time to count, so skimming won’t help. The clock starts when you tap Start.',note:'Adults average about 240 words a minute. Going faster only helps if you still take it in.',
 metrics:[{name:'Words a minute',f:wpm,fmt:v=>`${Math.round(v)} words a minute`,cmp:(d,up)=>`${pl(Math.round(d),'word')} a minute ${up?'faster':'slower'} than`,dp:0}],stats:L=>[['Fastest',Math.round(best(wpm,L))+' a min'],['Last 5 average',Math.round(usual(wpm,L))]],row:r=>`${r.w} words in ${Math.round(r.ms/1000)} s, ${r.ok} of 4 right`,under:'',
 more:r=>`<p>${r.w} words in ${Math.round(r.ms/1000)} seconds, with ${r.ok} of 4 questions right.</p>`,go:()=>read()}];
for(const t of TOOLS)t.log=S[t.id]=(Array.isArray(S[t.id])?S[t.id]:[]).filter(r=>r&&r.t&&t.valid(r));
const tool=id=>TOOLS.find(t=>t.id==id),SEE='Tap to see how you went',
/* save runs the moment a session is over, before any "see how you went" screen, so closing there can't lose it. Then show the record with home */
save=(id,rec)=>{rec.t=used=Date.now();if(guest)guest[id].push(rec);else{if(tags.length)rec.g=[...tags];tool(id).log.push(rec);keep()}return rec};

/* ---------- tags and guest mode ----------
   tags is what the next session gets. guest holds a visitor's scores, in memory only, or null when the owner is playing.
   Both go back to normal after four quiet hours, so last night's tag or guest doesn't carry on by accident */
const TAGS=[['sleep','Low sleep'],['drink','Alcohol'],['caf','Caffeine'],['ill','Unwell'],['gym','After exercise'],['stress','Stressed']],tagName=g=>TAGS.find(t=>t[0]==g)?.[1]||g,tagText=r=>r.g?.length?r.g.map(tagName).join(', '):'Regular';
let tags=[],guest=null,view='all',used=Date.now();const logOf=T=>guest?guest[T.id]:T.log,setGuest=v=>{guest=v?Object.fromEntries(TOOLS.map(t=>[t.id,[]])):null;view='all'},fresh=()=>{if(Date.now()-used>4*36e5){tags=[];setGuest(false)}used=Date.now()};
const has=(r,v)=>v=='all'||(v=='reg'?!r.g?.length:!!r.g?.includes(v)),chips=(L,on,k)=>`<div class="tg">${L.map(([v,n])=>`<button data-${k}="${v}" aria-pressed="${on(v)}">${n}</button>`).join('')}</div>`;
const tagChips=G=>chips([['reg','Regular'],...TAGS],v=>v=='reg'?!G.length:G.includes(v),'tag'),flip=(G,v)=>v=='reg'?[]:G.includes(v)?G.filter(x=>x!=v):TAGS.map(t=>t[0]).filter(x=>x==v||G.includes(x)),setTags=(r,G)=>{if(G.length)r.g=G;else delete r.g;keep()};
const banner=()=>guest?'<div class="gu"><p><b>Guest mode.</b> Scores here aren’t saved.</p><button data-off>Turn off</button></div>':'',unguest=f=>{const b=B.querySelector('[data-off]');if(b)b.onclick=()=>{setGuest(false);f()}};
function menu(){page('Train',`<div class="md"><button data-who="me" aria-pressed="${!guest}">Me</button><button data-who="g" aria-pressed="${!!guest}">Guest</button></div><p class="soft">${guest?'Guest mode. Have a go, nothing gets saved. Guest scores disappear when you switch back.':'Small tools for getting better at things, a little at a time.'}</p><div class="ts">${TOOLS.map(t=>`<button data-id="${t.id}"><i><svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg></i><span><b>${t.name}</b>${t.say}</span>${logOf(t).length?(([l,v])=>`<em><small>${l}</small> ${v}</em>`)(t.stats(logOf(t))[0]):'<em class="no"><small>Not tried yet</small></em>'}</button>`).join('')}</div>${guest?'':'<button class="bk" id="tsc">Manage scores</button>'}`);B.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{const g=b.dataset.who=='g';if(g!=!!guest){setGuest(g);menu()}});if(!guest)$('tsc').onclick=()=>scores();
 B.querySelectorAll('.ts button').forEach(b=>b.onclick=()=>home(tool(b.dataset.id)))}

/* ---------- a tool's own page: start, scores and progress. now is the session just finished, if there is one ---------- */
function home(T,now,x){let m=T.metrics[0];const A=logOf(T),M=m,val=M.f,rd=v=>M.dp===0?Math.round(v):one(v),better=(a,b)=>M.low?a<b:a>b,again=()=>{const y=D.scrollTop;home(T,now,x);D.scrollTop=y},vs=(a,b)=>{const d=rd(a)-rd(b),k=rd(Math.abs(d));return k?M.cmp(k,better(a,b)):''},cap=s=>s.replace(/^./,c=>c.toUpperCase());
 const used=TAGS.filter(t=>A.some(r=>has(r,t[0])));if(!A.some(r=>has(r,view))||now&&!has(now,view))view='all';const L=A.filter(r=>has(r,view));
 /* a new score is held up against recent regular ones, so an off day shows and doesn't drag the yardstick down */
 const old=A.filter(r=>r!=now),reg=old.filter(r=>has(r,'reg')),base=reg.length?reg:old,yard=used.length&&reg.length?'recent regular average':'recent average';
 const says=!now?'':!old.length?`That’s ${guest?'your first go':'your first one saved'}. Do a few more and you’ll see a trend.`:old.every(r=>better(val(now),val(r)))?'Your best yet.':cap(vs(val(now),usual(val,base))||'right on')+` your ${yard}.`;
 const e=Math.min(5,Math.floor(L.length/2)),of=view=='all'?'':view=='reg'?' regular':` ‘${tagName(view)}’`,rm=mean((A.some(r=>has(r,'reg'))?A.filter(r=>has(r,'reg')):[{}]).map(r=>r.t?val(r):0));
 const groups=[['reg','Regular'],...used].map(([v,n])=>[v,n,A.filter(r=>has(r,v))]).filter(g=>g[2].length);
 page(T.name,`<button class="bk">All tools</button>${banner()}${now?`<div class="now"><h3>${M.fmt(val(now))}</h3><p>${T.under?`${cap(T.under)}. `:''}${says}</p>${T.more?.(now,x)||''}</div>`:`<p>${T.how}</p>`}
 ${guest?(T.log.length?`<p>Score to beat: <b>${M.fmt((M.low?Math.min:Math.max)(...T.log.map(val)))}</b></p>`:'')+(now?'<button class="bk" id="tmine">That was me, save it to my scores</button>':''):`<div><p class="soft">${now?'Tag that session':'Tag this session'}</p>${tagChips(now?now.g||[]:tags)}</div>`}
 <button class="big" id="tgo">${now?'Go again':'Start'}</button>
 ${A.length?`${used.length?`<div><p class="soft">Show</p>${chips([['all','Everything'],...groups],v=>v==view,'view')}</div>`:''}<dl>${[...T.stats(L),['Sessions',L.length]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 <h3>${guest?'This visit':'Your progress'}</h3>${e<3?'':`<p>Your last ${e}${of} sessions averaged ${vs(usualOf(L.slice(-e),val),usualOf(L.slice(0,e),val))||'the same as'} your first ${e}.</p>`}${T.metrics.length>1?`<div class="md">${T.metrics.map((q,i)=>`<button data-by="${i}">${q.name}</button>`).join('')}</div>`:''}<div id="tch"></div><p class="soft" id="tsel" aria-live="polite"></p>
 ${used.length&&groups.length>1?`<h3>By tag</h3><ul>${groups.map(([v,n,G])=>`<li><span>${n}<small>${pl(G.length,'session')}${v!='reg'&&groups[0][0]=='reg'?`, ${vs(usualOf(G,val),rm)||'the same as'} regular`:''}</small></span><b>${M.fmt(usualOf(G,val))}</b></li>`).join('')}</ul><p class="soft">Averages. A few sessions can be a fluke, so give each tag a handful.</p>`:''}
 <details><summary>Every session</summary><ul>${[...L].reverse().slice(0,200).map(r=>`<li><span>${line(T,r)}</span><b>${M.fmt(val(r))}</b></li>`).join('')}</ul></details>${guest?'':'<button class="bk" id="tsc">Manage scores</button>'}`:''}
 <p class="soft">${T.note}</p>`);
 B.querySelector('.bk').onclick=menu;$('tgo').onclick=T.go;unguest(()=>home(T));
 B.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>{tags=flip(now?now.g||[]:tags,b.dataset.tag);if(now)setTags(now,tags);again()});B.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;again()});
 if($('tsc'))$('tsc').onclick=()=>scores(T.id);if($('tmine'))$('tmine').onclick=()=>{setGuest(false);T.log.push(now);keep();home(T,now,x)};if(!L.length)return;
 const show=()=>{B.querySelectorAll('[data-by]').forEach(b=>b.setAttribute('aria-pressed',T.metrics[b.dataset.by]==m));chart(L.slice(-30),m)};B.querySelectorAll('[data-by]').forEach(b=>b.onclick=()=>{m=T.metrics[b.dataset.by];show()});show();on(window,'resize',show)}
const usualOf=(L,f)=>mean(L.map(f)),line=(T,r)=>`${day(r.t)}, ${clock(r.t)}<small>${[tagText(r),T.row(r)].filter(Boolean).join(' · ')}</small>`;

/* ---------- the score manager: look through saved scores, change their tags, or take some out ---------- */
function scores(id,open,gone,lim=50){const T=tool(id)||TOOLS.find(t=>t.log.length)||TOOLS[0],M=T.metrics[0],L=T.log,go=(o,g,l=lim)=>{const y=D.scrollTop;scores(T.id,o,g,l);D.scrollTop=y};
 page('Manage scores',`<button class="bk">Back</button><p>Change the tags on a score, or remove one that shouldn’t count.</p>${chips(TOOLS.map(t=>[t.id,`${t.name} (${t.log.length})`]),v=>v==T.id,'tool')}${gone?`<div class="gu" role="status"><p>Removed ${M.fmt(M.f(gone.r))}.</p><button data-undo>Undo</button></div>`:''}
 ${L.length?`<ul class="sc">${L.map((r,i)=>[r,i]).reverse().slice(0,lim).map(([r,i])=>`<li><span><b>${M.fmt(M.f(r))}</b><br>${line(T,r)}</span><button data-e="${i}" aria-expanded="${r==open}">Tags</button><button data-x="${i}">Remove</button>${r==open?tagChips(r.g||[]):''}</li>`).join('')}</ul>${L.length>lim?'<button class="bk" data-more>Show more</button>':''}`:'<p class="soft">No saved scores here yet.</p>'}`);
 B.querySelector('.bk').onclick=()=>id?home(T):menu();const all=(q,f)=>B.querySelectorAll(q).forEach(b=>b.onclick=()=>f(b.dataset));
 all('[data-tool]',d=>scores(d.tool));all('[data-e]',d=>go(L[d.e]==open?null:L[d.e],gone));all('[data-x]',d=>{const i=+d.x,[r]=L.splice(i,1);keep();go(null,{r,i})});all('[data-tag]',d=>{setTags(open,flip(open.g||[],d.tag));go(open,gone)});
 all('[data-undo]',()=>{L.splice(gone.i,0,gone.r);keep();go(null)});all('[data-more]',()=>go(open,gone,lim+100))}

/* the last 30 sessions, oldest on the left. Touch or drag to read one */
function chart(L,m){const el=$('tch'),W=el.clientWidth,H=190,V=L.map(m.f),l=38,r=16,t=14,b=26;if(!W)return;
 const a=Math.min(...V),z=Math.max(...V),st=[1,2,5,10,20,50,100,200,500,1000].find(s=>(z-a+s*.8)/s<=4.5)||1000,pad=st*.4,lo=Math.max(0,Math.floor((a-pad)/st)*st),hi=Math.ceil((z+pad)/st)*st;
 const X=i=>L.length<2?(l+W-r)/2:l+8+i*(W-l-r-8)/(L.length-1),Y=v=>t+(hi-v)/(hi-lo)*(H-t-b),ys=[];for(let v=lo;v<=hi;v+=st)ys.push(v);
 el.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="Your last ${pl(L.length,'session')}, from ${m.fmt(V[0])} to ${m.fmt(V.at(-1))}">${ys.map(v=>`<path class="g" d="M${l} ${Y(v)}H${W}"/><text x="${l-6}" y="${Y(v)+4.5}" text-anchor="end">${v}</text>`).join('')}<path class="ln" d="${V.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('')}"/>${L.length<13?V.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4"/>`).join(''):''}<circle id="tdot" r="7"/>${L.length>1?`<text x="${l}" y="${H-6}">${day(L[0].t)}</text><text x="${W-2}" y="${H-6}" text-anchor="end">${day(L.at(-1).t)}</text>`:''}</svg>`;
 const pick=i=>{const d=$('tdot');d.setAttribute('cx',X(i));d.setAttribute('cy',Y(V[i]));$('tsel').textContent=`${day(L[i].t)}, ${clock(L[i].t)}: ${m.fmt(V[i])}. ${m.low?'Lower is faster.':'Higher is better.'}`};pick(L.length-1);
 el.onpointerdown=el.onpointermove=e=>{const x=e.clientX-el.getBoundingClientRect().left;let n=0;L.forEach((_,i)=>{if(Math.abs(X(i)-x)<Math.abs(X(n)-x))n=i});pick(n)}}

/* ---------- reaction time ----------
   Times run from the frame that lights up to the moment the finger lands, not to when it lifts */
function react(){const N=5,SLOW=2000;page('Reaction time','<button id="pad" aria-live="assertive"></button><div class="pk" hidden><button data-k="y">Count it</button><button data-k="n">It was a guess</button></div>',1);
 const P=$('pad'),K=B.querySelector('.pk'),got=[];let rec=null,quick=0,st='',t0=0,timer=0,raf=0,used=false,shown=0;
 const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf)},put=(s,big,small)=>{st=s;P.className=s;K.hidden=s!='ask';shown=performance.now();P.innerHTML=`<small>Try ${Math.min(N,got.length+(s=='done'?0:1))} of ${N}</small>${s=='miss'?CROSS:''}<b>${big}</b><span>${small}</span>`};
 const wait=()=>{stop();put('wait','Wait','Tap when it lights up');timer=setTimeout(()=>{raf=requestAnimationFrame(()=>{put('go','Tap','');t0=performance.now();timer=setTimeout(()=>put('miss','Missed it','No tap came. Tap to try that one again.'),SLOW)})},1500+Math.random()*3000)};
 const count=v=>{got.push(v);if(got.length==N)rec=save('react',{v:got});put('done',ms(v),got.length<N?'Tap for the next one':guest?SEE:'Saved. '+SEE)};
 /* true if this tap was part of the test, so the click that follows it is ignored */
 const land=e=>{if(st!='wait'&&st!='go')return false;const n=performance.now(),at=Math.abs(n-e.timeStamp)<1000?e.timeStamp:n,v=Math.round(at-t0),go=st=='go';stop();
  if(!go||v<=0)put('miss','Too soon','It hadn’t lit up yet. Tap to try again.');else if(v<FAST){quick=v;put('ask',ms(v),'That’s faster than most people can react. Was it a real reaction?')}else count(v);return true};
 K.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(st!='ask'||performance.now()-shown<250)return;P.focus({preventScroll:true});if(b.dataset.k=='y')count(quick);else wait()});
 P.onpointerdown=e=>{if(e.isPrimary&&!e.button)used=land(e)};P.onkeydown=e=>{if(e.key!=' '&&e.key!='Enter')return;if(e.repeat)return e.preventDefault();used=land(e)};
 P.onclick=()=>{if(used){used=false;return}if(st=='wait'||st=='go'||st=='ask'||performance.now()-shown<250)return;if(!rec)return wait();home(tool('react'),rec)};
 /* leaving the app mid-try would ruin the time */
 on(document,'visibilitychange',()=>{if(document.hidden&&(st=='wait'||st=='go')){stop();put('miss','Paused','Tap to try that one again.')}});
 bye.push(stop);wait();P.focus({preventScroll:true})}

/* ---------- the two memory games ----------
   Both go up by one each time, starting at 3, and stop after two misses at the same length. round(n) sets one up */
function ladder(id,round){let n=3,miss=0,top=0;const next=()=>round(n);
 return{next,right(){top=n;n++;miss=0;after(750,next)},wrong(){miss++;const rec=miss<2?null:save(id,{n:top}),b=$('mgo');b.hidden=false;b.textContent=miss<2?'Try another this long':'See how you went';b.onclick=()=>rec?home(tool(id),rec):next()}}}
function num(){page('Number memory',`<div class="ar"><small id="mh"></small><div id="mn" aria-live="assertive"></div><p id="mp"></p><button class="big" id="mgo" hidden></button></div>${PAD}`,1);
 const N=$('mn'),NP=B.querySelector('.np');let num='',typed='',st='';
 const fit=n=>{N.style.fontSize=Math.max(24,Math.min(76,Math.floor((Math.min(innerWidth,640)-40)/n/.64)))+'px'},cells=(s,f=()=>'')=>[...s].map((c,i)=>`<i class="${f(c,i)}">${c}</i>`).join('');
 const draw=()=>N.innerHTML=cells(typed.padEnd(num.length,'·'),(c,i)=>i<typed.length?'':'em');
 const G=ladder('num',n=>{st='show';typed='';num='';while(num.length<n){const d=String(rnd(10));if(d!=num.at(-1))num+=d}$('mgo').hidden=true;NP.classList.add('off');$('mh').textContent=pl(n,'digit');$('mp').textContent='Remember this';fit(n);N.innerHTML=cells(num);const mine=num;after(800+500*n,()=>{if(st!='show'||num!=mine)return;st='type';NP.classList.remove('off');$('mp').textContent='Now type it';draw()})});
 numpad(k=>{if(st!='type')return;typed=k=='x'?typed.slice(0,-1):typed+k;draw();if(typed.length<num.length)return;st='end';NP.classList.add('off');
  if(typed==num){$('mp').innerHTML=TICK+'Right';G.right()}else{$('mp').innerHTML=`${CROSS}Not quite. You typed ${typed}.`;$('mh').textContent='It was';N.innerHTML=cells(num,(c,i)=>c==typed[i]?'':'no');shake(N);G.wrong()}});
 on(document,'visibilitychange',()=>{if(!document.hidden&&st=='show')G.next()});G.next()}
function pat(){page('Pattern memory',`<div class="ar"><small id="mh"></small><p id="mp" aria-live="assertive"></p><div class="gd">${[0,1,2,3,4,5,6,7,8].map(i=>`<button data-i="${i}" aria-label="Tile ${i+1}"></button>`).join('')}</div><button class="big" id="mgo" hidden></button></div>`,1);
 const E=[...B.querySelectorAll('.gd button')],flash=(i,t)=>{E[i].classList.add('on');after(t,()=>E[i]?.classList.remove('on'))};let seq=[],at=0,st='',turn=0;
 const G=ladder('pat',n=>{const me=++turn;st='show';at=0;seq=[];E.forEach(e=>{e.className='';e.innerHTML=''});$('mgo').hidden=true;while(seq.length<n){const i=rnd(9);if(i!=seq.at(-1)&&(seq.length>8||!seq.includes(i)))seq.push(i)}
  $('mh').textContent=pl(n,'tile');$('mp').textContent='Watch';seq.forEach((i,k)=>after(700+k*650,()=>{if(me==turn)flash(i,430)}));after(700+n*650,()=>{if(me==turn){st='tap';$('mp').textContent='Your turn'}})});
 press(B.querySelector('.gd'),'button',b=>{if(st!='tap')return;const i=+b.dataset.i;if(i==seq[at]){flash(i,160);at++;$('mp').textContent=`${at} of ${seq.length}`;if(at==seq.length){st='end';$('mp').innerHTML=TICK+'Right';G.right()}return}
  st='end';E.forEach(e=>e.className='');seq.forEach((j,k)=>{E[j].classList.add('was');E[j].innerHTML+=`${E[j].innerHTML?', ':''}${k+1}`});b.classList.add('no');b.innerHTML=CROSS+(seq.includes(i)?`<small>${b.innerHTML}</small>`:'');shake(b);$('mp').innerHTML='Not that one. Here’s the order.';G.wrong()});
 on(document,'visibilitychange',()=>{if(!document.hidden&&st=='show')G.next()});G.next()}

/* ---------- mental maths ----------
   Harder every 6 right, the same way each time. An answer is judged once it has enough digits. After a wrong one the next key starts afresh, with no wait */
function sumFor(done){const l=Math.min(5,Math.floor(done/6)),r=(a,b)=>a+rnd(b-a+1),add=(a,b)=>[`${a} + ${b}`,a+b],sub=(a,b)=>[`${a+b} − ${a}`,b],mul=(a,b)=>[`${a} × ${b}`,a*b],div=(a,b)=>[`${a*b} ÷ ${a}`,b];
 const by=[[()=>add(r(2,9),r(2,9)),()=>sub(r(2,9),r(2,9)),()=>mul(r(2,5),r(2,5))],[()=>add(r(11,40),r(3,9)),()=>sub(r(3,9),r(8,30)),()=>mul(r(2,9),r(3,6)),()=>div(r(2,5),r(2,9))],[()=>add(r(12,49),r(12,49)),()=>sub(r(11,39),r(12,39)),()=>mul(r(3,9),r(4,9)),()=>div(r(3,9),r(3,9))],
 [()=>add(r(35,89),r(25,79)),()=>sub(r(25,59),r(25,59)),()=>mul(r(6,12),r(6,12)),()=>div(r(6,12),r(4,12))],[()=>add(r(120,480),r(35,95)),()=>sub(r(38,89),r(60,140)),()=>mul(r(13,25),r(3,6)),()=>div(r(3,8),r(12,20))],[()=>add(r(150,680),r(120,290)),()=>sub(r(120,280),r(120,380)),()=>mul(r(14,49),r(4,9)),()=>div(r(6,12),r(13,25))]][l];return by[rnd(by.length)]()}
function sum(){const LEN=60;page('Mental maths',`<div class="ar"><div class="tm"><b id="sl2"></b><span id="sr"></span></div><p class="br"><i></i></p><div id="sq" aria-live="polite"></div><div id="sa" aria-live="assertive"></div><p id="mp"></p></div>${PAD}`,1);
 let q=null,typed='',bad=false,ok=0,x=0,over=false;const slips=[],go=watch(),A=$('sa');
 const draw=()=>{A.className=bad?'bad':'';A.innerHTML=(bad?CROSS:'')+(typed||'&nbsp;');$('mp').textContent=bad?'Wrong. Type again.':''},ask=()=>{let n;do n=sumFor(ok);while(q&&n[0]==q[0]);q=n;typed='';bad=false;$('sq').textContent=q[0];$('sr').innerHTML=TICK+ok+' right';draw()};
 numpad(k=>{if(over)return;if(bad){typed='';bad=false}typed=k=='x'?typed.slice(0,-1):typed+k;const w=String(q[1]);if(typed==w){ok++;return ask()}if(typed.length>=w.length){bad=true;x++;const s=`${q[0]} = ${q[1]}`;if(!slips.includes(s))slips.push(s)}draw();if(bad)shake(A)});
 const tick=()=>{const left=LEN-go()/1000;if(left<=0){over=true;return home(tool('sum'),save('sum',{n:ok,x}),slips)}$('sl2').textContent=Math.ceil(left)+' s';B.querySelector('.br i').style.width=left/LEN*100+'%'},iv=setInterval(tick,100);bye.push(()=>clearInterval(iv));ask();tick()}

/* ---------- speed reading ----------
   Uses the app's own topics. A question is only asked if every main word of its answer is in the text, so it can be answered from the reading alone */
const DULL=new Set('the a an and or of to in on at by is are was were be been it its their they them that this than then as for from with no not you your so but into out up down about because would could can will has have had one more most very just only what which who how why when where did does do'.split(' '));
const roots=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!DULL.has(w)).map(w=>w.replace(/(ings|ing|ies|ied|ers|er|ed|es|s|ly|e|y)$/,'').slice(0,6));
let POOL=null;const pool=()=>POOL??=topics.filter(t=>t.cards&&t.draw&&!t.eq&&t.lv<3).map(t=>{
 /* the last line of an intro is often about the slider, which isn't here */
 const intro=t.intro.replace(/ (Slide|Set|Sweep|Move|Guess|Tap|Tilt|Go|Grow|Give|Travel|Turn|Clean|Press|Pick|Step|Blow|Dig|Whisk|Run|Switch|Slow|Listen|Notice|Compare|Try|Add water|Change|Here)\b[^.]{0,75}\.$/,''),c=[['',intro],...t.cards,['',t.use]],has=new Set(roots(c.map(p=>p[1]).join(' ')));
 return{id:t.id,name:t.name,c,w:[t.name,...c.flat()].join(' ').split(/\s+/).filter(Boolean).length,q:t.quiz.filter(q=>{const a=roots(q[1]);return a.length&&a.every(w=>has.has(w))})}}).filter(t=>t.q.length>1);
/* never read here first, then not opened in the feed, then the ones read longest ago */
function two(){const L=logOf(tool('read')),last={};L.forEach((r,i)=>r.ids?.forEach(k=>last[k]=i+1));[...tries].forEach(k=>last[k]??=L.length+1);let seen=[];try{seen=JSON.parse(localStorage.getItem('inside-things-seen'))||[]}catch{}const met=new Set(seen.map(k=>k.split(':')[0]));
 return shuf(pool()).sort((a,b)=>(last[a.id]||0)-(last[b.id]||0)||met.has(a.id)-met.has(b.id)).slice(0,2)}
const MAX=1000,tries=new Set();/* read but not counted, so they don't come straight back */
function read(){const P=two(),w=P[0].w+P[1].w;let i=0,took=0,ok=0,rec=null;const pace=()=>Math.round(w/took*6e4);P.forEach(p=>tries.add(p.id));page('Speed reading','<div id="rd"></div>');const R=$('rd'),go=watch();
 const text=()=>{const p=P[i];D.scrollTop=0;R.innerHTML=`<p class="soft">Topic ${i+1} of 2</p><h3>${p.name}</h3>${p.c.map(([h,t])=>`${h?`<h4>${h}</h4>`:''}<p>${t}</p>`).join('')}<button class="big">${i?'Done reading':'Next topic'}</button>`;R.querySelector('.big').onclick=()=>{if(!i){i=1;return text()}took=go();ask(0)}};
 const Q=P.flatMap(p=>shuf(p.q).slice(0,2).map(q=>[p,q])),ask=n=>{D.scrollTop=0;if(n==4)return end();const[p,q]=Q[n];R.innerHTML=`<p class="soft">Question ${n+1} of 4 · ${p.name}</p><h3>${q[0]}</h3>${shuf([1,2,3]).map(k=>`<button class="op" data-k="${k}">${q[k]}</button>`).join('')}<p id="mp" aria-live="polite"></p><button class="big" hidden>${n<3?'Next question':'See how you went'}</button>`;
  R.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const r=b.dataset.k=='1';if(r)ok++;if(n==3&&ok>2&&pace()<=MAX)rec=save('read',{w,ms:Math.round(took),ok,ids:P.map(p=>p.id)});R.querySelectorAll('.op').forEach(o=>{o.disabled=true;if(o.dataset.k=='1'){o.classList.add('y');o.innerHTML=TICK+o.innerHTML}});if(!r){b.classList.add('n');b.innerHTML=CROSS+b.innerHTML;shake(b)}$('mp').textContent=(r?'Yes. ':'Not quite. ')+q[4];const g=R.querySelector('.big');g.hidden=false;g.focus({preventScroll:true});g.scrollIntoView({block:'nearest'})});R.querySelector('.big').onclick=()=>ask(n+1)};
 const end=()=>{const v=pace(),fast=v>MAX;if(rec)return home(tool('read'),rec);R.innerHTML=`<h3>Not counted this time</h3><p>${fast?`That works out at ${v} words a minute, which is too fast to have read it all. Anything over ${MAX} isn’t saved.`:`You got ${ok} of 4 right, and it takes 3. You read at ${v} words a minute, so try going a little slower.`}</p><button class="big">Go again</button><button class="bk">Back to scores</button>`;R.querySelector('.big').onclick=read;R.querySelector('.bk').onclick=()=>home(tool('read'))};text()}

/* for the rest of the app. stats is saved scores only, never a guest's */
const show=f=>{fresh();if(!D.open)D.showModal();f()};
window.__train={open:id=>{const T=tool(id);show(T?()=>home(T):menu)},scores:id=>show(()=>{setGuest(false);scores(id)}),stats:()=>TOOLS.map(t=>{const s=t.log.length?t.stats(t.log)[0]:null;return{id:t.id,name:t.name,label:s?.[0]??'',best:s?String(s[1]):null,sessions:t.log.length}})};
$('trn')?.addEventListener('click',()=>window.__train.open());$('tx').onclick=()=>D.close();D.addEventListener('close',()=>{clear();D.classList.remove('trial');B.innerHTML=''});
}

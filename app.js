'use strict';
{
const $=i=>document.getElementById(i),feed=$('feed'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const seen=new Set(get('inside-things-seen',[])),score=get('inside-things-quiz',{best:{},miss:[]});
const SUB=[['','Everything'],['psychology','Psychology'],['earth','Earth'],['ai','AI'],['machines','How things work'],['chemistry','Chemistry'],['biology','Biology'],['space','Space'],['quantum','Quantum'],['relativity','Relativity'],['physics','Physics'],['maths','Maths'],['computing','Computing'],...SUBX],LV=['','Start here','Going deeper','Mind-bending'],LW=['','Well known','Going further','Off the beaten track'],lvn=m=>(m.tags[0]=='world'?LW:LV)[m.lv],name=t=>(SUB.find(s=>s[0]==t)||[0,t])[1];
const items=[...machines,...topics];
/* every topic becomes a list of cards; `key` is what gets remembered as explored */
items.forEach(m=>{m.cs=m.deck?m.deck.map((c,i)=>({h:c[0],p:c[1],key:m.id+':c'+i})):m.draw?[['The idea',m.intro],...m.cards,...(m.eq?[['The maths',m.eq[1],m.eq[0]]]:[]),['In practice',m.use]].map((c,i)=>({h:c[0],p:c[1],eq:c[2],key:m.id+':c'+i})):[{h:'How it works',p:m.intro},...m.parts.map(p=>({h:p[1],p:p[2],key:m.id+':'+p[0]})),{h:'Worth knowing',p:m.fact}];m.keys=m.cs.filter(c=>c.key).map(c=>c.key);
 /* the steps behind the equation (maths-why.js) follow it, or go before the last card if there's no equation. No key either */
 if(WHY[m.id]){const n=WHY[m.id].length,at=m.eq?m.cs.findIndex(c=>c.eq)+1:m.cs.length-1;m.cs.splice(at,0,...WHY[m.id].map(([eq,p],i)=>({h:(m.eq?'Working it out':'The maths')+(n>1?`, ${i+1} of ${n}`:''),p,eq,key:null})))}
 /* picture guide cards from guide.js go straight after the idea. No key, so adding one never changes how much counts as done */
 if(GUIDE[m.id])m.cs.splice(1,0,...GUIDE[m.id].map(([h,p,at])=>({h,p,go:typeof at=='number'?at:null,draw:typeof at=='function'?at:null})));
 /* a country's flag sits next to its capital. It has no key, so it doesn't change how much counts as done */
 if(m.tags[0]=='world'){const k=m.id.slice(5).toUpperCase(),f=FLAGT[k];m.cs.splice(3,0,{h:'The flag',p:`<span class="fc">${flagBig(k)}</span>${f.w?f.w+'. ':''}${f.t}`,flag:k})}});
const done=m=>m.keys.filter(k=>seen.has(k)).length;
/* the two marks you can put on a topic: Save, and ? for "not sure, look into this". Stored as topic id: when it was marked */
const marks=Object.assign({save:{},ask:{}},get('inside-things-marks',{})),MK=[['save','Save','<svg viewBox="0 0 24 24" aria-hidden="true"><path class="bm" d="M6 3h12v18l-6-5-6 5z"/></svg>'],['ask','Not sure, look into this','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 8.500a4.500 4.500 0 1 1 6.800 3.900c-1.500.9-2.300 1.700-2.300 3.300M12 20.500v.1"/></svg>']];
const mark=(id,k)=>{if(marks[k][id])delete marks[k][id];else marks[k][id]=Date.now();put('inside-things-marks',marks);return!!marks[k][id]};
/* a topic's section is only built when the feed first needs it, so thousands of topics cost nothing at start */
const tpl=m=>`<section id="s-${m.id}" aria-label="${m.name}" style="--f:${m.f};--i:${m.i};--a:${m.a}"><div class="head"><div class="top"><small>${name(m.tags[0])} · ${lvn(m)}<span></span></small><button class="kn"></button></div><h2>${m.name}</h2><p>${m.hook}</p></div><div class="stage"><canvas role="img" aria-label="${m.draw?'Live simulation: ':'3D model: '}${m.name}"></canvas></div><div class="panel"><div class="pull"><label for="x-${m.id}">${m.draw?m.ctl[0]:'Pull apart'} <output></output></label><input id="x-${m.id}" type="range" ${m.draw?`min="${m.ctl[1]}" max="${m.ctl[2]}" step="${!m.ctl[4]&&[m.ctl[1],m.ctl[2],m.ctl[3]].every(Number.isInteger)?1:'any'}" value="${m.ctl[3]}"`:'min="0" max="100" value="0"'}><button class="pp">${calm?'Play':'Pause'}</button></div><div class="cards" tabindex="0" aria-label="Cards">${m.cs.map(c=>`<article><h3>${c.h}</h3>${c.eq?`<p class="eq">${c.eq}</p>`:''}<p>${c.p}</p></article>`).join('')}<article><h3>Check yourself</h3><p>${m.tags[0]=='world'?'Its capital, its flag and a bit more, only if you feel like it.':'Three quick questions, only if you feel like it.'}</p><button class="big qq">Start the quiz</button><div class="ml"><button class="big more">More like this</button><button class="big less">Less like this</button></div></article></div><div class="nav"><button class="pv">Back</button><button class="qq ct"></button>${MK.map(([k,l,i])=>`<button class="mk" data-k="${k}" aria-label="${l}" aria-pressed="false">${i}</button>`).join('')}<button class="nx">Next</button></div></div></section>`;
const secs=items.map(m=>({m,e:0,te:0,sel:-1,card:0,yaw:m.yaw,pitch:m.pitch??.32,t:0,run:!calm,zoom:1,spin:1,teaser:-1,ps:new Map(),st:{},ch:true}));
function parts(s){const d=document.createElement('div');d.innerHTML=tpl(s.m);const el=d.firstChild,q=s=>el.querySelector(s);feed.append(el);Object.assign(s,{el,cv:q('canvas'),sl:q('input'),out:q('output'),cards:q('.cards'),pv:q('.pv'),nx:q('.nx'),ct:q('.nav .ct'),why:q('.head small span'),kn:q('.kn'),less:q('.less'),more:q('.more'),pp:q('.pp')})}
/* ---------- What the feed knows about you ---------- */
const mind=Object.assign({known:{},less:{},more:{},skip:{},like:{},at:{},set:{}},get('inside-things-mind',{})),keep=()=>put('inside-things-mind',mind);
const byId=id=>secs.find(s=>s.m.id==id);
const fin=m=>!!mind.known[m.id]||done(m)>=m.keys.length*.6||(score.best[m.id]??0)>=2;
/* your level in a subject, 1 to 3: where you said you start, plus what you finish. A failed quiz counts for less */
const know=t=>{let a=[0,1,1.8,2.7][mind.set[t]||1];for(const m of items){if(!m.tags.includes(t))continue;const b=score.best[m.id],k=fin(m)?1:done(m)/m.keys.length*.6;a+=k*[0,.14,.24,.4][m.lv]*(m.tags[0]==t?1:.5)*(b==null?1:b==3?1.4:b==2?1:.3)}return min(3,a)};
const before={};courses.forEach(c=>c.ids.forEach((id,i)=>i&&(before[id]??=[]).push(c.ids[i-1])));
let vis=[],active=0;
const N=s=>s.m.cs.length+1,go=(s,n)=>s.cards.scrollTo({left:max(0,min(N(s)-1,n))*s.cards.clientWidth,behavior:calm?'auto':'smooth'});
/* a guide card can move the slider for you, or swap in its own picture. Its picture has no slider, so that row fades out */
const pic=s=>window.__shut?.()?null:s.m.cs[s.card]?.draw;
function glide(s){if(!s.m.draw)return;s.el.classList.toggle('own',!!pic(s));const c=s.m.cs[s.card],k=s.card+(window.__shut?.()?'x':'');if(s.at==k)return;s.at=k;s.gf=null;s.goal=c?.go!=null&&!window.__shut?.()?c.go:null}
function upd(s){if(!s.el)return;const n=N(s);s.sel=!s.m.draw&&s.card>0&&s.card<n-2?s.card-1:-1;s.pv.disabled=!s.card;s.nx.textContent=s.card==n-1?'Next topic':'Next';const b=score.best[s.m.id];s.kn.textContent=mind.known[s.m.id]?'Marked known':'I know this';s.kn.hidden=!mind.known[s.m.id]&&fin(s.m);s.less.textContent=mind.less[s.m.id]?'Got it, fewer of these':'Less like this';s.more.textContent=mind.more[s.m.id]?'Got it, more of these':'More like this';s.ct.textContent=`${s.card+1} of ${n} · Quiz`+(b!=null?` ${b}/3`:'');
 for(const b of s.el.querySelectorAll('.mk'))b.setAttribute('aria-pressed',!!marks[b.dataset.k][s.m.id]);
 glide(s);clearTimeout(s.dw);const k=s.m.cs[s.card]?.key,fk=s.m.cs[s.card]?.flag;if(fk)s.dw=setTimeout(()=>{if(vis[active]==s&&!window.__shut?.())window.__caps?.meet(fk,'flag')},900);if(k&&!seen.has(k))s.dw=setTimeout(()=>{if(vis[active]==s&&!window.__shut?.()){seen.add(k);put('inside-things-seen',[...seen]);if(fin(s.m)&&!mind.at[s.m.id]){mind.at[s.m.id]=Date.now();keep()}}},900)}
const val=s=>{if(s.m.draw){const f=s.m.ctl[4];s.out.textContent=f?f(+s.sl.value):(x=>x>=10||x%1<.005?Math.round(x):x.toFixed(1))(+s.sl.value)}};
const show=(i,b='auto')=>vis[i]?.el.scrollIntoView({behavior:calm?'auto':b});
function need(s){if(s.el)return;parts(s);upd(s);val(s);
 s.cards.addEventListener('scroll',()=>{const c=Math.round(s.cards.scrollLeft/s.cards.clientWidth);if(c!=s.card){s.card=c;upd(s)}},{passive:true});
 s.pv.onclick=()=>go(s,s.card-1);s.nx.onclick=()=>s.card==N(s)-1?after(s):go(s,s.card+1);
 s.kn.onclick=()=>{const k=mind.known;if(k[s.m.id])delete k[s.m.id];else k[s.m.id]=1;keep();upd(s);if(k[s.m.id])after(s)};
 /* More and Less are opposites, so choosing one takes back the other. refill makes it show in the feed straight away */
 const lean=(k,o,d)=>()=>{const id=s.m.id,t=s.m.tags[0];let v=mind.like[t]??0;if(mind[k][id]){delete mind[k][id];v-=d}else{if(mind[o][id]){delete mind[o][id];v+=d}mind[k][id]=Date.now();v+=d}mind.like[t]=max(-1,min(1,v));s.used=1;keep();upd(s);refill()};
 s.more.onclick=lean('more','less',.5);s.less.onclick=lean('less','more',-.5);
 s.el.querySelectorAll('.mk').forEach(b=>b.onclick=()=>{const k=b.dataset.k,on=mark(s.m.id,k);s.used=1;upd(s);toast(s,k=='save'?(on?'Saved. It\'s in your Saved list.':'Removed from Saved'):on?'Marked ? to look into. It\'s in your Saved list.':'? mark removed')});
 s.el.querySelectorAll('.qq').forEach(b=>b.onclick=()=>quizTopic(s.m));
 s.sl.oninput=()=>{s.used=1;s.goal=null;if(s.m.draw){s.ch=true;val(s)}else{s.te=s.sl.value/100;s.teaser=-2}};
 s.pp.onclick=()=>{s.run=!s.run;s.pp.textContent=s.run?'Pause':'Play'};
 const c=s.cv;let moved=0,d0=0,z0=1;
 c.onpointerdown=e=>{s.ps.set(e.pointerId,[e.clientX,e.clientY]);try{c.setPointerCapture(e.pointerId)}catch{}moved=0;s.used=1;s.spin=0;if(s.ps.size==2){const[a,b]=[...s.ps.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=s.zoom}};
 c.onpointermove=e=>{const p=s.ps.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=abs(dx)+abs(dy);s.ps.set(e.pointerId,[e.clientX,e.clientY]);
  if(s.m.draw){if(moved>8&&!pic(s)){s.goal=null;s.sl.value=+s.sl.value+dx/c.clientWidth*(s.m.ctl[2]-s.m.ctl[1]);s.ch=true;val(s)}}
  else if(s.ps.size==2){const[a,b]=[...s.ps.values()];s.zoom=max(.45,min(1.3,z0*d0/max(20,Math.hypot(a[0]-b[0],a[1]-b[1]))))}else{s.yaw+=dx*.009;s.pitch=max(-.5,min(1.45,s.pitch+dy*.007))}};
 const up=e=>{if(!s.ps.delete(e.pointerId))return;if(e.type=='pointerup'&&moved<8&&!s.ps.size){if(s.m.draw){const b=c.getBoundingClientRect();s.tap=[e.clientX-b.left,e.clientY-b.top]}else tap3(s,e)}};c.onpointerup=up;c.onpointercancel=up;window.__built?.(s)}

/* ---------- The feed: picks what comes next while you scroll ---------- */
let mode='smart',course=null,since=Date.now(),flat={};
const hide=s=>{s.el.hidden=true;s.el.style.display='none';if(s.cv.width!=300)free(s);s.why.textContent='';if(s.card){s.card=0;s.cards.scrollLeft=0}},bring=(s,why)=>{need(s);s.el.hidden=false;s.el.style.display='';s.pull=/^More like /.test(why);feed.append(s.el);s.why.textContent=why?' · '+why:'';vis.push(s);upd(s)};
/* how alike two topics are: same subject, plus any tags they share. A rare tag says more than a common one like history */
const tagN={};for(const m of items)for(const t of m.tags)tagN[t]=(tagN[t]??0)+1;
const alike=(a,b)=>(a.tags[0]==b.tags[0]?.5:0)+a.tags.reduce((v,t)=>v+(b.tags.includes(t)&&!(t==a.tags[0]&&t==b.tags[0])?tagN[t]<=25?.9:.45:0),0);
function choose(){const lvl={};for(const[t]of SUB)if(t)lvl[t]=know(t);const near=vis.slice(-3).map(s=>s.m.tags[0]),on=new Set(vis),rev=vis.length%6==5,now=Date.now(),rest=vis.at(-1)?.pull,more=Object.keys(mind.more).slice(-12).map(id=>[byId(id)?.m,1-(now-mind.more[id])/2592e6]).filter(([m,f])=>m&&f>0);let best=null,bs=-1e9,why='';
 for(const s of secs){if(on.has(s))continue;const m=s.m,t=m.tags[0],id=m.id,f=fin(m);let v=Math.random()*.8,w='';
  if(f){const miss=m.quiz.some((q,i)=>score.miss.includes(id+':'+i)),old=(now-(mind.at[id]??now))/864e5;if(rev&&(miss||old>4)&&!mind.known[id]){v+=4+(miss?1:0);w=miss?'You missed one here':'Quick review'}else v-=20-min(9,old/10)}
  else{const d=m.lv-lvl[t],pr=(before[id]||[]).map(byId).filter(p=>fin(p.m));
   v-=d>.75?3+d*2:d>.3?d*.8:d<-.8?(-d-.4)*2:0;
   if(pr.length){v+=1.1;w='Next after '+pr[0].m.name}else if(before[id]&&d>-.3&&m.lv>1&&!mind.set[t])v-=.7;
   if(m.lv>1&&d>.2&&d<=.75&&!w)w='A step up';
   const p=done(m);if(p&&!w){v+=.3;w='Pick up where you left off'}
   const c=flat[t]??0;if(!c&&!mind.set[t]&&!vis.some(s=>s.m.tags[0]==t)){v+=.6;if(!w)w='New subject'}
   v+=(mind.like[t]??0)*1.5-(mind.skip[id]??0)*1.2-(mind.less[id]?5:0);
   /* "More like this" pulls in topics that share its subject or tags, fading out over 30 days.
      Never two in a row, so one tap can't take over the feed */
   let pull=0,from;if(!rest)for(const[p,f]of more){if(p==m)continue;const x=alike(m,p)*f*2.2;if(x>pull){pull=x;from=p}}v+=pull;if(pull>1)w='More like '+from.name}
  if(near.at(-1)==t)v-=3.5;else if(near.includes(t))v-=1.3;
  if(v>bs){bs=v;best=s;why=w}}
 return best&&[best,why]}
function fill(){flat={};for(const m of items)if(done(m)||fin(m))flat[m.tags[0]]=1;while(vis.length<active+4){const c=choose();if(!c)break;bring(...c)}}
/* anything you haven't reached yet is picked again, so a finished topic or quiz changes what comes next */
function refill(){if(mode!='smart')return;while(vis.length>active+2)hide(vis.pop());fill()}
function bar(){const n=course&&course.ids.length;$('flt').hidden=mode=='smart';$('flt').firstChild.textContent=mode=='course'?`${course.name} · ${active+1} of ${n}`:mode=='smart'?'':mode;$('flt').lastChild.textContent=mode=='course'?'Leave':'Clear'}
function clear(){vis.forEach(hide);vis=[];active=0}
function smart(first){clear();mode='smart';course=null;if(first)bring(first);fill();feed.scrollTop=0;bar();since=Date.now();upd(vis[0])}
function setFeed(list,label,at=0,c=null){window.__feed?.();clear();mode=c?'course':label;course=c;list.forEach(s=>bring(s));active=at;bar();show(at);since=Date.now();upd(vis[at])}
function after(s){const i=vis.indexOf(s);if(i<vis.length-1)return show(i+1,'smooth');if(course){const c=course;smart();start(c.name+': final quiz',shuf(c.ids.flatMap(id=>byId(id).m.quiz.map((q,i)=>({m:byId(id).m,q,k:id+':'+i})))).slice(0,10))}else smart()}
/* leaving a topic: a quick flick past counts against it, reading or playing counts for it */
function left(s){const sec=(Date.now()-since)/1000,t=s.m.tags[0],use=s.card||s.used;since=Date.now();s.used=0;let e=0;if(sec<3.5&&!use){e=-1;mind.skip[s.m.id]=min(3,(mind.skip[s.m.id]??0)+1)}else if(use&&sec>8){e=1;delete mind.skip[s.m.id]}if(e&&mode=='smart'){mind.like[t]=(mind.like[t]??0)*.88+e*.12;keep()}}
$('flt').lastChild.onclick=()=>smart(vis[active]);
feed.addEventListener('scroll',()=>{const i=min(vis.length-1,Math.round(feed.scrollTop/feed.clientHeight));if(i!=active&&vis[i]){left(vis[active]);active=i;upd(vis[i]);if(mode=='smart')refill();else bar();try{history.replaceState(null,'','#'+vis[i].m.id)}catch{}}},{passive:true});
const open=s=>{window.__feed?.();const i=vis.indexOf(s);if(i>=0)return show(i);if(mode!='smart')return smart(s);while(vis.length>active+1)hide(vis.pop());bring(s);fill();show(active+1)};
const route=()=>{const s=secs.find(s=>'#'+s.m.id==location.hash);if(s&&s!=vis[active])open(s)};addEventListener('hashchange',route);
addEventListener('resize',()=>{secs.forEach(s=>s.card&&s.cards.scrollTo({left:s.card*s.cards.clientWidth,behavior:'instant'}));show(active)});
$('rand').onclick=()=>{const p=secs.filter(s=>!done(s.m)&&!vis.includes(s)),q=p.length?p:secs;$('dlg').close();open(q[floor(Math.random()*q.length)])};

/* ---------- Courses and levels ---------- */
const got=c=>c.ids.filter(id=>fin(byId(id).m)).length,LEV=['','New to it','Know some','Know it well'];
function learn(tab){for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.t==tab);
 if(tab=='c'){const L=courses.map((c,i)=>[c,got(c),i]).sort((a,b)=>{const o=([c,n])=>n==c.ids.length?2:n?0:1;return o(a)-o(b)||a[2]-b[2]});
  $('cl').innerHTML=`<p class="note">Each one runs from easiest to hardest and ends with a quiz. Your place is saved.</p>`+L.map(([c,n])=>{const m=byId(c.ids[0]).m,t=c.ids.length;return`<article style="--f:${m.f};--i:${m.i}"><h3>${c.name}</h3><p>${c.blurb}</p><p class="pg"><i style="width:${n/t*100}%"></i></p><div><button class="cg" data-c="${c.id}">${n==t?'Go again':n?'Continue':'Start'}</button><span>${n} of ${t} done</span></div><details><summary>See the topics</summary><ol>${c.ids.map(id=>{const m=byId(id).m;return`<li><button data-id="${id}" data-c="${c.id}">${m.name}</button>${fin(m)?' done':''}</li>`}).join('')}</ol></details></article>`}).join('')}
 else $('cl').innerHTML=`<p class="note">This is how well the feed thinks you know each subject. It moves up as you finish topics and quizzes. If it's wrong, tell it.</p>`+SUB.slice(1).map(([t,l])=>{const k=know(t),A=items.filter(m=>m.tags[0]==t);return`<article class="lv"><h3>${l}</h3><p>${k<1.6?'Getting the basics':k<2.45?'Ready for deeper ones':'Ready for the hard stuff'} · ${A.filter(fin).length} of ${A.length} done</p><p class="pg"><i style="width:${max(4,(k-1)/2*100)}%"></i></p><div role="group" aria-label="${l}">${[1,2,3].map(i=>`<button data-s="${t}" data-l="${i}" aria-pressed="${(mind.set[t]||1)==i}">${LEV[i]}</button>`).join('')}</div></article>`}).join('')}
$('crs').onclick=()=>{learn('c');$('cd').showModal();$('cd').scrollTop=0};$('cx').onclick=()=>$('cd').close();
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){learn(b.dataset.t);$('cd').scrollTop=0}};
$('cl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.s){mind.set[d.s]=+d.l;keep();const y=$('cd').scrollTop;learn('l');$('cd').scrollTop=y;$('cl').querySelector(`[data-s="${d.s}"][data-l="${d.l}"]`).focus({preventScroll:true});refill();return}
 const c=courses.find(c=>c.id==d.c),L=c.ids.map(byId);let i=d.id?c.ids.indexOf(d.id):L.findIndex(s=>!fin(s.m));$('cd').close();setFeed(L,'',max(0,i),c)};

/* ---------- Saved and ? lists ---------- */
let sawt=0;const toast=(s,t)=>{let d=document.querySelector('.toast');if(!d){d=document.createElement('p');d.className='toast';d.setAttribute('role','status')}s.el.querySelector('.stage').append(d);d.textContent=t;clearTimeout(sawt);sawt=setTimeout(()=>d.remove(),2200)};
let tabS='save';const marked=k=>Object.keys(marks[k]).sort((a,b)=>marks[k][b]-marks[k][a]).map(byId).filter(Boolean);
function saved(){for(const b of $('stabs').children){const k=b.dataset.t;b.setAttribute('aria-pressed',k==tabS);b.textContent=(k=='save'?'Saved':'? Look into')+' · '+marked(k).length}
 const L=marked(tabS),q=tabS=='ask';$('sl').innerHTML=`<p class="note">${L.length?(q?'Topics you weren\'t sure about or want to know more on.':'Topics to come back to or show someone.'):q?'Nothing here yet. Tap the ? on a topic you\'re not sure about or want to look into.':'Nothing here yet. Tap the bookmark on a topic to keep it here.'}</p>${L.length>1?`<button class="big" data-all="1">Scroll just these ${L.length}</button>`:''}<ul>${L.map(({m})=>`<li style="--f:${m.f};--i:${m.i}"><button data-id="${m.id}"><b>${m.name}</b><em>${m.hook}</em><small>${name(m.tags[0])} · ${lvn(m)}</small></button><button class="rm" data-rm="${m.id}" aria-label="Remove ${m.name}">Remove</button></li>`).join('')}</ul>`}
$('svd').onclick=()=>{saved();$('sd').showModal();$('sd').scrollTop=0};
$('stabs').onclick=e=>{const b=e.target.closest('button');if(b){tabS=b.dataset.t;saved();$('sd').scrollTop=0}};
$('sl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.rm){mark(d.rm,tabS);upd(byId(d.rm));const y=$('sd').scrollTop;saved();$('sd').scrollTop=y;return}$('sd').close();if(d.all)setFeed(marked(tabS),tabS=='ask'?'? Look into':'Saved');else open(byId(d.id))};

/* ---------- Profile ---------- */
function profile(){const n=L=>L.filter(Boolean).length,sv=marked('save').length,as=marked('ask').length,T=window.__train?.stats()||[],box=(l,v,of)=>`<div><dt>${l}</dt><dd>${v}${of?` <small>of ${of.toLocaleString('en-AU')}</small>`:''}</dd></div>`;
 $('svd').querySelector('em').textContent=sv||as?`${sv} saved, ${as} marked ? to look into.`:'Topics you bookmark or mark ? go here.';
 $('stats').innerHTML=`<h3>Your stats</h3><dl>${box('Topics done',n(items.map(fin)),items.length)}${box('Perfect quizzes',n(Object.values(score.best).map(v=>v==3)))}${box('Courses finished',n(courses.map(c=>got(c)==c.ids.length)),courses.length)}${box('Capitals mastered',window.__caps?.mastered()??0,WORLD.length)}${box('Flags mastered',window.__caps?.mastered('flag')??0,WORLD.length)}</dl>${T.length?`<h3>Training</h3>${T.map(t=>`<button class="ln" data-id="${t.id}"><b>${t.name}</b><span>${t.best?`${t.label}: ${t.best}`:'Not tried yet'}</span></button>`).join('')}<button class="ln" data-id=""><b>Manage scores</b></button>`:''}`;
 $('stats').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.id?window.__train.open(b.dataset.id):window.__train.scores()}}
$('me').onclick=()=>{profile();$('pf').showModal();$('pf').scrollTop=0};$('mylv').onclick=()=>{learn('l');$('cd').showModal();$('cd').scrollTop=0};
$('qz').addEventListener('close',()=>$('pf').open&&profile());

/* ---------- Browse ---------- */
const pick={s:'',l:0,t:'',q:''},extra=[...new Set(items.flatMap(m=>m.tags))].filter(t=>!SUB.some(s=>s[0]==t)).sort();
const match=()=>{const q=pick.q.trim(),ok=m=>(!pick.s||m.tags.includes(pick.s))&&(!pick.l||m.lv==pick.l)&&(!pick.t||m.tags.includes(pick.t));if(q)return FIND.find(pick.q).filter(ok).map(m=>byM.get(m));return secs.filter(s=>ok(s.m)).sort((a,b)=>SUB.findIndex(x=>x[0]==a.m.tags[0])-SUB.findIndex(x=>x[0]==b.m.tags[0])||a.m.lv-b.m.lv)},byM=new Map(secs.map(s=>[s.m,s]));
const chips=(id,arr,k)=>{$(id).innerHTML=arr.map(([v,l])=>`<button data-v="${v}" aria-pressed="${pick[k]==v}">${l}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;pick[k]=pick[k]==b.dataset.v?(k=='l'?0:''):b.dataset.v;for(const c of $(id).children)c.setAttribute('aria-pressed',pick[k]==c.dataset.v);list()}};
const word=()=>[pick.s&&name(pick.s),pick.l>0&&LV[pick.l],pick.t,pick.q.trim()&&`“${pick.q.trim()}”`].filter(Boolean).join(' · ');
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const flagOf=(m,w=48)=>{const c=m.id.startsWith('land-')&&LAND[m.id.slice(5).toUpperCase()];return c?`<i class="fl" style="width:${w}px;height:${w*.75}px;background-size:${w*15}px ${w*.75*14}px;background-position:${-(c.i%15)*w}px ${-Math.floor(c.i/15)*w*.75}px"></i>`:''};
const row=s=>{const m=s.m,n=done(m),b=score.best[m.id],q=pick.q.trim(),c=q&&flagOf(m)&&LAND[m.id.slice(5).toUpperCase()],bit=q&&FIND.bit(m,q);return`<button data-id="${m.id}" style="--f:${m.f};--i:${m.i}">${flagOf(m)}<b>${m.name}</b>${q?`<em>${c?`Capital: ${c.cap}. `:''}${bit||m.hook}</em>`:''}<small>${name(m.tags[0])} · ${lvn(m)}${n?` · ${n==m.keys.length?'explored':n+' of '+m.keys.length+' cards'}`:''}${b!=null?` · quiz ${b}/3`:''}</small></button>`};
let LIM=40;const old=get('inside-things-find',[]);
function list(){const q=pick.q.trim(),L=match(),K=q?L.slice(0,LIM):L;$('dlg').classList.toggle('q',!!q);$('list').innerHTML=K.map(row).join('')+(L.length>K.length?`<button data-more="1" style="--f:var(--bg);--i:var(--ink)"><b>Show ${Math.min(60,L.length-K.length)} more</b></button>`:'');const w=word();$('go').hidden=!w||L.length<2;$('go').textContent=`Scroll just these ${L.length}`;
 $('sum').textContent=!w?`${items.length} topics · ${items.filter(m=>done(m)==m.keys.length).length} fully explored · ${Object.values(score.best).filter(v=>v==3).length} perfect quizzes`:L.length?`${L.length} topic${L.length==1?'':'s'}`:`Nothing for ${w} yet. Try one word, or a broader one${pick.s||pick.l>0||pick.t?', or clear the filters':''}.`;
 /* whole courses and the capitals trainer can match too */
 const W=q?FIND.words(q).filter(x=>x.length>2):[],C=W.length?courses.filter(c=>{const T=FIND.words(c.name+' '+c.blurb);return W.every(x=>T.some(t=>t.startsWith(x)))}).slice(0,3):[],cap=W.some(x=>/^(capitals?|globe|flags?|countr|geograph|world|maps?$)/.test(x));
 $('more').innerHTML=(cap?(W.some(x=>/^flags?$/.test(x))?['flag','cap']:['cap','flag']).map(d=>`<button data-w="${d}"><span><b>${d=='cap'?'Capitals':'Flags'} trainer</b>Learn all 197 ${d=='cap'?'on the globe':'flags'}</span><i>Open</i></button>`).join(''):'')+C.map(c=>`<button data-c="${c.id}"><span><b>${c.name}</b>Course · ${got(c)} of ${c.ids.length} done</span><i>${got(c)?'Continue':'Start'}</i></button>`).join('')}
function past(){$('past').innerHTML=(old.length?'<span>Recent</span>':'<span>Try</span>')+(old.length?old:['coffee','black holes','Greece','how planes fly','memory']).map(t=>`<button>${esc(t)}</button>`).join('')+(old.length?'<button class="x">Clear</button>':'')}
const note=()=>{const q=pick.q.trim();if(q.length<2)return;const i=old.findIndex(t=>t.toLowerCase()==q.toLowerCase());if(i>=0)old.splice(i,1);old.unshift(q.slice(0,40));old.length=min(6,old.length);put('inside-things-find',old)};
$('past').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.className=='x'){old.length=0;put('inside-things-find',old);past();return}$('find').value=pick.q=b.textContent;LIM=40;list()};
$('all').onclick=()=>{FIND.build(items,courses,name);LIM=40;chips('subj',SUB,'s');chips('lev',LV.map((l,i)=>[i,l||'Any level']),'l');chips('tagc',extra.map(t=>[t,t]),'t');past();list();$('dlg').showModal();$('dlg').scrollTop=0;$('find').focus({preventScroll:true});$('find').select()};
$('find').oninput=e=>{pick.q=e.target.value;LIM=40;if(!pick.q.trim())past();list();$('dlg').scrollTop=0};$('find').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();e.target.blur()}};$('close').onclick=()=>$('dlg').close();
$('go').onclick=()=>{note();setFeed(match(),word());$('dlg').close()};
$('more').onclick=e=>{const b=e.target.closest('button');if(!b)return;note();$('dlg').close();if(b.dataset.w)return window.__caps.show(b.dataset.w);const c=courses.find(c=>c.id==b.dataset.c),L=c.ids.map(byId);setFeed(L,'',max(0,L.findIndex(s=>!fin(s.m))),c)};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.more){LIM+=60;return list()}note();const s=byId(b.dataset.id);$('dlg').close();open(s)};
addEventListener('keydown',e=>{if(e.key=='/'&&!e.target.matches('input')&&!document.querySelector('dialog[open]')){e.preventDefault();$('all').click()}});

/* ---------- Quiz ---------- */
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let Z=null;
const save=()=>put('inside-things-quiz',score);
function start(title,qs,topic){Z={title,qs,i:0,ok:0,bad:[],topic,xok:0,fl:0,over:0};$('qt').textContent=title;if(!$('qz').open)$('qz').showModal();ask()}
/* capitals and flags learnt earlier are slipped into country quizzes and the mixed quiz. capitals.js picks them and keeps the count */
const capOf=(m,q)=>m.tags[0]=='world'&&/capital of/.test(q[0])?m.id.slice(5).toUpperCase():null,earlier=(n,not)=>window.__caps?.past(n,not)||[];
window.__fin=()=>items.filter(m=>m.tags[0]=='world'&&fin(m)).map(m=>m.id);
const quizTopic=m=>{const Q=m.quiz.map((q,i)=>({m,q,k:m.id+':'+i}));if(m.tags[0]=='world'){const k=m.id.slice(5).toUpperCase();earlier(2,[k]).forEach((x,i)=>Q.splice(1+i*2,0,x));if(window.__caps)Q.splice(Q.length-1,0,{m,q:window.__caps.ownFlag(k),cap:k,deck:'flag',own:1})}start(m.name,Q,m)};
$('quizall').onclick=()=>{const all=items.flatMap(m=>m.quiz.map((q,i)=>({m,q,k:m.id+':'+i}))),miss=all.filter(q=>score.miss.includes(q.k)),kn=all.filter(q=>done(q.m)&&!score.miss.includes(q.k)),rest=all.filter(q=>!done(q.m)&&q.m.lv==1&&!score.miss.includes(q.k));const X=earlier(2),pool=[...shuf(miss).slice(0,4),...shuf(kn),...shuf(rest)].filter(q=>!X.some(x=>x.m==q.m)).slice(0,10-X.length);start('Mixed quiz',shuf([...pool,...X]))};
function ask(){const b=$('qb');if(Z.i>=Z.qs.length)return end();const{m,q,extra,deck,own}=Z.qs[Z.i],cap=Z.qs[Z.i].cap||capOf(m,q),o=shuf([0,1,2]);b.innerHTML=`<p class="bar"><i style="width:${Z.i/Z.qs.length*100}%"></i></p><p class="from">Question ${Z.i+1} of ${Z.qs.length}${extra?` · A ${deck=='flag'?'flag':'capital'} from before`:Z.topic?'':' · '+m.name}</p><h3>${q[0]}</h3>${o.map(i=>`<button class="o" data-o="${i}">${q[i+1]}</button>`).join('')}<p id="why"></p>`;$('qz').scrollTop=0;
 b.querySelectorAll('.o').forEach(x=>x.onclick=()=>{const right=x.dataset.o=='0',k=Z.qs[Z.i].k;b.querySelectorAll('.o').forEach(y=>{y.disabled=true;if(y.dataset.o=='0')y.classList.add('y')});if(extra){if(!right){x.classList.add('n');if(!Z.topic)Z.bad.push(m)}else if(Z.topic)Z.xok++;else Z.ok++}else if(own){if(right)Z.fl=1;else{x.classList.add('n');Z.bad.push(m)}}else if(right){Z.ok++;score.miss=score.miss.filter(v=>v!=k)}else{x.classList.add('n');Z.bad.push(m);if(!score.miss.includes(k))score.miss.push(k)}save();
  $('why').textContent=(right?'Yes. ':'Not quite. ')+q[4];let t='';if(cap&&window.__caps)t=window.__caps.hit(cap,right,!extra&&!!Z.topic,deck);else window.__caps?.tick();if(t){const r=document.createElement('p');r.className='run';r.innerHTML=window.__caps.pips(cap,deck)+`<span>${t}</span>`;b.append(r)}const n=document.createElement('button');n.className='big';n.textContent=Z.i+1<Z.qs.length?'Next question':'See score';n.onclick=()=>{Z.i++;ask()};b.append(n);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})})}
function end(){Z.over=Date.now();const xn=Z.topic?Z.qs.filter(q=>q.extra).length:0,n=Z.qs.length-xn;if(Z.topic){const id=Z.topic.id;score.best[id]=max(score.best[id]??0,Z.ok);if(fin(Z.topic))mind.at[id]=Date.now();keep();save();/* the best score stays out of three, so the flag is only added to what's shown */Z.ok+=Z.fl;upd(secs.find(s=>s.m==Z.topic));refill()}
 const bad=[...new Set(Z.bad)];$('qb').innerHTML=`<h3>${Z.ok} out of ${n}</h3><p>${Z.ok==n?'Perfect. That one has stuck.':bad.length&&!Z.topic?'Worth another look:':'The ones you missed will come back in the mixed quiz.'}</p>${xn?`<p>From before: ${Z.xok} of ${xn} right.</p>`:''}${!Z.topic&&bad.length?`<ul>${bad.map(m=>`<li><button data-id="${m.id}">${m.name}</button></li>`).join('')}</ul>`:''}<button class="big" id="again">${Z.topic?'Try again':'Another ten'}</button><button class="big" id="qdone">${Z.topic?'Next topic':'Back to scrolling'}</button><p class="from">Or just swipe up.</p>`;$('qz').scrollTop=0;
 $('qb').querySelectorAll('li button').forEach(b=>b.onclick=()=>{$('qz').close();open(secs.find(s=>s.m.id==b.dataset.id))});$('again').onclick=()=>Z.topic?quizTopic(Z.topic):$('quizall').click();$('qdone').onclick=onward}
$('qx').onclick=()=>$('qz').close();
/* on the score screen, scrolling on closes the quiz: a topic's quiz goes to the next topic, any other goes back to the feed.
   It only counts when there's nothing left to scroll, and never while there are questions to answer */
function onward(){const t=Z.topic;Z.over=0;$('qz').close();window.__feed?.();if(t)after(byId(t.id))}
{const d=$('qz'),ready=()=>Z?.over&&Date.now()-Z.over>350&&d.scrollTop+d.clientHeight>=d.scrollHeight-2;let from=null,sum=0,last=0,quiet=0;
 d.addEventListener('touchstart',e=>{const t=e.touches[0];from=e.touches.length==1&&ready()?[t.clientX,t.clientY]:null},{passive:true});
 d.addEventListener('touchmove',e=>{if(!from)return;const t=e.touches[0],x=abs(t.clientX-from[0]),y=from[1]-t.clientY;if(y>x&&y>0&&e.cancelable)e.preventDefault();if(y>50&&y>x*1.5){from=null;onward()}},{passive:false});
 d.addEventListener('wheel',e=>{const n=Date.now();if(n-last>250)sum=0;last=n;if(!ready())return;sum=max(0,sum+e.deltaY);if(sum>60){sum=0;quiet=n;onward()}},{passive:true});
 /* a trackpad keeps sending scroll after the fingers lift, which would carry on past the next topic */
 feed.addEventListener('wheel',e=>{const n=Date.now();if(n-quiet<200){quiet=n;e.preventDefault()}},{passive:false})}
addEventListener('keydown',e=>{if(e.target.matches('input,button,summary')||document.querySelector('dialog[open]'))return;const s=vis[active],k=e.key;if(k=='ArrowRight')go(s,s.card+1);else if(k=='ArrowLeft')go(s,s.card-1);else if(k=='ArrowDown'&&active<vis.length-1)show(active+1,'smooth');else if(k=='ArrowUp'&&active)show(active-1,'smooth');else return;e.preventDefault()});

/* ---------- 2D simulations ---------- */
function frame2(s,dt){if(s.goal!=null){const z=s.m.ctl[2]-s.m.ctl[1],a=s.gf??+s.sl.value,d=s.goal-a;s.gf=abs(d)<z*.012?s.goal:a+d*(1-Math.exp(-dt*2.6));s.sl.value=s.gf;if(s.gf==s.goal)s.goal=null;s.ch=true;val(s)}const c=s.cv,dpr=min(devicePixelRatio||1,window.__save?1:2),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const W=Math.round(w*dpr),H=Math.round(h*dpr);if(c.width!=W||c.height!=H){c.width=W;c.height=H}
 const x=c.getContext('2d'),k=min(w,h)/206,p=s.m.pal;X2=x;x.setTransform(dpr,0,0,dpr,0,0);x.globalAlpha=1;x.clearRect(0,0,w,h);x.setTransform(dpr*k,0,0,dpr*k,W/2,H/2);x.lineCap='round';if(s.run)s.t+=dt;
 g={k,X:w/2/k,Y:h/2/k,v:+s.sl.value,t:s.t,dt:s.run?dt:0,run:s.run?1:0,ch:s.ch,tap:s.tap?{x:(s.tap[0]-w/2)/k,y:(s.tap[1]-h/2)/k}:null,f:s.m.f,i:s.m.i,a:p.a,b:p.b,c:p.c};s.ch=false;s.tap=null;const own=s.m.cs&&s.el&&pic(s);own?own(g,(s.st['card'+s.card]??={})):s.m.draw(g,s.st);late()}

/* ---------- 3D ---------- */
let R,env;
try{R=new T.WebGLRenderer({antialias:true,alpha:true});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(1);
 const es=new T.Scene(),bm=(c,k)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide});es.add(new T.Mesh(new T.SphereGeometry(20),bm('#aab0b8',.6)));
 for(const[w,h,x,y,z,k]of[[12,12,0,14,0,5],[5,10,-14,4,6,4],[5,10,14,3,-4,2.5],[10,3,0,3,15,2.5]]){const o=new T.Mesh(new T.PlaneGeometry(w,h),bm('#fff',k));o.position.set(x,y,z);o.lookAt(0,0,0);es.add(o)}
 env=new T.PMREMGenerator(R).fromScene(es,.03).texture}catch(e){R=null;$('fail').hidden=false}
const V=T&&new T.Vector3(),ray=T&&new T.Raycaster();
function build(s){
 const sc=s.scene=new T.Scene();sc.environment=env;const L=new T.DirectionalLight('#fff',1.7);L.position.set(3,7,5);L.castShadow=true;L.shadow.mapSize.set(1024,1024);const q=s.m.R*1.5;Object.assign(L.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.1,far:20});L.shadow.bias=-.0006;L.shadow.normalBias=.02;sc.add(L);
 s.cam=new T.PerspectiveCamera(28,1,.1,60);s.root=new T.Group();sc.add(s.root);s.r={};s.parts=[];
 s.m.build((id,ex,f,of)=>{const g=new T.Group(),inn=new T.Group();g.add(inn);s.root.add(g);cur.g=inn;f(inn);const k=s.m.parts.findIndex(p=>p[0]==(of||id));const p={g,k,main:!of&&k>=0,ex:new T.Vector3(...(ex||s.m.parts[k][3])),o:1,mats:[]};
  const sh=[];inn.traverse(o=>{if(o.userData.edges)sh.push(o)});sh.forEach(o=>o.add(new T.LineSegments(new T.EdgesGeometry(o.geometry,25),new T.LineBasicMaterial({color:'#15161a',transparent:true,opacity:.45}))));
  inn.traverse(o=>{if(o.material&&!p.mats.some(x=>x.m==o.material))p.mats.push({m:o.material,o:o.material.opacity,u:o.userData})});inn.traverse(o=>o.userData.p=p);s.parts.push(p)},s.r);
 s.m.tick(s.m.t0||.01,s.r);s.root.updateMatrixWorld(true);const b=new T.Box3();
 s.parts.forEach(p=>{b.setFromObject(p.g);const at=s.m.at?.[p.k>=0&&s.m.parts[p.k][0]];p.c=at?new T.Vector3(...at):b.getCenter(new T.Vector3())});
 s.c=new T.Vector3();b.makeEmpty();s.parts.forEach(p=>b.expandByObject(p.g));b.getCenter(s.c);const b1=new T.Box3(),q1=new T.Box3();s.parts.forEach(p=>{q1.setFromObject(p.g).translate(p.ex);b1.union(q1)});s.c1=b1.getCenter(new T.Vector3());s.R1=max(s.m.R*1.3,b1.getSize(new T.Vector3()).length()/2*.95);s.look=s.c.clone();s.dist=0;
 const gr=new T.Mesh(new T.PlaneGeometry(30,30).rotateX(-PI/2),new T.ShadowMaterial({opacity:.2}));gr.position.y=b.min.y-.02;gr.receiveShadow=true;s.gr=gr;s.gy=b.min.y-.02;sc.add(gr)}
function frame3(s,dt){
 if(!s.scene)build(s);const c=s.cv,dpr=min(devicePixelRatio||1,window.__save?1:2),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const W=Math.round(w*dpr),H=Math.round(h*dpr);
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}
 if(s.run)s.t+=dt;
 if(s.teaser==-1)s.teaser=calm?-2:0;
 if(s.teaser>=0){s.teaser+=dt;const q=s.teaser;s.te=q<.5?0:q<3.2?1:0;if(q>5)s.teaser=-2}
 const k=1-Math.exp(-dt*(s.teaser>=0?3:9));s.e+=(s.te-s.e)*k;if(abs(s.te-s.e)<.001)s.e=s.te;if(s.teaser>=0)s.sl.value=s.e*100;
 if(s.spin&&s.run&&s.sel<0)s.yaw+=dt*.16;
 s.m.tick(s.t,s.r);
 const sel=s.sel;s.parts.forEach(p=>{p.g.position.copy(p.ex).multiplyScalar(s.e);const tg=sel<0||p.k==sel?1:.13;p.o+=(tg-p.o)*k;const on=p.k==sel&&sel>=0;
  p.mats.forEach(x=>{let o=x.o*(x.u.k??1);if(on&&x.o<.3)o=max(o,.45);x.m.opacity=o*p.o;x.m.depthWrite=x.m.opacity>.6})});
 s.gr.position.y+=((s.gy+min(0,...s.parts.map(p=>p.ex.y))*s.e)-s.gr.position.y)*k;
 const asp=w/h,sp=s.parts.find(p=>p.main&&p.k==sel);
 V.copy(s.c).lerp(s.c1,s.e);if(sp){const h=V.clone();V.copy(sp.c).addScaledVector(sp.ex,s.e).lerp(h,.35)}s.look.lerp(V,k*.7);
 const rad=(s.m.R+(s.R1-s.m.R)*s.e)*(sel>=0?.78:1)*s.zoom,f=14*PI/180,D=rad/sin(f)/min(1,asp*.97)*.86;s.dist=s.dist?s.dist+(D-s.dist)*k*.7:D;
 s.cam.aspect=asp;s.cam.updateProjectionMatrix();s.cam.position.set(s.look.x+s.dist*sin(s.yaw)*cos(s.pitch),s.look.y+s.dist*sin(s.pitch),s.look.z+s.dist*cos(s.yaw)*cos(s.pitch));s.cam.lookAt(s.look);
 const sz=R.getSize(new T.Vector2());if(sz.x!=W||sz.y!=H)R.setSize(W,H,false);R.render(s.scene,s.cam);
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.drawImage(R.domElement,0,0);x.setTransform(dpr,0,0,dpr,0,0);
 /* labels */
 s.dots=s.parts.filter(p=>p.main).map(p=>{V.copy(p.c).add(p.g.position).project(s.cam);return{k:p.k,x:(V.x+1)/2*w,y:(1-V.y)/2*h}});
 const ink=s.m.i,wide=w>620;x.font='500 16px Barlow,sans-serif';x.textBaseline='middle';x.lineWidth=1.25;
 const tag=(d,lx,ly,al)=>{const n=s.m.parts[d.k][1];x.strokeStyle=ink;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(lx,ly);x.stroke();x.fillStyle=ink;x.textAlign=al;x.fillText(n,lx+(al=='left'?6:-6),ly)};
 const dot=(d,on)=>{x.beginPath();x.arc(d.x,d.y,on?7:5,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='#111';x.stroke();x.lineWidth=1.25};
 if(wide&&sel<0){for(const side of[0,1]){const L=s.dots.filter(d=>(d.x>w/2)==!!side).sort((a,b)=>a.y-b.y);let y=24;const ys=L.map((d,i)=>y=max(y+(i?28:0),min(d.y,h-20-28*(L.length-1-i))));L.forEach((d,i)=>tag(d,side?w-170:170,ys[i],side?'left':'right'))}s.dots.forEach(d=>dot(d))}
 else if(sel>=0){const d=s.dots.find(d=>d.k==sel);if(d){x.font='600 17px Barlow,sans-serif';const n=s.m.parts[sel][1],tw=x.measureText(n).width+20,lx=max(8,min(w-tw-8,d.x-tw/2)),ly=max(20,d.y-74);x.strokeStyle=ink;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x,ly);x.stroke();dot(d,1);x.fillStyle='#111';x.fillRect(lx,ly-16,tw,32);x.fillStyle='#fff';x.textAlign='left';x.fillText(n,lx+10,ly+1)}}
 else s.dots.forEach(d=>dot(d))}
function tap3(s,e){if(!s.dots)return;const b=s.cv.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;let best=null,bd=22;if(s.sel<0)s.dots.forEach(d=>{const q=Math.hypot(d.x-X,d.y-Y);if(q<bd){bd=q;best=d.k}});
 if(best==null){ray.setFromCamera(new T.Vector2(X/b.width*2-1,1-Y/b.height*2),s.cam);const hit=ray.intersectObjects(s.root.children,true).find(h=>h.object.isMesh&&h.object.visible&&h.object.userData.p?.k>=0&&h.object.material.opacity>.05);if(hit)best=hit.object.userData.p.k}
 go(s,best==null||best==s.sel?0:best+1)}
/* ---------- Loop: only what is on screen runs, and anything far away is freed ---------- */
function frame(s,dt){if(s.m.draw)frame2(s,dt);else if(R)frame3(s,dt)}
function free(s){if(s.cv.width>1)s.cv.width=s.cv.height=1;if(s.scene){s.scene.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});s.scene=null;s.dots=null}if(s.m.draw){s.st={};s.ch=true}}
let last=0,bad=new Set();
function loop(n){if(window.__save&&n-last<31)return requestAnimationFrame(loop);const dt=min(.05,(n-last)/1000||0);last=n;if(!document.querySelector('dialog[open]')){const top=feed.scrollTop,h=feed.clientHeight,i=floor(top/h);vis.forEach((s,j)=>{if(j<i-2||j>i+3){if(s.cv.width>1&&(s.scene||s.cv.width!=300))free(s)}else if(abs(j*h-top)<h-2&&!bad.has(s))try{frame(s,dt)}catch(e){bad.add(s);console.error(s.m.id,e)}})}requestAnimationFrame(loop)}
window.__t={secs,frame,upd,build:need,mind,know,fin,courses,get vis(){return vis}};
{const s=secs.find(s=>'#'+s.m.id==location.hash);smart(s)}if(!window.__hold)requestAnimationFrame(loop);
}

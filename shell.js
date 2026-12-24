'use strict';
/* Runs before the topics load: settings, the text panel and offline support */
{
const B=document.body,H=document.querySelector('header'),get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},S=Object.assign({size:1,save:false,shut:true,ins:false},get('inside-things-app',{})),keep=()=>{try{localStorage.setItem('inside-things-app',JSON.stringify(S))}catch{}};
const phone=matchMedia('(max-width:899px)');window.__shut=()=>S.shut&&phone.matches;
const apply=()=>{document.documentElement.style.setProperty('--z',S.size);window.__save=S.save;B.classList.toggle('shut',S.shut)};apply();
const I={crs:'<path d="M3 7l9-4 9 4-9 4zM7 9.500v5c0 1.500 2.500 2.500 5 2.500s5-1 5-2.500v-5M21 7v6"/>',quizall:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 16.800v.1"/>',svd:'<path d="M6 3h12v18l-6-5-6 5z"/>',all:'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',wld:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.500 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z"/>',trn:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',cog:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>'};
const c=document.createElement('button');c.id='cog';c.textContent='Settings';H.append(c);
for(const k in I){const b=document.getElementById(k);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${b.firstChild.textContent}</span>`}
/* settings */
const D=document.createElement('dialog');D.id='set';D.setAttribute('aria-label','Settings');D.innerHTML='<div><h2>Settings</h2><button>Close</button></div><section></section>';B.append(D);
D.querySelector('button').onclick=()=>D.close();
const row=(k,o)=>`<div class="r">${o.map(([v,l])=>`<button data-k="${k}" data-v='${v}' aria-pressed="${S[k]===v}">${l}</button>`).join('')}</div>`;
const draw=()=>{D.lastChild.innerHTML=`<div><h3>Text size</h3>${row('size',[[1,'Normal'],[1.15,'Large'],[1.3,'Extra large']])}</div><div><h3>Battery saver</h3><p>Fewer frames and less sharpness, so your phone stays cooler.</p>${row('save',[[false,'Off'],[true,'On']])}</div><div><h3>When a topic opens</h3>${row('shut',[[true,'Big picture'],[false,'Picture and text']])}</div>${alone?'':`<div><h3>Add to your Home Screen</h3><p>${how}</p>${ask?'<div class="r"><button data-k="go">Install</button></div>':''}</div>`}`};
D.lastChild.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k=='go')return install();S[b.dataset.k]=JSON.parse(b.dataset.v);keep();apply();draw()});
c.onclick=()=>{draw();D.showModal();D.scrollTop=0};
/* opening and closing the text */
window.__panel=t=>{const set=v=>{S.shut=v;keep();apply();const s=t.vis.find(s=>{const r=s.el.getBoundingClientRect();return Math.abs(r.top-document.getElementById('feed').getBoundingClientRect().top)<9});if(s){t.upd(s);if(!v){s.used=1;s.cards.scrollLeft=s.card*s.cards.clientWidth}}};
 window.__open=set};
window.__built=s=>{const set=v=>window.__open(v),n=s.el.querySelector('.nav'),r=document.createElement('button'),h=document.createElement('button');r.className='rd';r.textContent='How it works';h.className='hd';h.textContent='Hide';r.onclick=()=>set(false);h.onclick=()=>set(true);n.append(r);s.el.querySelector('.panel').append(h)};
/* install */
const alone=matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);let ask=null;
const how=ios?'In Safari, tap Share, then Add to Home Screen.':'Open your browser menu, then tap Add to Home Screen or Install app.';
const N=document.createElement('div');N.id='ins';N.hidden=alone||S.ins||!phone.matches;N.innerHTML=`<p>Get it full screen. ${how}</p><button>Not now</button>`;document.getElementById('flt').before(N);
N.lastChild.onclick=()=>{N.hidden=true;S.ins=true;keep();dispatchEvent(new Event('resize'))};
const install=async()=>{if(!ask)return;ask.prompt();const r=await ask.userChoice;ask=null;if(r.outcome=='accepted'){N.hidden=true;dispatchEvent(new Event('resize'))}if(D.open)draw()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!N.querySelector('.go')){N.firstChild.textContent='Get it full screen, even offline.';const b=document.createElement('button');b.className='go';b.textContent='Install';b.onclick=install;N.firstChild.after(b)}});
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(alone)navigator.storage?.persist?.().catch(()=>{});
}

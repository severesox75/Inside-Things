/* node context/check.js
   1. Loads every topic the way the page does and reports anything broken.
   2. If all is well, refreshes sw.js so phones pick up the change. Without that, installed copies keep showing the old version. */
const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(path.join(__dirname,'..'));
const html=fs.readFileSync('index.html','utf8'),order=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]),bad=[],warn=[];
if(/https?:\/\/(?!www\.w3\.org)/.test(html))bad.push('index.html loads something from another site, which breaks offline use');
for(const f of order)if(!fs.existsSync(f))bad.push('index.html asks for '+f+', which is missing');
for(const f of fs.readdirSync('.'))if(/^\d\d-.*\.js$/.test(f)&&!order.includes(f))bad.push(f+' is not listed in index.html');
for(const f of order)if(fs.existsSync(f))try{new Function(fs.readFileSync(f,'utf8'))}catch(e){bad.push(f+': '+e.message)}
const stop=()=>{warn.forEach(w=>console.log('  look at  '+w));bad.forEach(b=>console.log('  FIX      '+b));if(bad.length){console.log('sw.js was not changed. Fix these first.');process.exit(1)}};
if(bad.length)stop();
const data=order.filter(f=>!['shell.js','three.min.js','app.js','capitals.js','train.js'].includes(f)).map(f=>fs.readFileSync(f,'utf8').replace(/^'use strict';/,'')).join('\n');
global.Path2D=class{};global.Image=class{};global.window={};global.document={createElement:()=>({})};
let D;try{D=new Function(data+';return{machines,topics,courses,SUBX,KEYS,WORLD,FLAGT,flagKin,GUIDE,WHY}')()}catch(e){bad.push('the topics do not load together: '+e.message);stop()}
const{machines,topics,courses,SUBX,KEYS}=D,A=[...machines,...topics],ids=new Map(),S=new Set(['psychology','earth','ai','machines','chemistry','biology','space','quantum','relativity','physics','maths','computing',...SUBX.map(s=>s[0])]);
if(process.argv[2]=='ids'){for(const t of A)console.log(`${t.id} | ${t.name} | ${t.tags[0]} | level ${t.lv}`);process.exit()}
const newer=new Set(order.filter(f=>/^\d\d-/.test(f)).flatMap(f=>[...fs.readFileSync(f,'utf8').matchAll(/^(?:add|IDEO)\('([^']+)'/gm)].map(m=>m[1])));
for(const t of A){const E=x=>bad.push(t.id+': '+x);if(ids.has(t.id))E('id used twice');ids.set(t.id,t);if(!S.has(t.tags[0]))E('unknown subject '+t.tags[0]);if(![1,2,3].includes(t.lv))E('level should be 1, 2 or 3');
 if(t.quiz?.length!=3||t.quiz.some(q=>q.length!=5||q.some(x=>!x)||new Set(q.slice(1,4)).size<3))E('needs 3 quiz questions, each with 3 different answers and a reason');if(!KEYS[t.id])E('no search words in KEYS (search.js)');
 if(!newer.has(t.id))continue;
 if(t.hook.length>78)E('hook is '+t.hook.length+' characters, 78 at most');if(t.cards.length<2)E('needs 2 cards');[t.intro,...t.cards.map(c=>c[1]),t.use].forEach((c,i)=>{if(c.length>262)E(`text ${i} is ${c.length} characters, too long for a card`)});
 if(/[\u2013\u2014]/.test([t.name,t.hook,t.intro,t.use,...t.cards.flat(),...t.quiz.flat()].join(' ')))E('has a dash, use a comma or full stop')}
for(const c of courses){let p=0;if(c.ids.length<3)bad.push(`course ${c.id} has fewer than 3 topics`);for(const i of c.ids){const t=ids.get(i);if(!t){bad.push(`course ${c.id} lists ${i}, which does not exist`);continue}if(t.lv<p)bad.push(`course ${c.id}: ${i} is out of order`);p=t.lv}}
/* the picture guide: real topics, text that fits, and slider values the topic has */
for(const id in D.GUIDE){const t=ids.get(id),E=x=>bad.push(`guide for ${id}: ${x}`);if(!t){E('no such topic');continue}for(const[h,p,v]of D.GUIDE[id]){if(!p)E(`"${h}" has no text`);if(p?.length>262)E(`"${h}" is ${p.length} characters, 262 at most`);if(/[\u2013\u2014]/.test(h+p))E('has a dash, use a comma or full stop');if(typeof v=='number'&&!(v>=t.ctl?.[1]&&v<=t.ctl?.[2]))E(`"${h}" moves the slider to ${v}, which is outside ${t.ctl?.[1]} to ${t.ctl?.[2]}`)}}
/* the steps behind each equation */
for(const id in D.WHY){const t=ids.get(id),E=x=>bad.push(`maths-why for ${id}: ${x}`);if(!t){E('no such topic');continue}for(const[q,p]of D.WHY[id]){if(!q||!p)E('a step needs an equation, then " :: ", then words');if(q.length>90)E(`"${q}" is ${q.length} characters, 90 at most`);if(p.length>262)E(`the words after "${q}" are ${p.length} characters, 262 at most`);if(/[\u2013\u2014]/.test(q+p))E('has a dash, use a comma or full stop')}}
/* every country needs a flag line, its colours in words if it shares a layout, enough safe wrong answers, and its picture */
{const{WORLD,FLAGT,flagKin}=D;for(const c of WORLD){const f=FLAGT[c.k],E=x=>bad.push(`flag of ${c.name}: ${x}`);if(!f){E('missing from flags.js');continue}if(!f.t)E('needs a line on how to remember it');if(f.t?.length>190)E('line is '+f.t.length+' characters, 190 at most');if(f.g&&!f.w)E('shares a layout, so needs its colours in words');if(/[\u2013\u2014]/.test(f.w+f.t))E('has a dash, use a comma or full stop');if(flagKin(c).length<9)E('too few safe wrong answers');if(!fs.existsSync(`flags-big-${Math.floor(c.i/15)}.webp`))E('big picture missing')}for(const k in FLAGT)if(!WORLD.some(c=>c.k==k))bad.push('flags.js has '+k+', which is not a country')}
/* ids that were there before must still be there, or progress is lost */
const LF='context/ids.txt',had=fs.existsSync(LF)?fs.readFileSync(LF,'utf8').trim().split('\n'):[];for(const i of had)if(!ids.has(i))bad.push(i+' has gone or been renamed, which loses saved progress. If you meant it, remove it from '+LF);
console.log(`${A.length} topics, ${courses.length} courses`);stop();fs.writeFileSync(LF,[...ids.keys()].join('\n')+'\n');
const files=fs.readdirSync('.').filter(f=>/\.(js|css|html|png|webp|woff2|webmanifest)$/.test(f)&&f!='sw.js').sort(),v=crypto.createHash('sha256').update(Buffer.concat(files.map(f=>fs.readFileSync(f)))).digest('hex').slice(0,10),old=fs.readFileSync('sw.js','utf8');
const sw=old.replace(/const V='[^']*',F=\[[^\]]*\]/,()=>`const V='inside-things-${v}',F=${JSON.stringify(['./',...files])}`);if(!sw.includes(v)){console.log('  FIX      sw.js has changed shape, so its version could not be refreshed');process.exit(1)}
if(sw!=old){fs.writeFileSync('sw.js',sw);console.log('sw.js refreshed: '+v)}else console.log('sw.js is already up to date');console.log('All clear.');

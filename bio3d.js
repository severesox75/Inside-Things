'use strict';
/* 3D biology models, same blocks as machines.js */
const ball=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=mesh(new T.SphereGeometry(r,36,24),m,x,y,z);o.scale.set(sx,sy,sz);return o};
const dome=(r,m,from,len,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,64,40,from,len),{...m,side:T.DoubleSide},x,y,z);
machines.push(
{id:'animal-cell',name:'Inside a cell',tags:['biology','cells'],lv:1,f:'#f2b8a8',i:'#33120c',a:'#c2375a',R:2.15,yaw:.5,pitch:.35,
 at:{membrane:[-1.35,.75,.5],cyto:[.55,-1.2,.75],nucleus:[-.35,.45,.75],er:[.6,.35,.4],mito:[-.95,-.55,.9],golgi:[.75,-.55,.7],lyso:[.3,-.9,.95]},
 hook:'A city too small to see, and you are made of about 30 trillion of them.',
 intro:'This is an animal cell with the front cut away. Each part has a job: head office, power station, factory, post room, recycling. Swipe through and you\'ll meet every one.',
 fact:'Mitochondria have their own DNA and split on their own. Over a billion years ago they were free-living bacteria that moved into another cell and never left. You get nearly all of yours from your mother.',
 parts:[
 ['membrane','Membrane',"The skin of the cell: two layers of soap-like molecules, only a few millionths of a millimetre thick. It decides what gets in and what stays out.",[0,.9,-1.1]],
 ['nucleus','Nucleus',"Head office. It holds the DNA, the full instruction book. Copies of single pages go out through its pores, but the book itself never leaves.",[-.2,1.0,.3]],
 ['er','Endoplasmic reticulum',"A maze of folded sheets wrapped round the nucleus. Dots called ribosomes sit on it building proteins, which are folded and checked inside.",[1.2,.5,0]],
 ['golgi','Golgi',"The post room. This stack of flat sacs finishes proteins, labels them and packs them into bubbles addressed to the right place.",[1.2,-.5,.4]],
 ['mito','Mitochondria',"The power stations. They use oxygen to turn food into ATP, the cell's energy coin. Hard-working cells like heart muscle hold thousands.",[-1.2,-.4,.4]],
 ['lyso','Lysosomes',"Recycling bins full of acid and enzymes. They break down worn-out parts and swallowed germs, and hand back the useful pieces.",[.2,-1.0,.8]],
 ['cyto','Skeleton',"A web of protein ropes and tubes. It holds the cell's shape, and little motor proteins walk along it carrying cargo.",[0,-1.2,-.3]]],
 quiz:[["Which part makes most of the cell's ATP?","Mitochondria","The nucleus","The membrane","They're the power stations."],["What does the nucleus store?","DNA","Spare sugar","Waste products","It's the instruction book."],["What is thought to be the origin of mitochondria?","Bacteria that moved in","Pieces that broke off the nucleus","Viruses that got trapped inside","They still have their own DNA."]],
 build(P,r){
  P('membrane',0,()=>{dome(1.62,mat('#e58f7d',.05,.45),PI*.95,PI*1.45);dome(1.56,mat('#ffd9c9',.05,.6),PI*.95,PI*1.45)});
  P('nucleus',0,()=>{ball(.62,mat('#7a4fc0',.1,.45),-.35,.12,.1);ball(.24,mat('#4a2790',.1,.5),-.18,.2,.56);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,q=sqrt(1-y*y),a=i*2.4;ball(.035,mat('#cdb6f2',.1,.5),-.35+.62*q*cos(a),.12+.62*y,.1+.62*q*sin(a))}});
  P('er',0,()=>{for(let k=0;k<4;k++){const R=.78+k*.13,p=[];for(let i=0;i<=16;i++){const a=-1.0+i/16*1.9;p.push([-.35+R*cos(a),R*sin(a)*.95+.1])}const q=[...p,...p.slice().reverse().map(([x,y])=>[x+.045,y])];ext(q,.8-k*.08,mat('#4f9fd8',.05,.5),0,0,.12);for(let i=1;i<16;i+=2)ball(.032,mat('#16324f',0,.6),p[i][0]+.05,p[i][1],.52-k*.04)}});
  P('golgi',0,()=>{for(let k=0;k<5;k++){const o=mesh(new T.TorusGeometry(.5+k*.02,.045,10,30,1.7),mat(k%2?'#f0a93c':'#ffc861',.05,.45),.45,-1.02+k*.1,.5);o.rotation.z=.75;o.scale.z=4.5}for(const[x,y,z]of[[1.02,-.62,.7],[.95,-.35,.45],[.12,-.52,.75]])ball(.07,mat('#ffc861',.05,.4),x,y,z)});
  P('mito',0,()=>{r.m=[[-.95,-.55,.55,.5],[-.35,-.85,.35,-.4],[.75,.95,.1,.8],[-1.05,.75,.2,-.7]].map(([x,y,z,a])=>sub(g=>{const c=mesh(new T.CapsuleGeometry(.17,.36,10,24,1).rotateZ(PI/2),{...mat('#e0503c',.05,.4),opacity:.45},0,0,0);for(let i=0;i<7;i++){const o=box(.03,.24,.2,mat('#ffb09a',0,.5),-.24+i*.08,(i%2?1:-1)*.035,0)}g.position.set(x,y,z);g.rotation.z=a}))});
  P('lyso',0,()=>{for(const[x,y,z,q]of[[.3,-.85,.75,.14],[.0,-1.1,.4,.1],[1.05,.1,.75,.11],[-.75,.2,.95,.09]])ball(q,mat('#57b36a',.05,.4),x,y,z)});
  P('cyto',0,()=>{for(let i=0;i<22;i++){const a=i*2.4,b=a+1.6+(i%3)*.5,y=((i*37)%20)/10-1,q=1.35*sqrt(max(.05,1-y*y/2.4)),z=-.3-((i*13)%7)/9;tube([[q*cos(a)*.95,y*.95,z],[.3*cos(a+b),y*.4,z-.1],[q*cos(b)*.95,-y*.7,z]],.014,mat('#8a5a4a',0,.6))}});
 },
 tick(t,r){r.m.forEach((m,i)=>{m.position.z+=sin(t*1.2+i*2)*.0006})}},

{id:'virus',name:'A virus that hunts bacteria',tags:['biology','dna'],lv:1,f:'#3f6f5a',i:'#ffffff',a:'#3f9a74',R:2.65,yaw:.5,pitch:.18,
 hook:'It looks like a moon lander, and it is not quite alive.',
 intro:'This is a bacteriophage, or phage. It lands on a bacterium, injects its DNA like a syringe, and the cell is tricked into building hundreds of copies until it bursts. It can\'t touch human cells.',
 fact:'There are thought to be around 10 million trillion trillion phages on Earth, more than every other living thing put together. In the ocean they kill a big share of all bacteria every single day.',
 parts:[
 ['head','Head',"A 20-sided shell made of repeated protein tiles. That shape is the easiest way to enclose lots of space using identical pieces.",[0,.75,0]],
 ['dna','Packed DNA',"The instructions, wound so tightly that the pressure inside is many times that of a champagne bottle. That pressure starts the injection.",[1.2,.65,0]],
 ['collar','Collar',"It joins head to tail and works as the cork, keeping the DNA in until the moment of landing.",[-1.1,.3,0]],
 ['sheath','Tail sheath',"A sleeve of protein rings that snaps shorter, driving the inner tube through the bacterium's wall. The one here squeezes and resets.",[0,-.15,0]],
 ['tube','Inner tube',"The needle. DNA shoots down this hollow tube and into the cell while the empty shell stays outside.",[1.0,-.3,0]],
 ['plate','Base plate',"The landing sensor. When enough legs have gripped, it changes shape and sets off the whole sequence.",[0,-.7,0]],
 ['legs','Tail fibres',"Six legs with tips that fit one particular kind of bacterium. Wrong species, no grip, and it drifts on by.",[0,-1.05,0]]],
 quiz:[["What does a phage inject into its target?","DNA","Poison","Oxygen","The cell then follows the virus's instructions."],["Why can't this virus infect you?","Its legs only fit certain bacteria","Your body is much too warm for it","It is too large to enter the body","Viruses need the right thing to grip."],["Why isn't a virus clearly 'alive'?","It can't copy itself without a host cell","It is made out of metal and plastic","It never contains any instructions","On its own it does nothing at all."]],
 build(P,r){
  P('head',0,()=>{const g=new T.IcosahedronGeometry(.78);const o=mesh(g,{...mat('#e8c15a',.15,.4),opacity:.42,edges:1},0,1.15,0);o.scale.y=1.2;o.rotation.y=.3});
  P('dna',0,()=>{const p=[];for(let i=0;i<=420;i++){const u=i/420,a=u*2*PI*13,y=-.55+u*1.1,q=.47*sqrt(max(.04,1-(y/.68)**2))*(.72+.28*cos(u*26));p.push(new T.Vector3(q*cos(a),1.15+y,q*sin(a)))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),700,.032,6),mat('#ff7f9f',.05,.45))});
  P('collar',0,()=>{cyl(.24,.09,mat('#f0903c',.1,.4),0,.2,0,'y',.24,6);cyl(.16,.12,mat('#f0903c',.1,.4),0,.11,0)});
  P('sheath',0,()=>{r.s=[];for(let i=0;i<11;i++)r.s.push(ring(.17,.06,mat(i%2?'#5fb6e8':'#8fd0f5',.05,.4),0,0,0))});
  P('tube',0,()=>{r.t=cyl(.065,1.5,mat('#f4f1e6',.1,.4),0,-.62,0)});
  P('plate',0,()=>{r.p=sub(()=>{cyl(.34,.1,mat('#d8573f',.1,.4),0,0,0,'y',.26,6);for(let i=0;i<6;i++){const a=i/6*2*PI;cyl(.025,.2,mat('#f0903c',.1,.4),.27*cos(a),-.13,.27*sin(a),'y',.008,8)}})});
  P('legs',0,()=>{r.l=[];for(let i=0;i<6;i++){const a=i/6*2*PI+PI/6;r.l.push(sub(g=>{tube([[.25,0,0],[.75,.62,0],[1.02,.82,0]],.032,mat('#c8e6a0',.05,.45));tube([[1.02,.82,0],[1.32,-.0,0],[1.55,-.62,0]],.026,mat('#c8e6a0',.05,.45));ball(.055,mat('#f4f1e6',0,.5),1.02,.82,0);ball(.05,mat('#f4f1e6',0,.5),1.55,-.62,0);g.rotation.y=a}))}});
  P('floor',[0,-1.5,0],()=>{const o=cyl(1.75,.1,{...mat('#9a7fc0',.05,.6),opacity:.55},0,-1.72,0,'y',1.75,56)});
 },
 tick(t,r){const c=t%6,k=c<2?0:c<2.35?(c-2)/.35:c<4.6?1:c<5.4?1-(c-4.6)/.8:0,L=1.2*(1-.42*k),by=.04-1.2-.02;r.s.forEach((o,i)=>{o.position.y=.03-i*L/10-(1.2-L)*1;o.scale.set(1+.22*k,1,1+.22*k)});r.p.position.y=by-.1;r.l.forEach(o=>o.position.y=by-.08+.02*sin(t*2));r.t.position.y=-.62-.5*k}},

{id:'eye',name:'Inside the eye',tags:['biology','light','senses'],lv:1,f:'#7fc4d8',i:'#08222c',a:'#1f86a8',R:2.0,yaw:-.75,pitch:.25,
 at:{cornea:[1.42,.35,.35],iris:[.98,.5,.4],lens:[.72,0,.35],retina:[-.75,.75,.35],nerve:[-1.75,-.25,0],muscle:[-.1,1.32,0],sclera:[-.35,-1.2,.45]},
 hook:'A camera that repairs itself and lies to you about the edges.',
 intro:'Light enters at the front, is focused by a clear window and a soft lens, and lands on a thin screen at the back. That screen turns it into nerve signals. The seeing itself happens in your brain.',
 fact:'You have a blind spot in each eye, where the nerve leaves. You never notice because your brain paints in a guess. Your sharp vision covers only an area about as wide as two thumbs held at arm\'s length.',
 parts:[
 ['cornea','Cornea',"The clear window at the front does about two thirds of the focusing. It has no blood vessels, so it takes oxygen straight from the air.",[1.0,0,0]],
 ['iris','Iris and pupil',"The coloured ring is a muscle. It widens or narrows the pupil, the hole in the middle, to control the light. Blue eyes have no blue pigment. It's scattered light, like the sky.",[.65,.35,0]],
 ['lens','Lens',"It fine-tunes the focus by changing shape: fatter for near things, flatter for far. It stiffens with age, which is why people need reading glasses in their forties.",[.3,-.1,.9]],
 ['retina','Retina',"The screen. Around 120 million rods handle dim light, and 6 million cones handle colour. The picture lands upside down.",[-.7,.3,0]],
 ['nerve','Optic nerve',"About a million fibres carry the signals to the brain. Where they leave there's no room for sensors. That's your blind spot.",[-1.0,-.2,0]],
 ['muscle','Eye muscles',"Six straps steer each eye. They're among the fastest muscles you have, flicking your gaze about three times a second.",[0,1.0,0]],
 ['sclera','Sclera',"The tough white shell. Most animals have dark ones. Our bright whites let others see where we're looking, which probably helps us cooperate.",[-.2,-1.0,-.4]]],
 quiz:[["Which part does most of the focusing?","The cornea","The retina","The iris","The lens only fine-tunes."],["Why do you have a blind spot?","The optic nerve leaves there","The lens casts a shadow there","The brain is too slow to see it","There's no room for sensors."],["Rods are mainly for…","dim light","seeing colour","moving the eye","Cones handle colour."]],
 build(P,r){
  P('sclera',0,()=>{const o=dome(1.28,mat('#f7f3ea',.05,.4),PI*.02+PI*.5,PI*1.42);const c=dome(1.24,mat('#c8553f',.05,.6),PI*.02+PI*.5,PI*1.42);for(const q of[o,c]){q.geometry=q.geometry.clone();const a=q.geometry.attributes.position,ix=q.geometry.index.array,keep=[];for(let i=0;i<ix.length;i+=3){const x=(a.getX(ix[i])+a.getX(ix[i+1])+a.getX(ix[i+2]))/3;if(x<.98)keep.push(ix[i],ix[i+1],ix[i+2])}q.geometry.setIndex(keep)}});
  P('retina',0,()=>{const q=dome(1.2,mat('#f0a06a',.05,.5),PI*.02+PI*.5,PI*1.42),a=q.geometry.attributes.position,ix=q.geometry.index.array,keep=[];for(let i=0;i<ix.length;i+=3){const x=(a.getX(ix[i])+a.getX(ix[i+1])+a.getX(ix[i+2]))/3;if(x<.35)keep.push(ix[i],ix[i+1],ix[i+2])}q.geometry.setIndex(keep);for(let i=0;i<6;i++){const a=i/6*2*PI+.3,p=[];for(let j=0;j<8;j++){const u=.12+j*.13,b=a+sin(j+i)*.12;p.push([-1.17*cos(u),1.17*sin(u)*sin(b),1.17*sin(u)*cos(b)])}if(p[6][2]<.35)tube(p,.012,mat('#b5342a',0,.5))}ball(.07,mat('#ffd98a',0,.5),-1.17,.12,0,.3)});
  P('cornea',0,()=>{lathe([[.98,.8],[1.15,.68],[1.32,.46],[1.42,.22],[1.45,0]],{...glass,opacity:.35})});
  P('iris',0,()=>{r.i=sub(()=>{const g=new T.RingGeometry(.27,.8,64,4).rotateY(PI/2);mesh(g,{...mat('#3f86c4',.1,.5),side:T.DoubleSide});for(let i=0;i<48;i++){const a=i/48*2*PI;const o=box(.012,.46,.016,mat(i%2?'#8fc6ee':'#245f96',0,.6),.012,.54*cos(a),.54*sin(a));o.rotation.x=a}});r.i.position.x=.95});
  P('lens',0,()=>{r.l=ball(.46,{...mat('#e6f6ff',.05,.05),opacity:.6},.66,0,0,.45,1,1);ring(.5,.045,mat('#c8553f',0,.6),.66,0,0,'x')});
  P('nerve',0,()=>{const o=cyl(.19,.75,mat('#f2dc9a',.05,.5),-1.58,-.18,0,'x');for(let i=0;i<7;i++){const a=i/7*2*PI;cyl(.03,.85,mat('#e0b85a',0,.5),-1.66,-.18+.1*cos(a),.1*sin(a),'x')}});
  P('muscle',0,()=>{for(const[y,z]of[[1,0],[-1,0],[0,-1]])tube([[.35,1.24*y,1.24*z],[-.3,1.36*y,1.36*z],[-1.1,.95*y,.95*z],[-1.75,.42*y,.42*z]],.085,mat('#cf4a44',.05,.5))});
  P('light',[0,0,0],()=>{r.y=[-.2,0,.2].map((h,i)=>{tube([[2.2,h*1.5,0],[1.4,h*1.25,0],[.66,h*.9,0],[-1.15,-h*.35+.0,0]],.014,glow('#fff27a',1.6));return ball(.04,glow('#ffffff',3),0,0,0)})},'lens');
 },
 tick(t,r){const k=.5+.5*sin(t*.8);r.i.scale.y=r.i.scale.z=1-.0*k;r.l.scale.x=.36+.2*k;r.y.forEach((b,i)=>{const h=[-.2,0,.2][i],u=(t*.55)%1,x=2.2-3.35*u;b.position.set(x,x>.66?mix2(h*.9,h*1.5,(x-.66)/1.54):mix2(-h*.35,h*.9,(x+1.15)/1.81),0)})}},

{id:'leaf',name:'Inside a leaf',tags:['biology','plants','energy'],lv:1,f:'#f0d36a',i:'#1f2a08',a:'#5c8a1f',R:2.2,yaw:.6,pitch:.4,
 at:{cuticle:[-.9,1.02,.6],epi:[.9,.86,.75],pal:[-.9,.4,.8],chl:[.35,.5,.86],spongy:[.95,-.35,.75],vein:[-.45,-.32,.8],stoma:[.25,-1.0,.4]},
 hook:'A solar-powered sugar factory, thinner than a fingernail.',
 intro:'This is a tiny block cut from a leaf. Light comes in from the top, carbon dioxide seeps in from below, water arrives by pipe, and sugar leaves by the pipe next door.',
 fact:'Leaves look green because chlorophyll makes poor use of green light and lets much of it bounce off. In autumn trees take the chlorophyll back, and the yellows that were there all along finally show.',
 parts:[
 ['cuticle','Waxy coat',"A thin layer of wax stops the leaf drying out. It's why water beads on a cabbage leaf.",[0,1.15,0]],
 ['epi','Skin cells',"Clear, flat cells on the top and bottom. They protect the leaf but let light straight through, like window glass.",[0,.75,0]],
 ['pal','Palisade cells',"Tall cells packed side by side near the light. This is where most of the sugar is made.",[-.2,.35,0]],
 ['chl','Chloroplasts',"The green dots that do the work. Like mitochondria, they were once free-living bacteria. In strong light they shuffle to the sides to avoid sunburn.",[0,.35,1.0]],
 ['spongy','Spongy layer',"Loose cells with air gaps between them, so carbon dioxide can drift to every cell. From the inside, a leaf is mostly air pockets.",[.4,-.2,0]],
 ['vein','Vein',"Two sets of pipes. The blue one brings water up from the roots. The orange one carries sugar away to wherever it's needed.",[-1.1,-.2,.5]],
 ['stoma','Stoma',"A tiny mouth with two lips. It opens to let carbon dioxide in, but water escapes too. In a drought it stays shut, and growth stops.",[0,-.95,0]]],
 quiz:[["What is a stoma's job?","Letting gases in and out","Catching insects to eat","Soaking up rain from above","Carbon dioxide in, oxygen and water out."],["Why are palisade cells near the top?","That's where the light is strongest","They need to stay cool and dry","They hold up the weight of the leaf","Most sugar is made there."],["What do the two pipes in a vein carry?","Water one way, sugar the other","Oxygen one way, soil the other","Air in, sunlight out","Water up from the roots, sugar to the rest."]],
 build(P,r){
  const gc=mat('#86c25a',.03,.5),ep={...mat('#dcefb0',.03,.35),opacity:.6},cl=mat('#1f7a34',.03,.5);
  P('cuticle',0,()=>{box(2.5,.05,1.7,{...mat('#fff7c2',.05,.15),opacity:.6},0,1.02,0)});
  P('epi',0,()=>{for(let i=0;i<5;i++)for(let j=0;j<3;j++)box(.47,.17,.53,ep,-1+i*.5,.89,-.56+j*.56);for(let i=0;i<5;i++)for(let j=0;j<3;j++)if(!(i==2&&j==1)&&!(i==2&&j==2))box(.47,.15,.53,ep,-1+i*.5,-1.0,-.56+j*.56)});
  const pc=[];P('pal',0,()=>{for(let i=0;i<8;i++)for(let j=0;j<5;j++){const x=-1.08+i*.31,z=-.66+j*.33;pc.push([x,z]);mesh(new T.CapsuleGeometry(.13,.58,6,16),{...gc,opacity:.42},x,.38,z)}});
  const sp=[[1.0,-.2,.55],[.55,-.45,.6],[1.02,-.68,.35],[.6,-.12,.05],[.98,-.3,-.35],[.5,-.65,-.3],[.05,-.35,-.55],[-.95,-.72,.5],[-1.02,-.2,-.35],[-.55,-.7,-.4],[-1.0,-.7,-.55],[.05,-.12,.1],[-.35,-.78,.35]];
  P('chl',0,()=>{let n=0;for(const[x,z]of pc)for(let k=0;k<6;k++){const a=k*2.2+n++;ball(.045,cl,x+.105*cos(a),.08+k*.12,z+.105*sin(a),1,.6,1)}for(const[x,y,z]of sp)for(let k=0;k<5;k++){const a=k*1.26,b=(k%3-1)*.7;ball(.05,cl,x+.2*cos(a)*cos(b),y+.17*sin(b),z+.2*sin(a)*cos(b),1,.7,1)}});
  P('spongy',0,()=>{for(const[x,y,z]of sp)ball(.23,{...mat('#a5d678',.03,.5),opacity:.5},x,y,z,1.05,.85,1)});
  P('vein',0,()=>{for(let i=0;i<4;i++)cyl(.075,1.72,mat('#4f9fd8',.05,.4),-.62+(i%2)*.17,-.2-floor(i/2)*.16,0,'z',.075,18);for(let i=0;i<4;i++)cyl(.06,1.72,mat('#ee9440',.05,.4),-.6+(i%2)*.14,-.5-floor(i/2)*.13,0,'z',.06,18);r.w=[0,1,2].map(()=>ball(.04,glow('#d5ecff',1.5),0,0,0));r.s=[0,1,2].map(()=>ball(.04,glow('#ffe0b0',1.5),0,0,0))});
  P('stoma',0,()=>{r.g=[-1,1].map(e=>{const o=mesh(new T.TorusGeometry(.24,.085,12,28,PI*.92).rotateX(PI/2),mat('#4f9c46',.03,.45),0,-1,.28);o.rotation.y=e>0?-PI*.46+PI/2+PI:-PI*.46+PI/2;return o});r.c=[];for(let i=0;i<5;i++)r.c.push(ball(.045,glow(i%2?'#8fd8ff':'#ffffff',.9),0,0,0))});
 },
 tick(t,r){r.w.forEach((o,i)=>o.position.set(-.45,-.12,-.86+((t*.4+i/3)%1)*1.72));r.s.forEach((o,i)=>o.position.set(-.46,-.44,.86-((t*.3+i/3)%1)*1.72));const k=.75+.25*sin(t*.7);r.g.forEach((o,i)=>o.position.x=(i?1:-1)*.06*k*(1));r.c.forEach((o,i)=>{const u=(t*.3+i/5)%1;o.position.set(.05*sin(i*3+t),i%2?mix2(-.7,-1.6,u):mix2(-1.6,-.55,u),.28+.05*cos(i*2))})}}
);
const mix2=(a,b,k)=>a+(b-a)*k;

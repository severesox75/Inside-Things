'use strict';
/* More 3D models, built from the same blocks as machines.js, then tags, levels and quizzes for every model. */
function wedge(pts,m,from,len,ax='x'){const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[1],p[0])),64,from,len);if(ax=='x')g.rotateZ(-PI/2);if(ax=='z')g.rotateX(PI/2);return mesh(g,{...m,side:T.DoubleSide},0,0,0)}
machines.push(
{id:'rocket-engine',name:'Rocket engine',f:'#1f2a5a',i:'#ffffff',a:'#4f6fe0',R:2.75,yaw:.6,pitch:.12,at:{cool:[.35,-.3,.32],nozzle:[-.35,-.9,.45]},
 hook:'A controlled explosion that must never touch the walls.',
 intro:'A rocket carries its fuel and its own oxygen, burns them in a small chamber and squirts the gas out of a bell. Pushing gas down pushes the rocket up. No air needed.',
 fact:'The five main engines of the Saturn V drank about 13 tonnes of propellant every second. The pumps for one engine alone needed as much power as dozens of railway locomotives.',
 parts:[
 ['pumps','Turbopumps',"These force fuel and oxygen in against huge pressure. Small turbines drive them at tens of thousands of turns a minute, with a deep-freeze liquid on one side and flame on the other.",[-1.1,.5,.4]],
 ['pre','Preburner',"A small burner that makes hot gas just to spin the pumps. Clever engines send that gas on to the main chamber so nothing is wasted.",[1.1,.75,.3]],
 ['inj','Injector plate',"Hundreds of tiny holes spray fuel and oxygen into each other as a fine mist. A bad pattern makes the flame scream and can shake an engine apart in milliseconds.",[0,.95,0]],
 ['chamber','Combustion chamber',"Here it burns at over 3,000 °C, hot enough to melt the walls themselves. They survive because something very cold is always running through them.",[0,.3,0]],
 ['cool','Cooling channels',"Before being burned, the freezing fuel runs through hundreds of thin tubes in the walls. It keeps the metal alive and arrives warmed up, ready to burn.",[0,-.15,-1.1]],
 ['nozzle','Nozzle bell',"The gas squeezes through the narrow throat at the speed of sound. Then the widening bell lets it expand and speed up to several times that.",[0,-.75,0]],
 ['gimbal','Gimbal',"The whole engine swivels a few degrees on this joint. That's how a tall rocket balances, like you balancing a broom on your hand.",[0,1.45,0]],
 ['flame','Exhaust',"All the thrust comes from throwing this mass downwards very fast. The faster the exhaust, the less fuel the trip needs.",[0,-1.3,0]]],
 build(P,r){
  const prof=[[.75,.3],[.45,.33],[.25,.3],[.05,.17],[-.1,.17],[-.4,.36],[-.8,.56],[-1.3,.74]];
  P('gimbal',0,()=>{cyl(.42,.1,steel,0,1.62,0);mesh(new T.SphereGeometry(.17,24,16),steel,0,1.42,0);cyl(.1,.34,dark,0,1.22,0);for(const a of[0,2]){const o=cyl(.04,.95,steel,.55*cos(a),1.15,.55*sin(a));o.rotation.z=.5*cos(a);o.rotation.x=-.5*sin(a)}});
  P('inj',0,()=>{cyl(.34,.1,copper,0,.98,0);mesh(new T.SphereGeometry(.33,28,14,0,2*PI,0,PI/2),mat('#9aa3b2',.8,.35,{opacity:.55}),0,1.02,0);for(let k=1;k<4;k++)for(let i=0;i<k*6;i++)cyl(.018,.05,black,k*.09*cos(i/k/6*2*PI),.92,k*.09*sin(i/k/6*2*PI))});
  P('chamber',0,()=>{wedge([[.9,.3],[.75,.3],[.45,.33],[.25,.3],[.05,.17],[-.1,.17]].map(p=>[p[0],p[1]]),mat('#c98a56',.8,.35),PI*.35,PI*1.5,'y');r.core=mesh(new T.SphereGeometry(.22,20,16),glow('#ffb347',2.2),0,.55,0);r.core.scale.y=1.4});
  P('nozzle',0,()=>{lathe([[-.1,.17],[-.4,.36],[-.8,.56],[-1.3,.74]],mat('#7f8896',.85,.35,{opacity:.62}),'y');for(const[y,q]of[[-.55,.445],[-.9,.605],[-1.3,.745]])ring(q,.022,steel,0,y,0)});
  P('cool',0,()=>{for(let i=0;i<30;i++){const a=i/30*2*PI;tube(prof.map(([y,q])=>[(q+.03)*cos(a),y,(q+.03)*sin(a)]),.012,mat('#6ec1f0',.4,.35))}});
  P('pumps',0,()=>{for(const[x,z,c]of[[-.75,.3,'#5aa9e6'],[-.7,-.35,'#e07a5a']]){cyl(.2,.42,mat(c,.5,.35),x,.65,z);cyl(.25,.1,steel,x,.65,z);cyl(.12,.3,dark,x,.98,z);r.sp=[...(r.sp||[]),sub(g=>{for(let i=0;i<5;i++){const o=box(.3,.06,.03,steel,0,0,0);o.rotation.y=i/5*PI}g.position.set(x,1.16,z)})];tube([[x,.44,z],[x,.2,z],[x*.55,.05,z*.5],[-.3,-.1,z*.3]],.05,mat(c,.5,.35));tube([[x,1.0,z],[x*.7,1.2,z],[-.2,1.15,z*.2]],.05,mat(c,.5,.35))}});
  P('pre',0,()=>{cyl(.17,.4,mat('#d9a83e',.8,.3),.7,.8,.1);mesh(new T.SphereGeometry(.17,20,14),mat('#d9a83e',.8,.3),.7,1.0,.1);mesh(new T.SphereGeometry(.17,20,14),mat('#d9a83e',.8,.3),.7,.6,.1);tube([[.7,.5,.1],[.65,.3,.1],[.4,.45,.05],[.3,.6,0]],.05,steel)});
  P('flame',0,()=>{r.fl=[['#ff8a2b',.68,1.5,.35],['#ffd873',.45,1.2,.5],['#ffffff',.2,.8,.8]].map(([c,q,h,o])=>{const f=mesh(new T.ConeGeometry(q,h,32,1,true).rotateX(PI).translate(0,-h/2,0),{...glow(c,1.8),opacity:o},0,-1.3,0);f.castShadow=false;return f})});
 },
 tick(t,r){r.sp.forEach(s=>s.rotation.y=t*14);r.fl.forEach((f,i)=>{f.scale.y=1+.08*sin(t*31+i*2)+.05*sin(t*47);f.scale.x=f.scale.z=1+.03*sin(t*39+i)});r.core.scale.x=1+.05*sin(t*30)}},

{id:'moon-rocket',name:'Moon rocket',f:'#8fcdf0',i:'#06243a',a:'#1f7fc0',R:2.75,yaw:.5,pitch:.3,
 hook:'Mostly fuel, with three people on top.',
 intro:'This is laid out like the Saturn V that went to the Moon: three rockets stacked up. Each burns out and drops away, so the next has less to push. Only the tiny cone at the tip came home.',
 fact:'It stood about 110 metres tall and weighed close to 3,000 tonnes at lift-off. The capsule that splashed down weighed about five.',
 parts:[
 ['s1','First stage',"Five huge engines lift everything through the thickest air. It's empty in under three minutes and falls into the ocean from around 65 km up.",[-1.2,0,0]],
 ['s2','Second stage',"It burns liquid hydrogen, the lightest fuel there is, for about six minutes. By the end the ship is almost at orbital speed.",[-.45,0,0]],
 ['s3','Third stage',"One engine finishes the climb into orbit. Hours later it fires again to throw the astronauts towards the Moon.",[.25,0,0]],
 ['lem','Lunar lander',"A spidery craft that rides folded in a cone. It only ever flies in space, so it needs no streamlining. Its bottom half stays on the Moon.",[.55,1.1,0]],
 ['sm','Service module',"The ship's utility room: main engine, oxygen, power and fuel for getting home. It was a tank in here that blew up on Apollo 13.",[.95,0,0]],
 ['cm','Command module',"Home for three people for more than a week, with about as much room as a large car. Its curved base burns away slowly to survive the 40,000 km/h return.",[1.35,0,0]],
 ['les','Escape tower',"A small rocket on a stick. If the big one failed at launch, this would yank the crew clear in seconds. It was dropped once it was no longer needed.",[1.75,0,0]]],
 build(P,r){
  const w=mat('#f6f5f0',.05,.45),bk=mat('#1d1e22',.1,.5),bell=(x,y,z,k)=>lathe([[0,.05*k],[-.08*k,.05*k],[-.3*k,.15*k]],mat('#5a5e68',.8,.35),'x',x,y,z);
  P('s1',0,()=>{cyl(.42,1.7,w,-1.55,0,0,'x');for(const x of[-2.3,-1.55,-.8])cyl(.424,.14,bk,x,0,0,'x');for(let i=0;i<4;i++){const a=i/4*2*PI+PI/4;bell(-2.38,.3*cos(a),.3*sin(a),1.15);const o=ext([[-2.4,.4],[-2.4,.72],[-2.25,.72],[-2.0,.4]],.02,w,0,0,0);o.rotation.x=a+PI/4}bell(-2.38,0,0,1.15)});
  P('s2',0,()=>{cyl(.42,1.05,w,-.1,0,0,'x');cyl(.424,.12,bk,-.55,0,0,'x');for(let i=0;i<4;i++){const a=i/4*2*PI;bell(-.6,.22*cos(a),.22*sin(a),.7)}bell(-.6,0,0,.7)});
  P('s3',0,()=>{lathe([[.45,.42],[.68,.29]],w);cyl(.29,.75,w,1.05,0,0,'x');cyl(.294,.08,bk,1.35,0,0,'x');bell(.72,0,0,.75)});
  P('shroud',[.55,.35,0],()=>{lathe([[1.42,.29],[1.85,.19]],shell('#ffffff',.3))},'lem');
  P('lem',0,()=>{cyl(.15,.12,gold,1.52,0,0,'x',.15,8);mesh(new T.DodecahedronGeometry(.11),mat('#c9ccd2',.5,.5),1.66,0,0);for(let i=0;i<4;i++){const a=i/4*2*PI+PI/4;tube([[1.55,.13*cos(a),.13*sin(a)],[1.47,.2*cos(a),.2*sin(a)],[1.43,.21*cos(a),.21*sin(a)]],.008,steel);cyl(.03,.01,gold,1.425,.21*cos(a),.21*sin(a),'x')}});
  P('sm',0,()=>{cyl(.19,.36,mat('#d5d9df',.7,.3),2.03,0,0,'x');bell(1.86,0,0,.5);for(let i=0;i<4;i++){const a=i/4*2*PI;box(.06,.03,.05,bk,2.08,.205*cos(a),.205*sin(a))}});
  P('cm',0,()=>{lathe([[2.22,0],[2.215,.19],[2.24,.195],[2.44,.06],[2.45,0]],mat('#b9bec7',.85,.3))});
  P('les',0,()=>{for(let i=0;i<3;i++){const a=i/3*2*PI;tube([[2.42,.07*cos(a),.07*sin(a)],[2.6,.03*cos(a),.03*sin(a)]],.007,w)}cyl(.035,.3,w,2.75,0,0,'x');lathe([[2.9,.035],[2.98,0]],w)});
 },tick(){}},

{id:'space-telescope',name:'Space telescope',f:'#33265c',i:'#ffffff',a:'#7a5be0',R:2.35,yaw:.55,pitch:.35,at:{second:[0,.95,1.5],shield:[.75,-.05,.7],mirror:[.45,1.3,.1],instr:[-.2,1.4,-.36],solar:[0,-.75,-1.2]},
 hook:'A gold mirror hiding behind a tennis-court-sized parasol.',
 intro:'Modelled on James Webb. It looks for faint warmth from the first galaxies, so it must be colder than what it hunts. A giant sunshield keeps one side baking and the other near −233 °C.',
 fact:'It was too wide for any rocket, so it launched folded up like origami. Hundreds of release devices had to work perfectly, with no chance of repair 1.5 million km away.',
 parts:[
 ['mirror','Main mirror',"Eighteen hexagons act as one mirror 6.5 metres across. Each can be nudged by steps far smaller than a virus until all their images land on top of one another.",[0,.45,.2]],
 ['second','Second mirror',"This small mirror hangs out in front on three legs. It bounces the gathered light back through the hole in the middle of the big one.",[0,.35,1.3]],
 ['instr','Instruments',"Cameras and light-splitters sit behind the mirror. One has its own fridge, cooling it to about 7 degrees above absolute zero.",[0,.55,-1.1]],
 ['shield','Sunshield',"Five sheets, each about as thin as a human hair, with gaps between. Heat leaks out sideways through the gaps, so each layer is far colder than the last.",[0,-.4,0]],
 ['bus','Spacecraft bus',"The warm side's control room: computer, radio, fuel and steering. It must point the telescope as steadily as a laser on a coin many kilometres away.",[0,-1.2,0]],
 ['solar','Solar panel',"It always faces the Sun and makes about 2 kilowatts, roughly what an electric kettle uses. That runs the entire observatory.",[0,-1.2,-1.1]]],
 build(P,r){
  const au=mat('#ffcb52',.7,.3);
  P('mirror',0,()=>{const S=.2,h=[];for(let q=-2;q<=2;q++)for(let k=-2;k<=2;k++)if(abs(q+k)<=2&&(q||k))h.push([q,k]);for(const[q,k]of h){const x=S*1.5*q*1.02,y=S*sqrt(3)*(k+q/2)*1.02;const o=mesh(new T.CylinderGeometry(S*.96,S*.96,.04,6).rotateY(PI/2).rotateX(PI/2),au,x,y+.95,.06*(x*x+y*y));o.rotation.y=-x*.12;o.rotation.x=y*.12}box(.9,.9,.06,dark,0,.95,-.08)});
  P('second',0,()=>{cyl(.11,.04,au,0,.95,1.45,'z');cyl(.13,.05,dark,0,.95,1.49,'z');for(const[x,y]of[[0,1.8],[-.7,.35],[.7,.35]])tube([[x,y,.08],[0,.95+(y-.95)*.12,1.47]],.014,dark)});
  P('instr',0,()=>{box(.75,.6,.45,mat('#50545f',.5,.5),0,.95,-.36);box(.5,.2,.3,mat('#8a909c',.7,.4),0,1.32,-.36);cyl(.1,.2,dark,0,.95,0,'z')});
  P('shield',0,()=>{for(let i=0;i<5;i++){const k=1-i*.03,o=ext([[0,1.75*k],[.95*k,.7*k],[.95*k,-.7*k],[0,-1.75*k],[-.95*k,-.7*k],[-.95*k,.7*k]],.006,mat(i?'#d9cbe6':'#e8c8d8',.75,.28),0,-.02-i*.07,.1);o.geometry.rotateX(PI/2)}cyl(.07,.55,dark,0,.1,-.1)});
  P('bus',0,()=>{box(.65,.26,.65,mat('#b98c3a',.7,.4),0,-.55,0);const d=mesh(new T.SphereGeometry(.2,24,10,0,2*PI,0,1),mat('#e9ebee',.4,.4),0,-.86,.1);d.rotation.x=PI;cyl(.012,.2,steel,0,-.75,.1)});
  P('solar',0,()=>{for(let i=0;i<4;i++){box(.6,.02,.24,mat('#27357e',.4,.3),0,-.62-i*.06,-.5-i*.25);box(.6,.022,.01,steel,0,-.62-i*.06,-.5-i*.25)}});
 },tick(){}},

{id:'mars-rover',name:'Mars rover',f:'#d9784a',i:'#210d04',a:'#b84e1f',R:2.1,yaw:.65,pitch:.3,
 hook:'A robot geologist the size of a car, with no one to call.',
 intro:'Signals take 3 to 22 minutes to reach Mars, so nobody can steer this live. Each day it gets a plan from Earth, then drives, drills and photographs rocks on its own.',
 fact:'The rovers Curiosity and Perseverance were lowered on cables from a hovering rocket platform called a sky crane, because the car-sized robots were too heavy for airbags.',
 parts:[
 ['mast','Mast and cameras',"Two eyes set apart give it depth vision. One instrument fires a laser at rocks up to 7 metres away and reads the flash to learn what they're made of.",[0,1.05,0]],
 ['arm','Robot arm',"It reaches out about 2 metres with a drill and a close-up camera. Perseverance uses its drill to seal finger-sized rock cores in tubes.",[1.2,.25,0]],
 ['wheels','Wheels',"Each has its own motor, and all six are solid metal, since a flat tyre would end the mission. Top speed is a gentle 0.15 km/h.",[0,-.6,0]],
 ['susp','Rocker suspension',"Linked arms with no springs let each wheel climb over a rock as tall as itself while the body stays nearly level.",[0,-.1,1.0]],
 ['power','Nuclear battery',"Plutonium gives off steady heat, which is turned directly into about 110 watts of electricity. It works through nights, winters and dust storms.",[-1.2,.4,0]],
 ['body','Body',"A heated box protects the computers from nights of −90 °C. There are two identical computers, in case one fails.",[0,.35,0]],
 ['antenna','Antennas',"The six-sided dish talks straight to Earth, slowly. For big pictures it passes data to orbiters flying overhead.",[-.4,1.15,-.6]]],
 build(P,r){
  const w=mat('#efece4',.05,.5),al=mat('#b9bdc4',.8,.35);
  P('body',0,()=>{box(1.5,.38,.95,w,0,.2,0);box(1.5,.03,.98,mat('#cfcabb',.2,.5),0,.41,0);for(let i=0;i<3;i++)box(.2,.05,.2,dark,-.4+i*.35,.44,.25)});
  P('mast',0,()=>{cyl(.045,.85,al,.6,.85,.3);r.head=sub(g=>{box(.2,.2,.42,w,0,0,0);for(const z of[-.12,.12]){cyl(.045,.06,black,.12,-.02,z,'x')}cyl(.06,.05,mat('#3a5f8f',.4,.2),.12,.06,0,'x');g.position.set(.6,1.36,.3)})});
  P('arm',0,()=>{r.arm=sub(g=>{const a=[.0,0,0],b=[.62,.42,0],c=[1.0,-.05,0];tube([a,b],.05,al);tube([b,c],.045,al);for(const p of[a,b,c])mesh(new T.SphereGeometry(.08,18,12),dark,...p);cyl(.14,.16,al,1.0,-.16,0);cyl(.03,.2,steel,1.0,-.32,0);box(.12,.1,.12,black,1.12,-.14,.1);g.position.set(.78,.2,-.25)})});
  P('wheels',0,()=>{r.wh=[];for(const z of[-.72,.72])for(const x of[-.9,0,.9]){r.wh.push(sub(g=>{cyl(.27,.24,mat('#8d929a',.85,.4),0,0,0,'z',.27,36,true);const o=g.children[0];o.material.side=T.DoubleSide;for(let i=0;i<20;i++){const a=i/20*2*PI;const q=box(.02,.035,.25,al,.275*cos(a),.275*sin(a),0);q.rotation.z=a}for(let i=0;i<3;i++){const q=box(.5,.03,.04,dark,0,0,0);q.rotation.z=i/3*PI}cyl(.07,.14,dark,0,0,0,'z');g.position.set(x,-.5,z)}))}});
  P('susp',0,()=>{for(const z of[-.58,.58]){tube([[.9,-.5,z],[.72,-.05,z],[.05,.12,z],[-.42,-.12,z]],.035,al);tube([[0,-.5,z],[-.1,-.2,z],[-.42,-.12,z],[-.78,-.15,z],[-.9,-.5,z]],.035,al);cyl(.07,.12,dark,.05,.12,z,'z');cyl(.06,.1,dark,-.42,-.12,z,'z')}});
  P('power',0,()=>{sub(g=>{cyl(.17,.55,mat('#d8d5cb',.3,.5),0,0,0,'x');for(let i=0;i<8;i++){const o=box(.55,.17,.015,w,0,0,0),a=i/8*2*PI;o.position.set(0,.24*cos(a),.24*sin(a));o.rotation.x=a}g.position.set(-1.08,.42,0);g.rotation.z=-.45})});
  P('antenna',0,()=>{cyl(.02,.2,steel,-.35,.52,-.3);const o=mesh(new T.CylinderGeometry(.24,.24,.03,6),mat('#e9e6dc',.2,.4),-.35,.66,-.3);o.rotation.x=.5;o.rotation.z=.3;cyl(.04,.28,mat('#9a9da5',.4,.4),-.55,.56,.25)});
 },
 tick(t,r){r.wh.forEach(w=>w.rotation.z=-t*.7);r.head.rotation.y=.7*sin(t*.5);r.arm.rotation.z=.12*sin(t*.7)}},

{id:'space-station',name:'Space station',f:'#1a4f7a',i:'#ffffff',a:'#2f86c9',R:2.75,yaw:.5,pitch:.5,at:{solar:[-1.9,.3,.9],rad:[.55,.2,-.85],truss:[1.2,.35,0],mods:[0,.15,-1.0],lab:[.75,.12,.92]},
 hook:'A football-field-sized house doing 28,000 km/h.',
 intro:'The International Space Station circles Earth every 90 minutes or so, about 400 km up. It was built in orbit piece by piece, from parts that mostly first met each other in space.',
 fact:'People have lived there without a break since November 2000. The crew sees about 16 sunrises and sunsets each day.',
 parts:[
 ['truss','Truss',"The 109-metre backbone. It holds the panels and radiators, and a robot arm rides along it on rails like a tiny train.",[0,.35,0]],
 ['solar','Solar wings',"They turn to follow the Sun. For about a third of each orbit the station is in shadow and lives on batteries charged in daylight.",[0,1.05,0]],
 ['rad','Radiators',"In a vacuum, getting rid of heat is harder than keeping warm. Ammonia carries it to these panels, which glow it away as infrared. They're kept edge-on to the Sun.",[0,-.2,-1.1]],
 ['mods','Living modules',"The pressurised part has about as much room as a six-bedroom house. The crew exercise about two hours a day here to protect bones and muscles.",[0,-.6,0]],
 ['lab','Laboratories',"Flames burn as balls and crystals grow more evenly here. With no 'down', scientists can study things that gravity normally hides.",[0,-.45,1.1]],
 ['cupola','Cupola',"A seven-window dome facing Earth. It's for watching robot arms and visiting ships, and it's everybody's favourite spot.",[.35,-1.2,.35]],
 ['ship','Docked capsule',"There's always a ride home attached. If something goes badly wrong, the crew can climb in and be back on Earth within hours.",[0,-.5,1.9]]],
 build(P,r){
  const w=mat('#ecebe6',.25,.45),al=mat('#c4c8cf',.75,.35),pv=mat('#2a3c8c',.45,.3);
  P('truss',0,()=>{for(const y of[-.06,.06])for(const z of[-.06,.06])box(4.7,.015,.015,al,0,.3+y,z);for(let i=0;i<=30;i++){const x=-2.35+i*4.7/30;box(.012,.13,.13,mat('#d3d6da',.6,.4),x,.3,0)}for(const x of[-.9,.9])box(.2,.2,.2,w,x,.3,0)});
  P('solar',0,()=>{r.w=[];for(const x of[-2.2,-1.6,1.6,2.2])r.w.push(sub(g=>{for(const s of[-1,1]){for(const d of[-.12,.12]){box(.2,.012,1.35,pv,d,0,s*.85);for(let i=0;i<9;i++)box(.2,.014,.008,mat('#d9a94a',.6,.4),d,0,s*(.22+i*.158))}box(.02,.02,1.4,al,0,0,s*.84)}g.position.set(x,.3,0)}))});
  P('rad',0,()=>{for(const x of[-.55,.55])for(let i=0;i<3;i++){box(.24,.012,.85,mat('#ffffff',.05,.35),x+(i-1)*.0,.18-i*.0,-.55);box(.25,.014,.01,al,x,.18,-.3-i*.25)}});
  P('mods',0,()=>{cyl(.15,.75,w,0,0,-.2,'z');cyl(.16,.7,mat('#d9d5c8',.3,.5),0,0,-.95,'z');cyl(.11,.4,w,0,0,-1.5,'z');cyl(.13,.42,w,.36,0,-.1,'x');cyl(.13,.42,w,-.36,0,-.1,'x');for(const z of[-.6,-1.28])cyl(.12,.08,dark,0,0,z,'z');for(const e of[-1,1])box(.55,.01,.18,pv,e*.4,0,-1.05)});
  P('lab',0,()=>{cyl(.15,.6,w,0,0,.5,'z');cyl(.145,.85,w,.6,0,.92,'x');cyl(.14,.5,mat('#dfe3e8',.4,.4),-.42,0,.92,'x');cyl(.16,.28,al,0,0,.94,'z');box(.3,.05,.3,mat('#e6e2d6',.2,.5),1.2,-.06,.92)});
  P('cupola',0,()=>{cyl(.07,.07,al,.3,-.17,-.1,'y',.12,6);for(let i=0;i<6;i++){const a=i/6*2*PI+PI/6;mesh(new T.CircleGeometry(.03,12),glow('#9fd8ff',.6),.3+.1*cos(a),-.17,-.1+.1*sin(a)).rotation.y=-a+PI/2}cyl(.045,.01,glow('#9fd8ff',.6),.3,-.21,-.1)});
  P('ship',0,()=>{lathe([[1.1,.05],[1.14,.09],[1.32,.16],[1.36,.15]],w,'z');cyl(.15,.24,mat('#2b2d33',.3,.5),0,0,1.48,'z')});
 },
 tick(t,r){r.w.forEach(w=>w.rotation.x=.45*sin(t*.35))}},

{id:'fusion-reactor',name:'Fusion reactor',f:'#e9738f',i:'#2a0611',a:'#c2375a',R:2.6,yaw:.55,pitch:.45,at:{plasma:[1.35,0,.15],tf:[0,.35,1.8],cs:[0,.95,0],vessel:[.5,.45,1.15],pf:[-.6,.75,1.85],div:[.95,-.55,.4]},
 hook:'A bottle for a star, made of magnetism.',
 intro:'To fuse hydrogen on Earth you need about 150 million °C. No material can hold that, so a tokamak hangs the hot gas in a ring of magnetic field and keeps it off the walls.',
 fact:'The hottest and nearly the coldest places in the solar system would sit a few metres apart: plasma ten times hotter than the Sun\'s core, and magnets chilled to about −269 °C.',
 parts:[
 ['plasma','Plasma',"Gas so hot that its atoms have come apart into nuclei and electrons. Because those carry charge, magnetic fields can grip them.",[0,1.35,0]],
 ['tf','Ring magnets',"These big D-shaped superconductors make the main field, running the long way round the ring. Charged particles spiral along it instead of flying into the wall.",[0,0,0]],
 ['cs','Central magnet',"A changing current here drives a current of millions of amps through the plasma, like a giant transformer. That heats it and twists the field so it holds together.",[0,1.5,0]],
 ['pf','Shaping magnets',"The big horizontal rings squeeze and steer the plasma. Computers adjust them thousands of times a second to stop it wobbling into the side.",[0,-1.1,0]],
 ['vessel','Vacuum vessel',"An airtight steel ring. The gas inside is far thinner than air, so even at these temperatures it couldn't melt its way out. If it touches the wall it simply goes out.",[0,.55,0]],
 ['div','Divertor',"The exhaust pipe. It pulls out spent helium and takes heat loads like those on a spacecraft re-entering the atmosphere, so it's made of tungsten.",[0,-.6,0]]],
 build(P,r){
  const from=PI*.72,len=PI*1.5,tor=(R,q,m,yk=1.35,f=from,l=len)=>{const pts=[];for(let i=0;i<=32;i++){const a=i/32*2*PI;pts.push([q*yk*sin(a),R+q*cos(a)])}return wedge(pts,m,f,l,'y')};
  P('plasma',0,()=>{tor(1.02,.33,{...glow('#ff8ad0',1.1),opacity:.6},1.35,0,2*PI).castShadow=false;tor(1.02,.2,{...glow('#fff0fa',1.8),opacity:.7},1.35,0,2*PI).castShadow=false;r.i=[];for(let i=0;i<26;i++){const o=mesh(new T.SphereGeometry(.028,8,6),glow('#ffffff',3));o.castShadow=false;r.i.push(o)}});
  P('vessel',0,()=>{tor(1.02,.45,mat('#9aa3b0',.8,.35),1.35)});
  P('div',0,()=>{wedge([[-.5,.82],[-.56,.9],[-.52,1.02],[-.56,1.14],[-.48,1.22]],mat('#4b4f5a',.9,.4),from,len,'y')});
  P('tf',0,()=>{for(let i=0;i<13;i++){const a=from+len*(i+.5)/13;const s=new T.Shape(),h=new T.Path();s.moveTo(.36,-.85);s.lineTo(.36,.85);s.bezierCurveTo(1.3,1.35,1.85,.6,1.85,0);s.bezierCurveTo(1.85,-.6,1.3,-1.35,.36,-.85);h.moveTo(.48,-.72);h.bezierCurveTo(1.25,-1.12,1.7,-.5,1.7,0);h.bezierCurveTo(1.7,.5,1.25,1.12,.48,.72);h.lineTo(.48,-.72);s.holes.push(h);const o=ext(s,.13,mat('#e39a4a',.6,.4),0,0,0,.01);o.rotation.y=-PI/2+a}});
  P('cs',0,()=>{for(let i=0;i<6;i++)cyl(.27,.27,mat(i%2?'#4d7fc4':'#5f92d6',.5,.4),0,-.75+i*.3,0)});
  P('pf',0,()=>{for(const[y,q]of[[1.25,.75],[-1.25,.75],[.75,1.95],[-.75,1.95]]){const o=mesh(new T.TorusGeometry(q,.07,12,64,len).rotateX(PI/2),mat('#3e8f7a',.5,.4),0,y,0);o.rotation.y=from+len-PI/2}});
 },
 tick(t,r){r.i.forEach((o,i)=>{const a=t*2.4+i/26*2*PI,b=a*3+i*1.7,q=.22;o.position.set((1.02+q*cos(b))*cos(a),q*1.35*sin(b),(1.02+q*cos(b))*sin(a))})}},

{id:'particle-detector',name:'Particle detector',f:'#f4cc3f',i:'#241a02',a:'#b98a00',R:2.45,yaw:.65,pitch:.25,at:{beam:[1.9,0,0],track:[.85,-.1,.34],ecal:[1,-.17,.51],hcal:[1.1,-.25,.76],mag:[1.2,-.32,.99],muon:[1.3,-.46,1.41],ev:[0,.3,.2]},
 hook:'A camera the size of a building for things too small to see.',
 intro:'Two beams of protons meet head-on at almost light speed. The energy turns into new particles that last for almost no time. The detector is an onion: each layer catches a different kind.',
 fact:'The Large Hadron Collider makes up to about a billion collisions a second in each big detector. Nearly all are thrown away within microseconds, keeping only a tiny, interesting fraction.',
 parts:[
 ['beam','Beam pipe',"Protons fly both ways through here in bunches of about 100 billion. Even so, only a few dozen actually hit each time two bunches cross.",[1.6,0,0]],
 ['track','Tracker',"Thin silicon sensors note where charged particles pass, to within a fraction of a hair's width. Joining the dots gives their paths.",[.0,0,0]],
 ['ecal','Light-particle layer',"Dense crystals stop electrons and photons and turn their energy into a flash of light. Brighter flash, more energy.",[0,.0,1.0]],
 ['hcal','Heavy-particle layer',"Protons, neutrons and their relatives push through the crystals and smash into thick metal here instead.",[0,.75,0]],
 ['mag','Superconducting magnet',"A giant coil bends every charged particle. A tight curve means a slow one, and the direction of the bend gives its charge.",[-1.3,.3,0]],
 ['muon','Muon chambers',"Muons are heavy cousins of electrons that get through everything else. Anything lighting up this outer layer is almost surely a muon.",[0,1.7,0]],
 ['ev','A collision',"The curved lines are charged particles, and straight ones are neutral. Neutrinos leave no trace at all. They're found by adding up the momentum and noticing some is missing.",[0,0,0]]],
 build(P,r){
  const from=PI*.05,len=PI*1.5,B=(q0,q1,h,m)=>wedge([[-h,q0],[h,q0],[h,q1],[-h,q1],[-h,q0]],m,from,len,'x');
  P('beam',0,()=>{cyl(.035,4.2,steel,0,0,0,'x');r.b=[-1,1].map(()=>{const o=mesh(new T.SphereGeometry(.05,12,8),glow('#3fa7ff',3));o.scale.x=2;return o})});
  P('track',0,()=>{for(const q of[.14,.24,.36])wedge([[-.85,q],[.85,q]],mat('#7fb4e8',.4,.3,{opacity:.5}),from,len,'x')});
  P('ecal',0,()=>{B(.46,.62,1,mat('#4fae7c',.2,.4))});
  P('hcal',0,()=>{B(.68,.92,1.1,mat('#d9853b',.5,.4));for(let i=0;i<7;i++)wedge([[-.96+i*.32,.93],[-.92+i*.32,.93]],dark,from,len,'x')});
  P('mag',0,()=>{B(.98,1.1,1.2,mat('#c9ced6',.9,.25))});
  P('muon',0,()=>{for(const[a,b]of[[1.2,1.32],[1.42,1.54],[1.64,1.76]])B(a,b,1.3,mat('#b8402f',.3,.5));});
  P('ev',0,()=>{r.tr=[];const cs=['#ffffff','#7ff0ff','#ff7ad0','#c0ff6a'];for(let i=0;i<20;i++){const a=i*2.4+.3,k=((i*37)%11-5)*.16,e=((i*53)%17-8)*.09,mu=i%7==3,L=mu?1.75:i%3?.88:.6,p=[];for(let j=0;j<=12;j++){const u=j/12*L,b=a+k*u*(i%4==0?0:1);p.push([e*u*1.3,u*cos(b),u*sin(b)])}const o=tube(p,mu?.018:.012,glow(mu?'#ff3b3b':cs[i%4],1.6));o.castShadow=false;r.tr.push(o)}r.fl=mesh(new T.SphereGeometry(.09,16,12),glow('#ffffff',4));r.fl.castShadow=false});
 },
 tick(t,r){const c=t%2.6;r.b.forEach((o,i)=>{const s=i?1:-1;o.position.x=s*2*max(0,1-c/.7);o.visible=c<.7});const k=min(1,max(0,(c-.7)/.5)),v=c>.7;r.tr.forEach(o=>{o.visible=v;const n=o.geometry.index.count;o.geometry.setDrawRange(0,floor(n*k/3)*3)});r.fl.scale.setScalar(v?max(.01,1.8-(c-.7)*2):.01)}}
);
const META={
 'photocopier':['machines electricity',1,[["What holds toner on the drum?","Static electricity","Glue on the surface","Magnets","Toner jumps to areas that are still charged."],["Which parts of the drum lose their charge?","Those hit by light","Those in the dark","None of them","The coating conducts only where it's lit."],["Why are fresh copies warm?","The toner was melted on","The lamp heats the paper","Friction from rollers","The fuser runs at around 180 °C."]]],
 'airliner':['machines physics',1,[["How does a wing lift the plane?","It pushes air downward","It's lighter than air","The engines point up","Air pushed down means plane pushed up."],["Why is the nose cone not made of metal?","Radar must see through it","To make it cheaper to replace","To bend on landing","Metal would block the weather radar."],["What fills the tyres?","Nitrogen","Oxygen","Helium","It carries no moisture and won't feed a fire."]]],
 'jet-engine':['machines energy',2,[["What makes most of the thrust in a modern airliner engine?","The big front fan","The burning fuel at the back","The turbine","Most air bypasses the hot core."],["What does the turbine do?","Drives the fan and compressor","Sprays fuel into the hot section","Cools the engine","It takes power from the hot gas."],["How do turbine blades survive the heat?","Cool air wraps around them","They're made of glass","They're swapped every flight","Air bled through tiny holes shields them."]]],
 'circuit-board':['machines electricity',1,[["What are the copper lines for?","They act as wires","They keep the board stiff","Cooling only","They're etched from a full sheet."],["What does the crystal do?","Keeps time","Stores data","Makes light","Quartz vibrates at a very steady rate."],["Why does an LED need a resistor?","To limit the current","To change its colour","To store charge","Without it the LED would burn out."]]],
 'car-engine':['machines energy',1,[["What are the four strokes, in order?","Intake, squeeze, burn, exhaust","Burn, intake, exhaust, squeeze","Squeeze, intake, burn, exhaust","Suck, squeeze, bang, blow."],["What turns up-and-down into round-and-round?","The crankshaft","The camshaft","The spark plug","It works like bike pedals."],["The camshaft turns at…","half the crankshaft's speed","exactly the same speed as it","double the speed","Each valve opens once every two turns."]]],
 'hard-drive':['machines computing',2,[["How is data stored on the platters?","As tiny magnetic patches","As tiny scratches in the metal","As ink dots","Each patch points one way or the other."],["The heads…","float just above the disc","press lightly on the disc surface","never move","The gap is a few nanometres."],["Why not open a hard drive at home?","Dust can wreck it","It will explode","It loses its colour","A dust speck is huge next to the gap."]]],
 'lock':['machines',1,[["What does the right key do?","Lifts every pin split to one line","Pushes every pin down to the bottom","Magnetises the pins","That's the shear line."],["What stops the plug turning with no key?","Pins poking across the gap","A bolt that runs into the door frame","A battery","Driver pins block it."],["What pushes the pins back down?","Springs","Gravity alone","The key","There's one spring for each pin."]]],
 'camera':['machines light',1,[["Why does the viewfinder go black for a moment?","The mirror swings away","The battery saves power","The lens closes","Light goes to the sensor instead."],["A wide aperture gives…","more light and a blurry background","less light and a sharper background","a sharper background","The opening works like your pupil."],["Which colour do most sensor filters pass?","Green","Red","Blue","Half are green, to match our eyes."]]],
 'rocket-engine':['space machines energy',2,[["What pushes a rocket forward?","Throwing gas backwards","Pushing on the air","Pushing on the ground","It works even better in a vacuum."],["How are the chamber walls kept from melting?","Cold fuel runs through them","They're lined with thick ceramic brick","Water is sprayed on","The fuel is warmed up as a bonus."],["Why does the nozzle widen?","To speed the gas up further","To slow the gas down before it leaves","To slow the gas","Past the throat, expanding gas goes supersonic."]]],
 'moon-rocket':['space machines',1,[["Why drop stages on the way up?","So there's less weight to push","So the engines have time to cool down","To cool the engines","Empty tanks are dead weight."],["Which part came back to Earth?","The small command module","The empty third stage tank","The lunar lander","It weighed about 5 of the original 3,000 tonnes."],["What was the lander never designed for?","Flying in air","Landing on the Moon","Carrying people","It only ever flew in space."]]],
 'space-telescope':['space machines light',2,[["Why must it be kept so cold?","Its own warmth would swamp faint signals","Its mirrors would crack in the sunlight","To stop rust","It hunts for faint infrared light."],["Why is the mirror made of segments?","So it could fold inside a rocket","To make it stronger","Because gold comes in hexagons","It was too wide in one piece."],["How do the five shield layers cut heat?","Heat escapes through the gaps between them","Each layer is filled with frozen nitrogen","They spin","Each layer is much cooler than the one before."]]],
 'mars-rover':['space machines',1,[["Why can't it be driven live from Earth?","Signals take minutes to arrive","Its radio only works in daytime","It's too fast","The delay is 3 to 22 minutes each way."],["What powers it?","Heat from plutonium","Burning methane from the air","Wind","It works at night and in dust storms."],["Why are the wheels solid metal?","Nobody can fix a puncture","Rubber is too heavy to launch","Rubber is too heavy","A flat would end the mission."]]],
 'space-station':['space machines',1,[["How long is one trip around Earth?","About 90 minutes","About 24 hours","One week","That gives about 16 sunrises a day."],["What are the white panels for?","Getting rid of heat","Making extra electricity","Steering","In a vacuum, heat can only leave as radiation."],["Why do crew exercise two hours a day?","To protect bones and muscles","To keep the station spinning","To stay awake","Weightlessness weakens the body."]]],
 'fusion-reactor':['physics energy machines',3,[["What holds the plasma?","Magnetic fields","Thick glass","Gravity","No material could survive touching it."],["What happens if the plasma touches the wall?","It cools and goes out","It explodes","It burns through the Earth","There's very little gas in there."],["How hot does it need to be?","About 150 million °C","About 1.5 thousand °C","About 15,000 °C","That's ten times the Sun's core."]]],
 'particle-detector':['quantum machines',3,[["Why is the detector in layers?","Each layer stops different particles","Each layer repeats the same measurement","To keep it warm","It's like a set of ever-tougher filters."],["What does a curved track tell you?","Momentum and charge","Colour and taste","Temperature","The magnet bends charged particles."],["How do we spot a neutrino?","Some momentum is missing","It glows blue","It leaves the longest track","It escapes without a trace."]]]};
machines.forEach(m=>{const x=META[m.id];m.tags=x[0].split(' ');m.lv=x[1];m.quiz=x[2]});

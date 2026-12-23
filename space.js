'use strict';
K('space gravity',1,'newtons-cannon',"Newton's cannon","An orbit is falling and missing the ground.",
"Newton imagined a cannon on an impossibly tall mountain. Fire slowly and the ball lands. Fire faster and it lands further round. Fire fast enough and the ground curves away as quickly as the ball falls.",
[["Find the magic speeds","Around 7.9 km/s the ball circles the Earth. Above that the orbit stretches into an oval. At 11.2 km/s it leaves and never comes back."],
["No engine needed","Once in orbit, nothing has to keep pushing. Satellites coast for years, slowed only by traces of air."]],
"Every rocket launch is mostly about going sideways fast, not going up. Height is the easy part.",
["v = √(GM / r)","This is the speed for a circular orbit at distance r from the centre. Multiply by √2 to get escape speed."],
[["A satellite stays up because…","it moves sideways so fast it keeps missing","gravity stops working once you leave the air","its engine is always on","It's always falling, and the ground always curves away."],
["Escape speed from Earth's surface is about…","11.2 km/s","1 km/s","300,000 km/s","It's √2 times the orbital speed at the surface."],
["Which orbits slower?","A satellite further out","A satellite closer in","Both the same","Gravity is weaker further out, so less speed is needed."]],
["Launch speed",3,12,7.9,v=>fmt(v,1)+' km/s'],(g,s)=>{const R=36,cy=8,r0=R*1.09,GM=62.4*r0;if(g.ch||!s.p){const v=g.v,p=[];let x=0,y=-r0,vx=v,vy=0;for(let i=0;i<9000;i++){const r=Math.hypot(x,y);if(r<R||r>260)break;const d=.0045*Math.max(1,(r/R)**1.2),k=-GM/r**3;vx+=k*x*d;vy+=k*y*d;x+=vx*d;y+=vy*d;if(i%5==0)p.push([x,y+cy]);if(i>200&&x<0&&x+vx*d>=0&&y<0)break}s.p=p;s.hit=Math.hypot(x,y)<R;s.esc=Math.hypot(x,y)>255;s.k=0}
 s.k=(s.k+g.dt*90*g.run)%(s.p.length+(s.hit||s.esc?60:0));Ci(0,cy,R,'#3f8fd6');X2.save();X2.beginPath();X2.arc(0,cy,R,0,TAU);X2.clip();for(const[a,b,c]of[[-14,-12,15],[16,8,17],[-10,22,11],[24,-22,8]])Ci(a,cy+b,c,'#58b368');X2.restore();Pl([[-5,cy-R+1],[0,cy-r0],[5,cy-R+1]],0,0,1,g.i);Pl(s.p,Q(.35),1,0);const n=Math.min(s.p.length-1,Math.floor(s.k));Pl(s.p.slice(0,n+1),g.a,2);if(s.p[n])Ci(...s.p[n],3.4,g.a);Tx(s.hit?'lands':g.v>=11.17?'escapes for good':s.esc?'a huge oval, far off the screen':g.v<8.2?'circular orbit':'stretched orbit',0,93)});

K('space gravity',1,'keplers-laws',"Kepler's second law","Planets hurry when close and dawdle when far.",
"Orbits are ovals, with the Sun off to one side. A planet sweeps out equal areas in equal times. So it whips round the near end and crawls round the far end.",
[["Same area, different shape","Each coloured slice took the same amount of time. Near the Sun it's short and fat. Far away it's long and thin."],
["Found by hand","Johannes Kepler worked this out in the early 1600s from years of naked-eye measurements of Mars, before anyone knew about gravity."]],
"Some communication satellites use long ovals on purpose. They hang for hours over the far north, then race round the other side.",
["T² ∝ a³","Kepler's third law: square the length of a planet's year and it matches the cube of its average distance from the Sun."],
[["When does a planet move fastest?","When closest to the Sun","When furthest from the Sun","Its speed is constant","It falls inward and picks up speed."],
["Where does the Sun sit in a planet's oval orbit?","Off-centre, at a focus","Exactly in the middle","Outside it","Every ellipse has two foci, and the Sun is at one."],
["Move a planet further out and its year gets…","longer","shorter","no different","It has further to go and moves more slowly."]],
["Oval-ness",0,.8,.55,v=>fmt(v,2)],(g,s)=>{const e=g.v,A=82,B=A*Math.sqrt(1-e*e),k=Math.min(1,78/B),a=A*k,b=B*k,cx=0,cy=-6,fx=-a*e,E=M=>{let E=M;for(let i=0;i<9;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E},pt=M=>{const q=E(M);return[-a*Math.cos(q),cy-b*Math.sin(q)]};const N=12;
 for(let i=0;i<N;i+=1){const p=[[fx,cy]];for(let j=0;j<=12;j++)p.push(pt((i+j/12)/N*TAU));Pl(p,0,0,1,i%2?'rgba(255,207,92,.45)':'rgba(143,199,255,.35)')}Pl(range(91,i=>pt(i/90*TAU)),Q(.7),1.4);Ci(fx,cy,8,g.a);const p=pt(g.t*.7);Ln(fx,cy,...p,g.i,1.2);Ci(...p,5,g.b);Tx('every slice takes the same time',0,92)});

K('space gravity',2,'hohmann-transfer','Getting to Mars',"You don't aim at a planet. You aim at where it will be.",
"Flying straight to another planet would need absurd amounts of fuel. Instead a ship takes half an oval that just touches both orbits, and coasts nearly all the way.",
[["Two short burns","One burn stretches the orbit so it reaches the target. A second burn at the far end matches speeds. In between, the engine is off."],
["Waiting for the window","The target must arrive at the meeting point when you do. For Mars, that lines up only about every 26 months."]],
"This is called a Hohmann transfer. Most Mars missions fly a close cousin of it, taking roughly seven to nine months.",
["time = π · √(a³ / GM)","a is half the long side of the oval. The trip takes exactly half that oval's full period."],
[["Why not fly straight to Mars?","It would take far too much fuel","The asteroid belt would be in the way","Radio would fail","The transfer orbit needs only two short burns."],
["How often does a good launch window to Mars open?","About every 26 months","About once every 12 months","Every 10 years","Earth has to catch Mars up into the right position."],
["What is the engine doing for most of the trip?","Nothing","Full thrust","Braking","The ship coasts on its orbit."]],
["Target distance",1.2,2.6,1.52,v=>fmt(v,2)+'× Earth’s'],(g,s)=>{const r2=g.v,k=80/r2*.98,cy=-4,at=(1+r2)/2,Tt=Math.pow(at,1.5)/2,u=(g.t*.13)%1.2,q=Math.min(u,1),e=(r2-1)/(r2+1);Ci(0,cy,7,g.a);Ci(0,cy,k,0,Q(.5));Ci(0,cy,k*r2,0,Q(.5));const E=M=>{let x=M;for(let i=0;i<9;i++)x-=(x-e*Math.sin(x)-M)/(1-e*Math.cos(x));return x},S=u=>{const x=E(u*Math.PI),X=at*(Math.cos(x)-e),Y=at*Math.sqrt(1-e*e)*Math.sin(x);return[X*k,cy-Y*k]};
 Pl(range(61,i=>S(i/60)),g.c,1.4);const ea=q*Tt*TAU,ma=Math.PI-(1-q)*Tt*TAU/Math.pow(r2,1.5);Ci(k*Math.cos(ea),cy-k*Math.sin(ea),5,'#4aa3ff');Ci(r2*k*Math.cos(ma),cy-r2*k*Math.sin(ma),5,g.b);const p=S(q);Pl(range(30,i=>S(q*i/29)),g.i,2.2);Ci(...p,3,g.i);if(q<.03||q>.97)Ci(...p,8,0,g.a,2);Tx(`trip: about ${fmt(Tt*12,1)} months`,0,94)});

K('space gravity',2,'gravity-assist','Gravity slingshot',"Steal a little speed from a planet.",
"Swing a spacecraft close behind a moving planet and it leaves faster than it arrived. The planet's gravity drags it along, and the planet slows by an amount too small to ever notice.",
[["Whose speed?","Seen from the planet, the craft leaves as fast as it came. But the planet is moving, so for the Sun the craft gained speed, like a tennis ball off a swinging racquet."],
["In front or behind","Pass behind the planet and you gain. Pass in front and you lose, which is useful for falling in towards the Sun. The slider changes the planet's speed."]],
"Voyager 2 used four planets in a row, a line-up that comes around only about every 175 years.",
["max gain = 2 × planet's speed","That's the limit for a perfect U-turn around the planet. Real flybys bend less and gain less."],
[["Where does a slingshot's extra energy come from?","The planet's motion","The planet's heat","The craft's fuel","The planet slows by an immeasurably tiny amount."],
["To gain speed the craft should pass…","behind the moving planet","in front of the moving planet","above its pole","It gets pulled along in the planet's direction."],
["Seen from the planet itself, the craft leaves…","at the same speed it came in","at double the speed it came in","much slower","Gravity gives back exactly what it takes in that frame."]],
["Planet speed",0,14,9],(g,s)=>{const U=g.v;if(g.ch||!s.p){const run=()=>{const p=[];let x=-70,y=60,vx=9,vy=-9+0,px=0,GM=1150;px=-U*(5.6);let pl=px,py=-8;const V=[];for(let i=0;i<2600;i++){const d=.006,dx=pl-x,dy=py-y,r=Math.max(4,Math.hypot(dx,dy)),k=GM/r**3;vx+=k*dx*d;vy+=k*dy*d;x+=vx*d;y+=vy*d;pl+=U*d;if(i%8==0){p.push([x,y,pl,py]);V.push(Math.hypot(vx,vy))}if(Math.abs(x)>130||Math.abs(y)>120)break}return{p,V}};const o=run();s.p=o.p;s.V=o.V;s.k=0}
 s.k=(s.k+g.dt*55*g.run)%(s.p.length+30);const n=Math.min(s.p.length-1,Math.floor(s.k)),q=s.p[n];Pl(s.p.map(a=>[a[0],a[1]-10]),Q(.25),1);Pl(s.p.slice(0,n+1).map(a=>[a[0],a[1]-10]),g.a,2);Ci(q[2],q[3]-10,9,g.b);if(U>.5)Ar(q[2]+11,q[3]-10,q[2]+11+U*1.6,q[3]-10,g.b,2);Ci(q[0],q[1]-10,3,g.i);
 const v0=s.V[0],v1=s.V.at(-1);Rc(-90,78,180*clamp(s.V[n]/40),7,g.a);Tx(`speed now ${fmt(s.V[n]/v0*100)}% of the start`,0,93,8)});

K('space gravity',2,'lagrange-points','Lagrange points',"Five parking spots in space.",
"Between and around two big bodies there are five places where gravity and motion balance. A small craft put there keeps pace with both, using hardly any fuel.",
[["Reading the map","Darker is lower, like a valley. The map spins along with the two bodies. L1, L2 and L3 are saddles you can slip off. L4 and L5 are surprisingly stable."],
["Nature got there first","Thousands of asteroids share Jupiter's orbit around its L4 and L5 points. They're called Trojans."]],
"The James Webb telescope circles Sun–Earth L2, 1.5 million km away, where one shield can block the Sun, Earth and Moon at once.",
["r ≈ R · ∛(m / 3M)","This gives the distance of L1 and L2 from the smaller body of mass m, orbiting a body of mass M at distance R."],
[["Which telescope sits near the Sun–Earth L2 point?","James Webb","Hubble","The Parkes dish","From L2 its shield blocks the Sun, Earth and Moon together."],
["Which points can hold objects for ages without steering?","L4 and L5","L1 and L2","Only L3","They're stable when one body is much heavier than the other."],
["What is special about these points?","A craft there keeps pace with both bodies","All gravity switches off completely there","Time stops there","The forces balance in the turning frame."]],
["Smaller body's share",.5,30,8,v=>fmt(v,1)+'%'],(g,s)=>{const mu=g.v/100,k=62,x1=-mu,x2=1-mu,U=(x,y)=>-(1-mu)/Math.hypot(x-x1,y)-mu/Math.hypot(x-x2,y)-(x*x+y*y)/2;if(g.ch||!s.L){const d=x=>(U(x+1e-5,0)-U(x-1e-5,0)),bi=(a,b)=>{const sa=Math.sign(d(a));for(let i=0;i<50;i++){const m=(a+b)/2;Math.sign(d(m))==sa?a=m:b=m}return(a+b)/2};s.L=[[bi(x1+.02,x2-.02),0],[bi(x2+.02,2),0],[bi(-2,x1-.02),0],[.5-mu,-.8660254],[.5-mu,.8660254]]}
 const f=hex(g.f);Im(s,'m',150,120,g.ch,(i,j)=>{const x=(i-75)/48,y=(j-60)/48,u=U(x,y),q=clamp((-1.45-u)/1.2);const band=((u*14)%1+1)%1<.12?.18:0;return[...blend(blend([120,140,220],f,Math.sqrt(q)),[255,255,255],band),255]},-97,-77.5-4,193.7,155);
 const P=(x,y)=>[x*k,y*k-4];Ci(...P(x1,0),9,g.a);Ci(...P(x2,0),3+mu*14,'#4aa3ff');s.L.forEach((l,i)=>{const p=P(...l);Ci(p[0],p[1],3,g.i);Tx('L'+(i+1),p[0],p[1]-10,8)});Tx('the view turns with both bodies',0,92,8)});

K('space gravity',1,'tides','Tides',"Two bulges, one of them pointing away from the Moon.",
"The Moon pulls hardest on the near side of Earth and weakest on the far side. That difference stretches the oceans into two bulges. As Earth turns, most coasts pass through both.",
[["Why twice a day","Water near the Moon is pulled away from the Earth. On the far side, the Earth is pulled away from the water. Two bulges, so two high tides."],
["Distance matters a lot","Move the Moon closer and the stretch grows with the cube of the distance. Half the distance means eight times the tide."]],
"Tides are slowly braking Earth's spin and pushing the Moon away by about 3.8 cm each year.",
["stretch ∝ M / d³","It's the difference in pull that counts, so distance is cubed rather than squared. That's why the Moon beats the far heavier Sun."],
[["Why is there a high tide on the side away from the Moon?","The Moon pulls that water less than it pulls the Earth","Water flung outwards by the wind piles up on that side of the Earth","Wind piles it up","The stretch works in both directions."],
["The Moon at half its distance would raise tides about…","8 times stronger","2 times stronger","4 times stronger","Tidal stretch goes as one over distance cubed."],
["What are tides slowly doing to the Moon?","Pushing it further away","Pulling it down","Making it spin faster","It gains energy from Earth's spin."]],
["Moon distance",60,100,80,v=>fmt(v/80*100)+'%'],(g,s)=>{const d=g.v,h=Math.min(16,5.5*(80/d)**3),a=g.t*.25,R=24,cx=0,cy=-6;const pts=range(73,i=>{const q=i/72*TAU,r=R+3+h*(Math.cos(q-a)**2)*1-h*.25;return[cx+r*Math.cos(q),cy+r*Math.sin(q)]});Pl(pts,g.c,1,1,'rgba(90,170,255,.55)');Ci(cx,cy,R,'#4d9e60');const e=g.t*1.6;Ci(cx+R*Math.cos(e),cy+R*Math.sin(e),3,g.b);Ci(cx+d*.92*Math.cos(a),cy+d*.92*Math.sin(a),7,'#d9d9de');const lv=(Math.cos(e-a)**2);Rc(-6-90,60,10,30,Q(.2));Rc(-96,90-30*lv,10,30*lv,g.c);Tx('beach',-91,52,8,'center',g.b);Tx(lv>.75?'high tide':lv<.25?'low tide':'',-80,80,9,'left');Tx(`tide ${fmt((80/d)**3,1)}× today's`,96,92,9,'right')});

K('space light',1,'moon-phases','Moon phases',"It isn't Earth's shadow.",
"Half of the Moon is always lit by the Sun. As it circles us we see that lit half from different angles. That's all the phases are.",
[["Two views","Above: looking down from space, with sunlight from the right. Below: what you see in the sky from the ground in Australia. North of the equator it looks flipped."],
["Earth's shadow is rare","Our shadow only reaches the Moon during a lunar eclipse. The Moon's orbit is tilted by about 5°, so usually it misses."]],
"A full Moon always rises around sunset, because it sits opposite the Sun. A thin crescent is always near the Sun in the sky.",
["cycle = 29.5 days","The Moon laps Earth in 27.3 days, but Earth has moved on around the Sun, so it needs two more days to line up again."],
[["What causes the phases of the Moon?","The angle we see its lit half from","Earth's shadow falling across it","Clouds around the Moon","Half is always lit. Our viewpoint changes."],
["When does a full Moon rise?","About sunset","About midnight","About midday","It's directly opposite the Sun."],
["How much of the Moon is sunlit at new Moon?","Half","None","All of it","The lit half is just facing away from us."]],
["Day",0,29.5,7.4,v=>fmt(v)],(g,s)=>{const ph=g.v/29.5*TAU,cx=-10,cy=-42,R=36;for(let i=0;i<5;i++)Ar(98,-78+i*18,78,-78+i*18,g.a,1.4,4);Ci(cx,cy,R,0,Q(.4));Ci(cx,cy,9,'#3f8fd6');const mx=cx+R*Math.cos(ph),my=cy-R*Math.sin(ph);const hf=(x,y,r)=>{Ci(x,y,r,'#3b3f58');X2.beginPath();X2.arc(x,y,r,-Math.PI/2,Math.PI/2);X2.fillStyle='#f3f0e0';X2.fill()};hf(mx,my,6);X2.beginPath();X2.arc(cx,cy,9,Math.PI/2,-Math.PI/2);X2.fillStyle='rgba(0,0,0,.45)';X2.fill();Tx('from above',-95,-86,8,'left');
 const x=0,y=46,r=27;Ci(x,y,r,'#2c3050');const side=ph<Math.PI?-1:1,c=Math.cos(ph);const p=[];for(let i=0;i<=40;i++){const q=-Math.PI/2+i/40*Math.PI;p.push([x+side*r*Math.cos(q),y+r*Math.sin(q)])}for(let i=40;i>=0;i--){const q=-Math.PI/2+i/40*Math.PI;p.push([x+side*c*r*Math.cos(q),y+r*Math.sin(q)])}Pl(p,0,0,1,'#f3f0e0');Tx('from the ground',-95,24,8,'left');
 const d=g.v,n=d<1.5||d>28?'New Moon':d<6.2?'Waxing crescent':d<8.6?'First quarter':d<13.5?'Waxing gibbous':d<16?'Full Moon':d<20.9?'Waning gibbous':d<23.3?'Last quarter':'Waning crescent';Tx(n,0,88,11)});

K('space energy',1,'life-of-a-star','Life of a star',"The bigger the star, the shorter its life.",
"A star's mass at birth decides nearly everything: its colour, its brightness and how it dies. Heavy stars have more fuel but burn it wildly faster.",
[["Slow and dim wins","A star with a tenth of the Sun's mass can last trillions of years, far longer than the universe has existed. A giant with 25 Suns of mass lasts under ten million."],
["Three endings","Sun-like stars puff off their layers and leave a white dwarf. Above about 8 Suns they explode and leave a neutron star. The heaviest can leave a black hole."]],
"The calcium in your bones and iron in your blood were made inside stars and scattered when they died.",
["lifetime ≈ 10 billion years ÷ M^2.5","M is the mass compared with the Sun. It's a rule of thumb that works best for middleweight stars."],
[["Which star lives longest?","A small red one","A medium yellow one","A huge blue one","It sips its fuel very slowly."],
["How will the Sun end up?","As a white dwarf","As a black hole","As a supernova","It isn't heavy enough to explode."],
["Hotter stars look…","blue","red","green","Blue-white stars have surfaces above 10,000 °C."]],
["Mass in Suns",-1,1.7,0,v=>fmt(10**v,10**v<1?2:10**v<10?1:0)],(g,s)=>{const M=10**g.v,L=10*M**-2.5,T=M<.45?'#ff8a55':M<.8?'#ffb562':M<1.4?'#ffe07a':M<3?'#fff6dc':M<10?'#cfe0ff':'#9dbdff',u=(g.t*.11)%1,r0=8+Math.log10(M*10)*8;const cy=-20,fate=M<.45?0:M<8?1:M<25?2:3;let r=r0,c=T,l='steady burning';
 const pu=1+.03*Math.sin(g.t*5);if(u>.62&&fate){const k=(u-.62)/.2;if(k<1){r=mix(r0,54,k);c='#ff6a3d';l=fate==1?'swells into a red giant':'swells into a supergiant'}else{const j=clamp((u-.82)/.12);l=['','leaves a white dwarf','explodes: leaves a neutron star','explodes: leaves a black hole'][fate];Ci(0,cy,30+j*50,`rgba(255,${fate==1?160:220},${fate==1?120:190},${.5*(1-j)})`);r=fate==1?5:4;c=fate==1?'#eaf4ff':fate==2?'#9fd0ff':'#000'}}
 if(!fate)l='still burning, trillions of years on';for(let k=3;k>0;k--){X2.globalAlpha=.12;Ci(0,cy,r*(1+k*.22)*pu,c)}X2.globalAlpha=1;Ci(0,cy,r*pu,c,c=='#000'?g.a:0,1.6);Tx(l,0,52);Tx('lives for '+(L>=1000?fmt(L/1000,1)+' trillion':L>=1?fmt(L,1)+' billion':fmt(L*1000)+' million')+' years',0,70,11);Rc(-80,84,160,5,Q(.2));Rc(-80,84,160*u,5,g.a)});

K('space energy quantum',2,'stellar-fusion','How the Sun shines',"Four hydrogens in, one helium and some sunlight out.",
"In the Sun's core, hydrogen nuclei slam together hard enough to stick. The helium they make weighs slightly less than what went in, and the missing mass comes out as light.",
[["Heat is speed","Both nuclei are positive, so they push each other away. Only the fastest get close enough. Turn the temperature up and watch the flashes multiply."],
["The Sun is a slow burner","Any given proton in the core waits billions of years on average. Per cubic metre, the core makes about as much heat as a compost heap. There's just a lot of it."]],
"Fusion reactors on Earth can't wait billions of years, so they run about ten times hotter than the Sun's core.",
["4 ¹H → ⁴He + energy","About 0.7% of the mass disappears and becomes energy, through E = mc²."],
[["Why does fusion need such high temperatures?","Positive nuclei repel each other","Hydrogen has to melt before it can burn","Heat makes atoms heavier","Only fast ones get close enough to stick."],
["Where does the energy come from?","A small loss of mass","Hydrogen burning in oxygen","Friction","Helium weighs less than four hydrogens."],
["What stops the Sun collapsing?","Outward pressure from its heat","The solid iron at its centre","The solar wind","Pressure and gravity balance for billions of years."]],
["Core temperature",1,10,4],(g,s)=>{const T=g.v,N=34;s.p??=range(N,()=>[rnd()*180-90,rnd()*140-88,gauss(),gauss(),0]);s.fl??=[];s.n??=0;if(g.ch)s.n0=s.n;const sp=9+T*9;for(const p of s.p){const m=Math.hypot(p[2],p[3])||1;p[0]+=p[2]*sp*g.dt*g.run;p[1]+=p[3]*sp*g.dt*g.run;if(p[0]<-95||p[0]>95){p[2]*=-1;p[0]=clamp(p[0],-95,95)}if(p[1]<-92||p[1]>58){p[3]*=-1;p[1]=clamp(p[1],-92,58)}p[4]=Math.max(0,p[4]-g.dt)}
 for(let i=0;i<N;i++)for(let j=0;j<i;j++){const a=s.p[i],b=s.p[j],dx=a[0]-b[0],dy=a[1]-b[1],d=Math.hypot(dx,dy);if(d<9&&d>0){const dvx=a[2]-b[2],dvy=a[3]-b[3],ap=(dvx*dx+dvy*dy)/d;if(ap<0){if(-ap*sp>150){s.fl.push([(a[0]+b[0])/2,(a[1]+b[1])/2,0]);s.n++;for(const q of[a,b]){q[0]=rnd()*180-90;q[1]=-90;q[2]=gauss();q[3]=Math.abs(gauss())}}else{a[2]-=ap*dx/d;a[3]-=ap*dy/d;b[2]+=ap*dx/d;b[3]+=ap*dy/d}}}}
 for(const p of s.p){Ci(p[0],p[1],4,g.b);Tx('+',p[0],p[1],7,'center','#33110a')}s.fl=s.fl.filter(f=>{f[2]+=g.dt;Ci(f[0],f[1],f[2]*70,0,`rgba(255,220,110,${1-f[2]})`,3);Ci(f[0],f[1],6,g.a);return f[2]<1});Tx(`fusions so far: ${s.n}`,0,74,11);Tx('really far rarer than this',0,90,8)});

K('space light',2,'redshift','Redshift',"The colour of light tells you how fast things are leaving.",
"Atoms absorb light at exact colours, leaving dark lines. If a galaxy is moving away, every line slides towards red. The amount of slide gives its speed.",
[["Same trick as a siren","A passing ambulance drops in pitch because its sound waves get stretched. Light does the same, but with colour instead of pitch."],
["Not only motion","For very distant galaxies the light was stretched on the way, because space itself grew while it travelled."]],
"This is how we find planets by their star's wobble, measure how galaxies spin, and know that the universe is growing.",
["z = (λ seen − λ sent) / λ sent","z is the redshift. A z of 1 means the light arrived with its wavelength doubled."],
[["A galaxy's lines are shifted towards blue. It is…","moving towards us","moving away from us","very hot","Approaching sources squash the waves."],
["Why do we use the dark lines, not the overall colour?","We know exactly where they should be","They are the brightest part of the light","They never move","Each element's lines are a known reference."],
["A redshift of 1 means the wavelength has…","doubled","halved","stayed the same","z is the stretch as a fraction of the original."]],
["Speed away",-15,30,12,v=>fmt(v)+'% of light'],(g,s)=>{const b=g.v/100,z=Math.sqrt((1+b)/(1-b))-1,X=w=>-95+(w-380)/370*190,col=w=>`hsl(${hueW(w)},95%,${w<400||w>720?30:55}%)`;const L=[410,434,486,589,656];const bar=(y,zz,l,ly)=>{for(let i=0;i<95;i++){const w=380+i/95*370;Rc(-95+i*2,y,2.2,30,col(w))}for(const w of L){const x=X(w*(1+zz));if(x>-95&&x<95)Rc(x-1,y,2.2,30,'#000')}Tx(l,-95,ly,9,'left')};bar(-66,0,'lamp on Earth',-75);bar(4,z,'distant galaxy',43);for(const w of L){const x=X(w*(1+z));if(Math.abs(x)<95)Ln(X(w),-36,x,4,Q(.6),1)}
 const gx=20*Math.sin(g.t)*0;Tx(b>0?'moving away: lines slide to red':b<0?'coming closer: lines slide to blue':'not moving',0,60);Tx(`z = ${fmt(z,2)}`,0,80,12)});

K('space',1,'expanding-universe','Expanding universe',"Everyone sees everyone else moving away.",
"Space between the galaxies is growing. Stand in any galaxy and all the others appear to rush off, the far ones fastest. It looks like you're at the centre, but so does everywhere.",
[["Tap another galaxy","Pick a new home and the arrows redraw. The pattern is the same. There's no special centre."],
["It isn't an explosion","Nothing is flying out from a point into empty space. The space itself stretches. Galaxies, stars and people hold together and don't grow."]],
"Run it backwards and everything was once packed tightly together. That hot, dense start was about 13.8 billion years ago.",
["v = H₀ · d","A galaxy's speed away is its distance times the Hubble constant. Twice as far means twice as fast."],
[["Where is the centre of the expansion?","There isn't one","Near the Milky Way","At the Big Bang's location","Every place sees the same pattern."],
["A galaxy three times further away recedes…","three times faster","nine times faster","at the same speed","Speed is proportional to distance."],
["Is your body expanding with the universe?","No, forces hold it together","Yes, by a few atoms a day","Only at night","Atoms and gravity easily win on small scales."]],
["Size of space",40,160,90,v=>fmt(v)+'%'],(g,s)=>{const k=g.v/100;s.p??=range(26,i=>{const a=i*2.4,r=9*Math.sqrt(i+.5)*1.15;return[r*Math.cos(a)+gauss()*2,r*Math.sin(a)*.85+gauss()*2,rnd()*TAU]});s.h??=0;const P=p=>[p[0]*k*1.25,p[1]*k*1.25-6];if(g.tap){let bd=1e9;s.p.forEach((p,i)=>{const q=P(p),d=Math.hypot(q[0]-g.tap.x,q[1]-g.tap.y);if(d<bd){bd=d;s.h=i}})}const h=P(s.p[s.h]);
 s.p.forEach((p,i)=>{const q=P(p);X2.save();X2.translate(...q);X2.rotate(p[2]+g.t*.1);X2.beginPath();X2.ellipse(0,0,5,2.4,0,0,TAU);X2.fillStyle=i==s.h?g.a:g.c;X2.fill();X2.restore();Ci(...q,1.4,'#fff');if(i!=s.h)Ar(q[0],q[1],q[0]+(q[0]-h[0])*.26,q[1]+(q[1]-h[1])*.26,g.b,1.4,4)});Ci(...h,9,0,g.a,1.6);Tx('you are here · tap another galaxy',0,94,8)});

K('space light',1,'exoplanet-transit','Finding exoplanets',"Spotting a moth crossing a searchlight.",
"A planet around another star is far too faint to see. But if it crosses in front, the star dims a tiny bit. Regular dips give away its size and the length of its year.",
[["What the dip says","Depth gives the planet's size. The time between dips gives its year. The rounded bottom appears because a star's edge is dimmer than its middle."],
["A lucky angle","We only catch planets whose orbits happen to line up with us, so for each one found many more are missed."]],
"NASA's Kepler telescope found more than 2,600 planets this way. During a dip, starlight filtered through the planet's air can even reveal what gases are in it.",
["dip = (r planet / r star)²","Jupiter blocks about 1% of the Sun. Earth blocks less than 0.01%."],
[["What does the depth of the dip tell you?","The planet's size","Its temperature","Its age","A bigger disc blocks more light."],
["How do you find the length of the planet's year?","Time between dips","Depth of a dip","Colour of the star","Each orbit gives one dip."],
["A planet a tenth as wide as its star blocks…","1% of its light","10% of its light","0.1% of its light","Area goes as width squared."]],
["Planet size",3,30,14,v=>fmt(v)+'% of star'],(g,s)=>{const R=36,r=R*g.v/100,cy=-44,u=(g.t*.22)%1,x=-95+190*u,lim=d=>1-.5*(1-Math.sqrt(Math.max(0,1-d*d)));for(let i=12;i>0;i--){const q=i/12;Ci(0,cy,R*q,`hsl(42,100%,${46+28*lim(q)}%)`)}Ci(x,cy+6,r,'#0b0d1c',Q(.4),.8);
 const fl=X=>{const d=Math.hypot(X,6);const o=clamp((R+r-d)/(2*r));return 1-(r/R)**2*o*lim(Math.min(1,d/R))*1.1};const y=f=>66-(f-.9)*420;const k=42/Math.max(.02,(r/R)**2*1.1),Y=f=>32+(1-f)*k;Fn(X=>Y(fl(X)),-95,95,Q(.35),1.2);Pl(range(80,i=>-95+(x+95)*i/79).map(X=>[X,Y(fl(X))]),g.a,2.4);Ci(x,Y(fl(x)),3,g.a);Tx('brightness',-95,20,8,'left');Tx(`dips by ${fmt(g.v*g.v/100,2)}%`,0,92,11)});

K('space light',2,'pulsar','Pulsar',"A lighthouse the size of a city, heavier than the Sun.",
"When a big star explodes, its core can be crushed into a ball about 20 km wide. It spins fast and fires beams from its magnetic poles. Each time a beam sweeps past us, we get a blip.",
[["Why so fast?","A skater spins faster by pulling in their arms. A star's core shrinking from thousands of kilometres to twenty does the same, only far more."],
["Mistaken for aliens","When Jocelyn Bell Burnell spotted the first one in 1967, its pulses were so regular that it was jokingly labelled LGM-1, for Little Green Men."]],
"Pulsars keep time almost as well as atomic clocks. Astronomers watch dozens of them at once to feel slow gravitational waves rolling through the galaxy.",
["density ≈ 10¹⁷ kg/m³","A teaspoon of neutron star would weigh around a billion tonnes."],
[["Why do we see pulses from a pulsar?","Its beam sweeps past us","It switches on and off","Planets block it","It's like watching a lighthouse."],
["What is a pulsar?","A spinning neutron star","A young star still forming","A type of galaxy","It's the crushed core of an exploded star."],
["Why does it spin so quickly?","It shrank while keeping its spin","The explosion pushes it constantly","It absorbs light","Angular momentum is conserved."]],
["Spins per second",.2,3,.7,v=>fmt(v,1)],(g,s)=>{s.a=(s.a??0)+g.dt*g.v*TAU*g.run;const cy=-30,tl=.55,d=[Math.sin(tl)*Math.cos(s.a),Math.cos(tl),Math.sin(tl)*Math.sin(s.a)];const bm=e=>{const x=d[0]*e,y=-d[1]*e,z=d[2]*e;const L=100,px=-y,py=x,w=11;X2.globalAlpha=.45+.35*z;Pl([[0,cy],[x*L+px*w,cy+y*L+py*w],[x*L-px*w,cy+y*L-py*w]],0,0,1,g.c);X2.globalAlpha=1};bm(1);bm(-1);Ln(0,cy-62,0,cy+52,Q(.6),1,[4,3]);Ci(0,cy,14,'#dfeaff');Ci(-4,cy-4,8,'#fff');
 for(let k=1;k<4;k++){X2.save();X2.translate(0,cy);X2.rotate(-tl*Math.cos(s.a));for(const e of[-1,1]){X2.beginPath();X2.ellipse(e*k*11,0,k*11,k*7,0,0,TAU);X2.strokeStyle=Q(.25);X2.lineWidth=.8;X2.stroke()}X2.restore()}
 const f=Math.exp(-(((((s.a+Math.PI*1.5)%TAU+TAU)%TAU-Math.PI)/.28)**2));s.w??=[];if(g.run)s.w.push(f);if(s.w.length>190)s.w.shift();Pl(s.w.map((v,i)=>[-95+i,72-v*34]),g.a,1.8);Tx('what our telescope hears',0,88,8)});

K('space gravity',2,'dark-matter','Dark matter',"Galaxies spin as if most of them is missing.",
"Stars at the edge of a galaxy should orbit slowly, like the outer planets do. They don't. They move just as fast as the inner ones, as if held by far more matter than we can see.",
[["Turn it off and on","At zero, speeds fall away with distance, as expected from the visible stars. Add the invisible halo and the curve flattens, matching real galaxies."],
["What is it?","Nobody knows. It doesn't shine or absorb light. The way galaxies form and bend light points to the same missing mass, about five times more than ordinary matter."]],
"Vera Rubin's careful measurements of spinning galaxies in the 1970s made astronomers take the problem seriously.",
["v = √(G · M(r) / r)","M(r) is all the mass inside radius r. If v stays flat as r grows, the mass must keep growing too, even where there's no light."],
[["What was the surprise about galaxy rotation?","Outer stars move too fast","Inner stars stand still","All stars move backwards","There must be extra unseen mass."],
["Dark matter outweighs ordinary matter by about…","5 to 1","1 to 5","1,000 to 1","It's roughly 85% of all matter."],
["Another clue to dark matter is…","how strongly galaxies bend light","how blue the night sky looks from Earth","the Moon's craters","Lensing measures total mass, seen or not."]],
["Invisible halo",0,100,70,v=>fmt(v)+'%'],(g,s)=>{const H=g.v/100,V=r=>Math.sqrt(1300*(1-Math.exp(-r/4.5)*(1+r/4.5))/Math.max(r,1)+H*78*r*r/(r*r+190)*1.05);s.p??=range(420,()=>{const r=62*Math.sqrt(rnd())**1.3+2;return[r,rnd()*TAU,rnd()]});const cy=-32;if(H>0){for(let k=5;k>0;k--)Ci(0,cy,18*k*.9,`rgba(160,120,255,${.07*H})`)}
 for(const p of s.p){p[1]+=V(p[0])/p[0]*g.dt*g.run*1.4;Ci(p[0]*Math.cos(p[1])*1.35,cy+p[0]*Math.sin(p[1])*.62,.9+p[2]*.6,p[0]>45?g.a:g.c)}Ci(0,cy,5,'#fff3cf');const x0=-80,y0=82;Ln(x0,y0,85,y0,Q(.6));Ln(x0,y0,x0,28,Q(.6));Fn(x=>y0-V((x-x0)*.4)*3.1,x0+2,80,g.a,2.4);const h=H;Fn(x=>{const r=(x-x0)*.4;return y0-Math.sqrt(1300*(1-Math.exp(-r/4.5)*(1+r/4.5))/Math.max(r,1))*3.1},x0+2,80,Q(.5),1.2);Tx('speed',x0+4,24,8,'left');Tx('distance from centre',0,93,8);Tx('stars only',82,60,8,'right',Q(.7))});

K('space',1,'parallax','Parallax',"Measuring the stars with your two eyes, scaled up.",
"Hold up a finger and blink each eye: it jumps against the background. Do the same from opposite sides of Earth's orbit and nearby stars jump too. The nearer they are, the bigger the jump.",
[["A tiny angle","Even the nearest star shifts by less than one arcsecond. That's the width of a coin seen from several kilometres away."],
["The first rung","Everything further out is measured by methods checked against this one. It's the bottom step of a ladder that reaches across the universe."]],
"Europe's Gaia spacecraft measured nearly two billion stars and used this to build a 3D map of the Milky Way.",
["d = 1 / p","If p is the shift in arcseconds, d comes out in parsecs. One parsec is about 3.26 light years. That's where the unit comes from."],
[["A star with a bigger parallax is…","closer","further away","brighter","Near things jump more against the background."],
["What baseline do astronomers use?","Earth's orbit around the Sun","The width of a telescope","The distance to the Moon","They look six months apart."],
["A star shifts by 0.1 arcseconds. How far is it?","10 parsecs","0.1 parsecs","100 parsecs","Distance is one over the parallax."]],
["Star distance",20,95,45],(g,s)=>{const d=g.v,a=g.t*.9,sx=0,sy=70,ex=26*Math.cos(a),ey=sy+7*Math.sin(a),y=sy-14-d;X2.beginPath();X2.ellipse(0,sy,26,7,0,0,TAU);X2.strokeStyle=Q(.5);X2.stroke();Ci(0,sy,5,g.a);Ci(ex,ey,3.4,'#4aa3ff');Ln(ex,ey,0,y,g.b,1.4);const yb=-84,u=(yb-ey)/(y-ey),bx=ex+(0-ex)*u;Ln(0,y,bx,yb,g.b,1,[3,3]);Ci(0,y,4,g.a);s.st??=range(24,()=>[rnd()*190-95,-90+rnd()*12,.6+rnd()*.8]);for(const q of s.st)Ci(...q,g.i);const m=26*((y-yb)/(sy-y));Ln(-Math.min(98,m),-74,Math.min(98,m),-74,g.c,2);Ci(clamp(bx,-98,98),-84,4,0,g.b,1.6);Tx('how far it seems to jump',0,-62,8,'center',g.c);Tx('Earth, through a year',0,90,8)});

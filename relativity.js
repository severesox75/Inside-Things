'use strict';
const gam=b=>1/Math.sqrt(1-b*b);
K('relativity',1,'time-dilation','Time dilation',"Moving clocks really do run slow.",
"This clock ticks when light bounces between two mirrors. Send it past you and the light has to travel a longer, slanted path. Light's speed never changes, so each tick takes longer.",
[["Not a trick of the clock","Every process slows by the same factor: clocks, chemistry, heartbeats. The traveller notices nothing odd. To them, their own clock is normal."],
["You need serious speed","At 10% of light speed the effect is only half a percent. At 87% time runs at half rate. Slide up and watch the counts split."]],
"GPS satellites have to correct for this and for weaker gravity. Together it's about 38 millionths of a second a day. Uncorrected, positions would drift by kilometres daily.",
["γ = 1 / √(1 − v²/c²)","γ (gamma) is how many times slower the moving clock runs. It comes straight from Pythagoras on the slanted light path."],
[["A ship flies by at 87% of light speed. Its clocks tick…","at half your rate","twice as fast","at the same rate","Gamma is 2 at about 0.87c."],
["What does the person on the ship notice about their clock?","Nothing unusual","It runs slow","It runs fast","Your own clock always seems normal to you."],
["Which everyday tech must correct for relativity?","GPS","Bluetooth","Microwave ovens","Satellite clocks drift against ground clocks."]],
["Speed",0,99,80,v=>fmt(v)+'% of light'],(g,s)=>{const b=g.v/100,G=gam(b);if(g.ch||s.T==null)s.T=0;s.T+=g.dt*g.run;const T=s.T*.9,H=44,ck=(x,y,ph,n,l,tr)=>{Rc(x-13,y-H/2-4,26,4,g.i);Rc(x-13,y+H/2,26,4,g.i);const q=Math.abs(((ph%1)+1)%1*2-1);Ci(x,y+H/2-(1-q)*H,3.4,g.a);Tx(fmt(n),x,y-H/2-14,11,'center',g.a)};
 ck(0,-45,T,Math.floor(T),'');Tx('your clock',-95,-45,9,'left');const x=-100+((T*b*46)%200),y=45,ph=T/G;const tr=[];for(let k=0;k<70;k++){const u=T-k*.03;if(u<0)break;const xx=x-(T-u)*b*46;if(xx<-100)break;const q=Math.abs(((u/G)%1)*2-1);tr.push([xx,y+H/2-(1-q)*H])}Pl(tr,g.b,1.6);ck(x,y,ph,Math.floor(ph),'');Tx('passing clock',-95,92,9,'left');Tx(`runs ${fmt(G,2)}× slower`,95,92,9,'right',g.a);Ln(-100,0,100,0,Q(.3))});

K('relativity',1,'length-contraction','Length contraction',"Fast things get shorter in the direction they move.",
"A spaceship rushing past you is measured to be squashed along its direction of travel. At 87% of light speed it's half as long. Its height doesn't change at all.",
[["Whose ruler?","On board, the ship is its normal length, and it's the universe outside that looks squashed. Both views are correct, because length depends on who measures."],
["Muons prove it","Particles made high in the atmosphere should decay before reaching the ground. They arrive because, to them, the atmosphere is squashed thin."]],
"Particle accelerators must be designed with this in mind. To a proton in the Large Hadron Collider, the 27 km ring looks only a few metres round.",
["L = L₀ / γ","L₀ is the length when still, and γ is the same factor that slows clocks. Space shrinks exactly as time stretches."],
[["A ship passes at high speed. Which way does it look squashed?","Along its motion","In height","In every direction","Only the direction of travel is affected."],
["What does the crew measure for their own ship?","Its normal length","Half its length","A longer ship","They aren't moving relative to it."],
["Why do so many muons reach the ground?","Relativity stretches their trip","They never decay","They travel faster than light","We say their clocks run slow. They say the air is thinner."]],
["Speed",0,99,80,v=>fmt(v)+'% of light'],(g,s)=>{const b=g.v/100,k=1/gam(b);const sh=(x,y,f,al=1)=>{X2.save();X2.translate(x,y);X2.scale(f,1);X2.globalAlpha=al;Pl([[-50,-9],[-62,-24],[-46,-22],[-30,-12],[30,-12],[58,0],[30,12],[-30,12],[-46,22],[-62,24],[-50,9]],0,0,1,g.i);Ci(26,0,6,g.c);for(let i=0;i<4;i++)Ci(-22+i*12,0,3,g.f);Pl([[-52,-6],[-68-6*Math.sin(g.t*30),0],[-52,6]],0,0,1,g.a);X2.restore();X2.globalAlpha=1};
 sh(0,-50,1);Tx('parked',-95,-85,9,'left');s.x=((s.x??0)+g.dt*b*150*g.run);const x=((s.x+100)%280)-140;sh(x,35,k);Tx('flying past',-95,2,9,'left');Rc(-60,72,120,6,Q(.25));Rc(-60,72,120*k,6,g.a);Tx(fmt(k*100)+'% of its length',0,90)});

K('relativity',2,'simultaneity','Relative "now"',"Two people can disagree about what happened first, and both be right.",
"A lamp flashes in the middle of a moving train. On board, light reaches both ends together. From the platform, the back wall rushes to meet the light, so it's hit first.",
[["Same light, two stories","Light moves at the same speed for everyone. That forces the two observers to disagree about whether the ends were lit at the same moment."],
["Cause stays safe","Only events too far apart for light to link can swap order. No one ever sees an effect come before its cause."]],
"Any network of precise clocks spread around the spinning Earth, including the ones that define world time, has to correct for this.",
["Δt′ = −γ · v · Δx / c²","Events that are simultaneous for me are out of step for you by an amount that grows with your speed v and their separation Δx."],
[["Seen from the platform, which end of the train is lit first?","The back","The front","Both together","The back moves towards the light."],
["What do both observers agree on?","The speed of light","Which end was lit first","The time between events","That shared fact causes all the other disagreements."],
["Can relativity put an effect before its cause?","No","Yes, at high speed","Only near black holes","Light-linked events keep their order for everyone."]],
["Train speed",0,80,45,v=>fmt(v)+'% of light'],(g,s)=>{const b=g.v/100,T=(g.t*.55)%1.7,L=52;const tr=(x,y,l)=>{Rc(x-L,y-20,2*L,36,Q(.16),g.i,2);for(const w of[-34,-12,12,34])Ci(x+w,y+20,5,g.i);Tx(l,-96,y-34,9,'left')};
 const u=T*60;tr(0,-38,'on the train');Ci(0,-38,3,g.a);for(const e of[-1,1]){Ci(e*Math.min(u,L),-38,4,g.a);if(u>=L)Rc(e*L-3,-58,6,36,g.a)}
 const x=-30+u*b;tr(x,48,'from the platform');Ln(-100,75,100,75,Q(.5));const fr=x+L,bk=x-L;Ci(-30,48,2,Q(.6));for(const e of[-1,1]){const w=e>0?fr:bk,p=-30+e*u,hit=e>0?p>=w:p<=w;if(hit)Rc(w-3,28,6,36,g.a);else Ci(p,48,4,g.a)}Tx(b?'the back is lit first':'standing still: both together',0,91)});

K('relativity energy',1,'mass-energy','E = mc²',"A gram of anything holds a city's worth of energy.",
"Mass is energy in a very compact form. The exchange rate is the speed of light squared, which is enormous. If you could turn one gram completely into energy, it would power about 5,000 homes for a year.",
[["Why so big?","c is 300 million metres a second. Squared, it's 90 million billion. So a speck of mass equals a colossal amount of energy."],
["We only get crumbs","Burning converts less than a billionth of the mass. Fission frees about 0.1%, hydrogen fusion about 0.7%. Matter meeting antimatter converts all of it."]],
"The Sun loses about 4 million tonnes of mass every second. That missing mass is the sunlight.",
["E = m · c²","E is energy in joules, m is mass in kilograms, c is the speed of light in metres per second."],
[["What releases the biggest share of mass as energy?","Matter meeting antimatter","Splitting uranium in a reactor","Uranium fission","All of the mass turns into energy. Even nuclear bombs convert only a tiny part."],
["A hot cup of tea compared with the same cup when cold has…","very slightly more mass","less mass","exactly the same mass","Extra energy means extra mass, far too little to weigh."],
["Where does sunlight's energy come from?","The Sun losing mass","The Sun burning gas","Friction inside the Sun","Fusion turns a small part of the hydrogen's mass into energy."]],
["Mass",.1,5,1,v=>fmt(v,1)+' g'],(g,s)=>{const m=g.v,h=m*5000,n=Math.round(m*20);Ci(0,-72,3+m*2.2,g.a);for(let i=0;i<8;i++){const a=i/8*TAU+g.t*.3,r=12+m*2.2+3*Math.sin(g.t*4);Ln(Math.cos(a)*r,-72+Math.sin(a)*r,Math.cos(a)*(r+6),-72+Math.sin(a)*(r+6),g.a,1.6)}
 for(let i=0;i<100;i++){const x=-92+(i%20)*9.5,y=-28+Math.floor(i/20)*15;Pl([[x,y],[x+3.5,y-4],[x+7,y],[x+7,y+7],[x,y+7]],0,0,1,i<n?g.a:Q(.18))}Tx(`${fmt(m,1)} g = power for ${fmt(h)} homes for a year`,0,66,9);Tx('each house stands for 250 homes',0,82,8)});

K('relativity',2,'twin-paradox','Twin paradox',"Fly out, come back, and your twin is old.",
"One twin flies to a star 4 light years away and returns. The other waits. When they meet, the traveller has aged less. This is a real difference, not an illusion.",
[["Reading the map","Time runs up the page and space runs across. The straight line is the twin at home. The bent line is the traveller. Dots mark each birthday."],
["Why it isn't symmetrical","Both see the other's clock run slow, but only the traveller turns around. That turn makes the paths truly different, and the bent path contains less time."]],
"In 1971, atomic clocks flown around the world on airliners came back disagreeing with ones left behind, by the billionths of a second predicted.",
["traveller's time = home time / γ","In spacetime the straightest path between two meetings is the one with the most time on it. That's the reverse of ordinary distance."],
[["Who is younger when they meet again?","The traveller","The one at home","Neither","The bent path through spacetime contains less time."],
["What breaks the symmetry between the twins?","Only one turns around","One is heavier","One has a better clock","The traveller switches from one frame to another."],
["Has this been tested?","Yes, with clocks on planes","No, it is only theory","Only in computer models","The 1971 Hafele–Keating experiment did it."]],
["Speed",30,98,80,v=>fmt(v)+'% of light'],(g,s)=>{const b=g.v/100,G=gam(b),T=8/b,ta=T/G,k=150/T*1,y0=78,x0=-45,Y=t=>y0-t*k,sc=Math.min(k,150/8);const ph=Math.min(1,(g.t*.16)%1.25),X=t=>x0+(t<T/2?t*b:(T-t)*b)*sc*Math.min(1,1.1);
 Ln(x0,y0,x0,Y(T),Q(.5),1);Ar(x0,y0,x0+110,y0,Q(.5),1);Ar(-92,y0,-92,-80,Q(.5),1);Tx('time',-90,-90,8);Tx('space',62,90,8);Ln(x0,y0,X(T/2),Y(T/2),g.b,2);Ln(X(T/2),Y(T/2),x0,Y(T),g.b,2);
 const st=T>14?2:1;for(let i=st;i<=T;i+=st)Ci(x0,Y(i),2,g.c);for(let i=st;i<=ta;i+=st)Ci(X(i*G),Y(i*G),2,g.a);const t=ph*T;Ci(x0,Y(t),5,g.c);Ci(X(t),Y(t),5,g.a);Tx('stayed home',30,-86,9,'left',g.c);Tx(fmt(t,1)+' years',30,-72,11,'left',g.c);Tx('traveller',30,40,9,'left',g.a);Tx(fmt(t/G,1)+' years',30,54,11,'left',g.a)});

K('relativity gravity',1,'equivalence','Equivalence principle',"Einstein's happiest thought: falling feels like nothing.",
"In a sealed box you can't tell whether you're standing on a planet or being pushed by a rocket. Both press you to the floor. From that one idea came a whole new theory of gravity.",
[["Drop a ball","In the rocket, the ball floats free and the floor rushes up to it. From inside it looks exactly like falling. Raise the thrust to raise the 'gravity'."],
["Light must fall too","A light beam crossing the rocket hits lower on the far wall, because the wall moved up. If the two situations match, gravity must bend light as well."]],
"Astronauts on the space station aren't beyond gravity. They float because they and the station are falling together.",
["gravity = acceleration","At 9.8 m/s² of thrust, a rocket in empty space feels exactly like standing on Earth."],
[["Why do astronauts on the ISS float?","They are in constant free fall","There is no gravity there","They are too far from Earth","Gravity up there is still about 90% as strong as on the ground."],
["In an accelerating rocket, a sideways light beam appears to…","curve towards the floor","curve towards the ceiling","stay perfectly straight","The rocket moves up while the light crosses."],
["You feel weightless when you are…","falling freely","standing very still","on a high mountain","Nothing pushes on you in free fall."]],
["Thrust",0,20,9.8,v=>v<.5?'none':fmt(v/9.8,1)+' g'],(g,s)=>{const ac=g.v,T=(g.t%2.6),lift=Math.min(62,ac*1.6*T*T*1.1);const bx=-50;const y=20;Rc(bx-34,-70,68,130,Q(.14),g.i,2.4);Pl([[bx-34,-70],[bx,-94],[bx+34,-70]],g.i,2,1,Q(.14));if(ac>.5)for(const e of[-16,16])Pl([[bx+e-7,60],[bx+e,60+ac*1.4*(1+.2*Math.sin(g.t*40+e))],[bx+e+7,60]],0,0,1,g.a);
 const by=Math.min(-40+lift+(ac<.5?0:0),30);Ci(bx+18,by+8,5,g.b);Ci(bx-10,24,6,g.i);Ln(bx-10,30,bx-10,48,g.i,3);Ln(bx-10,48,bx-16,60,g.i,3);Ln(bx-10,48,bx-4,60,g.i,3);Ln(bx-10,34,bx+2,28,g.i,2.4);Tx('ball',bx+18,by-6,8);
 const cx=52;Rc(cx-38,-70,76,130,Q(.14),g.i,2.4);const f=clamp(T/2),bend=ac*2.2;Pl(range(31,i=>i/30).filter(u=>u<=f).map(u=>[cx-38+76*u,-45+bend*u*u]),g.a,2.6);Ln(cx-38,-45,cx+38,-45,Q(.5),1,[3,3]);Tx('light beam',cx,20,9);Tx('(exaggerated)',cx,33,8);Tx(ac<.5?'no thrust: everything floats':'floor pushes up at '+fmt(ac,1)+' m/s²',0,92)});

K('relativity gravity',1,'curved-spacetime','Curved spacetime',"Mass tells space how to bend. Space tells mass how to move.",
"In Einstein's picture, gravity isn't a pull. Mass bends space and time, and planets coast along the straightest path available. On a curved stage, the straightest path can loop round.",
[["Make it heavier","Slide to add mass. The dip deepens and the orbiting ball whips round faster."],
["What the sheet gets wrong","The rubber sheet picture is only a hint. Real spacetime has no 'down', and for slow things like planets it's mostly the bending of time that matters."]],
"Clocks run measurably faster upstairs than downstairs. Modern atomic clocks can detect a height difference of about a millimetre.",
["Gμν = (8πG / c⁴) · Tμν","The left side is the curvature of spacetime. The right side is the matter and energy in it. The tiny number between them is why spacetime is so hard to bend."],
[["In general relativity, a planet in orbit is…","following the straightest path","being pulled by a string-like force","held in by friction","Straightest paths in curved spacetime can be orbits."],
["Where do clocks run slightly faster?","On a mountain top","At sea level","Deep in a mine","Time runs slower deeper in gravity."],
["What bends spacetime?","Mass and energy","Only black holes","Magnetism alone","All energy counts, not only mass."]],
["Mass",0,10,6],(g,s)=>{const m=g.v,z=(x,y)=>-m*5.2/Math.sqrt(.28+(x*x+y*y)/900)*.55,pr=(x,y)=>[(x-y)*.86,(x+y)*.36-z(x,y)-22];
 for(let i=-6;i<=6;i++){Pl(range(37,k=>pr(i*10,-60+k*3.34)),Q(.45),1);Pl(range(37,k=>pr(-60+k*3.34,i*10)),Q(.45),1)}const c=pr(0,0);Ci(c[0],c[1]-4-m*.5,3+m*.9,g.a);s.a=(s.a??0)+g.dt*g.run*Math.sqrt(m)*.75;const R=36;if(m>.3){Pl(range(61,k=>pr(R*Math.cos(k/60*TAU),R*Math.sin(k/60*TAU))),g.c,1.2);const p=pr(R*Math.cos(s.a),R*Math.sin(s.a));Ci(p[0],p[1]-3,4,g.b)}else{const q=((g.t*20)%120)-60,p=pr(q,36);Ci(p[0],p[1]-3,4,g.b)}Tx(m<.3?'flat space: it coasts straight':'curved space: it circles',0,88)});

K('relativity gravity light',2,'gravitational-lensing','Gravitational lensing',"Galaxies used as magnifying glasses.",
"Light bends as it passes something massive. Put a heavy galaxy in front of a distant one and you see the far one stretched into arcs, doubled, or smeared into a full ring.",
[["Line them up","Slide the distant galaxy behind the lens. Off to one side you see two images. In perfect alignment they merge into an Einstein ring."],
["Weighing the invisible","The amount of bending depends on all the mass, seen or not. Lensing is one of the strongest signs of dark matter."]],
"In 1919 astronomers saw starlight shift near the eclipsed Sun, and Einstein became famous overnight. Now lenses reveal galaxies too faint to see otherwise.",
["θ = ½ (β ± √(β² + 4θₑ²))","β is where the source really is and θₑ is the ring's radius. The ± gives two images, one on each side."],
[["Perfect alignment of a lens and a source gives…","a ring","two dots","nothing visible","The bending is the same all the way round."],
["Lensing depends on the lens's…","total mass","colour","brightness","Even dark mass bends light."],
["What did the 1919 eclipse test show?","Starlight bends near the Sun","The Sun is a perfect sphere","The Moon has no air","Star positions shifted as Einstein predicted."]],
["Offset",0,80,22],(g,s)=>{const E=42,bx=g.v,sr=11;for(const im of[1,-1]){const gx=[];for(let r=.5;r<=sr;r+=1.3)for(let k=0;k<Math.max(6,r*7);k++){const a=k/Math.max(6,r*7)*TAU,x=bx+r*Math.cos(a),y=r*.75*Math.sin(a),B=Math.hypot(x,y)||.01,th=(B+im*Math.sqrt(B*B+4*E*E))/2;X2.globalAlpha=1-r/sr*.75;Ci(x/B*th,-6+y/B*th,1.6,g.c)}}X2.globalAlpha=1;
 s.st??=range(40,()=>[rnd()*220-110,rnd()*190-100,rnd()]);for(const p of s.st)Ci(p[0],p[1],.4+p[2]*.6,Q(.6));for(let r=14;r>0;r-=2){X2.globalAlpha=.25;Ci(0,-6,r,g.a)}X2.globalAlpha=1;Ci(0,-6,4,g.a);Ci(bx,-6,sr,0,g.b,1);Ci(0,-6,E,0,Q(.3),.8);Tx(bx<3?'Einstein ring':'two stretched images',0,84);Tx('pink outline: where it really is',0,95,8)});

K('relativity gravity',2,'gravitational-waves','Gravitational waves',"Space itself can ripple.",
"Two black holes circling each other shake spacetime. The ripples carry energy away, so the pair spirals in faster and faster until they merge. The final signal is a rising chirp.",
[["What a wave does","It stretches space one way while squeezing it the other, then swaps. The ring of dots shows the effect, hugely exaggerated."],
["Absurdly small","The first signal, caught in 2015, changed LIGO's 4 km arms by less than a thousandth of a proton's width."]],
"It's a new sense for astronomy. We can now detect collisions that give off no light at all.",
["f ∝ (time left)^(−3/8)","The pitch climbs slowly at first, then races up as the merger nears. That shape is the chirp."],
[["What carries the energy away from two orbiting black holes?","Ripples in spacetime","Bursts of radio waves","Sound","Losing that energy makes them spiral in."],
["How does a passing wave affect a ring of objects?","Stretches one way, squeezes the other","Pushes the whole ring steadily away","Pushes it away","Then it swaps the two directions."],
["When were gravitational waves first directly detected?","2015","1916","1969","LIGO caught a merger of two black holes, a century after the prediction."]],
["Time to merger",0,100,60],(g,s)=>{if(g.ch||s.u==null)s.u=g.v/100;if(g.run)s.u-=g.dt*.07;if(s.u<-.25)s.u=1;const u=s.u,L=Math.max(u,.004),R=u>0?5+30*Math.pow(L,.25):0,f=Math.min(26,2.2*Math.pow(L,-3/8));if(u>0)s.a=(s.a??0)+f*g.dt*g.run;const cy=-38;
 for(let r=(g.t*30)%16;r<120;r+=16){X2.beginPath();X2.ellipse(0,cy,r+R,(r+R)*.42,0,0,TAU);X2.strokeStyle=Q(clamp((u>0?.5:.3)*(1-r/120)*(1.2-L)+.05,0,1));X2.lineWidth=1.4;X2.stroke()}
 if(u>0)for(const e of[0,Math.PI])Ci(R*Math.cos(s.a+e),cy+R*.42*Math.sin(s.a+e),6,'#05070a',g.a,1.6);else Ci(0,cy,9,'#05070a',g.a,2);
 const h=u>0?.10+.30*(1-Math.pow(L,.25)):.35*Math.exp(u*14),q=h*Math.cos(2*(s.a??0)-(u>0?0:g.t*20));for(let k=0;k<20;k++){const a=k/20*TAU;Ci(-70+17*Math.cos(a)*(1+q),62+17*Math.sin(a)*(1-q),1.8,g.c)}
 s.w??=[];if(g.run)s.w.push(q);if(s.w.length>240)s.w.shift();Pl(s.w.map((y,i)=>[-38+i*.56,62-y*46]),g.a,1.6);Tx(u>0?'spiralling in':'merged',0,92)});

K('relativity gravity',2,'black-hole','Black hole',"Aim too close and even light can't get out.",
"A black hole is a place where spacetime is bent so far that every path leads inward. Fire light past one: far away it bends slightly, closer it loops round, and nearer still it's gone.",
[["The knife edge","There's an exact aim, about 2.6 times the hole's radius, where light circles before deciding. Slide slowly around it to see the light wrap."],
["The horizon","The dark disc is the event horizon. Crossing it, you might feel nothing special if the hole is big enough, but no signal from you would ever get out."]],
"The ring in the first black hole photo, released in 2019, is glowing gas around exactly this kind of shadow.",
["rₛ = 2GM / c²","Squash a mass M inside this radius and it becomes a black hole. For the Sun that's 3 km. For Earth, about 9 mm."],
[["Squash Earth into a black hole. How wide is its radius?","About 9 millimetres","About 9 kilometres","About 900 kilometres","The radius grows in step with the mass."],
["If the Sun became a black hole of the same mass, Earth would…","keep its orbit","be sucked in","fly away","Gravity at our distance would be unchanged, though it would get very cold."],
["What is the event horizon?","The point of no return","The hole's solid outer surface","A ring of fire","Inside it, every path leads inward."]],
["Aim",.5,6,2.75,v=>fmt(v,2)+' radii'],(g,s)=>{const r=15,path=b=>{const p=[];let x=-100/r,vy=0,vx=Math.sqrt(1+b*b/(x*x+b*b)**1.5),y=-b/vx;const h2=b*b;for(let i=0;i<1500;i++){const R=Math.hypot(x,y);if(R<1)break;if(R>9)if(i>10&&x*vx+y*vy>0)break;const d=.02*clamp(R/2,.4,2),k=-1.5*h2/R**5;vx+=k*x*d;vy+=k*y*d;x+=vx*d;y+=vy*d;p.push([x*r,y*r-2])}return p};
 if(!s.bg)s.bg=[.8,1.6,2.3,3.2,4,4.8,5.6].map(path);s.bg.forEach(p=>Pl(p,Q(.25),1));if(g.ch||!s.p)s.p=path(g.v);const n=Math.floor((g.t*.45%1.25)*s.p.length);Pl(s.p,g.a+'66',1.6);Pl(s.p.slice(0,n),g.a,2.6);const e=s.p[Math.min(n,s.p.length-1)];if(n<s.p.length)Ci(e[0],e[1],3,g.i);
 Ci(0,-2,r,'#020405');Ci(0,-2,r*1.5,0,Q(.45),.9);const l=s.p.at(-1);Tx(Math.hypot(l[0],l[1]+2)<r*1.3?'captured':g.v<3?'swings right round':'bent, but it escapes',0,90)});

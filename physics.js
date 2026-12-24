'use strict';
K('physics',1,'pendulum','Pendulum',"The weight doesn't matter. Only the length does.",
"Swing a heavy ball and a light one on strings of the same length and they keep perfect time. Make the string four times longer and the swing takes twice as long.",
[["Why weight drops out","A heavier ball is pulled harder but is also harder to get moving. The two effects cancel exactly, just as they do for falling objects."],
["Small swings only","The simple rule works for gentle swings. Pull it back a long way and each swing takes noticeably longer."]],
"Pendulum clocks were the best timekeepers in the world for almost 300 years. A one-metre pendulum takes very nearly one second each way.",
["T = 2π · √(L / g)","T is the time for a full swing, L is the length and g is gravity's strength. There's no mass anywhere in it."],
[["To make a pendulum swing half as fast you…","make it four times longer","make the weight four times heavier","double its length","The time grows with the square root of length."],
["Take a pendulum to the Moon and it swings…","more slowly","faster","just the same","Gravity there is about a sixth as strong."],
["Two pendulums have equal length but different weights. They…","swing together","drift apart, heavy one first","drift apart, light one first","Mass cancels out."]],
["Length",20,120,80,v=>fmt(v/80,2)+' m'],(g,s)=>{const L=g.v,w=Math.sqrt(9.8/(L/80)),th=.42*Math.cos(w*g.t);const D=(x,r,c,l)=>{const px=x+L*Math.sin(th),py=-80+L*Math.cos(th);Ln(x,-80,px,py,g.i,1.6);Ci(px,py,r,c);Tx(l,x,-91,8)};Rc(-95,-84,190,4,g.i);D(-45,12,g.b,'heavy');D(45,6,g.a,'light');Tx(`one full swing: ${fmt(TAU/w,2)} s`,0,72,11);Rc(-60,84,120,4,Q(.2));Rc(-60,84,120*((g.t*w/TAU)%1),4,g.a)});

K('physics waves',2,'resonance','Resonance',"Small pushes at the right moment build something huge.",
"Everything that wobbles has a favourite rhythm. Push at that rhythm and every push adds up. Push faster or slower and you end up fighting your own earlier pushes.",
[["Find the peak","The hand shakes the spring. Slide through the frequencies and watch the block. Near its natural rhythm it goes wild."],
["Like a swing","You already do this pushing someone on a swing. You wait for the right moment without thinking about it."]],
"Radios pick one station by resonance. Engineers add heavy dampers to skyscrapers so wind can't push them at their natural rhythm.",
["f₀ = (1 / 2π) · √(k / m)","A stiffer spring k makes the natural rhythm faster. A heavier block m makes it slower."],
[["When is the response biggest?","When pushes match the natural rhythm","When pushes are as strong as possible","When pushes are fastest","Timing matters more than strength."],
["Why do tall buildings have giant swinging weights?","To calm wind-driven swaying","To keep the foundations dry","To help lifts work","They soak up motion near the natural rhythm."],
["Make the block heavier and its natural rhythm gets…","slower","faster","louder","The frequency falls with the square root of mass."]],
["Push rhythm",.3,2.2,.7,v=>fmt(v,2)+'× natural'],(g,s)=>{const r=g.v,z=.09,A=r=>1/Math.hypot(1-r*r,2*z*r),w0=5;s.x??=0;s.vx??=0;s.ph??=0;const n=8,d=g.dt/n*g.run;for(let i=0;i<n;i++){s.ph+=r*w0*d;const f=Math.sin(s.ph)*5;s.vx+=(w0*w0*(f-s.x)-2*z*w0*s.vx)*d;s.x+=s.vx*d}const top=-88+Math.sin(s.ph)*5,y=clamp(-20+s.x*.95,-72,60);
 Rc(-68,top-5,36,6,g.i);Pl(range(41,i=>[-50+(i%4==1?7:i%4==3?-7:0),top+2+(y-12-top-2)*i/40]),g.i,1.6);Rc(-64,y-12,28,24,g.b);const x0=0,y0=62,X=q=>x0+q/2.3*92,Y=a=>y0-a*22;Ln(x0,y0,95,y0);Ln(x0,y0,x0,-70);Fn(x=>Y(A((x-x0)/92*2.3)),x0,94,g.a,2.4);Ci(X(r),Y(A(r)),4,g.b,g.i);Tx('size of wobble',4,-78,8,'left');Tx('push rhythm',48,74,8);Tx(Math.abs(r-1)<.08?'resonance!':r<1?'too slow':'too fast',0,92,11)});

K('physics chaos',2,'double-pendulum','Double pendulum',"No randomness at all, and still impossible to predict.",
"Hang one pendulum from another. Two copies start a thousandth of a degree apart, follow exact laws, and within seconds are doing totally different things. That's chaos.",
[["Tiny errors explode","Every small difference multiplies. To predict twice as far ahead you don't need twice the accuracy, you need vastly more."],
["Not always wild","Start with a small angle and both copies stay together. Chaos needs enough energy. Tap to restart."]],
"The same sensitivity limits weather forecasts to roughly two weeks, however good the computers get.",
["error grows like e^(λt)","λ is called the Lyapunov exponent. When it's above zero, tiny errors blow up and long-range prediction fails."],
[["Chaos in physics means…","tiny differences grow quickly","the rules change over time","things happen at random","The rules are exact, but errors explode."],
["Why can't we forecast weather months ahead?","Tiny measurement errors grow","Computers aren't yet fast enough","Air has no laws","You can never measure the start perfectly."],
["Started from a small angle, the two copies…","stay close together","separate straight away","stop moving","Low energy motion isn't chaotic here."]],
["Starting angle",15,175,130,v=>fmt(v)+'°'],(g,s)=>{if(g.ch||g.tap||!s.u){const a=g.v*Math.PI/180;s.u=[[a,a*.9,0,0],[a+2e-5,a*.9,0,0]];s.tr=[[],[]];s.T=0}
 const G=9.8,D=([a,b,p,q])=>{const d=a-b,k=3-Math.cos(2*d);return[p,q,(-3*G*Math.sin(a)-G*Math.sin(a-2*b)-2*Math.sin(d)*(q*q+p*p*Math.cos(d)))/k,(2*Math.sin(d)*(2*p*p+2*G*Math.cos(a)+q*q*Math.cos(d)))/k]};
 const n=8,h=g.dt/n*1.5*g.run;s.T+=g.dt*g.run;s.u=s.u.map(u=>{for(let i=0;i<n;i++){const ad=(k,f)=>u.map((v,j)=>v+k[j]*f),k1=D(u),k2=D(ad(k1,h/2)),k3=D(ad(k2,h/2)),k4=D(ad(k3,h));u=u.map((v,j)=>v+h/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]))}return u});
 const l=42,cy=-14;s.u.forEach((u,i)=>{const x=l*Math.sin(u[0]),y=cy+l*Math.cos(u[0]),x2=x+l*Math.sin(u[1]),y2=y+l*Math.cos(u[1]),c=i?g.b:g.a;if(g.run)s.tr[i].push([x2,y2]);if(s.tr[i].length>140)s.tr[i].shift();X2.globalAlpha=.45;Pl(s.tr[i],c,1.4);X2.globalAlpha=1;Ln(0,cy,x,y,c,2.4);Ln(x,y,x2,y2,c,2.4);Ci(x,y,4,c);Ci(x2,y2,5.5,c)});Ci(0,cy,2.4,g.i);Tx('started 0.001° apart · tap to restart',0,93,8)});

K('physics energy',1,'collisions','Collisions',"Momentum never goes missing.",
"When two things collide, their total momentum before and after is exactly the same. In a perfectly bouncy crash the energy of motion is also kept, and those two rules decide everything.",
[["Equal weights swap","With equal carts, the moving one stops dead and the other leaves at the same speed. That's the trick behind a Newton's cradle."],
["Heavy meets light","Make the moving cart much heavier and it barely slows, while the light one shoots off at almost twice its speed."]],
"Rockets work by the same rule. Throw gas backwards and the rocket has to go forwards, with nothing to push against needed.",
["m₁v₁ + m₂v₂ = constant","m is mass and v is velocity, with direction. One side can only gain what the other loses."],
[["Two equal bouncy balls collide, one at rest. The moving one…","stops","bounces back at full speed","carries on unchanged","It hands all its speed to the other ball."],
["How can a rocket work in empty space?","It pushes on its own exhaust","It pushes on the air behind","It rides sunlight","Momentum of the gas one way, rocket the other."],
["A truck hits a parked bouncy ball. The ball leaves at up to…","twice the truck's speed","the truck's speed","half the truck's speed","From the truck's view it bounces off at the same speed."]],
["Moving cart's mass",.2,5,2,v=>fmt(v,1)+'× the other'],(g,s)=>{const m=g.v,v=36;if(g.ch||s.x1==null){s.x1=-80;s.x2=5;s.v1=v;s.v2=0;s.T=0}s.x1+=s.v1*g.dt*g.run;s.x2+=s.v2*g.dt*g.run;s.T+=g.dt*g.run;const w1=12+m*4,w2=16;if(s.x1+w1/2>=s.x2-w2/2&&s.v1>s.v2){const a=s.v1,b=s.v2;s.v1=((m-1)*a+2*b)/(m+1);s.v2=((1-m)*b+2*m*a)/(m+1)}if(s.T>4.2){s.x1=-80;s.x2=5;s.v1=v;s.v2=0;s.T=0}
 const C=(x,w,c,l,V)=>{Rc(x-w/2,-30-w*.7+w*.1,w,w*.6,c);Ci(x-w*.28,-30+w*.05,2.6,g.i);Ci(x+w*.28,-30+w*.05,2.6,g.i);if(Math.abs(V)>.5)Ar(x,-40-w,x+V*.45,-40-w,c,2.4)};Ln(-100,-26,100,-26,g.i,2);C(s.x1,w1,g.a,'',s.v1);C(s.x2,w2,g.b,'',s.v2);const tot=m*v,k=150/Math.max(tot,1),p1=m*s.v1*k,p2=s.v2*k,x0=-75,z=Math.min(0,p1);Tx('momentum',-95,12,8,'left');Rc(x0+Math.min(0,p1),20,Math.abs(p1),12,g.a);Rc(x0+(p1<0?0:p1),20,p2,12,g.b);Tx('total before',-95,46,8,'left');Rc(x0,54,150,12,Q(.45));Tx(p1<0?'moving left counts as negative':'always adds to the same total',0,88)});

K('physics',1,'angular-momentum','Spinning skater',"Pull in your arms and the universe spins you faster.",
"A spinning thing keeps its amount of spin unless something twists it. Bring the weight closer to the middle and it must turn faster to keep the total the same.",
[["Where the extra energy comes from","The skater really does gain energy. It comes from their muscles, pulling their arms inwards against the outward tug."],
["Try it yourself","Sit on an office chair with a heavy book in each hand, arms out. Get a push, then pull the books in. Hold on."]],
"Divers and cats use it to turn in mid-air. It's also why a collapsing star's core ends up spinning many times a second.",
["I · ω = constant","I measures how spread out the weight is, and ω is how fast it turns. Halve one and the other doubles."],
[["A skater pulls their arms in. Their spin gets…","faster","slower","no different","Less spread means more speed."],
["What stays constant while they do it?","Angular momentum","Energy of motion","Speed","Their muscles add energy, but no outside twist acts."],
["Why do neutron stars spin so fast?","They shrank enormously","They are extremely hot","They are magnetic","It's the same effect on a giant scale."]],
["Arm reach",10,70,55],(g,s)=>{const r=g.v,I=500+r*r,w=5200/I*1.1;s.a=(s.a??0)+w*g.dt*g.run;const cy=-22,c=Math.cos(s.a),sn=Math.sin(s.a);Pl(range(61,k=>[r*Math.cos(k/60*TAU),cy+r*.28*Math.sin(k/60*TAU)]),Q(.35),1);const D=e=>{const x=e*r*c,y=cy+e*r*.28*sn;Ln(0,cy-2,x,y,g.i,4);Ci(x,y,7,e>0?g.a:g.b)};const f=sn>0;D(f?-1:1);Ln(0,cy-10,0,cy+30,g.i,12);Ln(0,cy+28,-5,cy+62,g.i,5);Ln(0,cy+28,5,cy+62,g.i,5);Ci(0,cy-26,9,g.i);D(f?1:-1);const b=(y,k,l,col)=>{Tx(l,-95,y,8,'left');Rc(-30,y-4,120*clamp(k),8,col)};b(66,w/9.6,'speed',g.a);b(80,(I-500)/4900+.08,'spread',g.b);Tx('speed × spread stays the same',0,94,8)});

K('physics',2,'gyroscope','Gyroscope',"A spinning wheel that refuses to fall over.",
"Hold a still wheel by one end of its axle and it drops. Spin it first and it hangs there, slowly swinging around in a circle instead. The faster the spin, the slower it swings.",
[["Why sideways?","Gravity tries to tip the wheel. But a twist adds to the spin it already has, and for a spinning wheel that means its axis turns sideways rather than down."],
["Slow it down","Lower the spin with the slider and the wheel circles faster. In real life it then droops and falls."]],
"Spinning wheels turn the space station without fuel. Earth itself wobbles like this, once every 26,000 years, which slowly changes the pole star.",
["Ω = τ / (I · ω)","Ω is how fast the axle circles, τ is gravity's twist, and Iω is the wheel's spin. More spin, less circling."],
[["Spin a gyroscope faster and it circles…","more slowly","faster","the other way","The circling speed is twist divided by spin."],
["What does Earth's 26,000-year wobble change?","Which star is above the pole","How many hours are in a day","The Moon's phase","Its axis traces out a slow circle."],
["How does the ISS turn without fuel?","Big spinning wheels","Solar wind","Magnets on Earth","Tilting the wheels twists the station."]],
["Wheel spin",2,10,6],(g,s)=>{const w=g.v;s.p=(s.p??.4)+g.dt*g.run*4.4/w;s.r=(s.r??0)+g.dt*g.run*w*1.2;const cy=-10,L=58,c=Math.cos(s.p),n=Math.sin(s.p),pr=(x,y,z)=>[x,cy-y+z*.32];const ax=[c,0,n],u=[-n,0,c];Pl([[-14,85],[0,cy],[14,85]],g.i,2.4);Pl(range(61,k=>pr(L*Math.cos(k/60*TAU),0,L*Math.sin(k/60*TAU))),Q(.35),1,0);
 const e=pr(L*ax[0],0,L*ax[2]),W=a=>{const R=34;return pr(L*ax[0]+R*Math.sin(a)*u[0],R*Math.cos(a),L*ax[2]+R*Math.sin(a)*u[2])};const f=pr(74*ax[0],0,74*ax[2]);const wh=()=>{Pl(range(41,k=>W(k/40*TAU)),g.b,5,1,'rgba(163,18,47,.14)');for(let k=0;k<6;k++)Ln(...e,...W(s.r+k/6*TAU),g.b,1.4)};if(n<0)wh();Ln(0,cy,...f,g.i,3);if(n>=0)wh();Ci(0,cy,3.5,g.i);Ar(e[0],e[1],e[0],e[1]+30,g.a,2.4);Tx('gravity',e[0]+(c>0?-22:22),e[1]+44,8,'center',g.a);Tx('it swings round instead of falling',0,93,8)});

K('physics',1,'projectile','Projectile motion',"Sideways and downwards don't talk to each other.",
"A thrown ball does two separate things at once. It coasts sideways at a steady speed, and it falls like any dropped ball. Put them together and you get a curve called a parabola.",
[["Pairs of angles","With no air, 30° and 60° land in the same place. One goes flat and fast, the other high and slow. 45° goes furthest."],
["Real air spoils it","Drag shortens everything and makes the drop steeper. The best angle for a real ball is lower than 45°."]],
"A bullet fired level and one dropped from the same height hit flat ground at the same time, if you ignore the air.",
["range = v² · sin(2θ) / g","v is the launch speed, θ the angle, g gravity. sin(2θ) peaks at 45°, which is why that angle wins."],
[["With no air, which angle throws furthest?","45°","60°","30°","It balances air time against sideways speed."],
["With no air, 30° lands in the same place as…","60°","45°","75°","Angles that add to 90° match."],
["At the very top of its flight the ball has…","only sideways speed","no speed at all","maximum speed","It pauses vertically but keeps drifting."]],
["Angle",10,80,55,v=>fmt(v)+'°'],(g,s)=>{const G=60,v=104,y0=66,x0=-90,at=(d,t)=>{const a=d*Math.PI/180;return[x0+v*Math.cos(a)*t,y0-v*Math.sin(a)*t+G*t*t/2]},T=d=>2*v*Math.sin(d*Math.PI/180)/G,path=d=>range(41,i=>at(d,T(d)*i/40));Ln(-100,y0,100,y0,g.i,2);for(const d of[15,30,45,60,75])Pl(path(d),Q(.22),1);Pl(path(90-g.v),g.c,1.4);Pl(path(g.v),g.a,2.4);const t=(g.t*1.1)%(T(g.v)+.5),q=Math.min(t,T(g.v)),p=at(g.v,q),a=g.v*Math.PI/180;Ar(...p,p[0]+v*Math.cos(a)*.22,p[1],g.b,2);Ar(...p,p[0],p[1]-(v*Math.sin(a)-G*q)*.22,g.b,2);Ci(...p,5,g.a);Tx(`green: ${fmt(90-g.v)}° lands in the same spot`,0,84)});

K('physics probability energy',2,'entropy','Entropy',"Why eggs don't unscramble.",
"Mixed-up arrangements hugely outnumber tidy ones. Let things shuffle at random and they almost always end up mixed, simply because there are more ways to be mixed. That's the arrow of time.",
[["Nothing forbids it","Each particle's motion would look fine in reverse. With 4 particles you'll see them separate again now and then. With 100 you'd wait far longer than the age of the universe."],
["Tap to reset","The line shows how many of the left-hand kind are still on the left. It heads for half and then only jitters."]],
"It sets the limit on every engine and is why your phone gets warm. Useful, ordered energy always ends up as spread-out heat.",
["S = k · log W","W is the number of ways to arrange things that look the same from outside. S is entropy. It's carved on Ludwig Boltzmann's gravestone."],
[["Why does milk mix into coffee but never un-mix?","Mixed arrangements vastly outnumber separate ones","Milk molecules are too heavy to move back","A law forbids it absolutely","It's overwhelming odds, not a ban."],
["What does high entropy mean?","Many equivalent arrangements","A very high temperature inside","Lots of energy","It counts the ways things could be arranged."],
["With just 4 particles, separation…","happens now and then","never happens at all","always happens","Small numbers make rare events common."]],
["Particles of each kind",2,60,30],(g,s)=>{const n=Math.round(g.v);if(g.ch||g.tap||!s.p){s.p=range(2*n,i=>{const a=rnd()*TAU,sp=26+rnd()*22;return[(i<n?-1:1)*(6+rnd()*84),-86+rnd()*96,Math.cos(a)*sp,Math.sin(a)*sp,i<n]});s.w=[]}for(const p of s.p){p[0]+=p[2]*g.dt*g.run;p[1]+=p[3]*g.dt*g.run;if(Math.abs(p[0])>92){p[2]=-Math.sign(p[0])*Math.abs(p[2])}if(p[1]<-88)p[3]=Math.abs(p[3]);if(p[1]>12)p[3]=-Math.abs(p[3]);Ci(p[0],p[1],3.2,p[4]?g.a:g.b)}Rc(-96,-92,192,108,0,g.i,2);Ln(0,-92,0,16,Q(.4),1,[3,3]);
 const f=s.p.filter(p=>p[4]&&p[0]<0).length/n;if(g.run)s.w.push(f);if(s.w.length>380)s.w.shift();Ln(-95,72,95,72,Q(.5));Ln(-95,51,95,51,Q(.4),1,[3,3]);Pl(s.w.map((v,i)=>[-95+i/2,72-v*42]),g.a,1.8);Tx('blue still on the left: '+fmt(f*100)+'%',0,86,9)});

K('physics probability energy',2,'temperature','What temperature is',"Heat is just jiggling.",
"In air, molecules fly about at hundreds of metres a second. Temperature measures their average energy of motion. But they don't all move alike: a few are slow and a few are very fast.",
[["The spread matters","Raise the temperature and the whole curve slides and flattens. The fast tail grows the most, which is why reactions speed up so sharply when heated."],
["Absolute zero","Cool things down and the motion fades towards a minimum at −273.15 °C. You can get close but never quite arrive."]],
"Puddles dry without boiling because the fastest molecules escape first. That leaves the rest cooler, which is why sweating works.",
["average energy = (3/2) · k · T","k is Boltzmann's constant and T is temperature in kelvin, counted from absolute zero."],
[["Temperature measures…","average energy of motion of particles","total amount of heat stored inside","how many particles there are","A sparkler's sparks are very hot but hold little heat."],
["Why does sweating cool you?","The fastest molecules leave","Sweat starts out ice cold","It blocks sunlight","What stays behind has less energy on average."],
["Absolute zero is about…","−273 °C","0 °C","−100 °C","It's the lowest possible temperature."]],
["Temperature",50,900,300,v=>fmt(v-273)+' °C'],(g,s)=>{const T=g.v,k=Math.sqrt(T/300)*34;s.p??=range(70,()=>[rnd()*180-90,rnd()*90-90,gauss(),gauss()]);for(const p of s.p){p[0]+=p[2]*k*g.dt*g.run;p[1]+=p[3]*k*g.dt*g.run;if(Math.abs(p[0])>91)p[2]=-Math.sign(p[0])*Math.abs(p[2]);if(p[1]<-91)p[3]=Math.abs(p[3]);if(p[1]>4)p[3]=-Math.abs(p[3]);const v=Math.hypot(p[2],p[3])*k;Ci(p[0],p[1],3,`hsl(${clamp(230-v*2.2,0,230)},80%,42%)`)}Rc(-95,-95,190,103,0,g.i,2);
 const f=(x,k)=>{const v=(x+90)*.95;return v*v/(k**3)*Math.exp(-v*v/(2*k*k))*34/.736};Ln(-90,76,92,76,g.i);Fn(x=>76-f(x,34)*20,-90,90,Q(.35),1.2);const p=[[-90,76]];for(let x=-90;x<=90;x++)p.push([x,76-f(x,k)*20]);p.push([90,76]);Pl(p,g.b,2.2,0,'rgba(163,18,47,.18)');Tx('slow',-84,88,8,'left');Tx('fast',90,88,8,'right');Tx('how many at each speed',0,20,8)});

K('physics energy',2,'heat-engine','Heat engines',"No engine can use all its heat. It's a law.",
"Engines run on a flow of heat from hot to cold and skim off some as work. The rest has to be dumped. How much you can skim is capped by the two temperatures, whatever the design.",
[["The best possible","In 1824 Sadi Carnot found the limit for a perfect engine. Real ones do worse. A car engine manages roughly 20 to 40%."],
["Hotter is better","Raise the hot side and the cap goes up. That's why power stations and jet engines push their materials to the edge."]],
"A fridge is a heat engine run backwards. A heat pump can move three or four units of heat for each unit of electricity used.",
["best efficiency = 1 − T cold / T hot","Temperatures are in kelvin. You'd need a cold side at absolute zero to reach 100%."],
[["Why can't an engine be 100% efficient?","Some heat must go to the cold side","Fuel never burns completely","Fuel is impure","Even a frictionless engine has this limit."],
["How can you raise the limit?","Make the hot side hotter","Burn the fuel more quickly","Run it faster","Only the two temperatures matter."],
["A fridge is best described as…","a heat engine in reverse","a device that creates cold","a type of battery","It uses work to push heat from cold to hot."]],
["Hot side",50,1500,600,v=>fmt(v)+' °C'],(g,s)=>{const Th=g.v+273,Tc=293,e=1-Tc/Th,H=60,wk=H*e,cd=H-wk;Rc(-92,-86,184,24,'#c22f1a');Tx(`hot: ${fmt(g.v)} °C`,0,-74,10,'center','#fff');Rc(-92,50,184,24,'#2f6fc0');Tx('cold: 20 °C',0,62,10,'center','#fff');Rc(-30,-62,H,34,'rgba(194,47,26,.55)');Ci(0,-8,22,g.i);X2.save();X2.translate(0,-8);X2.rotate(g.t*3);for(let k=0;k<4;k++){X2.rotate(TAU/4);Rc(-1.6,0,3.2,18,g.f)}X2.restore();Rc(-cd/2,12,cd,38,'rgba(47,111,192,.55)');const w=wk*.9;Pl([[22,-8-w/2],[60,-8-w/2],[60,-8-w/2-5],[60+8+w*.3,-8],[60,-8+w/2+5],[60,-8+w/2],[22,-8+w/2]],0,0,1,g.c);Tx('work',50,-8,9,'center','#fff');for(let i=0;i<8;i++){const u=(g.t*.5+i/8)%1;Ci(-24+48*((i*.37)%1),-62+34*u,1.8,'#fff');Ci(((i*.61)%1-.5)*cd*.8,14+34*u,1.8,'#fff')}Tx(`at best ${fmt(e*100)}% becomes work`,0,90,11)});

K('physics probability',1,'brownian-motion','Brownian motion',"The jitter that proved atoms are real.",
"Look at a speck of dust in water under a microscope and it never sits still. It's being knocked about by molecules far too small to see. Each hit is tiny, but they never balance perfectly.",
[["The big one is blind","The large ball has no motion of its own. Every zigzag is a run of uneven bumps from the small ones."],
["Einstein's proof","In 1905 Einstein worked out how far a speck should wander. Experiments soon matched, and the last serious doubts about atoms faded."]],
"The same maths prices options on the stock market and describes how smells drift across a room.",
["average distance ∝ √time","To wander twice as far takes four times as long. Random motion is a slow way to get anywhere."],
[["What moves the dust speck?","Uneven hits from molecules","Tiny currents in the water","Its own energy","Billions of hits rarely cancel perfectly."],
["To drift twice as far takes…","4 times as long","2 times as long","8 times as long","Distance grows with the square root of time."],
["Why did it matter in 1905?","It gave strong evidence for atoms","It proved that light is a wave","It explained light","Atoms were still doubted by some scientists."]],
["Temperature",1,10,5],(g,s)=>{const k=14+g.v*8;s.p??=range(110,()=>[rnd()*190-95,rnd()*170-92,gauss(),gauss()]);s.B??={x:0,y:-10,vx:0,vy:0};s.tr??=[];const B=s.B,R=13;for(const p of s.p){p[0]+=p[2]*k*g.dt*g.run;p[1]+=p[3]*k*g.dt*g.run;if(Math.abs(p[0])>95){p[2]=-Math.sign(p[0])*Math.abs(p[2])}if(p[1]<-94)p[3]=Math.abs(p[3]);if(p[1]>78)p[3]=-Math.abs(p[3]);const dx=p[0]-B.x,dy=p[1]-B.y,d=Math.hypot(dx,dy);if(d<R+2){const nx=dx/d,ny=dy/d,v=p[2]*k*nx+p[3]*k*ny-B.vx*nx-B.vy*ny;if(v<0){const M=9;B.vx+=2*v*nx/(M+1);B.vy+=2*v*ny/(M+1);p[2]-=2*M*v*nx/(M+1)/k;p[3]-=2*M*v*ny/(M+1)/k;const m=Math.hypot(p[2],p[3]);if(m>3){p[2]*=3/m;p[3]*=3/m}}p[0]=B.x+nx*(R+2);p[1]=B.y+ny*(R+2)}Ci(p[0],p[1],1.8,g.a)}
 B.x+=B.vx*g.dt*g.run;B.y+=B.vy*g.dt*g.run;B.vx*=.995;B.vy*=.995;if(Math.abs(B.x)>80)B.vx=-Math.sign(B.x)*Math.abs(B.vx);if(B.y<-78)B.vy=Math.abs(B.vy);if(B.y>62)B.vy=-Math.abs(B.vy);if(g.run)s.tr.push([B.x,B.y]);if(s.tr.length>700)s.tr.shift();Pl(s.tr,g.b,1.4);Ci(B.x,B.y,R,g.b,g.i,1.4);Tx('the red line is where it has been',0,92,8)});

K('physics electricity',1,'electric-field','Electric field',"Charges feel each other through empty space.",
"Every charge fills the space around it with a field. The lines show which way a small positive charge would be pushed. Opposites link up, likes shove apart.",
[["Read the lines","They start on positive charges and end on negative ones. Where they crowd together the push is strong."],
["Change the charge","Slide from negative to positive. At zero, the left charge's lines go straight out in every direction."]],
"A photocopier, an inkjet and the touchscreen under your thumb all work by shaping electric fields.",
["F = k · q₁ · q₂ / r²","The push doubles if either charge doubles. Move twice as far away and it drops to a quarter."],
[["Field lines point…","from positive to negative","from negative to positive","in circles around a charge","They show the push on a positive charge."],
["Double the distance and the force becomes…","a quarter","a half","double","It follows an inverse-square law."],
["Where is the field strongest?","Where lines are crowded","Where lines are spread out","Where there are no lines","Density of lines shows strength."]],
["Right-hand charge",-3,3,-2,v=>(v>0?'+':'')+fmt(v,1)],(g,s)=>{const q=[[-40,-10,2],[40,-10,g.v]],E=(x,y)=>{let a=0,b=0;for(const[X,Y,c]of q){const dx=x-X,dy=y-Y,r=Math.hypot(dx,dy)+.01;a+=c*dx/r**3;b+=c*dy/r**3}return[a,b]};if(g.ch||!s.l){s.l=[];for(const[X,Y,c]of q){const n=Math.round(Math.abs(c)*8);for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,p=[[X+7*Math.cos(a),Y+7*Math.sin(a)]],d=c>0?1:-1;for(let k=0;k<420;k++){const[x,y]=p.at(-1),e=E(x,y),m=Math.hypot(...e)||1;const nx=x+e[0]/m*d*1.2,ny=y+e[1]/m*d*1.2;if(Math.abs(nx)>170||Math.abs(ny)>140||q.some(z=>Math.hypot(nx-z[0],ny-z[1])<6))break;p.push([nx,ny])}s.l.push([p,d])}}}
 for(const[p,d]of s.l){Pl(p,g.a,1.2);for(let m=14;m<p.length-2;m+=45){const j=d>0?m:m;const a=p[j],b=p[j+2];d>0?Ar(...a,...b,g.a,1,5):Ar(...b,...a,g.a,1,5)}}q.forEach(([x,y,c])=>{Ci(x,y,8+Math.abs(c)*1.2,c>0?g.b:c<0?'#1b2c66':Q(.4));Tx(c>.05?'+':c<-.05?'−':'0',x,y,12,'center','#fff')})});

K('physics electricity',2,'magnetic-force','Magnetic force',"A force that steers but never speeds up.",
"A magnet pushes a moving charge sideways, always at right angles to its motion. So the charge can't gain speed. It just keeps turning, and goes round in a circle.",
[["Bend it tighter","Turn up the field and the circle shrinks. A heavier or faster particle makes a bigger one. The three tracks here have different masses."],
["A particle's fingerprint","Measure the curve and you know the particle's momentum. That's how detectors identify what came out of a collision."]],
"Earth's field steers charged particles from the Sun towards the poles, where they light up the air as auroras.",
["r = m · v / (q · B)","r is the circle's radius, m mass, v speed, q charge and B the field strength."],
[["What can a steady magnetic field do to a moving charge?","Change its direction","Make it speed up","Stop it","The force is always sideways."],
["A stronger field makes the circle…","smaller","bigger","square","The radius is one over the field strength."],
["Auroras happen near the poles because…","Earth's field steers particles there","the cold air there glows by itself","the ozone is thinner","Charged particles follow field lines."]],
["Field strength",1,6,2.6],(g,s)=>{const B=g.v;for(let x=-90;x<=90;x+=20)for(let y=-85;y<=75;y+=20){X2.globalAlpha=.25+B*.06;Ln(x-2,y-2,x+2,y+2,g.i,1);Ln(x+2,y-2,x-2,y+2,g.i,1);X2.globalAlpha=1}const u=(g.t*.3)%1.15;[[1,g.a,'light'],[2,g.b,'medium'],[3.2,g.c,'heavy']].forEach(([m,c,l])=>{const r=m*44/B,L=Math.min(TAU*.98,260/r),x0=-70,y0=14,P=a=>[x0+r-r*Math.cos(a),y0-r*Math.sin(a)],n=Math.min(1,u);Pl(range(61,i=>P(L*n*i/60)),c,2.4);Ci(...P(L*n),4,c)});Rc(-76,9,12,12,g.i);Tx('light',-20,88,9,'center',g.a);Tx('medium',22,88,9,'center',g.b);Tx('heavy',66,88,9,'center',g.c);Tx('field points into the page',0,-93,8)});

K('physics electricity energy',1,'induction','Induction',"Move a magnet, make electricity.",
"A still magnet in a coil of wire does nothing. Move it and current flows. It's change that counts, so moving faster gives more. Almost all the world's electricity is made this way.",
[["Push and pull back","The needle flips as the magnet goes in and comes out. The current always flows in the direction that resists the change."],
["Going the other way","Send a changing current through one coil and it makes current in another nearby. That's a transformer, or a wireless charger."]],
"Wind turbines, coal plants, hydro dams and nuclear stations all end the same way: something spins a magnet near a coil.",
["voltage = −N · ΔΦ / Δt","Φ is the amount of field passing through the coil, and N is the number of turns. The minus sign means it fights the change."],
[["A strong magnet sits still inside a coil. How much current flows?","None","A lot","A little, forever","Only a changing field makes a voltage."],
["What gives a bigger voltage?","Moving the magnet faster","Using a colder magnet","Painting the coil","The rate of change is what matters."],
["Which of these works by induction?","A wireless phone charger","A battery-powered torch","A battery","A changing field in the pad drives current in the phone."]],
["Shaking speed",.3,3,1.2],(g,s)=>{const w=g.v*1.6;s.p=(s.p??0)+w*g.dt*g.run;const x=-28+62*Math.sin(s.p),v=62*w*Math.cos(s.p),cx=30,W=20,fl=X=>1/(1+((X-cx)/W)**2)**1.5,d=(fl(x+.5+22)-fl(x-.5+22)),emf=-d*v*.2;const cy=-46;for(let i=0;i<7;i++){X2.beginPath();X2.ellipse(cx-18+i*6,cy,4,22,0,Math.PI/2,Math.PI*1.5);X2.strokeStyle='#a0541c';X2.lineWidth=2.4;X2.stroke()}Rc(x-22,cy-9,22,18,g.a);Rc(x,cy-9,22,18,g.b);Tx('S',x-11,cy,9,'center','#fff');Tx('N',x+11,cy,9,'center','#fff');for(let i=0;i<7;i++){X2.beginPath();X2.ellipse(cx-18+i*6,cy,4,22,0,-Math.PI/2,Math.PI/2);X2.strokeStyle='#c8702c';X2.lineWidth=2.4;X2.stroke()}
 Pl([[cx-18,cy+22],[cx-18,8],[cx-30,8]],'#a0541c',2);Pl([[cx+18,cy+22],[cx+18,8],[cx+30,8]],'#a0541c',2);const br=clamp(Math.abs(emf)*1.5);Ci(cx,12,14,`rgba(255,240,120,${.15+.85*br})`,g.i,1.6);if(br>.3)for(let i=0;i<8;i++){const a=i/8*TAU;Ln(cx+17*Math.cos(a),12+17*Math.sin(a),cx+(17+8*br)*Math.cos(a),12+(17+8*br)*Math.sin(a),'#fffbe0',2)}s.w??=[];if(g.run)s.w.push(emf);if(s.w.length>380)s.w.shift();Ln(-95,60,95,60,Q(.4));Pl(s.w.map((e,i)=>[-95+i/2,60-clamp(e,-1.3,1.3)*17]),g.a,2);Tx('voltage',-95,36,8,'left');Tx('it only lights while the magnet moves',0,92,8)});

K('physics light waves electricity',2,'electromagnetic-waves','Electromagnetic waves',"Radio, colours and X-rays are all the same thing.",
"A changing electric field makes a magnetic field, and a changing magnetic field makes an electric one. The pair keep each other going and race off at the speed of light.",
[["Only the length differs","Slide from radio to gamma. The wave is the same, only shorter. Your eyes catch one narrow slice in the middle."],
["Found on paper","In the 1860s James Clerk Maxwell's equations predicted waves moving at a certain speed. It matched the measured speed of light. So light must be one of them."]],
"Wi-Fi, microwaves, TV remotes, sunburn and hospital X-rays: one kind of wave, very different sizes.",
["c = f · λ","Speed equals frequency times wavelength. The speed is fixed, so shorter waves must wiggle faster."],
[["What is the difference between radio waves and X-rays?","Wavelength","Speed","What they're made of","Both are electromagnetic and both move at light speed."],
["In a light wave, the electric and magnetic fields are…","at right angles to each other","always pointing the same way","never both present","They're also both at right angles to the direction of travel."],
["Shorter wavelength means each photon has…","more energy","less energy","less speed","That's why UV burns and radio doesn't."]],
["Wavelength",0,6,3,v=>['radio','microwave','infrared','visible','ultraviolet','X-ray','gamma'][Math.round(v)]],(g,s)=>{const k=g.v,n=Math.round(k),L=95/(1+k*1.05),pr=(x,y,z)=>[x+z*.35,-18-y+z*.55];const ph=g.t*4;Ar(-98,-18,98,-18,Q(.6),1.2);const e=[],m=[];for(let x=-92;x<=90;x+=1){const a=Math.sin(x/L*TAU-ph)*38;e.push(pr(x,a,0));m.push(pr(x,0,a))}for(let i=0;i<e.length;i+=4){Ln(-92+i,-18,...e[i],'rgba(163,18,47,.35)',1);Ln(-92+i,-18,...m[i],'rgba(26,63,176,.35)',1)}Pl(m,g.a,2.2);Pl(e,g.b,2.2);Tx('electric',-92,-72,9,'left',g.b);Tx('magnetic',-92,30,9,'left',g.a);
 const N=['radio','microwave','infrared','visible','UV','X-ray','gamma'],S=['metres and up','about a centimetre','a hair’s width or less','400 to 700 nanometres','around a virus','around an atom','smaller than an atom'];for(let i=0;i<7;i++){if(i==3)for(let j=0;j<13;j++)Rc(-93+3*26.6+j*2,52,2.1,12,`hsl(${j*22},85%,50%)`);else Rc(-93+i*26.6,52,25.4,12,Q(.2))}Rc(-93+n*26.6,52,25.4,12,0,g.i,2.4);Tx(N[n],0,78,12);Tx(S[n],0,92,8)});

K('physics waves',1,'interference','Interference',"Two waves can add up to nothing.",
"Drop two stones in a pond and their ripples cross. Where crest meets crest you get a bigger wave. Where crest meets trough the water stays flat. Those calm lines stand still.",
[["Move the sources","Push them further apart and more calm lines fan out between them."],
["They pass right through","Waves don't bump or bounce off each other. They add for a moment, then carry on as if nothing happened."]],
"Noise-cancelling headphones play a flipped copy of outside noise so the two cancel at your ear. Soap bubbles get their colours the same way.",
["cancel when path difference = (n + ½) · λ","If one wave has travelled half a wavelength further, crests meet troughs."],
[["Two identical waves arrive exactly out of step. You get…","nothing","a bigger wave","a faster wave","Crest plus trough cancels."],
["How do noise-cancelling headphones work?","They add a flipped sound wave","They block your ears with foam","They turn sound into light","The two waves cancel out."],
["After two ripples cross, they…","carry on unchanged","merge into one","stop","Waves add only while they overlap."]],
["Distance apart",0,90,46],(g,s)=>{const d=g.v/2,A=hex(g.f),B=[20,50,140],W=[255,255,255];Im(s,'m',130,100,true,(i,j)=>{const x=(i-65)*1.7,y=(j-50)*1.75,r=Math.hypot(x+d,y),q=Math.hypot(x-d,y),v=(Math.sin(r*.42-g.t*5)/(1+r*.012)+Math.sin(q*.42-g.t*5)/(1+q*.012))/2;return v>0?blend(A,W,v*.95):blend(A,B,-v*.95)},-111,-88,221,175);Ci(-d,0,4,g.b,g.i);Ci(d,0,4,g.b,g.i);Tx('white is a crest, blue is a trough',0,94,8)});

K('physics waves',1,'standing-waves','Standing waves',"Why a string only plays certain notes.",
"Pluck a string fixed at both ends and only whole numbers of humps can survive. Each hump count is a note. A guitar's sound is many of these ringing together.",
[["Still points","The dots never move. They're called nodes. Touch a guitar string lightly on one and you force it to play the higher note, a harmonic."],
["Two waves in disguise","It looks like it's standing, but it's really two identical waves running in opposite directions."]],
"Why does a violin sound different from a flute on the same note? They have different mixes of these harmonics.",
["f = n · v / 2L","n is the number of humps, v is the wave speed on the string, L its length. Shorten the string and the pitch goes up."],
[["Pressing a guitar string at a fret makes the note higher because…","the string is shorter","the string is heavier","the string is louder","Frequency goes as one over length."],
["A node is a point that…","stays still","moves the most","makes the sound","The two waves always cancel there."],
["The third harmonic has a frequency of…","3 times the lowest","9 times the lowest","a third of the lowest","Frequencies are whole-number multiples."]],
["Humps",1,8,3],(g,s)=>{const n=Math.round(g.v),A=36,w=2+n*1.3,y0=-25,f=(x,k)=>y0-A*Math.sin(n*Math.PI*(x+90)/180)*k;Fn(x=>f(x,1),-90,90,Q(.2),1);Fn(x=>f(x,-1),-90,90,Q(.2),1);Fn(x=>f(x,Math.cos(g.t*w)),-90,90,g.a,3);for(let k=0;k<=n;k++)Ci(-90+180*k/n,y0,3.6,g.b);const y1=52;for(let m=1;m<=8;m++){Rc(-90+(m-1)*22.8,y1,20,16,m==n?g.a:Q(.18));Tx(m,-80+(m-1)*22.8,y1+8,9,'center',m==n?'#fff':g.i)}Tx(`${n}× the lowest note`+(n==2||n==4||n==8?' · same note, higher':''),0,86)});

K('physics waves',1,'sonic-boom','Sonic boom',"Outrun your own sound and it hits all at once.",
"A moving source chases the waves it sends ahead, squashing them. That's why a siren sounds higher coming at you. Reach the speed of sound and the waves pile up into one wall.",
[["The cone","Past Mach 1 every wave edge lines up along a cone. When that cone sweeps over you, you hear the boom."],
["Not just once","People often think the boom happens at the moment of breaking the barrier. In fact the plane drags it along the whole way it's supersonic."]],
"Speed cameras and heart ultrasounds both use the squashed waves to measure how fast something is moving.",
["sin(cone angle) = 1 / Mach","At Mach 1 the cone is flat. At Mach 2 it narrows to 30° either side."],
[["An ambulance drives towards you. Its siren sounds…","higher","lower","the same","The waves in front are squashed together."],
["When does a supersonic plane make its boom?","The whole time it's supersonic","Only when it passes Mach 1","Only when it slows down","The cone trails along behind it."],
["Go faster past Mach 1 and the cone gets…","narrower","wider","flatter","The sine of its angle is 1 over Mach."]],
["Speed",0,2.2,.6,v=>'Mach '+fmt(v,2)],(g,s)=>{const M=g.v,c=34;if(g.ch||!s.w){s.w=[];s.T=0;s.q=0;s.x=M>0?-85:0}s.T+=g.dt*g.run;s.x+=M*c*g.dt*g.run;s.q+=g.dt*g.run;if(s.q>.26){s.q=0;s.w.push([s.x,s.T])}if(s.x>105){s.x=-100;s.w=[]}const cy=-6;X2.save();X2.beginPath();X2.rect(-140,-98,280,182);X2.clip();for(const[x,t]of s.w)Ci(x,cy,(s.T-t)*c,0,Q(clamp(.8-(s.T-t)*.12,.12,.8)),1.3);s.w=s.w.filter(w=>s.T-w[1]<6);if(M>1.02){const a=Math.asin(1/M),L=170;for(const e of[-1,1])Ln(s.x,cy,s.x-L*Math.cos(a),cy+e*L*Math.sin(a),g.b,2.4)}X2.restore();Pl([[s.x+9,cy],[s.x-7,cy-5],[s.x-3,cy],[s.x-7,cy+5]],0,0,1,g.a);Tx(M<.05?'standing still':M<.97?'squashed in front, stretched behind':M<1.03?'waves pile up in a wall':'the boom rides on the cone',0,93)});

K('physics light',1,'refraction','Refraction',"Light changes speed, so it changes direction.",
"Light slows down in glass. If it hits at an angle, one side of the beam slows first and the whole beam swings round, like a car with one wheel in the sand.",
[["Trapped inside","Here light tries to leave glass for air. Tilt it past about 42° and none gets out. It all reflects back in. That's total internal reflection."],
["Colours split","Blue slows a little more than red, so they bend by different amounts. Raindrops do this to sunlight and give you a rainbow."]],
"Optical fibres carry the internet by trapping light this way. It bounces along a glass thread for many kilometres.",
["n₁ · sin θ₁ = n₂ · sin θ₂","n is how much a material slows light: 1 for air, about 1.5 for glass. This is Snell's law."],
[["Why does light bend when it enters glass?","It slows down","It heats up","It loses colour","One side of the beam slows before the other."],
["What keeps light inside an optical fibre?","Total internal reflection","A mirror coating on the outside","A magnetic field","It hits the edge at too shallow an angle to escape."],
["Which colour bends most in a glass prism?","Blue","Red","All the same","Glass slows blue slightly more."]],
["Angle in the glass",0,75,28,v=>fmt(v)+'°'],(g,s)=>{const a=g.v*Math.PI/180,q=1.5*Math.sin(a),L=95;Rc(-140,0,280,90,'rgba(26,63,176,.16)');Ln(-140,0,140,0,g.i,1.6);Ln(0,-85,0,85,Q(.5),1,[4,4]);Tx('air',-90,-80,9,'left');Tx('glass',-90,76,9,'left');const D=(x,y,u,v,c,al)=>{X2.globalAlpha=al;Ln(x,y,u,v,c,3.4);X2.globalAlpha=1;const d=Math.hypot(u-x,v-y);for(let k=0;k<4;k++){const f=((g.t*.7+k/4)%1);if(al>.2)Ci(x+(u-x)*f,y+(v-y)*f,2,'#fff')}};const sx=-Math.sin(a)*82,sy=Math.cos(a)*82;D(sx,sy,0,0,g.b,1);let R=1;if(q<1){const b=Math.asin(q),r=((1.5*Math.cos(a)-Math.cos(b))/(1.5*Math.cos(a)+Math.cos(b)))**2;R=r;D(0,0,Math.sin(b)*82,-Math.cos(b)*82,g.b,Math.max(.15,1-r));Tx(`${fmt(b*180/Math.PI)}° in air`,60,-88,9)}D(0,0,-sx,sy,g.b,Math.max(.12,R));Tx(q<1?'most of it gets out':'none gets out: all reflected',0,94)});

K('physics chaos',3,'phase-transition','Tipping points',"Millions of followers, one sudden change of mind.",
"Each square is an atom's tiny magnet that wants to match its neighbours, while heat keeps flipping it at random. Cool it slowly and at one exact temperature the whole thing picks a side.",
[["The critical point","Just at the tipping point you see patches of every size, from single squares to the whole picture. Physicists find the same pattern in boiling water."],
["Nobody's in charge","No atom knows the plan. Large-scale order comes purely from neighbours copying neighbours."]],
"This is the Ising model. The same maths has been used for magnets, brain cells, forest fires and how opinions spread.",
["T critical = 2 / ln(1 + √2) ≈ 2.27","Lars Onsager solved the flat version exactly in 1944. The 3D version still has no known exact solution."],
[["Heat a magnet past its critical temperature and it…","stops being magnetic","becomes twice as strong","reverses","Random flipping beats the urge to line up."],
["What makes each square flip?","Its neighbours and random heat","A signal from the central atom","Gravity","Order comes from purely local rules."],
["At the critical point you see patches of…","every size","one size only","a chequerboard","That's the signature of a phase transition."]],
["Temperature",1,4,2.27,v=>fmt(v,2)],(g,s)=>{const N=56;s.a??=Int8Array.from({length:N*N},()=>rnd()<.5?1:-1);const a=s.a,T=g.v,e4=Math.exp(-4/T),e8=Math.exp(-8/T);if(g.run)for(let k=0;k<N*N*3;k++){const x=rnd()*N|0,y=rnd()*N|0,i=y*N+x,h=a[y*N+(x+1)%N]+a[y*N+(x+N-1)%N]+a[((y+1)%N)*N+x]+a[((y+N-1)%N)*N+x],d=a[i]*h;if(d<=0||rnd()<(d==2?e4:e8))a[i]*=-1}Im(s,'m',N,N,true,(i,j)=>a[j*N+i]>0?[26,63,176]:[255,246,225],-84,-96,168,168,false);const m=Math.abs(a.reduce((x,y)=>x+y,0))/(N*N);Tx(T<2.15?'cold: neighbours agree':T<2.42?'right at the tipping point':'hot: disorder wins',0,83);Tx(`lined up: ${fmt(m*100)}%`,0,95,8)});

K('physics',1,'buoyancy','Floating',"A steel ship floats because of the water it isn't.",
"Water pushes up on anything in it, with a force equal to the weight of water shoved aside. If a thing can shove aside its own weight before going under, it floats.",
[["How deep it sits","A block with 60% of water's density floats with 60% of itself underwater. Ice is about 90%, so most of an iceberg is hidden."],
["Shape does the trick","A lump of steel sinks. Spread it into a hull full of air and its average density drops below water's."]],
"Submarines change depth by letting water into tanks or blowing it out with air, nudging their average density.",
["push up = ρ · V · g","ρ is the liquid's density, V the volume pushed aside. Archimedes worked it out more than 2,200 years ago."],
[["What decides whether an object floats?","Its average density","Its weight alone","Its colour","It must displace its own weight of water."],
["About how much of an iceberg is under water?","90%","50%","10%","Ice has about 90% of water's density."],
["How does a submarine dive?","It lets water into tanks","It throws out air balloons","It turns off its engine","That raises its average density above water's."]],
["Density",.1,1.4,.6,v=>fmt(v*100)+'% of water'],(g,s)=>{const r=g.v,H=44,wl=-12,tar=r<1?wl-H*(1-r):72-H;s.y??=tar;s.vy??=0;const sub=clamp((s.y+H-wl)/H),F=(r-sub)/Math.max(r,.3);s.vy+=(F*160-s.vy*2.2)*g.dt*g.run;s.y+=s.vy*g.dt*g.run;if(s.y+H>74){s.y=74-H;s.vy=0}const w=x=>wl+1.5*Math.sin(x*.08+g.t*2);Rc(-22,s.y,44,H,'#b06a34',g.i,1.6);for(let k=1;k<4;k++)Ln(-22,s.y+k*11,22,s.y+k*11,'rgba(0,0,0,.2)',1);const p=[[-140,76]];for(let x=-140;x<=140;x+=4)p.push([x,w(x)]);p.push([140,76]);Pl(p,g.a,1.4,0,'rgba(74,128,214,.8)');Ar(50,s.y+H/2,50,s.y+H/2+r*32,g.b,3,7);Ar(66,s.y+H/2,66,s.y+H/2-sub*32,g.c,3,7);Tx('weight',72,Math.min(s.y+H/2+r*32+4,78),8,'left',g.b);Tx('push',72,s.y+H/2-sub*32,8,'left',g.c);Tb(r<1?`floats with ${fmt(r*100)}% under water`:'sinks: heavier than the water it moves',0,90)});

K('physics',3,'least-action','Least action',"Nature always takes the thriftiest path.",
"Throw a ball and it could take any route to the same landing spot. For each, add up motion energy minus height energy, moment by moment. The real path is the one where that total is smallest.",
[["Bend the path","Slide away from the middle. Any other path, higher or lower, scores more. The true one sits at the very bottom of the curve."],
["One rule for everything","The same idea gives you Newton's laws, light, relativity and quantum theory. You only change what gets added up."]],
"Engineers use it to write the motion of robots and spacecraft, where drawing every force by hand would be hopeless.",
["S = ∫ (T − V) dt","S is the action, T is the energy of motion and V the energy of height. The real path makes S stationary, usually a minimum."],
[["Compared with nearby paths, a thrown ball's real path has…","the least action","the most action","the shortest length","Any small wiggle raises the total."],
["What gets added up along the path?","Motion energy minus height energy","Total distance times the weight","Speed times time","That difference is called the Lagrangian."],
["Why do physicists love this rule?","It covers almost every theory","It works without any maths","It only works for balls","Change the Lagrangian and you change the theory."]],
["Bend the path",-1.6,1.6,.7,v=>Math.abs(v)<.06?'the real path':fmt(v,1)],(g,s)=>{const b=g.v,x0=-88,x1=88,y0=18,H=62,path=k=>range(41,i=>{const u=i/40;return[mix(x0,x1,u),y0-H*4*u*(1-u)*1-k*24*Math.sin(Math.PI*u)]});for(const k of[-1.6,-1.1,-.6,.6,1.1,1.6])Pl(path(k),Q(.2),1);Pl(path(0),g.a,2);const p=path(b);Pl(p,g.b,2.4);const u=(g.t*.45)%1,i=Math.floor(u*40);Ci(...path(0)[i],4,g.a);Ci(...p[i],4,g.b);Ln(-100,y0+4,100,y0+4);const X=k=>k*52,Y=k=>84-k*k*17;Fn(x=>Y(x/52),-88,88,Q(.6),1.6,2);Ci(X(b),Y(b),4.5,g.b);Ci(0,Y(0),3,g.a);Tx('action',-93,34,8,'left');Tx('blue is the real path',0,96,8)});

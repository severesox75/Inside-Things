'use strict';
K('quantum light',1,'double-slit','Double slit',"One particle at a time, yet they build a wave pattern.",
"Fire single particles at two slits. Each lands as one dot in a random-looking place. Wait, and the dots pile into stripes that only a wave going through both slits could make.",
[["Where the stripes come from","The wave spreads from both slits. Where crests meet crests, particles often land. Where a crest meets a trough they cancel, and almost nothing lands there."],
["Try to peek","Tap the picture to switch on a detector at the slits. The stripes vanish. Recording which slit was used destroys the pattern, even if nobody reads the record."]],
"Electron microscopes and X-ray crystallography both read patterns made by particles behaving as waves. That's how the shape of DNA was worked out.",
["bright stripes where  d · sin θ = n · λ","d is the gap between slits, λ is the wavelength and n is a whole number. A wider gap squeezes the stripes together. Drag the slider to see it."],
[["You fire electrons one at a time through two slits. What builds up?","A striped pattern","Two plain blobs","One central blob","Each electron's wave goes through both slits and interferes with itself."],
["What happens if a detector records which slit was used?","The stripes disappear","The stripes get sharper","Nothing changes","Which-slit information and interference can't exist together."],
["You move the slits further apart. The stripes get…","closer together","further apart","brighter only","The spacing goes as wavelength divided by slit gap."]],
["Slit gap",6,24,12],(g,s)=>{const{v,a,b,c,t}=g;if(g.tap)s.w=!s.w;if(g.ch||g.tap||!s.h){s.h=[];s.bin=new Array(40).fill(0)}
 const I=y=>{const e=Math.exp(-y*y/3200);return s.w?e:e*Math.cos(y*v*.0125)**2};
 for(let k=0;k<3&&g.run&&s.h.length<1500;k++){const y=rnd()*180-90;if(rnd()<I(y)){s.h.push([62+rnd()*26,y]);s.bin[Math.floor((y+90)/4.5)]++}}
 const S=[-v,v];for(let r=0;r<6;r++){const R=((t*22+r*20)%120);for(const y of S){X2.beginPath();X2.arc(-35,y,R*.9,-1.2,1.2);X2.strokeStyle=Q(.28*(1-R/120));X2.lineWidth=1.2;if(!s.w)X2.stroke()}}
 let p=-95;for(const y of[-v,v]){Rc(-37,p,4,y-4-p,g.i);p=y+4}Rc(-37,p,4,95-p,g.i);Ci(-88,0,5,a);Tx('source',-88,14);
 const e=(t*1.4)%1;Ci(-83+46*e,0,1.8,a);if(s.w)for(const y of S)Ci(-26,y,4,b);
 Rc(60,-92,30,184,Q(.12));for(const h of s.h)Ci(h[0],h[1],.9,c);const m=Math.max(...s.bin,1);Pl(s.bin.map((n,i)=>[58-26*n/m,-88+i*4.5]),a,1.6);
 Tb(s.w?'detector on: tap to remove':'tap to watch the slits',-20,-90,8)});

K('quantum light',1,'photoelectric','Photoelectric effect',"Dim blue light can do what blinding red light can't.",
"Shine light on metal and electrons can pop out. Below a certain colour none come out, however bright the light is. That told Einstein light arrives in packets.",
[["Light comes in packets","Each packet, a photon, carries energy set by its colour. Blue photons carry more than red. One photon talks to one electron, so weak photons can't team up."],
["The exit fee","An electron must pay a fixed amount to escape the metal, called the work function. Anything left over becomes its speed. Slide towards violet and they fly faster."]],
"Digital camera sensors and solar panels both rely on photons knocking electrons loose, one for one.",
["E = h · f − W","The escaping electron's energy E is Planck's constant h times the light's frequency f, minus the exit fee W."],
[["Very bright red light frees no electrons. What should you change?","The colour, towards blue","The brightness, upwards","The time, much longer","Each photon must have enough energy by itself."],
["Bluer light makes the freed electrons…","faster","more numerous only","heavier","Extra photon energy becomes the electron's motion."],
["What did Einstein's 1921 Nobel Prize cite?","The photoelectric effect","The general theory of relativity","E = mc²","It was awarded for his services to theoretical physics, especially this law."]],
["Colour",0,100,30,v=>v<45?'too red':'enough energy'],(g,s)=>{const{v,t,dt}=g;const col=`hsl(${v*2.7},95%,${v>75?68:60}%)`;s.e??=[];
 X2.save();X2.translate(-10,60);Rc(-80,0,170,22,Q(.35));Rc(-80,0,170,3,g.i);X2.restore();Tx('metal',0,72);
 for(let k=0;k<4;k++){const f=((t*.5+k/4)%1),x0=-95+k*30,y0=-95,x1=x0+70,y1=58,p=[];for(let i=0;i<=26;i++){const q=clamp(f+(i-26)/90),sx=x0+(x1-x0)*q,sy=y0+(y1-y0)*q;p.push([sx+Math.sin(i*1.1*(.6+v/90))*4,sy])}Pl(p,col,2.4)
  if(g.run&&Math.floor(t*.5+k/4)!=(s['n'+k]??0)){s['n'+k]=Math.floor(t*.5+k/4);if(v>=45)s.e.push([x1,56,.4+(v-45)*.035])}}
 s.e=s.e.filter(e=>{e[1]-=e[2]*60*dt;e[0]+=e[2]*26*dt;Ci(e[0],e[1],4,g.a);Tx('−',e[0],e[1],7,'center','#222');return e[1]>-110});Tx(v<45?'No electrons, however bright':'Electron energy: '+fmt((v-45)/55*100)+'%',0,92)});

K('quantum light',1,'energy-levels','Energy levels',"Every element glows with its own barcode.",
"An electron in an atom can only hold certain amounts of energy, like standing on stairs and never between them. Drop down a stair and it releases light of one exact colour.",
[["Fixed stairs","Slide to choose the starting stair. Each drop to stair 2 in hydrogen gives one visible line. Bigger drops give bluer light."],
["A useful cartoon","The neat orbits here come from Bohr's 1913 model. The energies are right for hydrogen, but real electrons are spread-out clouds, not tiny planets."]],
"Splitting starlight into these lines tells us what stars are made of. Helium was spotted in sunlight before anyone found it on Earth.",
["E = −13.6 / n²  electronvolts","The stairs get closer together as n grows. The photon's energy is the difference between two stairs."],
[["What sets the colour of light from an atom?","The gap between two levels","How tightly the atoms are packed","The speed of the atom","The photon carries away exactly that energy difference."],
["Which drop in hydrogen gives the reddest visible line?","3 to 2","5 to 2","6 to 2","It's the smallest of those drops, so the lowest energy."],
["How do we know what distant stars are made of?","Lines in their light","Samples from comets","Their distance","Each element leaves its own pattern of lines."]],
["Drop from level",3,6,3],(g,s)=>{const{v,t}=g,n=Math.round(v),W={3:[656,'#ff4a3d'],4:[486,'#46d5ff'],5:[434,'#5b6bff'],6:[410,'#a35bff']},R=k=>k*k*1.55+3;const cx=-28,cy=-12;
 for(let k=1;k<=6;k++)Ci(cx,cy,R(k),0,Q(k==n||k==2?.8:.25),k==n||k==2?1.6:.8);Ci(cx,cy,4,g.b);
 const p=(t*.4)%1,r=p<.45?R(n):p<.55?mix(R(n),R(2),(p-.45)*10):R(2),an=t*2;Ci(cx+r*Math.cos(an),cy+r*Math.sin(an),4,g.a);
 if(p>.5){const d=(p-.5)*220,q=range(30,i=>[cx+20+d+i,cy-30+Math.sin(i*.9)*4]);Pl(q,W[n][1],2.4)}
 Rc(-95,68,190,18,'#0a0a12');const xs=w=>-95+(w-380)/320*190;for(const k in W)Rc(xs(W[k][0])-1,68,k==n?4:2,18,W[k][1]);Tx(`${n} → 2 : ${W[n][0]} nm`,0,95)});

K('quantum',2,'particle-in-a-box','Particle in a box',"Trap a particle and its energy comes in steps.",
"Squeeze a wave between two walls and it must be zero at both ends. Only whole numbers of humps fit, like notes on a guitar string. That is why quantum energy is stepped.",
[["Reading the picture","The thin line is the wave. The filled shape is that wave squared: the chance of finding the particle in each place."],
["It can't sit still","Even the lowest state has some energy. A trapped particle that stopped moving would break the uncertainty principle."]],
"Quantum dots are tiny crystals used in some TVs. They're boxes for electrons, and changing their size changes the colour they glow.",
["Eₙ = n² · h² / 8mL²","Energy grows with the square of the hump count n, and shrinks fast as the box length L gets bigger."],
[["Why does the energy come in steps?","Only whole humps fit the box","The walls absorb energy","The particle keeps splitting","The wave must be zero at both walls."],
["Make the box smaller and the energies…","go up","go down","stay the same","Energy goes as one over the length squared."],
["In state 2, the particle is never found…","in the exact middle","just beside the left wall","near the right","The wave crosses zero there."]],
["Number of humps",1,6,2],(g,s)=>{const n=Math.round(g.v),w=140,psi=x=>Math.sin(n*Math.PI*(x+70)/w),c=Math.cos(g.t*(1+n*.6));
 const p=[[-70,40]];for(let x=-70;x<=70;x+=1)p.push([x,40-50*psi(x)**2]);p.push([70,40]);Pl(p,0,0,1,Q(.22));Fn(x=>40-46*psi(x)*c,-70,70,g.a,2.4);
 Ln(-70,-75,-70,60,g.i,4);Ln(70,-75,70,60,g.i,4);Ln(-70,40,70,40,Q(.6));for(let k=1;k<=6;k++){Ln(82,60-k*k*3.7,96,60-k*k*3.7,k==n?g.a:Q(.5),k==n?3:1.2)}Tx('energy',84,72,8);Tb(`energy = ${n*n} × the lowest`,-5,86)});

K('quantum',2,'uncertainty','Uncertainty principle',"Pin down where, and you lose how fast.",
"A particle can't have an exact position and an exact momentum at once. It isn't clumsy measuring. A short sharp wave simply has no single wavelength, and wavelength is momentum.",
[["Squeeze it","Narrow the top curve with the slider. The bottom one spreads. Their widths multiplied together can't go below a fixed minimum."],
["A sound version","A quick click has no clear musical pitch, while a long note does. It's the same trade-off, and it's true of every kind of wave."]],
"It helps explain why atoms don't collapse. Squash an electron onto the nucleus and its momentum spread, and so its energy, shoots up.",
["Δx · Δp ≥ ħ / 2","Δx is the spread in position, Δp the spread in momentum, and ħ is a tiny constant. For everyday objects the limit is far too small to notice."],
[["You know an electron's position very precisely. Its momentum is…","very uncertain","exactly zero","also precise","The two spreads trade off against each other."],
["The principle exists because of…","particles being waves","measuring tools being clumsy","human error","A localised wave needs a mix of many wavelengths."],
["Why don't you notice it with a tennis ball?","The limit is incredibly tiny","Balls aren't made of atoms","It only works in a vacuum","Planck's constant is about 10⁻³⁴ in everyday units."]],
["Position spread",4,26,12],(g,s)=>{const{v}=g,P=150/v,ga=(x,w)=>Math.exp(-x*x/(2*w*w));
 const d=(y,w,col,l)=>{const p=[[-95,y]];for(let x=-95;x<=95;x++)p.push([x,y-52*ga(x,w)*Math.min(1,Math.sqrt(12/w))]);p.push([95,y]);Pl(p,col,2,1,Q(.15));Ln(-95,y,95,y,Q(.5));Ar(0,y+7,w,y+7,col);Ar(0,y+7,-w,y+7,col);Tx(l,-95,y-44,9,'left')};
 d(-22,v,g.a,'where it is');Fn(x=>-22-24*ga(x,v)*Math.cos(x*.8-g.t*4),-95,95,Q(.7),1);d(72,P,g.c,'how fast it goes');Tx(`spread × spread stays the same`,0,92)});

K('quantum',2,'tunnelling','Quantum tunnelling',"Sometimes you do walk through walls.",
"Roll a ball at a hill too tall for it and it always rolls back. A quantum particle's wave doesn't stop dead at the hill. It fades inside, and if the hill is thin, some comes out the far side.",
[["Fading, not bouncing","Inside the barrier the wave shrinks quickly with distance. Make the wall a little wider and the chance of getting through collapses."],
["All or nothing","The particle itself doesn't split. The height of the wave on each side is the chance of finding the whole thing there."]],
"The Sun shines thanks to tunnelling: its protons are mostly too slow to touch otherwise. Flash memory and scanning tunnelling microscopes use it on purpose.",
["chance ≈ e^(−2κL)","L is the barrier's thickness and κ depends on how far short of the top the energy is. The minus sign in the power makes it drop off very fast."],
[["Doubling the barrier's thickness makes tunnelling…","far less likely","half as likely","slightly more likely","The chance falls exponentially with thickness."],
["What happens to the wave inside the barrier?","It fades away smoothly","It speeds up","It stops at the edge","If it's not fully faded by the far side, some gets out."],
["Where does tunnelling matter in nature?","Fusion in the Sun","Tides in deep oceans","Rainbows","It lets protons fuse at temperatures that would otherwise be too low."]],
["Wall thickness",3,26,9,v=>fmt(100*Math.exp(-.14*v),1)+'% through'],(g,s)=>{const L=g.v,T=Math.exp(-.14*L),w=11,ph=(g.t*.28)%1,x=-95+ph*190,hit=-L/2;
 Rc(-L/2,-55,L,95,Q(.35),g.i);Ln(-100,40,100,40,Q(.7));const e=(x,c)=>Math.exp(-((x-c)**2)/(2*w*w)),pts=[],osc=x=>.65+.35*Math.cos(x*.7-g.t*9);
 for(let X=-100;X<=100;X+=1){let a;if(X<-L/2)a=e(X,x)+(Math.sqrt(1-T))*e(X,2*hit-x);else if(X<=L/2)a=e(hit,x)*Math.exp(-.07*(X+L/2));else a=Math.sqrt(T)*e(X-L,x);pts.push([X,40-55*Math.abs(a)*osc(X)])}
 Pl(pts,g.a,2.2);Tx('barrier',0,-64);Tx('chance through: '+fmt(T*100,1)+'%',0,62);Rc(-80,74,160,8,Q(.2));Rc(-80,74,160*T,8,g.c)});

K('quantum',2,'spin','Spin',"Ask an electron which way it points and it only says up or down.",
"Electrons act like tiny magnets. Send one through a lopsided magnet and it swings fully up or fully down, never in between. Turn the magnet and it still only gives two answers.",
[["Ask twice","The first magnet picks out 'up' particles. The second is tilted by your slider. At 0° all agree. At 90° it's a coin toss. At 180° all disagree."],
["Not really spinning","If the electron were a spinning ball, its surface would have to move faster than light. Spin is a built-in property, like charge."]],
"MRI scanners flip the spins of hydrogen nuclei in your body and listen to them flip back.",
["P(up) = cos²(θ / 2)","θ is the angle between the two magnets. Half the angle appears because spin has to turn 720° to get fully back to where it started."],
[["An 'up' electron meets a magnet turned 90°. What's the result?","50/50, up or down","Always up","It goes straight through","cos²(45°) is one half."],
["How many answers can an electron's spin give?","Two","Three","Any amount","Along any direction you choose, only up or down."],
["Which machine depends on spin?","MRI scanner","Microwave oven","Barometer","It nudges the spin of hydrogen nuclei."]],
["Second magnet angle",0,180,60,v=>fmt(v)+'°'],(g,s)=>{const{v,dt}=g,P=Math.cos(v*Math.PI/360)**2;if(g.ch||!s.p){s.p=[];s.u=s.d=0;s.k=0}
 s.k+=dt;if(g.run&&s.k>.22){s.k=0;s.p.push({x:-95,y:0,u:rnd()<P})}
 const M=(x,a,l)=>{X2.save();X2.translate(x,0);X2.rotate(a);Rc(-9,-34,18,18,g.b);Rc(-9,16,18,18,g.c);Pl([[-9,-16],[9,-16],[0,-9]],0,0,1,g.b);X2.restore();Tx(l,x,-50,8)};M(-50,0,'picks up');M(20,v*Math.PI/180,'asks again');
 const ax=Math.sin(v*Math.PI/180),ay=-Math.cos(v*Math.PI/180);s.p=s.p.filter(p=>{p.x+=70*dt;let y=0,x=p.x;if(x>20){const d=(x-20)*.55*(p.u?1:-1);y=d*(Math.abs(ay)<.3?-.6:ay)}Ci(x,y,3,x>20?(p.u?g.a:g.i):Q(.8));if(p.x>92){p.u?s.u++:s.d++;return}return true});
 Tx('up '+s.u,70,-86,10,'center',g.a);Tx('down '+s.d,70,86);Tx(`expect ${fmt(P*100)}% up`,-50,86)});

K('quantum',1,'superposition','Superposition',"Both at once, until you check.",
"A quantum state is like an arrow. Pointing right means 0, pointing up means 1. Any slant is a blend of both. When you look, you get only 0 or 1, and the arrow snaps to match.",
[["Shadows are chances","The arrow's shadow on each axis, squared, gives the chance of that answer. Because the arrow has length 1, the two chances always add to 100%."],
["Tap to measure","Each tap prepares a fresh arrow and measures it. One result tells you almost nothing. The bars show the pattern after many."]],
"A quantum bit, or qubit, is exactly this arrow. Quantum computers work by turning arrows carefully before looking.",
["a² + b² = 1","a and b are the amounts of 0 and 1 in the blend. Squaring them turns the amounts into chances. This is called the Born rule."],
[["A state is an equal blend of 0 and 1. You measure it. You get…","either 0 or 1, 50/50","a value halfway between","both 0 and 1","Measuring always gives one definite answer."],
["After measuring and getting 1, you check again straight away. You get…","1","0","50/50 again","The state snapped to 1 the first time."],
["If the chance of 0 is 36%, the chance of 1 is…","64%","36%","impossible to know","The chances must add to 100%."]],
["Arrow angle",0,90,35,v=>fmt(v)+'°'],(g,s)=>{const a=g.v*Math.PI/180,ox=-70,oy=48,R=100,x=ox+R*Math.cos(a),y=oy-R*Math.sin(a);if(g.ch||s.n==null){s.n=[0,0];s.f=0}
 const m=()=>{const r=rnd()<Math.sin(a)**2?1:0;s.n[r]++;s.l=r;s.f=.6};if(g.tap)for(let k=0;k<10;k++)m();if(g.run&&(s.q=(s.q||0)+g.dt)>.7){s.q=0;m()}
 Ln(ox,oy,ox+R+8,oy);Ln(ox,oy,ox,oy-R-8);X2.beginPath();X2.arc(ox,oy,R,-Math.PI/2,0);X2.strokeStyle=Q(.35);X2.stroke();Ln(x,y,x,oy,Q(.6),1,[3,3]);Ln(x,y,ox,y,Q(.6),1,[3,3]);Ln(ox,oy,x,oy,g.c,4);Ln(ox,oy,ox,y,g.b,4);Ar(ox,oy,x,y,g.a,3,8);
 if(s.f>0){s.f-=g.dt;Ar(ox,oy,s.l?ox:ox+R,s.l?oy-R:oy,g.i,3,8)}Tx('0',ox+R+14,oy);Tx('1',ox,oy-R-16+2);
 const N=s.n[0]+s.n[1]||1;[0,1].forEach(k=>{const h=80*s.n[k]/N,X=58+k*22;Rc(X,oy-h,16,h,k?g.b:g.c);Tx(fmt(100*s.n[k]/N)+'%',X+8,oy-h-8,8);Tx(k,X+8,oy+9)});Tx(`${N} measurements · tap for 10 more`,0,82)});

K('quantum computing',3,'grover','Quantum search',"Finding one box in a million with about 800 looks.",
"One box out of 16 holds the prize. A quantum computer starts with equal waves on every box, then repeats a trick that makes wrong answers cancel and the right one grow.",
[["The trick","Each round flips the sign of the right answer's wave, then reflects every wave about the average. The right one ends up taller each time."],
["Stop on time","Slide past 3 rounds and the prize starts shrinking again. More steps isn't better. You have to measure at the right moment."]],
"This is Grover's algorithm. It would speed up searching and some code-breaking, but only by a square root, which is why longer keys still hold up against it.",
["rounds ≈ (π / 4) · √N","For N boxes you need only about √N rounds. A normal search needs about N/2 looks on average."],
[["Searching 1,000,000 boxes with Grover takes roughly…","800 rounds","20 rounds","500,000 rounds","π/4 times the square root of a million is about 785."],
["What happens if you run too many rounds?","The right answer fades again","It becomes certain","The computer repeats boxes","The waves keep rotating past the best point."],
["What makes the wrong answers go away?","Waves cancelling","Checking them one by one","Deleting data","Interference shrinks their amplitudes."]],
["Rounds",0,8,3],(g,s)=>{const n=Math.round(g.v),N=16,th=Math.asin(1/4),A=Math.sin((2*n+1)*th),B=Math.cos((2*n+1)*th)/Math.sqrt(15);s.h??=new Array(N).fill(.25);
 s.h=s.h.map((h,i)=>mix(h,i==10?A:B,1-Math.exp(-g.dt*6)));Ln(-96,25,96,25,Q(.6));s.h.forEach((h,i)=>{const x=-94+i*11.8;Rc(x,h>0?25-h*95:25,9.4,Math.abs(h)*95,i==10?g.a:g.c)});Tx('prize',-94+10*11.8+5,-82,8,'center',g.a);
 Tb(`chance of finding it: ${fmt(100*A*A)}%`,0,72);Tb('height is the wave, chance is height squared',0,88,8)});

K('quantum',3,'entanglement','Entanglement',"Two particles, one shared answer.",
"Make a pair of linked photons and send them apart. Test both the same way and they always agree. Test at different angles and they agree more often than any hidden instructions could allow.",
[["The hidden instructions idea","Perhaps each photon simply left with a list of answers. In 1964 John Bell showed such lists have a limit. The dashed line is one simple version of them."],
["Nature breaks the limit","Real photons follow the curve, not the line. Yet each side alone sees pure coin flips, so you can't use it to send a message."]],
"Entangled pairs are used to share secret keys, because any eavesdropper disturbs the pattern. The 2022 Nobel Prize went to experiments on this.",
["P(agree) = cos² θ","θ is the angle between the two filters. At 22.5° that's 85%. The simple instructions model gives only 75%."],
[["Can entanglement send messages faster than light?","No, each side sees random results","Yes, but only over very short distances","Yes, but only short ones","The link only shows once results are compared by ordinary means."],
["What did Bell's test rule out?","Local hidden instructions","Light arriving as photons","Quantum theory","The agreement is stronger than pre-set answers allow."],
["Both filters are at the same angle. The photons…","always agree","agree half the time","never agree","cos² of 0 is 1."]],
["Angle between filters",0,90,30,v=>fmt(v)+'°'],(g,s)=>{const{v,dt}=g,P=Math.cos(v*Math.PI/180)**2;if(g.ch||!s.p){s.y=s.n=0;s.q=0;s.p={k:0,a:rnd()<.5,m:rnd()<P}}
 if(g.run){s.p.k+=dt*1.6;if(s.p.k>1){s.n++;if(s.p.m)s.y++;s.p={k:0,a:rnd()<.5,m:rnd()<P};for(let k=0;k<4;k++){s.n++;if(rnd()<P)s.y++}}}
 const y=-62;Ci(0,y,4,g.a);const d=clamp(s.p.k*1.3)*64;for(const e of[-1,1]){Ci(e*d,y,3,g.a);const an=e>0?v*Math.PI/180:0;Ci(e*72,y,14,Q(.15),g.i);Ln(e*72-14*Math.sin(an),y-14*Math.cos(an),e*72+14*Math.sin(an),y+14*Math.cos(an),g.c,2.4);if(s.p.k>.77){const r=e<0?s.p.a:s.p.m==s.p.a;Tx(r?'yes':'no',e*72,y+24,9,'center',r?g.a:g.b)}}
 const px=d=>-80+d/90*150,py=p=>75-p*85;Ln(-80,75,72,75,Q(.6));Ln(-80,75,-80,-12,Q(.6));Fn(x=>py(Math.cos((x+80)/150*Math.PI/2)**2),-80,70,g.a,2.4);Ln(px(0),py(1),px(90),py(0),Q(.8),1.4,[4,4]);if(s.n)Ci(px(v),py(s.y/s.n),4,g.b,g.i);
 Tx('agreement',-76,-20,8,'left');Tx('angle →',52,86,8);Tx(`${s.n?fmt(100*s.y/s.n):0}% of ${s.n} pairs`,38,2,8)});

K('quantum',2,'orbitals','Electron orbitals',"Atoms aren't tiny solar systems. They're clouds.",
"An electron in an atom isn't on a track. It's a cloud showing where you're likely to find it. Each dot here is one possible place, and different energies give different shapes.",
[["Four shapes","Slide through 1s (a ball), 2s (a ball inside a shell), 2p (a dumbbell) and 3d (a dumbbell with a ring)."],
["The gaps are real","Between the lobes are places where the chance is zero. The electron is found on both sides, but never there."]],
"Orbital shapes decide how atoms bond. They're why water is bent, and so why ice floats and life works.",
0,
[["What does a denser part of the cloud mean?","More likely to find the electron there","More electrons are packed together there","It is hotter there","The cloud is a map of probability."],
["Which shape is a dumbbell?","p orbital","s orbital","nucleus","s orbitals are round, p orbitals have two lobes."],
["What do orbital shapes mostly control?","How atoms bond","How heavy atoms are","How fast light travels","Bonds form where clouds overlap."]],
["Shape",1,4,3,v=>['1s','2s','2p','3d'][Math.round(v)-1]],(g,s)=>{const k=Math.round(g.v);if(s.k!=k){s.k=k;s.p=[];const S=[4,11,11,19][k-1];
  const f=(x,y,z,r)=>k==1?Math.exp(-2*r):k==2?(2-r)**2*Math.exp(-r)/4:k==3?y*y*Math.exp(-r)/.55:(3*y*y-r*r)**2*Math.exp(-2*r/3)/45;let n=0;while(s.p.length<1500&&n++<400000){const x=(rnd()*2-1)*S,y=(rnd()*2-1)*S,z=(rnd()*2-1)*S,r=Math.hypot(x,y,z);if(rnd()<f(x,y,z,r))s.p.push([x/S*98*(k==1?.9:1),y/S*98,z/S*98,k==2?r<2:k==4?3*y*y>r*r:y>0])}}
 for(const p of s.p){const q=turn(p,g.t*.4,.35);X2.globalAlpha=clamp(.55+q[2]/140,.2,1);Ci(q[0],q[1]*.92-4,1.1,p[3]?g.a:g.c)}X2.globalAlpha=1;Ci(0,-4,2,g.i);Tx(['1s','2s','2p','3d'][k-1],0,93,11)});

K('quantum',2,'pauli-exclusion','Exclusion principle',"Why you don't fall through the floor.",
"No two electrons in an atom can be in exactly the same state. So they stack outwards in shells: 2 fit in the first, 8 in the next. Chemistry is mostly about the outermost ones.",
[["Fill it up","Slide through the first 18 elements. When a shell is full, the next electron must start a new one further out."],
["Happy and unhappy atoms","A full outer shell makes a calm gas like neon. One lonely outer electron makes sodium react violently with water."]],
"The same rule makes solids feel solid, and it holds up dead stars called white dwarfs against their own gravity.",
["shell n holds up to 2n² electrons","That gives 2, 8, 18 and so on. The factor 2 is for the two spin directions. The third shell pauses at 8 before the fourth begins."],
[["Why do electrons fill higher shells?","The lower ones are already full","They are pushed out by the nucleus","They get heavier","No two electrons can share the same state."],
["How many electrons fit in the first shell?","2","8","1","Same orbital, opposite spins."],
["Neon barely reacts because…","its outer shell is full","it is very cold","it has no electrons","A full shell leaves nothing to share or grab."]],
["Electrons",1,18,11],(g,s)=>{const n=Math.round(g.v),E='Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon'.split(' ');let l=n;Ci(0,-8,9,g.b);Tx(n+'+',0,-8,7,'center','#222');
 [2,8,8].forEach((c,k)=>{const m=Math.min(l,c);l-=m;const R=26+k*24;if(m||k==0){Ci(0,-8,R,0,Q(m==c?.9:.35),m==c?2:1);for(let j=0;j<m;j++){const a=j/m*TAU+g.t*(.7-k*.2);Ci(R*Math.cos(a),-8+R*Math.sin(a),4,m==c?g.c:g.a)}}});
 const o=n<=2?n:n<=10?n-2:n-10,full=n==2||n==10||n==18;Tx(E[n-1],0,78,12);Tx(full?'outer shell full: unreactive':o+' in the outer shell',0,92,8)});

K('quantum',3,'path-integral','Every path at once',"Light tries every route. Nearly all of them cancel out.",
"Feynman's picture: to get from A to B a particle takes every possible path. Each path adds a small arrow. Wild paths point all over and cancel. Paths near the shortest line up and win.",
[["Follow the arrows","The spiral below adds every arrow tip to tail. The curled ends are wild paths cancelling. The long middle stretch is the near-straight paths agreeing."],
["Where normal life comes from","Lower the slider and the agreeing bundle gets thinner. At everyday scale it looks like a single path: the one classical physics predicts."]],
"This is how physicists calculate particle collisions. Feynman diagrams are shorthand for these sums.",
["total = Σ e^(iS / ħ)","S is the 'action' of each path, and it sets the direction of that path's arrow. ħ sets how quickly the arrows turn."],
[["Why do we usually see one straight path?","Nearby paths add up, others cancel","Particles always look for the shortest way","Other paths are blocked","Only paths near the least action keep their arrows aligned."],
["What sets the direction of a path's arrow?","The action of the path","The particle's colour","Random chance","The action divided by ħ is the angle."],
["What does the arrow's total length tell you?","The chance of arriving","The time taken to travel","The distance","Square its length to get the probability."]],
["Quantumness",1,10,4],(g,s)=>{const q=g.v,N=41,A=[-85,-30],B=[85,-30];let sx=0,sy=0;const pts=[[0,0]],W=(g.t*.25)%1;for(let k=0;k<N;k++){const u=(k-20)/20,ph=u*u*42/q,h=u*58;const al=Math.exp(-ph*ph/5);Pl(range(25,i=>{const f=i/24;return[mix(A[0],B[0],f),A[1]+h*Math.sin(Math.PI*f)]}),al>.4?g.a:Q(.18),al>.4?1.4:.8);
  sx+=Math.cos(ph)*4.2;sy+=Math.sin(ph)*4.2;pts.push([sx,sy])}
 Ci(...A,5,g.c);Ci(...B,5,g.c);Tx('A',-95,-30);Tx('B',95,-30);const mx=sx/2,my=sy/2,o=p=>[p[0]-mx,62+my-p[1]];pts.slice(1).forEach((p,k)=>Ln(...o(pts[k]),...o(p),Math.abs(k-20)<Math.sqrt(q)*4.4?g.a:Q(.7),2));Ar(...o(pts[0]),...o(pts[N]),g.b,2.4);Tb('all the arrows added up',0,95,8)});

K('quantum',2,'decoherence','Schrödinger\'s cat',"Why you never see a cat that's both.",
"In theory, a cat linked to a quantum event becomes a blend of alive and dead. In practice, every air molecule that bumps into it carries off information, and the blend is ruined almost instantly.",
[["Leaking information","The stripes show 'quantumness': two possibilities interfering. Add bumps with the slider. Each one records a little about which possibility is true, and the stripes wash out."],
["What's left","Without stripes you have ordinary odds: alive or dead, not both. This is decoherence. Why you then see one particular result is still argued about."]],
"This is the main enemy of quantum computers. Many run colder than outer space to stop stray bumps.",
["contrast = e^(−bumps)","Each bump multiplies the leftover interference by a fraction, so it vanishes extremely fast for anything big."],
[["Why don't we see big objects in two states at once?","Their surroundings keep 'measuring' them","Quantum rules stop working above one millimetre","Quantum rules stop at 1 mm","Constant bumps leak information and destroy interference."],
["Why are many quantum computers so cold?","To cut down stray disturbance","To make the electricity flow faster","To make chips smaller","Heat means more bumps and more decoherence."],
["Schrödinger invented the cat story to…","show how strange the theory looked","describe an experiment he had done","prove cats are quantum","He was pointing out how absurd it seemed at large scale."]],
["Air molecules",0,40,4],(g,s)=>{const v=g.v,C=Math.exp(-v/7),n=95;for(let i=0;i<n;i++){const x=-95+i*2,e=Math.exp(-((x/52)**2)),I=e*(1+C*Math.cos(x*.42))/2;Rc(x,-20-I*66,1.7,I*66,g.a)}Ln(-95,-20,95,-20,Q(.6));
 const cat=(x,al,col)=>{X2.globalAlpha=al;const E=(cx,cy,a,b)=>{X2.beginPath();X2.ellipse(cx,cy,a,b,0,0,TAU);X2.fillStyle=col;X2.fill()};E(x,48,17,11);E(x+17,35,9,8);Pl([[x+10,31],[x+11,20],[x+17,28]],0,0,1,col);Pl([[x+18,28],[x+24,20],[x+25,32]],0,0,1,col);Pl(range(9,i=>[x-15-i*1.6,46-Math.sin(i*.5)*12]),col,3);X2.globalAlpha=1};
 const k=.5+.5*Math.sin(g.t*2);cat(-22,C*.5+.5*(C>.3?1:1)*.9,g.c);cat(-22+44*(1-C)+6,C>.05?.55:.35,g.b);s.m??=range(40,()=>[rnd()*200-100,20+rnd()*50,gauss()*40,gauss()*25]);for(let i=0;i<v;i++){const m=s.m[i];m[0]+=m[2]*g.dt;m[1]+=m[3]*g.dt;if(Math.abs(m[0])>98)m[2]*=-1;if(m[1]<8||m[1]>72)m[3]*=-1;Ci(m[0],m[1],1.8,g.i)}
 Tx(C>.6?'both possibilities interfere':C>.15?'the blend is leaking away':'ordinary odds: one or the other',0,88)});

K('quantum probability',1,'half-life','Half-life',"Each atom is random. The crowd is perfectly predictable.",
"Nobody can say when one radioactive atom will decay. But in any big group, half are gone after one half-life, half of the rest after the next, and so on.",
[["No ageing","An atom that has lasted a million years is no more 'due' than a fresh one. Its chance in the next second is always the same."],
["Halving, not running out","After 1, 2, 3 half-lives you have 50%, 25%, 12.5%. After ten, about a thousandth is left. Tap to start over."]],
"Carbon-14 has a half-life of about 5,700 years, which is how once-living things up to about 50,000 years old are dated.",
["N = N₀ · (½)^(t / T)","N₀ is how many you start with, t is the time passed and T is the half-life."],
[["After 3 half-lives, how much is left?","1/8","1/3","1/6","Halve three times: 1/2, 1/4, 1/8."],
["An atom has survived 5 half-lives. Its chance of decaying in the next one is…","50%","almost 100%","about 3%","Atoms don't age, so the odds are the same in every half-life."],
["Why can't carbon-14 date dinosaurs?","Nearly none would be left","They had no carbon","It only works on metal","66 million years is over 11,000 half-lives."]],
["Half-life",1,8,3,v=>fmt(v,1)+' s'],(g,s)=>{const N=400;if(!s.a||g.tap||g.ch){s.a=new Uint8Array(N).fill(1);s.T=0;s.c=[]}if(g.run&&s.T<g.v*6){s.T+=g.dt;const p=1-Math.pow(.5,g.dt/g.v);for(let i=0;i<N;i++)if(s.a[i]&&rnd()<p)s.a[i]=0}
 const n=s.a.reduce((a,b)=>a+b);if(!s.c.length||s.T-s.c.at(-1)[0]>.05)s.c.push([s.T,n]);for(let i=0;i<N;i++)Ci(-93+(i%20)*4.9,-88+Math.floor(i/20)*5.6+8,1.9,s.a[i]?g.a:Q(.25));
 const x0=16,xs=T=>x0+T/(g.v*6)*78,ys=m=>22-m/N*100;Ln(x0,22,96,22,Q(.6));Ln(x0,22,x0,-82,Q(.6));Fn(x=>ys(N*Math.pow(.5,(x-x0)/78*6)),x0,94,Q(.6),1.2);Pl(s.c.map(c=>[xs(c[0]),ys(c[1])]),g.a,2.4);for(let k=1;k<6;k++)Ln(xs(k*g.v),22,xs(k*g.v),26);Tx('half-lives',55,34,8);
 Tx(`${n} of ${N} left`,0,58,13);Tx(`${fmt(s.T/g.v,1)} half-lives · tap to restart`,0,76,8)});

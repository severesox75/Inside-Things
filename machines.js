'use strict';
/* ---------- Building blocks. To add a machine: write one entry in `machines`. ---------- */
const T=window.THREE,PI=Math.PI,{sin,cos,sqrt,max,min,abs,floor}=Math;
const mat=(color,metalness=0,roughness=.55,o={})=>({color,metalness,roughness,...o});
const steel=mat('#c3c8ce',.9,.28),dark=mat('#33363c',.4,.5),black=mat('#17181a',.1,.6),white=mat('#f4f3ee',0,.5),brass=mat('#d9a83e',.9,.28),copper=mat('#d17a45',.9,.3),
 glass=mat('#bfe6f5',.1,.05,{opacity:.4}),rubber=mat('#222326',0,.9),red=mat('#d9382c',.1,.4),gold=mat('#f1c04e',1,.25),paper=mat('#ffffff',0,.9);
const glow=(c,k=2)=>mat(c,0,.5,{emissive:c,emissiveIntensity:k});
const shell=(c,o=.16)=>mat(c,.1,.3,{opacity:o,edges:1});
const cur={g:null};
function mesh(geo,m,x=0,y=0,z=0){
  const {edges,...p}=m,o=new T.Mesh(geo,new T.MeshStandardMaterial({side:p.opacity<1?T.DoubleSide:T.FrontSide,...p,transparent:true}));
  o.position.set(x,y,z);o.castShadow=!(p.opacity<1);o.receiveShadow=o.castShadow;
  o.userData.edges=edges;
  cur.g.add(o);return o}
const box=(w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
function cyl(r,h,m,x,y,z,ax='y',r2=r,seg=40,open=false){const g=new T.CylinderGeometry(r,r2,h,seg,1,open);if(ax=='x')g.rotateZ(-PI/2);if(ax=='z')g.rotateX(PI/2);return mesh(g,m,x,y,z)}
function lathe(pts,m,ax='x',x=0,y=0,z=0){const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[1],p[0])),56);if(ax=='x')g.rotateZ(-PI/2);if(ax=='z')g.rotateX(PI/2);return mesh(g,{...m,side:T.DoubleSide},x,y,z)}
function ext(pts,d,m,x,y,z,bev=0){const s=pts instanceof T.Shape?pts:new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!bev,bevelSize:bev,bevelThickness:bev,bevelSegments:2,curveSegments:24});g.translate(0,0,-d/2);return mesh(g,m,x,y,z)}
const ring=(R,r,m,x,y,z,ax='y')=>{const g=new T.TorusGeometry(R,r,12,56);if(ax=='x')g.rotateY(PI/2);if(ax=='y')g.rotateX(PI/2);return mesh(g,m,x,y,z)};
function helix(r,h,n,w,m,x,y,z){const p=[];for(let i=0;i<=n*14;i++){const a=i/14*2*PI;p.push(new T.Vector3(r*cos(a),h*i/(n*14),r*sin(a)))}return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),n*14,w,6),m,x,y,z)}
function tube(pts,r,m,closed=false){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed,'catmullrom',.1),80,r,8,closed),m)}
function blades(n,r0,r1,chord,twist,m,x=0){ // a ring of fan blades around the x axis
  const g=new T.BoxGeometry(chord,r1-r0,.018,1,6,1),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const k=(a.getY(i)/(r1-r0)+.5),t=twist*(.55+.6*k),X=a.getX(i),Z=a.getZ(i);a.setXYZ(i,X*cos(t)-Z*sin(t),a.getY(i)+(r0+r1)/2,X*sin(t)+Z*cos(t))}
  g.computeVertexNormals();
  const o=mesh(g,m,x,0,0),I=new T.InstancedMesh(g,o.material,n);cur.g.remove(o);
  for(let i=0;i<n;i++)I.setMatrixAt(i,new T.Matrix4().makeRotationX(i/n*2*PI));I.position.x=x;I.castShadow=true;I.frustumCulled=false;cur.g.add(I);return I}
function sub(f){const p=cur.g,g=new T.Group();p.add(g);cur.g=g;f(g);cur.g=p;return g}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const letterA=(bg,fg,n=1)=>tex(256*n,256,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font='bold 210px Georgia,serif';c.textAlign='center';for(let i=0;i<n;i++)c.fillText('A',128+256*i,200)});
const ease=x=>{x=min(1,max(0,x));return x*x*(3-2*x)};

/* ---------- The machines ---------- */
const machines=[
{id:'photocopier',name:'Photocopier',f:'#f2814a',i:'#1b0f08',a:'#d4541a',R:2.6,yaw:.6,
 hook:'It draws with static electricity, then paints with dust.',
 intro:'A copier turns the light and dark of your page into a pattern of static on a drum. Black powder clings to the static, and heat melts it onto fresh paper. Swipe to follow one copy.',
 fact:'The first image ever made this way read "10-22-38 Astoria", the date and the part of New York where Chester Carlson rented a room to experiment. Early Xerox 914s ran so hot they shipped with a small fire extinguisher.',
 parts:[
 ['charger','Drum charger',"A thin wire at several thousand volts sprays the drum with an even coat of static. Think of it as priming a blank canvas.",[0,.55,.9]],
 ['glass','Glass and original',"Your page lies face down here. White areas will bounce light back and black ink will soak it up. That difference is all the information the copier needs.",[0,1.5,0]],
 ['lamp','Scanning lamp',"A bright strip slides under the glass and lights the page one thin line at a time. This is the bar of light you see escaping around the lid.",[0,1.05,0]],
 ['optics','Mirrors and lens',"Mirrors fold the light's path so it fits in the box, and a lens focuses the line of the page onto the drum. Shifting the optics is how older copiers enlarged or shrank a page.",[-.9,.75,0]],
 ['drum','Drum',"The coating conducts electricity only where light hits it. Lit areas lose their static, dark areas keep it, so an invisible copy of your page is left in electric charge.",[0,0,1.5]],
 ['toner','Toner',"Toner is mostly plastic powder, not ink. It carries the opposite charge, so it leaps onto the parts of the drum that are still charged and ignores the rest.",[-1.3,0,.4]],
 ['paper','Paper path',"Rollers pull in one sheet. A stronger charge behind the paper steals the toner off the drum, so the picture jumps across, held on only by static.",[0,-.9,0]],
 ['fuser','Fuser',"Two rollers at around 180 °C melt the plastic powder into the paper fibres. That's why copies come out warm, and why the toner doesn't brush off.",[1.4,-.1,.4]]],
 build(P,r){
  P('case',[0,.0,-1.3],()=>{box(3.3,2.3,2,shell('#fff',.13),0,0,0);box(3.3,.08,2,mat('#e9e6df'),0,-1.19,0);box(.7,.06,.34,dark,1.2,1.19,.8);cyl(.07,.05,mat('#2fbf6b'),1.42,1.24,.8)});
  P('glass',0,()=>{box(2.3,.05,1.4,glass,-.3,1.16,-.1);const m=box(1.1,.02,1.3,{...paper,map:letterA('#fff','#111')},-.3,1.2,-.1);m.rotation.y=0;const l=box(2.5,.1,1.6,mat('#e9e6df'),-.3,1.72,-.88);l.rotation.x=-.95;});
  P('lamp',0,g=>{r.lamp=g;cyl(.05,1.3,glow('#fff3c4',4),0,.98,-.1,'z');box(.22,.05,1.36,steel,0,.89,-.1)});
  P('optics',0,()=>{const a=box(.34,.03,1.2,steel,-1.25,.62,-.1);a.rotation.z=.8;const b=box(.34,.03,1.2,steel,.62,.62,-.1);b.rotation.z=-.8;
   cyl(.21,.3,dark,-.45,.62,-.1,'x',.21,32,true);const l=mesh(new T.SphereGeometry(.2,28,18),glass,-.45,.62,-.1);l.scale.x=.4;});
  P('charger',0,()=>{box(.3,.12,1.3,mat('#3fa66b',.2,.4),-.1,.3,-.1);cyl(.012,1.34,copper,-.1,.21,-.1,'z')});
  P('drum',0,g=>{r.drum=sub(()=>{cyl(.44,1.3,{...mat('#ffffff',.3,.3),map:letterA('#7fb7a4','#24483d',3)},0,0,0,'z');cyl(.07,1.6,steel,0,0,0,'z');ring(.44,.03,steel,0,0,.66,'z')});r.drum.position.set(0,-.3,-.1)});
  P('toner',0,()=>{ext([[-1.5,.2],[-.75,.2],[-.6,-.1],[-.6,-.55],[-1.2,-.55]],1.3,mat('#2a2b30',.1,.5),0,0,-.1,.02);r.tr=sub(()=>{cyl(.13,1.3,mat('#0d0d0f',0,1),0,0,0,'z');cyl(.05,1.5,steel,0,0,0,'z')});r.tr.position.set(-.55,-.3,-.1)});
  P('paper',0,()=>{for(let i=0;i<6;i++)box(1.1,.02,1.2,paper,-1.0,-1.1+i*.025,-.1);for(const x of [-.75,.45]){cyl(.08,1.2,rubber,x,-.93,-.1,'z');cyl(.08,1.2,rubber,x,-.75,-.1,'z')}
   r.sheet=box(1,.012,1.1,{...paper,map:letterA('#fff','#111')},0,-.83,-.1);box(1.0,.05,1.3,mat('#e9e6df'),2.05,-.95,-.1)});
  P('fuser',0,()=>{r.fu=[-.58,-1.02].map((y,i)=>cyl(.17,1.3,i?rubber:mat('#e2503a',.2,.4,{emissive:'#ff3a12',emissiveIntensity:.7}),1.15,y+(-.03),-.1,'z'));box(.5,.06,1.4,steel,1.15,-.34,-.1)});
 },
 tick(t,r){r.lamp.position.x=-.3+.9*sin(t*.9);r.drum.rotation.z=-t*1.4;r.tr.rotation.z=t*4;r.fu[0].rotation.z=-t*3;r.fu[1].rotation.z=t*3;r.sheet.position.x=-1+(t*.5%1)*3.1}},

{id:'airliner',name:'Airliner',f:'#8fcdf0',i:'#06243a',a:'#1f7fc0',R:2.75,yaw:.75,pitch:.42,at:{wings:[-.05,-.1,1.6],engines:[.6,-.4,.95],flaps:[-.5,-.14,.66],cargo:[.7,-.25,.2],gear:[-.2,-.74,.4],cabin:[-.3,.1,0],tail:[-2.0,.7,0]},
 hook:'About 70 tonnes, held up by a difference in air pressure.',
 intro:'Engines push the plane forward. Fast air over the wings gets turned downward, and pushing air down pushes the plane up. Everything else is steering, carrying or stopping.',
 fact:'The "black box" is bright orange so crash teams can spot it. It usually rides near the tail, the part most likely to survive an impact.',
 parts:[
 ['wings','Wings',"The curved, slightly tilted wing bends air downward, and the reaction lifts the plane. Wings are also the fuel tanks. The weight of the fuel helps stop them bending up too far.",[0,.1,0]],
 ['engines','Engines',"Each one hangs forward on a pylon so its weight steadies the wing. A twin-engine airliner is designed to keep flying safely if one stops.",[.8,-.7,0]],
 ['flaps','Flaps and ailerons',"Flaps slide out for take-off and landing, giving extra lift at low speed. Ailerons near the tips move in opposite directions to roll the plane into a turn.",[-.9,.1,0]],
 ['tail','Tail',"The fin keeps the nose pointing forward like the feathers on an arrow. The small horizontal wings trim the nose up or down, and usually push down, not up.",[-1,.35,0]],
 ['nose','Nose and cockpit',"The nose cone is made of material radio waves can pass through, because the weather radar sits right behind it. Two pilots sit just above.",[1,0,0]],
 ['cabin','Pressurised cabin',"At cruising height it's about −55 °C with too little air to stay conscious. Air tapped from the engines or electric compressors keeps the cabin at about the pressure of a 2,000 m mountain.",[0,1.1,0]],
 ['cargo','Cargo hold',"Under your feet are suitcases, freight and often mail. It shares the cabin's pressure, which is why pets can travel there.",[0,-.75,0]],
 ['gear','Landing gear',"Shock absorbers take the hit at landing. Tyres are filled with nitrogen, which carries no moisture to freeze and won't feed a fire when the brakes get hot.",[0,-1.35,0]]],
 build(P,r){
  const w=mat('#fbfbf8',.1,.35),bl=mat('#1d5fa8',.2,.4),both=f=>{const a=sub(f),b=sub(f);b.scale.z=-1;return[a,b]};
  const flat=(pts,d,m,y=0)=>{const o=ext(pts,d,m,0,y,0,.012);o.geometry.rotateX(PI/2);return o};
  P('nose',0,()=>{lathe([[1.75,.34],[1.95,.325],[2.15,.27],[2.3,.18],[2.38,.08],[2.4,0]],w);for(const z of[-.1,.1]){const o=box(.14,.09,.15,black,2.12,.215,z);o.rotation.z=-.75}cyl(.15,.02,gold,1.8,0,0,'x')});
  P('body',[0,1.1,0],()=>{const g=new T.CylinderGeometry(.34,.34,3,48,1,true,0,PI);g.rotateX(PI/2);g.rotateY(PI/2);const o=mesh(g,{...shell('#fff',.3)},.25,0,0);
   if(new T.Box3().setFromObject(o).max.y<.2)o.rotation.x=PI;});
  P('cabin',0,()=>{box(3,.03,.62,mat('#9aa4ad'),.25,-.03,0);for(let i=0;i<17;i++)for(const z of[-.21,-.12,.12,.21]){box(.07,.05,.075,bl,-1.1+i*.165,.02,z);box(.025,.13,.075,bl,-1.14+i*.165,.07,z)}});
  P('cargo',0,()=>{const g=new T.CylinderGeometry(.34,.34,3,48,1,true,0,PI);g.rotateX(PI/2);g.rotateY(PI/2);const o=mesh(g,{...w,side:T.DoubleSide},.25,0,0);if(new T.Box3().setFromObject(o).min.y>-.2)o.rotation.x=PI;
   for(let i=0;i<8;i++)box(.2,.13,.28,mat(['#c9543f','#e0b23f','#4f7f63','#5b6b86'][i%4]),-.9+i*.32,-.18,0)});
  P('tail',0,()=>{lathe([[-1.25,.34],[-1.7,.29],[-2.1,.18],[-2.4,.05],[-2.42,0]],w,'x');const f=ext([[-1.55,.25],[-2.05,1.15],[-2.4,1.15],[-2.3,.1]],.05,bl,0,0,0,.012);
   both(()=>{flat([[-1.85,.1],[-2.25,.95],[-2.5,.95],[-2.35,.08]],.04,w,.08)})});
  P('wings',0,()=>{both(()=>{const o=flat([[.85,.2],[-.45,2.45],[-.72,2.45],[-.35,.95],[-.35,.2]],.07,w,-.14);const t=ext([[-.47,0],[-.7,.3],[-.8,.3],[-.72,0]],.03,bl,0,-.14,2.45)})});
  P('flaps',0,()=>{r.fl=[];both(()=>{const o=flat([[-.36,.36],[-.36,.94],[-.55,1.0],[-.58,.36]],.035,mat('#e6a93a',.1,.4),-.15);r.fl.push(o)});r.ai=both(()=>{flat([[-.55,1.75],[-.7,2.35],[-.83,2.35],[-.7,1.75]],.03,mat('#d9382c',.1,.4),-.15)})});
  P('engines',0,()=>{r.fan=[];both(()=>{sub(g=>{lathe([[.38,.15],[.42,.19],[.3,.225],[-.1,.215],[-.35,.15],[-.35,.1]],w);lathe([[-.3,.11],[-.55,.05]],dark);r.fan.push(sub(()=>{blades(14,.03,.17,.07,.8,steel,.25);lathe([[.24,.05],[.38,0]],bl)}));g.position.set(.5,-.42,.85)});box(.5,.16,.04,w,.3,-.22,.85)})});
  P('gear',0,()=>{both(()=>{cyl(.028,.42,steel,-.2,-.5,.36);for(const x of[-.09,.09])for(const z of[-.055,.055])cyl(.09,.06,rubber,-.2+x,-.74,.36+z,'z')});cyl(.025,.4,steel,1.75,-.5,0);for(const z of[-.045,.045])cyl(.075,.05,rubber,1.75,-.74,z,'z')});
 },
 tick(t,r){r.fan.forEach(f=>f.rotation.x=t*9);r.fl.forEach(o=>o.position.x=-.09*(1+sin(t*.8)));r.ai[0].rotation.x=.025*sin(t*1.3);r.ai[1].rotation.x=.025*sin(t*1.3)}},

{id:'jet-engine',name:'Jet engine',f:'#24407a',i:'#ffffff',a:'#4f7fe0',R:2.3,yaw:.65,at:{air:[.3,.95,.2],compressor:[.6,.4,.3]},
 hook:'Suck, squeeze, bang, blow, all at the same time.',
 intro:'A jet engine never stops to take a breath. Air is squeezed, burned and blasted out in one continuous stream, and the blast spins the turbine that drives the front.',
 fact:'The gas hitting the first turbine blades is hotter than the melting point of the metal they are made from. They survive because cool air is bled through tiny holes to wrap each blade in a protective film.',
 parts:[
 ['fan','Fan',"The big spinner at the front moves a huge amount of air. On a modern airliner engine it makes most of the thrust, much like a propeller in a tube.",[1.2,0,0]],
 ['air','Bypass air',"Most air never gets burned. It slips around the hot core and out the back as a cool, slower sleeve, which saves fuel and muffles the roar.",[0,.9,0]],
 ['compressor','Compressor',"Row after row of smaller blades squeeze the remaining air, to over 40 times its starting pressure in modern engines. Squeezing alone heats it to hundreds of degrees.",[.55,0,0]],
 ['combustor','Combustor',"Fuel is sprayed into the squeezed air and burns non-stop. Once lit, the flame keeps itself going, so the igniters are only needed at start-up or in rough weather.",[0,0,1.2]],
 ['turbine','Turbine',"Hot gas rushing out spins these blades like a windmill. Many are grown from a single metal crystal, because the joins between crystals are where hot metal gives way.",[-.6,0,0]],
 ['shaft','Shafts',"The turbine at the back is joined to the fan at the front by a long shaft. Usually one shaft runs inside another, so each section can turn at its own best speed.",[0,-1.1,0]],
 ['nozzle','Exhaust nozzle',"The narrowing exit speeds the gas up. Throwing air backwards pushes the engine forwards, the same reason a let-go balloon flies.",[-1.2,0,0]]],
 build(P,r){
  P('case',[0,1.5,0],()=>{lathe([[1.75,1.08],[1.85,1.17],[1.7,1.26],[1,1.3],[0,1.24],[-.75,1.08],[-.75,1.04],[0,1.14],[1,1.14],[1.75,1.08]],shell('#dfe8f5',.17));ring(1.17,.055,steel,1.82,0,0,'x')});
  P('fan',0,g=>{r.lp=[g];blades(22,.24,1.08,.32,.95,mat('#aeb9c9',.8,.3),1.4);lathe([[1.22,.27],[1.5,.25],[1.72,.15],[1.86,0]],mat('#2b2e35',.5,.35));const s=[];for(let i=0;i<30;i++){const k=i/30,a=k*5;s.push([1.84-k*.33,(.02+.225*k)*cos(a),(.02+.225*k)*sin(a)])}tube(s,.013,white)});
  P('air',0,()=>{const n=170;r.air=[];const o=mesh(new T.SphereGeometry(.028,8,6),glow('#9fd8ff',.8)),I=new T.InstancedMesh(o.geometry,o.material,n);cur.g.remove(o);I.frustumCulled=false;cur.g.add(I);r.I=I;for(let i=0;i<n;i++)r.air.push([Math.random(),Math.random()*2*PI,.78+Math.random()*.27])});
  P('compressor',0,g=>{r.hp=[g];for(let i=0;i<7;i++)blades(30,.24+i*.018,.62-i*.034,.09,.6,mat('#c6ccd4',.9,.28),1-i*.13);lathe([[1.08,.22],[.15,.36]],mat('#7f8894',.8,.4))});
  P('combustor',0,()=>{lathe([[.12,.34],[.05,.5],[-.35,.52],[-.45,.4]],mat('#c78a4a',.8,.35,{opacity:.5}));r.fl=[];for(let i=0;i<12;i++){const a=i/12*2*PI;const f=mesh(new T.ConeGeometry(.075,.42,12).rotateZ(PI/2),glow('#ff7a1f',2.4),-.13,.4*cos(a),.4*sin(a));r.fl.push(f);cyl(.02,.3,brass,.08,.58*cos(a),.58*sin(a),'x')}});
  P('turbine',0,g=>{r.tu=[sub(()=>{blades(34,.28,.5,.11,-.75,mat('#e09a5c',.85,.32),-.55);cyl(.28,.12,mat('#8f7360',.8,.4),-.55,0,0,'x')}),sub(()=>{for(let i=0;i<3;i++){blades(36,.24,.56+i*.05,.1,-.75,mat('#b98f74',.85,.34),-.75-i*.17);cyl(.24,.1,mat('#7d6a60',.8,.4),-.75-i*.17,0,0,'x')}})]});
  P('shaft',0,g=>{r.sh=g;cyl(.07,2.75,steel,.12,0,0,'x');cyl(.12,.85,mat('#8d99a8',.8,.35),-.18,0,0,'x',.12,32,true)});
  P('nozzle',0,()=>{lathe([[-1.12,.74],[-1.4,.66],[-1.72,.5]],mat('#8b8f96',.9,.35,{opacity:.55}));lathe([[-1.2,.22],[-1.5,.2],[-1.95,.02],[-1.96,0]],mat('#5d6068',.9,.35))});
 },
 tick(t,r){r.lp[0].rotation.x=t*2.4;r.tu[1].rotation.x=t*2.4;r.sh.rotation.x=t*2.4;r.hp[0].rotation.x=t*4;r.tu[0].rotation.x=t*4;r.fl.forEach((f,i)=>f.scale.setScalar(.85+.2*sin(t*17+i*2)));
  const m=new T.Matrix4();r.air.forEach((a,i)=>{const k=(a[0]+t*.35)%1;const R=a[2]-.05*k;m.makeTranslation(2-3.7*k,R*cos(a[1]),R*sin(a[1]));r.I.setMatrixAt(i,m)});r.I.instanceMatrix.needsUpdate=true}},

{id:'circuit-board',name:'Circuit board',f:'#f5b5c3',i:'#33101b',a:'#c94467',R:2.2,yaw:.55,pitch:.75,at:{caps:[-.55,.33,.98],traces:[1.3,.02,-.7],board:[-1.5,0,-.9],chip:[.22,.2,.1],led:[1.45,.1,.72]},
 hook:'A tiny city where the roads are copper.',
 intro:'A printed circuit board, or PCB, holds parts still and wires them together without any loose wires. This one is a small microcontroller board, like the ones in robots and gadgets.',
 fact:'Many boards are sandwiches with four or more copper layers hidden inside. A phone board can have ten or more, joined by metal-lined holes that can be about as thin as a hair.',
 parts:[
 ['usb','USB port',"Power comes in here at 5 volts, along with data on two thin inner contacts. The outer contacts are a little longer so power connects first.",[-1.1,.3,0]],
 ['regulator','Voltage regulator',"Most chips would be damaged by 5 volts. This part holds the supply at a steady 3.3 volts and sheds the leftover energy as heat, which is why it can feel warm.",[-.3,1.25,0]],
 ['caps','Capacitors',"These are tiny, very fast energy stores. When a chip suddenly gulps current they top it up, smoothing out dips before anything glitches.",[0,.8,.6]],
 ['crystal','Crystal',"Inside this can is a sliver of quartz that vibrates millions of times a second when electricity is applied. It's the drumbeat every part keeps time to.",[.2,1.0,-.7]],
 ['chip','Microcontroller',"The brain. Under the black plastic is a fingernail-sized or smaller slice of silicon, joined to the legs by hair-thin wires. Pull it apart to see it.",[.1,.75,0]],
 ['led','Resistors and LED',"The resistor limits the current so the LED glows instead of burning out. A blinking LED is the traditional first program for any new board.",[.9,.7,.3]],
 ['traces','Copper traces',"These flat copper lines are the wires. A factory starts with a full sheet of copper and dissolves away everything that isn't a trace.",[0,.28,0]],
 ['board','Fibreglass base',"Woven glass cloth soaked in resin: stiff, cheap, and it won't conduct. The green is only a protective lacquer, and it could be any colour.",[0,-.55,0]]],
 build(P,r){
  const N=[[[-1.55,.2],[-1.1,.2],[-.95,.5],[-.95,.62]],[[-.75,.35],[-.45,.2],[-.3,.2]],[[-1.5,-.1],[-.8,-.1],[-.6,-.05],[-.3,-.05]],[[-1.5,-.25],[-.8,-.25],[-.6,-.18],[-.3,-.18]],[[.2,-.4],[.2,-.7],[.45,-.85]],[[.35,-.4],[.35,-.6],[.6,-.75]],[[.75,.1],[1.05,.1],[1.2,.3],[1.2,.55]],[[.75,.22],[.95,.22],[.95,.75],[.8,.95]],[[0,.6],[0,.8],[-.2,1],[-.2,1.1]],[[.3,.6],[.3,1.1]],[[.5,.6],[.5,1.1]],[[.75,-.1],[1.1,-.1],[1.3,-.3],[1.3,-1.1]],[[.75,-.25],[1,-.25],[1.05,-.4],[1.05,-1.1]],[[-.1,-.4],[-.1,-.8],[-.4,-1.1]],[[.05,-.4],[.05,-1.1]],[[-1.1,.75],[-1.3,.9],[-1.3,1.1]]];
  P('board',0,()=>{const s=new T.Shape();const w=1.75,h=1.25,q=.12;s.moveTo(-w+q,-h);s.lineTo(w-q,-h);s.quadraticCurveTo(w,-h,w,-h+q);s.lineTo(w,h-q);s.quadraticCurveTo(w,h,w-q,h);s.lineTo(-w+q,h);s.quadraticCurveTo(-w,h,-w,h-q);s.lineTo(-w,-h+q);s.quadraticCurveTo(-w,-h,-w+q,-h);
   for(const x of[-1.58,1.58])for(const y of[-1.08,1.08]){const p=new T.Path();p.absarc(x,y,.08,0,2*PI,true);s.holes.push(p)}
   const o=ext(s,.1,mat('#11694a',.1,.4),0,-.06,0);o.geometry.rotateX(PI/2);
   for(let i=0;i<22;i++)for(const z of[-1.12,1.12])ring(.035,.013,gold,-1.25+i*.119,0,z)});
  P('traces',0,()=>{r.curves=N.map(n=>{const c=new T.CurvePath();for(let i=0;i<n.length-1;i++){const a=n[i],b=n[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);const o=box(L+.03,.014,.035,copper,(a[0]+b[0])/2,.006,(a[1]+b[1])/2);o.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);c.add(new T.LineCurve3(new T.Vector3(a[0],.03,a[1]),new T.Vector3(b[0],.03,b[1])))}
    const e=n[n.length-1];cyl(.045,.02,gold,e[0],.008,e[1]);return c});r.dots=N.map(()=>mesh(new T.SphereGeometry(.032,10,8),glow('#fff27a',3)))});
  P('usb',0,()=>{const s=new T.Shape();const w=.3,h=.11;s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,h);s.lineTo(-w,h);s.closePath();const p=new T.Path();p.moveTo(-w+.03,-h+.03);p.lineTo(w-.03,-h+.03);p.lineTo(w-.03,h-.03);p.lineTo(-w+.03,h-.03);s.holes.push(p);
   const o=ext(s,.55,steel,-1.62,.13,0);o.rotation.y=PI/2;box(.45,.05,.42,black,-1.62,.15,0);for(let i=0;i<4;i++)box(.4,.012,.05,gold,-1.65,.118,-.15+i*.1)});
  P('regulator',0,()=>{box(.42,.14,.26,black,-.95,.1,.7);box(.24,.03,.12,steel,-.95,.04,.87);for(const x of[-.12,0,.12])box(.05,.03,.14,steel,-.95+x,.03,.52)});
  P('caps',0,()=>{for(const [x,z] of[[-.55,.98],[-1.3,.5]]){cyl(.13,.3,mat('#b9c0c9',.85,.3),x,.18,z);cyl(.135,.05,black,x,.04,z);const o=box(.26,.004,.07,black,x,.332,z+.08)}for(const [x,z] of[[-.45,.45],[-.45,-.5],[.95,-.6],[.95,.45]]){box(.09,.07,.09,mat('#c79a68',0,.5),x,.045,z);for(const d of[-.06,.06])box(.03,.075,.095,steel,x+d,.045,z)}});
  P('crystal',0,()=>{const g=new T.CapsuleGeometry(.1,.24,8,20);g.rotateZ(PI/2);const o=mesh(g,steel,.62,.1,-.82);o.scale.y=.9;box(.42,.03,.24,black,.62,.015,-.82)});
  P('chip',0,()=>{box(.42,.02,.42,steel,.22,.07,.1);box(.26,.03,.26,mat('#6f7fc4',.7,.15),.22,.095,.1);for(let i=0;i<9;i++)for(const s of[-1,1]){const d=-.36+i*.09;box(.1,.03,.045,steel,.22+s*.51,.03,.1+d);box(.045,.03,.1,steel,.22+d,.03,.1+s*.51);
    for(const v of[0,1]){const a=[.22+(v?d*.32:s*.12),.112,.1+(v?s*.12:d*.32)],b=[.22+(v?d:s*.43),.075,.1+(v?s*.43:d)];mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(...a),new T.Vector3((a[0]+b[0])/2,.18,(a[2]+b[2])/2),new T.Vector3(...b)),6,.006,4),gold)}}});
  P('lid',[.1,1.35,0],()=>{const o=box(.92,.14,.92,mat('#26272b',.05,.55),.22,.13,.1);const tx=tex(256,256,(c)=>{c.fillStyle='#26272b';c.fillRect(0,0,256,256);c.fillStyle='#c9c9cc';c.font='600 38px Arial';c.fillText('MCU-32',40,120);c.font='26px Arial';c.fillText('3.3V 48MHz',40,160);c.beginPath();c.arc(40,40,10,0,7);c.fill()});const p=mesh(new T.PlaneGeometry(.9,.9).rotateX(-PI/2),{...mat('#fff',.05,.6),map:tx},.22,.202,.1);p.castShadow=false},'chip');
  P('led',0,()=>{for(const z of[.72,.92]){box(.12,.05,.1,black,1.2,.04,z);for(const d of[-.075,.075])box(.03,.055,.105,steel,1.2+d,.04,z)}box(.16,.05,.12,white,1.45,.04,.72);r.led=mesh(new T.SphereGeometry(.06,16,10,0,2*PI,0,PI/2),glow('#ff3b3b',2),1.45,.06,.72)});
 },
 tick(t,r){r.dots.forEach((d,i)=>d.position.copy(r.curves[i].getPointAt((t*.45+i*.37)%1)));r.led.material.emissiveIntensity=t%1.2<.6?4:.15}},

{id:'car-engine',name:'Car engine',f:'#c9372c',i:'#ffffff',a:'#e5594d',R:2.5,yaw:.6,at:{rods:[-.35,-.45,.1],valves:[-.21,1.4,0],cam:[-.7,1.8,0],plugs:[1.05,1.45,.4],pistons:[.35,.1,.25],crank:[.7,-.8,0]},
 hook:'Thousands of tiny explosions a minute, neatly turned into spin.',
 intro:'Each cylinder repeats four strokes: draw in fuel and air, squeeze it, burn it, push it out. With four cylinders taking turns, there is always one giving a shove.',
 fact:'At 3,000 rpm each piston stops and changes direction 100 times a second. Only about a third of the fuel\'s energy reaches the wheels at best. Most of the rest leaves as heat.',
 parts:[
 ['pistons','Pistons',"Burning gas shoves these down the cylinders. Springy rings around the edge seal the gas in and scrape the oil off the walls.",[0,.55,0]],
 ['rods','Connecting rods',"A rod links each piston to the crankshaft and turns up-and-down into round-and-round, exactly like your shin does on a bike pedal.",[0,.1,1.1]],
 ['crank','Crankshaft',"The offset sections are the pedals. Heavy lobes opposite each one cancel out the shaking. Two turns of this shaft complete all four strokes.",[0,-.6,0]],
 ['valves','Valves',"Blue lets fresh air in, orange lets burnt gas out. Springs snap them shut, and at high revs that happens dozens of times a second.",[0,1.0,0]],
 ['cam','Camshaft',"Egg-shaped lobes push the valves open at exactly the right moment. It turns at half the crankshaft's speed, because each valve opens once every two turns.",[0,1.6,0]],
 ['plugs','Spark plugs',"A spark of 20,000 volts or more jumps a tiny gap and lights the mixture. Watch the order they fire: 1, 3, 4, 2, which keeps the engine smoother.",[0,1.05,1.0]],
 ['belt','Timing belt',"This keeps the crankshaft and camshaft in step. In many engines, if it snaps the pistons hit the open valves, which is why belts are replaced on a schedule.",[1.0,0,0]],
 ['fly','Flywheel',"A heavy disc that stores spin and carries the engine through the gaps between pushes. The starter motor turns it by the teeth around its rim.",[-1.0,0,0]]],
 build(P,r){
  const X=r.X=[1.05,.35,-.35,-1.05];r.off=[0,540,180,360];
  P('case',[0,0,-1.5],()=>{box(3,1.75,1.1,shell('#fff',.13),0,.25,0);box(3,.6,1,shell('#fff',.1),0,-.95,0);X.forEach(x=>cyl(.31,1.2,shell('#fff',.1),x,.5,0,'y',.31,32,true))});
  P('crank',0,()=>{r.crank=sub(()=>{X.forEach((x,i)=>{const s=i==0||i==3?1:-1;cyl(.09,.2,steel,x,.3*s,0,'x');for(const d of[-.12,.12]){box(.07,.46,.2,mat('#8f969f',.85,.35),x+d,.14*s,0);cyl(.25,.07,mat('#8f969f',.85,.35),x+d,-.14*s,0,'x')}});for(const x of[-1.45,-.7,0,.7,1.4])cyl(.1,.46,steel,x,0,0,'x')});r.crank.position.y=-.8});
  P('rods',0,()=>{r.rods=X.map(x=>{const g=sub(()=>{box(.09,.72,.13,mat('#b5bcc4',.85,.35),0,.5,0);ring(.12,.045,mat('#b5bcc4',.85,.35),0,0,0,'x');ring(.08,.035,mat('#b5bcc4',.85,.35),0,.95,0,'x')});g.position.x=x;return g})});
  P('pistons',0,()=>{r.pis=X.map(x=>{const g=sub(()=>{cyl(.29,.34,mat('#dfe3e7',.8,.3),0,.08,0);for(const y of[.2,.14,.08])ring(.29,.012,dark,0,y,0);cyl(.05,.5,steel,0,0,0,'x')});g.position.x=x;return g});r.fire=X.map(x=>{const o=cyl(.27,1,glow('#ff9a2e',2.6),x,0,0);o.castShadow=false;return o})});
  P('valves',0,()=>{r.val=[];X.forEach(x=>[-1,1].forEach(s=>{const c=s<0?mat('#4b9be0',.5,.35):mat('#f09a3e',.5,.35);const g=sub(()=>{cyl(.03,.55,c,0,.3,0);cyl(.05,.05,c,0,.02,0,'y',.12);cyl(.075,.04,steel,0,.57,0)});g.position.set(x+s*.14,1.08,0);r.val.push(g);helix(.065,.3,5,.011,steel,x+s*.14,1.34,0)}))});
  P('cam',0,()=>{r.cam=sub(()=>{cyl(.07,3,steel,0,0,0,'x');X.forEach((x,i)=>[-1,1].forEach(s=>{const sh=new T.Shape();sh.absarc(0,0,.1,PI,0,false);sh.quadraticCurveTo(.09,.12,.035,.21);sh.quadraticCurveTo(0,.235,-.035,.21);sh.quadraticCurveTo(-.09,.12,-.1,0);const o=ext(sh,.1,mat('#a5adb7',.9,.3),x+s*.14,0,0);o.geometry.rotateY(PI/2);
    /* lobe points down when the valve is due to open: intake centre 450, exhaust centre 270 */o.rotation.x=PI-((s<0?450:270)+r.off[i])/2*PI/180}))});r.cam.position.y=1.77});
  P('plugs',0,()=>{r.spk=X.map(x=>{sub(g=>{cyl(.05,.35,white,0,.4,0);cyl(.075,.12,steel,0,.18,0,'y',.075,6);cyl(.04,.16,steel,0,.06,0);g.position.set(x,1.12,.2);g.rotation.x=.45});const o=mesh(new T.SphereGeometry(.05,10,8),glow('#cfe6ff',5),x,1.08,.17);o.castShadow=false;return o})});
  P('belt',0,()=>{const y1=-.8,y2=1.77,a=.2,b=.4,d=y2-y1,be=Math.asin((b-a)/d);const loop=(o,rev)=>{const p=[];for(let i=0;i<=20;i++){const q=PI+be*-1+(PI+2*be)*i/20;}
     for(let i=0;i<=24;i++){const q=-be-(PI-2*be)*i/24;p.push([(a+o)*cos(q),y1+(a+o)*sin(q)])}for(let i=0;i<=24;i++){const q=PI+be-(PI+2*be)*i/24;p.push([(b+o)*cos(q),y2+(b+o)*sin(q)])}return p};
   const s=new T.Shape(loop(.045).map(p=>new T.Vector2(...p)));s.holes.push(new T.Path(loop(0).map(p=>new T.Vector2(...p))));const o=ext(s,.16,rubber,1.72,0,0);o.geometry.rotateY(PI/2);
   r.pl=[[a,y1],[b,y2]].map(([q,y])=>{const g=sub(()=>{cyl(q,.14,mat('#c9ced4',.8,.35),0,0,0,'x');for(let i=0;i<5;i++){const w=i/5*2*PI;cyl(q*.16,.15,dark,0,q*.6*cos(w),q*.6*sin(w),'x')}});g.position.set(1.72,y,0);return g})});
  P('fly',0,()=>{r.fly=sub(()=>{cyl(.62,.12,mat('#9aa1aa',.85,.35),0,0,0,'x');for(let i=0;i<48;i++){const a=i/48*2*PI;const o=box(.09,.05,.035,steel,0,.64*cos(a),.64*sin(a));o.rotation.x=a}for(let i=0;i<6;i++){const a=i/6*2*PI;cyl(.05,.14,dark,0,.36*cos(a),.36*sin(a),'x')}});r.fly.position.set(-1.78,-.8,0)});
 },
 tick(t,r){const D=t*150,rad=PI/180,R=.3,L=.95;r.crank.rotation.x=D*rad;r.fly.rotation.x=D*rad;r.pl[0].rotation.x=D*rad;r.pl[1].rotation.x=D*rad/2;r.cam.rotation.x=D*rad/2;
  r.X.forEach((x,i)=>{const ph=((D-r.off[i])%720+720)%720,a=ph*rad,y=R*cos(a),z=R*sin(a),h=sqrt(L*L-z*z),py=-.8+y+h;
   r.rods[i].position.set(x,-.8+y,z);r.rods[i].rotation.x=-Math.asin(z/L);r.pis[i].position.y=py;
   const top=py+.25,hh=max(.01,1.06-top),f=ph<150?1-ph/150:0;r.fire[i].visible=f>0;r.fire[i].scale.y=hh;r.fire[i].position.y=top+hh/2;r.fire[i].userData.k=f*.75;r.spk[i].visible=ph>690||ph<25;
   const lift=c=>{const d=abs(ph-c);return d<100?.12*(1+cos(d/100*PI))/2:0};r.val[i*2].position.y=1.08-lift(450);r.val[i*2+1].position.y=1.08-lift(270)})}},

{id:'hard-drive',name:'Hard drive',f:'#d8cff0',i:'#1e1636',a:'#6a4fc0',R:2.45,yaw:.5,pitch:.8,at:{platters:[-.6,.15,1.0],lid:[-.95,.32,-1.4],board:[.2,-.4,-1.5],coil:[.86,.2,-1.45]},
 hook:'A record player that never touches the record.',
 intro:'Data is stored as billions of tiny magnetic patches on spinning discs. An arm swings across to the right track, waits for the right patch to come round, and reads it.',
 fact:'The heads fly only a few nanometres above the disc, less than the width of many viruses. Some big drives are filled with helium because it is thinner than air and causes less drag and wobble.',
 parts:[
 ['platters','Platters',"Mirror-smooth glass or aluminium discs with a magnetic coating thinner than a soap film. At 7,200 rpm the rim moves at roughly 130 km/h.",[0,1.0,0]],
 ['spindle','Spindle motor',"It spins the whole stack at a constant speed. The shaft floats on a film of oil rather than ball bearings, which keeps it quiet and steady.",[0,.35,0]],
 ['heads','Read and write heads',"At the arm's tip are heads smaller than a grain of rice. A pulse of current flips a patch's magnetism to write, and a sensor feels the patches passing to read.",[.35,1.15,.55]],
 ['arm','Actuator arm',"The arm carries one head per disc surface and swings to a new track in about a hundredth of a second. All the arms move together as one comb.",[.5,.7,0]],
 ['coil','Voice coil and magnets',"Current through a coil between strong magnets pushes the arm either way. It works just like a loudspeaker, and it's where the clicking noise comes from.",[.9,.35,-.4]],
 ['board','Controller board',"A small computer of its own. It keeps the motor in step, corrects read errors and remembers recently used data so it can answer faster.",[0,-1.0,0]],
 ['lid','Sealed lid',"Dust is a boulder at this scale, so drives are put together in cleanrooms. Opening the lid at home usually ends the drive's life.",[0,1.9,0]]],
 build(P,r){
  P('case',[0,-.35,0],()=>{const c=mat('#5d626b',.7,.45);box(2.5,.08,3.5,c,0,-.3,0);for(const s of[-1,1]){box(.09,.55,3.5,c,s*1.25,-.03,0);box(2.5,.55,.09,c,0,-.03,s*1.72)}});
  P('spindle',0,()=>{r.sp=sub(()=>{cyl(.3,.42,steel,0,0,0);cyl(.36,.06,mat('#e3e6ea',.9,.2),0,.23,0);for(let i=0;i<6;i++){const a=i/6*2*PI;cyl(.035,.03,dark,.25*cos(a),.27,.25*sin(a))}});r.sp.position.set(0,0,.5)});
  P('platters',0,()=>{r.pl=sub(()=>{for(const y of[-.08,.12]){const s=new T.Shape();s.absarc(0,0,1.12,0,2*PI);const h=new T.Path();h.absarc(0,0,.32,0,2*PI,true);s.holes.push(h);const o=ext(s,.03,mat('#dfe3ea',1,.09),0,y,0);o.geometry.rotateX(PI/2);const w=mesh(new T.RingGeometry(.4,1.08,48,1,0,.05).rotateX(-PI/2),mat('#7d5fe0',.3,.3,{opacity:.55}),0,y+.02,0);w.castShadow=false}});r.pl.position.set(0,0,.5)});
  P('arm',0,()=>{r.arm=sub(()=>{for(const y of[.2,0]){const o=ext([[-.13,.05],[-.05,1.18],[.05,1.18],[.16,.05],[.12,-.15],[-.12,-.15]],.035,mat('#c9ced6',.85,.3),0,y,0);o.geometry.rotateX(PI/2)}cyl(.17,.42,steel,0,.05,0);cyl(.08,.45,dark,0,.06,0)});r.arm.position.set(.86,0,-.92)});
  P('heads',0,()=>{r.hd=sub(()=>{for(const y of[.2,0]){box(.05,.012,.3,gold,0,y,1.28);box(.08,.03,.09,mat('#e8443a',.2,.4),0,y-.025,1.4)}});r.hd.position.set(.86,0,-.92)});
  P('coil',0,()=>{r.co=sub(()=>{const s=new T.Shape([[-.13,-.15],[.13,-.15],[.34,-.55],[-.34,-.55]].map(p=>new T.Vector2(...p)));s.holes.push(new T.Path([[-.07,-.24],[-.2,-.48],[.2,-.48],[.07,-.24]].map(p=>new T.Vector2(...p))));const o=ext(s,.07,copper,0,.05,0);o.geometry.rotateX(PI/2)});r.co.position.set(.86,0,-.92);
   for(const y of[-.12,.2]){const s=new T.Shape();s.absarc(0,0,.66,-PI/2-.75,-PI/2+.55);s.absarc(0,0,.24,-PI/2+.55,-PI/2-.75,true);const o=ext(s,.05,mat('#aab1ba',.95,.25,y>0?{opacity:.55}:{}),.86,y,-.92);o.geometry.rotateX(PI/2)}});
  P('board',0,()=>{box(2.2,.05,1.5,mat('#1c7a55',.1,.45),0,-.4,-.85);box(.5,.07,.5,black,.2,-.45,-.8);box(.3,.07,.4,black,-.6,-.45,-.6);box(.9,.14,.2,black,-.5,-.45,-1.65);for(let i=0;i<10;i++)box(.04,.03,.12,gold,-.88+i*.085,-.53,-1.66)});
  P('lid',0,()=>{box(2.5,.05,3.5,shell('#fff',.18),0,.29,0);for(const x of[-1.12,1.12])for(const z of[-1.6,0,1.6])cyl(.06,.04,steel,x,.33,z)});
 },
 tick(t,r){r.pl.rotation.y=t*3.2;r.sp.rotation.y=t*3.2;const k=floor(t/.9),h=n=>{const s=sin(n*127.1)*43758.5;return s-floor(s)},a=-.18-.5*(h(k)+(h(k+1)-h(k))*ease((t/.9-k)*4));for(const o of[r.arm,r.hd,r.co])o.rotation.y=a}},

{id:'lock',name:'Door lock',f:'#14686b',i:'#ffffff',a:'#1f9a9e',R:2.5,t0:1.3,yaw:-.35,pitch:.22,at:{key:[2.35,.1,0],drivers:[0,.75,0],keypins:[-.4,.2,0],shear:[-1.0,.5,.25],plug:[.6,-.35,.3],springs:[.4,1.3,0]},
 hook:'Five little pins decide whether you get in.',
 intro:'Inside is a cylinder that wants to turn and a row of pins that stop it. Only a key with the right bumps lifts every pin to exactly the right height at once.',
 fact:'The idea is ancient: Egyptians used large wooden locks with falling pins thousands of years ago. Linus Yale Jr. shrank it into the small flat-key version in the 1860s.',
 parts:[
 ['key','Key',"Each valley in the key is cut to a set depth. As it slides in, the pins ride up and down over the bumps, which is the gritty feeling in your fingers.",[1.1,-.3,0]],
 ['keypins','Key pins',"These sit on the key and are all different lengths. Each length matches one valley, so the right key brings all their tops level.",[0,.0,1.0]],
 ['drivers','Driver pins',"These sit on top and get pushed down by springs. With no key, they poke into the plug like bolts and block it from turning.",[0,.75,0]],
 ['springs','Springs',"One per pin, always pressing down. They make sure every pin drops back into the blocking position as soon as the key leaves.",[0,1.3,0]],
 ['shear','Shear line',"The gap between the plug and the housing. When every pair of pins splits exactly here, nothing crosses the line and the plug can turn.",[0,.4,-.9]],
 ['plug','Plug',"The part that turns with the key. A single pin a fraction of a millimetre too high or too low is enough to hold it still.",[0,-1.0,0]],
 ['cam','Cam',"A tab on the back of the plug. When the plug turns, this swings round and slides the bolt out of the door frame.",[-1.1,0,0]]],
 build(P,r){
  r.X=[-.8,-.4,0,.4,.8];r.H=[.08,-.1,.14,-.04,.05];r.F=-.24;
  const pts=[[-1.35,-.16],[-1.05,.22]];r.X.forEach((x,i)=>{pts.push([x-.07,r.H[i]],[x+.07,r.H[i]]);if(i<4)pts.push([x+.2,.22])});pts.push([1.0,.24],[1.4,.24]);
  r.prof=x=>{if(x<=pts[0][0])return-9;for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return .24};
  P('case',[0,.0,-1.5],()=>{const s=new T.Shape();s.moveTo(-.32,.65);s.lineTo(-.32,1.62);s.lineTo(.32,1.62);s.lineTo(.32,.65);s.absarc(0,0,.75,1.12,PI-1.12+0,true);const h=new T.Path();h.absarc(0,0,.51,0,2*PI);s.holes.push(h);const o=ext(s,2.3,shell('#ffe7a8',.15),0,0,0);o.geometry.rotateY(PI/2)});
  P('plug',0,g=>{r.plug=g;const o=cyl(.5,2.3,mat('#e8b94a',.8,.3,{opacity:.34}),0,0,0,'x',.5,48);ring(.5,.035,brass,1.17,0,0,'x');ring(.5,.02,brass,-1.15,0,0,'x')});
  P('key',0,g=>{r.kr=g;r.key=sub(()=>{ext([...pts,[1.4,-.3],[-1.2,-.3]],.1,mat('#d6dade',.95,.22),0,0,0,.008);const s=new T.Shape();s.absarc(1.85,-.03,.5,0,2*PI);const h=new T.Path();h.absarc(2.1,-.03,.11,0,2*PI);s.holes.push(h);ext(s,.13,mat('#d6dade',.95,.22),0,0,0,.02)})});
  P('keypins',0,g=>{r.kp=g;r.pins=r.X.map((x,i)=>{const L=.5-r.H[i];const q=sub(()=>{cyl(.085,L-.08,mat('#e8533f',.5,.3),0,L/2+.04,0);cyl(.085,.08,mat('#e8533f',.5,.3),0,.04,0,'y',.03)});q.position.x=x;return q})});
  P('drivers',0,()=>{r.dr=r.X.map(x=>cyl(.085,.34,mat('#7fc4f2',.5,.3),x,0,0))});
  P('springs',0,()=>{r.spr=r.X.map(x=>helix(.07,1,6,.014,steel,x,0,0));r.X.forEach(x=>cyl(.1,.06,brass,x,1.6,0))});
  P('shear',0,()=>{const o=box(2.3,.012,.6,glow('#c8ff5a',1.4),0,.505,0);o.material.opacity=.7;o.castShadow=false});
  P('cam',0,g=>{r.cam=g;cyl(.3,.12,steel,-1.24,0,0,'x');box(.12,.85,.26,steel,-1.24,-.42,0)});
 },
 tick(t,r){const c=t%7,s=2.3*(1-ease(c/1.8)+ease((c-5)/1.6)),a=PI/2*(ease((c-2.2)/.8)-ease((c-3.9)/.8));r.key.position.x=s;for(const g of[r.plug,r.kr,r.kp,r.cam])g.rotation.x=a;
  r.X.forEach((x,i)=>{const b=max(r.F,r.prof(x-s)),L=.5-r.H[i];r.pins[i].position.y=b;const y=a>.001?.51:b+L+.005;r.dr[i].position.y=y+.17;r.spr[i].position.y=y+.34;r.spr[i].scale.y=max(.05,1.57-y-.34)})}},

{id:'camera',name:'SLR camera',f:'#f4cc3f',i:'#241a02',a:'#b98a00',R:2.1,yaw:.6,pitch:.25,at:{lens:[.6,-.3,1.4],aperture:[-.1,.5,1.08],light:[0,0,2.2],shutter:[.6,.35,-.4],sensor:[-.35,-.25,-.5]},
 hook:'That clunk is a mirror getting out of the way.',
 intro:'A single-lens reflex, or SLR, shows you the exact view the lens sees. A mirror sends the light up to your eye until you press the button, then flips so the light hits the sensor.',
 fact:'The picture on the sensor is upside down and back to front. The camera simply reads it out the other way round, much like your brain does with the image in your eye.',
 parts:[
 ['lens','Lens',"Several glass elements work as a team to bend light to a sharp point. One lens alone would smear colours at the edges, so others cancel the errors out.",[0,0,1.2]],
 ['aperture','Aperture',"Overlapping blades form a hole that opens and closes like your pupil. A wide hole lets in more light and blurs the background. A small one keeps more in focus.",[0,.9,.65]],
 ['mirror','Reflex mirror',"It sits at 45 degrees and bounces light up to the viewfinder. For a photo it swings up in a few hundredths of a second, and your view goes black.",[0,-.9,.2]],
 ['prism','Pentaprism',"A block of glass that bounces the light around inside so the scene reaches your eye the right way up. It makes the hump on top of the camera.",[0,1.0,0]],
 ['shutter','Shutter',"Two curtains chase each other across the sensor. For very fast shots the second starts before the first finishes, so only a moving slit is ever open.",[-1.2,0,-.3]],
 ['sensor','Sensor',"Millions of light buckets, each under a red, green or blue filter. Half are green, because our eyes pick up the most detail in green.",[0,0,-1.2]],
 ['light','Light path',"Follow the yellow beam. It goes through the lens, up off the mirror and out to your eye, then straight back to the sensor at the moment of the shot.",[0,0,0]]],
 build(P,r){
  P('case',[0,-1.1,-.4],()=>{box(2.7,1.6,.95,shell('#1c1c1f',.2),0,0,-.15);const g=box(.5,1.5,.45,shell('#1c1c1f',.35),-1.2,0,.4)});
  P('top',[-.5,.9,0],()=>{r.btn=cyl(.11,.08,red,-1.15,.87,.2);cyl(.2,.12,dark,1.0,.86,-.15);cyl(.15,.09,steel,-.75,.85,-.2)});
  P('lens',0,()=>{lathe([[.45,.64],[.62,.68],[1.75,.68],[1.8,.63]],mat('#26272b',.3,.4,{opacity:.28}),'z');ring(.66,.035,dark,0,0,1.78,'z');ring(.69,.02,mat('#d9382c'),0,0,1.55,'z');ring(.66,.03,steel,0,0,.45,'z');
   for(const [z,R,s]of[[1.6,.58,.28],[1.3,.5,.14],[.88,.44,.3],[.62,.42,.16]]){const o=mesh(new T.SphereGeometry(R,40,20),mat('#a9d7f0',.1,.03,{opacity:.42}),0,0,z);o.scale.z=s}});
  P('aperture',0,()=>{ring(.56,.03,dark,0,0,1.08,'z');r.ap=[];for(let i=0;i<7;i++){const h=sub(()=>{const s=new T.Shape();s.absarc(0,0,.55,-.1,1.5);s.quadraticCurveTo(.12,.2,.55,-.055);const o=ext(s,.008,mat('#4a4d55',.8,.4),-.55,0,0)});const w=sub(()=>{});w.add(h);h.position.x=.55;w.rotation.z=i/7*2*PI;w.position.z=1.08+i*.004;r.ap.push(h)}});
  P('mirror',0,()=>{r.mir=sub(()=>{const o=box(1,.03,.92,mat('#eef3f7',1,.03),0,0,.46);box(1.04,.03,.96,dark,0,-.025,.46)});r.mir.position.set(0,.36,-.3)});
  P('prism',0,()=>{box(.95,.03,.7,mat('#fff',0,.9,{opacity:.7}),0,.47,.0);ext([[.35,.52],[.38,.72],[.02,1.2],[-.3,.98],[-.35,.52]],.85,mat('#cfeaf7',.1,.04,{opacity:.45,edges:1}),0,0,-.02).rotation.y=-PI/2;box(.4,.24,.14,dark,0,.75,-.52)});
  P('shutter',0,()=>{for(const y of[-.5,.5])box(1.2,.1,.04,dark,0,y,-.4);for(const x of[-.6,.6])box(.1,1.1,.04,dark,x,0,-.4);r.c1=box(1.1,.9,.012,mat('#54575f',.6,.45),0,0,-.39);r.c2=box(1.1,.9,.012,mat('#6b5f57',.6,.45),0,0,-.41)});
  P('sensor',0,()=>{box(1.15,.95,.05,mat('#1c7a55',.1,.45),0,0,-.55);box(.95,.68,.03,{...mat('#fff',.5,.12),map:tex(256,184,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);['#3b2a7a','#1f6f8f','#3a9a5c','#7a3f8f'].forEach((q,i)=>g.addColorStop(i/3,q));c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#ffffff22';for(let i=0;i<w;i+=8){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.moveTo(0,i);c.lineTo(w,i);c.stroke()}})},0,0,-.51)});
  P('light',0,()=>{const y=glow('#fff04a',2.2);r.up=sub(()=>{tube([[0,0,2.3],[0,0,.06],[0,.62,.06],[0,.95,.1],[0,.75,-.35],[0,.75,-1.1]],.028,y)});r.st=sub(()=>{tube([[0,0,2.3],[0,0,1],[0,0,-.48]],.028,y)});r.bl=mesh(new T.SphereGeometry(.05,12,10),y,0,0,0);for(const o of cur.g.children)o.traverse(q=>q.castShadow=false)});
 },
 tick(t,r){const c=t%4.5,m=ease((c-2)/.35)-ease((c-3.6)/.35);r.mir.rotation.x=PI/4*(1-m);r.btn.position.y=.87-.04*(c>1.8&&c<2.3?1:0);const o=ease((c-2.5)/.25)-ease((c-3.95)/.1),q=ease((c-3.1)/.25)-ease((c-3.95)/.1);r.c1.position.y=-.86*o;r.c1.scale.y=1;r.c1.visible=o<.98;r.c2.position.y=.86*(1-q);r.c2.visible=q>.02;
  r.up.visible=m<.1;r.st.visible=m>.9;const k=t*.9%1;r.bl.position.set(0,0,2.3-2.2*k);r.ap.forEach(a=>a.rotation.z=-.12-.3*(.5+.5*sin(t*.8)))}}
];


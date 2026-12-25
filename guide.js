'use strict';
/* The picture guide: extra cards that explain what a drawing shows, placed straight after "The idea".
   see('topic-id',[title,text],[title,text,8],[title,text,(g,s)=>{ … }])
   A number moves the slider there when the card opens. A function draws its own picture for that card, with the slider hidden.
   They have no saved key, so adding, changing or removing them never touches progress. Text is 262 characters at most. */
const GUIDE={},see=(id,...cards)=>{GUIDE[id]=cards};
{
/* ---------- topics with their own step by step pictures ---------- */
const sky=c=>Rc(-g.X-2,-100,2*g.X+4,150,c);
see('glaciers',
["What you're looking at","A mountain cut down the middle, seen from the side. Brown is rock and pale blue is the glacier. The dark dots are stones stuck in the ice. Follow one: it rides downhill, left to right, and never goes back.",0],
["How snow turns to ice","Fresh snow is mostly air. Each year's snow lands on top of the last and presses down. The flakes get crushed into grains, the air is squeezed out, and after decades or longer what's left is solid blue ice.",(g,s)=>{const W=Math.min(g.X-6,92),A=['fresh snow','crushed grains','solid ice'],n=3,c=W*2/3;sky('#27506b');
 A.forEach((l,i)=>{const x=-W+c*(i+.5),r=c*.44,y=-34;X2.save();X2.beginPath();X2.arc(x,y,r,0,TAU);X2.clip();Ci(x,y,r,['#3b6f8f','#4d86a8','#8cc4ea'][i]);
  if(!i)for(let k=0;k<13;k++){const a=k*2.4,d=r*.92*Math.sqrt((k+.3)/13),q=x+d*Math.cos(a),w=y+d*Math.sin(a)+Math.sin(g.t+k);for(let m=0;m<3;m++){const b=m*Math.PI/3+k;Ln(q-4*Math.cos(b),w-4*Math.sin(b),q+4*Math.cos(b),w+4*Math.sin(b),'#fff',1.1)}}
  if(i==1)for(let k=0;k<24;k++){const a=k*2.4,d=r*Math.sqrt((k+.3)/24);Ci(x+d*Math.cos(a),y+d*Math.sin(a),r*.175,'#f2faff')}
  if(i==2){for(const[a,b,e,f]of[[-1,-.3,.1,-.05],[.1,-.05,1,-.5],[.1,-.05,-.1,1]])Ln(x+a*r,y+b*r,x+e*r,y+f*r,'#d9f0ff',1.1);for(let k=0;k<3;k++)Ci(x+(k-1)*r*.5,y+((k*5)%3-1)*r*.45,1.5,'#fff')}X2.restore();Ci(x,y,r,0,'#fff',1.6);Wr(l,x,8,9.5,c-3);if(i<2)Ar(x+c*.45,-34,x+c*.55,-34,'#ffd25e',2.4,6)});
 Tx('nearly all air',-W+c*.5,-78,8.5);Tx('almost no air',W-c*.5,-78,8.5);Wr('the weight of new snow on top does the squeezing',0,38,9.5,2*W);foot({},s,'three close-ups of the same snow, years apart')}],
["Solid ice that flows","Seen from above. Push a straight row of poles into a glacier, come back months later, and the row has bent. The whole river of ice has moved. The middle moves most, because the edges rub against the rock.",(g,s)=>{const W=g.X+2,u=Math.min(1,((g.t*.16)%1.35)),H=46;sky('#6b5a48');Rc(-W,-24-H,2*W,2*H,'#d9f0ff');for(let i=0;i<9;i++){const y=-24-H+8+i*9.6,v=1-((y+24)/H)**2,x=(((i*53+g.t*9*v)%(2*W))+2*W)%(2*W)-W;Ln(x,y,x+13,y,'#a9cde8',1.6)}
 const x0=-W*.62,p=range(9,i=>{const q=i/4-1;return[x0+u*W*1.05*(1-Math.abs(q)**2.4),-24+q*(H-3)]});Ln(x0,-24-H,x0,-24+H,'#8a93a5',1.4,[3,3]);Pl(p,'#b3261e',1.6);p.forEach(q=>Ci(...q,3.3,'#b3261e','#fff',1));Ar(W*.35,-24,W*.78,-24,'#17161f',2.4,7);Tx('downhill',W*.56,-33,8.5,'center','#17161f');Lab('rock wall',W-26,-24-H-9);Lab('rock wall',W-26,-24+H+9);Lab('where the poles started',x0+20,-24+H+9,x0,-24+H-3);foot({},s,u<.05?'day one: a straight row':'months later: the row has bent')}],
["Cold years","More snow lands at the top than melts at the bottom. The extra ice pushes the front edge further down the valley. People say the glacier is advancing.",-3],
["Warm years","The ice is still sliding down, but the bottom end melts away faster than new ice arrives. So the front edge ends up further uphill. That's a retreating glacier. It never slides backwards.",5]);

see('breaking-waves',
["What you're looking at","The sea cut open, seen from the side. Waves roll from left to right, towards the beach. The yellow dot is one bit of water. Watch it: it goes round clockwise and ends up back where it started.",35],
["One lap, slowly","As the top of a wave arrives, it carries the duck forward, towards the beach. As the dip arrives, it takes the duck back again. Up, forward, down, back. One wave, one lap, and the duck has hardly moved.",(g,s)=>{const W=g.X+2,L=150,t=g.t*26,A=17,cy=-22,ph=t/L*TAU,Y=x=>cy-A*Math.cos((x-t)/L*TAU);sky('#bfe6f5');const p=[];for(let q=-W-30;q<=W+30;q+=3){const a=(q-t)/L*TAU;p.push([q-A*Math.sin(a),cy-A*Math.cos(a)])}Pl([[-W-40,52],...p,[W+40,52]],0,0,1,'#2b86b8');Pl(p,'#fff',2);
 Ci(0,cy,A,0,'#17161f',1.2);const x=A*Math.sin(ph),y=cy-A*Math.cos(ph);for(const a of[-.78,.79,2.36,3.93]){const X=A*Math.cos(a),Z=A*Math.sin(a);Pl([[X-Math.sin(a)*3.4,cy+Z+Math.cos(a)*3.4],[X+Math.cos(a)*2.6,cy+Z+Math.sin(a)*2.6],[X-Math.cos(a)*2.6,cy+Z-Math.sin(a)*2.6]],0,0,1,'#17161f')}
 Eq(x,y-3,8,4.6,'#ffd25e','#17161f',1);Ci(x+6,y-10,4,'#ffd25e','#17161f',1);Pl([[x+9.5,y-11],[x+14,y-9.5],[x+9.5,y-8]],0,0,1,'#d9701a');Ci(x+7,y-11,.9,'#17161f');
 Ar(-W+8,-78,-W+48,-78,'#17161f',2.4,7);Tx('the wave goes this way',-W+8,-89,8.5,'left','#17161f');const q=((ph%TAU)+TAU)%TAU/TAU*4;foot({note:'the ring is the path the water takes'},s,['top of the wave: pushed forward','the wave moves on: dropping down','bottom of the dip: pulled back','the next wave arrives: lifted up'][Math.floor((q+.5)%4)])}],
["Like a crowd doing the wave","In a stadium wave, nobody runs around the ground. Each person stands up and sits down, and the wave travels along the row. Water does the same thing, except each bit goes in a circle.",(g,s)=>{const W=g.X-10,n=11,t=g.t*.34;Rc(-g.X,24,2*g.X,5,Q(.4));for(let i=0;i<n;i++){const x=mix(-W,W,i/(n-1)),d=((i/(n-1)-t*1.0)%1.3+1.3)%1.3,u=Math.exp(-(((d>.65?d-1.3:d)/.11)**2)),y=22,h=mix(30,52,u),c=i==5?g.a:'#fff';if(u>.35){Ln(x-3,y-h*.55,x-7,y-h*1.12,c,2.6);Ln(x+3,y-h*.55,x+7,y-h*1.12,c,2.6)}Man(x,y,h,c)}Ar(-W,-66,-W+44,-66,g.i,2.4,7);Tx('the wave goes this way',-W,-78,8.5,'left');foot({},s,'the person in yellow never leaves their seat')}],
["Why it falls over","Near the beach the bottom of the wave rubs on the sand and slows down. The top isn't touching anything, so it keeps its speed. The top gets ahead of the bottom, leans over, and falls.",(g,s)=>{const W=g.X+2,k=clamp((g.t*.2)%1.35),L=ez(k)**1.3,dx=k*22-16;sky('#bfe6f5');
 /* the same 12 points on a smooth hump and on a breaking wave, blended */
 const A=[[-70,12],[-50,9],[-32,-2],[-16,-15],[0,-21],[12,-18],[22,-11],[30,-4],[38,2],[46,7],[56,10],[70,12]],B=[[-70,12],[-46,6],[-24,-14],[-4,-36],[14,-43],[33,-36],[43,-14],[30,-27],[14,-22],[8,-5],[20,8],[62,12]],K=A.map((p,i)=>[mix(p[0],B[i][0],L)+dx,mix(p[1],B[i][1],L)]),C=[];
 for(let i=0;i<11;i++){const q=[K[Math.max(0,i-1)],K[i],K[i+1],K[Math.min(11,i+2)]];for(let j=0;j<8;j++){const t=j/8;C.push([0,1].map(e=>.5*(2*q[1][e]+(q[2][e]-q[0][e])*t+(2*q[0][e]-5*q[1][e]+4*q[2][e]-q[3][e])*t*t+(3*q[1][e]-q[0][e]-3*q[2][e]+q[3][e])*t**3)))}}
 Rc(-W,18,2*W,34,'#dcb878');Pl([[-W,20],[-W,12],...C,[W,12],[W,20]],0,0,1,'#2b86b8');Pl([[-W,12],...C,[W,12]],'#fff',2);const c=K[4],t=K[6];
 if(k>.7)for(let i=0;i<14;i++)Ci(t[0]-9+((i*7)%15),t[1]-9+((i*11)%17),(1+(i%3)*.6)*clamp((k-.7)*4),'#fff');
 Ar(c[0]-26,-66,c[0]+24,-66,'#17161f',3,8);Lab('top: still fast',c[0]-2,-82);Ar(dx-8,28,dx+10,28,'#17161f',3,7);Lab('bottom: slowed by the sand',dx+4,41);foot({},s,k<.35?'the wave reaches shallow water':k<.8?'the top is getting ahead':'over it goes')}],
["A gentle beach","The water gets shallow bit by bit, so the wave loses its speed slowly. The top crumbles down the front as soft white foam. These are the easy waves people learn to surf on.",8],
["A sudden reef","Here deep water turns shallow all at once. The bottom of the wave is stopped so quickly that the top is thrown right over it, making a hollow tube. Surfers love these, but the water is shallow over hard rock.",96]);
}

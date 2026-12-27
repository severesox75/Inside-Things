# Writing a topic

Copy this into one of the numbered files, such as `22-mixed.js`, or a new one. A new file needs a `<script>` tag in `index.html`, after the last numbered one.

```js
add('noise-cancelling','Noise-cancelling headphones',{tags:'machines music waves',lv:1,course:'pocket',
 hook:"They fight sound with more sound.",
 intro:"A tiny microphone hears the noise outside. A chip builds the exact opposite wave and plays it into your ear.",
 cards:[["Why voices still get through","A plane's drone repeats, so it's easy to copy in time. Speech changes too fast."],
        ["Started on a flight","Amar Bose sketched the idea in 1978 after a noisy trip home."]],
 use:"Luxury cars do this through their speakers to hush the road.",
 eq:["formula","what it means in words"],                       // needed if there is any maths, plus steps in maths-why.js
 quiz:[["How do they cancel noise?","By playing the opposite wave","By filling your ear with loud music","With thick lead walls","Push plus pull is nothing."],
       /* two more: question, RIGHT, wrong, wrong, why */],
 scene:scene.wave({ /* see scenes.md */ })});
```

| Field | Notes |
|---|---|
| id | Lower case with hyphens. **Permanent**, since progress is saved under it |
| `tags` | First word is the subject. The rest are for filters |
| `lv` | 1 start here, 2 going deeper, 3 mind-bending |
| `course` | Drops it into that course at the right level |
| `hook` | One line that makes you stop scrolling. 78 characters at most |
| `intro` | How it works, and what to do with the slider. About 215 characters |
| `cards` | At least two, about 190 characters each. The surprising bit, not a recap |
| `use` | Where you meet it in real life, or something to try |

Then add its search words to `KEYS` in `search.js`. Leave out words already in the title:

```js
"noise-cancelling":"headphones anc airpods bose sound antiphase",
```

## New subjects and courses
At the top of a numbered file:

```js
subject('id','Label',{f:['#bg1','#bg2','#bg3'],i:'#text',a:'#accent',b:'#second',c:'#third',p:'#buttons'});
course('id','Course name','One line about it.');
```
`f` backgrounds take turns. `i` has to read clearly on all of them, and so do `a`, `b` and `c`. A course needs at least three topics.

## What makes a good one
- The picture should **show the idea**, not decorate it. Moving the slider ought to teach something the text can't.
- Vary the scene types in a batch. Too many `flow` diagrams in a row feels like slides. Aim for about half drawn from scratch.
- Let people touch it: a tap that drops, snaps, picks or bets beats a tap that does nothing.
- Avoid repeats: search the existing ids first (`node context/check.js ids`).
- Wrong answers should be believable, and one should be a common misconception.

## A batch, start to finish
1. Pick topics, checking `node context/check.js ids` for repeats.
2. Look up anything you're not sure of.
3. Write the topics and their search words.
4. `node context/check.js`, fix what it says, and repeat until "All clear".
5. Look at every one in a phone-sized window, at both ends of the slider. Add `#topic-id` to the address to jump straight to it.

## Drawing your own
Use `scene:{ctl:[label,min,max,start,format],draw(g,s){ … }}`:

```js
scene:{ctl:['Speed',1,10,3,v=>fmt(v)],draw(g,s){
  const W=Math.min(g.X-8,90);
  s.x=((s.x??0)+g.v*8*g.dt)%(2*W);              // state lives in s
  if(g.tap)s.x=0;                                // g.tap is {x,y} for one frame
  Ln(-W,20,W,20,g.i,2);Ic('car',s.x-W,10,12,g.a);
  foot({note:'tap to start again'},s,g.v<5?'cruising':'too fast');
}}
```
| | |
|---|---|
| `g` | `X`,`Y` half sizes · `v` slider · `t` time · `dt` frame time · `tap` · `ch` slider just moved · `a b c i f` colours |
| Shapes | `Ln(x,y,x1,y1,colour,width,dash)` · `Ci(x,y,r,fill,stroke,width)` · `Rc(x,y,w,h,fill,stroke,width)` · `Eq` ellipse · `Pl(points,stroke,width,close,fill)` · `Ar` arrow · `Fn(f,a,b,colour,width,step)` · `Gear` · `Spr` spring |
| Text | `Tx(text,x,y,size,align,colour)` · `Wr(text,x,y,size,width,align,colour)` wraps · `Tw(text,size)` measures |
| Pieces | `Ic(icon,x,y,r,colour)` · `Man(x,y,height,colour)` · `Btn(label,x,y,width)` is true when tapped · `Dots(path,count,speed,colour)` · `Im` pixel picture |
| Maths | `clamp` `mix` `ez` `rnd` `gauss` `range` `fmt` `pretty` `TAU` `turn` (tiny 3D) |
| Easing | `near(s,'key',target,rate)` glides a value and remembers it in `s` |

`sim.js` and `scenes.js` are the source for all of these.

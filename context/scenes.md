# Scene types

All are in `scenes.js`. Every one also takes `say:(v,s)=>caption`, `note:'small print'` and `extra:(g,s)=>{}` to draw on top, unless noted. `ctl` is `[label, min, max, start, format]`.

| Scene | Good for | Main options |
|---|---|---|
| `flow` | Steps in order, or a cycle | `steps:[[icon,label,caption]]`, `ring:1` for a loop |
| `curve` | How one thing depends on another | `x:[lo,hi,start,label,fmt]`, `y:[lo,hi]`, `f:[[x=>y,label]]`, `mark:[[x,label]]`, `fill:1`, `ylab` |
| `bars` | Comparing sizes | `items:[[label, number or v=>number]]`, `max`, `fmt`, `log:lowest`. With no `ctl`, the slider reveals answers one by one so you guess first |
| `zoom` | Scale, tiny to huge | `items:[[label,metres]]`, smallest first |
| `layers` | Going down through something | `items:[[label,thickness,colour,caption]]` |
| `timeline` | History | `ev:[[year,label,icon,caption]]`, `fmt`. Years BC are negative |
| `gas` | Bouncing particles, crowds, mixing | `ctl`, `groups:[{n:v=>count,r,c,sp:v=>speed,down}]`, `wall:v=>gap`, `wide` |
| `crowd` | Shares out of 100 | `ctl`, `groups:[[label,v=>0..1]]`, `icon`, `n` |
| `stock` | A tank filling and draining: money, water, blood sugar | `ctl`, `in(v,level)`, `out(v,level)`, `start`, `max`, `labels:[in,out]`, `show:level=>text` |
| `guess` | A quick game: which is more? | `q`, `items:[[label,value,icon]]`, `fmt` |
| `versus` | Two things side by side | `ctl`, `a:[icon,label]`, `b:[icon,label]`, `rows:[[label,v=>0..1,v=>0..1]]` |
| `wave` | Sound, light, anything that ripples | `ctl`, `lines:[[label,(x,t,v)=>y]]`, x from -100 to 100 |
| `cells` | Grids that evolve: fire, patterns, spread | `ctl`, `n`, `m`, `init(x,y,v)`, `rule(grid,x,y,v,get)`, `color(value)=>[r,g,b]`, `rate`, `restart` |
| `body` | Something moving through a person | `stops:[[x,y,r,label,caption]]`, `path:false` for separate points. Head is y -78, chest -40, belly -8 |
| `quad` | Ideas on two axes | `x:[left,right]`, `y:[bottom,top]`, `items:[[label,x,y,caption]]`, -1 to 1 |
| `game` | Two-choice games such as prisoner's dilemma | `moves:[a,b]`, `pay:[[mine,theirs]×4]`, `foes:[[name,(k,mine,last)=>0 or 1]]`, `after(last,all)=>caption` |
| `seesaw` | Weighing one thing against another | `ctl`, `a:[icon,label,v=>weight,v=>distance]`, `b` the same |

## Icons for `Ic()` and scenes
`drop` `flame` `leaf` `sun` `person` `house` `factory` `coin` `bottle` `tree` `cloud` `bolt` `book` `phone` `car` `boat` `plane` `egg` `bread` `fish` `germ` `heart` `moon` `star` `rock` `jar` `pan` `glass` `clock` `meat` `letter` `bank` `shop` `grain` `mouth` `speech` `cup` `truck` `globe`

An unknown icon name is drawn as text, so a two-letter label works as an icon too.

## Subject colours
a, b and c change with the subject. "Dark" means dark background, white text.

| Subject | Background | a | b | c |
|---|---|---|---|---|
| quantum | dark | yellow `#ffd84a` | light pink `#ff86b5` | light teal `#7fe3ff` |
| relativity | dark | yellow `#ffd166` | light red `#ff9b85` | light teal `#9ff0e0` |
| space | dark | yellow `#ffcf5c` | light red `#ff8a70` | light blue `#8fc7ff` |
| physics | light | blue `#1a3fb0` | red `#a3122f` | dark teal `#0a5f4d` |
| maths | light | red `#c4211a` | blue `#1b45b8` | dark green `#0a6b4b` |
| psychology | light | dark pink `#8a1148` | blue `#2a2f9e` | dark teal `#0b5f52` |
| earth | dark | yellow `#ffd25e` | light orange `#ffab7a` | light blue `#a8e6ff` |
| ai | light | pink `#c2185b` | blue `#2b3fd0` | dark teal `#00695c` |
| machines | light | red `#b92c14` | blue `#1d4a9e` | dark teal `#0c6650` |
| chemistry | light | red `#b3122d` | blue `#1d3fb0` | dark green `#0c5f4a` |
| biology | dark | yellow `#ffd25e` | light red `#ff9db0` | light teal `#8fe0d0` |
| computing | dark | yellow `#ffd84a` | light red `#ff9a9a` | light green `#8ff0c8` |
| food | light | red `#b3261e` | blue `#1f4f9e` | dark green `#0b5f3c` |
| money | dark | yellow `#ffd84a` | light red `#ff9f8a` | light teal `#9fe8ff` |
| words | dark | yellow `#ffd166` | light red `#ff9f9f` | light green `#a9f0d1` |
| economics | light | red `#9c1f2e` | dark blue `#1c4a7d` | dark green `#14603f` |
| business | dark | yellow `#ffc857` | light blue `#7fd1ff` | light green `#8ff0b5` |
| ideas | light | dark pink `#7a2352` | blue `#2a4d8f` | dark green `#1d6b4a` |
| philosophy | dark | yellow `#ffcf5c` | light blue `#8fd3ff` | light red `#ff9db0` |
| scihist | light | red `#a62f1a` | dark blue `#1f4f7a` | dark green `#2f6b35` |
| debate | dark | yellow `#ffd24d` | light red `#ff9a86` | light teal `#86e0d0` |
| people | dark | yellow `#ffd05e` | light blue `#8fd0ff` | light green `#9ff0b8` |
| world | dark | orange `#ffb52e` | red `#ff6b5e` | light green `#8fe3c8` |


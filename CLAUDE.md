# Inside things: guide for Claude

A swipeable feed of interactive topics meant to replace doomscrolling. This folder **is the finished app**: plain HTML, CSS and JavaScript, no framework, nothing to install or build. It's connected to https://github.com/severesox75/Inside-Things, and GitHub Pages serves the main branch, so **a push to main goes live**.

More detail, read when needed:
- `context/writing-topics.md` before adding or editing topics
- `context/scenes.md` for ready-made scene types, icons and subject colours
- `context/history.md` for why things are the way they are, and ideas for next

## Where things stand (24 December 2026)
- In December 2026 every topic with a drawing got a "What you're looking at" card, and many labels were fixed. Country pages and 3D models were left as they were.
- On 27 December 2026, 316 topics got "Working it out" cards. The 15 left without are rules or labels with nothing to derive, such as how soap works.
- All features below work and passed testing in phone-sized Chrome.
- **First job:** https://severesox75.github.io/Inside-Things/ was giving a 404. Pages most likely needs switching on: repo Settings → Pages → Branch: main, folder / (root) → Save. Check whether it loads now.
- Next, the owner adds that `github.io` link to the iPhone Home Screen from Safari (not the `github.com` one, which asks for a login).
- It has **never been tested on a real iPhone or in Safari**. Treat reports from there as real bugs.

Update this section when it changes.

## What the owner wants
- To use it on an **iPhone, from the Home Screen**. Phone first, always.
- A full "intelligent doom scroller": wide-ranging, easy to hard, with courses and a feed that adapts to what's been finished. Also to learn **every capital city**.
- **Long, independent runs** that add as many topics as possible. Choose sensible defaults and keep going rather than asking lots of questions.
- Short, plain replies.

## After every change
1. `node context/check.js`. It checks every topic, then gives `sw.js` a new version. **Skip this and installed phones keep showing the old app.**
2. Look at it: `python3 -m http.server 8000`, then a private window about 390 wide. The offline copy can show you old files, so use a new private window each time or tick "Bypass for network" in DevTools.
3. **Look at every new drawing**, at both ends of its slider. Text on top of text and things running off the edge don't fail the check.
4. Commit when asked. **Push only when the owner says to put it live.** Phones pick up a new version the second time the app is opened.

## Which file does what
| File | What's in it |
|---|---|
| `01-food.js` to `29-paradoxes.js` | 591 topics in the short `add(...)` format. **New topics go in files like these** |
| `quantum`, `relativity`, `space`, `physics`, `maths`, `chemistry`, `biology`, `computing`, `psychology`, `earth`, `ai`, `everyday` `.js` | Older topics, in the longer `K(...)` format |
| `machines`, `space3d`, `bio3d`, `everyday3d` `.js` | 3D models |
| `sim.js` | Drawing kit and most subject colours |
| `scenes.js` | Ready-made scene types, icons, and `add`, `subject`, `course` |
| `guide.js`, `guide-text.js` | The "What you're looking at" card for every topic with a drawing, plus extra picture cards. `guide-text.js` holds the words |
| `maths-why.js` | "Working it out": step by step cards that show where each equation comes from |
| `courses.js` | Older courses. Newer ones are declared at the top of a topic file |
| `geo.js` | Borders and every country's facts. One huge line, so use exact find and replace |
| `world.js` | Country pages, the globe and country quizzes |
| `capitals.js` | The World page: globe, and the capitals and flags trainers |
| `flags.js` | How to remember each flag, its colours in words, and which flags look alike |
| `train.js` | The Train button: a menu of self-improvement tools (`TOOLS`): reaction time, number and pattern memory, mental maths, speed reading |
| `search.js` | `KEYS` (search words for each topic), then the search engine, synonyms and typo handling |
| `app.js` | The feed, cards, quizzes, courses, Profile page, search screen, 3D engine and drawing loop |
| `index.html` | Page layout, dialogs, most of the CSS, and the order scripts load in |
| `shell.js`, `app.css` | Phone layer: bottom bar, switching between pages, settings, install message, folded-away text |
| `sw.js` | Offline copy. `context/check.js` updates it. Don't edit it by hand |
| `three.min.js`, `*.woff2`, `flags.webp`, `flags-big-*.webp`, `icon-*.png` | Library, fonts, pictures. Leave alone |

## How it fits together
- Every file is a **classic script sharing one global scope**, loaded in the order in `index.html`: `shell`, `three`, 3D and older topics, `scenes`, `geo`, `world`, `flags`, numbered files, `guide`, `guide-text`, `maths-why`, `courses`, `search`, `app`, `capitals`, `train`. A new top-level `const` can clash with another file, so wrap private code in `{ }`.
- `machines` holds the 3D items and `topics` everything else. `tags[0]` is the subject and sets the colours.
- `ctl` is the slider: `[label, min, max, start, format]`. `draw(g, s)` runs every frame. `s` is the topic's own state and is **wiped when it scrolls away**, so create things in it lazily (`s.x ??= …`).
- A topic's HTML is only built when the feed needs it, and far-off canvases are freed. Keep it that way: 1,000 at once would kill a phone.
- The feed (`choose` in `app.js`) scores every topic on level, what you've just finished, what you skip or like, review timing and variety. The same subject never comes twice in a row.
- "More like this" and "Less like this" are on each topic's last card and cancel each other out (`mind.more`, `mind.less`). More lifts the subject and pulls in topics sharing its subject or tags (`alike`), labelled "More like X", never two in a row, fading over 30 days.
- On a quiz's score screen, swiping up (or scrolling) closes it (`onward`): a topic's quiz goes to the next topic, any other back to the feed. An unfinished quiz never closes that way.
- Guide cards sit straight after "The idea". They have no saved key, so they never change progress. `look(id, text, [title, text, go]...)`: `go` is a slider value the slider glides to, or a `(g,s)=>{}` picture just for that card. The check covers their length and slider values.
- "Working it out" cards follow "The maths" (or come before "In practice" if there's no `eq`). They have no saved key either. `why(id, "equation :: plain words", ...)`: one small step per card, ending with a real number where it helps.
- "Done" means 60% of cards read, 2 of 3 quiz questions right, or "I know this".
- Bottom bar: Feed, Courses, World, Train, Profile. Every one keeps the bar and the search bar, which the owner asked for (only a running quiz or Train test covers them). The last four are dialogs that `shell.js` turns into pages over the feed, one at a time, with the bar still showing (`PG`). `__feed()` closes them. Anything that opens a topic must go through `open` or `setFeed`, which call it. Saved and Settings are pages inside Profile. Search is one bar (`#all`) in its own row at the very top, above all of them. The owner doesn't want number badges on the bottom bar. Saved, Quiz, My level, stats, training scores and Settings are in Profile.
- Save and ? buttons on each topic are stored in `inside-things-marks` as `{save:{id:time},ask:{id:time}}`. Saved, in Profile, lists both. The owner may later connect an API to ask follow-up questions about the ? ones.
- Capitals: 5 right in a row means mastered. A right answer only counts if 3 other questions came in between (or it's due), and never in that country's own quiz, where it was just read. A miss goes back to 0. The record is `log` in `inside-things-caps`: right in a row, times right and wrong.
- Finishing a country in the feed counts its capital as learnt. Learnt ones are slipped into "Learn 5 new ones" (6), country quizzes (2) and the mixed quiz (2 of its 10). `capitals.js` picks them through `window.__caps`.
- Flags use the same trainer and rules as capitals, switched at the top of the World page (`S.deck`). Their record is separate, in `inside-things-flags`. Each country page has a flag card after its capital, and its quiz asks its flag before the last question (`own`). Seeing the card or answering counts the flag as learnt. Neither changes the saved card keys or the best score, which stays out of 3. Once some are learnt, one of the two earlier questions in country and mixed quizzes is a flag.
- **A flag question must never depend on telling colours apart.** Flags that share a layout letter in `flags.js` (Ireland and Ivory Coast, Chad and Romania) are never offered against each other, and their colours are written in words under the picture.
- Train: records are in `inside-things-train`, one list per tool, and the shapes are at the top of `train.js`. Only finished sessions are saved, and that happens the moment the last tap or answer lands (`save`), never on the results screen: closing before it once lost a great run. Reaction taps before the light or over 2 seconds are redone. Under 100 ms (`FAST`), the player chooses to count it or redo it, and counted ones are labelled in the results and history. Speed reading uses level 1 and 2 topics whose answers are in their own text, and only counts with 3 of 4 right. New tools are an entry in `TOOLS`, which gives them scores, a chart and history.
- Train sessions can carry tags (`TAGS`, saved as `g`). No tag means regular. Pages open on Everything, and a new score is compared with recent regular ones. Guest scores stay in memory and are never saved. The rest of the app reads Train through `window.__train` (`open`, `scores`, `stats`).
- Never let colour alone carry meaning. Pair it with a tick, cross, words or a big difference in brightness.
- Reviews fall due after 10 minutes, then 1, 2, 3, 5, 7, 21 and 60 days, so mastered ones still get checked.
- `flags.webp` is one picture, 15 flags a row, in country name order. Adding or renaming a country shifts them all. `flags-big-0` to `13` are the same flags at 320 by 240, 15 to a sheet, laid out as described in `flags.js`. If a flag changes, update both.

## Adding topics
1. Add to a numbered file, or make `30-name.js` and put its `<script>` tag in `index.html` after the last numbered one.
2. Add a `look("topic-id", ...)` line to `guide-text.js`. Name every part and colour, say which way things move, and say what to watch for. The owner found drawings without this confusing.
3. Add search words to `KEYS` in `search.js`: `"topic-id":"words people would type",`
4. If it has any maths, give it a real equation in `eq` and add a `why("topic-id", ...)` line to `maths-why.js`. The owner wants to see the equation and why it's true, not just "about 1.4 times" (that was √2). Work every number through.
5. Run the check, then look at each one.

`node context/check.js ids` lists every topic, so you can avoid repeats.

## Never change
- **Topic ids or the saved-progress keys** (`inside-things-seen`, `-quiz`, `-mind`, `-app`, `-caps`, `-find`, `-marks`, `-train`, `-flags` in localStorage). Progress would be lost. The check compares against `context/ids.txt`.
- The order of cards or quiz questions in an existing topic, for the same reason.
- The rule that nothing loads from another site. It has to work with no signal.

## Drawing rules
- Units, not pixels: the shorter half of the stage is about 103. x runs from `-g.X` to `g.X`, y points **down**. Use `W = Math.min(g.X - 8, 90)` for width.
- Keep drawings between y −96 and 48. `foot()` puts the caption at y 72 and a small note at y 92. Keep notes under about 60 characters.
- `Tb()` is `Tx()` for a label that lines may cross: drawn last, outlined, and kept inside the edges. `Lab()` is a label on a white box with an optional pointer.
- Text never shrinks below 13 real pixels, so measure with `Tw()` and wrap with `Wr()`.
- Move things with `g.dt` or `g.t`, never a fixed step per frame.
- `g.a`, `g.b`, `g.c` are accents, `g.i` ink, `g.f` background. **They differ by subject**, so check the table in `context/scenes.md` before a caption says "red".

## Writing rules
- Plain English, Australian spelling, like a clever friend talking. Swap jargon for everyday words, or explain it.
- **No em dashes, en dashes or emoji.**
- Hook up to 78 characters, intro about 215, cards about 190. Longer overflows on a small phone.
- Quiz: `[question, right, wrong, wrong, why]`. The right answer goes first and is shuffled on screen. It should be the longest about a third of the time.
- Facts must be true. **Look up anything recent, surprising or numerical.** Say when something is disputed, a legend or a rough figure, and label made-up data.
- Politics, religion and borders: neutral and factual, with no current leaders' names. Explain health topics, don't give advice.

## Known gaps
- Most likely iPhone trouble spots: the keyboard covering search results, the notch and home bar, and dragging the globe.
- Most history, philosophy and science text came from an AI's own knowledge, with only shaky or recent facts looked up. Expect the odd mistake.
- Flags were checked in December 2026: every picture and tip against the World Factbook's flag descriptions, and about 50 of the more surprising claims and recent changes against other pages. North Korea's new shape and thicker white lines (2026) and Honduras's return to dark blue (January 2026) are in. The North Korean lines are drawn from news reports, as no full official drawing was found. All flags are drawn 4 by 3, though real ones vary. Afghanistan shows the one the UN flies.
- Country facts date from December 2026. Capitals that differ from other lists on purpose: Equatorial Guinea is Ciudad de la Paz (changed January 2026), Sri Lanka is Sri Jayawardenepura Kotte, Eswatini is Mbabane.
- Progress has no backup. Clearing Safari's data loses it.

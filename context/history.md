# How it got here

Built in one long chat with Claude, December 2026.

1. **The idea.** A cutaway book that shows the insides of things, but digital, with 3D models, to read instead of doomscrolling. First version: 8 machines you could spin and pull apart.
2. **Physics, maths, quantum, space.** Simulations as well as 3D, plus levels, tags and quizzes.
3. **Chemistry and biology**, from basic to intermediate.
4. **Courses and the smart feed.** Psychology, Earth, AI and everyday things. The feed started picking topics from what's been finished.
5. **Phone app.** An installable web app was chosen over an App Store one: free, no review, works offline. Starting with empty progress was fine.
6. **The short topic format.** Ready-made scenes, a one-line format and a single check command, so hundreds could be added at a time. Then everyday machines, the body, economics, business, ideologies, food, words and more, up to 755.
7. **Countries, capitals trainer, philosophy and science history.** 1,034 topics.
8. **Search**, and a full test of the app, which found and fixed four bugs.
9. **Planets, big questions, old businesses, people and paradoxes.** 98 topics, each looked up before writing, then the surprising claims double-checked. Conversation starters are ideas people can argue about, not trivia, because the owner asked for that. 1,132 topics.

## Decisions worth keeping
- **No framework or build chain.** Files load as they are, so nothing rots and it opens from a folder.
- **2D canvas for most topics, 3D for real objects.** Canvas is light enough for a phone to run all day.
- **Quizzes are optional.** It's for fun first.
- **Big picture by default on the phone.** The text is folded away behind "How it works".
- **Look at everything.** Every changed topic gets drawn and looked at, since most problems are visual.

## Where the country data comes from
- Borders: Natural Earth 1:10m, simplified, with more detail kept for small countries.
- Population and income: World Bank, up to 2025. Income is left out where the newest figure is before 2022.
- Flag pictures: flag-icons 7.9 (MIT licence, copyright 2013 Panayiotis Lipiridis), with North Korea's redrawn for its 2026 change.
- Country text: written for this app, with recent events looked up in December 2026.
- Choices made: Crimea is drawn with Ukraine, Western Sahara on its own, Somaliland with Somalia, Northern Cyprus with Cyprus. The text says where something is disputed.
- In `geo.js`, each row of `LANDS` runs: code, name, capital, capital's longitude and latitude, view centre longitude and latitude, size, region, subregion, population, area in km², income per person in US$, languages, currency, neighbours, level, hook, history, worth knowing, trick for remembering the capital.

## The other copy
The same website, without the phone layer, is a private Claude artifact called "Inside things" on claude.ai. Its progress is separate from the phone app's.

## Where it could go next
Suggestions only, nothing's been decided:
- Fix whatever turns up on a real iPhone
- A way to back up and restore progress
- Currencies or city-finding modes on the globe
- A daily streak or "five a day" goal
- More topics
- A second read of the history and philosophy text for mistakes

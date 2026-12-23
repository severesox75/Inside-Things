# Inside things

An "intelligent doom scroller". You swipe through full-screen topics, and each one is a live simulation, a 3D model you can pull apart, or a map to play with, plus a few short cards and an optional quiz. The feed learns what you know and picks what comes next.

**Open the app:** https://severesox75.github.io/Inside-Things/

- **1,034 topics** in 21 subjects, and **105 courses** from easiest to hardest
- **197 country packets** with maps, flags, history and stats, and a **capitals trainer** that brings back the ones you miss
- **Search** that copes with typos and nicknames
- Installs on a phone, runs full screen and works with no signal
- No accounts, no server, no tracking. Progress stays on your device

## Put it on an iPhone
Open the link above in **Safari**, tap Share, then **Add to Home Screen**. Open it once while you're online, and it works offline after that.

## Run it on a computer
```
python3 -m http.server 8000
```
Then open http://localhost:8000. There's nothing to install or build.

## Change something
Edit the files, then run this before you commit (it needs [Node](https://nodejs.org)):
```
node context/check.js
```
It checks every topic and tells installed phones there's a new version. `CLAUDE.md` and the `context` folder explain how it all works.

## Credits
Borders: Natural Earth (public domain), simplified. Population and income: World Bank. Flags: flag-icons. 3D: three.js. Type: Barlow (SIL Open Font License).
Some borders, capitals and claims to statehood are disputed. The app has the 193 UN members plus Vatican City, Palestine, Kosovo and Taiwan.

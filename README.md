# Citation Globe

A Wii-Weather-style spinning globe where every glowing dot is somebody else's research or invention that inspired you.
Drag to spin, scroll/pinch to zoom, click a glowing dot (or a highlighted country) to open its info panel, or use **Fly to…** to jump straight to an entry.

Plain static site: no build step, no npm install, no server code.

## Run it locally

Browsers block textures loaded from `file://`, so use any tiny local server:

```bash
cd citation-globe
python3 -m http.server 8000      # then open http://localhost:8000
```

(Node alternative: `npx serve .`)

## Add an entry

Open **`data/citations.js`**, copy one of the objects in the `CITATIONS` list, paste it below, and edit:

```js
{
  id: "turing-morphogenesis",          // unique slug (also the deep link: index.html#turing-morphogenesis)
  title: "The Chemical Basis of Morphogenesis",
  creator: "Alan Turing",
  year: 1952,                           // number, or text like "c. 550 BC"
  country: "United Kingdom",            // see "Country names" below
  lat: 53.4808, lon: -2.2426,           // where the glowing dot sits (west/south are negative)
  place: "Manchester",                  // label next to the dot
  description: "One friendly sentence about why it matters.",
  links: [ { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/..." } ],
  tags: ["math", "biology"],
  example: false                        // true shows an "Example entry" badge; delete the starter examples when you're ready
}
```

Save and refresh. Several entries in the same country share one panel; several at the same place share one dot.
Page text and settings are in `CITATION_GLOBE_CONFIG` at the top of the same file; the rotating multilingual "Thank you" banner and per-country greetings live in `data/greetings.js`.

### Country names
`country` has to match the map's country names (Natural Earth names), e.g. `Austria`, `Russia`, `India`, `France`,
`United States of America`, `United Kingdom`, `Czechia`, `Dem. Rep. Congo`, `Bosnia and Herz.`.
Common aliases like `USA`, `UK`, `Czech Republic`, `Turkey` also work. If a name isn't recognised the browser console prints a warning
(the dot still appears, but the country won't be clickable). The full list is in `data/countries.js` (search for `"name":`).

## Host it (free)

**GitHub Pages:** push this folder to a repo → *Settings → Pages → Deploy from a branch → `main` / root*. Done: `https://<you>.github.io/<repo>/`.
(A `.nojekyll` file is included.) Netlify / Cloudflare Pages / any static host works the same: just upload the folder.

## Let others fork it

Under the banner there is a **Fork this globe** button (and a shareable deep link:
`index.html#fork`). It opens a three-step copy-paste kit so a visitor — or their AI —
can spin up their own globe without reading any code:

1. **Copy the prompt** → paste it into ChatGPT, Claude, Gemini, Cursor, or any agent.
   It interviews them for 8–15 inspirations, then writes `data/citations.js` (and
   explains how to publish: GitHub Pages, or drag the ZIP onto Netlify Drop).
2. **Copy / download `citations.js`** → a blank data file with the comments and one
   example entry, for humans who would rather fill it in themselves.
3. **Fork on GitHub / Download ZIP** → the code itself.

The prompt, the blank file and the repo links are all in **`data/fork-kit.js`** — edit
that one file to change the wording, and the button, downloads and the machine-readable
copy embedded in the page all follow. A page that a script or agent reads also gets the
kit as JSON in `<script type="application/json" id="citation-globe-fork-kit">`, plus
`window.citationGlobe.fork.getPrompt()`.

To check the whole flow in headless Chrome (open, copy, downloads, `#fork` link, mobile
sheet): `node tools/check-fork.mjs http://127.0.0.1:8000/` while the local server runs
(set `CHROME_PATH` if Chrome is somewhere unusual).

## Everyday Earth

Next to **Fork this globe** is **Everyday Earth** — a guided tour of eight everyday
systems that only work because countries and people cooperate: the North Atlantic air
traffic handoff at 30°W, ICAO's shared standards, weather satellites, the polio
vaccination last mile, the International Space Station, the Svalbard seed vault, the
postal union, and the measurement treaty behind the SI.

Opening it draws animated great-circle arcs on the globe and walks through a card for
each stop, with a short story and a thank-you to the people who keep it running,
finishing on **“Thank you, night shift.”** The camera flies to each stop, a gold beacon
marks the place, and the drawer, credits and sound controls fade back so the globe has
room. `Esc`, the close button, or **Back to the globe** ends the tour; clicking a
country or dot hands control back to the normal info panel.

Deep links: `index.html#everyday` (cover) and `index.html#everyday/<stop>` — for example
`#everyday/atc`, `#everyday/weather`, `#everyday/seeds`. Stops, arcs, camera views and
all copy live in **`data/everyday.js`**; `js/everyday.js` is the player. Keyboard:
← / → walk the tour, Esc closes it.

`node tools/check-everyday.mjs http://127.0.0.1:8000/` verifies the whole tour headlessly
(arcs, all eight stops, deep link, country/fork handoff, mobile sheet).

## What's inside

```
index.html            page shell
css/style.css         Wii-style UI (fonts, panel, banner, markers)
js/app.js             globe, interaction, panel, search, sound controls
js/audio.js           generated night music, swoosh and chimes (Web Audio, no files)
js/fork.js            the "Fork this globe" panel (copy, download, #fork link)
js/everyday.js        the Everyday Earth tour (arcs, beacon, cards)
data/citations.js     <-- YOUR DATA (and page text)
data/everyday.js      the eight Everyday Earth stops, arcs and tour copy
data/fork-kit.js      the copy-paste fork prompt + blank data file
data/greetings.js     multilingual "Thank you" cycle & per-country national greetings
data/countries.js     country borders (generated; rarely edited)
assets/earth-day.webp       8K natural earth texture (NASA Blue Marble via Solar System Scope, CC BY 4.0)
assets/earth-night.webp     8K city lights texture (NASA Black Marble via Solar System Scope, CC BY 4.0)
assets/earth-clouds.webp    4K cloud layer alpha map (Solar System Scope, CC BY 4.0)
assets/earth-normal.webp    4K terrain normal map (Solar System Scope, CC BY 4.0)
assets/earth-specular.webp  4K ocean specular mask (Solar System Scope, CC BY 4.0)
assets/fonts/         Nunito (rounded sans, SIL OFL)
vendor/               globe.gl 2.46.2 (bundles three.js r187), licences
tools/                generators for textures + borders, and the check-fork / check-everyday scripts
```

### Night music & sound effects

Everything you hear is **generated live in the browser with the Web Audio API**: no audio files, no samples, nothing copied from any game.

- **Night music**: a slow, warm pad in D major (detuned sine/triangle voices through a low-pass filter and a long generated reverb), occasional soft pentatonic bell chimes, and a faint filtered-noise "night air".
- **Swoosh**: filtered noise that follows how fast you spin the globe. Faster spins are a little louder and brighter, and it fades out with the globe's inertia. It is smoothed and capped so it stays gentle.
- **Chimes**: soft bell sounds when a panel opens/closes or you fly to a place.
- **Controls**: the speaker button (bottom-right) turns music + effects on/off. When on, the small sliders button next to it opens a panel with separate **Night music** and **Swoosh & chimes** switches and a **Volume** slider (default is low).
- **Off by default.** Browsers block autoplay, so audio only starts after you click the speaker. Your choices are remembered in `localStorage` (`citationGlobe.audio.v1`); if you left it on, it resumes at your first tap or key press on the next visit.
- To change the mood, edit `CHORDS`, `PENTA` and the levels at the top of `js/audio.js`.
Auto-rotation pauses while you interact or a panel is open and respects `prefers-reduced-motion`.

## Credits & licences

- Imagery: NASA Blue Marble & Black Marble via [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0).
- Country borders: Natural Earth (public domain) via world-atlas 2.0.2 (ISC).
- globe.gl & three-globe by Vasco Asturiano (MIT); three.js (MIT) — licences in `vendor/`.
- Font: Nunito (SIL Open Font License 1.1).
- **Inspired by Nintendo's Wii Forecast Channel** (Kyoto, Japan, December 2006). Thank you, Nintendo & Japan. It is credited on the globe (Japan → "Forecast Channel (Wii) globe") and in the footer. This is an independent fan tribute: no Nintendo assets or audio are used, and it is not affiliated with Nintendo.

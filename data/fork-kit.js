/* ============================================================
   FORK KIT — everything behind the "Fork this globe" button.

   Copy-paste assets live here so the button, the downloadable
   files and any agent reading the page all get identical text.
   Edit the prompt below and the page updates everywhere.
   ============================================================ */

(function () {
  'use strict';

  var REPO = 'https://github.com/nextdayTre/ThankYou';
  var LIVE = 'https://nextdaytre.github.io/ThankYou/';

  var STARTER = `/* ============================================================
   CITATION GLOBE — your data lives here.
   Replace the entry below with the people and ideas that inspired you.
   Save, refresh the page. That's it!

   Each entry in CITATIONS is one inspiration.
     id          unique short slug, e.g. "ada-lovelace-notes"
     title       name of the work / invention
     creator     who made it
     year        number (1843) or text ("c. 1550 BC")
     country     must match a country name on the map (README: "Country names")
     lat, lon    where the marker sits (decimal degrees; west/south are negative)
     place       the label shown next to the glowing dot
     description one friendly sentence
     links       [{ label, url }, ...]  https:// only
     tags        ["computing", "writing", ...]  (searchable)
     example     true = placeholder entry (shows an "Example" badge);
                 delete the field for your real ones.
   ============================================================ */

window.CITATION_GLOBE_CONFIG = {
  pageTitle: "Citation Globe — the people who inspired me",
  intro: "Spin the globe, find a glowing dot, and meet someone who inspired me.",
  bannerCycleMs: 4800,
  showExampleBadges: true
};

window.CITATIONS = [
  {
    id: "ada-lovelace-notes",
    title: "Notes on the Analytical Engine",
    creator: "Ada Lovelace",
    year: 1843,
    country: "United Kingdom",
    lat: 51.5074, lon: -0.1278,
    place: "London",
    description:
      "Her notes on Babbage's Analytical Engine contain the first published algorithm intended for a machine — and the leap of imagining that a computer could compose music, not just crunch numbers.",
    links: [
      { label: "Wikipedia: Ada Lovelace", url: "https://en.wikipedia.org/wiki/Ada_Lovelace" }
    ],
    tags: ["computing", "writing", "history"],
    example: true
  }
];
`;

  var PROMPT = `I want to build my own version of Citation Globe: a spinning globe where every glowing dot is a person, idea, or invention by someone else that inspired me.

The public version is here:
- Live: ${LIVE}
- Source: ${REPO} (GPL-3.0)

It is a plain static site: no build step, no npm install, no server. The globe, the generated night music and the Wii-weather look are already done. Almost everything that makes it "mine" lives in one file: data/citations.js.

Please help me create my own copy, filled with my inspirations.

## 1. Interview me first — don't invent anything

Ask me for 8–15 inspirations (a handful is fine to start; we can add more later). For each one I'll try to give you:
- what it is called
- who made it (a person, or a group)
- roughly when (a year, or text like "c. 1550 BC")
- the city and country where the work was made — the work, not the person's birthplace (this is where the dot goes)
- one or two warm sentences about why it matters to me
- one or two links (Wikipedia is perfect)

Ask follow-up questions for anything missing or vague. If I don't know a city's exact coordinates, look them up and read the latitude and longitude back to me to confirm. Never invent a person, a work, a date, a link or a fact: if you cannot source it, leave it out or ask. Small sourced details are fine, but tell me which ones you added. Each dot is someone else's work that inspired me; that honesty is the whole point.

Also ask me for:
- a page title and a one-line intro, in my own voice
- whether I want to keep the multilingual "Thank you" banner as it is (it cycles "thank you" in many languages and greets each country in its own language)

## 2. Then write exactly one file

data/citations.js sets two globals; nothing else needs to change:

window.CITATION_GLOBE_CONFIG = {
  pageTitle: "…",
  intro: "…",
  bannerCycleMs: 4800,
  showExampleBadges: true
};

window.CITATIONS = [ /* one object per inspiration */ ];

Each entry looks like this:

{
  id: "ada-lovelace-notes",            // unique, lowercase, dashes; also the share link #ada-lovelace-notes
  title: "Notes on the Analytical Engine",
  creator: "Ada Lovelace",
  year: 1843,                           // a number, or text like "c. 1550 BC"
  country: "United Kingdom",            // must match a country the map knows (see below)
  lat: 51.5074, lon: -0.1278,           // decimal degrees; west and south are negative
  place: "London",                      // label shown next to the dot
  description: "One or two friendly sentences about why it matters.",
  links: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ada_Lovelace" }],
  tags: ["computing", "writing"],       // searchable
  example: false                        // true only for a placeholder entry
}

Rules that matter:
- country must be a Natural Earth name the map uses: "United States of America", "United Kingdom", "Czechia", "Russia", "India", "Dem. Rep. Congo", "Bosnia and Herz." … The full list is in data/countries.js (search for "name":). Common aliases (USA, UK, Turkey) also work. A wrong name still draws the dot, but that country won't open.
- Several entries in one country share one panel; entries with the same lat/lon/place share one dot.
- id must be unique and URL-safe. links must be https:// URLs.
- tags are search keywords, not claims. If I don't give any, suggest 2–4 and tell me you picked them.
- descriptions stay close to what I told you: one or two sentences, my voice, no padding with biography.
- Keep it valid JavaScript, and keep the comment block at the top of the file.
- Replace all of the author's existing entries with mine. If the globe needs a placeholder while we work, mark one entry example: true and remove it at the end — never leave the author's inspirations in place.

Do not change js/app.js, css/style.css, index.html, vendor/ or the images. The globe, sound and UI are done; if something there really must change, ask me first.

Keep LICENSE (GPL-3.0) and the credits in index.html: NASA / Solar System Scope imagery, Natural Earth borders, globe.gl & three.js, the Nunito font, and the thank-you to Nintendo's Wii Forecast Channel. My fork stays open source too.

## 3. Give it back to me in the right form

If you can edit files (a checked-out repo, Cursor, Claude Code, a code sandbox): read the existing data/citations.js and README.md first, copy their style, replace data/citations.js, and tell me exactly what changed.

If you can only chat: give me the complete new data/citations.js in a single code block, ready to paste over the old one.

## 4. Tell me how to put it online

Pick whichever fits me and give exact steps:
- GitHub: fork ${REPO}, edit data/citations.js in the browser, commit, then Settings → Pages → Deploy from a branch → main / (root). My site: https://<my-username>.github.io/ThankYou/
- No GitHub: download ${REPO}/archive/refs/heads/main.zip, replace data/citations.js, then drag the folder onto https://app.netlify.com/drop

To check it locally: run "python3 -m http.server 8000" (or "python" on Windows) inside the folder and open http://localhost:8000 (opening index.html from disk blocks the textures).

Start by asking me for my list of inspirations. Don't write any code until I've answered.`;

  window.CITATION_GLOBE_FORK = {
    schemaVersion: 1,
    repo: REPO,
    live: LIVE,
    forkUrl: REPO + '/fork',
    zipUrl: REPO + '/archive/refs/heads/main.zip',
    prompt: PROMPT,
    starter: STARTER,
    promptFilename: 'citation-globe-fork-prompt.md',
    starterFilename: 'citations.js'
  };
})();

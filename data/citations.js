/* ============================================================
   CITATION GLOBE — your data lives here.
   Edit this file, save, refresh the page. That's it!

   Each entry in CITATIONS is one inspiration.
   Fields:
     id          unique short slug, e.g. "schrodinger-wave-equation"
     title       name of the work / invention
     creator     who made it
     year        number (1926) or text ("c. 550 BC")
     country     must match a country name on the map (see README: "Country names")
     lat, lon    where the marker sits (decimal degrees; west/south are negative)
     place       the label shown next to the glowing dot (e.g. "Vienna")
     description one friendly sentence
     links       [{ label, url }, ...]  one or more links
     tags        ["math", "music", ...]  (searchable)
     example     true = placeholder/sample entry (shows an "Example" badge). Delete the
                 field or set false for the real ones.
   ============================================================ */

window.CITATION_GLOBE_CONFIG = {
  pageTitle: "Citation Globe — inspirations from around the world",
  // Top-right banner cycles "Thank you" in world languages (see data/greetings.js)
  // and greets each selected country in its national language.
  bannerCycleMs: 4800,
  intro: "Spin the globe, find a glowing dot, and meet someone who inspired me.",
  // Set to false to hide the little "Example" badge system entirely:
  showExampleBadges: true
};

window.CITATIONS = [
  /* ---------- Real seed entries ---------- */
  {
    id: "schrodinger-wave-equation",
    title: "The Schrödinger wave equation",
    creator: "Erwin Schrödinger",
    year: 1926,
    country: "Austria",
    lat: 48.2082, lon: 16.3738,
    place: "Vienna",
    description:
      "A wave equation for matter that turned atoms into standing waves and became the foundation of quantum mechanics. Schrödinger was born in Vienna; he published the 1926 papers while working at the University of Zurich.",
    links: [
      { label: "Wikipedia: Schrödinger equation", url: "https://en.wikipedia.org/wiki/Schr%C3%B6dinger_equation" },
      { label: "Wikipedia: Erwin Schrödinger", url: "https://en.wikipedia.org/wiki/Erwin_Schr%C3%B6dinger" }
    ],
    tags: ["physics", "math", "waves", "quantum"],
    example: false
  },
  {
    id: "ans-synthesizer",
    title: "ANS synthesizer",
    creator: "Evgeny Murzin",
    year: 1957,
    country: "Russia",
    lat: 55.7558, lon: 37.6173,
    place: "Moscow",
    description:
      "A photoelectronic instrument you compose for by scratching a spectrogram onto glass — 720 pure sine tones drawn as light. Murzin built it between 1937 and 1957 and named it after the composer Alexander Scriabin.",
    links: [
      { label: "Wikipedia: ANS synthesizer", url: "https://en.wikipedia.org/wiki/ANS_synthesizer" },
      { label: "Wikipedia: Evgeny Murzin", url: "https://en.wikipedia.org/wiki/Evgeny_Murzin" }
    ],
    tags: ["music", "sound design", "synthesis", "invention"],
    example: false
  },

  /* ---------- The binary thread: Egypt → China → Germany → England ---------- */
  {
    id: "egyptian-doubling-halving",
    title: "Duplation & mediation: Egyptian doubling arithmetic",
    creator: "Ancient Egyptian scribes (e.g. Ahmes, who copied the Rhind Papyrus)",
    year: "c. 1550 BC",
    country: "Egypt",
    lat: 25.6872, lon: 32.6396,
    place: "Thebes (Luxor)",
    description:
      "Egyptian scribes multiplied by doubling one number again and again (and halving the other) and then adding up just the right doublings. They had no idea of base 2, yet it is essentially binary multiplication, found in the Rhind Mathematical Papyrus. This is the first stop on a binary thread that runs to the I Ching and on to Leibniz.",
    links: [
      { label: "Wikipedia: Ancient Egyptian multiplication", url: "https://en.wikipedia.org/wiki/Ancient_Egyptian_multiplication" },
      { label: "Wikipedia: Rhind Mathematical Papyrus", url: "https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus" }
    ],
    tags: ["math", "binary-thread", "ancient", "arithmetic"],
    example: false
  },
  {
    id: "iching-fuxi-hexagram-order",
    title: "I Ching hexagrams & the Fu Xi (Shao Yong) ordering",
    creator: "Traditionally attributed to Fu Xi; ordered by Shao Yong",
    year: "11th century AD",
    country: "China",
    lat: 34.6197, lon: 112.4540,
    place: "Luoyang",
    description:
      "The 64 hexagrams of the I Ching are stacks of solid and broken lines, and the scholar Shao Yong, working in Luoyang, arranged them in an order that reads just like counting in binary, though he never meant it as math. Missionary Joachim Bouvet sent that diagram to Leibniz in 1701, closing a loop that began with Egyptian doubling.",
    links: [
      { label: "Wikipedia: Shao Yong", url: "https://en.wikipedia.org/wiki/Shao_Yong" },
      { label: "Wikipedia: Hexagram (I Ching)", url: "https://en.wikipedia.org/wiki/Hexagram_(I_Ching)" },
      { label: "Wikipedia: Binary number (history)", url: "https://en.wikipedia.org/wiki/Binary_number" }
    ],
    tags: ["math", "binary-thread", "binary", "philosophy", "infinite-compassion"],
    example: false
  },
  {
    id: "leibniz-binary-arithmetic",
    title: "Binary arithmetic (Explication de l'Arithmétique Binaire)",
    creator: "Gottfried Wilhelm Leibniz",
    year: 1703,
    country: "Germany",
    lat: 52.3759, lon: 9.7320,
    place: "Hanover",
    description:
      "Leibniz, who worked in Hanover from 1676 until his death, laid out arithmetic using only 0 and 1 and in his 1703 essay recognised the same pattern in the I Ching hexagrams after Joachim Bouvet's letters from China. The next stop on the binary thread after Egypt and China.",
    links: [
      { label: "Wikipedia: Gottfried Wilhelm Leibniz", url: "https://en.wikipedia.org/wiki/Gottfried_Wilhelm_Leibniz" },
      { label: "Wikipedia: Binary number (history)", url: "https://en.wikipedia.org/wiki/Binary_number" },
      { label: "The 1703 essay (French text, Wikisource)", url: "https://fr.wikisource.org/wiki/Leibniz-en.francais-Gerhardt.Math.1a7.djvu/Num%C3%A9ration.binaire" }
    ],
    tags: ["math", "binary-thread", "binary", "computing", "philosophy"],
    example: false
  },
  {
    id: "lovelace-analytical-engine-notes",
    title: "Notes on the Analytical Engine (the first published program)",
    creator: "Ada Lovelace",
    year: 1843,
    country: "United Kingdom",
    lat: 51.5074, lon: -0.1278,
    place: "London",
    description:
      "Ada Lovelace, born in London, added seven long notes to a paper on Babbage's Analytical Engine, including a step-by-step method for computing Bernoulli numbers (often called the first published computer program). She also guessed that such a machine could even compose music. The engine itself counted in decimal, not binary.",
    links: [
      { label: "Wikipedia: Ada Lovelace", url: "https://en.wikipedia.org/wiki/Ada_Lovelace" },
      { label: "Wikipedia: Analytical Engine", url: "https://en.wikipedia.org/wiki/Analytical_Engine" },
      { label: "Her 1843 Notes (full text)", url: "https://www.fourmilab.ch/babbage/sketch.html" }
    ],
    tags: ["computing", "math", "music", "programming"],
    example: false
  },

  /* ---------- Pi, from China to Ramanujan ---------- */
  {
    id: "zu-chongzhi-milu",
    title: "Zu's ratio: Milü, 355/113 for pi",
    creator: "Zu Chongzhi",
    year: "5th century AD",
    country: "China",
    lat: 32.0603, lon: 118.7969,
    place: "Nanjing",
    description:
      "Zu Chongzhi, born in Jiankang (today's Nanjing), pinned pi between 3.1415926 and 3.1415927 and gave the famous fraction 355/113, a record that stood for nearly 900 years. Ramanujan used 355/113 in his 1914 pi paper, the same paper that gave his famous infinite series for 1/π. For another Chinese pi story, see Ming Antu in Beijing.",
    links: [
      { label: "Wikipedia: Zu Chongzhi", url: "https://en.wikipedia.org/wiki/Zu_Chongzhi" },
      { label: "Wikipedia: Milü", url: "https://en.wikipedia.org/wiki/Mil%C3%BC" },
      { label: "Ramanujan's 1914 paper (PDF)", url: "https://ramanujan.sirinudi.org/Volumes/published/ram06.pdf" }
    ],
    tags: ["math", "pi", "ancient"],
    example: false
  },

  {
    id: "ming-antu-infinite-series",
    title: "Geyuan Milü Jiefa: infinite series & Catalan numbers",
    creator: "Ming Antu (Minggatu)",
    year: "c. 1730s–1774",
    country: "China",
    lat: 39.9042, lon: 116.4074,
    place: "Beijing",
    description:
      "Working at the Imperial Astronomical Bureau in Beijing, Ming Antu spent about thirty years working out why the sine and pi series that Jesuit Pierre Jartoux brought to China in 1701 were true, then found more series of his own and used what are now called Catalan numbers along the way. There is no direct line to Ramanujan, but it is a lovely parallel in infinite-series thinking (see also Zu Chongzhi's pi).",
    links: [
      { label: "Wikipedia: Minggatu (Ming Antu)", url: "https://en.wikipedia.org/wiki/Minggatu" },
      { label: "Wikipedia: Ming Antu's infinite series expansion", url: "https://en.wikipedia.org/wiki/Ming_Antu%27s_infinite_series_expansion_of_trigonometric_functions" },
      { label: "Wikipedia: Catalan numbers (history)", url: "https://en.wikipedia.org/wiki/Catalan_number" }
    ],
    tags: ["math", "pi", "infinite series", "Catalan numbers"],
    example: false
  },

  /* ---------- Audio evolution: from soot-traced waves to software synths ---------- */
  {
    id: "scott-phonautograph",
    title: "The phonautograph",
    creator: "Édouard-Léon Scott de Martinville",
    year: 1857,
    country: "France",
    lat: 48.8566, lon: 2.3522,
    place: "Paris",
    description:
      "The earliest known sound-recording device: a horn, a membrane and a bristle that traced sound waves onto soot-blackened paper. It could only draw sound, not play it back, but in 2008 researchers scanned an old tracing and finally heard a recording of \"Au clair de la lune\". The first stop in the audio-evolution story.",
    links: [
      { label: "Wikipedia: Phonautograph", url: "https://en.wikipedia.org/wiki/Phonautograph" },
      { label: "Wikipedia: Édouard-Léon Scott de Martinville", url: "https://en.wikipedia.org/wiki/%C3%89douard-L%C3%A9on_Scott_de_Martinville" }
    ],
    tags: ["audio-evolution", "recording", "invention"],
    example: false
  },
  {
    id: "edison-phonograph",
    title: "The phonograph",
    creator: "Thomas Edison",
    year: 1877,
    country: "United States of America",
    lat: 40.5436, lon: -74.3293,
    place: "Menlo Park, New Jersey",
    description:
      "At his Menlo Park laboratory Edison built the first machine that could both record sound and play it back, first onto tinfoil wrapped around a grooved cylinder. Where Scott's phonautograph only drew sound, this one could finally talk back.",
    links: [
      { label: "Wikipedia: Phonograph", url: "https://en.wikipedia.org/wiki/Phonograph" },
      { label: "Wikipedia: Thomas Edison", url: "https://en.wikipedia.org/wiki/Thomas_Edison" }
    ],
    tags: ["audio-evolution", "recording", "invention"],
    example: false
  },
  {
    id: "poulsen-telegraphone",
    title: "The telegraphone (magnetic recording)",
    creator: "Valdemar Poulsen",
    year: 1898,
    country: "Denmark",
    lat: 55.6761, lon: 12.5683,
    place: "Copenhagen",
    description:
      "Danish engineer Valdemar Poulsen patented a machine that recorded sound as magnetic patterns on steel wire. It was the beginning of magnetic recording, the idea that later grew into recording tape.",
    links: [
      { label: "Wikipedia: Valdemar Poulsen", url: "https://en.wikipedia.org/wiki/Valdemar_Poulsen" }
    ],
    tags: ["audio-evolution", "recording", "invention"],
    example: false
  },
  {
    id: "blumlein-stereo",
    title: "Stereophonic sound (\"binaural sound\")",
    creator: "Alan Blumlein",
    year: 1931,
    country: "United Kingdom",
    lat: 51.5033, lon: -0.422,
    place: "Hayes, London",
    description:
      "Working at EMI's research labs in Hayes, Alan Blumlein patented what he called \"binaural sound\", which we now call stereo. The idea came from the cinema, where an actor on one side of the screen could be heard from the other. In 1934 he recorded Mozart's Jupiter Symphony at Abbey Road with his technique.",
    links: [
      { label: "Wikipedia: Alan Blumlein", url: "https://en.wikipedia.org/wiki/Alan_Blumlein" },
      { label: "Wikipedia: Stereophonic sound", url: "https://en.wikipedia.org/wiki/Stereophonic_sound" }
    ],
    tags: ["audio-evolution", "recording", "stereo"],
    example: false
  },
  {
    id: "mathews-music-program",
    title: "MUSIC, the first widely used computer-music program",
    creator: "Max Mathews",
    year: 1957,
    country: "United States of America",
    lat: 40.684, lon: -74.401,
    place: "Bell Labs, New Jersey",
    description:
      "Max Mathews wrote MUSIC at Bell Labs, and an IBM 704 played a 17-second piece from it. It was the first widely used program for making sound on a computer, and its family of descendants includes Csound. He also worked with John Chowning, whose FM synthesis is elsewhere on this globe.",
    links: [
      { label: "Wikipedia: Max Mathews", url: "https://en.wikipedia.org/wiki/Max_Mathews" },
      { label: "Wikipedia: MUSIC-N", url: "https://en.wikipedia.org/wiki/MUSIC-N" }
    ],
    tags: ["audio-evolution", "computer music", "synthesis", "digital audio", "infinite-compassion"],
    example: false
  },
  {
    id: "moog-modular-synthesizer",
    title: "The Moog modular synthesizer",
    creator: "Robert Moog",
    year: 1964,
    country: "United States of America",
    lat: 42.5409, lon: -76.6666,
    place: "Trumansburg, New York",
    description:
      "Robert Moog, who also built theremins, began work in Trumansburg and debuted his voltage-controlled modular synthesizer at the 1964 Audio Engineering Society convention. It became the first commercial synthesizer and made the analog synth a real instrument.",
    links: [
      { label: "Wikipedia: Moog synthesizer", url: "https://en.wikipedia.org/wiki/Moog_synthesizer" },
      { label: "Wikipedia: Robert Moog", url: "https://en.wikipedia.org/wiki/Robert_Moog" }
    ],
    tags: ["audio-evolution", "music", "synthesis", "invention"],
    example: false
  },
  {
    id: "neve-1073-consoles",
    title: "Neve consoles & the 1073 preamp/EQ",
    creator: "Rupert Neve",
    year: 1970,
    country: "United Kingdom",
    lat: 52.0897, lon: 0.0176,
    place: "Melbourn, Cambridgeshire",
    description:
      "Rupert Neve founded Neve Electronics in 1961 and built one of the first transistor-based mixing consoles (for Philips Studios in London in 1964), then designed the 1073 module in 1970 at the company he led from near Cambridge. Its transformer-based sound is still copied by studios and makers today, and he received a Technical Grammy in 1997.",
    links: [
      { label: "Wikipedia: Rupert Neve", url: "https://en.wikipedia.org/wiki/Rupert_Neve" },
      { label: "Wikipedia: Neve Electronics", url: "https://en.wikipedia.org/wiki/Neve_Electronics" }
    ],
    tags: ["audio-evolution", "recording", "mixing", "analog"],
    example: false
  },
  {
    id: "midi-kakehashi-smith",
    title: "MIDI (Musical Instrument Digital Interface)",
    creator: "Ikutaro Kakehashi (Roland) & Dave Smith (Sequential)",
    year: 1983,
    country: "Japan",
    lat: 34.6937, lon: 135.5023,
    place: "Osaka",
    description:
      "Roland's Ikutaro Kakehashi, who founded Roland in Osaka, and Sequential's Dave Smith helped create a common language for electronic instruments. At the 1983 Winter NAMM show a Sequential Prophet-600 was successfully connected to a Roland Jupiter-6, and the two shared a 2013 Technical Grammy.",
    links: [
      { label: "Wikipedia: MIDI", url: "https://en.wikipedia.org/wiki/MIDI" },
      { label: "Wikipedia: Ikutaro Kakehashi", url: "https://en.wikipedia.org/wiki/Ikutaro_Kakehashi" },
      { label: "Wikipedia: Dave Smith (engineer)", url: "https://en.wikipedia.org/wiki/Dave_Smith_(engineer)" }
    ],
    tags: ["audio-evolution", "music", "standards", "digital audio"],
    example: false
  },
  {
    id: "fruityloops-fl-studio",
    title: "FruityLoops (FL Studio)",
    creator: "Didier \"Gol\" Dambrin (Image-Line)",
    year: 1997,
    country: "Belgium",
    lat: 51.0543, lon: 3.7174,
    place: "Ghent",
    description:
      "Image-Line, a Belgian company now headquartered in Ghent, released the first FruityLoops in December 1997 as a simple MIDI step sequencer written by Didier \"Gol\" Dambrin. It grew into FL Studio, one of the most popular music-production programs in the world.",
    links: [
      { label: "Wikipedia: FL Studio", url: "https://en.wikipedia.org/wiki/FL_Studio" },
      { label: "Wikipedia: Image-Line", url: "https://en.wikipedia.org/wiki/Image-Line" },
      { label: "Image-Line: company history", url: "https://www.image-line.com/company-history" }
    ],
    tags: ["audio-evolution", "music", "software", "digital audio"],
    example: false
  },
  {
    id: "brandenburg-mp3",
    title: "MP3 (MPEG-1 Audio Layer III)",
    creator: "Karlheinz Brandenburg & the Fraunhofer team",
    year: 1991,
    country: "Germany",
    lat: 49.5897, lon: 11.0078,
    place: "Erlangen",
    description:
      "Developed largely at the Fraunhofer Society in Germany under Karlheinz Brandenburg, who studied and earned his PhD at Erlangen, MP3 shrinks audio by dropping what we are least likely to hear. Layer III was defined in 1991 and the first software encoder arrived in 1994, helping to put music on computers and the internet.",
    links: [
      { label: "Wikipedia: MP3", url: "https://en.wikipedia.org/wiki/MP3" },
      { label: "Wikipedia: Karlheinz Brandenburg", url: "https://en.wikipedia.org/wiki/Karlheinz_Brandenburg" }
    ],
    tags: ["audio-evolution", "digital audio", "compression"],
    example: false
  },
  {
    id: "duda-serum",
    title: "Serum & Serum 2 wavetable synthesizer",
    creator: "Steve Duda (Xfer Records)",
    year: "2014 (Serum 2: 2025)",
    country: "United States of America",
    lat: 34.0522, lon: -118.2437,
    place: "Los Angeles",
    description:
      "Los Angeles producer Steve Duda programmed Serum, released in September 2014 on Xfer Records, a wavetable synth with a visual editor that became a staple of electronic music. Serum 2 arrived on March 18, 2025 as a free upgrade for Serum 1 owners, and FM is among its warp modes, a nod to Chowning.",
    links: [
      { label: "Wikipedia: Steve Duda", url: "https://en.wikipedia.org/wiki/Steve_Duda" },
      { label: "Xfer Records: Serum 2", url: "https://xferrecords.com/products/serum-2" },
      { label: "MusicTech: Serum 2 release", url: "https://musictech.com/news/gear/serum-2-everything-you-need-to-know/" }
    ],
    tags: ["audio-evolution", "music", "synthesis", "software"],
    example: false
  },

  /* ---------- Instruments, scales & number systems from around the world ---------- */
  {
    id: "flamenco-andalusia",
    title: "Flamenco & its Phrygian-dominant sound",
    creator: "Gitano (Romani) and Andalusian communities",
    year: "Late 18th century",
    country: "Spain",
    lat: 36.685, lon: -6.1261,
    place: "Jerez de la Frontera, Andalusia",
    description:
      "Flamenco grew out of southern Spain's folk traditions, shaped especially by the gitano (Romani) community of Andalusia, with Jerez de la Frontera the first place it appears in writing. Its song and guitar often sit in the Phrygian dominant mode, the same sound Arabic music calls hijaz (see the oud and maqam pin in Baghdad), and UNESCO recognised flamenco in 2010.",
    links: [
      { label: "Wikipedia: Flamenco", url: "https://en.wikipedia.org/wiki/Flamenco" },
      { label: "Wikipedia: Phrygian dominant scale", url: "https://en.wikipedia.org/wiki/Phrygian_dominant_scale" }
    ],
    tags: ["instruments-and-scales", "music", "guitar", "scales", "tradition"],
    example: false
  },
  {
    id: "charango-andes",
    title: "The charango",
    creator: "Quechua and Aymara peoples of the Andes",
    year: "Colonial era (c. 1700s)",
    country: "Bolivia",
    lat: -19.5836, lon: -65.7531,
    place: "Potosí (one leading theory)",
    description:
      "A small ten-string Andean lute created by Quechua and Aymara musicians after Spanish stringed instruments arrived, traditionally with an armadillo-shell body. Its exact birthplace is debated between Bolivia and Peru, so this pin sits at Potosí, one of the leading theories.",
    links: [
      { label: "Wikipedia: Charango", url: "https://en.wikipedia.org/wiki/Charango" }
    ],
    tags: ["instruments-and-scales", "music", "strings", "tradition"],
    example: false
  },
  {
    id: "afro-peruvian-cajon",
    title: "The Afro-Peruvian cajón",
    creator: "Afro-Peruvian communities (descendants of enslaved West and Central Africans)",
    year: "19th century (popular by 1850)",
    country: "Peru",
    lat: -12.0464, lon: -77.0428,
    place: "Lima, coastal Peru",
    description:
      "A box-shaped drum played with the hands, developed during the period of slavery in coastal Peru and the most widely used Afro-Peruvian instrument since the late 19th century. In 1977 flamenco guitarist Paco de Lucía brought one to Spain, where it joined flamenco (see the Spain pin).",
    links: [
      { label: "Wikipedia: Cajón", url: "https://en.wikipedia.org/wiki/Caj%C3%B3n" },
      { label: "Wikipedia: Afro-Peruvian music", url: "https://en.wikipedia.org/wiki/Afro-Peruvian_music" }
    ],
    tags: ["instruments-and-scales", "music", "percussion", "rhythm", "tradition"],
    example: false
  },
  {
    id: "berimbau-brazil",
    title: "The berimbau",
    creator: "Angolan (Bantu) and Afro-Brazilian communities",
    year: "19th–20th century in Brazil",
    country: "Brazil",
    lat: -12.9777, lon: -38.5016,
    place: "Salvador, Bahia",
    description:
      "A one-string musical bow with a gourd resonator, adapted in Brazil from Angolan bows and played with a stick and a coin or stone to change its tone. In early 20th-century Bahia it became the heart of the rhythm in capoeira.",
    links: [
      { label: "Wikipedia: Berimbau", url: "https://en.wikipedia.org/wiki/Berimbau" }
    ],
    tags: ["instruments-and-scales", "music", "strings", "rhythm", "tradition"],
    example: false
  },
  {
    id: "tango-bandoneon",
    title: "Tango & the bandoneón",
    creator: "Communities of the Río de la Plata (Argentina and Uruguay)",
    year: "1880s",
    country: "Argentina",
    lat: -34.6037, lon: -58.3816,
    place: "Buenos Aires",
    description:
      "Tango was born in the 1880s in the port neighbourhoods around the Río de la Plata, blending milonga, habanera and candombe, and UNESCO recognised it in 2009 on a joint Argentina–Uruguay proposal. The bandoneón, a button concertina named by German dealer Heinrich Band, is believed to have reached the region around 1870 and became tango's voice.",
    links: [
      { label: "Wikipedia: Tango", url: "https://en.wikipedia.org/wiki/Tango" },
      { label: "Wikipedia: Bandoneón", url: "https://en.wikipedia.org/wiki/Bandone%C3%B3n" }
    ],
    tags: ["instruments-and-scales", "music", "tradition", "dance"],
    example: false
  },
  {
    id: "kingston-dub-king-tubby",
    title: "Sound-system culture & dub (King Tubby)",
    creator: "Jamaican sound-system builders and engineers, e.g. King Tubby (Osbourne Ruddock)",
    year: "Late 1960s–1970s",
    country: "Jamaica",
    lat: 17.9714, lon: -76.792,
    place: "Kingston",
    description:
      "In Kingston, sound-system operators built their own huge amplifiers, and electronics repairman Osbourne \"King Tubby\" Ruddock added homemade echo and reverb and treated the mixing desk as an instrument, remixing recordings into dub. He is often cited as the inventor of the remix.",
    links: [
      { label: "Wikipedia: King Tubby", url: "https://en.wikipedia.org/wiki/King_Tubby" },
      { label: "Wikipedia: Dub music", url: "https://en.wikipedia.org/wiki/Dub_music" }
    ],
    tags: ["instruments-and-scales", "audio-evolution", "music", "sound design", "mixing"],
    example: false
  },
  {
    id: "steelpan-trinidad",
    title: "The steelpan",
    creator: "Trinidadian pannists (e.g. Winston \"Spree\" Simon, Ellie Mannette)",
    year: "1930s–1940s",
    country: "Trinidad and Tobago",
    lat: 10.6564, lon: -61.4897,
    place: "Laventille, Port of Spain",
    description:
      "The steelpan grew out of Carnival's tamboo bamboo bands: by 1937 players in Laventille were using frying pans, bin lids and oil drums, and later whole drums were tuned into a chromatic instrument. Some pans are tuned in cycles of fourths and fifths, and it became the national instrument of Trinidad and Tobago in 1992.",
    links: [
      { label: "Wikipedia: Steelpan", url: "https://en.wikipedia.org/wiki/Steelpan" }
    ],
    tags: ["instruments-and-scales", "music", "percussion", "tuning", "tradition"],
    example: false
  },
  {
    id: "mbira-shona",
    title: "The mbira",
    creator: "Shona people of Zimbabwe",
    year: "Ancient tradition",
    country: "Zimbabwe",
    lat: -18.9, lon: 30.3,
    place: "Zimbabwe (Shona lands)",
    description:
      "A family of instruments with metal tines plucked by the thumbs, traditional to the Shona people and central to ceremonies and gatherings. Its music is built from interlocking cross-rhythms, and tunings belong to families rather than to Western scales. UNESCO listed the art of mbira/sansi in 2020.",
    links: [
      { label: "Wikipedia: Mbira", url: "https://en.wikipedia.org/wiki/Mbira" }
    ],
    tags: ["instruments-and-scales", "music", "rhythm", "tuning", "tradition"],
    example: false
  },
  {
    id: "yoruba-talking-drum",
    title: "The talking drum (dùndún)",
    creator: "Yoruba people of southwestern Nigeria",
    year: "Traditional",
    country: "Nigeria",
    lat: 7.3775, lon: 3.947,
    place: "Yorubaland (Ibadan)",
    description:
      "An hourglass-shaped drum whose pitch changes as the player squeezes its tension cords, so it can imitate the tones of the Yoruba language and seem to speak. Talking drummers can send messages that other drummers relay across long distances.",
    links: [
      { label: "Wikipedia: Talking drum", url: "https://en.wikipedia.org/wiki/Talking_drum" },
      { label: "Wikipedia: Yoruba people", url: "https://en.wikipedia.org/wiki/Yoruba_people" }
    ],
    tags: ["instruments-and-scales", "music", "acoustics", "signal", "tradition"],
    example: false
  },
  {
    id: "gamelan-java-slendro-pelog",
    title: "Gamelan & the slendro and pelog tunings",
    creator: "Javanese, Sundanese and Balinese peoples",
    year: "Traditional (shown at Borobudur, 8th century)",
    country: "Indonesia",
    lat: -7.7956, lon: 110.3695,
    place: "Yogyakarta, Java",
    description:
      "Ensembles of tuned metallophones and drums with two tuning systems of their own, five-note slendro and seven-note pelog, which are not Western scales and vary from one gamelan to the next. In Balinese gamelan, paired instruments are tuned slightly apart on purpose so they shimmer with beating. UNESCO inscribed gamelan in 2021.",
    links: [
      { label: "Wikipedia: Gamelan", url: "https://en.wikipedia.org/wiki/Gamelan" },
      { label: "Wikipedia: Slendro", url: "https://en.wikipedia.org/wiki/Slendro" },
      { label: "Wikipedia: Pelog", url: "https://en.wikipedia.org/wiki/Pelog" }
    ],
    tags: ["instruments-and-scales", "music", "tuning", "scales", "acoustics", "tradition"],
    example: false
  },
  {
    id: "oud-maqam-baghdad",
    title: "The oud & the maqam system",
    creator: "Arab and wider Middle Eastern musicians; al-Kindī gave the oud's first known full description",
    year: "9th century (al-Kindī's description)",
    country: "Iraq",
    lat: 33.3152, lon: 44.3661,
    place: "Baghdad",
    description:
      "The oud is a fretless, pear-shaped lute descended from the Persian barbat, and al-Kindī of Baghdad's House of Wisdom wrote its first known complete description in the 9th century. Arabic music's maqam system organises melody into scales built from major, minor, neutral and augmented seconds, and the hijaz maqam is the Phrygian dominant sound heard in flamenco.",
    links: [
      { label: "Wikipedia: Oud", url: "https://en.wikipedia.org/wiki/Oud" },
      { label: "Wikipedia: Arabic maqam", url: "https://en.wikipedia.org/wiki/Arabic_maqam" },
      { label: "Wikipedia: Al-Kindi", url: "https://en.wikipedia.org/wiki/Al-Kindi" }
    ],
    tags: ["instruments-and-scales", "music", "scales", "strings", "tradition"],
    example: false
  },
  {
    id: "didgeridoo-yidaki",
    title: "The yidaki (didgeridoo)",
    creator: "Aboriginal peoples of northern Australia (yidaki: Yolŋu; mako: Bininj)",
    year: "Ancient tradition (age debated)",
    country: "Australia",
    lat: -13.0, lon: 134.5,
    place: "Arnhem Land, Northern Territory",
    description:
      "A long wooden drone instrument, traditionally a termite-hollowed eucalyptus, played with circular breathing so the sound never stops. Known as the yiḏaki among the Yolŋu of northeast Arnhem Land, its irregular bore gives resonances that are not evenly spaced, which helps create its unmistakable voice.",
    links: [
      { label: "Wikipedia: Didgeridoo", url: "https://en.wikipedia.org/wiki/Didgeridoo" }
    ],
    tags: ["instruments-and-scales", "music", "acoustics", "tradition"],
    example: false
  },
  {
    id: "maya-zero-base20",
    title: "Maya numerals: base 20 & the shell zero",
    creator: "Maya and earlier Mesoamerican peoples",
    year: "By 36 BC",
    country: "Mexico",
    lat: 16.7078, lon: -93.0125,
    place: "Chiapa de Corzo, Chiapas",
    description:
      "Mesoamerican scribes counted in base 20 with a dot for one, a bar for five and a shell for zero, a true place-holder. The earliest Long Count date, 36 BC (though the reading is not certain), is on Stela 2 at Chiapa de Corzo, in an Epi-Olmec style, so the idea may predate the Maya.",
    links: [
      { label: "Wikipedia: Maya numerals", url: "https://en.wikipedia.org/wiki/Maya_numerals" },
      { label: "Wikipedia: Mesoamerican Long Count calendar", url: "https://en.wikipedia.org/wiki/Mesoamerican_Long_Count_calendar" }
    ],
    tags: ["math", "number-systems", "zero", "ancient"],
    example: false
  },

  {
    id: "forecast-channel-wii-globe",
    title: "Forecast Channel (Wii) globe",
    creator: "Nintendo",
    year: 2006,
    country: "Japan",
    lat: 34.9667, lon: 135.7500,
    place: "Kyoto",
    description:
      "Thank you, Nintendo and Japan. The Wii's Forecast Channel, first available on December 19, 2006 from the Kyoto-based company, showed a friendly 3D Earth (using NASA's Blue Marble imagery, with weather from Japan's Weathernews) that you could spin and zoom into, with a star map behind it when fully zoomed out. That globe is the direct inspiration for this whole site. With respect and gratitude: this project is a fan tribute, uses no Nintendo assets or audio, and is not affiliated with Nintendo.",
    links: [
      { label: "Wikipedia: Wii system software (Forecast Channel)", url: "https://en.wikipedia.org/wiki/Wii_system_software#Forecast_Channel" },
      { label: "Wikipedia: Nintendo", url: "https://en.wikipedia.org/wiki/Nintendo" }
    ],
    tags: ["inspiration-for-this-site", "globe", "weather", "video games"],
    example: false
  },

  {
    id: "al-kindi-oud-melodies",
    title: "Al-Kindi: the ʿud, ratios & the composition of melodies",
    creator: "Yaʿqub ibn Ishaq al-Kindi",
    year: "c. 801–873",
    country: "Iraq",
    lat: 33.3152, lon: 44.3661,
    place: "Baghdad",
    description:
      "Born in Kufa and educated in Baghdad, where he worked in the House of Wisdom, al-Kindi is remembered as \"the philosopher of the Arabs\". His Risala fi istikhraj al-mu'amma (On Deciphering Cryptographic Messages) is the earliest known description of frequency analysis: counting how often each letter appears in order to break a cipher. He was also the first music theorist of the Arabic-Islamic world whose writing survives. His Risala fi hubr ta'lif al-alhan (Epistle on the Composition of Melodies) ties Greek ideas of harmonic ratio to the ʿud: it describes tuning and fretting by Pythagorean string-length ratios such as 9:8 (a whole tone), 32:27 (a minor third) and 4:3 (a fourth), and names the notes with letters of the Arabic alphabet. Modern analysts read the text as describing a 12-note chromatic scale on the ʿud, and it also describes a fifth string (whether that string was practical or purely theoretical is debated). Caveat: the epistle survives only as a damaged, fragmentary copy, so parts of this picture are scholarly reconstruction.",
    links: [
      { label: "Wikipedia: Al-Kindi", url: "https://en.wikipedia.org/wiki/Al-Kindi" },
      { label: "Stanford Encyclopedia of Philosophy: Al-Kindi", url: "https://plato.stanford.edu/entries/al-kindi/" },
      { label: "Muslim Heritage: The Muslim Influence on Musical Theory", url: "https://muslimheritage.com/influence-on-musical-theory/" },
      { label: "Wikipedia: Pythagorean tuning", url: "https://en.wikipedia.org/wiki/Pythagorean_tuning" },
      { label: "Wikipedia: Frequency analysis", url: "https://en.wikipedia.org/wiki/Frequency_analysis" }
    ],
    tags: ["music-and-math", "instruments-and-scales", "islamic-golden-age", "strings", "scales", "ratios", "cryptography", "infinite-compassion"],
    example: false
  },
  {
    id: "al-farabi-great-book-of-music",
    title: "Al-Farabi: the Great Book of Music",
    creator: "Abu Nasr al-Farabi (Alpharabius)",
    year: "c. 870–950/951",
    country: "Syria",
    lat: 33.5138, lon: 36.2765,
    place: "Damascus",
    description:
      "Al-Farabi, later called \"the Second Master\" after Aristotle, spent most of his scholarly life in Baghdad and died in Damascus, where this pin sits so the Baghdad pin isn't crowded (see the oud and maqam entry). His birthplace is uncertain: traditional accounts point to Farab in Central Asia (for example Otrar, in modern Kazakhstan), and historians still debate whether his family was Persian, Turkic or something else. His Kitab al-Musiqi al-Kabir (Great Book of Music) begins with the philosophy and acoustics of music, then covers intervals, melodic and rhythmic modes, and how the scales are produced on instruments such as the ʿud, tunbur, flute, rebec and harp. It builds on the Greek tradition of harmonic ratios and, by his own account, adds a new craft of instruments and composition. Its rhythm chapters were hard going even for him, so he revised his rhythm theory in later books.",
    links: [
      { label: "Wikipedia: Al-Farabi", url: "https://en.wikipedia.org/wiki/Al-Farabi" },
      { label: "Stanford Encyclopedia of Philosophy: Al-Farabi", url: "https://plato.stanford.edu/entries/al-farabi/" },
      { label: "Encyclopaedia Iranica: Fārābī v. Music", url: "https://www.iranicaonline.org/articles/farabi-v/" },
      { label: "Wikipedia: Kitab al-Musiqa al-Kabir", url: "https://en.wikipedia.org/wiki/Kitab_al-Musiqa_al-Kabir" }
    ],
    tags: ["music-and-math", "instruments-and-scales", "islamic-golden-age", "music theory", "rhythm", "ratios"],
    example: false
  },
  {
    id: "ziryab-cordoba-oud",
    title: "Ziryab: the ʿud and the music school of Córdoba",
    creator: "Abu al-Hasan ʿAli ibn Nafiʿ (Ziryab, \"the Blackbird\")",
    year: "c. 789–857",
    country: "Spain",
    lat: 37.8882, lon: -4.7794,
    place: "Córdoba",
    description:
      "Born around 789, most likely in Baghdad, and trained there by the master Ibrahim al-Mawsili, Ziryab left Baghdad and by about 822 had settled at the court of Abd al-Rahman II in Córdoba. He is traditionally credited with adding a fifth course of strings to the ʿud (al-Kindi's writing also describes a fifth string, so the credit is not simple) and with founding one of the first music schools in Córdoba, open to women as well as men, whose influence lasted for generations. He is regarded as a founder of the Andalusian music traditions of North Africa and a major influence on music in Iberia; later forms such as the nawba are linked to him only loosely. Southern Spain's music has many layers, and he is one of them (see the flamenco pin), though direct lines are hard to prove. Many details come from later chroniclers such as Ibn Hayyan and al-Maqqari.",
    links: [
      { label: "Wikipedia: Ziryab", url: "https://en.wikipedia.org/wiki/Ziryab" },
      { label: "Saudi Aramco World: Flight of the Blackbird", url: "https://archive.aramcoworld.com/issue/200304/flight.of.the.blackbird.htm" },
      { label: "Muslim Heritage: The Muslim Influence on Musical Theory", url: "https://muslimheritage.com/influence-on-musical-theory/" },
      { label: "Wikipedia: Oud", url: "https://en.wikipedia.org/wiki/Oud" }
    ],
    tags: ["music-and-math", "instruments-and-scales", "islamic-golden-age", "strings", "teaching", "al-andalus"],
    example: false
  },
  {
    id: "gerbert-aurillac-quadrivium",
    title: "Gerbert of Aurillac (Pope Sylvester II): the quadrivium & Arabic learning",
    creator: "Gerbert of Aurillac (Pope Sylvester II)",
    year: "c. 946–1003",
    country: "Spain",
    lat: 41.9301, lon: 2.2549,
    place: "Vic, Catalonia",
    description:
      "Gerbert, a French monk, was taken to Catalonia in 967 by Count Borrell II of Barcelona and studied there until about 970 under Bishop Atto of Vic, probably also drawing on the library of Santa Maria de Ripoll. That was the Christian borderland beside Muslim al-Andalus, where manuscripts from the south and Arabic science were arriving. He did not study inside al-Andalus itself as far as the documents show; tales of study in Córdoba or Seville come mostly from a later legend. At Reims he taught the quadrivium (arithmetic, geometry, music and astronomy) and brought a counting abacus using Hindu-Arabic digits (probably without zero) back into use in Latin Europe. The quadrivium itself is much older than Islam (Pythagoreans and Plato, with the word from Boethius around 500 AD); Arabic learning enriched it rather than creating it. Gerbert became Pope Sylvester II in 999.",
    links: [
      { label: "Wikipedia: Pope Sylvester II", url: "https://en.wikipedia.org/wiki/Pope_Sylvester_II" },
      { label: "Enciclopèdia Catalana: El moviment cultural d'Osona (Gerbert at Vic)", url: "https://www.enciclopedia.cat/catalunya-romanica/el-moviment-cultural-dosona" },
      { label: "MacTutor History of Mathematics: Gerbert of Aurillac", url: "https://mathshistory.st-andrews.ac.uk/SH/gerbert_sh.pdf" },
      { label: "Wikipedia: Quadrivium", url: "https://en.wikipedia.org/wiki/Quadrivium" }
    ],
    tags: ["music-and-math", "islamic-golden-age", "quadrivium", "numerals", "teaching"],
    example: false
  },
  {
    id: "andre-3000-hey-ya",
    title: "\"Hey Ya!\" (Outkast)",
    creator: "André 3000",
    year: 2003,
    country: "Antarctica",
    lat: -89.2, lon: -84.388,
    place: "South Pole",
    description:
      "Written, produced, and performed by Atlanta's André 3000 on Speakerboxxx/The Love Below — a joyful pop classic with a legendary call-and-response, stationed down at the South Pole for obvious reasons.",
    links: [
      { label: "Wikipedia: Hey Ya!", url: "https://en.wikipedia.org/wiki/Hey_Ya!" },
      { label: "Wikipedia: André 3000", url: "https://en.wikipedia.org/wiki/Andr%C3%A9_3000" }
    ],
    tags: ["music", "pop", "rhythm", "outkast"],
    example: false
  },
  {
    id: "mister-rogers-neighborhood",
    title: "Mister Rogers' Neighborhood",
    creator: "Fred Rogers",
    year: 1968,
    country: "United States of America",
    lat: 40.4406, lon: -79.9959,
    place: "Pittsburgh, Pennsylvania",
    description:
      "Created and hosted by Fred Rogers at Pittsburgh's WQED public television station from 1968 to 2001, the show welcomed generations of children with patience, gentleness, and genuine respect — proving that quiet kindness, curiosity, and honest feeling belong on television.",
    links: [
      { label: "Wikipedia: Fred Rogers", url: "https://en.wikipedia.org/wiki/Fred_Rogers" },
      { label: "Wikipedia: Mister Rogers' Neighborhood", url: "https://en.wikipedia.org/wiki/Mister_Rogers%27_Neighborhood" }
    ],
    tags: ["television", "kindness", "education", "music"],
    example: false
  },
  {
    id: "marvin-gaye-whats-going-on",
    title: "What's Going On & the voice of soul",
    creator: "Marvin Gaye",
    year: 1971,
    country: "United States of America",
    lat: 42.3314, lon: -83.0458,
    place: "Detroit, Michigan",
    description:
      "Born in Washington, D.C., Marvin Gaye rose to stardom at Motown in Detroit before fighting for creative freedom to record What's Going On with the Funk Brothers — a lush, deeply human song cycle of compassion, conscience, and soul that reshaped popular music.",
    links: [
      { label: "Wikipedia: Marvin Gaye", url: "https://en.wikipedia.org/wiki/Marvin_Gaye" },
      { label: "Wikipedia: What's Going On (album)", url: "https://en.wikipedia.org/wiki/What%27s_Going_On_(Marvin_Gaye_album)" }
    ],
    tags: ["music", "soul", "motown", "songwriting"],
    example: false
  },
  {
    id: "goku-dragon-ball-z",
    title: "Son Goku (Dragon Ball Z)",
    creator: "Akira Toriyama",
    year: 1989,
    country: "Japan",
    lat: 35.2022, lon: 136.8473,
    place: "Kiyosu, Aichi",
    description:
      "Created by Akira Toriyama in Kiyosu, Aichi — first appearing in the Dragon Ball manga in 1984 and soaring worldwide when Dragon Ball Z premiered in 1989 — Son Goku is a pure-hearted martial artist whose joy in training, mercy toward rivals, and refusal to stop growing have inspired generations around the world.",
    links: [
      { label: "Wikipedia: Goku", url: "https://en.wikipedia.org/wiki/Goku" },
      { label: "Wikipedia: Dragon Ball Z", url: "https://en.wikipedia.org/wiki/Dragon_Ball_Z" },
      { label: "Wikipedia: Akira Toriyama", url: "https://en.wikipedia.org/wiki/Akira_Toriyama" }
    ],
    tags: ["anime", "manga", "dragon ball", "perseverance"],
    example: false
  },
  {
    id: "temple-grandin-thinking-in-pictures",
    title: "Humane livestock design & Thinking in Pictures",
    creator: "Temple Grandin",
    year: 1995,
    country: "United States of America",
    lat: 40.5853, lon: -105.0844,
    place: "Fort Collins, Colorado",
    description:
      "Animal scientist, professor at Colorado State University, and autism advocate who drew on her own visual mind — explored in Thinking in Pictures — to redesign livestock handling facilities around how animals actually see and feel, dramatically reducing stress and fear across North America.",
    links: [
      { label: "Wikipedia: Temple Grandin", url: "https://en.wikipedia.org/wiki/Temple_Grandin" },
      { label: "Wikipedia: Thinking in Pictures", url: "https://en.wikipedia.org/wiki/Thinking_in_Pictures" },
      { label: "Temple Grandin's official site", url: "https://www.grandin.com/" }
    ],
    tags: ["science", "animals", "neurodiversity", "design", "empathy", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "trait-razor",
    title: "Trait Razor Productions & Baltimore hip-hop",
    creator: "Trait Razor",
    year: "2009–present",
    country: "United States of America",
    lat: 39.2904, lon: -76.6122,
    place: "Baltimore, Maryland",
    description:
      "Independent Baltimore hip-hop artist, producer, and visual creator behind Trait Razor Productions — bringing sharp lyricism, self-directed visuals, and unmistakable Baltimore energy across tracks like \"Get Up\", \"SNKRS\", \"Come Thru\", \"Osprey\", and \"Topic\".",
    links: [
      { label: "Instagram: @traitrazor", url: "https://www.instagram.com/traitrazor" }
    ],
    tags: ["music", "hip-hop", "baltimore", "production"],
    example: false
  },

  /* ---------- The Infinite Compassion (La Compassion Infinie de la Chaleur): the paper's references ---------- */
  {
    id: "archimedes-sphere-cylinder",
    title: "On the Sphere and Cylinder",
    creator: "Archimedes of Syracuse",
    year: "c. 225 BC",
    country: "Italy",
    lat: 37.0755, lon: 15.2866,
    place: "Syracuse, Sicily",
    description:
      "Working in the Greek city of Syracuse on Sicily, Archimedes proved that a sphere has two-thirds the volume and two-thirds the surface of the cylinder that just wraps it, and that slices of equal height cut equal areas from a sphere's surface (the 'hat-box' theorem). He was so proud of the sphere-and-cylinder result that he asked for it to be carved on his tomb, and Cicero reported finding that tomb, overgrown, in 75 BC. His constant-area slicing is the first stone of the Ramanujan Chime's hollow-sphere geometry.",
    links: [
      { label: "Wikipedia: Archimedes", url: "https://en.wikipedia.org/wiki/Archimedes" },
      { label: "Wikipedia: On the Sphere and Cylinder", url: "https://en.wikipedia.org/wiki/On_the_Sphere_and_Cylinder" },
      { label: "Wikipedia: Archimedes' hat-box theorem", url: "https://en.wikipedia.org/wiki/Archimedes%27_hat-box_theorem" }
    ],
    tags: ["math", "geometry", "ancient", "infinite-compassion"],
    example: false
  },
  {
    id: "euler-introductio-formula",
    title: "Introductio in analysin infinitorum & Euler's formula",
    creator: "Leonhard Euler",
    year: 1748,
    country: "Switzerland",
    lat: 47.5596, lon: 7.5886,
    place: "Basel",
    description:
      "Born in Basel, where he studied under Johann Bernoulli (Daniel's father), Euler wrote the Introductio in analysin infinitorum while at the Berlin Academy, and it was printed in Lausanne in 1748. In it he set out e^(ix) = cos x + i sin x, the formula that joins circular motion to exponentials and sits underneath every phasor, oscillator and Fourier transform. The pin sits in his hometown, sharing a dot with Daniel Bernoulli, his friend and his sparring partner in the great vibrating-string debate.",
    links: [
      { label: "Wikipedia: Leonhard Euler", url: "https://en.wikipedia.org/wiki/Leonhard_Euler" },
      { label: "Wikipedia: Euler's formula", url: "https://en.wikipedia.org/wiki/Euler%27s_formula" },
      { label: "Wikipedia: Introductio in analysin infinitorum", url: "https://en.wikipedia.org/wiki/Introductio_in_analysin_infinitorum" }
    ],
    tags: ["math", "waves", "complex numbers", "infinite-compassion"],
    example: false
  },
  {
    id: "daniel-bernoulli-vibrating-strings",
    title: "Vibrating strings as a sum of harmonics",
    creator: "Daniel Bernoulli",
    year: 1753,
    country: "Switzerland",
    lat: 47.5596, lon: 7.5886,
    place: "Basel",
    description:
      "Born in Groningen into Basel's famous family of mathematicians, Daniel Bernoulli spent most of his career as a professor in Basel. In his 1753 memoir for the Berlin Academy he argued that a vibrating string moves as a sum of simple harmonic modes, the fundamental and its overtones all sounding at once. Euler and d'Alembert doubted such sums could describe every shape, and the argument ran for decades until Fourier showed how far the idea reaches. He is also remembered for Hydrodynamica (1738) and Bernoulli's principle.",
    links: [
      { label: "Wikipedia: Daniel Bernoulli", url: "https://en.wikipedia.org/wiki/Daniel_Bernoulli" },
      { label: "Wikipedia: Vibrating string", url: "https://en.wikipedia.org/wiki/Vibrating_string" },
      { label: "Wikipedia: Superposition principle", url: "https://en.wikipedia.org/wiki/Superposition_principle" }
    ],
    tags: ["math", "physics", "waves", "music-and-math", "infinite-compassion"],
    example: false
  },
  {
    id: "parseval-theorem",
    title: "Parseval's theorem (energy is the same in time and frequency)",
    creator: "Marc-Antoine Parseval des Chênes",
    year: 1799,
    country: "France",
    lat: 48.8566, lon: 2.3522,
    place: "Paris",
    description:
      "Parseval, a French mathematician living in Paris, submitted a memoir to the Académie des Sciences in 1799 (printed in 1806) containing the identity now named after him. In today's language: the total energy of a signal is the same whether you add it up over time or over its frequency components. He stated it for series, before Fourier's work made it famous, and it is why a spectrum analyser's meters add up. A royalist, he was jailed in 1792 and later had to flee France after writing poems against Napoleon; he was nominated to the Académie five times but never elected.",
    links: [
      { label: "Wikipedia: Marc-Antoine Parseval", url: "https://en.wikipedia.org/wiki/Marc-Antoine_Parseval" },
      { label: "Wikipedia: Parseval's theorem", url: "https://en.wikipedia.org/wiki/Parseval%27s_theorem" }
    ],
    tags: ["math", "waves", "energy", "infinite-compassion"],
    example: false
  },
  {
    id: "fourier-heat-analysis",
    title: "Théorie analytique de la chaleur: Fourier series & analysis",
    creator: "Joseph Fourier",
    year: 1822,
    country: "France",
    lat: 45.1885, lon: 5.7245,
    place: "Grenoble",
    description:
      "Any wiggle can be built from sine waves. Born in Auxerre, Fourier did his heat experiments and wrote the 1807 memoir on the propagation of heat while serving as Napoleon's prefect of Isère in Grenoble (where he is also said to have encouraged the young Champollion). Lagrange and Laplace doubted his claim that any shape could be built from sines, but the work won the Academy's prize in 1812 and became Théorie analytique de la chaleur (Paris, 1822), the idea behind every spectrum analyser, EQ and MP3. The title La Compassion Infinie de la Chaleur is an homage to this book.",
    links: [
      { label: "Wikipedia: Joseph Fourier", url: "https://en.wikipedia.org/wiki/Joseph_Fourier" },
      { label: "Wikipedia: Fourier series", url: "https://en.wikipedia.org/wiki/Fourier_series" },
      { label: "Wikipedia: Fourier analysis", url: "https://en.wikipedia.org/wiki/Fourier_analysis" }
    ],
    tags: ["math", "waves", "sound design", "heat", "infinite-compassion"],
    example: false
  },
  {
    id: "helmholtz-sensations-of-tone",
    title: "On the Sensations of Tone",
    creator: "Hermann von Helmholtz",
    year: 1863,
    country: "Germany",
    lat: 49.3988, lon: 8.6724,
    place: "Heidelberg",
    description:
      "As professor of physiology at Heidelberg, the Potsdam-born Helmholtz published Die Lehre von den Tonempfindungen (1863), explaining timbre as the mix of a sound's overtones and consonance as the absence of rough beating between them. He picked out single partials with hollow glass and brass Helmholtz resonators, and rebuilt vowel sounds by blending electrically driven tuning forks, an early additive synthesizer.",
    links: [
      { label: "Wikipedia: Hermann von Helmholtz", url: "https://en.wikipedia.org/wiki/Hermann_von_Helmholtz" },
      { label: "Wikipedia: On the Sensations of Tone", url: "https://en.wikipedia.org/wiki/On_the_Sensations_of_Tone" },
      { label: "Wikipedia: Helmholtz resonance", url: "https://en.wikipedia.org/wiki/Helmholtz_resonance" }
    ],
    tags: ["music-and-math", "acoustics", "physics", "synthesis", "infinite-compassion"],
    example: false
  },
  {
    id: "cahill-telharmonium",
    title: "The Telharmonium (Dynamophone)",
    creator: "Thaddeus Cahill",
    year: 1897,
    country: "United States of America",
    lat: 42.2043, lon: -72.6162,
    place: "Holyoke, Massachusetts",
    description:
      "Cahill's Telharmonium (patented 1897) made tones with spinning alternators, or tonewheels, and added pure tones together to shape each timbre: additive synthesis, half a century before electronics made it easy. The 200-ton Mark II was built in the Cabot Street Mill in Holyoke from about 1902, then moved by rail in 1906 to Telharmonic Hall on Broadway in Manhattan, where music was piped to subscribers over telephone lines. Interference with phone calls and huge costs ended the venture, but the tonewheel idea came back in the Hammond organ.",
    links: [
      { label: "Wikipedia: Telharmonium", url: "https://en.wikipedia.org/wiki/Telharmonium" },
      { label: "Wikipedia: Thaddeus Cahill", url: "https://en.wikipedia.org/wiki/Thaddeus_Cahill" }
    ],
    tags: ["audio-evolution", "synthesis", "invention", "music", "infinite-compassion"],
    example: false
  },
  {
    id: "ramanujan-partitions",
    title: "Series for 1/π (1914) & partition asymptotics (1918)",
    creator: "Srinivasa Ramanujan (with G. H. Hardy)",
    year: 1914,
    country: "India",
    lat: 10.9617, lon: 79.3881,
    place: "Kumbakonam",
    description:
      "Ramanujan grew up in Kumbakonam, and his paper Modular Equations and Approximations to π (1914), published the year he arrived in Cambridge, gave seventeen series for 1/π. One of them adds about eight correct digits with every term, and Bill Gosper used it in 1985 to compute 17 million digits. With G. H. Hardy he went on to the 1918 asymptotic formula for the partition numbers p(n), and it was Hardy's taxicab number 1729, the smallest number that is a sum of two cubes in two ways, that Ramanujan found 'very interesting'. See also Zu Chongzhi's 355/113 in Nanjing, which appears in the 1914 paper.",
    links: [
      { label: "Wikipedia: Srinivasa Ramanujan", url: "https://en.wikipedia.org/wiki/Srinivasa_Ramanujan" },
      { label: "Wikipedia: Ramanujan–Sato series", url: "https://en.wikipedia.org/wiki/Ramanujan%E2%80%93Sato_series" },
      { label: "Ramanujan's 1914 paper (PDF)", url: "https://ramanujan.sirinudi.org/Volumes/published/ram06.pdf" },
      { label: "Wikipedia: Partition function", url: "https://en.wikipedia.org/wiki/Partition_function_(number_theory)" },
      { label: "Wikipedia: 1729 (number)", url: "https://en.wikipedia.org/wiki/1729_(number)" }
    ],
    tags: ["math", "pi", "number theory", "infinite series", "infinite-compassion"],
    example: false
  },
  {
    id: "nyquist-telegraph-transmission",
    title: "Certain Topics in Telegraph Transmission Theory (the Nyquist rate)",
    creator: "Harry Nyquist",
    year: 1928,
    country: "Sweden",
    lat: 59.6157, lon: 13.3289,
    place: "Nilsby, Värmland",
    description:
      "Born Harry Theodor Nykvist in the village of Nilsby, he emigrated to the United States at 18 in 1907 and spent his whole career at AT&T and Bell Labs. His 1928 paper showed that a channel of bandwidth B can carry at most 2B independent pulses per second, the root of the 'Nyquist rate' and of the sampling theorem later completed by Kotelnikov and Shannon. He also gave the Nyquist stability criterion for feedback amplifiers and, with John B. Johnson, explained thermal noise. Like Schrödinger in Vienna, he is pinned at his birthplace.",
    links: [
      { label: "Wikipedia: Harry Nyquist", url: "https://en.wikipedia.org/wiki/Harry_Nyquist" },
      { label: "Wikipedia: Nyquist rate", url: "https://en.wikipedia.org/wiki/Nyquist_rate" },
      { label: "Wikipedia: Nyquist–Shannon sampling theorem", url: "https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem" }
    ],
    tags: ["signal", "sampling", "communication", "digital audio", "infinite-compassion"],
    example: false
  },
  {
    id: "turing-computable-numbers",
    title: "On Computable Numbers (the Turing machine)",
    creator: "Alan Turing",
    year: 1936,
    country: "United Kingdom",
    lat: 52.2043, lon: 0.1149,
    place: "Cambridge",
    description:
      "Written while the London-born Turing was a young fellow of King's College, Cambridge, On Computable Numbers (1936) imagined a machine reading and writing symbols on an endless tape and proved that no general method can decide, for every program, whether it will ever halt. It became the founding picture of computer science. Later, at Manchester, his 1951 programming manual for the Ferranti computer explained how to make it play notes with its 'hoot' instruction, and that machine made some of the earliest recorded computer music.",
    links: [
      { label: "Wikipedia: Alan Turing", url: "https://en.wikipedia.org/wiki/Alan_Turing" },
      { label: "Wikipedia: Turing machine", url: "https://en.wikipedia.org/wiki/Turing_machine" },
      { label: "Wikipedia: Turing's proof", url: "https://en.wikipedia.org/wiki/Turing%27s_proof" }
    ],
    tags: ["computing", "math", "logic", "computer music", "infinite-compassion"],
    example: false
  },
  {
    id: "gabor-theory-of-communication",
    title: "Theory of Communication (Gabor atoms & time–frequency uncertainty)",
    creator: "Dennis Gabor (Gábor Dénes)",
    year: 1946,
    country: "Hungary",
    lat: 47.4979, lon: 19.0402,
    place: "Budapest",
    description:
      "Born in Budapest, Gabor left Germany for Britain in 1933 and worked at British Thomson-Houston in Rugby, where he wrote Theory of Communication (1946). It showed that a signal can't be pinned down sharply in both time and frequency at once, tiled the time–frequency plane into cells he called logons, and proposed Gaussian-windowed tones (now called Gabor atoms) as 'acoustical quanta', a forerunner of the short-time Fourier transform and of granular synthesis. In 1947, also at Rugby, he invented holography, which earned him the 1971 Nobel Prize in Physics. He is pinned at his birthplace.",
    links: [
      { label: "Wikipedia: Dennis Gabor", url: "https://en.wikipedia.org/wiki/Dennis_Gabor" },
      { label: "Wikipedia: Gabor atom", url: "https://en.wikipedia.org/wiki/Gabor_atom" },
      { label: "Wikipedia: Holography", url: "https://en.wikipedia.org/wiki/Holography" }
    ],
    tags: ["signal", "waves", "physics", "sound design", "infinite-compassion"],
    example: false
  },
  {
    id: "bell-labs-sound-spectrograph",
    title: "The sound spectrograph",
    creator: "Walter Koenig, Hugh K. Dunn & L. Y. Lacy (Bell Telephone Laboratories)",
    year: 1946,
    country: "United States of America",
    lat: 40.684, lon: -74.401,
    place: "Bell Labs, New Jersey",
    description:
      "In 1946 Koenig, Dunn and Lacy described the sound spectrograph: a machine that draws sound as a picture, with time running across, frequency up the page and loudness as darkness. Developed during the Second World War, while Bell Labs was moving its research from Manhattan to Murray Hill, it fed Potter, Kopp and Green's book Visible Speech (1947) and transformed phonetics and the study of birdsong. Every spectrogram app, and every image ItWave paints into sound, is read on its descendants.",
    links: [
      { label: "Wikipedia: Spectrogram", url: "https://en.wikipedia.org/wiki/Spectrogram" },
      { label: "Wikipedia: Bell Labs", url: "https://en.wikipedia.org/wiki/Bell_Labs" }
    ],
    tags: ["audio-evolution", "acoustics", "spectrogram", "signal", "infinite-compassion"],
    example: false
  },
  {
    id: "shannon-information-theory",
    title: "A Mathematical Theory of Communication",
    creator: "Claude Shannon",
    year: 1948,
    country: "United States of America",
    lat: 40.684, lon: -74.401,
    place: "Bell Labs, New Jersey",
    description:
      "Born in Petoskey and raised in Gaylord, Michigan, Shannon wrote A Mathematical Theory of Communication (1948) at Bell Labs. It measured information in bits (a word he credited to John Tukey), defined a channel's capacity, and proved that nearly error-free messages are possible right up to that limit. His 1949 paper Communication in the Presence of Noise gave the sampling theorem and the capacity law C = B log2(1 + S/N) that every modem lives by. Years earlier, his 1937 master's thesis had shown that relay switching circuits can carry out Boolean logic.",
    links: [
      { label: "Wikipedia: Claude Shannon", url: "https://en.wikipedia.org/wiki/Claude_Shannon" },
      { label: "Wikipedia: A Mathematical Theory of Communication", url: "https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication" },
      { label: "Wikipedia: Shannon–Hartley theorem", url: "https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem" }
    ],
    tags: ["information theory", "communication", "binary", "sampling", "infinite-compassion"],
    example: false
  },
  {
    id: "cooley-tukey-fft",
    title: "The fast Fourier transform (FFT)",
    creator: "James W. Cooley & John W. Tukey",
    year: 1965,
    country: "United States of America",
    lat: 41.2098, lon: -73.802,
    place: "IBM Research, Yorktown Heights, New York",
    description:
      "James Cooley of IBM Research and John Tukey of Princeton and Bell Labs published the fast Fourier transform in 1965, cutting the work of an N-point Fourier transform from about N² steps to about N log N. Physicist Richard Garwin brought them together, partly to help detect nuclear tests from seismic records. Gauss had found much the same trick around 1805, but it lay unpublished until after his death. The pin is at IBM's Thomas J. Watson Research Center, where Cooley programmed it.",
    links: [
      { label: "Wikipedia: Cooley–Tukey FFT algorithm", url: "https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm" },
      { label: "Wikipedia: James Cooley", url: "https://en.wikipedia.org/wiki/James_Cooley" },
      { label: "Wikipedia: John Tukey", url: "https://en.wikipedia.org/wiki/John_Tukey" }
    ],
    tags: ["math", "computing", "signal", "digital audio", "infinite-compassion"],
    example: false
  },
  {
    id: "schroeder-low-peak-factor",
    title: "Schroeder phases: low-peak-factor signals",
    creator: "Manfred R. Schroeder",
    year: 1970,
    country: "Germany",
    lat: 51.5413, lon: 9.9158,
    place: "Göttingen",
    description:
      "Born in Ahlen, Westphalia, Schroeder took his doctorate at Göttingen, led acoustics and speech research at Bell Labs, and from 1969 was a professor in Göttingen while still working with Bell Labs. His 1970 paper gave the quadratic 'Schroeder phases' that let many sine waves add together without towering peaks, now standard in audio test signals and multi-tone measurement. He also pioneered digital artificial reverberation and invented the number-theory 'Schroeder diffusers' used in concert halls and studios.",
    links: [
      { label: "Wikipedia: Manfred R. Schroeder", url: "https://en.wikipedia.org/wiki/Manfred_R._Schroeder" },
      { label: "Wikipedia: Crest factor", url: "https://en.wikipedia.org/wiki/Crest_factor" },
      { label: "Wikipedia: Diffuser (acoustics)", url: "https://en.wikipedia.org/wiki/Diffuser_(acoustics)" }
    ],
    tags: ["acoustics", "signal", "number theory", "sound design", "infinite-compassion"],
    example: false
  },
  {
    id: "wendy-carlos-tuning",
    title: "Switched-On Bach & Tuning: At the Crossroads",
    creator: "Wendy Carlos",
    year: 1968,
    country: "United States of America",
    lat: 40.7831, lon: -73.9712,
    place: "New York City",
    description:
      "Born in Pawtucket, Rhode Island, Wendy Carlos studied music and physics at Brown and composition at Columbia, and worked closely with Robert Moog (see the Trumansburg pin). Switched-On Bach (1968), made with producer Rachel Elkind on a Moog modular in her New York studio, won three Grammys and brought the synthesizer to the world. On Beauty in the Beast (1986) and in her paper 'Tuning: At the Crossroads' (1987) she explored just intonation and new non-octave scales (alpha, beta and gamma), showing that tuning and timbre belong together.",
    links: [
      { label: "Wikipedia: Wendy Carlos", url: "https://en.wikipedia.org/wiki/Wendy_Carlos" },
      { label: "Wikipedia: Switched-On Bach", url: "https://en.wikipedia.org/wiki/Switched-On_Bach" },
      { label: "Wikipedia: Alpha scale (from Beauty in the Beast)", url: "https://en.wikipedia.org/wiki/Alpha_scale" },
      { label: "Wendy Carlos's official site", url: "https://www.wendycarlos.com/" }
    ],
    tags: ["audio-evolution", "music", "synthesis", "tuning", "infinite-compassion"],
    example: false
  },
  {
    id: "shor-quantum-factoring",
    title: "Shor's algorithm & the quantum Fourier transform",
    creator: "Peter Shor",
    year: 1994,
    country: "United States of America",
    lat: 40.684, lon: -74.401,
    place: "Bell Labs, New Jersey",
    description:
      "Working at AT&T Bell Labs in Murray Hill, Peter Shor showed in 1994 that a quantum computer could factor large numbers and compute discrete logarithms in polynomial time. At its heart is a quantum Fourier transform that finds a hidden period: the mathematics Fourier gave us for heat, now acting on quantum amplitudes. It turned quantum computing into a field and set off the move to post-quantum cryptography. Born in New York City, he is now a professor at MIT.",
    links: [
      { label: "Wikipedia: Peter Shor", url: "https://en.wikipedia.org/wiki/Peter_Shor" },
      { label: "Wikipedia: Shor's algorithm", url: "https://en.wikipedia.org/wiki/Shor%27s_algorithm" },
      { label: "Wikipedia: Quantum Fourier transform", url: "https://en.wikipedia.org/wiki/Quantum_Fourier_transform" }
    ],
    tags: ["computing", "quantum", "math", "infinite-compassion"],
    example: false
  },

  /* ---------- The Infinite Compassion: named in the paper or part of its lineage, but not in its reference list ---------- */
  {
    id: "banneker-clock-almanacs",
    title: "A wooden clock, the almanacs & the survey of the federal capital",
    creator: "Benjamin Banneker",
    year: 1791,
    country: "United States of America",
    lat: 39.2709, lon: -76.7886,
    place: "Oella, Maryland",
    description:
      "Born free in 1731 on his family's farm by the Patapsco River in Baltimore County, near today's Oella, Benjamin Banneker taught himself mathematics and astronomy. Around 1753 he carved a wooden striking clock that kept time for decades. In 1791 he helped Andrew Ellicott survey the boundary of the new federal district (Washington, D.C.), sent Thomas Jefferson his almanac with a letter challenging slavery, and from 1792 published almanacs built on his own astronomical calculations. He sits in the shared-classroom illustration of The Infinite Compassion.",
    links: [
      { label: "Wikipedia: Benjamin Banneker", url: "https://en.wikipedia.org/wiki/Benjamin_Banneker" }
    ],
    tags: ["math", "astronomy", "invention", "teaching", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "hartley-transmission-of-information",
    title: "Transmission of Information (measuring information)",
    creator: "Ralph Hartley",
    year: 1928,
    country: "United States of America",
    lat: 40.7369, lon: -74.0089,
    place: "Bell Labs West Street, New York City",
    description:
      "Working at Bell Labs' West Street headquarters in Manhattan, the Nevada-born Hartley published Transmission of Information (1928), the first attempt to measure information mathematically: the amount grows with the logarithm of the number of possible messages. He is the 'Hartley' in the Shannon–Hartley theorem that The Infinite Compassion uses to count bits per pixel, and a unit of information, the hartley, is named after him. He also invented the Hartley oscillator (1915) and the Hartley transform (1942).",
    links: [
      { label: "Wikipedia: Ralph Hartley", url: "https://en.wikipedia.org/wiki/Ralph_Hartley" },
      { label: "Wikipedia: Shannon–Hartley theorem", url: "https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem" },
      { label: "Wikipedia: Hartley (unit)", url: "https://en.wikipedia.org/wiki/Hartley_(unit)" }
    ],
    tags: ["information theory", "communication", "signal", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "kotelnikov-sampling-theorem",
    title: "The sampling theorem (1933)",
    creator: "Vladimir Kotelnikov",
    year: 1933,
    country: "Russia",
    lat: 55.7558, lon: 37.6173,
    place: "Moscow",
    description:
      "In a 1933 report in Moscow, Vladimir Kotelnikov, a young engineer from the Moscow Power Engineering Institute, proved that any band-limited signal can be rebuilt exactly from samples taken at twice its highest frequency, years before Shannon's 1949 version. Written in Russian, it went largely unnoticed in the West for decades; today the result is often credited jointly to Whittaker, Nyquist, Kotelnikov and Shannon. Born in Kazan, he later led Soviet radar studies of the planets.",
    links: [
      { label: "Wikipedia: Vladimir Kotelnikov", url: "https://en.wikipedia.org/wiki/Vladimir_Kotelnikov" },
      { label: "Wikipedia: Nyquist–Shannon sampling theorem", url: "https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem" }
    ],
    tags: ["signal", "sampling", "communication", "digital audio", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "morlet-wavelets",
    title: "Wavelets & the Morlet wavelet",
    creator: "Jean Morlet (with Alex Grossmann)",
    year: 1984,
    country: "France",
    lat: 43.2965, lon: 5.3698,
    place: "Marseille",
    description:
      "Jean Morlet, a geophysicist at the French oil company Elf Aquitaine, wanted to read seismic echoes that the fixed window of the short-time Fourier transform blurred. Around 1981 he began analysing them with stretched and shifted copies of one Gaussian-windowed wave, which he called ondelettes, 'little waves'. With theoretical physicist Alex Grossmann at the Centre de Physique Théorique in Marseille he showed the transform could be inverted exactly (1984), starting the wavelet revolution that runs through JPEG 2000 and modern signal analysis. The Morlet wavelet is the analytic core of the Ramanujan Chime.",
    links: [
      { label: "Wikipedia: Jean Morlet", url: "https://en.wikipedia.org/wiki/Jean_Morlet" },
      { label: "Wikipedia: Morlet wavelet", url: "https://en.wikipedia.org/wiki/Morlet_wavelet" },
      { label: "Wikipedia: Continuous wavelet transform", url: "https://en.wikipedia.org/wiki/Continuous_wavelet_transform" }
    ],
    tags: ["signal", "waves", "math", "geophysics", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "narayana-cows-supergolden",
    title: "Gaṇita Kaumudī & Narayana's cows (the supergolden ratio)",
    creator: "Narayana Pandita",
    year: 1356,
    country: "India",
    lat: 25.3176, lon: 82.9739,
    place: "Northern India (symbolic pin at Varanasi)",
    description:
      "In his Gaṇita Kaumudī ('Moonlight of Mathematics', 1356) Narayana Pandita posed a herd problem: a cow has a calf every year, and each calf starts doing the same from its fourth year. The herd counts 1, 1, 1, 2, 3, 4, 6, 9, 13, 19, 28 and onward (each the sum of the term before and the one three back) grow by the supergolden ratio ψ ≈ 1.4656, the 3D equilibrium of The Infinite Compassion, and 19 is the Chime's default Order N. Little is known of his life beyond signs that he worked in northern India, so this pin sits at Varanasi, a historic centre of Sanskrit learning, only as a symbol.",
    links: [
      { label: "Wikipedia: Narayana Pandita", url: "https://en.wikipedia.org/wiki/Narayana_Pandita_(mathematician)" },
      { label: "OEIS A000930: Narayana's cows sequence", url: "https://oeis.org/A000930" },
      { label: "Wikipedia: Supergolden ratio", url: "https://en.wikipedia.org/wiki/Supergolden_ratio" }
    ],
    tags: ["math", "number theory", "ratios", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "macdonald-sstv",
    title: "Slow-scan television (SSTV)",
    creator: "Copthorne Macdonald",
    year: 1957,
    country: "United States of America",
    lat: 38.0307, lon: -84.504,
    place: "University of Kentucky, Lexington",
    description:
      "In 1957 Copthorne Macdonald, an engineering student and radio amateur at the University of Kentucky, read about Bell Labs' picture-phone experiments and realised a still picture could fit through an ordinary voice channel if it was sent slowly enough. He built slow-scan television as an independent project and described it in QST in 1958. Amateurs still trade SSTV pictures today, including ones sent down from the International Space Station, and The Infinite Compassion's Visual OFDM rethinks the same idea across many parallel tones.",
    links: [
      { label: "Wikipedia: Slow-scan television", url: "https://en.wikipedia.org/wiki/Slow-scan_television" }
    ],
    tags: ["radio", "image", "signal", "invention", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "chang-ofdm",
    title: "Orthogonal frequency-division multiplexing (OFDM)",
    creator: "Robert W. Chang",
    year: 1966,
    country: "United States of America",
    lat: 40.3668, lon: -74.1716,
    place: "Bell Labs Holmdel, New Jersey",
    description:
      "Robert W. Chang of Bell Labs showed in 1966 how to send many data streams side by side on overlapping but orthogonal carriers without them interfering, and his patent for an orthogonal frequency multiplex system was granted in 1970. Weinstein and Ebert showed in 1971 that it could be done with the discrete Fourier transform, and today OFDM carries Wi-Fi, 4G and 5G, digital TV and DAB radio. ItWave's Visual OFDM borrows its spirit.",
    links: [
      { label: "Wikipedia: Orthogonal frequency-division multiplexing", url: "https://en.wikipedia.org/wiki/Orthogonal_frequency-division_multiplexing" },
      { label: "US Patent 3,488,445 (Google Patents)", url: "https://patents.google.com/patent/US3488445A/en" }
    ],
    tags: ["radio", "communication", "signal", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "daphne-oram-oramics",
    title: "Oramics: drawn sound",
    creator: "Daphne Oram",
    year: "1960s",
    country: "United Kingdom",
    lat: 51.3337, lon: 0.3191,
    place: "Fairseat, Kent",
    description:
      "Daphne Oram co-founded the BBC Radiophonic Workshop in 1958, then left to set up her own studio at Tower Folly, a converted oast house in Fairseat, Kent. There, helped by a Gulbenkian Foundation grant, she built the Oramics machine: you draw shapes on strips of 35mm film, and photocells read the drawings as pitch, loudness and timbre. Drawing a picture to make a sound is the same road ItWave travels (see also Murzin's ANS synthesizer in Moscow). The machine is now in the Science Museum in London.",
    links: [
      { label: "Wikipedia: Daphne Oram", url: "https://en.wikipedia.org/wiki/Daphne_Oram" },
      { label: "Wikipedia: Oramics", url: "https://en.wikipedia.org/wiki/Oramics" },
      { label: "The Daphne Oram Trust", url: "https://www.daphneoram.org/" }
    ],
    tags: ["audio-evolution", "synthesis", "sound design", "invention", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "cavalieri-indivisibles",
    title: "Geometria indivisibilibus & Cavalieri's principle",
    creator: "Bonaventura Cavalieri",
    year: 1635,
    country: "Italy",
    lat: 44.4949, lon: 11.3426,
    place: "Bologna",
    description:
      "Born in Milan and professor of mathematics at the University of Bologna from 1629, Cavalieri published Geometria indivisibilibus (1635), imagining solids as stacks of infinitely thin parallel slices. His principle—that two solids with equal cross-sectional areas at every height have equal volume—bridged Archimedes' geometry and integral calculus, and gives the Ramanujan Chime its exact slice-by-slice hollow-sphere decomposition.",
    links: [
      { label: "Wikipedia: Bonaventura Cavalieri", url: "https://en.wikipedia.org/wiki/Bonaventura_Cavalieri" },
      { label: "Wikipedia: Cavalieri's principle", url: "https://en.wikipedia.org/wiki/Cavalieri%27s_principle" }
    ],
    tags: ["math", "geometry", "calculus", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "laplace-transform",
    title: "The Laplace transform & Théorie analytique des probabilités",
    creator: "Pierre-Simon Laplace",
    year: 1812,
    country: "France",
    lat: 48.8566, lon: 2.3522,
    place: "Paris",
    description:
      "Working in Paris alongside Lagrange and Fourier, Pierre-Simon Laplace developed the integral transform that now bears his name in his 1812 treatise on probability (building on earlier work from 1785). By replacing pure oscillation iω with complex frequency s = σ + iω, the Laplace transform captures both exponential growth/decay and oscillation in one stroke—the exact mathematics uniting radial breathing and pitch in the Ramanujan Chime.",
    links: [
      { label: "Wikipedia: Pierre-Simon Laplace", url: "https://en.wikipedia.org/wiki/Pierre-Simon_Laplace" },
      { label: "Wikipedia: Laplace transform", url: "https://en.wikipedia.org/wiki/Laplace_transform" }
    ],
    tags: ["math", "physics", "waves", "signal", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "klein-four-group",
    title: "The Klein four-group (Vierergruppe) & the Erlangen program",
    creator: "Felix Klein",
    year: 1884,
    country: "Germany",
    lat: 51.3397, lon: 12.3731,
    place: "Leipzig",
    description:
      "While teaching at the University of Leipzig, Felix Klein published his 1884 Lectures on the Icosahedron and named the Vierergruppe—the Klein four-group V₄, the four-element symmetry group of flips and half-turns where every move is its own inverse. Earlier at Erlangen (1872) he had unified geometry through symmetry groups, and in The Infinite Compassion V₄ governs the four zero-cost polarity twins {P, −P, P̄, −P̄} across 1D registers, 2D spectrograms and 3D phasors.",
    links: [
      { label: "Wikipedia: Felix Klein", url: "https://en.wikipedia.org/wiki/Felix_Klein" },
      { label: "Wikipedia: Klein four-group", url: "https://en.wikipedia.org/wiki/Klein_four-group" }
    ],
    tags: ["math", "geometry", "symmetry", "algebra", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "cramer-rao-bound",
    title: "The Cramér–Rao lower bound",
    creator: "C. R. Rao & Harald Cramér",
    year: 1945,
    country: "India",
    lat: 22.5726, lon: 88.3639,
    place: "Kolkata (Calcutta)",
    description:
      "At the University of Calcutta in 1945, C. R. Rao proved a fundamental speed limit for measurement: no unbiased estimator can pin down a parameter more sharply than the inverse of the Fisher information. Harald Cramér in Stockholm published the same bound independently in 1946. In The Infinite Compassion it marks the precision ceiling for Tier-2 parametric Seed DNA recovery beyond blind spectrogram bin widths.",
    links: [
      { label: "Wikipedia: Cramér–Rao bound", url: "https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound" },
      { label: "Wikipedia: C. R. Rao", url: "https://en.wikipedia.org/wiki/C._R._Rao" },
      { label: "Wikipedia: Harald Cramér", url: "https://en.wikipedia.org/wiki/Harald_Cram%C3%A9r" }
    ],
    tags: ["math", "statistics", "information theory", "signal", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "gray-reflected-binary-code",
    title: "Reflected binary code (Gray code)",
    creator: "Frank Gray",
    year: 1947,
    country: "United States of America",
    lat: 40.684, lon: -74.401,
    place: "Bell Labs, New Jersey",
    description:
      "In a 1947 Bell Labs patent application (granted 1953) for pulse-code communication, physicist Frank Gray described a 'reflected binary code' in which every step from one number to the next flips only a single bit, preventing glitchy readings on mechanical encoders and early vacuum-tube converters. BitWave uses the same XOR-neighbor structure (H ⊕ rol(H, 4)) as its spatial Gray edge derivative.",
    links: [
      { label: "Wikipedia: Gray code", url: "https://en.wikipedia.org/wiki/Gray_code" },
      { label: "Wikipedia: Frank Gray (researcher)", url: "https://en.wikipedia.org/wiki/Frank_Gray_(researcher)" }
    ],
    tags: ["binary", "signal", "computing", "communication", "infinite-compassion-lineage"],
    example: false
  },
  {
    id: "bohlen-golden-scale",
    title: "The 833-cents golden scale & the Bohlen–Pierce scale",
    creator: "Heinz Bohlen",
    year: 1978,
    country: "Germany",
    lat: 53.5511, lon: 9.9937,
    place: "Hamburg",
    description:
      "Working in Hamburg as a microwave electronics engineer, Heinz Bohlen explored microtonal scales built from combination tones rather than the traditional 2:1 octave—developing the 13-step Bohlen–Pierce scale (1972, published 1978) and the 833-cents scale, whose repeating interval converges on the golden ratio φ ≈ 1.618. That 833.1-cent interval is the exact 2D Archimedes-slice equilibrium (λ = 1/2) in The Infinite Compassion.",
    links: [
      { label: "Wikipedia: Bohlen–Pierce scale", url: "https://en.wikipedia.org/wiki/Bohlen%E2%80%93Pierce_scale" },
      { label: "Wikipedia: 833 cents scale", url: "https://en.wikipedia.org/wiki/833_cents_scale" }
    ],
    tags: ["music-and-math", "tuning", "scales", "ratios", "infinite-compassion-lineage"],
    example: false
  },

  /* ---------- Starter examples (swap these for your own!) ---------- */
  {
    id: "theremin",
    title: "The theremin",
    creator: "Leon Theremin (Lev Termen)",
    year: 1920,
    country: "Russia",
    lat: 59.9311, lon: 30.3609,
    place: "St. Petersburg",
    description:
      "An instrument played without touching it: your hands shape pitch and volume in the air. Invented in Petrograd (now St. Petersburg) in 1920, patented in 1928.",
    links: [
      { label: "Wikipedia: Theremin", url: "https://en.wikipedia.org/wiki/Theremin" },
      { label: "Wikipedia: Leon Theremin", url: "https://en.wikipedia.org/wiki/Leon_Theremin" }
    ],
    tags: ["music", "sound design", "invention"],
    example: true
  },
  {
    id: "chowning-fm-synthesis",
    title: "FM synthesis",
    creator: "John Chowning",
    year: 1967,
    country: "United States of America",
    lat: 37.4275, lon: -122.1697,
    place: "Stanford",
    description:
      "Chowning discovered at Stanford that one oscillator bending another's frequency makes rich, bell-like spectra from almost no math — a shortcut that later powered a generation of digital synths.",
    links: [
      { label: "Wikipedia: FM synthesis", url: "https://en.wikipedia.org/wiki/Frequency_modulation_synthesis" },
      { label: "Wikipedia: John Chowning", url: "https://en.wikipedia.org/wiki/John_Chowning" }
    ],
    tags: ["music", "sound design", "synthesis", "math"],
    example: true
  }
];

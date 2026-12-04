/* ============================================================
   EVERYDAY EARTH — the quiet machinery tour.
   Eight everyday systems that only work because countries and
   people cooperate, plus the cover and the thank-you card.
   Arcs are great-circle connections drawn on the globe; view is
   where the camera sits; ring is where the pulse sits.
   ============================================================ */

window.EVERYDAY_EARTH = {
  schemaVersion: 1,

  intro: {
    kicker: 'Everyday Earth',
    title: 'The quiet machinery',
    body:
      'A plane is handed from one country\u2019s sky to the next. A forecast is stitched together from satellites owned by a dozen nations. A letter in any script finds its way. None of it is automatic, and almost none of it makes the news \u2014 it is just people, mostly at night. Eight everyday proofs that we can get along.',
    cta: 'Begin'
  },

  stops: [
    {
      id: 'atc',
      title: 'The handoff at 30\u00b0 west',
      place: 'Gander, Newfoundland \u2194 Prestwick, Scotland',
      view: { lat: 50, lng: -30, altitude: 1.85 },
      ring: { lat: 52, lng: -30 },
      body:
        'Tonight, a few hundred aircraft are crossing the North Atlantic on tracks agreed that morning. At 30\u00b0 west, Gander Oceanic in Newfoundland passes each one to Shanwick Oceanic in Scotland. No border post, no announcement \u2014 just a controller\u2019s voice, and the flight is someone else\u2019s to look after.',
      thanks: 'Thank you to the controllers, the pilots, the dispatchers and the radio operators who make sure a plane from anywhere lands safely \u2014 and who keep watch over empty water.',
      links: [
        { label: 'North Atlantic tracks', url: 'https://en.wikipedia.org/wiki/North_Atlantic_Tracks' },
        { label: 'Shanwick Oceanic', url: 'https://en.wikipedia.org/wiki/Shanwick_Oceanic_Control' }
      ],
      arcs: [
        { from: [40.64, -73.78], to: [51.47, -0.45] },   // JFK -> Heathrow
        { from: [43.68, -79.62], to: [50.04, 8.56] }     // Toronto -> Frankfurt
      ]
    },
    {
      id: 'icao',
      title: 'One checklist, every country',
      place: 'Montreal, Canada',
      view: { lat: 42, lng: -60, altitude: 2.0 },
      ring: { lat: 45.47, lng: -73.74 },
      body:
        'A plane built in Toulouse, flown by a crew from six countries, lands in Seoul at three in the morning. The runway lights, the words \u201ccleared to land\u201d, the altimeter setting, the maintenance log \u2014 all of it follows standards agreed in Montreal by 193 states. That is why a phrase book, a spare part and a checklist can be understood on the other side of the world.',
      thanks: 'Thank you to the people who write, translate, teach and inspect those standards \u2014 and to everyone who follows them at 3 a.m.',
      links: [
        { label: 'ICAO', url: 'https://www.icao.int/about-icao' },
        { label: 'Convention on International Civil Aviation', url: 'https://en.wikipedia.org/wiki/Convention_on_International_Civil_Aviation' }
      ],
      arcs: [
        { from: [45.47, -73.74], to: [43.60, 1.44] },    // Montreal -> Toulouse
        { from: [45.47, -73.74], to: [47.45, -122.31] }, // Montreal -> Seattle
        { from: [45.47, -73.74], to: [1.36, 103.99] }    // Montreal -> Singapore
      ]
    },
    {
      id: 'weather',
      title: 'The forecast is a group project',
      place: 'Darmstadt, Germany \u2014 with Washington, Tokyo and Beijing',
      view: { lat: 48, lng: 30, altitude: 2.15 },
      ring: { lat: 49.87, lng: 8.65 },
      body:
        'The forecast on your phone is stitched together from satellites operated by Europe, the United States, Japan, China, India and others, plus weather balloons, ships and aircraft, shared through the World Meteorological Organization. No single country can see the whole sky. Every model run is a potluck.',
      thanks: 'Thank you to the satellite operators, the forecasters, the balloon teams and the people who keep the data open.',
      links: [
        { label: 'EUMETSAT', url: 'https://www.eumetsat.int/' },
        { label: 'World Meteorological Organization', url: 'https://wmo.int/' }
      ],
      arcs: [
        { from: [49.87, 8.65], to: [38.85, -76.93] },    // Darmstadt -> NOAA
        { from: [49.87, 8.65], to: [35.68, 139.69] },    // Darmstadt -> Tokyo
        { from: [49.87, 8.65], to: [39.90, 116.41] }     // Darmstadt -> Beijing
      ]
    },
    {
      id: 'polio',
      title: 'The last mile of a vaccine',
      place: 'Geneva, Switzerland \u2014 with Karachi and Abuja',
      view: { lat: 22, lng: 35, altitude: 2.15 },
      ring: { lat: 46.20, lng: 6.14 },
      body:
        'In 1988, polio paralysed about 350,000 children a year. A coalition of health ministries, WHO, UNICEF, Rotary and millions of vaccinators pushed it down to twelve reported cases in 2023, in two countries. The vaccine has to stay cold from a factory in one country to a doorstep in another \u2014 often carried the last mile on foot.',
      thanks: 'Thank you to the vaccinators who walk that last mile, the lab staff who test each sample, and the parents who open the door.',
      links: [
        { label: 'Global Polio Eradication Initiative', url: 'https://polioeradication.org/' },
        { label: 'Polio today', url: 'https://polioeradication.org/about-polio/' }
      ],
      arcs: [
        { from: [46.20, 6.14], to: [24.86, 67.00] },     // Geneva -> Karachi
        { from: [46.20, 6.14], to: [9.08, 7.40] }        // Geneva -> Abuja
      ]
    },
    {
      id: 'iss',
      title: 'Fifteen nations, one orbit',
      place: 'Houston, United States \u2194 Moscow, Russia \u2014 and Munich, Tsukuba, Saint-Hubert',
      view: { lat: 40, lng: -30, altitude: 2.3 },
      ring: { lat: 29.55, lng: -95.10 },
      body:
        'The International Space Station has had people aboard continuously since November 2000. Five partners \u2014 the United States, Russia, Europe, Japan and Canada \u2014 built modules that dock together and life-support systems that have to agree. When a solar array needs a spacewalk, the procedures have to be agreed in more than one language.',
      thanks: 'Thank you to the flight controllers in Houston, Moscow, Munich, Tsukuba and Saint-Hubert, and to the crews who fix things in the dark.',
      links: [
        { label: 'NASA: International Space Station', url: 'https://www.nasa.gov/international-space-station/' },
        { label: 'ESA: ISS', url: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station' }
      ],
      arcs: [
        { from: [29.55, -95.10], to: [55.76, 37.62] },   // Houston -> Moscow
        { from: [29.55, -95.10], to: [48.09, 11.28] },   // Houston -> Munich
        { from: [29.55, -95.10], to: [36.08, 140.08] },  // Houston -> Tsukuba
        { from: [29.55, -95.10], to: [45.52, -73.42] }   // Houston -> Saint-Hubert
      ]
    },
    {
      id: 'seeds',
      title: 'A backup for dinner',
      place: 'Svalbard, Norway \u2014 and Aleppo, Syria',
      view: { lat: 72, lng: 5, altitude: 1.75 },
      ring: { lat: 78.24, lng: 15.49 },
      body:
        'Inside a mountain in Svalbard, at \u221218 \u00b0C, are more than a million seed samples from almost every country: a backup, not a library. In 2015, as war reached Aleppo, the genebank there asked for its seeds back. They were regrown in Lebanon and Morocco, and by 2017 some were on their way back into the vault. The vault is only as useful as the people who keep growing the seeds outside it.',
      thanks: 'Thank you to the seed savers, the genebank staff and the farmers who kept those varieties alive in the first place.',
      links: [
        { label: 'Svalbard Global Seed Vault', url: 'https://www.seedvault.no/' },
        { label: 'ICARDA: seeds return', url: 'https://icarda.org/media/news/icarda-returns-seeds-tomorrow-svalbard-vault' }
      ],
      arcs: [
        { from: [78.24, 15.49], to: [36.20, 37.13] }     // Svalbard -> Aleppo
      ]
    },
    {
      id: 'post',
      title: 'Any script, any border',
      place: 'Bern, Switzerland',
      view: { lat: 28, lng: 40, altitude: 2.3 },
      ring: { lat: 46.95, lng: 7.45 },
      body:
        'A letter addressed in Japanese, posted in Osaka, reaches a village in Kenya. Along the way it is sorted by machines, flown across an ocean, cleared by customs \u2014 under a treaty signed in Bern in 1874 that made the member countries one postal territory. One of the oldest international organisations still running is also one of the least noticed.',
      thanks: 'Thank you to the postal workers, the sorters, the pilots and the customs officers who move a stranger\u2019s letter as if it were their own.',
      links: [
        { label: 'Universal Postal Union', url: 'https://www.upu.int/' },
        { label: 'Treaty of Bern, 1874', url: 'https://en.wikipedia.org/wiki/Treaty_of_Berne' }
      ],
      arcs: [
        { from: [46.95, 7.45], to: [40.71, -74.01] },    // Bern -> New York
        { from: [46.95, 7.45], to: [-1.29, 36.82] },     // Bern -> Nairobi
        { from: [46.95, 7.45], to: [35.68, 139.69] }     // Bern -> Tokyo
      ]
    },
    {
      id: 'measure',
      title: 'The same metre, everywhere',
      place: 'S\u00e8vres, France',
      view: { lat: 46, lng: 12, altitude: 2.05 },
      ring: { lat: 48.82, lng: 2.22 },
      body:
        'The metre, the kilogram, the second, the volt: the world\u2019s measurements trace back to agreements kept in S\u00e8vres, outside Paris, since 1875. It is why a spare part made in one country fits a machine made in another, why a dose of medicine is the same everywhere, and why a clock in orbit can tell you where you are.',
      thanks: 'Thank you to the metrologists, the calibration labs and everyone who checks an instrument so that a stranger can trust it.',
      links: [
        { label: 'BIPM', url: 'https://www.bipm.org/' },
        { label: 'Metre Convention', url: 'https://en.wikipedia.org/wiki/Metre_Convention' }
      ],
      arcs: [
        { from: [48.82, 2.22], to: [39.14, -77.22] },    // Sevres -> NIST
        { from: [48.82, 2.22], to: [52.27, 10.53] },     // Sevres -> PTB
        { from: [48.82, 2.22], to: [36.08, 140.08] }     // Sevres -> NMIJ
      ]
    }
  ],

  outro: {
    kicker: 'Thank you',
    title: 'Thank you, night shift',
    body:
      'None of this has a headline. It has a night shift: the controller at 3 a.m., the forecaster watching one more run, the vaccinator walking the last mile, the seed saver, the sorter, the person who checks the instrument. We share a planet by sharing the work. Tonight, somewhere, a plane will land because a lot of people we will never meet did their job.',
    thanks:
      'Thank you to the controllers, the forecasters, the vaccinators, the flight controllers, the seed savers, the postal workers, the metrologists \u2014 and everyone who keeps a promise at 3 a.m.',
    cta: 'Back to the globe'
  }
};

/* Everyday Earth — the quiet machinery tour.
   Content lives in data/everyday.js; this file draws the arcs and drives the cards. */
(function () {
  'use strict';

  var DATA = window.EVERYDAY_EARTH;
  var $ = function (id) { return document.getElementById(id); };
  var btn = $('everydayBtn'), story = $('story'), globeEl = $('globe');

  if (!btn || !story || !globeEl) return;
  if (!DATA || !Array.isArray(DATA.stops) || !DATA.stops.length) { btn.hidden = true; return; }

  var STOPS = DATA.stops;
  var N = STOPS.length;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isOpen = false;
  var idx = -1;              // -1 cover, 0..N-1 stops, N outro
  var hideTimer = null;
  var layersReady = false;
  var wasRotating = null;

  var els = {
    kicker: $('storyKicker'), title: $('storyTitle'), place: $('storyPlace'),
    body: $('storyBody'), thanks: $('storyThanks'), links: $('storyLinks'),
    prev: $('storyPrev'), next: $('storyNext'), close: $('storyClose'),
    progress: $('storyProgress'), bar: $('storyBar'), count: $('storyCount')
  };

  function world() {
    return window.citationGlobe && window.citationGlobe.world;
  }

  function stopIndex(id) {
    for (var i = 0; i < N; i += 1) if (STOPS[i].id === id) return i;
    return -1;
  }

  function hashFor(i) {
    if (i < 0) return '#everyday';
    if (i >= N) return '#everyday/thank-you';
    return '#everyday/' + STOPS[i].id;
  }

  function parseHash() {
    var h = decodeURIComponent((location.hash || '').slice(1));
    if (h === 'everyday') return { open: true, idx: -1 };
    if (h.indexOf('everyday/') === 0) {
      var id = h.slice('everyday/'.length);
      if (id === 'thank-you') return { open: true, idx: N };
      var i = stopIndex(id);
      if (i >= 0) return { open: true, idx: i };
    }
    return { open: false, idx: -1 };
  }

  /* ---------- Globe layers (arcs + the pulse at the current stop) ---------- */
  function arcData() {
    var out = [];
    STOPS.forEach(function (s) {
      (s.arcs || []).forEach(function (a) {
        out.push({
          startLat: a.from[0], startLng: a.from[1], endLat: a.to[0], endLng: a.to[1],
          stopId: s.id, label: s.title
        });
      });
    });
    return out;
  }
  var ARCS = arcData();

  function ensureLayers() {
    var w = world();
    if (!w || layersReady) return;
    layersReady = true;
    w.arcsData([])
      .arcStartLat(function (d) { return d.startLat; })
      .arcStartLng(function (d) { return d.startLng; })
      .arcEndLat(function (d) { return d.endLat; })
      .arcEndLng(function (d) { return d.endLng; })
      .arcColor(function () { return 'rgba(130,205,255,0.55)'; })
      .arcStroke(0.7)
      .arcAltitudeAutoScale(0.4)
      .arcDashLength(0.38)
      .arcDashGap(0.18)
      .arcDashAnimateTime(reduced ? 0 : 6400)
      .arcsTransitionDuration(700)
      .arcLabel(function (d) { return '<div class="tip">' + d.label + '</div>'; })
      .onArcClick(function (d) { var i = stopIndex(d.stopId); if (i >= 0) goTo(i); })
      .onArcHover(function (d) { globeEl.classList.toggle('hovering', !!d); });

    w.labelsData([])
      .labelText(function () { return ''; })
      .labelSize(0)
      .labelDotRadius(function (d) { return d.r; })
      .labelColor(function (d) { return d.c; })
      .labelAltitude(function (d) { return d.a; })
      .labelResolution(3);
  }

  function showArcs(on) {
    var w = world();
    if (!w) return;
    w.arcsData(on ? ARCS : []);
  }

  function showBeacon(stop) {
    var w = world();
    if (!w) return;
    w.labelsData(stop ? [
      { lat: stop.ring.lat, lng: stop.ring.lng, r: 2.8, a: 0.012, c: 'rgba(255,222,110,0.10)' },
      { lat: stop.ring.lat, lng: stop.ring.lng, r: 1.2, a: 0.014, c: 'rgba(3,12,30,0.55)' },
      { lat: stop.ring.lat, lng: stop.ring.lng, r: 0.62, a: 0.016, c: 'rgba(255,240,180,1)' }
    ] : []);
  }

  /* ---------- Camera ---------- */
  function frameFor(i) {
    if (i < 0 || i >= N) {
      return { lat: 20, lng: 10, altitude: window.innerWidth < window.innerHeight ? 3.1 : 2.55 };
    }
    var v = STOPS[i].view;
    var out = { lat: v.lat, lng: v.lng, altitude: v.altitude };
    // The story card sits at the bottom; lift the target into the free part of the view.
    if (window.innerWidth < 760) { out.lat = Math.max(-78, out.lat - 18); out.altitude += 0.3; }
    return out;
  }
  function flyTo(i) {
    var w = world();
    if (!w) return;
    if (document.body.dataset.globeReady !== 'true') return; // re-flown when the globe reports ready
    try { w.pointOfView(frameFor(i), reduced ? 0 : 1500); } catch (e) { /* ignore */ }
  }
  document.addEventListener('citation-globe:ready', function () { if (isOpen) flyTo(idx); });

  /* ---------- Card rendering ---------- */
  function clearLinks() { els.links.textContent = ''; }

  function addLink(link) {
    var a = document.createElement('a');
    a.className = 'link-pill';
    a.href = /^https?:\/\//i.test(link.url) ? link.url : '#';
    a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = link.label;
    els.links.appendChild(a);
  }

  function render(i) {
    var cover = i < 0, outro = i >= N;
    var item = cover ? DATA.intro : (outro ? DATA.outro : STOPS[i]);

    els.kicker.textContent = cover ? item.kicker : (outro ? item.kicker : 'Everyday Earth \u00b7 ' + (i + 1) + ' / ' + N);
    els.title.textContent = item.title;
    els.body.textContent = item.body;

    els.place.hidden = cover;
    els.place.textContent = item.place || '';

    els.thanks.hidden = !item.thanks;
    els.thanks.textContent = item.thanks || '';

    clearLinks();
    if (!cover && !outro && Array.isArray(item.links)) item.links.forEach(addLink);
    if (outro && window.citationGlobe && window.citationGlobe.fork) {
      var f = document.createElement('button');
      f.type = 'button'; f.className = 'story-fork';
      f.textContent = 'Fork this globe \u2192';
      f.addEventListener('click', function () {
        close();
        try { window.citationGlobe.fork.open(); } catch (e) { /* ignore */ }
      });
      els.links.appendChild(f);
    }
    els.links.hidden = !els.links.childNodes.length;

    els.prev.hidden = cover;
    els.next.textContent = cover ? (DATA.intro.cta || 'Begin') : (outro ? (DATA.outro.cta || 'Back to the globe') : 'Next');

    els.progress.hidden = cover;
    var step = cover ? 0 : (outro ? N : i + 1);
    els.count.textContent = step + ' / ' + N;
    if (els.bar) els.bar.style.width = (N ? (step / N) * 100 : 0) + '%';

    els.next.classList.toggle('done', outro);
  }

  function goTo(i, opts) {
    opts = opts || {};
    if (i < -1) i = -1;
    if (i > N) i = N;
    idx = i;
    render(i);
    flyTo(i);
    showBeacon(i >= 0 && i < N ? STOPS[i] : null);
    if (!opts.keepHash) {
      try { history.replaceState(null, '', hashFor(i)); } catch (e) { /* file:// */ }
    }
  }

  /* ---------- Open / close ---------- */
  function openAt(i, opts) {
    opts = opts || {};
    if (isOpen) { goTo(i); return; }
    isOpen = true;
    idx = i;

    if (window.citationGlobe && typeof window.citationGlobe.closePanel === 'function') {
      try { window.citationGlobe.closePanel(); } catch (e) { /* ignore */ }
    }
    if (window.citationGlobe && window.citationGlobe.fork) {
      try { window.citationGlobe.fork.close(); } catch (e) { /* ignore */ }
    }

    ensureLayers();
    showArcs(true);
    document.body.classList.add('everyday-on');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Close the Everyday Earth tour');
    clearTimeout(hideTimer);
    story.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { story.classList.add('open'); });
    });
    if (window.citationGlobe && window.citationGlobe.sfx) {
      try { window.citationGlobe.sfx('open'); } catch (e) { /* ignore */ }
    }
    goTo(i, opts);
    var w = world();
    if (w) {
      try {
        if (wasRotating === null) wasRotating = w.controls().autoRotate;
        w.controls().autoRotate = false;
      } catch (e) { /* ignore */ }
    }
    setTimeout(function () { story.focus({ preventScroll: true }); }, 60);
  }

  function close(opts) {
    opts = opts || {};
    if (!isOpen) return;
    isOpen = false;
    story.classList.remove('open');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { if (!isOpen) story.hidden = true; }, 280);
    document.body.classList.remove('everyday-on');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Open the Everyday Earth tour');
    showArcs(false);
    showBeacon(null);
    if (window.citationGlobe && window.citationGlobe.sfx) {
      try { window.citationGlobe.sfx('close'); } catch (e) { /* ignore */ }
    }
    if (!opts.keepHash) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      var w = world();
      if (w && wasRotating !== null) { try { w.controls().autoRotate = wasRotating; } catch (e) { /* ignore */ } }
      btn.focus({ preventScroll: true });
    }
    wasRotating = null;
  }

  function next() {
    if (idx >= N) { close(); return; }
    goTo(idx + 1);
  }
  function prev() { goTo(idx - 1); }

  /* ---------- Events ---------- */
  btn.addEventListener('click', function () {
    if (isOpen) close(); else openAt(-1);
  });
  els.close.addEventListener('click', function () { close(); });
  els.next.addEventListener('click', next);
  els.prev.addEventListener('click', prev);

  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); prev(); }
  });

  // Clicking a country or an inspiration closes the tour (the info panel takes over).
  document.addEventListener('citation-globe:country-open', function () { close({ keepHash: true }); });

  window.addEventListener('hashchange', function () {
    var h = parseHash();
    if (h.open) { if (!isOpen) openAt(h.idx, { keepHash: true }); }
    else if (isOpen) close({ keepHash: true });
  });

  var initial = parseHash();
  if (initial.open) setTimeout(function () { if (!isOpen) openAt(initial.idx, { keepHash: true }); }, 300);

  /* ---------- Public surface ---------- */
  var api = {
    open: function (id) {
      var i = -1;
      if (typeof id === 'number') i = id;
      else if (typeof id === 'string') i = stopIndex(id);
      openAt(i);
    },
    close: close,
    next: next,
    prev: prev,
    goTo: goTo,
    isOpen: function () { return isOpen; },
    index: function () { return idx; },
    stops: STOPS,
    data: DATA
  };
  if (window.citationGlobe) window.citationGlobe.everyday = api;
  else window.citationGlobe = { everyday: api };
  document.body.setAttribute('data-everyday-ready', 'true');
})();

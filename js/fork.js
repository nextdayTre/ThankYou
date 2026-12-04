/* Citation Globe — "Fork this globe" panel.
   Copy-paste kit lives in data/fork-kit.js; this file only wires it up. */
(function () {
  'use strict';

  var KIT = window.CITATION_GLOBE_FORK;

  var $ = function (id) { return document.getElementById(id); };
  var btn = $('forkBtn'), panel = $('forkPanel'), backdrop = $('forkBackdrop'),
      closeBtn = $('forkClose'), statusEl = $('forkStatus'),
      copyPromptBtn = $('forkCopyPrompt'), starterBtn = $('forkCopyStarter'),
      downloadPromptBtn = $('forkDownloadPrompt'), downloadStarterBtn = $('forkDownloadStarter');

  if (!btn || !panel || !backdrop) return;
  if (!KIT) { btn.hidden = true; return; }

  var isOpen = false;
  var savedHash = null;
  var hideTimer = null;
  var statusTimer = null;

  /* ---------- Fill the panel from the kit (one source of truth) ---------- */
  $('forkPromptText').textContent = KIT.prompt;
  if ($('forkRepoLink')) $('forkRepoLink').href = KIT.forkUrl;
  if ($('forkZipLink')) $('forkZipLink').href = KIT.zipUrl;

  // Machine-readable copy for an agent that reads the page instead of clicking.
  (function publishKit() {
    var node = document.getElementById('citation-globe-fork-kit');
    if (!node) {
      node = document.createElement('script');
      node.type = 'application/json';
      node.id = 'citation-globe-fork-kit';
      document.body.appendChild(node);
    }
    node.textContent = JSON.stringify({
      schemaVersion: KIT.schemaVersion, repo: KIT.repo, live: KIT.live, forkUrl: KIT.forkUrl,
      zipUrl: KIT.zipUrl, promptFilename: KIT.promptFilename, starterFilename: KIT.starterFilename,
      prompt: KIT.prompt, starter: KIT.starter
    });
  })();

  /* ---------- Keep the trigger just under the banner ---------- */
  function placeTrigger() {
    var banner = $('banner');
    if (!banner) return;
    var r = banner.getBoundingClientRect();
    document.documentElement.style.setProperty('--fork-top', Math.round(r.bottom + 10) + 'px');
  }
  placeTrigger();
  window.addEventListener('resize', placeTrigger);
  if (window.ResizeObserver) {
    try { new ResizeObserver(placeTrigger).observe($('banner')); } catch (e) { /* older browsers */ }
  }
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(placeTrigger).catch(function () {}); }

  /* ---------- Open / close ---------- */
  function setStatus(msg) {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    clearTimeout(statusTimer);
    if (msg) statusTimer = setTimeout(function () { statusEl.textContent = ''; }, 4200);
  }

  function focusables() {
    return Array.prototype.slice.call(panel.querySelectorAll('button, a[href], summary, [tabindex]:not([tabindex="-1"])'))
      .filter(function (n) { return !n.disabled && n.offsetParent !== null; });
  }

  function open(opts) {
    opts = opts || {};
    if (isOpen) return;
    isOpen = true;

    if (window.citationGlobe && typeof window.citationGlobe.closePanel === 'function') {
      try { window.citationGlobe.closePanel(); } catch (e) { /* ignore */ }
    }
    if (window.citationGlobe && window.citationGlobe.everyday) {
      try { window.citationGlobe.everyday.close(); } catch (e) { /* ignore */ }
    }
    if (window.citationGlobe && typeof window.citationGlobe.sfx === 'function') {
      try { window.citationGlobe.sfx('open'); } catch (e) { /* ignore */ }
    }

    clearTimeout(hideTimer);
    savedHash = opts.keepHash ? '#fork' : (location.hash || '');
    if (!opts.keepHash && location.hash !== '#fork') {
      try { history.replaceState(null, '', '#fork'); } catch (e) { /* file:// */ }
    }

    backdrop.hidden = false;
    panel.hidden = false;
    panel.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('fork-open');
    setStatus('');
    // Two frames so the opening transition runs.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        backdrop.classList.add('open');
        panel.classList.add('open');
      });
    });
    setTimeout(function () {
      panel.focus({ preventScroll: true });
    }, 60);
  }

  function close(opts) {
    opts = opts || {};
    if (!isOpen) return;
    isOpen = false;
    panel.classList.remove('open');
    backdrop.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('fork-open');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (!isOpen) { panel.hidden = true; backdrop.hidden = true; }
    }, 300);

    if (!opts.keepHash) {
      var back = (savedHash && savedHash !== '#fork') ? savedHash : (location.pathname + location.search);
      try { history.replaceState(null, '', back); } catch (e) { /* ignore */ }
    }
    btn.focus({ preventScroll: true });
    if (window.citationGlobe && typeof window.citationGlobe.sfx === 'function') {
      try { window.citationGlobe.sfx('close'); } catch (e) { /* ignore */ }
    }
  }

  btn.addEventListener('click', function () { open(); });
  closeBtn.addEventListener('click', function () { close(); });
  backdrop.addEventListener('click', function () { close(); });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var list = focusables();
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      var active = document.activeElement;
      var outside = active === panel || !panel.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault(); first.focus();
      }
    }
  });

  window.addEventListener('hashchange', function () {
    if (location.hash === '#fork') { if (!isOpen) open({ keepHash: true }); }
    else if (isOpen) close({ keepHash: true });
  });
  if (location.hash === '#fork') {
    setTimeout(function () { if (!isOpen) open({ keepHash: true }); }, 0);
  }

  /* ---------- Copy & download ---------- */
  function copyText(text) {
    return new Promise(function (resolve, reject) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(resolve, function () { fallback(); });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error('copy unavailable'));
      }
    });
  }

  function flash(button, label) {
    if (!button) return;
    var original = button.getAttribute('data-label') || button.textContent;
    button.setAttribute('data-label', original);
    button.textContent = label;
    button.classList.add('copied');
    setTimeout(function () {
      button.textContent = original;
      button.classList.remove('copied');
    }, 1900);
  }

  function download(name, text, type) {
    try {
      var blob = new Blob([text], { type: type });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return true;
    } catch (e) { return false; }
  }

  if (copyPromptBtn) copyPromptBtn.addEventListener('click', function () {
    copyText(KIT.prompt).then(function () {
      flash(copyPromptBtn, 'Copied \u2713');
      setStatus('Prompt copied \u2014 paste it into your AI chat.');
    }, function () {
      setStatus('Clipboard blocked. Use Download .md, or open "Read the prompt".');
    });
  });

  if (starterBtn) starterBtn.addEventListener('click', function () {
    copyText(KIT.starter).then(function () {
      flash(starterBtn, 'Copied \u2713');
      setStatus('citations.js copied \u2014 paste it over data/citations.js.');
    }, function () {
      setStatus('Clipboard blocked. Use Download citations.js instead.');
    });
  });

  if (downloadPromptBtn) downloadPromptBtn.addEventListener('click', function () {
    if (download(KIT.promptFilename, KIT.prompt, 'text/markdown;charset=utf-8')) {
      setStatus('Downloaded ' + KIT.promptFilename + '.');
    } else { setStatus('Download blocked by the browser.'); }
  });

  if (downloadStarterBtn) downloadStarterBtn.addEventListener('click', function () {
    if (download(KIT.starterFilename, KIT.starter, 'text/javascript;charset=utf-8')) {
      setStatus('Downloaded ' + KIT.starterFilename + '.');
    } else { setStatus('Download blocked by the browser.'); }
  });

  /* ---------- Small public surface (also handy for agents) ---------- */
  var api = {
    open: open,
    close: close,
    isOpen: function () { return isOpen; },
    getPrompt: function () { return KIT.prompt; },
    getStarter: function () { return KIT.starter; },
    kit: KIT
  };
  if (window.citationGlobe) window.citationGlobe.fork = api;
  else window.citationGlobe = { fork: api };
  document.body.setAttribute('data-fork-ready', 'true');
})();

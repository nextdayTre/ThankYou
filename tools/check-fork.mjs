// Headless check for the "Fork this globe" panel (no dependencies).
// Usage: node tools/check-fork.mjs [http://127.0.0.1:8123/]
// Set CHROME_PATH if Chrome is somewhere unusual. Exit 0 only when every check passes.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const APP_URL = process.argv[2] || process.env.APP_URL || 'http://127.0.0.1:8123/';
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9337);
const PROFILE = join(tmpdir(), `globe-fork-check-${Date.now()}`);
const DOWNLOADS = join(PROFILE, 'downloads');
const SHOTS = join(tmpdir(), 'globe-fork-shots');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync(DOWNLOADS, { recursive: true });
mkdirSync(SHOTS, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--enable-unsafe-swiftshader', '--mute-audio', '--hide-scrollbars',
  `--user-data-dir=${PROFILE}`, `--remote-debugging-port=${PORT}`, '--window-size=1440,900', APP_URL,
], { stdio: 'ignore' });

let ws;
const cleanup = () => {
  try { ws?.close(); } catch { /* ignore */ }
  spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' });
  try { rmSync(PROFILE, { recursive: true, force: true }); } catch { /* ignore */ }
};

const results = [];
async function check(name, fn) {
  try { await fn(); results.push({ name, ok: true }); }
  catch (error) { results.push({ name, ok: false, detail: String(error?.message || error) }); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

async function connect() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('CDP target never appeared');
}

async function main() {
  const target = await connect();
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const pageErrors = [];
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
    if (msg.method === 'Runtime.exceptionThrown') {
      pageErrors.push(msg.params.exceptionDetails?.exception?.description || 'exception');
    }
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      pageErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
    }
  };
  const send = (method, params = {}) => new Promise((res) => {
    id += 1; pending.set(id, res); ws.send(JSON.stringify({ id, method, params }));
  });
  const evalRaw = async (expression) => {
    const reply = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (reply.error) throw new Error(reply.error.message);
    if (reply.result?.exceptionDetails) throw new Error(reply.result.exceptionDetails.text || 'eval threw');
    return reply.result?.result?.value;
  };
  const j = async (expression) => JSON.parse(await evalRaw(`JSON.stringify(${expression})`));

  await send('Runtime.enable');
  await send('Page.enable');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DOWNLOADS });
  await send('Browser.grantPermissions', {
    origin: new URL(APP_URL).origin,
    permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'],
  });

  const waitFor = async (expr, label, tries = 80) => {
    for (let i = 0; i < tries; i += 1) {
      try {
        if (await evalRaw(expr)) return;
      } catch { /* navigating */ }
      await sleep(250);
    }
    throw new Error(`timed out waiting for ${label}`);
  };
  // A reload starts a new document; wait until the old one is provably gone.
  const reloadAndWait = async () => {
    await evalRaw('window.__oldDoc = 1');
    await send('Page.reload');
    await sleep(300);
    await waitFor(`typeof window.__oldDoc === 'undefined' && document.body.dataset.forkReady === 'true'`, 'fresh document');
    await sleep(900);
  };
  const normalize = (s) => String(s).replace(/\r\n/g, '\n');
  const panelState = () => j(`(() => {
    const p = document.getElementById('forkPanel');
    const b = document.getElementById('forkBackdrop');
    const r = p.getBoundingClientRect();
    return {
      hidden: p.hidden, open: p.classList.contains('open'), aria: p.getAttribute('aria-hidden'),
      backdropHidden: b.hidden, rect: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height },
      hash: location.hash, active: document.activeElement && document.activeElement.id,
      expanded: document.getElementById('forkBtn').getAttribute('aria-expanded'),
      vw: innerWidth, vh: innerHeight
    };
  })()`);
  const shot = async (name) => {
    const data = await send('Page.captureScreenshot', { format: 'png' });
    const file = join(SHOTS, name);
    writeFileSync(file, Buffer.from(data.result.data, 'base64'));
    return file;
  };

  await waitFor(`document.body.dataset.forkReady === 'true'`, 'fork.js ready');
  await waitFor(`window.CITATION_GLOBE_FORK && window.CITATION_GLOBE_FORK.prompt.length > 2000`, 'fork kit');
  // The globe is not what this check is about, but wait for it so screenshots look real.
  try { await waitFor(`!document.getElementById('loading')`, 'globe loaded', 120); } catch { /* headless may be slow */ }
  await sleep(1200); // let the banner measure + globe settle

  const closedShot = await shot('fork-closed-1440x900.png');

  await check('trigger sits below the banner, on screen', async () => {
    const d = await j(`(() => {
      const f = document.getElementById('forkBtn').getBoundingClientRect();
      const b = document.getElementById('banner').getBoundingClientRect();
      return { forkTop: f.top, forkBottom: f.bottom, forkRight: f.right, bannerBottom: b.bottom, vw: innerWidth, vh: innerHeight, w: f.width, h: f.height };
    })()`);
    assert(d.forkTop >= d.bannerBottom - 1, `fork top ${d.forkTop} above banner bottom ${d.bannerBottom}`);
    assert(d.forkBottom < d.vh * 0.25, `fork too low: ${d.forkBottom}`);
    assert(d.forkRight <= d.vw - 8, 'fork off the right edge');
    assert(d.w > 80 && d.h > 26, `fork too small: ${d.w}x${d.h}`);
  });

  await check('panel starts hidden and closed', async () => {
    const s = await panelState();
    assert(s.hidden === true && s.open === false, `initial state ${JSON.stringify(s)}`);
    assert(s.aria === 'true' && s.expanded === 'false', 'aria not closed');
    assert(s.backdropHidden === true, 'backdrop visible');
  });

  await check('a real mouse click opens the panel and focuses it', async () => {
    const hit = await j(`(() => {
      const r = document.getElementById('forkBtn').getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const el = document.elementFromPoint(x, y);
      return { x, y, hit: el ? (el.closest('#forkBtn') ? 'forkBtn' : el.id || el.className || el.tagName) : 'none' };
    })()`);
    assert(hit.hit === 'forkBtn', `something else is on top of the button: ${hit.hit}`);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: hit.x, y: hit.y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: hit.x, y: hit.y, button: 'left', clickCount: 1 });
    await sleep(650);
    const s = await panelState();
    assert(!s.hidden && s.open && s.aria === 'false', `state ${JSON.stringify(s)}`);
    assert(!s.backdropHidden, 'backdrop hidden');
    assert(s.expanded === 'true', 'trigger aria-expanded');
    assert(s.hash === '#fork', `hash ${s.hash}`);
    assert(s.rect.top >= 0 && s.rect.bottom <= s.vh && s.rect.left >= 0 && s.rect.right <= s.vw, `panel outside viewport ${JSON.stringify(s.rect)}`);
    assert(s.active === 'forkPanel', `focus on ${s.active}`);
  });

  await check('prompt preview is the kit prompt, byte for byte', async () => {
    const same = await evalRaw(`document.getElementById('forkPromptText').textContent === window.CITATION_GLOBE_FORK.prompt`);
    assert(same, 'preview differs from kit prompt');
    const len = await evalRaw(`document.getElementById('forkPromptText').textContent.length`);
    assert(len > 4000, `prompt suspiciously short: ${len}`);
  });

  await check('copy prompt button writes the exact prompt to the clipboard', async () => {
    await evalRaw(`document.getElementById('forkCopyPrompt').click()`);
    await sleep(450);
    const clip = await evalRaw(`navigator.clipboard.readText()`);
    const prompt = await evalRaw(`window.CITATION_GLOBE_FORK.prompt`);
    assert(normalize(clip) === normalize(prompt), `clipboard differs (${clip.length} vs ${prompt.length} chars)`);
    const label = await evalRaw(`document.getElementById('forkCopyPrompt').textContent`);
    assert(/Copied/.test(label), `no copy feedback: ${label}`);
    const status = await evalRaw(`document.getElementById('forkStatus').textContent`);
    assert(/Prompt copied/.test(status), `status: ${status}`);
  });

  await check('starter file downloads, and is valid JavaScript', async () => {
    await evalRaw(`document.getElementById('forkDownloadStarter').click()`);
    const target = join(DOWNLOADS, 'citations.js');
    for (let i = 0; i < 40 && !existsSync(target); i += 1) await sleep(150);
    assert(existsSync(target), 'citations.js did not download');
    const text = readFileSync(target, 'utf8');
    const starter = await evalRaw(`window.CITATION_GLOBE_FORK.starter`);
    assert(text === starter, 'download differs from kit starter');
    const valid = await evalRaw(`(() => { try { new Function(${JSON.stringify(text)}); return true; } catch (e) { return String(e); } })()`);
    assert(valid === true, `starter is not valid JS: ${valid}`);
  });

  await check('prompt .md downloads with the same text', async () => {
    await evalRaw(`document.getElementById('forkDownloadPrompt').click()`);
    const target = join(DOWNLOADS, 'citation-globe-fork-prompt.md');
    for (let i = 0; i < 40 && !existsSync(target); i += 1) await sleep(150);
    assert(existsSync(target), 'prompt .md did not download');
    const text = readFileSync(target, 'utf8');
    const prompt = await evalRaw(`window.CITATION_GLOBE_FORK.prompt`);
    assert(text === prompt, 'downloaded prompt differs from kit prompt');
  });

  await check('links point at the real fork / zip URLs', async () => {
    const links = await j(`(() => {
      const kit = window.CITATION_GLOBE_FORK;
      const a = document.getElementById('forkRepoLink'), z = document.getElementById('forkZipLink');
      return { a: a.href, z: z.href, kitA: kit.forkUrl, kitZ: kit.zipUrl, blank: a.target === '_blank' && z.target === '_blank' };
    })()`);
    assert(links.a === links.kitA && links.z === links.kitZ, JSON.stringify(links));
    assert(links.blank, 'links should open in a new tab');
  });

  await check('machine-readable kit is in the DOM and matches', async () => {
    const ok = await evalRaw(`(() => {
      const n = document.getElementById('citation-globe-fork-kit');
      if (!n) return 'missing';
      const k = JSON.parse(n.textContent);
      return k.prompt === window.CITATION_GLOBE_FORK.prompt && k.starter === window.CITATION_GLOBE_FORK.starter && k.schemaVersion === 1;
    })()`);
    assert(ok === true, `kit json: ${ok}`);
  });

  await check('prompt preview expands inside the panel', async () => {
    await evalRaw(`document.querySelector('.fork-preview summary').click()`);
    await sleep(350);
    const d = await j(`(() => {
      const p = document.querySelector('.fork-preview');
      const pre = document.getElementById('forkPromptText');
      const r = pre.getBoundingClientRect();
      const panel = document.getElementById('forkPanel').getBoundingClientRect();
      return { open: p.open, h: r.height, inside: r.top >= panel.top && r.bottom <= panel.bottom + 1 };
    })()`);
    assert(d.open === true, 'details did not open');
    assert(d.h > 60, `prompt preview too short: ${d.h}`);
    assert(d.inside, 'expanded prompt escaped the panel');
  });
  const previewShot = await shot('fork-preview-1440x900.png');
  await evalRaw(`document.querySelector('.fork-preview summary').click()`);
  await sleep(250);

  const desktopShot = await shot('fork-desktop-1440x900.png');

  await check('Escape closes, clears the hash, returns focus', async () => {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(500);
    const s = await panelState();
    assert(s.open === false, 'still open');
    assert(s.hidden === true, 'not hidden after close');
    assert(s.hash === '', `hash not cleared: ${s.hash}`);
    assert(s.active === 'forkBtn', `focus not returned: ${s.active}`);
  });

  await check('#fork deep link opens the panel on load', async () => {
    await send('Page.navigate', { url: new URL('#fork', APP_URL).href });
    await reloadAndWait();
    await sleep(400);
    const s = await panelState();
    assert(s.open === true && !s.hidden, `deep link did not open: ${JSON.stringify(s)}`);
    assert(s.hash === '#fork', `hash ${s.hash}`);
  });

  const deepShot = await shot('fork-deeplink-1440x900.png');

  await check('closing a deep-linked panel leaves a clean URL', async () => {
    await evalRaw(`document.getElementById('forkClose').click()`);
    await sleep(500);
    const s = await panelState();
    assert(s.open === false, 'still open');
    assert(!s.hash, `hash should be empty, got ${s.hash}`);
  });

  await check('no page exceptions or console errors', async () => {
    assert(pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
  });

  // Mobile layout
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await reloadAndWait();
  await sleep(600);

  await check('mobile: trigger clears the banner and stays on screen', async () => {
    const d = await j(`(() => {
      const f = document.getElementById('forkBtn').getBoundingClientRect();
      const b = document.getElementById('banner').getBoundingClientRect();
      return { forkTop: f.top, forkRight: f.right, bannerBottom: b.bottom, vw: innerWidth };
    })()`);
    assert(d.forkTop >= d.bannerBottom - 1, `fork ${d.forkTop} vs banner ${d.bannerBottom}`);
    assert(d.forkRight <= d.vw, 'fork off screen');
  });

  await check('mobile: panel is a bottom sheet inside the viewport', async () => {
    await evalRaw(`document.getElementById('forkBtn').click()`);
    await sleep(600);
    const s = await panelState();
    assert(s.open === true, 'panel did not open on mobile');
    assert(s.rect.left >= 0 && s.rect.right <= s.vw, `horizontal overflow ${JSON.stringify(s.rect)}`);
    assert(s.rect.bottom <= s.vh, `bottom overflow ${s.rect.bottom} > ${s.vh}`);
    assert(s.rect.top >= 0, `top overflow ${s.rect.top}`);
  });

  const mobileShot = await shot('fork-mobile-390x844.png');

  await check('mobile: scrolling to the end keeps the footer visible', async () => {
    await evalRaw(`document.querySelector('.fork-scroll').scrollTop = 99999`);
    await sleep(350);
    const d = await j(`(() => {
      const s = document.querySelector('.fork-scroll');
      const p = document.getElementById('forkPanel').getBoundingClientRect();
      const st = document.getElementById('forkStatus').getBoundingClientRect();
      const last = document.querySelector('.fork-note').getBoundingClientRect();
      return { atBottom: Math.abs(s.scrollHeight - s.clientHeight - s.scrollTop) < 4,
               statusInPanel: st.top >= p.top && st.bottom <= p.bottom + 1,
               noteAboveStatus: last.bottom <= st.top + 1 };
    })()`);
    assert(d.atBottom, 'could not scroll to the end');
    assert(d.statusInPanel, 'footer outside the panel');
    assert(d.noteAboveStatus, 'note overlaps the footer');
  });

  const mobileBottomShot = await shot('fork-mobile-bottom-390x844.png');

  const failed = results.filter((r) => !r.ok);
  const width = Math.max(...results.map((r) => r.name.length), 12);
  console.log('');
  for (const r of results) console.log(`${r.name.padEnd(width)}  ${r.ok ? 'PASS' : 'FAIL ' + r.detail}`);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  console.log(`screenshots:\n  ${closedShot}\n  ${desktopShot}\n  ${previewShot}\n  ${deepShot}\n  ${mobileShot}\n  ${mobileBottomShot}`);
  process.exitCode = failed.length ? 1 : 0;
}

main().catch((error) => {
  console.error('CHECK FAILED:', error?.stack || error);
  process.exitCode = 1;
}).finally(async () => {
  cleanup();
  await sleep(300);
});

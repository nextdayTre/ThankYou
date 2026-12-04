// Headless check for the Everyday Earth tour (no dependencies).
// Usage: node tools/check-everyday.mjs [http://127.0.0.1:8123/]
// Set CHROME_PATH if Chrome is somewhere unusual. Exit 0 only when every check passes.

import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const APP_URL = process.argv[2] || process.env.APP_URL || 'http://127.0.0.1:8123/';
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9343);
const PROFILE = join(tmpdir(), `globe-everyday-check-${Date.now()}`);
const SHOTS = join(tmpdir(), 'globe-everyday-final');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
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
    } catch { /* not up */ }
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
    if (msg.method === 'Runtime.exceptionThrown') pageErrors.push(msg.params.exceptionDetails?.exception?.description || 'exception');
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') pageErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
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

  const waitFor = async (expr, label, tries = 100) => {
    for (let i = 0; i < tries; i += 1) {
      try { if (await evalRaw(expr)) return; } catch { /* navigating */ }
      await sleep(250);
    }
    throw new Error(`timed out waiting for ${label}`);
  };
  const reloadAndWait = async () => {
    await evalRaw('window.__oldDoc = 1');
    await send('Page.reload');
    await sleep(300);
    await waitFor(`typeof window.__oldDoc === 'undefined' && document.body.dataset.everydayReady === 'true'`, 'fresh document');
    await sleep(1000);
  };
  const shot = async (name) => {
    const data = await send('Page.captureScreenshot', { format: 'png' });
    const file = join(SHOTS, name);
    writeFileSync(file, Buffer.from(data.result.data, 'base64'));
    return file;
  };
  const state = () => j(`(() => {
    const st = document.getElementById('story');
    const r = st.getBoundingClientRect();
    return {
      hidden: st.hidden, open: st.classList.contains('open'),
      title: document.getElementById('storyTitle').textContent,
      place: document.getElementById('storyPlace').textContent,
      count: document.getElementById('storyCount').textContent,
      hash: location.hash, body: document.body.className,
      pressed: document.getElementById('everydayBtn').getAttribute('aria-pressed'),
      nextLabel: document.getElementById('storyNext').textContent,
      prevHidden: document.getElementById('storyPrev').hidden,
      progressHidden: document.getElementById('storyProgress').hidden,
      arcs: window.citationGlobe.world.arcsData().length,
      rings: window.citationGlobe.world.ringsData().length,
      dots: window.citationGlobe.world.labelsData().length,
      pov: window.citationGlobe.world.pointOfView(),
      rect: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height },
      vw: innerWidth, vh: innerHeight,
      active: document.activeElement && document.activeElement.id
    };
  })()`);
  const openTour = async (viaMouse = true) => {
    if (viaMouse) {
      const hit = await j(`(() => {
        const r = document.getElementById('everydayBtn').getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        const el = document.elementFromPoint(x, y);
        return { x, y, hit: el && el.closest('#everydayBtn') ? 'everydayBtn' : (el && (el.id || el.tagName)) };
      })()`);
      assert(hit.hit === 'everydayBtn', `something covers the button: ${hit.hit}`);
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: hit.x, y: hit.y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: hit.x, y: hit.y, button: 'left', clickCount: 1 });
    } else {
      await evalRaw(`document.getElementById('everydayBtn').click()`);
    }
    await sleep(1800);
  };
  const next = async (times = 1) => {
    for (let i = 0; i < times; i += 1) { await evalRaw(`document.getElementById('storyNext').click()`); await sleep(1700); }
  };

  await waitFor(`document.body.dataset.everydayReady === 'true' && window.citationGlobe && window.citationGlobe.world`, 'everyday ready');
  try { await waitFor(`!document.getElementById('loading')`, 'globe loaded', 120); } catch { /* headless may be slow */ }
  await sleep(1200);

  await check('the two tool buttons sit below the banner and do not overlap', async () => {
    const d = await j(`(() => {
      const b = document.getElementById('banner').getBoundingClientRect();
      const e = document.getElementById('everydayBtn').getBoundingClientRect();
      const f = document.getElementById('forkBtn').getBoundingClientRect();
      return { b: b.bottom, e: { t: e.top, r: e.right, l: e.left, h: e.height }, f: { t: f.top, r: f.right, l: f.left, h: f.height }, vw: innerWidth };
    })()`);
    assert(d.e.t >= d.b - 1 && d.f.t >= d.b - 1, `tools above banner (${d.e.t}, ${d.f.t} vs ${d.b})`);
    assert(d.e.r < d.f.l, 'buttons overlap or are out of order');
    assert(d.f.r <= d.vw - 8, 'fork button off screen');
    assert(d.e.h > 26 && d.f.h > 26, 'buttons too small');
  });

  await check('clicking Everyday Earth opens the cover with the arc layer', async () => {
    await openTour();
    const s = await state();
    assert(!s.hidden && s.open, `story not open: ${JSON.stringify(s)}`);
    assert(s.title === 'The quiet machinery', `title ${s.title}`);
    assert(s.hash === '#everyday', `hash ${s.hash}`);
    assert(/everyday-on/.test(s.body), 'body class missing');
    assert(s.pressed === 'true', 'button aria-pressed');
    assert(s.arcs === 21, `expected 21 arcs, got ${s.arcs}`);
    assert(s.dots === 0, 'cover should have no beacon');
    assert(s.progressHidden === true && s.prevHidden === true, 'cover should hide progress and prev');
    assert(s.nextLabel === 'Begin', `next label ${s.nextLabel}`);
    assert(s.active === 'story', `focus on ${s.active}`);
    assert(s.rect.top > s.vh * 0.4, 'card covers the globe');
  });
  const coverShot = await shot('01-cover-1440x900.png');

  await check('Begin opens the first stop, flies there and pulses a beacon', async () => {
    await next();
    const s = await state();
    assert(s.title === 'The handoff at 30\u00b0 west', `title ${s.title}`);
    assert(s.hash === '#everyday/atc', `hash ${s.hash}`);
    assert(s.dots === 3, `beacon dots ${s.dots}`);
    assert(s.count === '1 / 8', `count ${s.count}`);
    assert(s.prevHidden === false && s.progressHidden === false, 'footer controls missing');
    assert(Math.abs(s.pov.lat - 50) < 2.5, `camera lat ${s.pov.lat}`);
    assert(s.place.indexOf('Gander') === 0, `place ${s.place}`);
  });
  const atcShot = await shot('02-atc-1440x900.png');

  await check('Next walks all eight stops in order', async () => {
    const titles = [];
    for (let i = 0; i < 7; i += 1) {
      await next();
      const s = await state();
      titles.push(s.title);
      assert(s.count === `${i + 2} / 8`, `count ${s.count} at step ${i + 2}`);
      assert(s.hash.indexOf('#everyday/') === 0, `hash ${s.hash}`);
      assert(s.dots === 3, `beacon dots ${s.dots} at step ${i + 2}`);
    }
    assert(titles[0] === 'One checklist, every country', titles[0]);
    assert(titles[6] === 'The same metre, everywhere', titles[6]);
  });
  const measureShot = await shot('03-last-stop-1440x900.png');

  await check('the last Next shows the thank-you card', async () => {
    await next();
    const s = await state();
    assert(s.title === 'Thank you, night shift', `title ${s.title}`);
    assert(s.hash === '#everyday/thank-you', `hash ${s.hash}`);
    assert(s.nextLabel === 'Back to the globe', `next ${s.nextLabel}`);
    assert(s.count === '8 / 8', `count ${s.count}`);
    assert(s.dots === 0, 'beacon should be off on the outro');
  });
  const outroShot = await shot('04-outro-1440x900.png');

  await check('Back to the globe closes and restores the page', async () => {
    await next();
    const s = await state();
    assert(s.open === false && s.hidden === true, 'story still open');
    assert(s.hash === '', `hash ${s.hash}`);
    assert(!/everyday-on/.test(s.body), 'body class left behind');
    assert(s.pressed === 'false', 'aria-pressed not reset');
    assert(s.arcs === 0 && s.dots === 0, 'layers not cleared');
    const rotate = await evalRaw(`window.citationGlobe.world.controls().autoRotate`);
    assert(rotate === true, 'auto-rotate not resumed');
  });

  await check('Escape closes a tour opened at a stop', async () => {
    await openTour(false);
    await evalRaw(`window.citationGlobe.everyday.goTo(3)`);
    await sleep(1500);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(600);
    const s = await state();
    assert(s.open === false, 'Escape did not close');
    assert(s.hash === '', `hash ${s.hash}`);
  });

  await check('arrow keys walk the tour', async () => {
    await openTour(false);
    await next();
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
    await sleep(1700);
    let s = await state();
    assert(s.title === 'One checklist, every country', `right arrow: ${s.title}`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
    await sleep(1700);
    s = await state();
    assert(s.title === 'The handoff at 30\u00b0 west', `left arrow: ${s.title}`);
    await evalRaw(`window.citationGlobe.everyday.close()`);
    await sleep(500);
  });

  await check('#everyday/seeds deep link opens that stop on load', async () => {
    const deep = new URL(APP_URL);
    deep.searchParams.set('deep', String(Date.now()));
    deep.hash = '#everyday/seeds';
    await evalRaw('window.__deepMark = 1');
    await send('Page.navigate', { url: deep.href });
    await sleep(400);
    await waitFor(`typeof window.__deepMark === 'undefined' && document.body.dataset.everydayReady === 'true'`, 'deep-link document');
    await sleep(1400);
    const s = await state();
    assert(s.open === true, 'deep link did not open the tour');
    assert(s.title === 'A backup for dinner', `title ${s.title}`);
    assert(s.hash === '#everyday/seeds', `hash ${s.hash}`);
    assert(s.dots === 3, 'beacon missing');
    assert(Math.abs(s.pov.lat - 72) < 2.5, `deep link camera lat ${s.pov.lat}`);
  });
  const seedsShot = await shot('05-seeds-deeplink-1440x900.png');

  await check('opening a country closes the tour and keeps the entry link', async () => {
    const id = await evalRaw(`window.citationGlobe.entries[0].id`);
    await evalRaw(`window.citationGlobe.openEntry(${JSON.stringify(id)})`);
    await sleep(900);
    const s = await state();
    assert(s.open === false, 'tour stayed open');
    assert(s.hash === '#' + id, `hash ${s.hash}`);
    assert(s.arcs === 0, 'arcs still drawn');
    const panel = await evalRaw(`!document.getElementById('panel').hidden`);
    assert(panel === true, 'info panel did not open');
    await evalRaw(`window.citationGlobe.closePanel()`);
    await sleep(400);
  });

  await check('opening the fork kit closes the tour', async () => {
    await openTour(false);
    await evalRaw(`window.citationGlobe.fork.open()`);
    await sleep(900);
    const s = await state();
    assert(s.open === false, 'tour stayed open under the fork panel');
    assert(s.hash === '#fork', `hash ${s.hash}`);
    const forkOpen = await evalRaw(`window.citationGlobe.fork.isOpen()`);
    assert(forkOpen === true, 'fork panel did not open');
    await evalRaw(`window.citationGlobe.fork.close()`);
    await sleep(500);
    await evalRaw(`window.citationGlobe.everyday.close()`);
  });

  await check('no page exceptions or console errors', async () => {
    assert(pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
  });

  // Mobile
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await reloadAndWait();
  await sleep(700);

  await check('mobile: both tools fit under the banner', async () => {
    const d = await j(`(() => {
      const b = document.getElementById('banner').getBoundingClientRect();
      const e = document.getElementById('everydayBtn').getBoundingClientRect();
      const f = document.getElementById('forkBtn').getBoundingClientRect();
      return { b: b.bottom, e: { t: e.top, l: e.left, r: e.right }, f: { t: f.top, l: f.left, r: f.right }, vw: innerWidth };
    })()`);
    assert(d.e.t >= d.b - 1 && d.f.t >= d.b - 1, `tools above banner (${d.e.t}/${d.f.t} vs ${d.b})`);
    assert(d.e.l >= 0 && d.f.r <= d.vw, 'tools off screen');
    assert(d.e.r < d.f.l, 'tools overlap');
  });

  await check('mobile: the story card is a bottom sheet with visible controls', async () => {
    await openTour();
    await next();
    const s = await state();
    assert(s.open === true, 'tour did not open');
    assert(s.rect.left >= 0 && s.rect.right <= s.vw + 1, `horizontal overflow ${JSON.stringify(s.rect)}`);
    assert(s.rect.bottom <= s.vh, `bottom overflow ${s.rect.bottom} > ${s.vh}`);
    assert(s.rect.top > s.vh * 0.35, `card too tall: top ${s.rect.top}`);
    const f = await j(`(() => {
      const st = document.getElementById('story').getBoundingClientRect();
      const n = document.getElementById('storyNext').getBoundingClientRect();
      return { visible: n.top >= st.top && n.bottom <= st.bottom + 1, bottom: n.bottom, storyBottom: st.bottom };
    })()`);
    assert(f.visible, `Next button hidden without scrolling: ${JSON.stringify(f)}`);
    const hiddenUI = await j(`(() => {
      const g = (id) => getComputedStyle(document.getElementById(id));
      return { drawer: g('drawer').visibility, credits: g('credits').opacity };
    })()`);
    assert(hiddenUI.drawer === 'hidden', 'drawer still visible');
    assert(Number(hiddenUI.credits) === 0, 'credits still visible');
  });
  const mobileShot = await shot('06-mobile-atc-390x844.png');

  await check('mobile: the card scrolls without pushing controls off screen', async () => {
    await evalRaw(`document.querySelector('.story-scroll').scrollTop = 99999`);
    await sleep(400);
    const d = await j(`(() => {
      const st = document.getElementById('story').getBoundingClientRect();
      const next = document.getElementById('storyNext').getBoundingClientRect();
      const scroll = document.querySelector('.story-scroll');
      return { nextInView: next.top >= st.top && next.bottom <= st.bottom + 1,
               atEnd: Math.abs(scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop) < 4 };
    })()`);
    assert(d.nextInView && d.atEnd, JSON.stringify(d));
  });

  const failed = results.filter((r) => !r.ok);
  const width = Math.max(...results.map((r) => r.name.length), 12);
  console.log('');
  for (const r of results) console.log(`${r.name.padEnd(width)}  ${r.ok ? 'PASS' : 'FAIL ' + r.detail}`);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  console.log(`screenshots:\n  ${[coverShot, atcShot, measureShot, outroShot, seedsShot, mobileShot].join('\n  ')}`);
  process.exitCode = failed.length ? 1 : 0;
}

main().catch((error) => {
  console.error('CHECK FAILED:', error?.stack || error);
  process.exitCode = 1;
}).finally(async () => {
  cleanup();
  await sleep(300);
});

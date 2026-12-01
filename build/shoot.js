/* Screenshot a page in a mobile viewport using Chrome DevTools Protocol. */
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const chromePath = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = process.argv[2];
const out = process.argv[3];
const width = parseInt(process.argv[4] || '390', 10);
const height = parseInt(process.argv[5] || '844', 10);
const evalScript = process.argv[6] || '';
const scrollY = parseInt(process.argv[7] || '0', 10);

if (!url || !out) {
  console.error('usage: node shoot.js <url> <out.png> [width] [height] [js] [scrollY]');
  process.exit(1);
}

const port = 9400 + Math.floor(Math.random() * 400);
const profile = path.join(os.tmpdir(), 'plan-cdp-' + Date.now());
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  '--remote-debugging-port=' + port,
  '--user-data-dir=' + profile,
  'about:blank'
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(pathname) {
  const res = await fetch('http://127.0.0.1:' + port + pathname);
  return res.json();
}

async function waitForChrome() {
  for (let i = 0; i < 100; i++) {
    try {
      const v = await getJson('/json/version');
      if (v && v.webSocketDebuggerUrl) return v;
    } catch (e) { /* not ready */ }
    await sleep(100);
  }
  throw new Error('Chrome DevTools did not become ready');
}

(async () => {
  let ws;
  try {
    await waitForChrome();
    const list = await getJson('/json/list');
    const page = list.find((t) => t.type === 'page');
    if (!page) throw new Error('No page target');

    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let seq = 0;
    const pending = new Map();

    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message));
        else p.resolve(msg.result);
      }
    };

    function send(method, params) {
      return new Promise((resolve, reject) => {
        const id = ++seq;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params: params || {} }));
      });
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 2, mobile: process.env.MOBILE !== '0',
      screenWidth: width, screenHeight: height
    });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await send('Page.navigate', { url });
    await sleep(1200);

    if (evalScript) {
      const evalResult = await send('Runtime.evaluate', { expression: evalScript, awaitPromise: true, returnByValue: true });
      if (evalResult && evalResult.result && evalResult.result.value !== undefined) {
        console.log('eval:', JSON.stringify(evalResult.result.value));
      }
      await sleep(450);
    }

    if (scrollY > 0) {
      await send('Runtime.evaluate', {
        expression: 'window.scrollTo(0,' + scrollY + ');document.documentElement.scrollTop=' + scrollY + ';document.body.scrollTop=' + scrollY + ';'
      });
      await sleep(400);
    }

    const dims = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({iw:innerWidth,ih:innerHeight,sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,app:document.getElementById("app").offsetWidth,sy:window.scrollY,st:document.scrollingElement.scrollTop,se:document.scrollingElement.tagName,oyh:getComputedStyle(document.documentElement).overflowY,oyb:getComputedStyle(document.body).overflowY,appSH:document.getElementById("app").scrollHeight,viewSH:document.getElementById("view").scrollHeight})',
      returnByValue: true
    });
    console.log('layout:', dims.result.value);

    const shotParams = { format: 'png', fromSurface: true };
    if (scrollY > 0) {
      shotParams.clip = { x: 0, y: scrollY, width, height, scale: 2 };
    }
    const shot = await send('Page.captureScreenshot', shotParams);
    fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
    console.log('saved:', out);
  } catch (err) {
    console.error('ERROR:', err.message);
    process.exitCode = 1;
  } finally {
    try { if (ws) ws.close(); } catch (e) { /* ignore */ }
    try { chrome.kill(); } catch (e) { /* ignore */ }
    setTimeout(() => { try { process.exit(process.exitCode || 0); } catch (e) { } }, 300);
  }
})();

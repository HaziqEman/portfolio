import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');
const outDir = path.join(siteRoot, 'public', 'web-screens');
const tempUploadsDir = path.join(repoRoot, 'public', 'uploads', 'portfolio-demo');
const sqlitePath = path.join(repoRoot, 'database', 'portfolio_capture.sqlite');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'catat-cdp-'));

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.openPromise = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  async send(method, params = {}) {
    await this.openPromise;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function waitPageReady(cdp, extraMs = 700) {
  const start = Date.now();
  while (Date.now() - start < 15000) {
    const res = await cdp.send('Runtime.evaluate', {
      expression: 'document.readyState',
      returnByValue: true,
    });
    if (res?.result?.value === 'complete') break;
    await new Promise((r) => setTimeout(r, 150));
  }
  await cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = img.onerror = res; })));
    })()`,
    awaitPromise: true,
  });
  await new Promise((r) => setTimeout(r, extraMs));
}

async function loginAs(cdp, baseUrl, email, password) {
  await cdp.send('Network.clearBrowserCookies');
  await cdp.send('Page.navigate', { url: `${baseUrl}/login` });
  await waitPageReady(cdp, 350);
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const emailEl = document.querySelector('input[name="email"]');
      const passEl = document.querySelector('input[name="password"]');
      const form = emailEl?.closest('form');
      if (!emailEl || !passEl || !form) return 'missing-form';
      emailEl.value = ${JSON.stringify(email)};
      passEl.value = ${JSON.stringify(password)};
      form.submit();
      return 'submitted';
    })()`,
    returnByValue: true,
  });
  if (res?.result?.value !== 'submitted') {
    throw new Error(`Login form not found for ${email}: ${res?.result?.value}`);
  }
  // Wait until navigated off /login
  const start = Date.now();
  while (Date.now() - start < 15000) {
    await new Promise((r) => setTimeout(r, 250));
    const urlRes = await cdp.send('Runtime.evaluate', {
      expression: 'location.pathname',
      returnByValue: true,
    });
    const pathname = urlRes?.result?.value;
    if (pathname && pathname !== '/login') {
      await waitPageReady(cdp, 650);
      return pathname;
    }
  }
  throw new Error(`Login stuck on /login for ${email}`);
}

async function captureScreen(cdp, baseUrl, urlPath, outFile) {
  await cdp.send('Page.navigate', { url: `${baseUrl}${urlPath}` });
  await waitPageReady(cdp, 650);
  // Collapse any open floating Daily Brief popup so the full portal UI is clearly visible
  await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('[aria-label="Minimize daily brief"], [aria-label="Minimize"], .db-min, [data-brief-minimize]');
      if (btn) { btn.click(); return 'clicked'; }
      for (const el of document.querySelectorAll('button')) {
        const label = (el.getAttribute('aria-label') || el.getAttribute('title') || '').toLowerCase();
        if (label.includes('minim')) { el.click(); return 'clicked-aria'; }
      }
      return 'none';
    })()`,
    returnByValue: true,
  });
  await new Promise((r) => setTimeout(r, 350));
  const check = await cdp.send('Runtime.evaluate', {
    expression: '({ path: location.pathname, title: document.title })',
    returnByValue: true,
  });
  const info = check?.result?.value || {};
  if (info.path === '/login') {
    throw new Error(`Redirected to /login while capturing ${urlPath}`);
  }
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const target = path.join(outDir, outFile);
  fs.writeFileSync(target, Buffer.from(shot.data, 'base64'));
  const size = fs.statSync(target).size;
  console.log(`Captured ${outFile} (${info.path}): ${size} bytes`);
}

let phpProc;
let chromeProc;
let cdp;

try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(tempUploadsDir, { recursive: true });

  // Copy real demo photos temporarily so Laravel serves them cleanly via /uploads/portfolio-demo/
  const photosSrc = path.join(siteRoot, 'public', 'photos');
  for (const name of [
    'avatar-haziq.jpg',
    'work-coding.jpg',
    'work-standup.jpg',
    'work-mobile-test.jpg',
    'uitm-logo.png',
  ]) {
    fs.copyFileSync(path.join(photosSrc, name), path.join(tempUploadsDir, name));
  }

  // Create fresh temporary SQLite database
  if (fs.existsSync(sqlitePath)) fs.unlinkSync(sqlitePath);
  fs.writeFileSync(sqlitePath, '');

  const laravelPort = await getFreePort();
  const cdpPort = await getFreePort();
  const baseUrl = `http://127.0.0.1:${laravelPort}`;

  const env = {
    ...process.env,
    APP_ENV: 'local',
    APP_DEBUG: 'true',
    APP_URL: baseUrl,
    DB_CONNECTION: 'sqlite',
    DB_DATABASE: sqlitePath,
    DB_URL: '',
    DATABASE_URL: '',
    SESSION_DRIVER: 'file',
    CACHE_STORE: 'array',
    QUEUE_CONNECTION: 'sync',
    BROADCAST_CONNECTION: 'null',
  };

  console.log('Running migrations on temporary SQLite DB...');
  execFileSync('php', ['artisan', 'migrate', '--force'], {
    cwd: repoRoot,
    env,
    stdio: 'inherit',
  });

  console.log('Seeding clean portfolio records...');
  execFileSync('php', [path.join(siteRoot, 'scripts', 'seed-capture-db.php')], {
    cwd: repoRoot,
    env,
    stdio: 'inherit',
  });

  console.log(`Starting local Laravel server on ${baseUrl}...`);
  phpProc = spawn('php', ['artisan', 'serve', '--host=127.0.0.1', `--port=${laravelPort}`, '--no-reload'], {
    cwd: repoRoot,
    env,
    stdio: 'ignore',
  });
  await waitForHttp(`${baseUrl}/login`, 20000);

  console.log('Launching headless Chrome...');
  chromeProc = spawn(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${tempProfileDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  await waitForHttp(`http://127.0.0.1:${cdpPort}/json/version`, 15000);

  const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  if (!pageTarget?.webSocketDebuggerUrl) {
    throw new Error('Could not find Chrome CDP page target.');
  }

  cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Network.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 2,
    mobile: false,
  });

  // 1. Student portal (5 real screens)
  await loginAs(cdp, baseUrl, 'haziq@uitm.demo', 'CaptureDemo2026!');
  await captureScreen(cdp, baseUrl, '/student/dashboard', 'student-dashboard.png');
  await captureScreen(cdp, baseUrl, '/student/logbooks', 'student-logbooks.png');
  await captureScreen(cdp, baseUrl, '/student/calendar', 'student-calendar.png');
  await captureScreen(cdp, baseUrl, '/student/attendance', 'student-attendance.png');
  await captureScreen(cdp, baseUrl, '/student/messages', 'student-messages.png');

  // 2. Lecturer dashboard
  await loginAs(cdp, baseUrl, 'dr.aina@uitm.demo', 'CaptureDemo2026!');
  await captureScreen(cdp, baseUrl, '/lecturer/dashboard', 'lecturer-dashboard.png');

  // 3. Supervisor dashboard
  await loginAs(cdp, baseUrl, 'encik.farid@northstar.demo', 'CaptureDemo2026!');
  await captureScreen(cdp, baseUrl, '/supervisor/dashboard', 'supervisor-dashboard.png');

  // 4. Admin universities
  await loginAs(cdp, baseUrl, 'admin@catat.demo', 'CaptureDemo2026!');
  await captureScreen(cdp, baseUrl, '/admin/universities', 'admin-universities.png');

  console.log('All 8 real 2x Retina Laravel screens captured successfully!');
} finally {
  if (cdp) {
    try { cdp.close(); } catch {}
  }
  if (chromeProc) {
    try { chromeProc.kill(); } catch {}
  }
  if (phpProc) {
    try { phpProc.kill(); } catch {}
  }
  await new Promise((r) => setTimeout(r, 400));
  if (fs.existsSync(sqlitePath)) {
    try { fs.unlinkSync(sqlitePath); } catch {}
  }
  if (fs.existsSync(tempUploadsDir)) {
    try { fs.rmSync(tempUploadsDir, { recursive: true, force: true }); } catch {}
  }
  if (fs.existsSync(tempProfileDir)) {
    try { fs.rmSync(tempProfileDir, { recursive: true, force: true }); } catch {}
  }
}

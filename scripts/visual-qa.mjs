import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const distDir = path.join(siteRoot, 'dist');
const outDir = path.join(siteRoot, '.audit');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.apk': 'application/vnd.android.package-archive',
};

fs.mkdirSync(outDir, { recursive: true });

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/__qa-projects') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><body style="margin:0;overflow:hidden">
      <iframe id="f" src="/#projects" style="width:1440px;height:1400px;border:0;display:block"></iframe>
      <script>
        const f = document.getElementById('f');
        f.onload = () => setTimeout(() => {
          const el = f.contentDocument.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
        }, 400);
      </script>
    </body></html>`);
    return;
  }
  if (urlPath === '/__qa-mobile') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><body style="margin:0;background:#e2e8f0;overflow:hidden">
      <div id="metrics" style="position:fixed;top:0;left:0;z-index:9999;background:#0f172a;color:#fff;font:12px monospace;padding:4px 8px">measuring...</div>
      <iframe id="f" src="/" style="width:390px;height:844px;border:0;display:block"></iframe>
      <script>
        const f = document.getElementById('f');
        f.onload = () => setTimeout(() => {
          const doc = f.contentDocument;
          const card = doc.getElementById('mobile-apk-card');
          if (card) card.scrollIntoView({ behavior: 'instant', block: 'center' });
          const cw = doc.documentElement.clientWidth;
          const sw = doc.documentElement.scrollWidth;
          document.getElementById('metrics').textContent = 'clientWidth=' + cw + ' scrollWidth=' + sw;
        }, 500);
      </script>
    </body></html>`);
    return;
  }
  if (urlPath === '/__qa-1024') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><body style="margin:0;overflow:hidden">
      <iframe id="f" src="/" style="width:1024px;height:1180px;border:0;display:block"></iframe>
    </body></html>`);
    return;
  }
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  let fullPath = path.join(distDir, rel);
  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    fullPath = path.join(distDir, 'index.html');
  }
  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

function capture(name, size, route) {
  const outPath = path.join(outDir, name);
  return new Promise((resolve, reject) => {
    const child = spawn(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--force-prefers-reduced-motion',
        '--run-all-compositor-stages-before-draw',
        '--virtual-time-budget=2000',
        `--window-size=${size}`,
        `--screenshot=${outPath}`,
        `${baseUrl}${route}`,
      ],
      { stdio: 'inherit' },
    );
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Timed out capturing ${name}`));
    }, 30000);
    child.on('exit', (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`Chrome exited ${code}`));
    });
  });
}

try {
  await capture('hero-desktop-1440.png', '1440,1220', '/');
  await capture('hero-desktop-1024.png', '1024,1180', '/__qa-1024');
  await capture('hero-mobile-390.png', '500,900', '/__qa-mobile');
  console.log('Captured hero-desktop-1440.png, hero-desktop-1024.png, and hero-mobile-390.png');
} finally {
  server.close();
}

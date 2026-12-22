import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const srcDir = path.join(siteRoot, 'src');
const publicDir = path.join(siteRoot, 'public');
const distIndex = path.join(siteRoot, 'dist', 'index.html');

const errors = [];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

const forbiddenPatterns = [
  /16-577/i,
  /416\s?9616/i,
  /988\s?2803/i,
  /6012-416/i,
  /604-988/i,
  /PROPOSAL SIMULATOR/i,
  /transition-all\b/,
  /transition:\s*all\b/,
];

const filesToScan = [...walk(srcDir), path.join(siteRoot, 'index.html')];
if (fs.existsSync(distIndex)) {
  filesToScan.push(distIndex);
} else {
  errors.push('Missing dist/index.html (run npm run build first).');
}

const assetRefs = new Set();
for (const file of filesToScan) {
  const content = fs.readFileSync(file, 'utf8');
  for (const pat of forbiddenPatterns) {
    if (pat.test(content)) {
      errors.push(`Forbidden pattern ${pat} found in ${path.relative(siteRoot, file)}`);
    }
  }
  for (const match of content.matchAll(
    /['"`](\/(?:photos|screens|web-screens|certs|fonts|downloads)\/[a-zA-Z0-9._-]+|\/catat-icon\.png|\/catat-phone-screen-60fps\.mp4|\/Haziq-Aiman-Resume\.pdf)['"`]/g,
  )) {
    assetRefs.add(match[1]);
  }
}

for (const ref of assetRefs) {
  const target = path.join(publicDir, ref.slice(1));
  if (!fs.existsSync(target)) {
    errors.push(`Missing referenced public asset: ${ref}`);
  }
}

// Required media checks
for (const required of [
  '/catat-icon.png',
  '/catat-phone-screen-60fps.mp4',
  '/Haziq-Aiman-Resume.pdf',
  '/downloads/catat-android.apk',
  '/screens/09p-pdf-pages.png',
  '/photos/uitm-logo.png',
  '/fonts/Jost-Variable.ttf',
  '/fonts/InstrumentSans-Variable.ttf',
  '/fonts/SourceCodePro-Variable.ttf',
]) {
  const target = path.join(publicDir, required.slice(1));
  if (!fs.existsSync(target)) {
    errors.push(`Missing required asset: ${required}`);
  }
}

// Verify zero raw PDF certificates sit inside public/certs/
const certsDir = path.join(publicDir, 'certs');
if (fs.existsSync(certsDir)) {
  const rawPdfs = fs.readdirSync(certsDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
  if (rawPdfs.length > 0) {
    errors.push(`Raw PDF certificates must not be public: ${rawPdfs.join(', ')}`);
  }
}

if (errors.length > 0) {
  console.error('AUDIT FAILED:');
  for (const err of errors) {
    console.error(' -', err);
  }
  process.exit(1);
}

console.log(`AUDIT PASSED: ${filesToScan.length} files scanned, ${assetRefs.size} asset refs verified, 0 privacy/CSS violations.`);

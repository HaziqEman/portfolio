import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');
const showcasePublic = path.join(repoRoot, 'portfolio-showcase', 'public');
const showcaseOut = path.join(repoRoot, 'portfolio-showcase', 'out');
const targetPublic = path.join(siteRoot, 'public');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(src, dst) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source asset: ${src}`);
  }
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function copyDir(srcDir, dstDir, skipNames = new Set()) {
  if (!fs.existsSync(srcDir)) {
    throw new Error(`Missing source directory: ${srcDir}`);
  }
  ensureDir(dstDir);
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile() || skipNames.has(entry.name)) {
      continue;
    }
    copyFile(path.join(srcDir, entry.name), path.join(dstDir, entry.name));
    count += 1;
  }
  return count;
}

const fonts = [
  ['InstrumentSans-Variable.ttf', path.join(showcasePublic, 'InstrumentSans-Variable.ttf')],
  ['Jost-Variable.ttf', path.join(showcasePublic, 'Jost-Variable.ttf')],
  [
    'SourceCodePro-Variable.ttf',
    path.join(repoRoot, 'mobile', 'assets', 'fonts', 'SourceCodePro-Variable.ttf'),
  ],
];
for (const [name, src] of fonts) {
  copyFile(src, path.join(targetPublic, 'fonts', name));
}

copyFile(path.join(showcasePublic, 'catat-icon.png'), path.join(targetPublic, 'catat-icon.png'));
copyFile(
  path.join(showcaseOut, 'catat-phone-screen-60fps.mp4'),
  path.join(targetPublic, 'catat-phone-screen-60fps.mp4'),
);
// Keep the privacy-safe generated public resume (never overwrite with the raw uploaded PDF).

const photoCount = copyDir(
  path.join(showcasePublic, 'photos'),
  path.join(targetPublic, 'photos'),
);
const screenCount = copyDir(
  path.join(showcasePublic, 'screens'),
  path.join(targetPublic, 'screens'),
  new Set(['09p-preview.png']),
);

console.log(
  `Synced assets: ${fonts.length} fonts, ${photoCount} photos, ${screenCount} screens, icon, 60fps MP4, Resume PDF.`,
);

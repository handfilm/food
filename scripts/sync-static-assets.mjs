import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SYNC_PAIRS = [
  ['assets', path.join('public', 'assets')],
  ['images', path.join('public', 'images')],
  ['media', path.join('public', 'media')],
];

function copyMissingOrChanged(srcDirRel, dstDirRel) {
  const srcDir = path.join(ROOT, srcDirRel);
  const dstDir = path.join(ROOT, dstDirRel);
  if (!fs.existsSync(srcDir)) return 0;

  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const s = path.join(srcDir, entry.name);
    const d = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(d, { recursive: true });
      count += copyMissingOrChanged(
        path.join(srcDirRel, entry.name),
        path.join(dstDirRel, entry.name)
      );
    } else {
      fs.mkdirSync(path.dirname(d), { recursive: true });
      if (!fs.existsSync(d) || fs.statSync(s).size !== fs.statSync(d).size) {
        fs.copyFileSync(s, d);
        count++;
      }
    }
  }
  return count;
}

let copied = 0;
for (const [rootDir, pubDir] of SYNC_PAIRS) {
  copied += copyMissingOrChanged(pubDir, rootDir);
  copied += copyMissingOrChanged(rootDir, pubDir);
}
copied += copyMissingOrChanged(
  path.join('src', 'assets', 'images'),
  path.join('public', 'src', 'assets', 'images')
);

console.log(`[sync-static-assets] Synced ${copied} file(s) between root and public/ directories.`);

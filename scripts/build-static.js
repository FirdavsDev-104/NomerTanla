import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const JS_FILES = [
  'server.js',
  'database/db.js',
  'database/seed.js',
  'script.js',
  'admin.js',
  'netlify/functions/api.js'
];

for (const rel of JS_FILES) {
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full)) {
    execFileSync(process.execPath, ['--check', full], { stdio: 'inherit' });
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const PUBLIC_FILES = ['index.html', 'style.css', 'script.js', 'admin.html', 'admin.js'];
for (const file of PUBLIC_FILES) {
  fs.copyFileSync(path.join(ROOT, file), path.join(DIST, file));
}

console.log(`Built static frontend into ${DIST} (${PUBLIC_FILES.length} files).`);

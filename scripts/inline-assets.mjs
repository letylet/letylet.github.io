
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const htmlPath = path.join(distDir, 'index.html');
const assetsDir = path.resolve('src/assets');

const mimeTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
};

function getFiles(dir) {
  let results = [];

  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      results = results.concat(getFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }

  return results;
}

if (!fs.existsSync(htmlPath)) {
  throw new Error('dist/index.html not found!');
}

let html = fs.readFileSync(htmlPath, 'utf8');

const files = getFiles(assetsDir);
let count = 0;

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const mime = mimeTypes[ext];

  if (!mime) continue;

  const relativePath = path.relative(assetsDir, file)
    .split(path.sep)
    .join('/');

  const publicPath = `/src/assets/${relativePath}`;

  const buffer = fs.readFileSync(file);
  const base64 = buffer.toString('base64');
  const dataUri = `data:${mime};base64,${base64}`;

  const occurrences = html.split(publicPath).length - 1;

  if (occurrences > 0) {
    html = html.replaceAll(publicPath, dataUri);
    count += occurrences;
    console.log(`Embedded: ${relativePath}`);
  }
}

fs.writeFileSync(htmlPath, html, 'utf8');

// Remove copied assets: the images are now embedded.
fs.rmSync(path.join(distDir, 'src/assets'), {
  recursive: true,
  force: true,
});

console.log(`\nCompleted! ${count} image references embedded.`);
console.log('Standalone HTML: dist/index.html');

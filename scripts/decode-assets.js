'use strict';
/* Decode the base64 asset files (*.b64) back to their binary originals.
   The GitHub publish path is text-only, so fonts + og.png travel as
   .b64 text in the repo; the Dockerfile runs the same decode at image
   build. Run this after a fresh clone for local development:
     node scripts/decode-assets.js   (or: npm run decode-assets) */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const targets = [
  ...fs.readdirSync(path.join(root, 'public/fonts')).filter(f => f.endsWith('.b64'))
    .map(f => path.join(root, 'public/fonts', f)),
  ...fs.readdirSync(path.join(root, 'public/img')).filter(f => f.endsWith('.b64'))
    .map(f => path.join(root, 'public/img', f))
];
for (const src of targets) {
  const dest = src.replace(/\.b64$/, '');
  fs.writeFileSync(dest, Buffer.from(fs.readFileSync(src, 'utf8'), 'base64'));
  console.log('decoded', path.relative(root, dest));
}

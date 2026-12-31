import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import config from '../../../../astro.config.mjs';

const cv = '/Theisen_Sanders_CV.pdf';
const home = readFileSync('dist/index.html', 'utf8');
assert.ok(home.includes(`href="${cv}"`), 'Missing homepage CV link');
assert.equal(config.redirects['/links/cv'], cv, 'Unexpected CV redirect');

for (const [path, target] of Object.entries(config.redirects)) {
  const html = readFileSync(`dist${path}/index.html`, 'utf8');
  assert.ok(html.includes(`content="0;url=${target}"`), `Broken redirect at ${path}`);
  assert.ok(html.includes(`href="${target}"`), `Missing fallback link at ${path}`);
}

const pdfs = readdirSync('dist', { recursive: true }).filter(path => /\.pdf$/i.test(path));
assert.deepEqual(pdfs, [cv.slice(1)], 'Expected only the public CV in dist/');
const pdf = readFileSync(`dist${cv}`);
assert.equal(pdf.toString('ascii', 0, 5), '%PDF-', 'Invalid PDF header');
assert.ok(pdf.equals(readFileSync(`public${cv}`)), 'Built CV differs from public copy');
console.log('Homepage CV link, redirects and public PDF passed');

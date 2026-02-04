import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const distIndex = resolve('dist/index.html');
const html = readFileSync(distIndex, 'utf8');

const linkRe = /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g;

const updated = html.replace(linkRe, (match, href) => {
  const hasCrossorigin = /\bcrossorigin\b/.test(match);
  const crossorigin = hasCrossorigin ? ' crossorigin' : '';
  return [
    `<link rel="preload" as="style" href="${href}"${crossorigin} onload="this.onload=null;this.rel='stylesheet'">`,
    `<noscript><link rel="stylesheet" href="${href}"${crossorigin}></noscript>`
  ].join('\n    ');
});

writeFileSync(distIndex, updated, 'utf8');

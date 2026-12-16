// Rewrites root-absolute /_next/ paths in the static export to relative ones,
// so a preview build works from any folder. Not used for the GitHub Pages build.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const out = process.argv[2] || 'out';
function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (f !== '_next') walk(p); continue; }
    if (!f.endsWith('.html')) continue;
    const up = relative(dirname(p), out) || '.';
    const pre = up === '.' ? './' : `${up}/`;
    const s = readFileSync(p, 'utf8').replace(/(["'(])\.?\/_next\//g, `$1${pre}_next/`);
    writeFileSync(p, s);
  }
}
walk(out);

// The webpack runtime loads later chunks from r.p; with a relative prefix that would
// resolve against each page's folder. Derive it from the runtime script's own URL.
const chunks = join(out, '_next/static/chunks');
for (const f of readdirSync(chunks)) {
  if (!/^webpack-.*\.js$/.test(f)) continue;
  const p = join(chunks, f);
  const s = readFileSync(p, 'utf8').replace(
    'r.p="./_next/"',
    'r.p=(document.querySelector(\'script[src*="/_next/static/chunks/webpack-"]\')||{src:"./_next/"}).src.split("_next/")[0]+"_next/"'
  );
  writeFileSync(p, s);
}

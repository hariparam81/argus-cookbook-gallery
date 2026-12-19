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
    const s = readFileSync(p, 'utf8').replace(/(["'(])\.?\/_next\//g, `$1${pre}_next/`)
      .replace(/href="\/favicon\.svg/g, `href="${pre}favicon.svg`)
      // Folder links get an explicit index.html so they open without a web server.
      .replace(/href="((?:\.\.\/)*(?:cookbooks\/)?)(#[^"]*)?"/g, (m, path, hash = "") => (path || !hash ? `href="${path}index.html${hash}"` : m));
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

// Some static hosts reserve names that start with "_": serve the assets as nxt/.
import { renameSync } from 'node:fs';
function rewriteAll(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { rewriteAll(p); continue; }
    if (!/\.(html|js|css|txt)$/.test(f)) continue;
    const s = readFileSync(p, 'utf8');
    if (s.includes('_next/')) writeFileSync(p, s.split('_next/').join('nxt/'));
  }
}
rewriteAll(out);
renameSync(join(out, '_next'), join(out, 'nxt'));

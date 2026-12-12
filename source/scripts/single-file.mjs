// Packs the Vite build into ONE self-contained index.html (CSS, JS and favicon inlined).
// Usage: node scripts/single-file.mjs dist out/index.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const [dist = 'dist', out = 'single/index.html'] = process.argv.slice(2);
let html = readFileSync(join(dist, 'index.html'), 'utf8');

// stylesheet → <style>
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, (_, href) => {
  const css = readFileSync(join(dist, href), 'utf8');
  return `<style>\n${css}\n</style>`;
});

// module script → inline module (still runs after the page is parsed)
html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/, (_, src) => {
  const js = readFileSync(join(dist, src), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">\n${js}\n</script>`;
});

// favicon → data URI
html = html.replace(/href="\.\/favicon\.svg"/, () => {
  const svg = readFileSync(join(dist, 'favicon.svg'), 'utf8');
  return `href="data:image/svg+xml,${encodeURIComponent(svg.trim())}"`;
});

if (/assets\//.test(html)) throw new Error('Something still points at assets/ — inlining failed');

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`wrote ${out} (${(html.length / 1024).toFixed(1)} KB)`);

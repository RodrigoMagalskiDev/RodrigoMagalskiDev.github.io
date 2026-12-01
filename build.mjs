// Gera o site estático em ./dist (PT em /, EN em /en/). Sem dependências: `node build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './site.config.mjs';
import { render } from './src/render.mjs';
import { llms } from './src/llms.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');

// Lê largura/altura de JPEGs para evitar layout shift (atributos width/height).
function jpegSize(file) {
  const b = readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('JPEG sem dimensões: ' + file);
}
const dims = (publicPath) => jpegSize(join(src, publicPath));

const minifyCss = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();

const css = minifyCss(readFileSync(join(src, 'styles.css'), 'utf8'));

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'en'), { recursive: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
cpSync(join(src, 'main.js'), join(out, 'main.js'));
cpSync(join(src, 'favicon.svg'), join(out, 'favicon.svg'));

// Caminho-base do site: '' na raiz de um domínio, '/repo' num subcaminho do GitHub Pages.
// Vem do siteUrl, então trocar o domínio em site.config.mjs ajusta todos os links.
const base = new URL(config.siteUrl).pathname.replace(/\/$/, '');
const withBase = (html) =>
  base
    ? html
        .replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`)
        .replace(/"src":"\/assets\//g, `"src":"${base}/assets/`)
    : html;

for (const lang of ['pt', 'en']) {
  const html = withBase(render(lang, config, dims).replace('__CSS__', () => css));
  writeFileSync(join(out, lang === 'pt' ? 'index.html' : 'en/index.html'), html);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['/', '/en/']
  .map(
    (p) => `  <url><loc>${config.siteUrl}${p}</loc><lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${config.siteUrl}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${config.siteUrl}/en/"/>
  </url>`
  )
  .join('\n')}
</urlset>
`
);
writeFileSync(join(out, 'llms.txt'), llms(config));
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`);
const host = new URL(config.siteUrl).hostname;
if (!host.endsWith('github.io')) writeFileSync(join(out, 'CNAME'), host + '\n');
if (base) console.log(`Caminho-base: ${base}/`);
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(
  join(out, '404.html'),
  `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#121210;color:#ece8df;text-align:center}a{color:#ff5b2e}</style><div><h1>404</h1><p>Página não encontrada · Page not found</p><p><a href="${base}/">Voltar ao início · Back home</a></p></div></html>`
);

const size = (dir) =>
  readdirSync(dir).reduce((sum, f) => {
    const p = join(dir, f);
    return sum + (statSync(p).isDirectory() ? size(p) : statSync(p).size);
  }, 0);
console.log(`dist/ gerado — index.html ${(statSync(join(out, 'index.html')).size / 1024).toFixed(1)} KB, total ${(size(out) / 1024 / 1024).toFixed(2)} MB`);

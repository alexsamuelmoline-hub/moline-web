// Genera una página HTML estática por unidad (título, descripción, canonical y contenido
// básico para buscadores) a partir de dist/index.html y src/data/seo.json.
import fs from 'node:fs';
const SITE = 'https://www.moline.com.ar';
const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
const base = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
fs.mkdirSync('dist/unidad', { recursive: true });
const urls = [`${SITE}/`];
const entries = [
  ...Object.entries(seo.units).map(([slug, v]) => [`unidad/${slug}`, v]),
  ...Object.entries(seo.pages ?? {}),
];
for (const [path, { title, description }] of entries) {
  const url = `${SITE}/${path}`;
  urls.push(url);
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/<!--SEO-START-->[\s\S]*?<!--SEO-END-->/,
      `<!--SEO-START--><main><h1>${esc(title.split(' | ')[0])}</h1><p>${esc(description)}</p><p><a href="/">Moliné Electromecánica, Neuquén</a>. Tel. +54 9 299 580-9928</p></main><!--SEO-END-->`);
  fs.writeFileSync(`dist/${path}.html`, html);
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${i ? '0.8' : '1.0'}</priority></url>`).join('\n') +
  `\n</urlset>\n`);
console.log(`prerender: ${urls.length - 1} páginas + sitemap`);

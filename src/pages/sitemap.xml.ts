import { contentPages } from '../lib/pages.mjs';
import { SITE } from '../data/site.mjs';

export function GET() {
  const urls = contentPages()
    .map((p) => `  <url>\n    <loc>${SITE.url}${p.path}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n${p.images.map((i) => `    <image:image>\n      <image:loc>${SITE.url}${i}</image:loc>\n    </image:image>\n`).join('')}  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

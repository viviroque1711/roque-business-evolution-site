// Gera a imagem de cada página principal a partir da cena da própria página: nome começando pela busca, 1200 e 640 px, WebP.
// Uso (com o site no ar no computador, ex.: npx astro preview --port 4329):
//   node scripts/page-images.mjs http://localhost:4329 <caminho do pacote playwright>
// Nomes fictícios das telas de exemplo viram "Exemplo"; a legenda da página diz o que é simulação (src/data/page-images.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { PAGE_IMAGES, imageFile } from '../src/data/page-images.mjs';

const [base, pw] = process.argv.slice(2);
if (!base || !pw) { console.error('uso: node scripts/page-images.mjs <url> <caminho do playwright>'); process.exit(1); }
const { chromium } = createRequire(import.meta.url)(pw);
const out = path.resolve(import.meta.dirname, '..', 'public');
fs.mkdirSync(path.join(out, 'img', 'paginas'), { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2.5 });
for (const [pagina, info] of Object.entries(PAGE_IMAGES)) {
  await p.goto(base + pagina, { waitUntil: 'networkidle' });
  // a imagem anterior (se houver) não entra na captura; espera a cena montar a tela
  await p.waitForTimeout(info.espera || 6000);
  await p.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.textContent = n.textContent.replace(/\b(?!roquebusinessevolution|aurorapremium)[a-z0-9-]+\.com(\.br)?\b/gi, 'exemplo').replace(/Sua Empresa|Sua Marca|suamarca/gi, 'Exemplo');
  });
  const cena = await p.$('.k3-obj, .xp-dev');
  if (!cena) throw new Error('sem cena em ' + pagina);
  const png = await cena.screenshot();
  for (const [w, suf] of [[1200, ''], [640, '-640w']]) {
    const dest = path.join(out, imageFile(pagina, suf));
    await sharp(png).resize({ width: w, height: Math.round(w * 2 / 3), fit: 'cover' }).webp({ quality: 80 }).toFile(dest);
    console.log(imageFile(pagina, suf), Math.round(fs.statSync(dest).size / 1024) + ' KB');
  }
}
await b.close();

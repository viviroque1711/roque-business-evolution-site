// Grava as páginas dos endereços antigos depois do build. Sem noindex de propósito: o redirecionamento embutido do Astro
// colocava noindex, o que manda o Google descartar o endereço antigo em vez de passar o histórico para o novo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REDIRECTS } from '../src/data/redirects.mjs';

const redirectHtml = (url) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Esta página mudou de endereço</title><meta http-equiv="refresh" content="0;url=${url}"><link rel="canonical" href="${url}"></head><body><p><a href="${url}">Esta página mudou de endereço</a></p></body></html>
`;

export const redirectPages = ({ base, site }) => ({
  name: 'redirect-pages',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      for (const [from, to] of Object.entries(REDIRECTS)) {
        const file = path.join(out, from, 'index.html');
        if (fs.existsSync(file)) throw new Error('redirecionamento sobre uma página que existe: ' + from);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        const url = to.startsWith('http') ? to : (base ? base + to : site + to);
        fs.writeFileSync(file, redirectHtml(url));
      }
    },
  },
});

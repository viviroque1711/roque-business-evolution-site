// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.mjs';
import { redirectPages } from './scripts/redirects-build.mjs';

// SITE_ENV=staging publica o endereço de teste do GitHub Pages (/<repo>/) com noindex; production publica no domínio.
const staging = process.env.SITE_ENV === 'staging';
const B = staging ? `/${SITE.repo}` : '';

export default defineConfig({
  site: SITE.url,
  base: staging ? `/${SITE.repo}` : '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [redirectPages({ base: B, site: SITE.url })],
});

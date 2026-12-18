// Rotas do site antigo (Horizons) que não existem mais como página. GitHub Pages não faz 301 de verdade:
// scripts/redirects-build.mjs grava em cada um uma
// página de redirecionamento imediato (meta refresh 0 + canonical), SEM noindex, que o Google trata como mudança permanente.
export const REDIRECTS = {
  '/about/': '/sobre/',
  '/cases/': '/sobre/',
  '/propositoeimpacto/': '/proposito-e-impacto/',
  '/manifesto/': '/proposito-e-impacto/',
  '/enterprise/': '/para-grandes-empresas/',
  '/pme/': '/para-pequenas-e-medias-empresas/',
  '/solutions/': '/servicos/',
  '/contact/': '/contato/',
  '/products/aurora-premium/': 'https://aurorapremium.com/',
  // TODO(EngageBot): trocar de volta para https://engagebot.com.br/ quando o site novo do EngageBot for publicado (hoje o engagebot.com.br nao e legivel por robos).
  '/products/lumo/': '/engagebot/',
  '/products/orchestra-agile/': '/software-sob-medida-e-sistemas-personalizados/',
  // 22/10/2026: "agência de IA" saiu do posicionamento (quase não é pesquisada); a página virou "agentes de IA para empresas".
  '/agencia-de-ia/': '/agentes-de-ia-para-empresas/',
  '/blog/o-que-e-agencia-de-ia/': '/blog/o-que-sao-agentes-de-ia/',
  // 30/11/2026: endereços com o nome do serviço usado no site (pedido da Viviane).
  '/criacao-de-sites/': '/criacao-de-sites-profissionais/',
  '/desenvolvimento-de-software/': '/software-sob-medida-e-sistemas-personalizados/',
  '/seo/': '/agencia-de-seo-geo-e-aeo/',
  '/geo-aeo/': '/geo-e-seo-para-ia/',
  '/agentes-de-ia/': '/agentes-de-ia-para-empresas/',
  '/reputacao-digital/': '/agencia-de-reputacao-digital/',
  '/saas/': '/desenvolvimento-de-saas-e-plataformas/',
  '/diagnostico/': '/diagnostico-digital-e-de-ia/',
  // 18/12/2026: URLs antigas com impressões no Search Console caindo em 404.
  '/blog/seo-para-ia/': '/geo-e-seo-para-ia/',
  '/blog/geo-vs-seo/': '/blog/geo-e-aeo-seo-para-buscas-com-ia/',
  '/blog/consultoria-ia-empresas/': '/diagnostico-digital-e-de-ia/',
  '/blog/geo-generative-engine-optimization/': '/geo-e-seo-para-ia/',
};

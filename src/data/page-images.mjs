// Imagem própria de cada página principal (30/11/2026). Fonte única de nome, descrição (alt) e legenda:
// o gerador de conteúdo coloca a imagem na página, o sitemap lista no mapa de imagens e o JSON-LD aponta para ela.
// Nome do arquivo = primeiro o problema que a imagem resolve ("nome"), nas palavras de quem procura, e só depois
// roque-business-evolution (pedido da Viviane: ninguém procura primeiro por um nome que não conhece).
// "alt" descreve o que se vê; telas de exemplo são identificadas como simulação.
export const PAGE_IMAGES = {
  '/empresa-de-desenvolvimento-de-software/': {
    nome: 'empresa-de-desenvolvimento-de-software-projeto-em-etapas',
    alt: 'Empresa de desenvolvimento de software: plano do projeto em etapas no notebook e agenda no celular (simulação)',
    legenda: 'Empresa de desenvolvimento de software: o projeto organizado em etapas. Simulação da Roque Business Evolution.',
  },
  '/criacao-de-sites-profissionais/': {
    nome: 'criacao-de-sites-profissionais-para-aparecer-no-google',
    alt: 'Criação de sites profissionais: site da Roque Business Evolution aberto no notebook e no celular',
    legenda: 'Criação de sites profissionais: o site da própria Roque Business Evolution no computador e no celular.',
  },
  '/software-sob-medida-e-sistemas-personalizados/': {
    nome: 'software-sob-medida-para-integrar-as-areas-da-empresa',
    espera: 4500, // momento em que o mapa das áreas está legível
    alt: 'Software sob medida e sistemas personalizados: áreas da empresa conectadas no monitor e indicadores no tablet (simulação)',
    legenda: 'Software sob medida e sistemas personalizados: as áreas da empresa conectadas. Simulação da Roque Business Evolution.',
  },
  '/desenvolvimento-de-aplicativos/': {
    nome: 'desenvolvimento-de-aplicativos-de-agendamento-para-celular',
    alt: 'Desenvolvimento de aplicativos: sistema no notebook e aplicativo de agendamento no celular, com dados de exemplo',
    legenda: 'Desenvolvimento de aplicativos: sistema e aplicativo ligados, nas telas do Aurora Premium com dados de exemplo.',
  },
  '/agencia-de-seo-geo-e-aeo/': {
    nome: 'agencia-de-seo-para-a-empresa-aparecer-no-google',
    alt: 'Agência de SEO, GEO e AEO: página de resultados do Google no notebook e perfil no mapa no celular (simulação)',
    legenda: 'Agência de SEO, GEO e AEO: o trabalho para a empresa ser encontrada no Google. Simulação, sem promessa de posição.',
  },
  '/geo-e-seo-para-ia/': {
    nome: 'seo-para-ia-empresa-nas-respostas-do-chatgpt-e-gemini',
    alt: 'GEO e SEO para IA: assistente de inteligência artificial respondendo no notebook e no celular (simulação)',
    legenda: 'GEO e SEO para IA: como uma resposta de inteligência artificial usa o conteúdo do site. Simulação, sem promessa de citação.',
  },
  '/agentes-de-ia-para-empresas/': {
    nome: 'agentes-de-ia-para-atendimento-no-whatsapp',
    alt: 'Agentes de IA para empresas: caixa de conversas no notebook e atendimento no WhatsApp no celular (simulação)',
    legenda: 'Agentes de IA para empresas: atendimento com regras e equipe no controle. Simulação da Roque Business Evolution.',
  },
  '/criacao-de-sites-em-guarulhos/': {
    nome: 'criacao-de-sites-em-guarulhos-para-empresas',
    espera: 14000, // outra tela da mesma cena, para não repetir a imagem de criação de sites
    alt: 'Criação de sites em Guarulhos: site da Roque Business Evolution no notebook e no celular',
    legenda: 'Criação de sites em Guarulhos pela Roque Business Evolution, com atendimento na sua empresa.',
  },
  '/marketing-digital-e-midia-paga/': {
    nome: 'marketing-digital-e-midia-paga-para-gerar-clientes',
    alt: 'Marketing digital e mídia paga: painel de campanhas no notebook e página de destino no celular (simulação)',
    legenda: 'Marketing digital e mídia paga: campanhas e conversões acompanhadas. Simulação da Roque Business Evolution.',
  },
  '/branding-e-identidade-digital/': {
    nome: 'branding-e-identidade-visual-para-empresas',
    alt: 'Branding e identidade digital: manual da marca no notebook e perfil nas redes no celular (simulação)',
    legenda: 'Branding e identidade digital: cores, tipografia e aplicação da marca. Simulação da Roque Business Evolution.',
  },
  '/automacao-de-processos/': {
    nome: 'automacao-de-processos-para-reduzir-tarefas-repetitivas',
    alt: 'Automação de processos: fluxo ligando formulário, sistema, WhatsApp e e-mail no notebook e confirmação no celular (simulação)',
    legenda: 'Automação de processos: o pedido passa pelas etapas sem digitação repetida. Simulação da Roque Business Evolution.',
  },
};

export const imageFile = (pagina, suffix = '') => `/img/paginas/${PAGE_IMAGES[pagina].nome}-roque-business-evolution${suffix}.webp`;

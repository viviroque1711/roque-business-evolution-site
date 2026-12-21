// Cases reais de clientes da Roque Business Evolution. Só fatos verificáveis: nada de depoimento, número ou resultado inventado.
import { li, btn } from './kit.mjs';
import { crumbLd } from './lib.mjs';
import { org, website, webpage, finalCta, hero } from './schema.mjs';

const P = '/cases/amadeu-brutus-campeao-do-the-voice-brasil/';
const crumb = [{ name: 'Início', path: '/' }, { name: 'Case Amadeu Brutus', path: P }];
const Y = 'NYHnDtG6uh0';
const amadeu = {
  path: P, og: 'sobre',
  title: 'Case Amadeu Brutus, campeão do The Voice Brasil 2026',
  description: 'A Roque Business Evolution criou e mantém o site oficial do cantor Amadeu Brutus, campeão do The Voice Brasil 2026. Veja o que foi entregue.',
  body: `${hero(crumb, 'Case: o site do cantor Amadeu Brutus, campeão do The Voice Brasil 2026', 'A Roque Business Evolution criou e cuida do site oficial do cantor <a href="https://amadeubrutus.com.br/" rel="noopener">Amadeu Brutus</a>. Em 20 de dezembro de 2026, Amadeu venceu o The Voice Brasil, pelo Time Paulo Ricardo, com 43,01% dos votos na decisão.', `<div class="btns"><a class="btn" href="https://amadeubrutus.com.br/" rel="noopener">Ver o site do Amadeu Brutus</a>${btn('Quero um site assim', 'Olá! Vi o case do Amadeu Brutus e quero um site assim.')}</div>`)}
<section class="sec white" id="entregas" aria-labelledby="ent-h"><div class="wrap"><h2 id="ent-h">O que a Roque Business Evolution entregou para o Amadeu Brutus</h2>${li([
  '<b>Site oficial do artista.</b> Agenda de shows, músicas para ouvir, vídeos, trajetória e contato para contratação de shows, em amadeubrutus.com.br.',
  '<b>SEO, GEO e AEO.</b> Dados estruturados, perguntas frequentes, mapa do site e textos escritos para o Google e para as respostas de IA.',
  '<b>Votação na primeira tela.</b> Na reta final do programa, a primeira dobra passou a mostrar as apresentações do The Voice com o QR Code da votação, também em modo telão para os shows.',
  '<b>Contagem regressiva.</b> Agenda da semana da final com contagem dia a dia e convite para votar.',
  '<b>Atualização a cada fase.</b> Audições às Cegas, Batalhas, Rodada de Fogo, Semifinal e Grande Final entraram no site no mesmo dia.',
  '<b>Versão de campeão no ar na noite da vitória.</b> Título, notícia, perguntas frequentes e dados para o Google atualizados como "campeão do The Voice Brasil 2026", com o botão "Contrate o campeão".',
  '<b>Conteúdo para as redes.</b> Reels, stories e posts da reta final, com a identidade visual do site.',
])}</div></section>
<section class="sec mist" id="trajetoria" aria-labelledby="tr-h"><div class="wrap"><h2 id="tr-h">A trajetória de Amadeu Brutus no The Voice Brasil 2026</h2>${li([
  '<b>Audições às Cegas.</b> "Ordinary", com duas cadeiras viradas.',
  '<b>Batalhas.</b> "Chão de Giz", e a ida para o Time Paulo Ricardo.',
  '<b>Rodada de Fogo.</b> "Human".',
  '<b>Semifinal.</b> "Use Somebody", com 57,9% dos votos.',
  '<b>Grande Final.</b> Campeão do Time Paulo Ricardo e campeão do The Voice Brasil 2026, com 43,01% dos votos na decisão.',
])}</div></section>
<section class="sec white" id="video" aria-labelledby="vid-h"><div class="wrap"><h2 id="vid-h">O campeão agradece: vídeo oficial do The Voice Brasil</h2><p class="read">No vídeo oficial publicado pelo The Voice Brasil, Amadeu Brutus agradece ao Brasil depois da vitória.</p><p><a href="https://www.youtube.com/shorts/${Y}" rel="noopener" target="_blank"><img src="https://i.ytimg.com/vi/${Y}/hqdefault.jpg" width="480" height="360" alt="Amadeu Brutus agradece depois de vencer o The Voice Brasil 2026 (vídeo oficial no YouTube)" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:12px"></a></p><p class="read"><a href="https://www.youtube.com/shorts/${Y}" rel="noopener" target="_blank">Assistir no YouTube</a> · vídeo oficial do The Voice Brasil (SBT/Disney+).</p></div></section>
${finalCta('Quer um site assim para a sua carreira ou empresa?', 'A Roque Business Evolution cria o site, cuida do SEO, GEO e AEO e acompanha cada momento importante. Fale pelo WhatsApp.', 'Olá! Vi o case do Amadeu Brutus e quero conversar sobre o meu site.')}`,
  get graph() { return [org(), website(), webpage(P, 'Case: site do cantor Amadeu Brutus, campeão do The Voice Brasil 2026', 'WebPage', { mentions: { '@type': 'Person', name: 'Amadeu Brutus', url: 'https://amadeubrutus.com.br/', award: 'Campeão do The Voice Brasil 2026' } }), crumbLd(crumb)]; },
};
export const CASES = [amadeu];

import { filmPlayer, caseLink } from './industry-films.mjs';

const site = 'https://thefunimation.co';
const route = '/services/explainer-videos/';
const canonical = site + route;
const title = 'Custom 2D Explainer Video Production | Funimation Studio';
const description = 'Funimation Studio in Los Angeles creates custom 2D explainer videos for products, software, and services. Watch four films and explore the storyboards behind one.';

const portfolio = [
  {
    name: 'FarmerLink', category: 'Software explainer', runtime: '2:08', duration: 'PT2M8S',
    video: '/9th%20project/farmerlink-web.mp4', poster: '/thumbnails/project-09.webp', url: '/work/farmerlink-digital-agriculture-explainer/',
    description: 'We meet the farmers in the field before we see the app. When the phone appears, the viewer already knows who will use the information it collects.'
  },
  {
    name: 'Before Health Intelligence', category: 'Health technology explainer', runtime: '3:10', duration: 'PT3M10S',
    video: '/3rd%20project/before-health-web.mp4', poster: '/thumbnails/project-03.webp', url: '/work/before-health-ai-healthcare-explainer/',
    description: 'A patient answers questions on a phone, receives a wristband alert, and talks with a clinician. Three everyday moments explain how the technology fits into care.'
  },
  {
    name: 'Upfit Supply', category: 'Product explainer', runtime: '1:12', duration: 'PT1M12S',
    video: '/5th%20project/upfit-supply-web.mp4', poster: '/thumbnails/project-05.webp', url: '/work/upfit-supply-product-explainer/',
    description: 'Two people stand beside a work van while parts and cost comparisons appear on screen. Fleet buyers can follow the upfitting decision one choice at a time.'
  }
];

const processSteps = [
  ['Discovery', 'We agree on the viewer, the question they bring, and what they should understand by the end.'],
  ['Script', 'We write the narration and read it aloud to check the language and pace.'],
  ['Storyboard', 'You review a sketch for each scene alongside the lines it illustrates.'],
  ['Design', 'We turn approved sketches into the characters, screens, and settings for your film.'],
  ['Animation', 'We set the scenes in motion and time the edit to the voiceover, music, and sound.'],
  ['Delivery', 'We export the approved film and the versions agreed for your website, presentation, or campaign.']
];

function sceneComparison(pairs) {
  const scenes = pairs.map((pair, index) => ({ ...pair, key: ['paperwork', 'meeting', 'path'][index], label: ['The paperwork', 'The meeting', 'The path forward'][index] }));
  const choices = scenes.map(({key, label}, index) => `<input type="radio" class="ex-choice" name="explainer-scene" id="ex-${key}" aria-controls="panel-${key}"${index === 0 ? ' checked' : ''}><label for="ex-${key}">${label}</label>`).join('\n');
  const panels = scenes.map(({ key, label, caption, sketch, art }) => `<div class="ex-pair" id="panel-${key}" role="group" aria-label="${label}">
    ${[[sketch, 'Storyboard sketch'], [art, 'Finished illustration']].map(([img, label]) => `<figure><img src="/${img.src}" alt="${img.alt}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async"><figcaption>${label}</figcaption></figure>`).join('')}
    <p>${caption}</p>
  </div>`).join('\n');
  return `<fieldset class="ex-scenes"><legend>Choose a scene</legend>${choices}${panels}</fieldset>`;
}

export function explainerServicePage(project, serviceSchema) {
  const featured = {
    name: 'You’re Not Alone', caseName: project.title, category: 'Family advocacy',
    video: '/' + project.video, runtime: '0:45', duration: project.videoDuration,
    poster: '/' + project.processPairs[2].art.src, url: project.card.href,
    description: 'A parent sits at a desk surrounded by school paperwork. This 45-second film for Autism Mediation follows the family from that desk to a conversation with an advisor.'
  };
  const films = [featured, ...portfolio];
  const service = { ...serviceSchema('Custom 2D explainer video production', 'Explainer video production', canonical, description), '@id': canonical + '#service' };
  const breadcrumbs = {
    '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumb',
    itemListElement: [['Home', '/'], ['Services', '/services/'], ['Explainer Videos', route]].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site + path
    }))
  };
  const webpage = {
    '@type': 'WebPage', '@id': canonical + '#webpage', name: title, description, url: canonical,
    isPartOf: { '@id': site + '/#website' }, breadcrumb: { '@id': breadcrumbs['@id'] }, mainEntity: { '@id': service['@id'] },
    video: films.map(f => ({
      '@type': 'VideoObject', name: f.name, description: f.description, url: site + f.url,
      thumbnailUrl: site + f.poster, contentUrl: site + f.video, duration: f.duration
    }))
  };
  return {
    title, description, canonical, current: 'services', bodyAttrs: 'data-motion-lite',
    ogImage: site + featured.poster, ogAlt: project.processPairs[2].art.alt, schema: [service, breadcrumbs, webpage],
    extraHead: `<link rel="preload" as="image" href="${featured.poster}">
<link rel="stylesheet" href="/css/healthcare.css">
<link rel="stylesheet" href="/css/explainer-service.css">
<script src="/js/healthcare-films.js" defer></script>`,
    body: `<main class="hc-page ex-page">
<header class="hc-hero">
  <div class="hc-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services/">Services</a><span aria-hidden="true">/</span><span aria-current="page">Explainer Videos</span></nav>
    <div class="hc-hero-grid">
      <div class="hc-intro">
        <h1>Custom 2D explainer videos</h1>
        <p>Funimation Studio writes, illustrates, and animates explainer videos in Los Angeles. We help people understand how a product works, what a service offers, or what to do next.</p>
        <div class="hc-actions"><a class="hc-primary" href="/contact/">Discuss your film</a><a class="hc-hero-link" href="#explainer-films">Explore the films <span aria-hidden="true">↓</span></a></div>
      </div>
      <figure class="hc-feature">${filmPlayer(featured)}
        <figcaption><div><p class="hc-category">${featured.category}</p><h2>${featured.name}</h2></div>
          ${caseLink(featured)}<p class="hc-feature-desc">${featured.description}</p>
        </figcaption>
      </figure>
    </div>
  </div>
</header>
<section class="hc-films" id="explainer-films" aria-labelledby="explainer-gallery-title">
  <div class="hc-inner"><h2 class="hc-section-title" id="explainer-gallery-title">Three ways to explain a product</h2>
    <div class="hc-film-grid">${portfolio.map(f => `<article class="hc-film">${filmPlayer(f)}
      <div class="hc-film-copy"><p class="hc-category">${f.category}</p><h3>${f.name}</h3><p>${f.description}</p>${caseLink(f)}</div></article>`).join('\n')}
    </div>
  </div>
</section>
<section class="hc-story" aria-labelledby="ex-art-title"><div class="hc-inner">
  <div class="hc-story-heading"><div><p class="hc-category">Inside <i>You’re Not Alone</i></p><h2 class="hc-section-title" id="ex-art-title">From pencil sketch to finished scene</h2></div>
    <p>In the opening scene, piles of paper crowd the family’s desk. By the final scene, that space has opened into a sunlit path. Compare the original drawings with the illustrations we animated.</p>
  </div>
  ${sceneComparison(project.processPairs)}
</div></section>
<section class="ex-process" aria-labelledby="ex-process-title"><div class="hc-inner">
  <h2 class="hc-section-title" id="ex-process-title">How we make an explainer video</h2>
  <ol>${processSteps.map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
  <a class="hc-text-link" href="/process/">Explore our production process <span aria-hidden="true">→</span></a>
</div></section>
<section class="hc-planning" aria-labelledby="ex-plan-title"><div class="hc-inner hc-plan-grid">
  <div><h2 class="hc-section-title" id="ex-plan-title">Planning your explainer</h2>
    <p class="ex-brief">Tell us who will watch, where the film will appear, and the one idea they should remember. An existing deck, product walkthrough, or draft script gives us a place to start.</p>
    <a class="hc-text-link" href="/contact/">Request a project quote <span aria-hidden="true">→</span></a>
  </div>
  <div class="hc-questions">
    <details open><summary>When will we see the visuals?</summary><p>First you’ll see a storyboard that pairs rough drawings with the script. After you approve the sequence, we share finished designs so you can review the look before animation begins.</p></details>
    <details><summary>How long should an explainer video be?</summary><p>Choose the runtime around the question you need to answer. Autism Mediation introduces a service in 45 seconds. Before Health takes just over three minutes to follow a patient through a care workflow. Our <a href="/blog/explainer-video-length/">guide to explainer video length</a> covers the tradeoffs.</p></details>
    <details><summary>What affects the price and production schedule?</summary><p>The number of scenes, illustration detail, character movement, voiceover, and delivery formats shape the quote. Share your target date and existing assets so we can propose a scope and schedule.</p></details>
    <details><summary>Can you explain technical or specialized products?</summary><p>Yes. We use interface animation to show a software task and character scenes to put that task in context. See examples from our <a href="/industries/saas-startups/">SaaS and startup projects</a> and <a href="/industries/healthcare/">healthcare animation work</a>.</p></details>
  </div>
</div></section>
</main>`
  };
}

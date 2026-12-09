import { filmPlayer, caseLink } from './industry-films.mjs';

const site = 'https://thefunimation.co';
const path = '/industries/saas-startups/';
const canonical = site + path;
const title = 'SaaS Explainer Videos & Startup Product Animation | Funimation';
const description = 'Funimation Studio creates SaaS explainer videos, software demos, and startup launch films. See MTech Systems’ farm platform and Scouter’s app animation.';
const films = [
  {
    name: 'MTech Systems', category: 'Enterprise software', runtime: '1:30', duration: 'PT1M30S',
    video: '/6th%20project/mtech-systems-web.mp4', poster: path + 'media/mtech-platform.webp',
    url: '/work/mtech-systems-agtech-explainer/',
    description: 'A farm manager checks a tablet as the film moves between the poultry house, the delivery truck, and the planning dashboard. Each scene gives the software a job to do.'
  },
  {
    name: 'Scouter', category: 'App launch', runtime: '0:27', duration: 'PT27S',
    video: '/14%20project/scouter-app.mp4', poster: '/thumbnails/project-14.webp',
    url: '/work/scouter-app-motion-illustration/',
    description: 'A football rolls into a sequence of match summaries and team comparisons. Illustration and animated app screens share the same pitch-green palette.'
  },
  {
    name: 'Secufy SOS', category: 'Feature walkthrough', runtime: '0:34', duration: 'PT34S',
    video: '/8th%20project/secufy-sos-web.mp4', poster: '/thumbnails/project-08.webp',
    url: '/work/secufy-sos-personal-safety-explainer/',
    description: 'A wristband, a phone alert, and a location map show how a request for help reaches a contact. Each screen answers the question of what happens next.'
  },
  {
    name: '2bcloud', caseName: 'Sela Cloud', category: 'Brand launch', runtime: '1:01', duration: 'PT1M1S',
    video: '/4th%20project/sela-cloud-web.mp4', poster: '/thumbnails/project-04.webp',
    url: '/work/sela-cloud-explainer-video/',
    description: 'A new mascot introduces 2bcloud’s visual identity. The film moves from the character’s first appearance to the redesigned cloud services website.'
  }
];

const [featured, ...more] = films;
const filmCards = more.map(film => `<article class="hc-film">
  ${filmPlayer(film)}
  <div class="hc-film-copy">
    <p class="hc-category">${film.category}</p><h3>${film.name}</h3>
    <p>${film.description}</p>${caseLink(film)}
  </div>
</article>`).join('\n');

const breadcrumb = {
  '@type': 'BreadcrumbList',
  '@id': canonical + '#breadcrumb',
  itemListElement: [['Home', '/'], ['Industries', '/industries/'], ['SaaS & Startups', path]].map(([name, href], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: site + href
  }))
};

const collection = {
  '@type': 'CollectionPage', '@id': canonical + '#webpage', url: canonical,
  name: title, description, isPartOf: { '@id': site + '/#website' },
  breadcrumb: { '@id': breadcrumb['@id'] }, about: { '@id': canonical + '#service' },
  video: films.map(film => ({
    '@type': 'VideoObject', name: film.name + ' | ' + film.category, description: film.description,
    thumbnailUrl: site + film.poster, contentUrl: site + film.video, duration: film.duration,
    url: site + film.url
  }))
};

const body = `<main class="hc-page saas-page">
<header class="hc-hero">
  <div class="hc-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/industries/">Industries</a><span aria-hidden="true">/</span><span aria-current="page">SaaS &amp; Startups</span></nav>
    <div class="hc-hero-grid">
      <div class="hc-intro">
        <h1>SaaS explainer videos and product animation</h1>
        <p>We’re Funimation Studio, a Los Angeles animation studio. We help startup founders and product teams show buyers how their software works, from the first launch film to a walkthrough of a new feature.</p>
        <div class="hc-actions"><a class="hc-primary" href="/contact/">Discuss your project</a><a class="hc-hero-link" href="#product-films">Explore the films <span aria-hidden="true">↓</span></a></div>
      </div>
      <figure class="hc-feature">
        ${filmPlayer(featured)}
        <figcaption>
          <div><p class="hc-category">${featured.category}</p><h2>${featured.name}</h2></div>
          ${caseLink(featured)}
          <p class="hc-feature-desc">${featured.description}</p>
        </figcaption>
      </figure>
    </div>
  </div>
</header>
<section class="hc-films" id="product-films" aria-labelledby="product-films-title">
  <div class="hc-inner">
    <h2 class="hc-section-title" id="product-films-title">Product launches and walkthroughs</h2>
    <div class="hc-film-grid">${filmCards}</div>
  </div>
</section>
<section class="hc-story" aria-labelledby="scouter-scene">
  <div class="hc-inner">
    <div class="hc-story-heading">
      <div><p class="hc-category">Inside the Scouter film</p><h2 class="hc-section-title" id="scouter-scene">Kickoff, from sketch to screen</h2></div>
      <p>For Scouter’s football app, we framed kickoff from the stands. The pencil sketch establishes the fans’ point of view. In the finished scene, the same stadium takes on the app’s green palette.</p>
    </div>
    <div class="saas-compare">
      <figure><img src="${path}media/scouter-kickoff-storyboard.webp" width="600" height="338" loading="lazy" decoding="async" alt="Pencil storyboard of three football fans watching kickoff from the stands"><figcaption>Original storyboard</figcaption></figure>
      <figure><img src="${path}media/scouter-kickoff-artwork.webp" width="800" height="450" loading="lazy" decoding="async" alt="Finished Scouter illustration of three fans overlooking a bright green football pitch"><figcaption>Finished illustration</figcaption></figure>
    </div>
    <a class="hc-text-link saas-scene-link" href="/work/scouter-app-motion-illustration/">Explore the Scouter project <span aria-hidden="true">→</span></a>
  </div>
</section>
<section class="hc-planning" aria-labelledby="saas-plan-title">
  <div class="hc-inner hc-plan-grid">
    <div>
      <h2 class="hc-section-title" id="saas-plan-title">Planning your product animation</h2>
      <p class="saas-brief">Start with one person, one task, and the change you want them to see. A screen recording, Figma prototype, or short product brief gives us enough to discuss the format and scope.</p>
      <a class="hc-text-link" href="/contact/">Tell us about your launch <span aria-hidden="true">→</span></a>
    </div>
    <div class="hc-questions">
      <details open><summary>Do we need an explainer or a software demo?</summary><p>An <a href="/services/explainer-videos/">explainer video</a> introduces the problem, who the product helps, and why someone would use it. Choose a <a href="/services/saas-product-animation/">software demo</a> when buyers need to see a particular task, such as comparing two teams on Scouter.</p></details>
      <details><summary>Can we start before the interface is final?</summary><p>Yes. We can storyboard the task from a prototype or recorded walkthrough. Your team reviews the sequence and confirms which screens are ready before we animate the interface.</p></details>
      <details><summary>Can the animation respond to a user?</summary><p>Yes. A Rive animation can respond to a hover, tap, or change of state. Try <a href="/work/bazaar-interactive-icon-animation/#interactive-icons">Bazaar’s interactive icons</a> or explore our <a href="/services/interactive-web-animation/">Rive and Lottie work</a>.</p></details>
      <details><summary>How do you estimate cost and timing?</summary><p>Tell us where the animation will appear, your launch date, and which screens or brand assets you already have. We scope the scenes, review rounds, and formats with you before quoting a price and schedule.</p></details>
    </div>
  </div>
</section>
</main>`;

export function saasIndustryPage(serviceSchema) {
  const service = serviceSchema('SaaS explainer videos and product animation', 'Animation for software companies and startups', canonical, description);
  return {
    title, description, canonical, current: 'industries',
    ogImage: site + featured.poster, ogAlt: 'MTech Systems animation showing a farm software dashboard and a delivery truck',
    schema: [{ ...service, '@id': canonical + '#service' }, breadcrumb, collection],
    extraHead: `<link rel="preload" as="image" href="${featured.poster}">
<link rel="stylesheet" href="/css/healthcare.css">
<link rel="stylesheet" href="/css/saas-industry.css">
<script src="/js/healthcare-films.js" defer></script>`,
    bodyAttrs: 'data-motion-lite', body
  };
}

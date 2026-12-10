import { caseLink, filmPlayer } from './industry-films.mjs';

const site = 'https://thefunimation.co';
const route = '/services/saas-product-animation/';
const canonical = site + route;
const title = 'SaaS Product Animation & Software Demo Videos | Funimation';
const description = 'Funimation Studio in Los Angeles creates animated software demos, feature launch videos, and onboarding walkthroughs. Watch Scouter and three more product films.';

const projects = [
  {
    name: 'MTech Systems', category: 'Enterprise software', runtime: '1:30', duration: 'PT1M30S',
    url: '/work/mtech-systems-agtech-explainer/', poster: '/industries/saas-startups/media/mtech-platform.webp',
    video: '/6th%20project/mtech-systems-web.mp4',
    description: 'The film cuts from a poultry house and a delivery truck to a planning dashboard. Each change of scene connects a piece of software to the person using it.'
  },
  {
    name: 'Greenopia', category: 'Search and discovery', runtime: '2:20', duration: 'PT2M20S',
    url: '/work/greenopia-sustainability-explainer/', poster: '/thumbnails/project-07.webp',
    video: '/7th%20project/greenopia-web.mp4',
    description: 'A shopper wants to find a sustainable business. A search field, results list, and map turn that question into a directory walkthrough.'
  },
  {
    name: 'Secufy SOS', category: 'Mobile feature walkthrough', runtime: '0:34', duration: 'PT34S',
    url: '/work/secufy-sos-personal-safety-explainer/', poster: '/thumbnails/project-08.webp',
    video: '/8th%20project/secufy-sos-web.mp4',
    description: 'A wristband, an alert, and a map show both sides of a request for help. The viewer sees what one person triggers and what their contact receives.'
  }
];

const chapters = [
  { at: 1, time: '0:01', name: 'Opening kick' },
  { at: 7, time: '0:07', name: 'App features' },
  { at: 14, time: '0:14', name: 'Kickoff scene' }
];

export function productAnimationPage(scouter, serviceSchema) {
  const featured = {
    name: scouter.title, url: scouter.card.href, video: '/' + scouter.video, poster: '/thumbnails/project-14.webp',
    category: 'App launch film', runtime: '0:27', duration: 'PT27S',
    description: 'An illustrated football leads into Scouter’s app. Three screens show match insights, summaries, and team comparisons before the film returns to the pitch.'
  };
  const service = { ...serviceSchema('SaaS product animation', 'Software demo and feature launch video production', canonical, description), '@id': canonical + '#service' };
  const breadcrumb = {
    '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumb',
    itemListElement: [['Home', '/'], ['Services', '/services/'], ['SaaS Product Animation', route]].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site + path
    }))
  };
  const page = {
    '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: title, description,
    isPartOf: { '@id': site + '/#website' }, mainEntity: { '@id': service['@id'] }, breadcrumb: { '@id': breadcrumb['@id'] },
    video: [featured, ...projects].map(film => ({
      '@type': 'VideoObject', name: film.name, description: film.description, thumbnailUrl: site + film.poster,
      contentUrl: site + film.video, duration: film.duration, url: site + film.url
    }))
  };
  return {
    title, description, canonical, current: 'services', bodyAttrs: 'data-motion-lite',
    ogImage: site + '/' + scouter.poster, ogAlt: scouter.card.alt, schema: [service, breadcrumb, page],
    extraHead: `<link rel="preload" as="image" href="${featured.poster}">
<link rel="stylesheet" href="/css/healthcare.css">
<link rel="stylesheet" href="/css/product-animation.css">
<script defer src="/js/healthcare-films.js"></script>
<script defer src="/js/product-film-chapters.js"></script>`,
    body: `<main class="hc-page pd-page">
<header class="hc-hero">
  <div class="hc-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services/">Services</a><span aria-hidden="true">/</span><span aria-current="page">SaaS Product Animation</span></nav>
    <div class="hc-hero-grid">
      <div class="hc-intro">
        <h1>SaaS product animation and software demos</h1>
        <p>We turn product screens and Figma prototypes into animated demos, feature launch videos, and onboarding walkthroughs. Our team at Funimation Studio in Los Angeles builds each film around a task your customer wants to complete.</p>
        <div class="hc-actions"><a class="hc-primary" href="/contact/">Discuss your product</a><a class="hc-hero-link" href="#product-examples">Explore the films <span aria-hidden="true">↓</span></a></div>
      </div>
      <figure class="hc-feature" id="scouter-film">
        ${filmPlayer(featured)}
        <figcaption>
          <div><p class="hc-category">${featured.category}</p><h2>${featured.name}</h2></div>
          ${caseLink(featured)}<p class="hc-feature-desc">${featured.description}</p>
          <div class="pd-chapters" role="group" aria-label="Scouter film chapters"><p>Jump to a scene</p>
            <div>${chapters.map(c => `<a data-film-time="${c.at}" href="${featured.video}#t=${c.at}" aria-label="Play ${c.name} at ${c.time}"><span>${c.time}</span> ${c.name}</a>`).join('')}</div>
          </div>
        </figcaption>
      </figure>
    </div>
  </div>
</header>
<section class="hc-films" id="product-examples" aria-labelledby="pd-work"><div class="hc-inner">
  <h2 class="hc-section-title" id="pd-work">Product workflows in motion</h2>
  <div class="hc-film-grid">${projects.map(f => `<article class="hc-film">${filmPlayer(f)}<div class="hc-film-copy">
    <p class="hc-category">${f.category}</p><h3>${f.name}</h3><p>${f.description}</p>${caseLink(f)}</div></article>`).join('\n')}</div>
</div></section>
<section class="hc-story" aria-labelledby="pd-design"><div class="hc-inner">
  <div class="hc-story-heading">
    <div><p class="hc-category">Inside the Scouter film</p><h2 class="hc-section-title" id="pd-design">Three features in one shot</h2></div>
    <p>In the storyboard, the three rectangles are still empty. Their headings establish what viewers will compare. In the finished shot, match data and a team chart fill those same spaces.</p>
  </div>
  <div class="pd-frames">
    <figure><img src="${route}media/scouter-feature-sketch.webp" width="600" height="338" alt="Scouter pencil storyboard with three columns for insights, match summaries, and team comparison" loading="lazy" decoding="async"><figcaption>Original storyboard</figcaption></figure>
    <figure><img src="${route}media/scouter-feature-art.webp" width="800" height="450" alt="Finished Scouter interface with match cards and a team comparison chart in three green columns" loading="lazy" decoding="async"><figcaption>Finished interface artwork</figcaption></figure>
  </div>
  <a class="hc-text-link pd-case" href="${featured.url}">See Scouter’s full storyboard <span aria-hidden="true">→</span></a>
</div></section>
<section class="pd-formats" aria-labelledby="pd-format-title"><div class="hc-inner">
  <h2 class="hc-section-title" id="pd-format-title">Which product video fits your release?</h2>
  <dl>
    <div><dt>Feature launch video</dt><dd>Show returning customers what changed. Start with a familiar task, introduce the new feature, and end on the result.</dd></div>
    <div><dt>Animated software demo</dt><dd>Give buyers a guided look at one workflow. Follow a specific example from the first input through to the output they care about.</dd></div>
    <div><dt>Onboarding walkthrough</dt><dd>Help a new user complete their first task. Keep screen labels and actions in the same order they’ll see inside the product.</dd></div>
  </dl>
</div></section>
<section class="hc-planning" aria-labelledby="pd-plan"><div class="hc-inner hc-plan-grid">
  <div><h2 class="hc-section-title" id="pd-plan">Planning your product video</h2>
    <p class="pd-brief">Send us one workflow, who uses it, and where the film will play. A prototype, a few screens, or a narrated screen recording is enough to start the conversation.</p>
    <a class="hc-text-link" href="/contact/">Request a project quote <span aria-hidden="true">→</span></a>
  </div>
  <div class="hc-questions">
    <details open><summary>Can you work from Figma before launch?</summary><p>Yes. We can map a flow using your Figma prototype, wireframes, or screen recording. Your product team reviews the actions, labels, and screen states before animation.</p></details>
    <details><summary>How does production work?</summary><p>We agree on the audience and task, write the script, and storyboard the clicks and transitions. After you approve the interface artwork, we animate, add sound, and deliver the agreed formats. See our <a href="/process/">production process</a>.</p></details>
    <details><summary>Can the same demo work for sales and onboarding?</summary><p>Yes, if the audiences need to see the same task. A sales cut can move quickly to the result, while an onboarding cut can pause on each action. We plan the versions and screen sizes when we scope the project.</p></details>
    <details><summary>How do you estimate cost and timing?</summary><p>We look at the number of screens, how much of the UI is final, the complexity of the transitions, and the versions you need. Share the launch date and review schedule so we can quote the work.</p></details>
    <details><summary>Can visitors interact with the animation?</summary><p>For a hands-on experience, we create <a href="/services/interactive-web-animation/">interactive web animation with Rive and Lottie</a>. You can also explore more <a href="/industries/saas-startups/">SaaS and startup films</a>.</p></details>
  </div>
</div></section>
</main>`
  };
}

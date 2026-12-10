import { filmPlayer, caseLink } from './industry-films.mjs';

const site = 'https://thefunimation.co';
const route = '/services/character-animation/';
const canonical = site + route;
const title = '2D Character Animation & Mascot Design | Funimation Studio';
const description = 'Funimation Studio in Los Angeles designs and animates 2D characters for films, brands, and apps. Watch our character work and try EANI’s interactive expressions.';
const eani = '/work/eani-rive-character-animation/';

const featured = {
  name: 'Buddywerking Vlaanderen', category: 'Social impact film', runtime: '0:28', duration: 'PT28S',
  video: '/10%20project/buddywerking-web.mp4', poster: '/thumbnails/project-10.webp', url: '/work/buddywerking-vlaanderen-social-impact-explainer/',
  description: 'A hand on a shoulder starts a friendship. This short film introduces a volunteer buddy program through two people meeting on a park bench.'
};

const films = [
  {
    name: 'Autism Mediation', category: 'Family advocacy', runtime: '0:45', duration: 'PT45S',
    video: '/work/autism-mediation-explainer/youre-not-alone.mp4', poster: '/work/autism-mediation-explainer/consultation-art.webp', url: '/work/autism-mediation-explainer/',
    description: 'In You’re Not Alone, a parent works through a stack of school paperwork while her child plays nearby. By the last scene, they’re walking hand in hand.'
  },
  {
    name: 'Hancock Health', category: 'Patient education', runtime: '6:54', duration: 'PT6M54S',
    video: '/2nd%20project/hancock-health-web.mp4', poster: '/industries/healthcare/media/hancock-community-care.webp', url: '/work/hancock-health-explainer-animation/',
    description: 'A clinician’s open hand welcomes a patient into the clinic. We worked with Moov Studio on this longer film about the people behind a community care network.'
  }
];

const poses = [
  { file: 'bench', label: 'Alone on the bench', alt: 'A figure sits with chin in hand as silhouettes walk past the bench', copy: 'The passersby keep moving. The seated figure rests their chin in one hand.' },
  { file: 'coffee', label: 'Coffee for two', alt: 'Two friends face each other across a café table holding cups', copy: 'Across a café table, a lifted cup turns the opening gesture into an everyday friendship.' },
  { file: 'fist-bump', label: 'A shared gesture', alt: 'The two characters smile and reach toward each other for a fist bump', copy: 'Both arms reach toward the middle of the frame. The final fist bump belongs to them equally.' }
];

export function characterServicePage(eaniPlayer, serviceSchema) {
  const service = { ...serviceSchema('2D character animation and mascot design', 'Character design, animation for film, and interactive character animation', canonical, description), '@id': canonical + '#service' };
  const breadcrumb = {
    '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumb',
    itemListElement: [['Home', '/'], ['Services', '/services/'], ['Character Animation', route]].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site + path
    }))
  };
  const webPage = {
    '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: title, description,
    isPartOf: { '@id': site + '/#website' }, mainEntity: { '@id': service['@id'] }, breadcrumb: { '@id': breadcrumb['@id'] },
    mentions: { '@type': 'CreativeWork', '@id': site + eani + '#project', name: 'EANI interactive Rive character animation', url: site + eani },
    video: [featured, ...films].map(f => ({
      '@type': 'VideoObject', name: f.name, description: f.description, thumbnailUrl: site + f.poster,
      contentUrl: site + f.video, duration: f.duration, url: site + f.url
    }))
  };

  return {
    title, description, canonical, current: 'services', bodyAttrs: 'data-motion-lite', schema: [service, breadcrumb, webPage],
    ogImage: site + featured.poster, ogAlt: 'A volunteer greets a person sitting on a park bench in Buddywerking Vlaanderen',
    extraHead: `<link rel="preload" as="image" href="${featured.poster}">
<link rel="stylesheet" href="/css/healthcare.css">
<link rel="stylesheet" href="/css/character-service.css">
<script defer src="/js/healthcare-films.js"></script>`,
    body: `<main class="hc-page char-page">
<header class="hc-hero"><div class="hc-inner">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services/">Services</a><span aria-hidden="true">/</span><span aria-current="page">Character Animation</span></nav>
  <div class="hc-hero-grid">
    <div class="hc-intro"><h1>2D character animation and mascot design</h1>
      <p>We design and animate characters for films, brands, and apps. At Funimation Studio in Los Angeles, we work out how a character holds a cup, greets a stranger, or reacts to a tap. Those small decisions give each one a personality.</p>
      <div class="hc-actions"><a class="hc-primary" href="/contact/">Discuss your character</a><a class="hc-hero-link" href="#eani-character">Try EANI’s expressions <span aria-hidden="true">↓</span></a></div>
    </div>
    <figure class="hc-feature">${filmPlayer(featured)}
      <figcaption><div><p class="hc-category">${featured.category}</p><h2>${featured.name}</h2></div>${caseLink(featured)}<p class="hc-feature-desc">${featured.description}</p></figcaption>
    </figure>
  </div>
</div></header>
<section class="hc-story" aria-labelledby="char-poses"><div class="hc-inner">
  <div class="hc-story-heading"><div><p class="hc-category">Inside Buddywerking Vlaanderen</p><h2 id="char-poses" class="hc-section-title">A friendship in three poses</h2></div>
    <p>Watch the space between the characters. It starts with one person sitting alone and closes with two friends reaching for each other.</p></div>
  <div class="hc-frames">${poses.map(p => `<figure><img src="${route}media/buddywerking-${p.file}.webp" alt="${p.alt}" width="720" height="405" loading="lazy" decoding="async"><figcaption><strong>${p.label}</strong><p>${p.copy}</p></figcaption></figure>`).join('\n')}</div>
</div></section>
<section class="char-demo" id="eani-character" aria-labelledby="char-eani"><div class="hc-inner char-demo-grid">
  <div><p class="hc-category">Interactive character design</p><h2 id="char-eani" class="hc-section-title">Give EANI an expression</h2>
    <p>EANI is a conversation partner for people practicing English. Choose <strong>Wink</strong>, <strong>Curious</strong>, or one of the other expressions in the demo. A change in the eyes, the tilt of the head, or the position of a hand gives the same character a different voice.</p>
    <a class="hc-text-link" href="${eani}">See how we animated EANI in Rive <span aria-hidden="true">↗</span></a></div>
  <div class="char-stage">${eaniPlayer}</div>
</div></section>
<section class="hc-films" aria-labelledby="char-more"><div class="hc-inner">
  <h2 class="hc-section-title" id="char-more">Character acting in explainer films</h2>
  <div class="hc-film-grid">${films.map(f => `<article class="hc-film">${filmPlayer(f)}<div class="hc-film-copy"><p class="hc-category">${f.category}</p><h3>${f.name}</h3><p>${f.description}</p>${caseLink(f)}</div></article>`).join('\n')}</div>
</div></section>
<section class="hc-planning" aria-labelledby="char-plan"><div class="hc-inner hc-plan-grid">
  <div><h2 class="hc-section-title" id="char-plan">Planning your character animation</h2>
    <p class="char-brief">Send us a sketch, an existing mascot, or a description of who your character is. Tell us one thing they need to do and where people will see them.</p>
    <a class="hc-text-link" href="/contact/">Request a character animation quote <span aria-hidden="true">→</span></a></div>
  <div class="hc-questions">
    <details open><summary>Can you animate our existing mascot?</summary><p>Yes. Send your artwork and brand guidelines. We look at how the character is drawn, then test a pose or expression so you can check that it still feels like your mascot in motion.</p></details>
    <details><summary>What will we review for a new character?</summary><p>First we agree on the character’s role and explore its shape and proportions. You review the design, expressions, and key poses before we animate. For a film, a storyboard shows how the character acts from one shot to the next. See our <a href="/process/">production process</a>.</p></details>
    <details><summary>How does an interactive character work in an app?</summary><p>We plan which actions trigger each reaction. A tap might prompt a wave, or completing a task might trigger a celebration. In Rive, a state machine connects those reactions. See our <a href="/services/interactive-web-animation/">interactive web animation work</a>.</p></details>
    <details><summary>What files do we receive?</summary><p>For a film or campaign, we agree on video formats and crops for each placement. For an interactive character, we plan the runtime file and handoff with your developers. Tell us at the start if you also need editable artwork, a rig, or a reusable pose library.</p></details>
    <details><summary>What determines the price and schedule?</summary><p>We quote from the number of characters, scenes, expressions, and deliverables. A finished mascot with one reaction takes different preparation than a new cast with dialogue. Share your launch date and any approved artwork so we can estimate both.</p></details>
  </div>
</div></section>
</main>`
  };
}


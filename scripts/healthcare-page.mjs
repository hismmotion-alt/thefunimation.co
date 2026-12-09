const films = [
  {
    name: 'Hancock Health', category: 'Patient education', runtime: '6:54',
    video: '/2nd%20project/hancock-health-web.mp4', poster: '/industries/healthcare/media/hancock-community-care.webp',
    url: '/work/hancock-health-explainer-animation/',
    description: 'A patient meets the people behind a community care network. Created in collaboration with Moov Studio.'
  },
  {
    name: 'Before Health Intelligence', category: 'Health technology', runtime: '3:10',
    video: '/3rd%20project/before-health-web.mp4', poster: '/thumbnails/project-03.webp',
    url: '/work/before-health-ai-healthcare-explainer/',
    description: 'A wristband, a phone, and a conversation with a clinician show how wearable data fits into everyday care.'
  },
  {
    name: 'ISMED-CLIM', category: 'Public health', runtime: '1:42',
    video: '/1st%20project/Pregnanq%20women.mp4', poster: '/thumbnails/project-01.webp',
    url: '/work/ismed-clim-climate-health-animation/',
    description: 'A film from the Mediterranean climate-health series follows a pregnant woman through a day of summer heat.'
  },
  {
    name: 'Buddywerking Vlaanderen', category: 'Mental health', runtime: '0:28',
    video: '/10%20project/buddywerking-web.mp4', poster: '/thumbnails/project-10.webp',
    url: '/work/buddywerking-vlaanderen-social-impact-explainer/',
    description: 'Two people meet on a park bench. Their first conversation introduces a volunteer buddy program for people facing isolation.'
  }
];

function filmPlayer(film) {
  return `<div class="hc-player">
    <video controls playsinline preload="none" width="1920" height="1080" poster="${film.poster}" aria-label="${film.name} film" tabindex="0">
      <source src="${film.video}" type="video/mp4">
      <a href="${film.video}">Watch the ${film.name} film</a>
    </video>
    <button type="button" class="hc-play" hidden aria-label="Play the ${film.name} film">
      <span class="hc-play-label"><span class="hc-play-icon" aria-hidden="true"></span>Play film <span class="hc-runtime">${film.runtime}</span></span>
    </button>
  </div>`;
}

function caseLink(film) {
  return `<a class="hc-text-link" href="${film.url}" aria-label="Read the ${film.name} case study">Read case study <span aria-hidden="true">↗</span></a>`;
}

const featured = films[0];
const others = films.slice(1).map(film => `<article class="hc-film">
  ${filmPlayer(film)}
  <div class="hc-film-copy">
    <p class="hc-category">${film.category}</p>
    <h3>${film.name}</h3>
    <p>${film.description}</p>
    ${caseLink(film)}
  </div>
</article>`).join('\n');

export const healthcareBody = `<main class="hc-page">
  <header class="hc-hero">
    <div class="hc-inner">
      <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/industries/">Industries</a><span aria-hidden="true">/</span><span aria-current="page">Healthcare</span></nav>
      <div class="hc-hero-grid">
        <div class="hc-intro">
          <h1>Healthcare animation for patients and care teams</h1>
          <p>We turn care instructions, clinical products, and public health research into illustrated films that patients, families, and clinicians can follow.</p>
          <div class="hc-actions"><a class="hc-primary" href="/contact/">Discuss your project</a><a class="hc-hero-link" href="#healthcare-films">Explore the films <span aria-hidden="true">↓</span></a></div>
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
  <section class="hc-films" id="healthcare-films" aria-labelledby="healthcare-films-title">
    <div class="hc-inner">
      <h2 id="healthcare-films-title" class="hc-section-title">More healthcare films</h2>
      <div class="hc-film-grid">${others}</div>
    </div>
  </section>
  <section class="hc-story" aria-labelledby="healthcare-story-title">
    <div class="hc-inner">
      <div class="hc-story-heading">
        <div><p class="hc-category">Inside the Before Health film</p><h2 class="hc-section-title" id="healthcare-story-title">From a wristband to a care conversation</h2></div>
        <p>To explain predictive health technology, we followed one person across three scenes. The story moves from what they enter on their phone to what they discuss with their care team.</p>
      </div>
      <div class="hc-frames">
        <figure><img src="/industries/healthcare/media/health-questionnaire.webp" width="720" height="405" alt="An illustrated questionnaire beside a patient’s phone" loading="lazy" decoding="async"><figcaption><span aria-hidden="true">01</span> Completing the questionnaire</figcaption></figure>
        <figure><img src="/industries/healthcare/media/wearable-alert.webp" width="720" height="405" alt="A wristband displays a prompt to contact the care team" loading="lazy" decoding="async"><figcaption><span aria-hidden="true">02</span> Receiving a wearable alert</figcaption></figure>
        <figure><img src="/industries/healthcare/media/care-conversation.webp" width="720" height="405" alt="A patient shows their phone to a clinician during a conversation" loading="lazy" decoding="async"><figcaption><span aria-hidden="true">03</span> Talking with a clinician</figcaption></figure>
      </div>
    </div>
  </section>
  <section class="hc-planning" aria-labelledby="hc-plan-title">
    <div class="hc-inner hc-plan-grid">
      <div>
        <h2 class="hc-section-title" id="hc-plan-title">Planning your healthcare film</h2>
        <p class="hc-time"><strong>10–25 days</strong><span>Typical production time for a 60-second healthcare explainer. The number of scenes and the time your reviewers need shape the schedule.</span></p>
        <a class="hc-text-link" href="/contact/">Request a project timeline <span aria-hidden="true">→</span></a>
      </div>
      <div class="hc-questions">
        <details open><summary>When does our clinical team review the film?</summary><p>We share the script and storyboard before animation. Your reviewers can check terminology, patient instructions, and what appears on screen while changes are still easy to make.</p></details>
        <details><summary>What should we send to get started?</summary><p>Tell us who will watch, what they should understand afterward, and when you need the film. An approved script, patient handout, or product walkthrough gives us a starting point.</p></details>
        <details><summary>Can you show how a healthcare app works?</summary><p>Yes. We can combine interface animation and character scenes to show who uses the app, what they see, and what happens next. Explore our <a href="/services/app-motion-design/">app motion design</a> and <a href="/services/explainer-videos/">explainer video services</a>.</p></details>
      </div>
    </div>
  </section>
</main>`;

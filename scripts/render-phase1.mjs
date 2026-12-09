import { optimizeImages } from './optimize-images.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { registerPhase2 } from './phase2-pages.mjs';
import { registerPhase3 } from './phase3-pages.mjs';

const OUTPUT_ROOT = fileURLToPath(new URL('../', import.meta.url));
const AUTISM_MEDIATION = JSON.parse(fs.readFileSync(new URL('./autism-mediation-project.json', import.meta.url), 'utf8'));
const SCOUTER_PROJECT = JSON.parse(fs.readFileSync(new URL('./scouter-project.json', import.meta.url), 'utf8'));

const ORG_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://thefunimation.co/#organization',
  name: 'Funimation Studio',
  alternateName: 'Funimation',
  url: 'https://thefunimation.co/',
  logo: 'https://thefunimation.co/Fun!%20logo%20dark.svg',
  email: 'hello@thefunimation.co',
  telephone: '+1-818-966-4249',
  description: 'Funimation creates explainer videos, product animation, and interactive web motion for SaaS and startups across the US and Canada.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '16437 Knapp Street',
    addressLocality: 'North Hills',
    addressRegion: 'CA',
    addressCountry: 'US'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+1-818-966-4249',
    email: 'hello@thefunimation.co',
    availableLanguage: 'English'
  },
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' }
  ],
  sameAs: [
    'https://www.linkedin.com/company/funanimation/'
  ]
};

function escape(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function nav(current) {
  const item = (href, label, key) => {
    const active = current === key ? ' aria-current="page"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  };
  return `<nav>
  <div class="nav-inner">
    <a class="logo" href="/" aria-label="Funimation Studio home">
      <img src="/Fun!%20logo%20dark.svg" alt="Funimation Studio">
    </a>
    <button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primaryNav">☰</button>
    <div class="nav-links" id="primaryNav">
      ${item('/work/', 'Work', 'work')}
      ${item('/services/', 'Services', 'services')}
      ${item('/process/', 'Process', 'process')}
      ${item('/about/', 'About', 'about')}
      ${item('/contact/', 'Get a free consultation', 'contact').replace('<a ', '<a class="btn-primary" ')}
    </div>
  </div>
</nav>`;
}

function footer() {
  return `<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <div class="logo logo-footer" style="margin-bottom:4px;">
        <img src="/Fun!%20logo%20white.svg" alt="Funimation Studio" loading="lazy" decoding="async">
      </div>
      <p>A Los Angeles–based animation studio creating explainer videos, interactive web animations, app motion, character animation, and motion graphics for SaaS companies, startups, and modern businesses.</p>
    </div>
    <div class="footer-col">
      <h6>Navigation</h6>
      <a href="/work/">Work</a>
      <a href="/services/">Services</a>
      <a href="/process/">Process</a>
      <a href="/about/">About</a>
      <a href="/industries/">Industries</a>
      <a href="/blog/">Blog</a>
      <a href="/contact/">Contact</a>
    </div>
    <div class="footer-col">
      <h6>Services</h6>
      <a href="/services/explainer-videos/">Explainer Videos</a>
      <a href="/services/saas-product-animation/">SaaS Animation</a>
      <a href="/services/interactive-web-animation/">Web Animation</a>
      <a href="/services/app-motion-design/">App Motion</a>
      <a href="/services/character-animation/">Character Animation</a>
      <a href="/services/motion-graphics/">Motion Graphics</a>
    </div>
    <div class="footer-col">
      <h6>Contact</h6>
      <a href="mailto:hello@thefunimation.co">hello@thefunimation.co</a>
      <a href="tel:+18189664249">(+1) 818 966 4249</a>
      <span class="footer-contact-text">16437 Knapp Street<br>North Hills, CA</span>
      <a href="https://www.linkedin.com/company/funanimation/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Funimation Studio. All rights reserved.</span>
    <span>Made with motion ✨</span>
  </div>
</footer>`;
}

function faq(items) {
  return `<div class="faq-list reveal">
      ${items.map(({ q, a }) => `<div class="faq-item">
        <button class="faq-q" onclick="this.parentElement.classList.toggle('open')">
          ${q}
          <span class="icon">+</span>
        </button>
        <div class="faq-a"><p>${a}</p></div>
      </div>`).join('\n      ')}
    </div>`;
}

function cta(title, copy, primary = { href: '/contact/', label: 'Get a free consultation' }, secondary = { href: '/work/', label: 'See our work' }) {
  return `<section class="final-cta" id="cta">
  <div class="blob blob-1" style="width:450px;height:450px"></div>
  <div class="blob blob-2" style="width:380px;height:380px"></div>
  <h2>${title}</h2>
  <p>${copy}</p>
  <div class="hero-btns">
    <a href="${primary.href}" class="btn-primary">${primary.label}</a>
    <a href="${secondary.href}" class="btn-secondary">${secondary.label}</a>
  </div>
</section>`;
}

const HERO_CTAS = `<div class="hero-btns">
      <a href="/contact/" class="btn-primary">Get a free consultation</a>
      <a href="/work/" class="btn-secondary">See our work</a>
    </div>`;

function proofStrip({ video, poster, stills = [], label = 'Work in motion' }) {
  const cells = [];
  if (video) {
    cells.push(`<div class="proof-cell proof-video" data-hydrate-media>
      <video controls preload="none" poster="${poster}" width="1920" height="1080">
        <source data-src="${video}" type="video/mp4">
      </video>
    </div>`);
  }
  stills.forEach(still => {
    cells.push(`<div class="proof-cell"><img src="${still.src}" alt="${escape(still.alt)}" loading="lazy" decoding="async"></div>`);
  });
  return `<section class="proof-strip" aria-label="${escape(label)}">
  <div class="section-inner proof-strip-inner">
    ${cells.join('\n    ')}
  </div>
</section>`;
}

const BAZAAR_ICONS = [
  { src: 'https://rive.app/s/jnWiap4xwUyTwzj0M5uZhQ/embed', frame: '/bazaar/frames/01.png' },
  { src: 'https://rive.app/s/kLDNhJdhoU2DvY19aiHJkQ/embed', frame: '/bazaar/frames/02.png' },
  { src: 'https://rive.app/s/mcV4lUTPBEmtRWzSiIWklw/embed', frame: '/bazaar/frames/03.png' },
  { src: 'https://rive.app/s/ex290J8yKEuKhFn5CPiFnQ/embed', frame: '/bazaar/frames/04.png' },
  { src: 'https://rive.app/s/hmuv20UmekyWcseE6yhyyw/embed', frame: '/bazaar/frames/05.png' },
  { src: 'https://rive.app/s/WeifwonwnkqCjAligEDshA/embed', frame: '/bazaar/frames/06.png' },
  { src: 'https://rive.app/s/z4mQrdbJW0i_kRwuy2VtsA/embed', frame: '/bazaar/frames/07.png' },
  { src: 'https://rive.app/s/ld273qprv0_dxu3OztUOFw/embed', frame: '/bazaar/frames/08.png' },
  { src: 'https://rive.app/s/1Kp3JxG5FUSWYG_QFcxcXg/embed', frame: '/bazaar/frames/09.png' },
  { src: 'https://rive.app/s/--ZdVd43mEi4m49uK35j1g/embed', frame: '/bazaar/frames/10.png' },
  { src: 'https://rive.app/s/-4LQ5Dh72E6b7Bu5BGx_mA/embed', frame: '/bazaar/frames/11.png' }
];

function bazaarGallery(items = BAZAAR_ICONS) {
  return `<section class="rive-project-gallery" id="interactive-icons" data-rive-hover>
    <div class="rive-project-head">
      <h3>Icon system</h3>
      <p>Hover an icon to play. The art is ready — two live at a time.</p>
    </div>
    <div class="rive-gallery-grid">
      ${items.map(item => `<div class="rive-embed-card">
        <img class="rive-poster" src="${item.frame}" alt="Bazaar brand icon, static art frame" width="800" height="800" loading="lazy" decoding="async">
        <iframe data-src="${item.src}" title="Bazaar interactive brand icon" loading="lazy"></iframe>
      </div>`).join('\n      ')}
    </div>
  </section>`;
}

function page({ title, description, canonical, ogImage, ogAlt, ogType = 'website', current, schema = [], bodyClass = '', bodyAttrs = '', extraHead = '', body }) {
  const motionLite = bodyAttrs.includes('data-motion-lite');
  const graph = [ORG_SCHEMA, {
    '@type': 'WebSite',
    '@id': 'https://thefunimation.co/#website',
    url: 'https://thefunimation.co/',
    name: 'Funimation Studio',
    alternateName: 'Funimation',
    publisher: { '@id': 'https://thefunimation.co/#organization' },
    inLanguage: 'en-US'
  }, ...schema];
  const image = ogImage || 'https://thefunimation.co/1st%20project/cover.png';
  const alt = ogAlt || 'Funimation Studio animation work';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18298026066');
    gtag('config', 'G-N7NFT18ENX');
    window.addEventListener('load', function () {
      var s = document.createElement('script');
      s.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18298026066';
      s.async = true;
      document.head.appendChild(s);
    }, { once: true });
  </script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=5">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png?v=5">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png?v=5">
<link rel="icon" type="image/png" sizes="512x512" href="/favicon-512x512.png?v=5">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=5">
<link rel="shortcut icon" href="/favicon.ico?v=5">
<link rel="icon" type="image/svg+xml" href="/Fun!%20logo%20dark.svg?v=5">
<meta name="theme-color" content="#FAFAF8">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Funimation Studio">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${escape(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
${motionLite ? '' : '<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>\n'}<link rel="preload" href="/fonts/sora-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
</script>
${extraHead}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}${bodyAttrs ? ` ${bodyAttrs}` : ''}>
<div class="scroll-progress" aria-hidden="true"></div>
${nav(current)}
${body}
${footer()}
<script src="/js/site.js" defer></script>
</body>
</html>
`;
}

function serviceSchema(name, serviceType, url, description) {
  return {
    '@type': 'Service',
    name,
    serviceType,
    description,
    url,
    provider: { '@id': 'https://thefunimation.co/#organization' },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' }
    ]
  };
}

function writePage(rel, html) {
  const dest = path.join(OUTPUT_ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, optimizeImages(html));
  console.log('wrote', dest);
}

const servicesHub = page({
  title: 'Animation Services for SaaS & Products | Funimation',
  description: 'Explainer videos, SaaS product animation, interactive web motion, and custom animation from Funimation. Serving startups across the US & Canada.',
  canonical: 'https://thefunimation.co/services/',
  current: 'services',
  schema: [serviceSchema('Animation services', 'Animation production', 'https://thefunimation.co/services/', 'Custom explainer videos, product animation, and interactive web motion for SaaS companies and startups.')],
  body: `<header class="page-hero">
  <div class="section-inner">
    <p class="page-kicker">Services</p>
    <h1>Animation that makes your product make sense.</h1>
    <p class="lead">Funimation is an animation studio for SaaS companies, startups, product teams, and growing brands. We create explainer videos, product animation, interactive web animation, app motion, character animation, and motion graphics that make complex ideas easier to understand and digital products more engaging.</p>
    ${HERO_CTAS}
  </div>
</header>
${proofStrip({
  stills: [
    { src: '/14%20project/cover.webp', alt: 'Scouter explainer still' },
    { src: '/4th%20project/cover.png', alt: 'Sela Cloud product animation still' },
    { src: '/bazaar/frames/01.png', alt: 'Bazaar interactive icon still' }
  ],
  label: 'Selected stills from Funimation work'
})}
<div class="trusted">
  <p>Trusted by startups, SaaS teams and growing brands</p>
  <div class="why-grid" style="max-width:var(--max-w);margin:0 auto">
    <div class="stat-card"><div class="stat-num">300+</div><div class="stat-label">Projects Completed</div></div>
    <div class="stat-card"><div class="stat-num">20+</div><div class="stat-label">Countries Served</div></div>
    <div class="stat-card"><div class="stat-num">8+</div><div class="stat-label">Years of Experience</div></div>
    <div class="stat-card"><div class="stat-num">100%</div><div class="stat-label">Custom Animation</div></div>
  </div>
</div>
<section class="section" style="background:#fff">
  <div class="section-inner split-intro">
    <div class="copy-block">
      <div class="section-label">Introduction</div>
      <h2 class="section-title">Animation That Helps People Understand Your Product</h2>
      <p>Your product may be powerful, but that does not mean it is easy to explain. Funimation turns complex products, technical workflows, and new ideas into clear visual stories. As a SaaS animation company, we work with teams that need more than attractive visuals. We create animation that supports product marketing, customer education, launches, websites, apps, and brand communication.</p>
      <p>From a 2D explainer video to an interactive website experience, every project starts with the same question: what does your audience need to understand? We then build the story, design the visuals, and create the motion around that goal. The result is custom animation that feels right for your brand and gives people a clearer reason to keep watching, exploring, or taking the next step.</p>
    </div>
    <img src="/14%20project/cover.webp" alt="Scouter explainer animation still from Funimation" style="width:100%;border-radius:24px;box-shadow:var(--shadow)">
  </div>
</section>
<section class="section" id="service-grid">
  <div class="section-inner">
    <div class="section-label center">Our Animation Services</div>
    <h2 class="section-title center">Six ways we help products and brands move</h2>
    <div class="services-grid">
      <a class="service-card" href="/services/explainer-videos/">
        <div class="service-icon" style="background:rgba(255,107,53,0.1)">🎬</div>
        <h3>Explainer Videos</h3>
        <p>As an explainer video company, we create clear 2D explainer video production for SaaS products, startups, technology, healthcare, and other complex businesses. We combine concise storytelling, custom design, character animation, and motion to explain what you do and why it matters.</p>
        <span class="service-more">Explore service →</span>
      </a>
      <a class="service-card" href="/services/saas-product-animation/">
        <div class="service-icon" style="background:rgba(108,77,255,0.1)">💻</div>
        <h3>SaaS Product Animation</h3>
        <p>Our SaaS product animation helps product and marketing teams showcase features, workflows, launches, and user journeys. As a product animation studio, we can create software demo animation, feature launch video content, onboarding visuals, and product stories for websites, sales teams, and campaigns.</p>
        <span class="service-more">Explore service →</span>
      </a>
      <a class="service-card" href="/services/interactive-web-animation/">
        <div class="service-icon" style="background:rgba(56,189,248,0.1)">🌐</div>
        <h3>Interactive Web Animation</h3>
        <p>Bring your website to life with interactive web animation, website motion design, scroll animation design, hover states, and interactive storytelling. We also create lightweight Rive and Lottie experiences that can support modern product websites and digital interfaces.</p>
        <span class="service-more">Explore service →</span>
      </a>
      <a class="service-card" href="/services/app-motion-design/">
        <div class="service-icon" style="background:rgba(74,222,181,0.1)">📱</div>
        <h3>App Motion Design</h3>
        <p>Make mobile experiences clearer and more engaging with app onboarding animation, UI motion design, transitions, feedback states, and micro-interaction design. We create motion that supports usability while giving your product a more distinctive personality.</p>
        <span class="service-more">Explore service →</span>
      </a>
      <a class="service-card" href="/services/character-animation/">
        <div class="service-icon" style="background:rgba(255,211,77,0.15)">🧸</div>
        <h3>Character Animation</h3>
        <p>A memorable character can make a product easier to connect with. Our character animation studio creates custom characters, mascots, brand personalities, and story-driven scenes for product experiences, explainers, campaigns, and educational content.</p>
        <span class="service-more">Explore service →</span>
      </a>
      <a class="service-card" href="/services/motion-graphics/">
        <div class="service-icon" style="background:rgba(255,107,53,0.08)">✨</div>
        <h3>Motion Graphics</h3>
        <p>Our motion graphics studio creates animated visuals for product launches, presentations, ads, social media, websites, and marketing campaigns. We use typography, illustration, icons, data, and movement to make information more engaging without losing clarity.</p>
        <span class="service-more">Explore service →</span>
      </a>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <div class="section-label">SaaS &amp; product focus</div>
    <h2 class="section-title">Built for SaaS and Digital Products</h2>
    <p>Digital products change quickly. New features launch, interfaces evolve, and marketing teams constantly need fresh ways to explain value. Funimation helps SaaS and product teams keep up with that pace through focused animation support.</p>
    <p>We can create a launch video for a new feature, a product walkthrough for sales, an explainer for your homepage, an onboarding animation for your app, or a set of reusable motion assets for marketing. Because we understand software and digital products, we can translate screens, workflows, technical concepts, and user journeys into visual stories that make sense to the people using them.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <div class="section-label center">Why Funimation</div>
    <h2 class="section-title center">Why Choose Funimation?</h2>
    <p class="section-desc center">Animation should do more than look good. It should make your product clearer, your message easier to follow, and your brand more memorable.</p>
    <div class="why-points">
      <div class="why-point"><div class="check">✓</div><p>SaaS and startup experience</p></div>
      <div class="why-point"><div class="check">✓</div><p>Video and interactive animation in one studio</p></div>
      <div class="why-point"><div class="check">✓</div><p>100% custom animation with no templates</p></div>
      <div class="why-point"><div class="check">✓</div><p>Motion designed around product and user experience</p></div>
      <div class="why-point"><div class="check">✓</div><p>Flexible support for launches, campaigns, and ongoing content</p></div>
      <div class="why-point"><div class="check">✓</div><p>Based in Los Angeles and working with clients worldwide</p></div>
    </div>
  </div>
</section>
<section class="section process-section" id="process">
  <div class="section-inner">
    <div class="section-label">From First Idea to Final Animation</div>
    <h2 class="section-title" style="color:#fff">A simple process from idea to delivery</h2>
    <div class="process-steps">
      <div class="process-step"><div class="step-num">01</div><h4>Discover</h4><p>We learn about your product, audience, goals, and message.</p></div>
      <div class="process-step"><div class="step-num">02</div><h4>Script &amp; Storyboard</h4><p>We shape the story and plan the visual flow.</p></div>
      <div class="process-step"><div class="step-num">03</div><h4>Design</h4><p>We develop the visual style, characters, scenes, and animation-ready assets.</p></div>
      <div class="process-step"><div class="step-num">04</div><h4>Animate</h4><p>We bring the approved design to life with polished motion and interaction.</p></div>
      <div class="process-step"><div class="step-num">05</div><h4>Deliver</h4><p>We provide the final files in the formats your team needs, depending on the project.</p></div>
    </div>
    <p style="margin-top:28px"><a href="/process/" class="btn-secondary" style="border-color:rgba(255,255,255,.3);color:#fff">See Our Process</a></p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <div class="section-label">Featured Work</div>
    <h2 class="section-title">Animation That Speaks for Itself</h2>
    <p class="section-desc">Explore real examples of explainer videos, product stories, interactive experiences, character animation, and motion graphics created for startups, SaaS teams, healthcare organizations, and modern brands.</p>
    <div class="work-grid">
      <a class="work-card" href="/work/sela-cloud-explainer-video/">
        <img src="/4th%20project/cover.png" alt="Sela Cloud explainer animation cover" loading="lazy">
        <div class="work-card-body"><div class="work-tags"><span class="work-tag">Cloud &amp; AI</span></div><h3>Sela Cloud</h3><p>Cloud infrastructure and AI services, told simply.</p></div>
      </a>
      <a class="work-card" href="/work/bazaar-interactive-icon-animation/">
        <img src="/bazaar/frames/01.png" alt="Bazaar interactive icon still" loading="lazy">
        <div class="work-card-body"><div class="work-tags"><span class="work-tag">Rive</span></div><h3>Bazaar</h3><p>Interactive brand icons built for web and product UI.</p></div>
      </a>
    </div>
    <p style="margin-top:28px"><a href="/work/" class="btn-primary">See our work</a></p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <div class="section-label center">FAQ</div>
    <h2 class="section-title center">Frequently Asked Questions</h2>
    ${faq([
      { q: 'What types of animation does Funimation create?', a: 'We create 2D explainer videos, SaaS product animation, interactive web animation, app motion design, character animation, motion graphics, Rive animation, and Lottie animation.' },
      { q: 'Do you work with SaaS companies and startups?', a: 'Yes. SaaS and startup teams are a core focus. We create animation for product launches, feature education, onboarding, websites, sales, and marketing.' },
      { q: 'Can you create animation for websites and apps?', a: 'Yes. We create interactive website motion, UI animation, micro-interactions, Rive and Lottie assets, and app-focused motion.' },
      { q: 'Is every animation custom?', a: 'Yes. Funimation’s work is custom-created around the client’s product, audience, message, and visual identity.' },
      { q: 'Where is Funimation based?', a: 'Funimation is based in Los Angeles and works with clients worldwide, including teams across the US and Canada.' }
    ])}
  </div>
</section>
${cta('Have a Product or Idea That Needs Motion?', 'Whether you need an explainer video company for a launch, a product animation studio for a new feature, or interactive web animation for your website, Funimation can help turn your idea into a clear visual experience.')}`
});

const explainer = page({
  title: 'SaaS Explainer Video Company | 2D Explainer Videos - Funimation',
  description: 'Custom 2D explainer videos for SaaS and startups. We turn complex products into clear, engaging stories that convert. Serving clients across the US & Canada.',
  canonical: 'https://thefunimation.co/services/explainer-videos/',
  current: 'services',
  ogImage: 'https://thefunimation.co/14%20project/cover.webp',
  ogAlt: 'Scouter 2D explainer video by Funimation',
  schema: [serviceSchema('Explainer videos', '2D explainer video production', 'https://thefunimation.co/services/explainer-videos/', 'Custom 2D explainer videos for SaaS companies, startups, and modern brands.')],
  body: `<header class="page-hero">
  <div class="section-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><span>Explainer Videos</span></nav>
    <p class="page-kicker">Explainer video company</p>
    <h1>Explainer videos that make complex products feel simple.</h1>
    <p class="lead">Complex products are easier to understand when the story is clear. Funimation is an explainer video company creating custom 2D explainer video production for SaaS businesses, startups, technology teams, and brands that need to explain what they do, how their product works, and why it matters.</p>
    ${HERO_CTAS}
  </div>
</header>
${proofStrip({
  video: '/14%20project/scouter-app.mp4',
  poster: '/14%20project/cover.webp',
  stills: [
    { src: '/3rd%20project/cover.png', alt: 'Before Health Intelligence explainer still' },
    { src: '/4th%20project/cover.png', alt: 'Sela Cloud explainer still' }
  ],
  label: 'Explainer work in motion'
})}
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Turn Complex Ideas Into Clear Stories</h2>
    <p>Your audience should not need a technical background to understand your product. Our explainer video production process takes complex features, workflows, services, and ideas and turns them into simple visual stories. We combine strategy, scripting, storyboard development, custom illustration, character animation, motion design, sound, and editing to create videos that are easy to follow and built around your goals.</p>
    <p>Whether you are launching a SaaS platform, introducing a new feature, explaining a technical service, or helping customers understand a complicated process, the right explainer video can make your message more approachable. We focus on the information your audience actually needs, so every scene has a purpose.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title center">Explainer Videos We Create</h2>
    <div class="services-grid">
      <div class="service-card"><h3>SaaS Explainer Videos</h3><p>As a SaaS explainer video company, we help software teams explain dashboards, workflows, integrations, automation, AI features, and product benefits so prospects understand the product faster.</p></div>
      <div class="service-card"><h3>2D Explainer Video Production</h3><p>Our 2D explainer video production combines illustration, typography, icons, characters, UI elements, and motion. We create a visual system around your brand rather than relying on generic templates.</p></div>
      <div class="service-card"><h3>Startup Explainer Video Services</h3><p>Startups often have to explain a new idea before their audience fully understands the category. We help founders communicate the problem, solution, differentiator, and value proposition for websites, pitches, launches, and campaigns.</p></div>
      <div class="service-card"><h3>Product Explainer Videos</h3><p>Show customers how your product works through a focused visual walkthrough. Product explainer videos can introduce core functionality, demonstrate a workflow, or highlight the value of a specific feature.</p></div>
      <div class="service-card"><h3>Technical Explainer Videos</h3><p>Technical products can be difficult to communicate through static copy alone. We simplify technical concepts through visual storytelling, diagrams, motion graphics, UI animation, and carefully structured narratives.</p></div>
      <a class="service-card" href="/services/"><h3>Explore Our Services</h3><p>Explainer videos sit alongside SaaS product animation and interactive web motion. See the full service set if you need more than a single video.</p><span class="service-more">View all services →</span></a>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">What Makes an Explainer Video Work?</h2>
    <p>Great explainer videos are not simply short animated presentations. They guide the viewer from a problem to a solution and make the value of that solution easy to grasp. We build each video around a clear message, logical story, strong visual direction, and purposeful motion.</p>
    <p>A strong explainer typically answers a few important questions: What problem does your audience have? Why is it difficult today? What does your product or service change? How does it work? And what should the viewer do next? By answering those questions in the right order, the video can communicate more effectively without overwhelming the audience.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">Our Explainer Video Production Process</h2>
    <div class="process-list">
      <div class="process-item"><div class="step-num">01</div><div><strong>Discovery</strong><p>We learn about your business, audience, product, competitors, and project goals.</p></div></div>
      <div class="process-item"><div class="step-num">02</div><div><strong>Script</strong><p>We turn your information into a focused narrative with a clear beginning, middle, and end.</p></div></div>
      <div class="process-item"><div class="step-num">03</div><div><strong>Storyboard</strong><p>We plan each scene so the script and visuals work together before animation begins.</p></div></div>
      <div class="process-item"><div class="step-num">04</div><div><strong>Design</strong><p>We develop the illustration style, characters, UI elements, typography, color direction, and other visual assets.</p></div></div>
      <div class="process-item"><div class="step-num">05</div><div><strong>Animation</strong><p>We add movement, transitions, timing, sound design, and polish to bring the approved storyboard to life.</p></div></div>
      <div class="process-item"><div class="step-num">06</div><div><strong>Delivery</strong><p>We prepare the final video for the channels and formats your team needs, including MP4, web-embed, and Lottie when interactive use is part of the brief.</p></div></div>
    </div>
    <p style="margin-top:24px"><a href="/process/" class="btn-secondary">See Our Full Process</a></p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">Why Work With Funimation?</h2>
    <p class="copy-block">Choosing an explainer video company is about more than finding an animation team. You need a partner that can understand the product, identify the important message, and translate it into visuals your audience can follow. We do not start with a template and force your story into it.</p>
    <div class="why-points" style="margin-top:28px">
      <div class="why-point"><div class="check">✓</div><p>Custom scripts and storyboards</p></div>
      <div class="why-point"><div class="check">✓</div><p>Original visual design and animation</p></div>
      <div class="why-point"><div class="check">✓</div><p>SaaS and technology experience</p></div>
      <div class="why-point"><div class="check">✓</div><p>2D character and motion graphics capabilities</p></div>
      <div class="why-point"><div class="check">✓</div><p>Support for marketing, sales, launch, and education</p></div>
      <div class="why-point"><div class="check">✓</div><p>Collaboration from concept through final delivery</p></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="section-inner copy-block">
    <h2 class="section-title">Where Can You Use an Explainer Video?</h2>
    <p>An explainer video can support multiple stages of the customer journey. Add one to your homepage to communicate the product quickly. Use it on a product page to explain a feature. Include it in a sales presentation to help prospects understand the value proposition. Use shorter sections or cutdowns for paid campaigns, social media, onboarding, and email marketing.</p>
    <p>For SaaS companies, explainer videos can also help explain new product features, integrations, technical workflows, and changes to the user experience. Creating one strong core video can give your marketing and sales teams a flexible visual asset that can be adapted for different channels.</p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">See How We Explain Complex Ideas</h2>
    <p class="section-desc">Featured explainer case studies from healthcare, care, and cloud teams.</p>
    <div class="work-grid">
      <a class="work-card" href="/work/before-health-ai-healthcare-explainer/"><img src="/3rd%20project/cover.png" alt="Before Health Intelligence explainer" loading="lazy"><div class="work-card-body"><h3>Before Health Intelligence</h3><p>AI healthcare explainer.</p></div></a>
      <a class="work-card" href="/work/sela-cloud-explainer-video/"><img src="/4th%20project/cover.png" alt="Sela Cloud explainer" loading="lazy"><div class="work-card-body"><h3>Sela Cloud</h3><p>Cloud and AI explainer.</p></div></a>
    </div>
    <p style="margin-top:24px"><a href="/work/" class="btn-primary">See our work</a></p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title center">Frequently Asked Questions</h2>
    ${faq([
      { q: 'How much does an explainer video cost?', a: 'The cost depends on factors such as video length, script complexity, visual style, number of scenes, character work, product UI animation, sound design, and production requirements. We recommend an approach based on your goals and budget rather than a single fixed rate.' },
      { q: 'How much does a SaaS explainer video cost?', a: 'SaaS explainer video pricing varies by scope. A product-focused video may require UI animation, technical storytelling, and more detailed visual planning. We scope each project individually rather than applying one fixed price.' },
      { q: 'How long should an explainer video be?', a: 'The ideal length depends on the message and audience. We prioritize clarity and pacing rather than adding scenes simply to reach a specific runtime.' },
      { q: 'Do you create 2D explainer videos?', a: 'Yes. 2D explainer video production is one of our core capabilities, including custom illustration, character animation, typography, UI animation, and motion graphics.' },
      { q: 'Do you work with startups?', a: 'Yes. Our startup explainer video services are designed to help new and growing companies communicate products, ideas, and value propositions clearly.' }
    ])}
  </div>
</section>
${cta('Have a Product That Needs Explaining?', 'Tell us what you are building, who you need to reach, and what you want people to understand. We will help shape the story and create an explainer video that makes the message clear.')}`
});

const saas = page({
  title: 'SaaS Product Animation Studio | Feature & Demo Videos - Funimation',
  description: 'Product and SaaS animation for feature launches, onboarding, and app walkthroughs. We help SaaS teams show, not just tell, how their product works.',
  canonical: 'https://thefunimation.co/services/saas-product-animation/',
  current: 'services',
  ogImage: 'https://thefunimation.co/4th%20project/cover.png',
  ogAlt: 'Sela Cloud SaaS product animation by Funimation',
  schema: [serviceSchema('SaaS product animation', 'Product animation', 'https://thefunimation.co/services/saas-product-animation/', 'Feature launch videos, software demo animation, and product walkthroughs for SaaS teams.')],
  body: `<header class="page-hero">
  <div class="section-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><span>SaaS Product Animation</span></nav>
    <p class="page-kicker">Product animation studio</p>
    <h1>Product animation that shows what your software does.</h1>
    <p class="lead">Your software can do a lot. Your audience should not have to figure it all out alone. Funimation is a product animation studio creating custom SaaS product animation, software demo animation, and feature launch videos that show how digital products work and why their features matter.</p>
    ${HERO_CTAS}
  </div>
</header>
${proofStrip({
  video: '/4th%20project/sela-cloud-web.mp4',
  poster: '/4th%20project/cover.png',
  stills: [
    { src: '/3rd%20project/cover.png', alt: 'Before Health Intelligence product still' },
    { src: '/6th%20project/cover.png', alt: 'MTech Systems product still' }
  ],
  label: 'Product animation in motion'
})}
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Show Your Product, Not Just Your Screenshots</h2>
    <p>Static screenshots can show what a product looks like, but animation can show what it does. Funimation helps SaaS and product teams turn interfaces, workflows, features, and technical ideas into visual stories that are easier for prospects, customers, and internal teams to understand.</p>
    <p>Our SaaS product animation combines product UI, motion graphics, storytelling, and interaction to create focused visual experiences. We can highlight one important feature or build a complete product story around the customer journey. The approach depends on what you need the audience to understand and where the animation will be used.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title center">SaaS Product Animation Services</h2>
    <div class="services-grid">
      <div class="service-card"><h3>Product Feature Animation</h3><p>Show a feature from start to finish. We animate product interfaces, actions, transitions, and outcomes so viewers can understand how the feature works without navigating the software themselves.</p></div>
      <div class="service-card"><h3>Software Demo Animation</h3><p>A software demo animation can communicate a product workflow in a concise, controlled format. We highlight the screens and actions that matter most while removing the distractions that often come with a live product demo.</p></div>
      <div class="service-card"><h3>Feature Launch Video</h3><p>A feature launch video can help marketing, sales, customer success, and product teams communicate an update consistently across your website, campaigns, presentations, and social channels.</p></div>
      <div class="service-card"><h3>Product Walkthroughs</h3><p>Use animation to guide viewers through onboarding, a core workflow, or a new user journey. We can combine UI animation with illustrations, characters, diagrams, and motion graphics when the product story needs more context.</p></div>
      <div class="service-card"><h3>SaaS Marketing Animation</h3><p>Turn product functionality into marketing content that explains value rather than simply listing features. These animations can support landing pages, paid campaigns, email, sales enablement, events, and product marketing.</p></div>
      <a class="service-card" href="/services/"><h3>Explore Our Services</h3><p>Need a broader explainer or interactive web motion as well? See how product animation fits the rest of the studio.</p><span class="service-more">View all services →</span></a>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Explain the Feature and the Value Behind It</h2>
    <p>Product animation works best when it answers more than “what does this button do?” We focus on the reason the feature matters to the user. What problem does it solve? What changes after the user adopts it? How does it fit into the larger workflow?</p>
    <p>By connecting interface actions with user outcomes, animation can make a feature easier to remember. A good product story can move from the customer’s challenge to the product workflow, then show the result in a way that feels quick and intuitive.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">One Animation, Multiple Business Uses</h2>
    <p class="section-desc">A well-planned SaaS product animation can support more than one campaign. We plan the story and visual assets with these uses in mind.</p>
    <div class="services-grid">
      <div class="service-card"><h3>Marketing</h3><p>Feature pages, launch campaigns, and paid content that show the product in motion.</p></div>
      <div class="service-card"><h3>Sales</h3><p>Presentations and demos when a live walkthrough is not practical.</p></div>
      <div class="service-card"><h3>Product</h3><p>Internal alignment on what a release actually does.</p></div>
      <div class="service-card"><h3>Customer success</h3><p>Shorter sections for education, onboarding, and help content.</p></div>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">Our SaaS Product Animation Process</h2>
    <div class="process-list">
      <div class="process-item"><div class="step-num">01</div><div><strong>Product Discovery</strong><p>We learn how the product works, who uses it, what feature needs attention, and what outcome the animation should support.</p></div></div>
      <div class="process-item"><div class="step-num">02</div><div><strong>Story &amp; Script</strong><p>We turn the product information into a focused narrative that connects functionality with customer value.</p></div></div>
      <div class="process-item"><div class="step-num">03</div><div><strong>Storyboard &amp; UI Planning</strong><p>We map the scenes, interface states, camera movement, transitions, and supporting visual elements.</p></div></div>
      <div class="process-item"><div class="step-num">04</div><div><strong>Visual Design</strong><p>We adapt your existing brand and product design or create a custom visual direction for the animation.</p></div></div>
      <div class="process-item"><div class="step-num">05</div><div><strong>Animation</strong><p>We animate the UI, transitions, typography, illustrations, characters, and other elements required by the story.</p></div></div>
      <div class="process-item"><div class="step-num">06</div><div><strong>Review &amp; Delivery</strong><p>We refine the animation through the agreed review stages and prepare final assets for your intended channels.</p></div></div>
    </div>
    <p style="margin-top:24px"><a href="/process/" class="btn-secondary">See Our Process</a></p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">Why Choose Funimation as Your Product Animation Studio?</h2>
    <p class="copy-block">Software animation needs a different approach from a generic promotional video. The audience needs to understand an interface, workflow, or technical concept while still seeing the value behind it. We can work from product screenshots, Figma files, prototypes, existing brand guidelines, or a product demonstration.</p>
    <div class="why-points" style="margin-top:28px">
      <div class="why-point"><div class="check">✓</div><p>SaaS and digital product focus</p></div>
      <div class="why-point"><div class="check">✓</div><p>Custom product UI animation</p></div>
      <div class="why-point"><div class="check">✓</div><p>Feature launch video production</p></div>
      <div class="why-point"><div class="check">✓</div><p>Software demo animation</p></div>
      <div class="why-point"><div class="check">✓</div><p>2D motion graphics and illustration</p></div>
      <div class="why-point"><div class="check">✓</div><p>Collaboration with product and marketing teams</p></div>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Where to Use SaaS Product Animation</h2>
    <p>Use product animation wherever your audience needs to understand software quickly. Add it to a homepage to demonstrate the product at a glance. Place it on a feature page to explain a specific workflow. Use it in a launch campaign to introduce a new capability. Add it to a sales deck when a live demo is not practical.</p>
    <p>Product animation can also support onboarding, customer education, help content, social media, paid advertising, webinars, and internal presentations. The same core story can often be edited or repurposed into shorter pieces for different channels.</p>
    <p style="margin-top:20px"><a href="/contact/" class="btn-primary">Get a free consultation</a></p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">See Product Stories in Motion</h2>
    <div class="work-grid">
      <a class="work-card" href="/work/sela-cloud-explainer-video/"><img src="/4th%20project/cover.png" alt="Sela Cloud product story" loading="lazy"><div class="work-card-body"><h3>Sela Cloud</h3><p>Cloud and AI services explained for mixed audiences.</p></div></a>
      <a class="work-card" href="/work/before-health-ai-healthcare-explainer/"><img src="/3rd%20project/cover.png" alt="Before Health product story" loading="lazy"><div class="work-card-body"><h3>Before Health Intelligence</h3><p>Predictive healthcare technology, made approachable.</p></div></a>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title center">Frequently Asked Questions</h2>
    ${faq([
      { q: 'What is SaaS product animation?', a: 'SaaS product animation uses motion, product UI, visual storytelling, and design to explain how software works or demonstrate the value of a feature.' },
      { q: 'What does a product animation studio create?', a: 'A product animation studio can create feature animations, software demos, product walkthroughs, launch videos, UI motion, and other visual content designed around a digital product.' },
      { q: 'Can you create a software demo animation from our existing product?', a: 'Yes. We can work from screenshots, product recordings, Figma files, prototypes, or live product demonstrations to plan the animation.' },
      { q: 'Can you create a feature launch video?', a: 'Yes. We can create feature launch videos that explain what changed, why it matters, and how customers can use the new functionality.' },
      { q: 'How much does product animation cost?', a: 'Pricing depends on the scope, number of scenes, animation complexity, UI detail, storytelling requirements, and final deliverables. We recommend scoping the project around your specific goal rather than using a one-size-fits-all price.' }
    ])}
  </div>
</section>
${cta('Have a SaaS Product That Needs a Better Story?', 'Whether you are launching a new feature, improving your homepage, supporting sales, or explaining a complex workflow, Funimation can turn your product into a clear visual story.')}`
});

const eaniPlayer = `<iframe src="https://embed.rivelink.wasmer.app/player.html?src=https%3A%2F%2Fraw.githubusercontent.com%2FZoroluffy07%2FEANI-Emotion%2Fmain%2F18%2520OCT%2520EANI%2520SUN.riv&amp;artboard=Eani_Interactive_Showcase&amp;machine=Emotion_Buttons_SM&amp;fit=contain&amp;bg=transparent"
        title="EANI character animation with interactive emotion buttons"
        width="2486" height="2199" loading="lazy" allow="autoplay"></iframe>`;

const bazaarPreviewIcons = [
  { index: 0, label: 'Layered bear stickers' },
  { index: 3, label: 'Shipping box' },
  { index: 5, label: 'T-shirt printer' },
  { index: 10, label: 'Folded brochure' }
];

const interactiveProcessSteps = [
  {
    key: 'discovery', name: 'Discovery',
    copy: 'We map your audience, goals, and technical constraints to find the moments where motion can help.',
    art: `<rect x="27" y="19" width="60" height="45" rx="5" fill="white"/>
              <path d="M28 30h58"/><circle cx="34" cy="25" r="1.3" class="ink-dot"/><circle cx="40" cy="25" r="1.3" class="ink-dot"/>
              <path d="M34 39h21m-21 7h16m-16 7h20" class="faint"/>
              <g class="scan"><path d="m81 55 15 13" stroke-width="7"/><path d="m82 55 13 11" class="accent-line" stroke-width="3"/>
                <circle cx="70" cy="45" r="16" class="tint"/><path d="m62 49 6-9 5 5 6-8" class="accent-line"/>
              </g>`
  },
  {
    key: 'planning', name: 'Motion Planning',
    copy: 'We map what triggers each animation and sketch how one state moves into the next.',
    art: `<path d="M23 61V21m0 40h76" class="faint"/>
              <path d="M29 55C58 55 61 24 91 24" stroke-width="3"/>
              <g class="faint"><path d="m29 55 21 0m21-31h20"/><circle cx="50" cy="55" r="2.5" fill="white"/><circle cx="71" cy="24" r="2.5" fill="white"/></g>
              <path d="m29 49 6 6-6 6-6-6Zm62-31 6 6-6 6-6-6Z" class="tint"/>
              <circle class="plan-dot accent-fill" cx="29" cy="55" r="5"/>`
  },
  {
    key: 'design', name: 'Design',
    copy: 'We draw the characters, icons, and interface states, then set the visual direction for motion.',
    art: `<path d="M23 62C38 62 41 54 49 49s15-8 27-8" class="faint" stroke-dasharray="2 4"/>
              <path d="M23 62C38 62 41 54 49 49s15-8 27-8" class="draw-line accent-line" pathLength="1" stroke-width="3.5"/>
              <g class="pen"><path d="m76 41 6-19 12 12Z" fill="white"/><path d="m82 22 9-9 12 12-9 9Z" class="tint"/>
                <path d="m76 41 11-11"/><circle cx="87" cy="30" r="2" fill="white"/></g>
              <rect x="20" y="59" width="6" height="6" rx="1" fill="white"/>`
  },
  {
    key: 'prototype', name: 'Prototype &amp; Animate',
    copy: 'We build a working prototype and refine the timing and feedback as you try it.',
    art: `<rect x="24" y="18" width="71" height="49" rx="6" fill="white"/>
              <path d="M25 29h69"/><circle cx="32" cy="24" r="1.2" class="ink-dot"/><circle cx="38" cy="24" r="1.2" class="ink-dot"/>
              <g class="play-tile"><rect x="43" y="35" width="30" height="23" rx="6" class="tint"/><path d="m55 41 9 5.5-9 5.5Z" class="accent-fill"/></g>
              <path class="play-rays accent-line" d="m76 35 4-3m-3 9 5-1"/>
              <path class="pointer" d="m73 49 4 20 5-7 8-2Z" fill="white"/>`
  },
  {
    key: 'handoff', name: 'Handoff',
    copy: 'Your developers receive the animation files, a list of interaction states, and notes on how to connect them.',
    art: `<path d="M26 36a4 4 0 0 1 4-4h18l6 5h34a4 4 0 0 1 4 4v22H26Z" class="tint"/>
              <g class="handoff-file"><path d="M48 18h17l9 9v28H48Z" fill="white"/><path d="M65 18v10h9" class="faint"/><path d="m53 37 4 4 9-9" class="accent-line"/></g>
              <path d="M23 44h73l-6 19a5 5 0 0 1-5 4H33a5 5 0 0 1-5-4Z" class="tint"/>
              <path d="M50 53h19" class="accent-line" stroke-width="3"/>`
  }
];

function interactiveProcessSection() {
  const steps = interactiveProcessSteps.map(({ key, name, copy, art }, index) => `<li>
        <button type="button" disabled class="process-scene scene-${key}" aria-label="Play the ${name} animation">
          <svg viewBox="0 0 120 82" aria-hidden="true" focusable="false">
            ${art}
          </svg>
        </button>
        <div class="process-cue" aria-hidden="true"><span>0${index + 1}</span></div>
        <h3>${name}</h3>
        <p>${copy}</p>
      </li>`).join('\n      ');
  return `<section class="section animation-process" id="animation-process" aria-labelledby="animation-process-title">
  <div class="section-inner">
    <div class="process-heading">
      <h2 class="section-title" id="animation-process-title">Our Interactive Animation Process</h2>
      <div class="process-controls" hidden>
        <button type="button" data-step-back aria-label="Previous process step" aria-controls="process-sequence"><span aria-hidden="true">←</span></button>
        <button type="button" data-step-next aria-label="Next process step" aria-controls="process-sequence"><span aria-hidden="true">→</span></button>
      </div>
    </div>
    <ol class="process-sequence" id="process-sequence" role="list">
      ${steps}
    </ol>
    <a href="/process/" class="btn-secondary">Explore Our Process</a>
  </div>
</section>`;
}

const interactive = page({
  extraHead: '<link rel="stylesheet" href="/css/interactive-process.css">\n<script type="module" src="/js/interactive-process.js"></script>',
  title: 'Rive & Lottie Animation Studio in Los Angeles | Funimation',
  description: 'Explore interactive Rive character animation, Lottie UI motion, and animated icons for websites and apps. Try EANI and see Funimation Studio’s work in Los Angeles.',
  canonical: 'https://thefunimation.co/services/interactive-web-animation/',
  ogImage: 'https://thefunimation.co/thumbnails/eani-rive-character.png',
  ogAlt: 'EANI giving a two-finger salute beside the expression controls',
  current: 'services',
  schema: [serviceSchema('Interactive web animation', 'Rive and Lottie animation', 'https://thefunimation.co/services/interactive-web-animation/', 'Interactive Rive characters, animated icons, and Lottie UI animation for websites and apps.')],
  bodyAttrs: 'data-motion-lite',
  body: `<header class="page-hero interactive-hero">
  <div class="section-inner">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><span>Interactive Web Animation</span></nav>
    <p class="page-kicker">Funimation Studio · Los Angeles</p>
    <h1>Rive and Lottie animation for websites and apps</h1>
    <p class="lead">We create interactive Rive characters and icons, and Lottie animations for onboarding and product interfaces.</p>
    <div class="interactive-projects">
      <article class="interactive-project" id="eani" aria-labelledby="eani-title">
        <div class="interactive-project-media eani-demo">
          ${eaniPlayer}
        </div>
        <div class="interactive-project-copy">
          <h2 id="eani-title"><a href="/work/eani-rive-character-animation/">EANI’s interactive character <span aria-hidden="true">→</span></a></h2>
          <p>Choose an emotion to see how EANI, an English practice companion, changes expression. A Rive state machine connects each button to a character reaction.</p>
        </div>
      </article>
      <article class="interactive-project" aria-labelledby="bazaar-title">
        <div class="interactive-project-media bazaar-preview" data-rive-hover>
          ${bazaarPreviewIcons.map(({ index, label }) => `<div class="rive-embed-card">
            <img class="rive-poster" src="${BAZAAR_ICONS[index].frame}" alt="${label}" width="800" height="800" decoding="async">
            <iframe data-src="${BAZAAR_ICONS[index].src}" title="Bazaar animation — ${label}" loading="lazy"></iframe>
          </div>`).join('\n          ')}
        </div>
        <div class="interactive-project-copy">
          <h2 id="bazaar-title"><a href="/work/bazaar-interactive-icon-animation/#interactive-icons">Bazaar’s animated icons <span aria-hidden="true">→</span></a></h2>
          <p>Hover or tap an icon to explore the motion we designed for Bazaar, from a box opening to a brochure unfolding.</p>
        </div>
      </article>
    </div>
    ${HERO_CTAS}
  </div>
</header>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Motion That Responds to the User</h2>
    <p>Modern websites can do more than display information. Thoughtful animation can guide attention, explain how a product works, show relationships between ideas, and create moments that make a brand memorable. Our interactive web animation services combine design and motion with the way people actually move through a page.</p>
    <p>Instead of adding animation simply because it looks impressive, we use motion where it has a job to do. A transition can connect two sections. A micro-interaction can confirm an action. A scroll animation can reveal a product story at the right moment. An interactive visual can demonstrate a workflow that would otherwise take several paragraphs to explain. The point is purpose, not decoration.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title center">Interactive Web Animation Services</h2>
    <div class="services-grid">
      <div class="service-card"><h3>Website Motion Design</h3><p>Create a stronger visual flow with animated typography, illustrations, UI elements, transitions, and branded movement for landing pages, product websites, and campaign pages.</p></div>
      <div class="service-card"><h3>Scroll Animation Design</h3><p>Use scroll as part of the story. We create scroll animation design that reveals information progressively, connects scenes, highlights product features, and keeps visual momentum.</p></div>
      <div class="service-card"><h3>Rive Animation</h3><p>As a Rive animation studio, we create interactive vector-based motion for websites and products — useful for responsive interactions, animated UI, characters, and experiences that react to user input.</p></div>
      <div class="service-card"><h3>Lottie Animation</h3><p>Our Lottie animation agency services help product and web teams add lightweight motion to icons, buttons, onboarding moments, loading states, empty states, and other UI components.</p></div>
      <div class="service-card"><h3>Interactive UI Animation</h3><p>Bring interfaces to life with hover states, transitions, feedback animations, animated components, and micro-interactions that make digital products feel more responsive.</p></div>
      <div class="service-card"><h3>Interactive Storytelling</h3><p>Turn a product story or brand message into an experience where motion appears as the user explores — especially effective for technology, SaaS, and product-focused websites.</p></div>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Rive and Lottie Animation for Modern Products</h2>
    <p>An onboarding screen might need a short looping illustration. A character like EANI needs to respond each time someone picks a different expression. We use Lottie for playback and Rive state machines for interactions like these.</p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">Why Add Animation to Your Website?</h2>
    <p class="copy-block">Interactive animation can improve the way information is presented when it is designed with a clear purpose. The key is restraint. We design motion around the user journey so animation supports the experience instead of slowing it down or distracting from the message.</p>
    <div class="services-grid" style="margin-top:28px">
      <div class="service-card"><h3>Explain</h3><p>Show a workflow without forcing users to read a long explanation.</p></div>
      <div class="service-card"><h3>Guide</h3><p>Direct attention to the next step, feature, or proof point.</p></div>
      <div class="service-card"><h3>Engage</h3><p>Give visitors a reason to keep exploring the page.</p></div>
      <div class="service-card"><h3>Differentiate</h3><p>Create a more distinctive product-site experience.</p></div>
    </div>
  </div>
</section>
${interactiveProcessSection()}
<section class="section" style="background:#fff">
  <div class="section-inner copy-block">
    <h2 class="section-title">Built for SaaS, Product and Brand Websites</h2>
    <p>Interactive web animation is especially useful when a website needs to explain something that is difficult to communicate through static design. We can animate dashboards, product interfaces, workflows, diagrams, characters, illustrations, icons, and data-driven visuals.</p>
    <p>A SaaS homepage might use motion to show how a workflow moves from one step to another. A product page might animate a new feature as users scroll. A startup website might use an interactive character to guide visitors through its story. These experiences can be designed as individual sections or as a connected motion system across the website.</p>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">Why Choose Funimation for Interactive Web Animation?</h2>
    <div class="why-points">
      <div class="why-point"><div class="check">✓</div><p>Custom interactive motion</p></div>
      <div class="why-point"><div class="check">✓</div><p>Rive and Lottie capabilities</p></div>
      <div class="why-point"><div class="check">✓</div><p>SaaS and digital product focus</p></div>
      <div class="why-point"><div class="check">✓</div><p>Website motion and scroll animation</p></div>
      <div class="why-point"><div class="check">✓</div><p>UI animation and micro-interactions</p></div>
      <div class="why-point"><div class="check">✓</div><p>Collaboration with design and development teams</p></div>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title center">Frequently Asked Questions</h2>
    ${faq([
      { q: 'What is interactive web animation?', a: 'Interactive web animation uses motion that responds to scrolling, hovering, clicking, page states, or other user actions. It can make a website more engaging while helping users understand information.' },
      { q: 'What does a Rive animation studio do?', a: 'A Rive animation studio creates interactive vector animation that can respond to user input and application states. We use Rive for suitable web and product experiences.' },
      { q: 'Can you create Lottie animations?', a: 'Yes. We create Lottie animation assets for interfaces, onboarding, icons, illustrations, and other lightweight product experiences.' },
      { q: 'Can you create scroll animation design?', a: 'Yes. We can plan and create scroll-based motion that reveals content, connects sections, demonstrates product functionality, or supports storytelling.' },
      { q: 'Will the animation work on mobile?', a: 'Mobile behavior is considered during the planning stage. We design interactions around the requirements and performance needs of the target devices.' }
    ])}
  </div>
</section>
${cta('Ready to Make Your Website More Interactive?', 'Whether you need website motion design, scroll animation, Rive, Lottie, or custom interactive storytelling, Funimation can create motion that fits your brand and supports the user journey.')}`
});

const eani = page({
  title: 'EANI Interactive Rive Character Animation | Funimation Studio',
  description: 'Try EANI, an interactive Rive character for an English practice app. Choose among eleven expressions and gestures and see how the character responds.',
  canonical: 'https://thefunimation.co/work/eani-rive-character-animation/',
  current: 'work',
  bodyAttrs: 'data-motion-lite',
  bodyClass: 'case-page',
  ogImage: 'https://thefunimation.co/thumbnails/eani-rive-character.png',
  ogAlt: 'EANI giving a two-finger salute beside the expression controls',
  schema: [{
    '@type': 'CreativeWork',
    '@id': 'https://thefunimation.co/work/eani-rive-character-animation/#project',
    name: 'EANI interactive Rive character animation',
    url: 'https://thefunimation.co/work/eani-rive-character-animation/',
    description: 'Try EANI, an interactive Rive character for an English practice app. Choose among eleven expressions and gestures and see how the character responds.',
    image: 'https://thefunimation.co/thumbnails/eani-rive-character.png',
    inLanguage: 'en',
    genre: 'Interactive character animation',
    isPartOf: { '@id': 'https://thefunimation.co/#website' }
  }, {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thefunimation.co/' },
      { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://thefunimation.co/work/' },
      { '@type': 'ListItem', position: 3, name: 'EANI', item: 'https://thefunimation.co/work/eani-rive-character-animation/' }
    ]
  }],
  body: `<main>
  <header class="case-stage eani-project">
    <div class="case-stage-copy">
      <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/work/">Work</a><span>/</span><span aria-current="page">EANI</span></nav>
      <h1>Meet EANI, an interactive Rive character</h1>
      <p class="case-stake">EANI is a conversation partner for people practicing English. A raised eyebrow, a wink, or a two-finger salute gives the same character a different tone. Choose an expression to try it.</p>
    </div>
    <div class="eani-demo" id="eani">${eaniPlayer}</div>
  </header>
  <section class="section eani-details">
    <div class="section-inner copy-block">
      <h2 class="section-title">One character, eleven expressions and gestures</h2>
      <p>Start with Idle, then switch between Curious and Confident. Watch how the eyes and mouth change the pose. Select Celebration or Vsign to see how a hand gesture carries the reaction beyond the face.</p>
      <p>A Rive state machine connects the buttons to the character’s animated states. You choose which reaction plays next, so you can explore the performance in any order.</p>
      <p><a class="btn-secondary" href="/services/interactive-web-animation/">Explore Rive and Lottie animation services</a></p>
    </div>
  </section>
</main>`
});

const workCards = [
  AUTISM_MEDIATION.card,
  SCOUTER_PROJECT.card,
  { href: '/work/before-health-ai-healthcare-explainer/', filters: 'explainer product healthcare', img: '/3rd%20project/cover.png', alt: 'Before Health Intelligence cover', tags: 'AI Healthcare · Explainer', title: 'Before Health Intelligence — AI Healthcare Explainer', copy: 'Making predictive health technology clear through approachable characters and modern visual storytelling.' },
  { href: '/work/sela-cloud-explainer-video/', filters: 'explainer product', img: '/4th%20project/cover.png', alt: 'Sela Cloud cover', tags: 'Cloud & AI · Explainer', title: 'Sela Cloud — Cloud & AI Explainer Animation', copy: 'Simplifying cloud infrastructure and AI services for business and technical audiences.' },
  { href: '/work/eani-rive-character-animation/', filters: 'interactive character app', img: '/thumbnails/eani-rive-character.png', width: 1200, height: 630, alt: 'EANI giving a two-finger salute beside the expression controls', tags: 'Character · Rive', title: 'EANI — Interactive Rive Character Animation', copy: 'Choose an expression and see how this English practice companion reacts, from a curious glance to a celebratory gesture.' },
  { href: '/work/bazaar-interactive-icon-animation/', filters: 'interactive', img: '/bazaar/frames/01.png', alt: 'Bazaar interactive brand icon still', tags: 'Interactive · Rive', title: 'Bazaar — Interactive Brand Icon Animation', copy: 'A lightweight interactive icon system bringing motion, feedback, and personality to Bazaar’s digital experience.' },
  { href: '/work/maven-investment-partners-explainer/', filters: 'explainer', img: '/13%20project/thumbnail.png', alt: 'Maven Investment Partners thumbnail', tags: 'Investment · Explainer', title: 'Maven Investment Partners — Explainer Animation', copy: 'Communicating trust, growth, and financial expertise through polished branding and clear presentation.' },
  { href: '/work/ismed-clim-climate-health-animation/', filters: 'explainer character healthcare', img: '/1st%20project/cover.png', alt: 'ISMED-CLIM cover', tags: 'Climate & Health · Explainer', title: 'ISMED-CLIM — Climate & Public Health Awareness', copy: 'Making climate-health research clear, accessible, and engaging for audiences across the Mediterranean.' },
  { href: '/work/upfit-supply-product-explainer/', filters: 'explainer product', img: '/5th%20project/cover.png', alt: 'Upfit Supply cover', tags: 'Commercial Vehicles · Product', title: 'Upfit Supply — Product Explainer Animation', copy: 'Showing how custom commercial vehicle solutions improve efficiency, organization, and productivity.' },
  { href: '/work/hancock-health-explainer-animation/', filters: 'explainer character healthcare', img: '/2nd%20project/cover.png', alt: 'Hancock Health cover', tags: 'Healthcare · Explainer', title: 'Hancock Health — Healthcare Explainer Animation', copy: 'An approachable visual story helping patients understand community-focused healthcare services.' },
  { href: '/work/mtech-systems-agtech-explainer/', filters: 'explainer product motion', img: '/6th%20project/cover.png', alt: 'MTech Systems cover', tags: 'AgTech · Explainer', title: 'MTech Systems — AgTech Explainer Animation', copy: 'Explaining how real-time data, IoT, and AI help producers make smarter decisions across the supply chain.' },
  { href: '/work/greenopia-sustainability-explainer/', filters: 'explainer character motion', img: '/7th%20project/Cover.png', alt: 'Greenopia cover', tags: 'Sustainability · Explainer', title: 'Greenopia — Sustainability Platform Explainer', copy: 'Helping people understand how to discover verified businesses and make more conscious purchasing decisions.' },
  { href: '/work/secufy-sos-personal-safety-explainer/', filters: 'explainer product app', img: '/8th%20project/cover-08.png', alt: 'Secufy SOS cover', tags: 'Personal Safety · App', title: 'Secufy SOS — Personal Safety Explainer', copy: 'Making emergency alerts, live location sharing, and rapid access to help clear and reassuring.' },
  { href: '/work/farmerlink-digital-agriculture-explainer/', filters: 'explainer product', img: '/9th%20project/cover-25.png', alt: 'FarmerLink cover', tags: 'Digital Agriculture · Explainer', title: 'FarmerLink — Digital Agriculture Explainer', copy: 'Making field data collection, collaboration, and data-driven farm management easy to understand.' },
  { href: '/work/buddywerking-vlaanderen-social-impact-explainer/', filters: 'explainer character healthcare', img: '/10%20project/cover-08.png', alt: 'Buddywerking cover', tags: 'Social Impact · Nonprofit', title: 'Buddywerking Vlaanderen — Social Impact Explainer', copy: 'Showing how meaningful one-on-one friendships foster trust, inclusion, and community support.' }
];

const workHub = page({
  title: 'Animation Studio Portfolio | Explainer & SaaS Work - Funimation',
  description: 'Browse Funimation’s animation studio portfolio: explainer videos, SaaS product animation, and interactive Rive work for startups and digital products.',
  canonical: 'https://thefunimation.co/work/',
  current: 'work',
  body: `<header class="page-hero">
  <div class="section-inner">
    <p class="page-kicker">Portfolio</p>
    <h1>Our Work</h1>
    <p class="lead">Explore a selection of animation, motion design, and interactive projects created by Funimation. From SaaS product animation and explainer videos to character animation and interactive web experiences, our portfolio shows how we use design and motion to make complex ideas easier to understand.</p>
    ${HERO_CTAS}
  </div>
</header>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">Animation Built Around a Purpose</h2>
    <p class="copy-block">Every project starts with a different challenge. One client may need to explain a complex SaaS workflow. Another may need a feature launch video. A product team may need UI motion or onboarding animation. A brand may need a character that can become part of its identity. We do not use one visual style for every project. Browse the work below to see how different ideas become animated experiences.</p>
    <div class="filter-bar" data-work-filters role="group" aria-label="Filter portfolio">
      <button class="filter-btn active" type="button" data-filter="all" aria-pressed="true">All Work</button>
      <button class="filter-btn" type="button" data-filter="explainer" aria-pressed="false">Explainer Videos</button>
      <button class="filter-btn" type="button" data-filter="product" aria-pressed="false">SaaS Product Animation</button>
      <button class="filter-btn" type="button" data-filter="interactive" aria-pressed="false">Interactive Web Animation</button>
      <button class="filter-btn" type="button" data-filter="app" aria-pressed="false">App Motion Design</button>
      <button class="filter-btn" type="button" data-filter="healthcare" aria-pressed="false">Healthcare Animation</button>
      <button class="filter-btn" type="button" data-filter="character" aria-pressed="false">Character Animation</button>
    </div>
    <div class="work-grid" style="margin-top:28px">
      ${workCards.map(card => `<a class="work-card" href="${card.href}" data-filters="${card.filters}">
        <img src="${card.img}"${card.width && card.height ? ` width="${card.width}" height="${card.height}"` : ''} alt="${escape(card.alt)}" loading="lazy" decoding="async">
        <div class="work-card-body">
          <div class="work-tags"><span class="work-tag">${card.tags}</span></div>
          <h3>${card.title}</h3>
          <p>${card.copy}</p>
        </div>
      </a>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section">
  <div class="section-inner copy-block">
    <h2 class="section-title">What Goes Into Each Project</h2>
    <p>A finished animation is only one part of the process. Behind each project are discovery, research, scripting, storyboarding, visual development, design, animation, sound, reviews, and final delivery. We work with client teams to understand the product and audience, then translate that understanding into a visual story.</p>
    <p>Every project in this portfolio has a dedicated case-study page with the challenge, approach, result, and the original film or interactive work.</p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title center">Frequently Asked Questions</h2>
    ${faq([
      { q: 'What can I see in the Funimation portfolio?', a: 'Our work includes explainer videos, SaaS product animation, interactive web animation, app motion design, motion graphics, and character animation.' },
      { q: 'Do you have a SaaS animation portfolio?', a: 'Yes. The portfolio features SaaS and product projects, including UI-led stories, software demonstrations, and feature-focused animation.' },
      { q: 'Can I request a project similar to something in your portfolio?', a: 'Yes. If you like a particular storytelling approach, animation style, character treatment, or UI animation technique, we can discuss how that approach could be adapted to your product and brand.' },
      { q: 'Where can I learn more about your services?', a: 'Explore the Services page for explainer videos, SaaS product animation, interactive web animation, app motion, motion graphics, and character animation.' }
    ])}
  </div>
</section>
${cta('Like What You See? Let’s Create Something Together', 'If you have a product, feature, campaign, website, or idea that needs animation, tell us what you are trying to communicate.')}`
});

function casePage({ slug, title, metaTitle, description, kicker, h1, stake, challenge, approach, result, client, deliverables, focus, website, poster, video, scenes, videoName, rive, stackedScenes = false, sceneTitle = 'Visual scenes', sceneDescription = 'Selected frames from the animation’s visual development', sceneAlts = [], sceneDimensions = [], processPairs, videoDuration, videoDimensions = [1920,1080] }) {
  const canonical = `https://thefunimation.co/work/${slug}/`;
  const schema = [{
    '@type': 'CreativeWork',
    name: h1,
    url: canonical,
    creator: { '@id': 'https://thefunimation.co/#organization' },
    about: focus
  }];
  if (video) {
    schema.push({
      '@type': 'VideoObject',
      name: videoName || h1,
      description,
      thumbnailUrl: `https://thefunimation.co/${poster}`,
      contentUrl: `https://thefunimation.co/${video}`,
      ...(videoDuration ? { duration: videoDuration } : {})
    });
  }
  const sceneHtml = scenes ? `<section class="project-scenes${stackedScenes ? ' project-scenes-stacked' : ''}">
    <div class="project-scenes-head">
      <h3>${escape(sceneTitle)}</h3>
      <p>${escape(sceneDescription)}</p>
    </div>
    <div class="scene-grid">
      ${scenes.map((src, i) => `<a href="/${src}" target="_blank" rel="noopener noreferrer"><img src="/${src}" alt="${escape(sceneAlts[i] || `${client} visual scene ${i + 1}`)}"${sceneDimensions[i] ? ` width="${sceneDimensions[i][0]}" height="${sceneDimensions[i][1]}"` : ''} loading="lazy" decoding="async"></a>`).join('\n      ')}
    </div>
  </section>` : '';
  const processHtml = processPairs ? `<section class="project-scenes case-process" aria-labelledby="processTitle">
    <div class="project-scenes-head">
      <h2 id="processTitle">From storyboard to screen</h2>
      <p>Original pencil boards alongside the finished illustrations.</p>
    </div>
    ${processPairs.map(pair => `<section class="case-process-pair">
      <h3>${escape(pair.title)}</h3>
      <p>${escape(pair.caption)}</p>
      <div class="case-process-images">
        ${[[pair.sketch, 'Storyboard sketch'], [pair.art, 'Finished visual']].map(([img, label]) => `<figure>
          <a href="/${img.src}"><img src="/${img.src}" alt="${escape(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async"></a>
          <figcaption>${label}</figcaption>
        </figure>`).join('\n')}
      </div>
    </section>`).join('\n')}
  </section>` : '';
  const media = rive
    ? `<div class="case-stage-media case-stage-stills">
      ${BAZAAR_ICONS.slice(0, 3).map(item => `<img src="${item.frame}" alt="Bazaar brand icon, static art frame" width="800" height="800" loading="eager" decoding="async">`).join('\n      ')}
    </div>`
    : `<div class="case-stage-media project-media" data-hydrate-media>
    <video controls playsinline preload="none" poster="/${poster}" width="${videoDimensions[0]}" height="${videoDimensions[1]}">
      <source data-src="/${video}" type="video/mp4">
      Your browser does not support HTML video.
    </video>
  </div>`;
  const stage = `<div class="case-stage">
      <div class="case-stage-copy">
        <a class="case-back" href="/work/"><span class="case-back-arrow" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M10.25 3.25 5.5 8l4.75 4.75" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span> All work</a>
        <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/work/">Work</a><span>/</span><span>${escape(client)}</span></nav>
        <div class="project-kicker">${kicker}</div>
        <h1 id="caseTitle">${h1}</h1>
        <p class="case-stake">${stake}</p>
      </div>
      ${media}
    </div>
    <section class="case-story">
      <div class="case-story-item"><h2>Challenge</h2><p>${challenge}</p></div>
      <div class="case-story-item"><h2>Approach</h2><p>${approach}</p></div>
      <div class="case-story-item"><h2>Result</h2><p>${result}</p></div>
    </section>
    <div class="project-content case-meta-only">
      <aside class="project-meta">
        <div class="project-meta-item"><strong>Client</strong><span>${escape(client)}</span></div>
        <div class="project-meta-item"><strong>Deliverables</strong><span>${escape(deliverables)}</span></div>
        <div class="project-meta-item"><strong>Focus</strong><span>${escape(focus)}</span></div>
        ${website ? `<div class="project-meta-item"><strong>Website</strong><span><a href="${website}" target="_blank" rel="noopener noreferrer">${website.replace('https://', '')} ↗</a></span></div>` : ''}
        <a class="project-resource" href="/contact/">Contact us</a>
      </aside>
    </div>`;
  const rest = cta('Want a similar result?', 'Tell us about the product or story you need to explain. We will help shape the right animation approach.');

  return page({
    title: metaTitle,
    description,
    canonical,
    current: 'work',
    ogImage: `https://thefunimation.co/${poster}`,
    ogAlt: h1,
    schema,
    bodyClass: 'case-page',
    bodyAttrs: rive ? 'data-motion-lite' : '',
    extraHead: rive ? '<link rel="preconnect" href="https://rive.app" crossorigin>\n<link rel="dns-prefetch" href="https://rive.app">\n' : '',
    body: rive
      ? `${stage}
    ${bazaarGallery()}
    ${rest}`
      : `${stage}
    ${sceneHtml}
    ${processHtml}
    ${rest}`
  });
}

const scouter = casePage(SCOUTER_PROJECT);
const autismMediation = casePage(AUTISM_MEDIATION).replace(/[ \t]+$/gm, '');

const beforeHealth = casePage({
  slug: 'before-health-ai-healthcare-explainer',
  title: 'Before Health Intelligence',
  metaTitle: 'AI Healthcare Explainer Video Case Study - Funimation',
  description: '2D explainer animation for Before Health Intelligence, translating predictive AI healthcare into a clear, memorable story.',
  kicker: 'Featured Case Study · AI Healthcare',
  h1: 'Before Health Intelligence — AI Healthcare Explainer',
  stake: 'Predictive AI and wearables sounded technical and distant to non-clinical audiences.',
  challenge: 'Predictive AI and wearables sounded technical and distant to non-clinical audiences.',
  approach: 'Approachable characters and clean motion that turn algorithms into everyday health moments.',
  result: 'A memorable explainer that makes earlier intervention feel human, not jargon.',
  client: 'Before Health Intelligence',
  deliverables: '2D explainer animation, character animation, motion graphics',
  focus: 'Artificial intelligence, wearable technology, predictive healthcare',
  poster: '3rd%20project/cover.png',
  video: '3rd%20project/before-health-web.mp4',
  scenes: Array.from({ length: 12 }, (_, i) => `3rd%20project/scenes/scene-${String(i + 1).padStart(2, '0')}.jpg`)
});

const sela = casePage({
  slug: 'sela-cloud-explainer-video',
  title: 'Sela Cloud',
  metaTitle: 'Cloud & AI Explainer Animation Case Study - Funimation',
  description: '2D explainer animation for Sela Cloud, simplifying cloud infrastructure and AI services for business and technical audiences.',
  kicker: 'Featured Case Study · Cloud & AI',
  h1: 'Sela Cloud — Cloud & AI Explainer Animation',
  stake: 'Cloud and AI consulting was hard to grasp for mixed business and technical buyers.',
  challenge: 'Cloud and AI consulting was hard to grasp for mixed business and technical buyers.',
  approach: 'A focused visual narrative that simplifies infrastructure and AI across AWS, Azure, and GCP.',
  result: 'A shared story sales and marketing can use without a live demo.',
  client: 'Sela Cloud',
  deliverables: '2D explainer animation, character animation, motion graphics',
  focus: 'Cloud infrastructure, AI services, digital transformation',
  website: 'https://selacloud.com/',
  poster: '4th%20project/cover.png',
  video: '4th%20project/sela-cloud-web.mp4',
  scenes: Array.from({ length: 8 }, (_, i) => `4th%20project/scenes/scene-${String(i + 1).padStart(2, '0')}.jpg`)
});

const bazaar = casePage({
  slug: 'bazaar-interactive-icon-animation',
  title: 'Bazaar',
  metaTitle: 'Interactive Rive Icon Animation Case Study - Funimation',
  description: 'Interactive Rive icon system for Bazaar — lightweight brand motion designed for web and mobile interfaces. A Funimation case study.',
  kicker: 'Featured Case Study · Interactive Brand Motion',
  h1: 'Bazaar — Interactive Brand Icon Animation',
  stake: 'Brand icons felt static and didn’t carry personality into product UI.',
  challenge: 'Brand icons felt static and didn’t carry personality into product UI.',
  approach: 'A lightweight interactive Rive icon system tuned for feedback, brand feel, and performance.',
  result: 'Motion that ships in web and mobile interfaces without weighing them down.',
  client: 'Bazaar',
  deliverables: 'Interactive icon system, brand motion, Rive animations',
  focus: 'Web and mobile interaction, usability, lightweight motion',
  poster: 'bazaar/frames/01.png',
  rive: true
});

const contact = page({
  title: 'Contact Funimation Studio | Los Angeles Animation Studio',
  description: 'Contact Funimation Studio in Los Angeles for 2D explainer videos, SaaS demos, or interactive Rive and Lottie animation. Tell us your goals and target launch date.',
  canonical: 'https://thefunimation.co/contact/',
  current: 'contact',
  schema: [{
    '@type': 'LocalBusiness',
    '@id': 'https://thefunimation.co/#localbusiness',
    name: 'Funimation Studio',
    image: 'https://thefunimation.co/Fun!%20logo%20dark.svg',
    url: 'https://thefunimation.co/',
    telephone: '+1-818-966-4249',
    email: 'hello@thefunimation.co',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '16437 Knapp Street',
      addressLocality: 'North Hills',
      addressRegion: 'CA',
      addressCountry: 'US'
    },
    parentOrganization: { '@id': 'https://thefunimation.co/#organization' },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' }
    ]
  }, {
    '@type': 'ContactPage',
    url: 'https://thefunimation.co/contact/',
    name: 'Contact Funimation',
    mainEntity: { '@id': 'https://thefunimation.co/#localbusiness' }
  }],
  body: `<header class="page-hero">
  <div class="section-inner">
    <p class="page-kicker">Funimation Studio · Los Angeles</p>
    <h1>Let’s Talk About Your Project</h1>
    <p class="lead">Tell us what you’re building, what you need to communicate, and where the animation will be used. We’ll help you find the right approach.</p>
  </div>
</header>
<section class="section" style="background:#fff">
  <div class="section-inner contact-grid">
    <div class="contact-card">
      <h2>Tell us about the work</h2>
      <p class="page-lead" style="margin-bottom:22px">We’ll review your project and get back to you with the next steps.</p>
      <form id="contactForm" class="contact-form" name="project-brief" method="POST" data-netlify="true" netlify-honeypot="bot-field">
        <input type="hidden" name="form-name" value="project-brief">
        <input type="hidden" name="subject" value="New project inquiry from thefunimation.co/contact/">
        <p hidden><label>Do not fill this out: <input name="bot-field"></label></p>
        <div class="form-row">
          <div class="form-group">
            <label for="contactName">Name <span class="req">*</span></label>
            <input id="contactName" name="name" type="text" autocomplete="name" required>
          </div>
          <div class="form-group">
            <label for="contactEmail">Work Email <span class="req">*</span></label>
            <input id="contactEmail" name="email" type="email" autocomplete="email" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="contactCompany">Company</label>
            <input id="contactCompany" name="company" type="text" autocomplete="organization">
          </div>
          <div class="form-group">
            <label for="contactWebsite">Website</label>
            <input id="contactWebsite" name="website" type="url" autocomplete="url" placeholder="https://">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="contactType">Project Type</label>
            <select id="contactType" name="project-type">
              <option value="">Select one</option>
              <option>Explainer Video</option>
              <option>SaaS Product Animation</option>
              <option>Interactive Web Animation</option>
              <option>App Motion Design</option>
              <option>Motion Graphics</option>
              <option>Character Animation</option>
              <option>Other</option>
            </select>
          </div>
          <div class="form-group">
            <label for="contactTimeline">Timeline</label>
            <input id="contactTimeline" name="timeline" type="text" placeholder="e.g. Launching in Q4">
          </div>
        </div>
        <div class="form-group">
          <label for="contactBudget">Budget</label>
          <select id="contactBudget" name="budget">
            <option value="">Let’s discuss</option>
            <option>Still defining</option>
            <option>Prefer not to say</option>
          </select>
        </div>
        <div class="form-group">
          <label for="contactMessage">Tell us about your project <span class="req">*</span></label>
          <textarea id="contactMessage" name="message" required placeholder="Your project details, goals, requirements and useful links"></textarea>
        </div>
        <button class="form-submit" type="submit">Send project details</button>
        <p class="form-status" role="status" aria-live="polite" style="margin-top:16px;color:var(--purple);font-weight:600;"></p>
      </form>
    </div>
    <aside class="nap-card">
      <h3>Contact Funimation Studio</h3>
      <div class="nap-list">
        <div>
          <span class="nap-label">Email</span>
          <a href="mailto:hello@thefunimation.co">hello@thefunimation.co</a>
        </div>
        <div>
          <span class="nap-label">Phone</span>
          <a href="tel:+18189664249">+1 818 966 4249</a>
        </div>
        <div>
          <span class="nap-label">Location</span>
          <span>16437 Knapp Street<br>North Hills, CA</span>
        </div>
        <div>
          <span class="nap-label">Social</span>
          <a href="https://www.linkedin.com/company/funanimation/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </aside>
  </div>
</section>
<section class="section">
  <div class="section-inner">
    <h2 class="section-title">A Simple Start</h2>
    <div class="next-steps">
      <div class="next-step"><strong>01 Share your project</strong><p>Tell us what you need and what you want to achieve.</p></div>
      <div class="next-step"><strong>02 We review your requirements</strong><p>We look at your goals, scope, timeline and project details.</p></div>
      <div class="next-step"><strong>03 We discuss the best way forward</strong><p>We recommend the right creative and production approach.</p></div>
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="section-inner">
    <h2 class="section-title">What Can We Help With?</h2>
    <div class="services-grid">
      <a class="service-card" href="/services/explainer-videos/"><h3>Explainer Videos</h3><p>Clear 2D stories for products, launches, and education.</p></a>
      <a class="service-card" href="/services/saas-product-animation/"><h3>SaaS Product Animation</h3><p>Feature launches, demos, and product walkthroughs.</p></a>
      <article class="service-card">
        <h3><a href="/services/interactive-web-animation/">Interactive Web Animation</a></h3>
        <p>Rive and Lottie animation for websites and apps, from icons that respond to a tap to animated onboarding screens.</p>
        <a class="service-more" href="/work/bazaar-interactive-icon-animation/#interactive-icons">Try the interactive Rive icons we built for Bazaar</a>
      </article>
      <a class="service-card" href="/services/app-motion-design/"><h3>App Motion Design</h3><p>Onboarding, UI motion, and micro-interactions.</p></a>
      <a class="service-card" href="/services/character-animation/"><h3>Character Animation</h3><p>Mascots, companions, and story-driven characters.</p></a>
      <a class="service-card" href="/services/motion-graphics/"><h3>Motion Graphics</h3><p>Campaign, social, and presentation animation.</p></a>
    </div>
  </div>
</section>
${cta('Have an Idea? Let’s Make It Move.', 'Have a product, feature, campaign or story that needs animation? Let’s turn it into something clear, useful and memorable.')}`
});

if (process.argv.includes('--autism-mediation')) {
  writePage(`work/${AUTISM_MEDIATION.slug}`, autismMediation);
  process.exit(0);
}

writePage('services', servicesHub);
writePage('services/explainer-videos', explainer);
writePage('services/saas-product-animation', saas);
writePage('services/interactive-web-animation', interactive);
writePage('work', workHub);
writePage('work/eani-rive-character-animation', eani);
writePage('work/scouter-app-motion-illustration', scouter);
writePage(`work/${AUTISM_MEDIATION.slug}`, autismMediation);
writePage('work/before-health-ai-healthcare-explainer', beforeHealth);
writePage('work/sela-cloud-explainer-video', sela);
writePage('work/bazaar-interactive-icon-animation', bazaar);
writePage('contact', contact);

const phase2Urls = registerPhase2({
  page,
  faq,
  cta,
  proofStrip,
  casePage,
  serviceSchema,
  writePage,
  HERO_CTAS
});

const phase3Urls = registerPhase3({
  page,
  faq,
  cta,
  proofStrip,
  serviceSchema,
  writePage,
  HERO_CTAS
});

const urls = [
  'https://thefunimation.co/',
  'https://thefunimation.co/services/',
  'https://thefunimation.co/services/explainer-videos/',
  'https://thefunimation.co/services/saas-product-animation/',
  'https://thefunimation.co/services/interactive-web-animation/',
  'https://thefunimation.co/work/',
  'https://thefunimation.co/work/scouter-app-motion-illustration/',
  `https://thefunimation.co/work/${AUTISM_MEDIATION.slug}/`,
  'https://thefunimation.co/work/before-health-ai-healthcare-explainer/',
  'https://thefunimation.co/work/sela-cloud-explainer-video/',
  'https://thefunimation.co/work/eani-rive-character-animation/',
  'https://thefunimation.co/work/bazaar-interactive-icon-animation/',
  'https://thefunimation.co/contact/',
  ...phase2Urls,
  ...phase3Urls
];

const pageUpdates = new Map([
  ['https://thefunimation.co/services/interactive-web-animation/', '2026-12-09'],
  ['https://thefunimation.co/', '2026-12-09'],
  ['https://thefunimation.co/about/', '2026-12-09'],
  ['https://thefunimation.co/contact/', '2026-12-09'],
  ['https://thefunimation.co/industries/healthcare/', '2026-12-09'],
  ['https://thefunimation.co/work/bazaar-interactive-icon-animation/', '2026-12-09'],
  ['https://thefunimation.co/work/', '2026-12-09'],
  ['https://thefunimation.co/work/eani-rive-character-animation/', '2026-12-09'],
  [`https://thefunimation.co/work/${AUTISM_MEDIATION.slug}/`, '2026-11-24'],
  ['https://thefunimation.co/work/scouter-app-motion-illustration/', '2026-10-14']
]);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc, i) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${pageUpdates.get(loc) ?? '2026-09-04'}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${i === 0 ? '1.0' : loc.includes('/services/') || loc.includes('/work/') || loc.includes('/contact/') || loc.includes('/about/') || loc.includes('/process/') || loc.includes('/industries/') || loc === 'https://thefunimation.co/blog/' ? '0.8' : '0.7'}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(OUTPUT_ROOT, 'sitemap.xml'), sitemap);
console.log('updated sitemap.xml');

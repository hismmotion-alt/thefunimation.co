const services = [
  ['/services/', 'All services'],
  ['/services/explainer-videos/', 'Explainer Videos'],
  ['/services/saas-product-animation/', 'SaaS Product Animation'],
  ['/services/interactive-web-animation/', 'Interactive Web Animation'],
  ['/services/app-motion-design/', 'App Motion'],
  ['/services/character-animation/', 'Character Animation'],
  ['/industries/healthcare/', 'Healthcare Animation']
];

const industries = [
  ['/industries/', 'All industries'],
  ['/industries/saas-startups/', 'SaaS &amp; Startups'],
  ['/industries/healthcare/', 'Healthcare'],
  ['/industries/agtech-cloud-sustainability/', 'AgTech, Cloud &amp; Sustainability']
];

export function primaryNav(canonical) {
  const page = new URL(canonical).pathname;
  const section = '/' + page.split('/')[1] + '/';
  function link(href, label, current = href === page) {
    return `<a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a>`;
  }
  function dropdown(label, key, entries) {
    const id = `nav-${key}-menu`;
    const active = section === `/${key}/` ? ' aria-current="true"' : '';
    return `<div class="nav-item">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="${id}"${active}>${label} <span class="nav-caret" aria-hidden="true"></span></button>
        <div class="nav-dropdown" id="${id}">
        ${entries.map(([href, name]) => link(href, name)).join('\n        ')}
        </div>
      </div>`;
  }
  return `<nav>
  <div class="nav-inner">
    <a class="logo" href="/" aria-label="Funimation Studio home">
      <img src="/Fun!%20logo%20dark.svg" alt="Funimation Studio">
    </a>
    <button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primaryNav">☰</button>
    <div class="nav-links" id="primaryNav">
      ${link('/work/', 'Work', section === '/work/')}
      ${dropdown('Services', 'services', services)}
      ${dropdown('Industries', 'industries', industries)}
      ${link('/process/', 'Process')}
      ${link('/blog/', 'Blog', section === '/blog/')}
      ${link('/about/', 'About')}
      ${link('/contact/', 'Contact')}
      <a class="btn-primary" href="/contact/">Get a free consultation</a>
    </div>
  </div>
</nav>`;
}

import { ui, experience, featured, otherProjects, stack, education, certifications, languages } from './content.mjs';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const icons = {
  github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" fill="currentColor" stroke="none"/>',
  linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
};
const icon = (name, cls = 'i') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${icons[name]}</svg>`;

const tech = (list) => `<p class="tech">${list.map((t) => `<span>${esc(t).replace(/ /g, '&nbsp;')}</span>`).join(' <span class="sep" aria-hidden="true">/</span> ')}</p>`;
const pad = (n) => String(n).padStart(2, '0');

function picture(image, dims) {
  const d = dims(image.src);
  return `<img src="${image.src}" alt="${esc(image.alt)}" width="${d.w}" height="${d.h}" loading="lazy" decoding="async">`;
}

export function render(lang, config, dims) {
  const t = ui[lang];
  const pt = lang === 'pt';
  const L = (o) => (o && typeof o === 'object' && lang in o ? o[lang] : o);
  const base = pt ? '/' : '/en/';
  const url = config.siteUrl + base;
  const hasForm = Boolean(config.web3formsKey);

  const sectionIds = Object.keys(t.nav);
  const head = (id, title, extra = '') =>
    `<div class="section-head"><span class="section-no">${pad(sectionIds.indexOf(id) + 1)}</span><h2 id="${id}-title">${esc(title)}</h2>${extra}</div>`;

  const nav = Object.entries(t.nav)
    .map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`)
    .join('');

  const stats = t.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join('');

  const sv = t.services;
  const services = sv.items
    .map((f, i) => `<li class="focus"><span class="focus-no">${pad(i + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></li>`)
    .join('');
  const process = sv.process
    .map((f, i) => `<li class="step"><span class="focus-no">${pad(i + 1)}</span><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></li>`)
    .join('');

  const jobs = experience
    .map(
      (j) => `<li class="job">
        <div class="job-meta">
          <span class="job-period">${esc(L(j.period))}${j.current ? ` – <em>${esc(t.experience.current)}</em>` : ''}</span>
          <span>${esc(L(j.place))}</span>
        </div>
        <div>
          <h3>${esc(L(j.role))}<span class="at">${esc(j.company)}</span></h3>
          <p class="job-summary">${esc(L(j.summary))}</p>
          <ul class="bullets">${L(j.bullets).map((b) => `<li>${esc(b).replace(/^(Digi [A-Za-z]+) — /, '<strong>$1</strong> — ')}</li>`).join('')}</ul>
          ${tech(j.tags)}
        </div>
      </li>`
    )
    .join('');

  const featuredHtml = featured
    .map(
      (p, idx) => `<article class="project" id="${p.id}" aria-labelledby="${p.id}-title">
        <header class="project-head">
          <span class="project-index">${pad(idx + 1)}</span>
          <h3 id="${p.id}-title">${esc(p.name)}${p.ai ? ' <span class="badge-ai">IA</span>' : ''}</h3>
          <p class="project-tagline">${esc(L(p.tagline))}</p>
        </header>
        <div class="gallery" role="region" aria-label="${esc(t.projects.gallery)} — ${esc(p.name)}" tabindex="0">
          ${p.images
            .map(
              (im, i) =>
                `<button class="shot" type="button" data-gallery="${p.id}" data-index="${i}" aria-label="${esc(t.projects.open)}: ${esc(im.alt)}">${picture(im, dims)}</button>`
            )
            .join('')}
        </div>
        <div class="project-grid">
          <dl class="project-facts">
            <div><dt>${esc(t.projects.role)}</dt><dd>${esc(L(p.role))}</dd></div>
            <div><dt>${esc(t.projects.challenge)}</dt><dd>${esc(L(p.challenge))}</dd></div>
            <div><dt>${esc(t.projects.solution)}</dt><dd>${esc(L(p.solution))}</dd></div>
            ${p.ai ? `<div class="fact-ai"><dt>${esc(t.projects.ai)}</dt><dd>${esc(L(p.ai))}</dd></div>` : ''}
          </dl>
          <div class="project-side">
            <h4 class="mini-title">${esc(t.projects.highlights)}</h4>
            <ul class="checks">${L(p.highlights).map((h) => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>
            ${tech(p.stack)}
            ${p.links ? `<p class="project-links">${p.links.map((l) => `<a class="link" href="${l.href}" target="_blank" rel="noopener">${esc(L(l.label))} ↗</a>`).join('')}</p>` : ''}
          </div>
        </div>
      </article>`
    )
    .join('');

  const others = otherProjects
    .map(
      (p) => `<li class="other">
        ${p.gallery ? `<button class="other-thumb" type="button" data-gallery="${p.id}" data-index="${Math.max(0, p.gallery.findIndex((g) => g.src === p.image.src))}" aria-label="${esc(t.projects.open)}: ${esc(p.image.alt)}">${picture(p.image, dims)}</button>` : p.image ? `<div class="other-thumb">${picture(p.image, dims)}</div>` : `<div class="other-thumb other-thumb--empty" aria-hidden="true">${icon('phone', 'i i-lg')}</div>`}
        <div>
          <h4>${esc(L(p.name))}</h4>
          <p>${esc(L(p.text))}</p>
          ${tech(p.stack)}
          ${p.link ? `<p class="other-link"><a class="link" href="${p.link.href}" target="_blank" rel="noopener">${esc(L(p.link.label))} ↗</a></p>` : ''}
        </div>
      </li>`
    )
    .join('');

  const stackHtml = stack.map((g) => `<div class="stack-group"><h3>${esc(L(g.title))}</h3>${tech(g.items)}</div>`).join('');

  const eduHtml = education
    .map((e) => `<li class="edu"><h3>${esc(L(e.degree))}</h3><p>${esc(e.school)}</p><span class="muted">${esc(L(e.period))}</span></li>`)
    .join('');

  const langHtml = languages.map((l) => `<li><strong>${esc(L(l.name))}</strong><span>${esc(L(l.level))}</span></li>`).join('');

  const galleryData = Object.fromEntries([
    ...featured.map((p) => [p.id, p.images]),
    ...otherProjects.filter((p) => p.gallery).map((p) => [p.id, p.gallery]),
  ].map(([id, list]) => [id, list.map((i) => ({ src: i.src, alt: i.alt }))]));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rodrigo Magalski Rubin',
    jobTitle: pt ? 'Software Engineer · Soluções com IA' : 'Software Engineer · AI Solutions',
    description: t.description,
    url,
    image: config.siteUrl + '/assets/img/rodrigo.jpg',
    email: 'mailto:' + config.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Frederico Westphalen', addressRegion: 'RS', addressCountry: 'BR' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universidade Federal de Santa Maria' }],
    worksFor: [{ '@type': 'Organization', name: 'Digifred Sistemas' }, { '@type': 'Organization', name: 'Eidara' }],
    knowsAbout: [
      'Artificial Intelligence', 'Generative AI', 'Large Language Models', 'AI process automation', 'AI integrations', 'Prompt engineering',
      'Claude Code', 'Codex', 'ChatGPT',
      'Delphi', 'Java', 'Go', 'Flutter', 'React', 'Angular', 'SQL', 'REST APIs', 'ERP', 'SaaS',
    ],
    makesOffer: sv.items.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f.title, description: f.text } })),
    sameAs: [config.github, config.linkedin],
  };

  return `<!doctype html>
<html lang="${t.htmlLang}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${config.siteUrl}/">
<link rel="alternate" hreflang="en" href="${config.siteUrl}/en/">
<link rel="alternate" hreflang="x-default" href="${config.siteUrl}/">
<meta name="theme-color" content="#121210">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${config.siteUrl}/assets/img/og.jpg">
<meta property="og:locale" content="${pt ? 'pt_BR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Condensed:wght@700&family=IBM+Plex+Sans:wght@400;600&display=swap">
<script>try{var s=localStorage.getItem('theme');if(s)document.documentElement.dataset.theme=s}catch(e){}</script>
<style>__CSS__</style>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${
  config.goatcounterCode
    ? `<script data-goatcounter="https://${esc(config.goatcounterCode)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
    : ''
}
<script src="/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${base}"><span class="brand-name">Rodrigo Magalski</span><span class="brand-role">software engineer · ${pt ? 'IA' : 'AI'}</span></a>
    <nav class="nav" id="nav" aria-label="${pt ? 'Principal' : 'Main'}"><ul>${nav}</ul></nav>
    <div class="header-actions">
      <a class="pill" href="${t.otherLang.href}" hreflang="${pt ? 'en' : 'pt-BR'}" title="${esc(t.otherLang.title)}">${t.otherLang.label}</a>
      <button class="icon-btn" type="button" id="theme-toggle" aria-label="${esc(t.theme)}">${icon('sun', 'i i-sun')}${icon('moon', 'i i-moon')}</button>
      <button class="icon-btn menu-btn" type="button" id="menu-toggle" aria-controls="nav" aria-expanded="false" aria-label="${esc(t.menu)}">${icon('menu')}</button>
    </div>
  </div>
</header>

<main id="main" class="container">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-top">
      <span>${esc(t.hero.eyebrow)}</span>
    </div>
    <h1 id="hero-title">Rodrigo<br>Magalski Rubin</h1>
    <div class="hero-grid">
      <div>
        <p class="lead">${esc(t.hero.lead)}</p>
        <p class="sub">${esc(t.hero.sub)}</p>
        <div class="cta">
          <a class="btn btn-primary" href="#projects">${esc(t.hero.ctaProjects)} ${icon('arrow')}</a>
          <a class="btn" href="#contact">${esc(t.hero.ctaContact)}</a>
          <a class="btn btn-ghost" href="${config.resumePdf}" download data-track="resume-download">${icon('download')} ${esc(t.hero.ctaResume)}</a>
        </div>
      </div>
      <figure class="hero-photo">
        <img src="/assets/img/rodrigo.jpg" alt="${esc(t.hero.photoAlt)}" width="560" height="700" fetchpriority="high" decoding="async">
        <figcaption>
          <span>${esc(t.hero.location)}</span>
          <span class="socials">
            <a href="${config.github}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github')}</a>
            <a href="${config.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a>
            <a href="mailto:${config.email}" aria-label="E-mail">${icon('mail')}</a>
          </span>
        </figcaption>
      </figure>
    </div>
    <ul class="stats" aria-label="${pt ? 'Números' : 'Numbers'}">${stats}</ul>
  </section>

  <section class="section" id="about" aria-labelledby="about-title">
    ${head('about', t.about.title)}
    <div>
      <div class="prose">${t.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
  </section>

  <section class="section" id="services" aria-labelledby="services-title">
    ${head('services', sv.title, `<p class="section-intro">${esc(sv.intro)}</p>`)}
    <div>
      <ul class="focus-grid">${services}</ul>
      <div class="focus-wrap">
        <h3 class="mini-title">${esc(sv.processTitle)}</h3>
        <ol class="steps">${process}</ol>
      </div>
      <div class="focus-wrap">
        <h3 class="mini-title">${esc(sv.careTitle)}</h3>
        <ul class="checks">${sv.care.map((c) => `<li>${icon('check')}${esc(c)}</li>`).join('')}</ul>
      </div>
      <p class="cta services-cta"><a class="btn btn-primary" href="#contact">${esc(sv.cta)} ${icon('arrow')}</a></p>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="experience-title">
    ${head('experience', t.experience.title)}
    <ol>${jobs}</ol>
  </section>

  <section class="section" id="projects" aria-labelledby="projects-title">
    ${head('projects', t.projects.title, `<p class="section-intro">${esc(t.projects.intro)}</p>`)}
    <div>
      ${featuredHtml}
      <h3 class="mini-title others-title">${esc(t.projects.others)}</h3>
      <ul class="others">${others}</ul>
    </div>
  </section>

  <section class="section" id="stack" aria-labelledby="stack-title">
    ${head('stack', t.stack.title)}
    <div>${stackHtml}</div>
  </section>

  <section class="section" id="education" aria-labelledby="education-title">
    ${head('education', t.education.title)}
    <div>
      <ul class="edu-list">${eduHtml}</ul>
      <div class="edu-block">
        <h3 class="mini-title">${esc(t.education.certs)}</h3>
        <ul class="cert-list">${certifications.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      </div>
      <div class="edu-block">
        <h3 class="mini-title">${esc(t.education.languages)}</h3>
        <ul class="lang-list">${langHtml}</ul>
      </div>
    </div>
  </section>

  <section class="section" id="contact" aria-labelledby="contact-title">
    ${head('contact', t.contact.title)}
    <div class="contact-grid">
      <div>
        <p class="contact-big">${esc(t.contact.kicker)}</p>
        <p class="contact-text">${esc(t.contact.text)}</p>
        <ul class="contact-links">
          <li><a href="mailto:${config.email}">${icon('mail')}${esc(config.email)}</a></li>
          <li><a href="${config.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}linkedin.com/in/rodrigo-magalski</a></li>
          <li><a href="${config.github}" target="_blank" rel="noopener">${icon('github')}github.com/RodrigoMagalskiDev</a></li>
        </ul>
      </div>
      <form class="form" id="contact-form" data-endpoint="${hasForm ? 'https://api.web3forms.com/submit' : ''}" data-email="${config.email}" data-sending="${esc(t.contact.sending)}" data-ok="${esc(t.contact.ok)}" data-fail="${esc(t.contact.fail)}" novalidate>
        <input type="hidden" name="access_key" value="${esc(config.web3formsKey)}">
        <input type="hidden" name="subject" value="${pt ? 'Nova mensagem pelo portfólio' : 'New message from portfolio'}">
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label>${esc(t.contact.name)}<input name="name" autocomplete="name" required maxlength="120"></label>
        <label>${esc(t.contact.email)}<input name="email" type="email" autocomplete="email" required maxlength="160"></label>
        <label>${esc(t.contact.message)}<textarea name="message" rows="5" required maxlength="4000"></textarea></label>
        <button class="btn btn-primary" type="submit">${esc(t.contact.send)} ${icon('arrow')}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <p>© ${new Date().getFullYear()} Rodrigo Magalski Rubin</p>
  </div>
</footer>

<dialog class="lightbox" id="lightbox" aria-label="${esc(t.projects.gallery)}">
  <button class="icon-btn lb-close" type="button" data-lb="close" aria-label="${esc(t.projects.close)}">${icon('close')}</button>
  <button class="icon-btn lb-nav lb-prev" type="button" data-lb="prev" aria-label="${esc(t.projects.prev)}">${icon('chevL')}</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="icon-btn lb-nav lb-next" type="button" data-lb="next" aria-label="${esc(t.projects.next)}">${icon('chevR')}</button>
</dialog>
<script type="application/json" id="gallery-data">${JSON.stringify(galleryData)}</script>
</body>
</html>
`;
}

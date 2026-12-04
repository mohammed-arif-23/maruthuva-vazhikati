import { readFile, writeFile, mkdir } from 'node:fs/promises';

const content = JSON.parse(await readFile(new URL('./content.json', import.meta.url), 'utf8'));
const origin = process.env.SITE_ORIGIN || 'https://maruthuva-vazhikati.finitecoati9.chatgpt.site';
const indexable = process.env.SITE_INDEXABLE === 'true';
const routes = { en: '/', ta: '/ta/' };
const escape = (value) => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const brand = d => `<span class="mark" aria-hidden="true"></span><span><strong>${d.brand}</strong><small lang="${d.otherLang}">${d.otherBrand}</small></span>`;
const options = values => values.map(value => `<option>${escape(value)}</option>`).join('');
const output = new URL('./dist/', import.meta.url);
await mkdir(new URL('./ta/', output), { recursive: true });

for (const [lang, data] of Object.entries(content)) {
  const d = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, typeof value === 'string' ? escape(value) : value]));
  const canonical = origin + routes[lang];
  const assets = lang === 'en' ? './' : '../';
  const schema = { '@context':'https://schema.org', '@type':'WebSite', name:'Maruthuva Vazhikati', alternateName:'மருத்துவ வழிகாட்டி', url:origin+'/', inLanguage:['en-IN','ta-IN'] };
  const html = `<!doctype html>
<html lang="${lang}-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${d.title}</title>
  <meta name="description" content="${d.description}">
  <meta name="theme-color" content="#f6f1e8">
  ${indexable ? '' : '<meta name="robots" content="noindex">'}
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en-IN" href="${origin}/">
  <link rel="alternate" hreflang="ta-IN" href="${origin}/ta/">
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${d.title}">
  <meta property="og:description" content="${d.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${origin}/consultation.jpg">
  <meta property="og:image:alt" content="${d.photoAlt}">
  <meta property="og:locale" content="${lang}_IN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${assets}icon.png">
  <link rel="stylesheet" href="${assets}site.css">
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
  <script src="${assets}enquiry.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${d.skip}</a>
  <header class="wrap masthead">
    <a class="brand" href="${assets}">${brand(d)}</a>
    <nav>
      <a href="#areas">${d.servicesNav}</a><a href="#process">${d.processNav}</a><a href="#faq">${d.faqNav}</a>
    </nav>
    <a class="language" href="${lang === 'en' ? './ta/' : '../'}" lang="${d.otherLang}">${d.langLabel}</a>
  </header>
  <main id="main">
    <section class="wrap hero">
      <div class="hero-copy">
        <p class="location">${d.location}</p>
        <h1>${d.headline}</h1>
        <p class="lede">${d.intro}</p>
        <a class="button" href="#enquiry">${d.cta}</a>
      </div>
      <figure>
        <img src="${assets}consultation.jpg" alt="${d.photoAlt}" width="1440" height="1080" fetchpriority="high">
        <figcaption>${d.caption}</figcaption>
      </figure>
    </section>
    <section class="process" id="process">
      <div class="wrap process-grid">
        <h2>${d.processTitle}</h2>
        ${d.steps.map(([title, body]) => `<div><h3>${escape(title)}</h3><p>${escape(body)}</p></div>`).join('')}
      </div>
    </section>
    <section id="areas" class="wrap areas">
      <div class="section-intro"><h2>${d.areasTitle}</h2><p>${d.areasIntro}</p></div>
      <div class="area-grid">
        ${d.areas.map(([title, body], index) => `<article><h3>${escape(title)}</h3><p>${escape(body)}</p><a href="#enquiry" data-area="${index}">${d.cta}<span class="sr-only"> · ${escape(title)}</span></a></article>`).join('')}
      </div>
    </section>
    <section id="faq" class="wrap faq">
      <h2>${d.faqTitle}</h2>
      <div>
        ${d.faqs.map(([title, body]) => `<details><summary>${escape(title)}</summary><p>${escape(body)}</p></details>`).join('')}
      </div>
    </section>
    <section id="enquiry" class="enquiry">
      <div class="wrap enquiry-grid">
        <div><h2>${d.enquiryTitle}</h2><p>${d.enquiryIntro}</p></div>
        <form data-message="${d.message}" data-copied="${d.copied}">
          <label>${d.areaLabel}<select required name="area"><option value="">${d.pick}</option>${options(d.areas.map(([title]) => title))}</select></label>
          <label>${d.helpLabel}<select required name="support"><option value="">${d.pick}</option>${options(d.support)}</select></label>
          <button class="button" type="submit">${d.draft}</button>
          <div class="draft" hidden>
            <p role="status">${d.preview}</p>
            <textarea aria-label="${d.draft}" readonly rows="4"></textarea>
            <button type="button" class="copy">${d.copy}</button>
          </div>
        </form>
      </div>
    </section>
  </main>
  <footer class="wrap footer"><span class="brand">${brand(d)}</span><p>${d.clinical}</p></footer>
</body>
</html>
`;
  await writeFile(new URL(lang === 'en' ? 'index.html' : 'ta/index.html', output), html);
}

await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\n${indexable ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexable ? Object.values(routes).map(route => `<url><loc>${origin+route}</loc></url>`).join('') : ''}</urlset>\n`);

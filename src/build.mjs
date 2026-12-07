// node src/build.mjs → writes public/index.html and public/products/<id>.html from data.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { PRODUCTS, DISHES, CONTACT, HERO, SOURCE } from './data.mjs';

const out = new URL('../public/', import.meta.url);
const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const D = Object.fromEntries(DISHES.map(d => [d.id, d]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (file, alt, cls = '', lazy = true) =>
  `<img class="${cls}" src="${'IMG'}${file}.webp" srcset="${'IMG'}${file}-sm.webp 740w, ${'IMG'}${file}.webp 1000w" sizes="(max-width: 760px) 80vw, 460px" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const mail = name => `mailto:${CONTACT.email}?subject=${encodeURIComponent(`OEM enquiry: ${name}`)}&body=${encodeURIComponent(`Hello Pankao,\n\nWe would like to discuss manufacturing ${name}.\n\nCompany:\nMarket / country:\nPack size and packing:\nEstimated quantity:\nOwn brand label: yes / no\n\nThank you.`)}`;

const head = (title, desc, root, extra = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#F4EFE3">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="stylesheet" href="${root}styles.css">
${extra}<script src="${root}app.js" defer></script>
</head>`;

const bar = (root, active) => `<a class="skip" href="#main">Skip to content</a>
<header class="bar" data-bar>
  <a class="brand" href="${root}index.html#top" aria-label="Pankao, home"><span class="brand-mark" aria-hidden="true"></span>Pankao</a>
  <nav class="nav" id="nav" aria-label="Main">
    ${[['top', 'Home'], ['products', 'Products'], ['about', 'About'], ['contact', 'Contact']].map(([id, label]) =>
      `<a href="${root}index.html#${id}" data-nav="${id}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('\n    ')}
  </nav>
  <a class="bar-contact" href="${root}index.html#contact">Contact</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-menu>Menu</button>
</header>`;

const foot = root => `<footer class="foot">
  <p><strong>Saha Pankao</strong> · rice noodle manufacturer · Sai Noi, Nonthaburi, Thailand</p>
  <p class="small">Local preview, not published. Product facts from <a href="https://www.pankaothai.com/index_en.html">pankaothai.com</a>. Dish photographs are generated serving suggestions, not photographs of Pankao products.</p>
  <a class="credit" href="https://o2-designstudio.com"><img src="${root}img/o2-mark.svg" alt="" width="22" height="22"> O2 DESIGN STUDIO</a>
</footer>`;

const rail = (id, label, controlName, items) => `<div class="rail" data-rail id="${id}-rail">
  <div class="rail-ctrl">
    <button type="button" class="arrow" data-prev aria-label="Previous ${controlName}" aria-controls="${id}-track">←</button>
    <button type="button" class="arrow" data-next aria-label="Next ${controlName}" aria-controls="${id}-track">→</button>
  </div>
  <ul class="rail-track" id="${id}-track" aria-label="${esc(label)}">${items}</ul>
</div>`;

// ---------- index ----------
const productCards = PRODUCTS.map((p, i) => `
    <li class="card" data-id="${p.id}">
      <a class="card-link" href="products/${p.id}.html" data-product-link="${p.id}">
        <span class="card-img">${img(p.file, p.alt, '', i > 1)}</span>
        <span class="card-name">${esc(p.name)}</span>
        <span class="card-short">${esc(p.short)}</span>
      </a>
    </li>`).join('');

const dishCards = DISHES.map(d => `
    <li class="dish" id="dish-${d.id}" data-dish="${d.id}" data-product="${d.product}">
      <a class="dish-link" href="products/${d.product}.html#pairing">
        <span class="dish-img">${img(d.file, d.alt)}</span>
        <span class="dish-name">${esc(d.name)}</span>
        <span class="dish-noodle">with ${esc(P[d.product].name)}</span>
      </a>
      <p class="dish-cue">${esc(d.cue)}</p>
    </li>`).join('');

const index = `${head('Saha Pankao · Rice noodles made to your label', 'Saha Pankao makes rice vermicelli, rice sticks, rice flakes and brown rice noodles in Nonthaburi, Thailand, for its Mr. Noodles brand and by order for other brands.', '',
  `<link rel="preload" as="image" href="${HERO.tallSm}" media="(max-width: 760px)">
<script>try{if(!sessionStorage.getItem('pk-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro');sessionStorage.setItem('pk-intro','1')}}catch(e){}</script>
`)}
<body id="top">
<div class="intro-cover" aria-hidden="true"><p class="intro-word">${[...'Pankao'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</p><p class="intro-line">Rice noodles · Nonthaburi, Thailand</p></div>
${bar('', 'top')}
<main id="main">
<section class="hero" aria-labelledby="hero-title">
  <picture class="hero-img">
    <source media="(max-width: 760px)" srcset="${HERO.tallSm} 700w, ${HERO.tall} 1100w" sizes="100vw">
    <img src="${HERO.wide}" srcset="${HERO.wideSm} 1200w, ${HERO.wide} 2400w" sizes="100vw" alt="${esc(HERO.alt)}" fetchpriority="high" decoding="async">
  </picture>
  <div class="hero-copy">
    <p class="eyebrow">Rice noodle manufacturer · Nonthaburi, Thailand</p>
    <h1 id="hero-title">Rice noodles, made for your label.</h1>
    <p class="hero-lead">Saha Pankao makes rice vermicelli, rice sticks, rice flakes and brown rice noodles for its own Mr.&nbsp;Noodles brand and, by order, for other brands (OEM).</p>
    <p class="hero-actions"><a class="btn" href="#products">See the four noodles</a> <a class="text-link on-dark" href="#contact">Talk to Pankao</a></p>
  </div>
  <p class="hero-note">${esc(HERO.note)}</p>
</section>

<section class="section products" id="products" aria-labelledby="products-title">
  <div class="wrap section-head">
    <p class="eyebrow">Products</p>
    <h2 id="products-title">Four rice noodles. Tell them apart by shape.</h2>
    <p class="lead">Each is shown dry. Open one to see what it is, what Pankao says about it, and a dish it suits.</p>
  </div>
  ${rail('products', 'Pankao noodles', 'noodle', productCards)}
  <div class="wrap brand-band" id="mr-noodles">
    <div>
      <p class="eyebrow">Pankao’s own brand</p>
      <h3>Mr.&nbsp;Noodles</h3>
      <p>Mr.&nbsp;Noodles is the trademark Pankao sells under itself; its packs carry two of these formats. The rest of the range is made by order under the buyer’s brand.</p>
    </div>
    <ul class="brand-links">
      ${PRODUCTS.filter(p => p.mrNoodles).map(p => `<li><a href="products/${p.id}.html" data-brand-link="${p.id}">${esc(p.name)} <span aria-hidden="true">→</span></a></li>`).join('\n      ')}
      <li><a class="small" href="${SOURCE.mrnoodles}">Mr.&nbsp;Noodles on pankaothai.com</a></li>
    </ul>
    <p class="small muted">Approved pack photography to come.</p>
  </div>
</section>

<section class="section dishes" id="dishes" aria-labelledby="dishes-title">
  <div class="wrap section-head">
    <p class="eyebrow">Serving suggestions</p>
    <h2 id="dishes-title">From the noodle to the plate.</h2>
    <p class="lead">Six dishes, each matched to the noodle that suits it. Tap one to open that noodle. These photographs are generated illustrations, not Pankao recipes or products.</p>
  </div>
  ${rail('dishes', 'Serving suggestions', 'dish', dishCards)}
</section>

<section class="section about" id="about" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div>
      <p class="eyebrow">About</p>
      <h2 id="about-title">A rice noodle maker for more than thirty years.</h2>
      <p>Pankao has made rice vermicelli and rice noodles for more than thirty years, under its own Mr.&nbsp;Noodles trademark and by order (OEM) for buyers in Thailand and in countries across Asia, America, Europe and Australia.</p>
      <h3>What it makes</h3>
      <p>Four formats: fine rice vermicelli, medium rice stick for pad Thai, rice flakes, and noodles made from brown rice.</p>
      <h3>How it makes them</h3>
      <p>Pankao says it uses pure white rice, makes its noodles on modern automatic machines, and dries them by baking rather than in the sun.</p>
      <h3>How to start</h3>
      <p>Tell Pankao which noodle you need, your market, pack size and quantity. A person will reply by email or phone.</p>
      <p class="small muted">Sources: Pankao’s <a href="${SOURCE.history}">history</a>, <a href="${SOURCE.process}">process</a> and <a href="${SOURCE.mrnoodles}">Mr.&nbsp;Noodles</a> pages.</p>
    </div>
    <figure class="about-fig">${img('rice-grain', 'Uncooked white rice grains in a woven bamboo tray').replace(/rice-grain-sm\.webp 740w/, 'rice-grain-sm.webp 800w').replace(/rice-grain\.webp 1000w/, 'rice-grain.webp 1600w')}<figcaption>Illustrative photograph of rice.</figcaption></figure>
  </div>
</section>

<section class="section contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap contact-grid">
    <div>
      <p class="eyebrow">Contact</p>
      <h2 id="contact-title">Discuss manufacturing with Pankao.</h2>
      <form class="enquiry" data-enquiry onsubmit="return false">
        <label for="noodle">Noodle</label>
        <select id="noodle" name="noodle">
          <option value="">Not sure yet / several</option>
          ${PRODUCTS.map(p => `<option value="${p.id}" data-name="${esc(p.name)}">${esc(p.name)}</option>`).join('\n          ')}
        </select>
        <p class="enquiry-note" data-enquiry-note aria-live="polite"></p>
        <a class="btn" data-enquiry-mail href="${mail('rice noodles')}">Write an email to Pankao</a>
        <p class="small muted">Opens your own email app with the noodle in the subject. Nothing is sent until you send it.</p>
      </form>
    </div>
    <dl class="contact-list">
      <div><dt>Email</dt><dd><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></dd></div>
      ${CONTACT.phones.map(p => `<div><dt>Phone · ${p.label}</dt><dd><a href="tel:${p.tel}" data-tel>${p.show}</a></dd></div>`).join('\n      ')}
      <div><dt>Fax</dt><dd><span data-fax>${CONTACT.fax.show}</span> <span class="small muted">(fax only)</span></dd></div>
      <div><dt>Address</dt><dd><address>${CONTACT.address.join('<br>')}</address><a class="text-link" href="${esc(CONTACT.map)}" data-map>Open in Google Maps</a></dd></div>
    </dl>
  </div>
</section>
</main>
${foot('')}
</body>
</html>
`;

// ---------- product pages ----------
const page = (p, i) => {
  const prev = PRODUCTS[(i + PRODUCTS.length - 1) % PRODUCTS.length], next = PRODUCTS[(i + 1) % PRODUCTS.length];
  const dishes = p.dishes.map(id => D[id]);
  return `${head(`${p.name} · Saha Pankao`, p.lead, '../')}
<body data-product="${p.id}">
${bar('../', 'products')}
<main id="main" class="detail">
  <div class="wrap">
    <p class="crumb"><a href="../index.html#products" data-back>← All noodles</a></p>
    <div class="detail-grid">
      <div class="detail-media">
        <figure>${img(p.file, p.alt, '', false).replace(/IMG/g, '../img/')}<figcaption>Dry · illustrative study</figcaption></figure>
        <figure>${img(dishes[0].file, dishes[0].alt).replace(/IMG/g, '../img/')}<figcaption>Cooked · serving suggestion</figcaption></figure>
      </div>
      <div class="detail-copy">
        <p class="eyebrow">Rice noodle · made by order (OEM)</p>
        <h1>${esc(p.name)}</h1>
        <p class="lead">${esc(p.lead)}</p>
        <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        ${p.mrNoodles ? `<p class="brand-note">Also sold under Pankao’s own <a href="../index.html#mr-noodles">Mr.&nbsp;Noodles</a> brand.</p>` : ''}
        <p class="small muted">Source: <a href="${p.source}">Pankao’s ${esc(p.name)} page</a>. Exact width, pack sizes and cooking directions are not published: ask Pankao.</p>
        <div class="ask">
          <a class="btn" href="../index.html?noodle=${p.id}#contact" data-discuss>Discuss this noodle</a>
          <a class="text-link" href="${esc(mail(p.name))}">Email about ${esc(p.name)}</a>
          <span class="small">or call <a href="tel:${CONTACT.phones[0].tel}">${CONTACT.phones[0].show}</a></span>
        </div>
      </div>
    </div>
  </div>
  <section class="pairing" id="pairing" aria-labelledby="pairing-title">
    <div class="wrap">
      <p class="eyebrow">Serving suggestion</p>
      <h2 id="pairing-title">What to cook with ${esc(p.name.toLowerCase())}</h2>
      ${dishes.map(d => `<article class="pair" id="${d.id}">
        ${img(d.file, d.alt).replace(/IMG/g, '../img/')}
        <div><h3>${esc(d.name)}</h3><p>${esc(d.why)}</p><p class="small muted">O2’s serving suggestion, not a Pankao recipe. Photograph generated for illustration.</p>
        <a class="text-link" href="../index.html#dish-${d.id}">See it among the serving suggestions</a></div>
      </article>`).join('\n      ')}
    </div>
  </section>
  <nav class="wrap pager" aria-label="Other noodles">
    <a href="${prev.id}.html">← ${esc(prev.name)}</a><a href="${next.id}.html">${esc(next.name)} →</a>
  </nav>
</main>
${foot('../')}
</body>
</html>
`;
};

mkdirSync(new URL('products/', out), { recursive: true });
writeFileSync(new URL('index.html', out), index.replace(/IMG/g, 'img/'));
PRODUCTS.forEach((p, i) => writeFileSync(new URL(`products/${p.id}.html`, out), page(p, i)));
console.log(`built index + ${PRODUCTS.length} product pages`);

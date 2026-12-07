// Browser checks for the brief's journeys 01–03. Run: node test/journey.mjs  (server must be up: node serve.mjs)
// Borrows Playwright from the Suan Zen site (no install here). BASE overrides the address.
const PW = process.env.PLAYWRIGHT || new URL('../../../Suan Zen Omakase/site/node_modules/playwright/index.mjs', import.meta.url).href;
const { chromium, webkit } = await import(PW);
import { PRODUCTS, DISHES, CONTACT } from '../src/data.mjs';

const BASE = process.env.BASE || 'http://localhost:4563';
const results = []; let fails = 0;
const check = (label, ok, detail = '') => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? '  — ' + detail : ''}`); if (!ok) fails++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const lum = c => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

const VIEWS = { phone: { viewport: { width: 390, height: 844 }, hasTouch: true }, desktop: { viewport: { width: 1280, height: 800 } } };

for (const [bname, engine] of [['chromium', chromium], ['webkit', webkit]]) {
  const browser = await engine.launch();
  for (const [vname, opts] of Object.entries(VIEWS)) {
    const tag = `${bname}/${vname}`;
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));

    // 01 Arrival: fresh session, intro runs and gets out of the way
    await page.goto(BASE + '/');
    const introOn = await page.evaluate(() => document.documentElement.classList.contains('intro'));
    const ctaBox = await page.locator('.hero .btn').boundingBox();
    const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('.btn') !== null, [ctaBox.x + ctaBox.width / 2, ctaBox.y + ctaBox.height / 2]);
    check(`${tag} intro plays on first visit`, introOn);
    check(`${tag} intro never blocks the main button`, hit);
    check(`${tag} heading and product action in first screen`, ctaBox.y + ctaBox.height <= opts.viewport.height && await page.locator('h1').isVisible());
    await sleep(1700);
    const gone = await page.evaluate(() => { const c = getComputedStyle(document.querySelector('.intro-cover')); return c.visibility === 'hidden' || c.display === 'none' || +c.opacity === 0; });
    check(`${tag} intro finished by 1.7 s`, gone);
    await page.reload();
    check(`${tag} intro skipped on repeat visit`, !(await page.evaluate(() => document.documentElement.classList.contains('intro'))));

    // the four tabs
    for (const id of ['products', 'about', 'contact', 'top']) {
      if (vname === 'phone') { await page.click('[data-menu]'); await page.waitForSelector('#nav.open'); }
      await page.click(`#nav [data-nav="${id}"]`); await sleep(900);
      const top = await page.evaluate(id => (id === 'top' ? document.querySelector('.hero') : document.getElementById(id)).getBoundingClientRect().top, id);
      const cur = await page.evaluate(() => document.querySelector('#nav [aria-current]')?.dataset.nav);
      check(`${tag} tab ${id}: lands below the bar and is marked`, top >= (id === 'top' ? -2 : 50) && top < 200 && cur === id, `top ${Math.round(top)}, current ${cur}`);
      if (vname === 'phone') check(`${tag} menu closed after choosing ${id}`, !(await page.locator('#nav.open').count()));
    }
    if (vname === 'phone') {
      await page.click('[data-menu]'); await page.keyboard.press('Escape');
      check(`${tag} Escape closes the menu and returns focus`, !(await page.locator('#nav.open').count()) && await page.evaluate(() => document.activeElement.matches('[data-menu]')));
      check(`${tag} Contact reachable without the menu`, await page.locator('.bar-contact').isVisible());
    }

    // vertical scroll keeps working over the collection
    await page.goto(BASE + '/#products'); await sleep(400);
    const tb = await page.locator('#products-track').boundingBox();
    const y0 = await page.evaluate(() => scrollY);
    await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2); await page.mouse.wheel(0, 400); await sleep(500);
    check(`${tag} page scrolls vertically over the collection`, (await page.evaluate(() => scrollY)) > y0);

    // contrast, measured
    const pairs = await page.evaluate(() => {
      const bg = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c; } return 'rgb(255,255,255)'; };
      return ['.section .lead', '.about p', '.card-short', '.dish-cue', '.eyebrow', '.contact-list dt', '.small.muted', '.btn', '.text-link:not(.on-dark)', '.foot p', '.nav a']
        .map(s => { const el = document.querySelector(s); return el && [s, getComputedStyle(el).color, bg(el)]; }).filter(Boolean);
    });
    const worst = pairs.map(([s, c, b]) => [s, ratio(c, b)]).sort((a, b) => a[1] - b[1])[0];
    check(`${tag} text contrast ≥ 4.5:1 (lowest ${worst[0]})`, worst[1] >= 4.5, worst[1].toFixed(2));

    // tap targets
    const small = await page.evaluate(() => [...document.querySelectorAll('.btn, .arrow, .nav a, .menu-btn, .bar-contact, .card-link, .dish-link, .contact-list a, .brand-links a, .text-link, .brand')]
      .filter(e => e.offsetParent).map(e => [e.className || e.textContent.trim().slice(0, 20), Math.round(e.getBoundingClientRect().height)]).filter(([, h]) => h < 44));
    check(`${tag} tap targets ≥ 44 px`, !small.length, JSON.stringify(small.slice(0, 4)));
    check(`${tag} no sideways scroll`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));

    // 02 Products: visible controls through every noodle
    await page.goto(BASE + '/#products'); await sleep(300);
    let steps = 0;
    while (steps < 6 && (await page.getAttribute('#products-rail [data-next]', 'aria-disabled')) !== 'true') { await page.click('#products-rail [data-next]'); await sleep(450); steps++; }
    const lastVisible = await page.evaluate(() => { const t = document.getElementById('products-track'), l = t.lastElementChild.getBoundingClientRect(); return l.right <= innerWidth + 1; });
    check(`${tag} next button reaches the last noodle`, lastVisible, `${steps} steps`);
    check(`${tag} previous enabled at the end`, (await page.getAttribute('#products-rail [data-prev]', 'aria-disabled')) === 'false');

    // Tab after Next lands on the noodle now shown, not the first one (fresh load: the rail starts at the first noodle)
    await page.goto(BASE + '/?fresh=1#products'); await sleep(300);
    await page.focus('#products-rail [data-next]'); await page.keyboard.press('Enter'); await sleep(700);
    await page.keyboard.press('Tab');
    const shown = await page.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id);
    check(`${tag} Tab after Next reaches the noodle shown`, shown === 'rice-stick', shown);

    // open a non-first product by its name, follow its dish, come back
    await page.goto(BASE + '/#products'); await sleep(300);
    await page.click('[data-id="rice-flake"] .card-name');
    await page.waitForURL(/rice-flake\.html/);
    check(`${tag} name opens Rice flake`, (await page.textContent('h1')) === 'Rice flake');
    const dishHref = await page.getAttribute('#pairing .pair a.text-link', 'href');
    await page.click('#pairing .pair a.text-link'); await page.waitForURL(/#dish-/);
    check(`${tag} product opens its dish in the wheel`, /dish-kuai-chap/.test(page.url()), dishHref);
    await page.goBack(); await page.waitForURL(/rice-flake\.html/);
    check(`${tag} Back returns to the same product`, (await page.textContent('h1')) === 'Rice flake');
    await page.click('[data-back]'); await page.waitForURL(/#products/); await sleep(400);
    check(`${tag} "All noodles" reopens the collection on Rice flake, focused`, (await page.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id)) === 'rice-flake');

    // keyboard: arrow to the next noodle, Enter, then browser Back restores it
    await page.goto(BASE + '/#products'); await sleep(300);
    await page.focus('[data-id="rice-vermicelli"] a'); await page.keyboard.press('ArrowRight');
    const kf = await page.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id);
    check(`${tag} ArrowRight moves to the next noodle`, kf === 'rice-stick', kf);
    await page.keyboard.press('Enter'); await page.waitForURL(/rice-stick\.html/);
    await page.goBack(); await sleep(500);
    check(`${tag} browser Back restores the noodle and focus`, (await page.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id)) === 'rice-stick');

    // every wheel item opens its intended product
    for (const d of DISHES) {
      await page.goto(BASE + '/'); await page.locator(`[data-dish="${d.id}"] a`).scrollIntoViewIfNeeded();
      await page.click(`[data-dish="${d.id}"] a`); await page.waitForURL(new RegExp(`${d.product}\\.html#pairing`));
      check(`${tag} wheel ${d.id} → ${d.product}`, (await page.textContent('#pairing')).includes(d.name));
    }

    // 03 Media, contact, content
    await page.goto(BASE + '/');
    await page.evaluate(async () => { document.querySelectorAll('img').forEach(i => i.loading = 'eager'); await new Promise(r => setTimeout(r, 1500)); });
    const imgs = await page.evaluate(() => [...document.images].map(i => ({ src: i.src.split('/').pop(), ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute('alt'), deco: !!i.closest('.credit') })));
    check(`${tag} every image loads`, imgs.every(i => i.ok), imgs.filter(i => !i.ok).map(i => i.src).join(','));
    check(`${tag} every image has a description`, imgs.every(i => i.deco || (i.alt && i.alt.length > 15)));
    const text = await page.evaluate(() => document.body.innerText);
    check(`${tag} serving suggestions labelled`, /Serving suggestions/i.test(text) && /generated illustrations/i.test(text));
    check(`${tag} no purchase flow`, !/\b(price|cart|checkout|buy now|add to basket)\b/i.test(text) && !(await page.locator('input[type=number], [data-cart]').count()));
    const tels = await page.$$eval('.contact-list a[href^="tel:"]', as => as.map(a => a.getAttribute('href')));
    check(`${tag} dialler targets`, JSON.stringify(tels) === JSON.stringify(CONTACT.phones.map(p => 'tel:' + p.tel)), tels.join(' '));
    check(`${tag} fax labelled, not a link`, (await page.locator('[data-fax]').count()) === 1 && !(await page.locator('a [data-fax], a[href*="6640"]').count()));
    check(`${tag} email and map`, (await page.getAttribute('.contact-list a[href^="mailto:"]', 'href')) === `mailto:${CONTACT.email}` && (await page.getAttribute('[data-map]', 'href')).includes('Nonthaburi'));
    check(`${tag} Mr. Noodles links only its two formats`, JSON.stringify(await page.$$eval('[data-brand-link]', as => as.map(a => a.dataset.brandLink))) === '["rice-vermicelli","rice-stick"]');
    await page.goto(BASE + '/products/rice-stick.html'); await page.click('[data-discuss]'); await page.waitForURL(/noodle=rice-stick/);
    const mail = decodeURIComponent(await page.getAttribute('[data-enquiry-mail]', 'href'));
    check(`${tag} "Discuss this noodle" carries the noodle into Contact`, (await page.inputValue('#noodle')) === 'rice-stick' && mail.includes('OEM enquiry: Rice stick (Pad Thai)'));
    for (const p of PRODUCTS) {
      await page.goto(`${BASE}/products/${p.id}.html`);
      check(`${tag} ${p.id} page: name, facts, pairing, enquiry`, (await page.textContent('h1')) === p.name && (await page.locator('.facts div').count()) === 3 && (await page.locator('#pairing .pair').count()) === p.dishes.length && await page.locator('[data-discuss]').isVisible());
      check(`${tag} ${p.id} page: no sideways scroll`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
    }
    check(`${tag} no browser errors`, !errors.length, errors.slice(0, 2).join(' | '));
    await ctx.close();

    // reduced motion and a failed hero image
    const rctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' });
    const rp = await rctx.newPage();
    await rp.route(/hero-|rice-grain/, r => r.abort());
    await rp.goto(BASE + '/');
    check(`${tag} reduced motion: no intro, heading at once`, !(await rp.evaluate(() => document.documentElement.classList.contains('intro'))) && await rp.locator('h1').isVisible());
    const fb = await rp.evaluate(() => [getComputedStyle(document.querySelector('.hero h1')).color, getComputedStyle(document.querySelector('.hero')).backgroundColor]);
    check(`${tag} failed hero image: text still readable on the fallback colour`, ratio(fb[0], fb[1]) >= 4.5, ratio(fb[0], fb[1]).toFixed(2));
    await rp.click('.hero .btn'); await sleep(300);
    const pt = await rp.evaluate(() => document.getElementById('products').getBoundingClientRect().top);
    check(`${tag} reduced motion: button jumps straight to Products`, pt >= 50 && pt < 120, Math.round(pt));
    await rctx.close();
  }
  await browser.close();
}
console.log(results.join('\n'));
console.log(`\n${results.length - fails} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);

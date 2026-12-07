// Pankao: menu, active section, rails, return-to-collection, enquiry prefill. Works without it; adds to it.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ss = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };

  // phone menu: toggle, Escape, outside tap, link tap
  const btn = $('[data-menu]'), nav = $('#nav');
  const close = (focus) => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); };
  btn?.addEventListener('click', () => { const o = !nav.classList.contains('open'); nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); if (o) nav.querySelector('a').focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) close(true); });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== btn) close(); });
  $$('a', nav).forEach(a => a.addEventListener('click', () => close()));

  // active section on the home page (underline + aria-current, not colour alone)
  const links = $$('[data-nav]'), sections = ['top', 'products', 'about', 'contact'].map(id => id === 'top' ? $('.hero') : document.getElementById(id)).filter(Boolean);
  if (!document.body.dataset.product && sections.length === 4 && 'IntersectionObserver' in window) {
    const setActive = id => links.forEach(a => a.dataset.nav === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id || 'top'); }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive('products')), { rootMargin: '-45% 0px -50% 0px' }).observe($('#dishes'));
  }

  // rails: previous/next buttons, arrow keys, ends disabled; vertical scroll untouched
  $$('[data-rail]').forEach(rail => {
    const track = $('.rail-track', rail), items = () => $$(':scope > li', track);
    const prev = $('[data-prev]', rail), next = $('[data-next]', rail);
    const step = () => (items()[0]?.getBoundingClientRect().width || 300) + 24;
    const update = () => { const max = track.scrollWidth - track.clientWidth - 2; prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2)); next.setAttribute('aria-disabled', String(track.scrollLeft >= max)); };
    // one tab stop per rail: the item in view, so Tab after Next lands on what is shown
    const stop = () => { const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft || 0); const list = items(); const cur = list.reduce((best, li) => Math.abs(li.getBoundingClientRect().left - left) < Math.abs(best.getBoundingClientRect().left - left) ? li : best, list[0]); list.forEach(li => $('a', li).tabIndex = li === cur ? 0 : -1); };
    const go = d => track.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', () => requestAnimationFrame(() => { update(); if (!track.contains(document.activeElement)) stop(); }), { passive: true }); track.addEventListener('scrollend', () => { if (!track.contains(document.activeElement)) stop(); }); stop(); addEventListener('resize', update); update();
    track.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const list = items(), i = list.findIndex(li => li.contains(document.activeElement));
      const t = list[Math.max(0, Math.min(list.length - 1, (i < 0 ? 0 : i) + (e.key === 'ArrowRight' ? 1 : -1)))];
      if (t) { e.preventDefault(); const a = $('a', t); items().forEach(li => $('a', li).tabIndex = li === t ? 0 : -1); a.focus({ preventScroll: true }); t.scrollIntoView({ block: 'nearest', inline: 'start', behavior: still ? 'auto' : 'smooth' }); }
    });
  });

  // remember the noodle; reopen the collection on it when coming back
  $$('[data-product-link]').forEach(a => a.addEventListener('click', () => ss.set('pk-last', a.dataset.productLink)));
  if (document.body.dataset.product) ss.set('pk-last', document.body.dataset.product);
  const restore = (e) => {
    const id = ss.get('pk-last'), back = e?.persisted || performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (!id || !(location.hash === '#products' || back)) return;
    const li = document.querySelector(`#products-track [data-id="${id}"]`); if (!li) return;
    const track = li.parentElement; track.scrollLeft = li.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0);
    $$('a', track).forEach(a => a.tabIndex = -1); $('a', li).tabIndex = 0; $('a', li).focus({ preventScroll: true });
  };
  addEventListener('pageshow', restore);

  // contact: carry the chosen noodle into the email subject
  const sel = $('#noodle'), mail = $('[data-enquiry-mail]'), note = $('[data-enquiry-note]');
  if (sel && mail) {
    const base = mail.getAttribute('href').split('?')[0];
    const sync = () => {
      const o = sel.selectedOptions[0], name = sel.value ? o.dataset.name : 'rice noodles';
      note.textContent = sel.value ? `You are asking about: ${name}` : '';
      const body = `Hello Pankao,\n\nWe would like to discuss manufacturing ${name}.\n\nCompany:\nMarket / country:\nPack size and packing:\nEstimated quantity:\nOwn brand label: yes / no\n\nThank you.`;
      mail.href = `${base}?subject=${encodeURIComponent('OEM enquiry: ' + name)}&body=${encodeURIComponent(body)}`;
    };
    const want = new URLSearchParams(location.search).get('noodle');
    if (want && [...sel.options].some(o => o.value === want)) sel.value = want;
    sel.addEventListener('change', sync); sync();
  }
})();

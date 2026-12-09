/* Sciteka · tab title and search description where the content changes without a new page load:
   brands.html#<maker>, and a laptop page when the picker switches to another laptop in place.
   Laptop pages (laptop/<id>/) are built with their own title and description already in the HTML. */
(() => {
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');   /* same rule as brands.html */
  const full = (l) => l.name.toLowerCase().startsWith(l.brand.toLowerCase()) ? l.name : l.brand + ' ' + l.name;
  const set = (title, desc) => {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', desc);
  };
  const page = location.pathname.split('/').pop();
  const ROOT = 'https://sukhman0402.github.io/sciteka/';
  const setLaptop = (l) => {   /* same wording as tools/build-laptop-pages.py writes into each built page */
    const title = full(l) + ' taken apart · Sciteka';
    const desc = 'Exploded drawing of the ' + full(l) + ': ' + l.parts.length + ' parts in assembly order, with specifications and sources.';
    set(title, desc);
    const at = (sel, attr, v) => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, v); };
    at('meta[name="sc-laptop"]', 'content', l.id);
    at('link[rel="canonical"]', 'href', ROOT + 'laptop/' + l.id + '/');
    at('meta[property="og:url"]', 'content', ROOT + 'laptop/' + l.id + '/');
    at('meta[property="og:title"]', 'content', title);
    at('meta[property="og:description"]', 'content', desc);
  };
  const update = (all) => {
    if (page === 'brands.html') {
      const maker = [...new Set(all.map((x) => x.brand))].find((b) => slug(b) === SC.hash());
      if (maker) set(maker + ' laptops taken apart · Sciteka',
        'Every ' + maker + ' laptop on Sciteka, each drawn apart part by part, with specifications and sources.');
      else set('Brands · Sciteka', 'Every maker on Sciteka, from Acer to Samsung, with each of their laptops drawn apart.');
    }
  };
  SC.data().then((all) => {
    update(all);
    window.addEventListener('hashchange', () => update(all));
    /* laptop pages are built with their title in place; this only follows a switch made on the page (the laptop picker) */
    window.addEventListener('sc-lap', (e) => { const l = all.find((x) => x.id === e.detail); if (l) setLaptop(l); });
  });
})();

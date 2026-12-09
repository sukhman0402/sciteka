/* Sciteka · tab title and search description for pages whose content depends on the address:
   laptop.html#<id> and brands.html#<maker>. The static <title> and description in each page are the
   fallback; this replaces them once the data has loaded, and again whenever the # part changes. */
(() => {
  const DEFAULT_LAPTOP = 'framework-laptop-13-amd-ai300';   /* the laptop page shows this when the id is unknown */
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');   /* same rule as brands.html */
  const full = (l) => l.name.toLowerCase().startsWith(l.brand.toLowerCase()) ? l.name : l.brand + ' ' + l.name;
  const set = (title, desc) => {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', desc);
  };
  const page = location.pathname.split('/').pop();
  const update = (all, first) => {
    if (page === 'laptop.html') {
      const id = SC.hash().replace(/^parts-/, '');
      /* an id we don't have, on first load: go to the not-found page (replace, so Back skips the bad address).
         With no id at all the page shows the default laptop; on a later # change to a bad id the page keeps
         the laptop already on screen, so the title is left as it is. */
      if (first && id && !all.some((x) => x.id === id)) { location.replace('404.html?laptop=' + encodeURIComponent(id)); return; }
      const l = all.find((x) => x.id === id) || (first ? all.find((x) => x.id === DEFAULT_LAPTOP) : null);
      if (l) set(full(l) + ' taken apart · Sciteka',
        'Exploded drawing of the ' + full(l) + ': ' + l.parts.length + ' parts in assembly order, with specifications and sources.');
    } else if (page === 'brands.html') {
      const maker = [...new Set(all.map((x) => x.brand))].find((b) => slug(b) === SC.hash());
      if (maker) set(maker + ' laptops taken apart · Sciteka',
        'Every ' + maker + ' laptop on Sciteka, each drawn apart part by part, with specifications and sources.');
      else set('Brands · Sciteka', 'Every maker on Sciteka, from Acer to Samsung, with each of their laptops drawn apart.');
    }
  };
  SC.data().then((all) => {
    update(all, true);
    window.addEventListener('hashchange', () => update(all, false));
  });
})();

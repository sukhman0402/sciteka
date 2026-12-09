/* Phone width uses touch rules: press, drag and tap only, never hover. */
window.SC_TOUCH = () => window.matchMedia('(max-width: 600px)').matches;
/* Sciteka prototype: shared data, liked list (this browser only), image paths and links. */
(function () {
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
                  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  let dataP = null;
  const SC = {
    data() { return dataP || (dataP = fetch('data/laptops.json').then((r) => r.json()).then((d) => { d.laptops.forEach((l, i) => { l.idx = i; l.mesh = 'data/mesh/' + (l.id.startsWith('framework') ? 'framework-laptop-13' : l.id) + '.json'; }); return d.laptops; })); },
    liked() { return store.get('sciteka-liked', []); },
    isLiked(id) { return SC.liked().includes(id); },
    toggleLike(id) { const L = SC.liked(); const n = L.includes(id) ? L.filter((x) => x !== id) : L.concat([id]); store.set('sciteka-liked', n); window.dispatchEvent(new Event('sc-liked')); return n.includes(id); },
    setLiked(arr) { store.set('sciteka-liked', arr); window.dispatchEvent(new Event('sc-liked')); },
    render(id, v) { return 'img/render/' + id + '_' + (v || 'a') + '.webp'; },
    /* hover-only pictures (the drawing that fades in over a card on mouse-over): phones never show them,
       so they get a 1-pixel blank instead and download nothing */
    hover(src) { return (window.SC_TOUCH && SC_TOUCH()) ? 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==' : src; },
    draw(id, v) { return 'img/draw/' + id + '_' + (v || 'explode') + '.webp'; },
    photos(id) { const p = window.SC_PHOTOS && window.SC_PHOTOS[id]; return p ? (p.gallery || p.imgs) : []; },
    tile(id, k) { const p = window.SC_PHOTOS && window.SC_PHOTOS[id]; if (!k && p && p.front) return p.front; if (p && p.tile) { const h = (p.hero || [])[k || 0]; if (h !== undefined && p.imgs[h]) return p.imgs[h].src; } return SC.render(id, ['a', 'c', 'd'][k || 0]); },
    official(id) { const p = window.SC_PHOTOS && window.SC_PHOTOS[id]; return !!(p && p.tile); },
    link(id) { return 'laptop/' + encodeURIComponent(id) + '/'; },   /* each laptop has its own page, built by tools/build-laptop-pages.py */
    lap() { const m = document.querySelector('meta[name="sc-laptop"]'); return m ? m.getAttribute('content') : ''; },
    linkId(href) { const m = /(?:^|\/)laptop\/([^\/?#]+)/.exec(href || '') || /laptop\.html#(?:parts-)?([^\/?]+)/.exec(href || ''); return m ? decodeURIComponent(m[1]) : ''; },   /* laptop id from a link, new or old form */   /* the laptop a built page is for ('' elsewhere) */
    hash() { try { return decodeURIComponent((location.hash || '').slice(1)).split('/')[0]; } catch (e) { return ''; } },   /* '#id/sources' → 'id' */
    hashTail() { try { return decodeURIComponent((location.hash || '').slice(1)).split('/')[1] || ''; } catch (e) { return ''; } },
    hp(k) { const h = SC.hash(); return h.startsWith(k + '-') ? h.slice(k.length + 1).replace(/-/g, ' ') : null; },
    card(l) {
      const disp = SC.spec(l, 'display'), w = SC.spec(l, 'weight'), b = SC.spec(l, 'battery');
      const inch = parseFloat(disp) || 0, kg = parseFloat(w) || 0, wh = parseFloat(b) || 0;
      return { id: l.id, n: String(l.idx + 1).padStart(2, '0'), name: l.name, model: l.model, brand: l.brand, year: l.year, use: (l.use || []).join(' · '), uses: l.use || [],
        size: Math.floor(inch), inch: inch ? inch + '"' : '—', kg, kgLabel: kg ? kg + ' kg' : '—', wh: b ? b.replace(/\s*Wh/, '') + ' Wh' : '—', whN: wh,
        cpu: SC.short(SC.spec(l, 'processor'), 26) || '—', isNew: l.year >= 2026, cad: l.tier === 'A', repl: (l.replace || []).map((r) => typeof r === 'string' ? r : r.t),
        href: SC.link(l.id), img: SC.tile(l.id, 0), img2: SC.tile(l.id, 1), official: SC.official(l.id), draw: SC.draw(l.id, 'explode'), hover: SC.hover(SC.draw(l.id, 'explode')), open: SC.draw(l.id, 'open'),
        swatches: (l.finishes || []).filter((f) => f.c && f.name !== 'Not published').map((f) => ({ c: f.c, name: f.name })) };
    },
    qs(k) { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } },
    spec(l, k) { const r = (l.key || []).find((x) => x.k.toLowerCase().startsWith(k)); return r ? r.v : ''; },
    short(v, n) { v = String(v || '').replace(/\s*\(.*?\)\s*/g, ' ').trim(); if (v.length > n && v.includes(' / ')) v = v.split(' / ')[0].trim(); if (v.length <= n) return v; const c = v.slice(0, n); return c.slice(0, c.lastIndexOf(' ') > 4 ? c.lastIndexOf(' ') : n); },
  };
  window.SC = SC;

  /* ---- shared header: hover language, search field, liked badge (approved option 2) ---- */
  (function () {
    const css = `.hnav{display:flex;gap:8px;font:500 12px/1 'IBM Plex Mono',monospace;letter-spacing:.04em}
.hnav a{padding:6px 10px;text-decoration:none;color:#111111;background:linear-gradient(#2D6BFF,#2D6BFF) no-repeat left bottom/100% 0;transition:background-size 120ms ease-in,color 120ms ease-in}
.hnav a.cur{background-color:#111111;color:#FFFFFF}
.hnav a:hover,.hnav a:focus-visible{background-size:100% 100%;color:#FFFFFF;transition:background-size 180ms ease-out,color 180ms ease-out}
.hright{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex:1 1 0}
.hi{width:32px;height:32px;display:flex;align-items:center;justify-content:center;position:relative;border:0;padding:0;background:transparent;cursor:pointer;text-decoration:none;transition:background-color 120ms ease-in}
.hi svg{transition:stroke 120ms,fill 120ms}
.hi:hover,.hi:focus-visible{background:#EAF0FF;transition:background-color 180ms ease-out}
.hi:hover svg,.hi:focus-visible svg{stroke:#2D6BFF}
.hi.cur{background:#111111}.hi.cur svg{stroke:#FFFFFF}
.hi.on{background:#2D6BFF}.hi.on svg{stroke:#FFFFFF}
.hb{position:absolute;top:0;right:0;min-width:14px;height:14px;padding:0 3px;box-sizing:border-box;background:#2D6BFF;color:#FFFFFF;font:500 9px/14px 'IBM Plex Mono',monospace;text-align:center}
.hb[hidden]{display:none}
.hs{display:flex;align-items:center;gap:10px;height:32px;width:min(300px,40vw);box-sizing:border-box;border-bottom:2px solid #2D6BFF;padding:0 4px;margin:0}
.hs[hidden]{display:none}
.hs input{flex:1 1 auto;min-width:0;border:0;outline:0;background:transparent;padding:0;font:500 12px 'IBM Plex Mono',monospace;letter-spacing:.04em;color:#111111;text-transform:uppercase}
.hs input:focus,.hs input:focus-visible{outline:0!important}
.hs input::placeholder{color:#A3A3A3;font-weight:400}
.hs input::-webkit-search-cancel-button{display:none}
.hs-k{font:400 11px 'IBM Plex Mono',monospace;letter-spacing:.04em;color:#5C5C5C}`;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const q = (s) => document.querySelector(s);
    const badge = () => {
      const b = q('[data-hbadge]'), a = q('[data-hliked]'); if (!b) return false;
      const n = SC.liked().length; b.hidden = n === 0; b.textContent = n > 9 ? '9+' : String(n);
      if (a) a.setAttribute('aria-label', 'Liked laptops (' + n + ')');
      return true;
    };
    const open = (on) => {
      const f = q('[data-hs-form]'), btn = q('[data-hs-btn]'), inp = q('[data-hs-input]'); if (!f) return;
      f.hidden = !on; btn.classList.toggle('on', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) { inp.focus(); SC.data().then((L) => { inp.placeholder = 'SEARCH ' + L.length + ' LAPTOPS'; }); } else inp.value = '';
    };
    const go = (raw) => {
      const v = (raw || '').trim().toLowerCase(); if (!v) { location.href = 'laptops.html'; return; }
      SC.data().then((L) => {
        const nm = (l) => (l.name.toLowerCase().startsWith(l.brand.toLowerCase()) ? l.name : l.brand + ' ' + l.name).toLowerCase();
        const m = L.find((l) => l.name.toLowerCase() === v || nm(l) === v) || L.find((l) => nm(l).includes(v)) || L.find((l) => v.split(/\s+/).every((w) => nm(l).includes(w)));
        location.href = m ? SC.link(m.id) : 'laptops.html#q-' + v.replace(/[^a-z0-9]+/g, '-');
      });
    };
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hs-btn]');
      if (btn) { const f = q('[data-hs-form]'); if (f && !f.hidden && q('[data-hs-input]').value.trim()) go(q('[data-hs-input]').value); else open(!!f && f.hidden); return; }
      const f = q('[data-hs-form]'); if (f && !f.hidden && !e.target.closest('[data-hs-form]')) open(false);
    });
    document.addEventListener('submit', (e) => { if (e.target.matches('[data-hs-form]')) { e.preventDefault(); go(q('[data-hs-input]').value); } });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q('[data-hs-form]') && !q('[data-hs-form]').hidden) open(false); });
    window.addEventListener('sc-liked', badge);
    let tries = 0; (function wait() { if (!badge() && tries++ < 200) setTimeout(wait, 50); })();
  })();
})();

/* ---- phone header (under 600 px): menu drawer from the left, centred logo, search panel from the top ---- */
(function () {
  const SC = window.SC, phone = () => window.SC_TOUCH && SC_TOUCH();
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const svg = (d) => '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#111111" stroke-width="1.5" aria-hidden="true"><path d="' + d + '"/></svg>';
  const I = { menu: svg('M2 5.5h16M2 10h16M2 14.5h16'), close: svg('M4.5 4.5l11 11M15.5 4.5l-11 11'), back: svg('M12.5 4l-6 6 6 6'), go: svg('M8 5l5 5-5 5') };
  const page = (window.SC && SC.lap()) ? 'laptop.html' : (location.pathname.split('/').pop() || 'index.html');   /* laptop pages live at laptop/<id>/ */
  const cur = (f) => (page === f ? ' aria-current="page"' : '');
  const slug = (b) => encodeURIComponent(b.toLowerCase().replace(/[^a-z0-9]+/g, '-'));   /* same format as the brand page's own links (#asus)*/
  const full = (l) => (l.name.toLowerCase().startsWith(l.brand.toLowerCase()) ? l.name : l.brand + ' ' + l.name);
  let dr, sp, inp, body, clr, L = [];

  function build() {
    if (!document.querySelector('header > div')) return false; if (document.querySelector('.mh-menu')) return true;
    /* the button lives on <body>, pinned over the header's left edge: the header is re-rendered by its template, which would drop anything added inside it */
    const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'mh-menu'; mb.setAttribute('aria-label', 'Open menu'); mb.innerHTML = I.menu; document.body.appendChild(mb);
    dr = document.createElement('div'); dr.className = 'mh-drawer'; dr.hidden = true;
    dr.innerHTML = '<div class="mh-scrim" data-mh-close></div><nav class="mh-panel" aria-label="Menu"><div class="mh-top"><button type="button" class="mh-ib" data-mh-close aria-label="Close menu">' + I.close + '</button></div>'
      + '<a class="mh-big" href="laptops.html"' + cur('laptops.html') + '><span>Laptops</span><span class="mh-n" data-mh-nl></span></a>'
      + '<a class="mh-big" href="brands.html"' + cur('brands.html') + '><span>Brands</span><span class="mh-n" data-mh-nb></span></a>'
      + '<a class="mh-big" href="about.html"' + cur('about.html') + '><span>About</span><span class="mh-n"></span></a>'
      + '<div class="mh-sub"><a href="liked.html"' + cur('liked.html') + '>Liked <span data-mh-liked></span></a><a href="about.html#sources">Where the data comes from</a><a href="about.html#report">Report a mistake</a></div></nav>';
    document.body.appendChild(dr);
    sp = document.createElement('div'); sp.className = 'mh-search'; sp.hidden = true; sp.setAttribute('role', 'dialog'); sp.setAttribute('aria-label', 'Search');
    sp.innerHTML = '<form class="mh-bar" data-mh-form><button type="button" class="mh-ib" data-mh-sclose aria-label="Close search">' + I.back + '</button>'
      + '<input type="search" data-mh-q placeholder="Search laptops and brands" enterkeyhint="search" autocomplete="off" aria-label="Search laptops and brands">'
      + '<button type="button" class="mh-ib" data-mh-clear aria-label="Clear search" hidden>' + I.close + '</button></form><div class="mh-body" data-mh-body></div>';
    document.body.appendChild(sp);
    inp = sp.querySelector('[data-mh-q]'); body = sp.querySelector('[data-mh-body]'); clr = sp.querySelector('[data-mh-clear]');
    inp.addEventListener('input', () => { clr.hidden = !inp.value; draw(); });
    clr.addEventListener('click', () => { inp.value = ''; clr.hidden = true; draw(); inp.focus(); });
    sp.querySelector('[data-mh-form]').addEventListener('submit', (e) => { e.preventDefault(); submit(); });
    SC.data().then((d) => { L = d; dr.querySelector('[data-mh-nl]').textContent = d.length; dr.querySelector('[data-mh-nb]').textContent = new Set(d.map((l) => l.brand)).size; inp.placeholder = 'Search ' + d.length + ' laptops and brands'; if (!sp.hidden) draw(); });
    return true;
  }
  const liked = () => { const n = SC.liked().length; if (dr) dr.querySelector('[data-mh-liked]').textContent = n ? '(' + n + ')' : ''; };
  const show = (el, on) => { if (on) { el.hidden = false; document.documentElement.classList.add('mh-lock'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open'))); }
    else { el.classList.remove('open'); setTimeout(() => { el.hidden = true; if (dr.hidden && sp.hidden) document.documentElement.classList.remove('mh-lock'); }, 260); } };
  const openMenu = (on) => { liked(); show(dr, on); };
  const openSearch = (on) => { show(sp, on); if (on) { inp.value = ''; clr.hidden = true; draw(); setTimeout(() => inp.focus(), 60); } else inp.blur(); };

  /* matching: every typed word must appear in "Brand Name" */
  const words = (v) => v.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (l, w) => { const t = (full(l) + ' ' + (l.use || []).join(' ')).toLowerCase(); return w.every((x) => t.includes(x)); };
  const mark = (t, w) => { let h = esc(t); w.forEach((x) => { const i = h.toLowerCase().indexOf(esc(x).toLowerCase()); if (i >= 0) h = h.slice(0, i) + '<mark>' + h.slice(i, i + esc(x).length) + '</mark>' + h.slice(i + esc(x).length); }); return h; };
  const row = (l, w) => '<a class="mh-row" href="' + SC.link(l.id) + '" data-mh-term="' + esc(full(l)) + '"><span class="mh-img"><img src="' + esc(SC.tile(l.id, 0)) + '" alt="" loading="lazy"></span><span class="mh-t"><b>' + (w ? mark(full(l), w) : esc(full(l))) + '</b><small>' + esc([l.brand].concat((l.use || []).slice(0, 2)).join(' · ')) + '</small></span>' + I.go + '</a>';
  const recent = () => store.get('sciteka-recent', []);
  const remember = (t) => { t = String(t || '').trim(); if (!t) return; store.set('sciteka-recent', [t].concat(recent().filter((x) => x.toLowerCase() !== t.toLowerCase())).slice(0, 6)); };

  function draw() {
    if (!body) return; const v = inp.value.trim(), w = words(v);
    if (!w.length) {
      const brands = [...new Set(L.map((l) => l.brand))].sort(), uses = ['Student', 'Creator', 'Gaming', 'Business', 'Office'], rec = recent();
      const fresh = L.filter((l) => l.year >= 2026).slice(0, 4);
      body.innerHTML = (rec.length ? '<div class="mh-h"><span>Recent searches</span><button type="button" class="mh-link" data-mh-clrrec>Clear</button></div><div class="mh-chips">' + rec.map((t) => '<button type="button" class="mh-chip" data-mh-fill="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>' : '')
        + '<div class="mh-h"><span>Brands</span></div><div class="mh-chips">' + brands.map((b) => '<a class="mh-chip" href="brands.html#' + slug(b) + '">' + esc(b) + '<i>' + L.filter((l) => l.brand === b).length + '</i></a>').join('') + '</div>'
        + '<div class="mh-h"><span>By use</span></div><div class="mh-chips">' + uses.map((u) => '<a class="mh-chip" href="laptops.html#use-' + u.toLowerCase() + '">' + u + '<i>' + L.filter((l) => (l.use || []).includes(u)).length + '</i></a>').join('') + '</div>'
        + (fresh.length ? '<div class="mh-h"><span>New this year</span></div>' + fresh.map((l) => row(l)).join('') : '');
      return;
    }
    const bm = [...new Set(L.map((l) => l.brand))].filter((b) => w.every((x) => b.toLowerCase().includes(x)));
    const lm = L.filter((l) => hit(l, w));
    if (!bm.length && !lm.length) { body.innerHTML = '<p class="mh-none">No laptops match “' + esc(v) + '”.</p><div class="mh-h"><span>Try a brand</span></div><div class="mh-chips">' + [...new Set(L.map((l) => l.brand))].sort().map((b) => '<a class="mh-chip" href="brands.html#' + slug(b) + '">' + esc(b) + '</a>').join('') + '</div>'; return; }
    body.innerHTML = bm.map((b) => '<a class="mh-brand" href="brands.html#' + slug(b) + '" data-mh-term="' + esc(b) + '"><span>' + mark(b, w) + '</span><small>' + L.filter((l) => l.brand === b).length + ' laptops</small>' + I.go + '</a>').join('')
      + (lm.length ? '<div class="mh-h"><span>' + lm.length + ' laptop' + (lm.length === 1 ? '' : 's') + '</span></div>' + lm.slice(0, 8).map((l) => row(l, w)).join('') : '')
      + (lm.length > 8 ? '<a class="mh-all" href="laptops.html#q-' + encodeURIComponent(v.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '" data-mh-term="' + esc(v) + '"><span>See all ' + lm.length + ' results</span>' + I.go + '</a>' : '');
  }
  function submit() {
    const v = inp.value.trim(); if (!v) return; remember(v); const w = words(v), lm = L.filter((l) => hit(l, w));
    location.href = lm.length === 1 ? SC.link(lm[0].id) : 'laptops.html#q-' + encodeURIComponent(v.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }

  /* phones: the header search button opens the panel (capture phase, so the desktop inline field never opens) */
  document.addEventListener('click', (e) => {
    if (!phone()) return; if (!build()) return;
    const t = e.target;
    if (t.closest('[data-hs-btn]')) { e.preventDefault(); e.stopPropagation(); openSearch(true); return; }
    if (t.closest('.mh-menu')) { e.preventDefault(); openMenu(true); return; }
    if (t.closest('[data-mh-close]')) { openMenu(false); return; }
    if (t.closest('[data-mh-sclose]')) { openSearch(false); return; }
    if (t.closest('[data-mh-clrrec]')) { store.set('sciteka-recent', []); draw(); return; }
    const f = t.closest('[data-mh-fill]'); if (f) { inp.value = f.getAttribute('data-mh-fill'); clr.hidden = false; draw(); inp.focus(); return; }
    const r = t.closest('[data-mh-term]'); if (r) remember(r.getAttribute('data-mh-term'));
    const a = t.closest('.mh-drawer a, .mh-search a'); if (a && a.getAttribute('href').split('#')[0] === page) { openMenu(false); openSearch(false); }   /* same page link: close the panel so the jump is visible */
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dr) { if (!sp.hidden) openSearch(false); else if (!dr.hidden) openMenu(false); } });
  window.addEventListener('sc-liked', liked);
  let tries = 0; (function wait() { if (!build() && tries++ < 200) setTimeout(wait, 50); })();
})();

/* ---- phone pagers: a sideways-scrolling strip (.m-pager) moves the dots (.m-dots) next to it ---- */
(function () {
  document.addEventListener('scroll', (e) => {
    const el = e.target; if (!el || !el.classList || !el.classList.contains('m-pager')) return;
    const d = el.parentElement && el.parentElement.querySelector('.m-dots'); if (!d) return;
    const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth)); if (d.getAttribute('data-i') !== String(i)) d.setAttribute('data-i', String(i));
  }, true);
})();

/* ---- phone strips with a mouse: click+drag scrolls them like a finger (touch keeps native scrolling); a drag never counts as a click ---- */
(function () {
  let ds = null;
  const phone = () => window.SC_TOUCH && SC_TOUCH();
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !phone()) return;
    const el = e.target.closest && e.target.closest('.m-pager, .mh-chips, .m-hscroll'); if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    ds = { el, x: e.clientX, sl: el.scrollLeft, moved: false }; el.style.scrollSnapType = 'none'; el.style.scrollBehavior = 'auto';
  }, true);
  document.addEventListener('pointermove', (e) => { if (!ds) return; const dx = e.clientX - ds.x; if (Math.abs(dx) > 5) ds.moved = true; if (ds.moved) { ds.el.scrollLeft = ds.sl - dx; e.preventDefault(); } }, true);
  document.addEventListener('pointerup', (e) => {
    if (!ds) return; const { el, moved } = ds, dx = e.clientX - ds.x; ds = null;
    if (el.classList.contains('m-pager')) { const w = el.clientWidth, from = Math.round((el.scrollLeft + dx) / w); const to = Math.abs(dx) > 30 ? from + (dx < 0 ? 1 : -1) : from; el.scrollTo({ left: Math.max(0, to) * w, behavior: 'smooth' }); setTimeout(() => { el.style.scrollSnapType = ''; }, 450); }
    else el.style.scrollSnapType = '';
    if (moved) { const kill = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; document.addEventListener('click', kill, true); setTimeout(() => document.removeEventListener('click', kill, true), 60); }
  }, true);
  document.addEventListener('dragstart', (e) => { if (phone() && e.target.closest && e.target.closest('.m-pager, .mh-chips, .m-hscroll')) e.preventDefault(); }, true);
})();

/* ---- phone laptop cards: the picture box swipes through the laptop's images (photos, then its open and exploded drawings); no dots; a tap opens the laptop ---- */
(function () {
  const phone = () => window.SC_TOUCH && SC_TOUCH();
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function decorate(pc) {
    if (pc.classList.contains('pc-own')) return;   /* the card's page draws its own strip in its template (laptop page) */
    const box = pc.querySelector('.pc-img'), a = pc.querySelector('a.pc-link'); if (!box || !a || box.querySelector('.pc-pics')) return;
    const href = a.getAttribute('href') || '', id = SC.linkId(href); if (!id) return;
    const first = pc.querySelector('.hc-main img'), S = window.SC;
    const srcs = [...new Set([first && first.getAttribute('src'), S.tile(id, 1), S.tile(id, 2), S.draw(id, 'open'), S.draw(id, 'explode')].filter(Boolean))];
    const el = document.createElement('div'); el.className = 'pc-pics m-pager';
    /* only the first two pictures load up front; the rest load one step ahead of the swipe (saves ~60% of the page weight) */
    el.innerHTML = srcs.map((s, i) => '<a class="pc-pic" href="' + esc(href) + '" tabindex="-1" aria-hidden="true"><img ' + (i < 2 ? 'src' : 'data-src') + '="' + esc(s) + '" alt="" loading="lazy" draggable="false"></a>').join('');
    el.querySelectorAll('img').forEach((im, i) => { if (i) im.addEventListener('error', () => im.parentElement.remove()); });   /* a missing image just drops out */
    el.addEventListener('scroll', () => {
      const ahead = Math.round(el.scrollLeft / (el.clientWidth || 1)) + 2;
      el.querySelectorAll('img[data-src]').forEach((im, i, all) => { if ([...el.querySelectorAll('img')].indexOf(im) <= ahead) { im.src = im.dataset.src; im.removeAttribute('data-src'); } });
    }, { passive: true });
    box.appendChild(el);
  }
  let t = 0;
  const run = () => { t = 0; if (!phone() || !window.SC) return; document.querySelectorAll('.pc').forEach(decorate); };
  const later = () => { if (!t) t = setTimeout(run, 120); };
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', later); later();
})();

/* ---- phone Laptops bar: hide on scroll down, show on scroll up (never while searching, sorting or filtering) ---- */
(function () {
  let last = window.scrollY, ticking = false;
  const HEAD = 53;
  function update() {
    ticking = false;
    const y = window.scrollY, dy = y - last; last = y;
    const root = document.documentElement, bar = document.querySelector('.m-lbar'), pin = document.querySelector('.m-lbar-pin');
    if (!bar || !pin || !(window.SC_TOUCH && SC_TOUCH())) { root.classList.remove('lbar-hide'); return; }
    const stuck = pin.getBoundingClientRect().top < HEAD + 1;
    const sheet = document.querySelector('.m-sheet'), drawer = document.querySelector('aside[aria-label="Filter laptops"]');
    const busy = bar.dataset.search === 'on' || (sheet && sheet.dataset.open === 'true') || (drawer && /translateX\(0/.test(drawer.getAttribute('style') || ''));
    if (!stuck || busy || dy < -3) root.classList.remove('lbar-hide');
    else if (dy > 3) root.classList.add('lbar-hide');
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
})();

/* ---- phone About tabs: a tapped tab slides to the start of the sideways bar ---- */
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('nav[aria-label="On this page"] a'); if (!a || !(window.SC_TOUCH && SC_TOUCH())) return;
  const nav = a.parentElement; nav.scrollTo({ left: Math.max(0, a.offsetLeft - 4), behavior: 'smooth' });   /* tapped tab moves to the start (matches the snap points) */
}, true);

/* ---- phones: no hover states at all. A finger (or a mouse acting as one) only changes things by tapping.
   Every stylesheet rule that mentions :hover loses those selectors; rules that also list other selectors (e.g. :focus-visible) keep them. ---- */
(function () {
  const phone = () => window.SC_TOUCH && SC_TOUCH();
  function strip(rules) {
    for (let i = rules.length - 1; i >= 0; i--) {
      const r = rules[i];
      if (r.cssRules && !r.selectorText) { strip(r.cssRules); continue; }          // @media, @supports …
      const sel = r.selectorText; if (!sel || sel.indexOf(':hover') < 0) continue;
      const keep = sel.split(/,(?![^(]*\))/).filter((x) => x.indexOf(':hover') < 0);
      try { if (keep.length) r.selectorText = keep.join(','); else r.parentStyleSheet ? (r.parentRule ? r.parentRule.deleteRule(i) : r.parentStyleSheet.deleteRule(i)) : 0; } catch (e) {}
    }
  }
  let t = 0;
  function run() { t = 0; if (!phone()) return; for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules; } catch (e) { continue; } if (rs) strip(rs); } }
  const later = () => { if (!t) t = setTimeout(run, 60); };
  new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes].some((n) => n.nodeName === 'STYLE' || n.nodeName === 'LINK' || (n.querySelector && n.querySelector('style,link'))))) later(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', later); later();
})();

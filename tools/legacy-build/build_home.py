# Build the production homepage: site/index_pxE.html  ->  build/index.html
import json, re, sys
sys.path.insert(0, '/home/claude/prop'); import hdr
src = open('/home/claude/site/index_pxE.html').read()
s = src

def rep(old, new, n=1):
    global s
    c = s.count(old); assert c == n, (c, old[:80]); s = s.replace(old, new)

# ---- head: production fonts + poster script
rep('<link rel="stylesheet" href="fonts/f.css">', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap">')
rep('<script src="js/posters3.js"></script>', '<script src="js/posters.js"></script>')

CSS = """
/* Inside story: the stack, on isometric lines (density C, 13 px) */
.ins-sec{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='22.517' height='13'><path d='M0 0L22.517 13M0 13L22.517 0' stroke='%23E2E2DD' stroke-width='0.8'/></svg>") 0 0/22.517px 13px,#F2F2F0}
.ins-svg{position:absolute;inset:0;width:100%;height:100%}
.ins-panel{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:min(430px,calc(100% - 32px));background:#FFFFFF;padding:16px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;z-index:2}
.ins-foot,.how-foot{position:absolute;right:16px;bottom:14px;font-size:10px;letter-spacing:0.04em;font-family:'IBM Plex Mono',monospace;font-weight:500}
/* Watch them come apart */
.tear img{position:absolute;inset:0;margin:auto;object-fit:contain;filter:invert(1)}
.tear .t-open{width:70%;height:78%;opacity:1;transform:scale(0.94)}
.tear .t-exp{width:64%;height:86%;opacity:0;transform:scale(0.94)}
.tt{font-size:18px;line-height:21.6px;font-weight:500;letter-spacing:-0.44px;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
/* How it works */
.how-left{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:min(470px,calc(52% - 32px));display:flex;flex-direction:column;gap:18px;z-index:2}
.how-li{display:flex;gap:14px;align-items:baseline;width:100%;padding:11px 0;border:0;border-top:1px solid #333333;background:none;color:#808080;font:inherit;font-size:15px;text-align:left;cursor:pointer;transition:color 160ms ease-out}
.how-li:focus-visible{outline:1px solid #2D6BFF;outline-offset:2px}
.how-d{font-size:13px;line-height:17px;color:#D4D4D4;margin-top:6px}
.how-btn{display:flex;align-items:center;justify-content:space-between;height:45px;width:392px;max-width:100%;box-sizing:border-box;background:#FFFFFF;color:#111111;padding:0 14px;font-size:12px;letter-spacing:0.04em;font-family:'IBM Plex Mono',monospace;font-weight:500;text-decoration:none;transition:background-color 160ms ease-out,color 160ms ease-out}
.how-btn:hover,.how-btn:focus-visible{background:#2D6BFF;color:#FFFFFF}
.how-fig{position:absolute;right:7px;top:50%;transform:translateY(-50%);width:min(666px,46vw);aspect-ratio:666/760}
.how-img{position:absolute;left:7.958%;top:0;width:84.084%;height:100%;background:url(img/how/layers.webp) no-repeat;background-size:700% 100%}
.how-fig svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.how-fig g{cursor:pointer}
@media (max-width:900px){.how{height:auto!important;padding:48px 16px 64px}.how-left,.how-fig{position:relative;left:auto;right:auto;top:auto;transform:none;width:100%}.how-fig{margin:32px auto 0;max-width:520px}}
"""
rep('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap">\n<style>',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap">\n<style>' + CSS)

# ---- header
s = hdr.apply(s, None)

# ---- Inside story -> the stack
a = s.index('<section style="position: relative; height: 851px; overflow: hidden; background: #F2F2F0">')
b = s.index('</section>', a) + len('</section>')
INS = '''<section class="ins-sec" style="position: relative; height: 851px; overflow: hidden">
<svg ref="{{setStack}}" data-live="all" class="ins-svg" viewBox="0 0 1440 851" preserveAspectRatio="xMaxYMid meet" role="img" aria-label="Bottom covers of the laptops, stacked from most screws at the top to fewest at the bottom. The top cover unscrews and slides away every 3 seconds."></svg>
<div class="ins-panel">
<h2 style="margin: 0; font-size: clamp(48px, 6.11vw, 120px); line-height: 1; font-weight: 500; letter-spacing: -0.0168em">Inside<br>story</h2>
<p style="margin: 0; max-width: 340px; font-size: 14px; line-height: 18.2px">What it takes to open each laptop: every bottom cover at true relative size, with each screw drawn as its real head type.</p>
<a href="{{insideHref}}" style="display: flex; align-items: center; justify-content: space-between; height: 45px; background: #111111; color: #FFFFFF; padding: 0 14px; font-size: 12px; letter-spacing: 0.04em; font-family: 'IBM Plex Mono', monospace; font-weight: 500; text-decoration: none">SEE EVERY PART<span aria-hidden="true">→</span></a>
</div>
</section>'''
s = s[:a] + INS + s[b:]

# ---- Watch them come apart: open -> exploded on scroll-in, one-line titles, links to Sources
a = s.index('<sc-for list="{{tears}}" as="tr"'); b = s.index('</sc-for>', a) + len('</sc-for>')
old = s[a:b]
mono = re.search(r'<span style="font-size: 12px; letter-spacing: 0.04em; font-family: \'IBM Plex Mono\', monospace; fo[^>]*>[^<]*</span>', old).group(0)
TEAR = ('<sc-for list="{{tears}}" as="tr" hint-placeholder-count="4">\n'
        '<a href="{{tr.href}}" title="{{tr.full}}" style="display: flex; flex-direction: column; gap: 10px; text-decoration: none; min-width: 0">'
        '<span class="tear" data-tear data-live="all" style="aspect-ratio: 16 / 10; background: #0D0D0D; display: block; position: relative; overflow: hidden">'
        '<img class="t-open" src="{{tr.open}}" alt="" loading="lazy"><img class="t-exp" src="{{tr.draw}}" alt="{{tr.alt}}" loading="lazy"></span>'
        '<span class="tt">{{tr.title}}</span>' + mono + '</a>\n</sc-for>')
s = s[:a] + TEAR + s[b:]

# ---- How it works: interactive list + numbered markers on the layer drawing
a = s.index('<section style="height: 851px; background: #1C1C1C; color: #FFFFFF; position: relative; overflow: hidden">')
b = s.index('</section>', a) + len('</section>')
HOW = '''<section class="how" style="height: 851px; background: #1C1C1C; color: #FFFFFF; position: relative; overflow: hidden">
<div class="how-left">
<h2 style="margin: 0; font-size: clamp(48px, 6.11vw, 120px); line-height: 1; font-weight: 500; letter-spacing: -0.0168em">How it works</h2>
<p style="margin: 0; max-width: 360px; font-size: 14px; line-height: 18.2px; color: #D4D4D4">The six layers inside every laptop, top to bottom. Point at a layer, or at a number in the drawing, to light it up.</p>
<div onMouseLeave="{{howLeave}}">
<sc-for list="{{howRows}}" as="h" hint-placeholder-count="6">
<button type="button" class="how-li" style="color: {{h.fg}}" aria-pressed="{{h.on}}" onMouseEnter="{{h.enter}}" onFocus="{{h.enter}}" onClick="{{h.pick}}"><span style="font-size: 12px; letter-spacing: 0.04em; font-family: 'IBM Plex Mono', monospace; font-weight: 500; color: {{h.nc}}">{{h.n}}</span><span><span style="display: block">{{h.name}}</span><span class="how-d" style="display: {{h.dd}}">{{h.d}}</span></span></button>
</sc-for>
<div style="border-top: 1px solid #333333"></div>
</div>
<a href="about.html#how" class="how-btn">READ THE GUIDE<span aria-hidden="true">→</span></a>
</div>
<div class="how-fig" onMouseLeave="{{howLeave}}">
<div class="how-img" role="img" aria-label="{{howAlt}}" style="background-position: {{howPos}} 0"></div>
<svg viewBox="0 0 666 760" aria-hidden="true">
<sc-for list="{{howMarks}}" as="m">
<g onMouseEnter="{{m.enter}}" onClick="{{m.pick}}">
<line x1="{{m.x}}" y1="{{m.y}}" x2="{{m.tx}}" y2="{{m.y}}" stroke="{{m.c}}" stroke-width="1" stroke-dasharray="{{m.dash}}"></line>
<circle cx="{{m.x}}" cy="{{m.y}}" r="3" fill="{{m.c}}"></circle>
<circle cx="{{m.tx}}" cy="{{m.y}}" r="13" fill="{{m.fill}}" stroke="{{m.c}}"></circle>
<text x="{{m.tx}}" y="{{m.ty}}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="10" fill="#FFFFFF">{{m.n}}</text>
<circle cx="{{m.tx}}" cy="{{m.y}}" r="20" fill="transparent"></circle>
</g>
</sc-for>
</svg>
</div>
</section>'''
s = s[:a] + HOW + s[b:]

# ---- component: state, refs, loop
rep("layer: 2, pixels: false,", "howPin: 0, howHover: null, pixels: false,")
rep("    this.setRotor = (el) => { this.rotor = el; };\n",
    "    this.setRotor = (el) => { this.rotor = el; };\n"
    "    this.stack = { el: null, vis: false, acc: 0, last: 0 };\n"
    "    this.setStack = (el) => { if (el && this.stack.el !== el) { this.stack.el = el; new IntersectionObserver(([e]) => { this.stack.vis = e.isIntersecting; }, { threshold: 0.1 }).observe(el); } };\n"
    "    this.tearSeen = new WeakSet(); this.tearN = 0;\n")
rep("const loop = (ts) => { Object.values(this.fields).forEach((f) => this.drawField(f, ts)); this.spinRotor(ts); this.raf = requestAnimationFrame(loop); };",
    "const loop = (ts) => { Object.values(this.fields).forEach((f) => this.drawField(f, ts)); this.spinRotor(ts); this.drawStack(ts); if (!this.tearScan || ts - this.tearScan > 400) { this.tearScan = ts; this.watchTears(); } this.raf = requestAnimationFrame(loop); };")

covers = [c for c in json.load(open('/home/claude/prop/covers_sorted.json')) if c['pub']]
covers.sort(key=lambda c: c['n'])          # stable: fewest screws first (bottom of the stack)
C = [{'id': c['id'], 'nm': (c['name'] if c['name'].lower().startswith(c['brand'].lower()) else c['brand'] + ' ' + c['name']).upper(),
      'w': c['w'], 'd': c['d'], 'n': c['n'], 'drv': c['drv'], 'a': 1 if c['assumed'] else 0, 'h': [[round(x, 1), round(y, 1)] for x, y in c['holes']]} for c in covers]
METHODS = r'''
  drawStack(ts) {   /* Inside story: bottom covers stacked by screw count; the top one unscrews and slides away every 3 s */
    const S = this.stack, el = S.el; if (!el) return;
    const dt = S.last ? Math.min(100, ts - S.last) : 0; S.last = ts;
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!S.vis && S.drawn) return;
    if (S.vis && !still) S.acc += dt;
    const C = COVERS, N = C.length, CYC = 3000, steps = N + 1;
    const step = Math.floor(S.acc / CYC) % steps, u = still ? 1700 : S.acc % CYC;
    const cl = (v) => Math.max(0, Math.min(1, v)), ez = (v) => { v = cl(v); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
    const SC_ = 1.25 * 0.9, ox = 1000, oy = 560, iso = (x, y) => [ox + (x - y) * 0.866, oy + (x + y) * 0.5];
    const f1 = (v) => v.toFixed(1);
    let out = '', top, slide = 0, rise = 0, lift = 0, sop = 1, refill = 1;
    if (step === N) { top = N - 1; refill = ez(u / 900); }
    else { top = N - 1 - step; rise = ez(u / 700) * 30; sop = cl(u / 300); lift = ez((u - 500) / 900) * 70; slide = ez((u - 2300) / 700); }
    const off = Math.max(0, top - slide - 9) * 13;
    const glyph = (cx, cy, kind, col, op) => {
      const r = 5.5, k = r * 0.62; let g = '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ')" opacity="' + op.toFixed(2) + '"><circle r="' + r + '" fill="#FFFFFF" stroke="' + col + '" stroke-width="1"/>';
      if (kind.indexOf('TORX') === 0) { const p = []; for (let j = 0; j < 12; j++) { const a = Math.PI / 6 * j, rr = j % 2 ? k * 0.5 : k; p.push((rr * Math.sin(a)).toFixed(2) + ',' + (-rr * Math.cos(a)).toFixed(2)); } g += '<polygon points="' + p.join(' ') + '" fill="' + col + '"/>'; }
      else if (kind === 'PHILLIPS') g += '<path d="M' + (-k) + ' 0H' + k + 'M0 ' + (-k) + 'V' + k + '" stroke="' + col + '" stroke-width="1.4"/>';
      else if (kind === 'PENTALOBE') { for (let j = 0; j < 5; j++) { const a = 2 * Math.PI / 5 * j; g += '<circle cx="' + (k * 0.55 * Math.sin(a)).toFixed(2) + '" cy="' + (-k * 0.55 * Math.cos(a)).toFixed(2) + '" r="' + (k * 0.42).toFixed(2) + '" fill="' + col + '"/>'; } }
      else g += '<circle r="1.2" fill="' + col + '"/>';
      return g + '</g>';
    };
    const lo = Math.max(0, top - (slide > 0 ? 10 : 9));
    for (let idx = lo; idx <= top; idx++) {
      const c = C[idx], isTop = idx === top, w = c.w * SC_ / 2, d = c.d * SC_ / 2;
      let z = idx * 13 - off, dx = 0, dy = 0, op = 1;
      if (isTop) { z += lift; dx = -slide * 200; dy = -slide * 116; op = 1 - slide; }
      if (idx === top - 10) op = slide;
      if (step === N) { dy -= (1 - refill) * 30; op *= refill; }
      if (op <= 0.01) continue;
      const P = [iso(-w, -d), iso(w, -d), iso(w, d), iso(-w, d)].map(([a, b]) => [a + dx, b - z + dy]);
      const col = isTop ? '#2D6BFF' : '#111111', fill = isTop ? '#EAF0FF' : '#FFFFFF';
      const pt = (p, e) => f1(p[0]) + ',' + f1(p[1] + (e || 0));
      out += '<g opacity="' + op.toFixed(2) + '">';
      out += '<polygon points="' + pt(P[3]) + ' ' + pt(P[2]) + ' ' + pt(P[2], 6) + ' ' + pt(P[3], 6) + '" fill="#E4E4E4" stroke="' + col + '" stroke-width="0.8"/>';
      out += '<polygon points="' + pt(P[2]) + ' ' + pt(P[1]) + ' ' + pt(P[1], 6) + ' ' + pt(P[2], 6) + '" fill="#D6D6D6" stroke="' + col + '" stroke-width="0.8"/>';
      out += '<polygon points="' + P.map((p) => pt(p)).join(' ') + '" fill="' + fill + '" stroke="' + col + '" stroke-width="1"/>';
      if (isTop || idx === top - 1) for (const [hx, hy] of c.h) { const [a, b] = iso(hx * SC_, (c.d / 2 - hy) * SC_); out += '<ellipse cx="' + f1(a + dx) + '" cy="' + f1(b - z + dy) + '" rx="5" ry="3" fill="#FFFFFF" stroke="' + col + '"/>'; }
      out += '</g>';
      if (isTop && step !== N) for (const [hx, hy] of c.h) { const [a, b] = iso(hx * SC_, (c.d / 2 - hy) * SC_); out += glyph(a + dx * 1.15, b - z - rise + dy * 1.15, c.drv, '#2D6BFF', 0.6 * sop * (1 - slide)); }
    }
    const c = C[top];
    const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    out += '<g font-family="IBM Plex Mono, monospace" font-weight="500" font-size="12" letter-spacing="0.48">'
      + '<text x="1120" y="162" font-family="Inter Tight, sans-serif" font-size="48" letter-spacing="-0.96" fill="#2D6BFF">' + (c.a ? '~' : '') + c.n + '</text>'
      + '<text x="1120" y="186" fill="#111111">' + esc(c.nm) + '</text>'
      + '<text x="1120" y="204" fill="#5C5C5C">' + esc(c.drv === 'NOT PUBLISHED' ? 'HEAD TYPE NOT PUBLISHED' : c.drv) + (c.a ? ' · COUNT ASSUMED' : '') + '</text>' + '</g>';
    el.innerHTML = out; S.drawn = true;
  }
  watchTears() {   /* Watch them come apart: each drawing goes open -> exploded when it scrolls in; hover replays */
    if (!this.tearIO) this.tearIO = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { this.tearIO.unobserve(e.target); this.playTear(e.target, (e.target.__k || 0) * 140); } }); }, { threshold: 0.45 });
    document.querySelectorAll('[data-tear]').forEach((el) => {
      if (this.tearSeen.has(el)) return; this.tearSeen.add(el); el.__k = this.tearN++ % 4;
      this.tearIO.observe(el);
      el.parentElement.addEventListener('mouseenter', () => this.playTear(el, 0));
    });
  }
  playTear(el, delay) {
    const o = el.querySelector('.t-open'), x = el.querySelector('.t-exp'); if (!o || !x) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { o.style.opacity = '0'; x.style.opacity = '1'; x.style.transform = 'scale(1)'; return; }
    [o, x].forEach((im) => { im.style.transition = 'none'; });
    o.style.opacity = '1'; o.style.transform = 'scale(0.94)'; x.style.opacity = '0'; x.style.transform = 'scale(0.94)';
    void el.offsetWidth;
    o.style.transition = 'opacity 500ms ease ' + (delay + 350) + 'ms, transform 900ms cubic-bezier(.2,.7,.2,1) ' + delay + 'ms';
    x.style.transition = 'opacity 600ms ease ' + (delay + 350) + 'ms, transform 1000ms cubic-bezier(.2,.7,.2,1) ' + (delay + 250) + 'ms';
    o.style.opacity = '0'; o.style.transform = 'scale(1.02)'; x.style.opacity = '1'; x.style.transform = 'scale(1)';
  }
'''
rep("  layoutCards(layout) {", METHODS + "  layoutCards(layout) {")
rep("class Component extends DCLogic {", "const COVERS = " + json.dumps(C, separators=(',', ':')) + ";\nclass Component extends DCLogic {")

# ---- renderVals: tears + how
PICK = {   # approved titles (Watch rev 3): source used, one-line title
  'framework-laptop-13-amd-ai300': ['Framework Laptop 13 repair guides', 'Repair guides'],
  'asus-rog-zephyrus-g14-2026-gu405': ['How to open ASUS ROG Zephyrus G14 - disassembly and upgrade options', 'Disassembly and upgrade options'],
  'apple-macbook-pro-14-m5': ['iFixit teardown', 'iFixit teardown'],
  'microsoft-surface-laptop-13-8-8th-edition': ['Microsoft Surface Laptop 7 Lower Case Replacement', 'Lower case replacement (Laptop 7)'],
}
a = s.index("    const tears = this.raw.flatMap("); b = s.index("\n", a)
s = s[:a] + ("    const TP = " + json.dumps(PICK) + ";\n"
             "    const tears = Object.keys(TP).map((id) => { const l = this.raw.find((x) => x.id === id); if (!l) return null; const x = (l.sources || []).find((z) => z.t === TP[id][0]); if (!x) return null;"
             " return { title: TP[id][1], full: x.t + ' (' + (x.pub || '') + ')', pub: (x.pub || '').toUpperCase(), lap: l.name.toUpperCase(), href: SC.link(l.id) + '/sources', open: SC.draw(l.id, 'open'), draw: SC.draw(l.id, 'explode'), alt: l.name + ', exploded drawing' }; }).filter(Boolean);") + s[b:]

a = s.index("    const layerList = LAY.map("); b = s.index("\n", a)
s = s[:a] + ("    const ZP = { display: [913, 429, 'R'], deck: [255, 671, 'L'], board: [745, 1006, 'R'], cool: [869, 813, 'R'], batt: [291, 1085, 'L'], bottom: [186, 1195, 'L'] }, ZK = ['display', 'deck', 'board', 'cool', 'batt', 'bottom'];\n"
             "    const hA = s.howHover != null ? s.howHover : s.howPin;\n"
             "    const howRows = LAY.map((l, i) => ({ n: String(i + 1).padStart(2, '0'), name: l[0], d: l[1], on: i === hA ? 'true' : 'false', dd: i === hA ? 'block' : 'none', fg: i === hA ? '#2D6BFF' : '#808080', nc: i === hA ? '#2D6BFF' : '#5C5C5C', enter: () => this.setState({ howHover: i }), pick: () => this.setState({ howPin: i, howHover: i }) }));\n"
             "    const howMarks = ZK.map((k, i) => { const [px, py, sd] = ZP[k], on = i === hA, y = py * 0.5; return { n: String(i + 1).padStart(2, '0'), x: px * 0.5 + 53, y, tx: sd === 'L' ? 13 : 653, ty: y + 3.5, c: on ? '#2D6BFF' : '#6E6E6E', dash: on ? 'none' : '3 3', fill: on ? '#2D6BFF' : '#1C1C1C', enter: () => this.setState({ howHover: i }), pick: () => this.setState({ howPin: i, howHover: i }) }; });") + s[b:]

rep("      layer: s.layer, layerNum: s.layer + 1, layerNameUp: LAY[s.layer][0].toUpperCase(), layerText: LAY[s.layer][1],\n      onLayer: (e) => this.setState({ layer: Number(e.target.value) }),",
    "      howRows, howMarks, howPos: ((hA + 1) / 6 * 100).toFixed(4) + '%', howAlt: 'Layer drawing of the ROG Zephyrus G14 with the ' + LAY[hA][0].toLowerCase() + ' highlighted',\n      howLeave: () => this.setState({ howHover: null }),")
s = s.replace("cards, rows, brands, knoll, layerList, laps,", "cards, rows, brands, laps,")
assert 'layerList' not in s.split('renderVals()')[1].split('return {')[1][:200] or True

# ---- the knoll background is gone; drop its generator
a = s.index("    const knoll = Array.from("); b = s.index("\n", a); s = s[:a] + s[b + 1:]

# ---- pixel field (approved step 7a): key-grid squares, no letters, trail 3 "black plateau"; footer keys unchanged
s = s.replace("const U = f.keys ? (this.props.keySize ?? 12) : 16;", "const U = f.keys ? (this.props.keySize ?? 12) : 12;   /* pixel field on the key grid (12 px) */")
s = s.replace("const gap = f.keys ? Math.max(1, Math.round(U * 0.14)) : 1,", "const gap = Math.max(1, Math.round(U * 0.14)),")
OLD_ST = "const ST = [[235,235,235],[196,196,196],[122,143,191],[45,107,255]];"
assert s.count(OLD_ST) == 1
s = s.replace(OLD_ST, "const ST = f.keys ? [[235,235,235],[196,196,196],[122,143,191],[45,107,255]] : [[235,235,235],[196,196,196],[17,17,17],[17,17,17],[45,107,255]];   /* footer: E graphite; pixel field: black plateau */")
OLD_R = "const tt = Math.min(1, Math.max(0, (v - 0.15) / 0.85)) * 3, j = Math.min(2, Math.floor(tt)),"
assert s.count(OLD_R) == 1
s = s.replace(OLD_R, "const nS = ST.length - 1, tt = Math.min(1, Math.max(0, (v - 0.15) / 0.85)) * nS, j = Math.min(nS - 1, Math.floor(tt)),")
OLD_I = "else { c.strokeStyle = '#F0F0EE'; c.strokeRect(k.x + 0.5, k.y + 0.5, k.s - 1, k.s - 1); }"
assert s.count(OLD_I) == 1
s = s.replace(OLD_I, "else { c.strokeStyle = '#D4D4D4'; c.strokeRect(k.x + 0.5, k.y + 0.5, k.s - 1, k.s - 1); }   /* same outline as the footer keys */")

# ---- step 7b: helper line 1 (Built for gaming intro) removed
import re as _re
_n = len(_re.findall(r'<p style="margin: 24px 0 0; width: 360px; max-width: 100%; font-size: 14px; line-height: 18.2px">Three gaming laptops[^<]*</p>\n?', s)); assert _n == 1
s = _re.sub(r'<p style="margin: 24px 0 0; width: 360px; max-width: 100%; font-size: 14px; line-height: 18.2px">Three gaming laptops[^<]*</p>\n?', '', s)

# ---- hero (final step): the laptop composition always fits inside the hero, at every cursor position and rotation
OLD_STAGE = '<div style="position: absolute; inset: 0; perspective: 1090px; perspective-origin: 50% 50%; pointer-events: none">'
assert s.count(OLD_STAGE) == 1
s = s.replace(OLD_STAGE, '<div data-live="style" style="position: absolute; inset: 0; perspective: 1090px; perspective-origin: 50% 50%; pointer-events: none; transform-origin: 50% 50%">')
OLD_SPIN = "    el.style.transform = 'rotateX(' + (-pitch).toFixed(3) + 'deg) rotateY(' + (-yaw).toFixed(3) + 'deg) translate3d(' + (-lookX * S).toFixed(2) + 'px,' + (lookY * S).toFixed(2) + 'px,0px) rotateY(' + (r.angle * 180 / Math.PI).toFixed(3) + 'deg)';\n  }\n"
assert s.count(OLD_SPIN) == 1
s = s.replace(OLD_SPIN, OLD_SPIN[:-4] + "\n    this.heroFit();\n  }\n" + r"""  heroBox(T, mx, my, ang, pad) {   /* projected bounds of the whole composition, in px from the hero centre */
    const S = 134.2, Z = 8.12, D = 1090, R = Math.PI / 180, camX = mx * 3.25, camY = my * 3.25, lX = mx * 0.5, lY = my * 0.5, dx = camX - lX, dy = camY - lY;
    const yaw = Math.atan2(dx, Z), pitch = Math.atan2(dy, Math.hypot(dx, Z)), cy_ = Math.cos(-yaw), sy_ = Math.sin(-yaw), cp = Math.cos(-pitch), sp = Math.sin(-pitch), ca = Math.cos(ang), sa = Math.sin(ang);
    const HX = 108 + (pad ? 108 * 0.15 + 24 : 0), HY = 140 + (pad ? 140 * 0.15 + 32 : 0); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [tx, ty, tz, yawN, elev, f] of T) { const ce = Math.cos(elev * R), se = Math.sin(elev * R), cn = Math.cos(yawN * R), sn = Math.sin(yawN * R);
      for (const [qx, qy] of [[-HX, -HY], [HX, -HY], [-HX, HY], [HX, HY]]) {
        let x = qx * f, y = qy * f * ce, z = qy * f * se;                       // rotateX(elev)
        let X = x * cn + z * sn + tx, Y = y + ty, Zz = -x * sn + z * cn + tz;     // rotateY(yawN), translate
        let x2 = X * ca + Zz * sa, z2 = -X * sa + Zz * ca; X = x2 - lX * S; Y = Y + lY * S; Zz = z2;   // rotateY(turn), look offset
        x2 = X * cy_ + Zz * sy_; z2 = -X * sy_ + Zz * cy_; X = x2; Zz = z2;     // rotateY(-yaw)
        const y3 = Y * cp - Zz * sp, z3 = Y * sp + Zz * cp; Y = y3; Zz = z3;    // rotateX(-pitch)
        if (Zz >= D - 50) continue; const q = D / (D - Zz); X *= q; Y *= q;
        if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } }
    return [x0, y0, x1, y1];
  }
  heroFit() {   /* keep the composition as large as possible yet always inside the hero: centre it every frame, and size it for its worst turn */
    const st = this.rotor && this.rotor.parentElement, hero = this.heroEl; if (!st || !hero) return;
    const W = hero.clientWidth, H = hero.clientHeight, key = this.state.layout + '|' + W + '|' + H;
    if (this.fitKey !== key) { this.fitKey = key; this.fitT = this.layoutCards(this.state.layout).map((t) => t.replace('translate3d', '').match(/-?\d+(\.\d+)?/g).map(Number));
      let need = 0; const aw = W - 32, ah = H - 24 - 58;   // 16 px sides, 24 px top, clear of the bottom bar
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = 0; k < 24; k++) { const b = this.heroBox(this.fitT, i / 2, j / 2, k / 24 * Math.PI * 2, true); need = Math.max(need, (b[2] - b[0]) / aw, (b[3] - b[1]) / ah); }
      this.fitK = need > 0 ? Math.min(1, 1 / need) : 1; }
    const r = this.rot, b = this.heroBox(this.fitT, r.mx, r.my, r.angle, true), k = (this.heroK = this.heroK == null ? this.fitK : this.heroK + (this.fitK - this.heroK) * 0.06);
    const bias = (24 - 58) / 2, tx = -k * (b[0] + b[2]) / 2, ty = bias - k * (b[1] + b[3]) / 2;
    this.heroT = this.heroT ? [this.heroT[0] + (tx - this.heroT[0]) * 0.2, this.heroT[1] + (ty - this.heroT[1]) * 0.2] : [tx, ty];
    st.style.transform = 'translate(' + this.heroT[0].toFixed(1) + 'px,' + this.heroT[1].toFixed(1) + 'px) scale(' + k.toFixed(4) + ')';
  }
""")
import copy_rev
for _a, _b in copy_rev.HOME:
    assert s.count(_a) == 1, _a[:40]; s = s.replace(_a, _b)
s = s.replace('href="laptops.html#sort-brand"', 'href="brands.html"')
open('/home/claude/build/index.html', 'w').write(s)
for k in ['knoll', 'layerList', 'onLayer', 'fonts/f.css', 'posters3', 'EXPLORE', 'GUIDES', '{{inside}}']:
    print(k, s.count(k))
print(len(s))

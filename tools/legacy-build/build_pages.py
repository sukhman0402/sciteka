# Build laptops / about / liked / laptop (header) and the new brands page into /home/claude/build
import re, sys
sys.path.insert(0, '/home/claude/prop'); import hdr
B = '/home/claude/build/'
GF = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap">'
OLD_ST = "const ST = [[122,60,240],[45,107,255],[18,179,168],[46,212,122]];"
NEW_ST = "const ST = [[235,235,235],[196,196,196],[122,143,191],[45,107,255]];"
OLD_RAMP = "return 'rgb(' + a.map((z, n) => Math.round(z + (b[n] - z) * q)).join(',') + ')'; };"
NEW_RAMP = "const col = a.map((z, n) => Math.round(z + (b[n] - z) * q)); ramp.lum = 0.2126 * col[0] + 0.7152 * col[1] + 0.0722 * col[2]; return 'rgb(' + col.join(',') + ')'; };"
OLD_TXT = "c.fillStyle = '#FFFFFF'; c.fillText(k.l, cx, cy + 0.5);"
NEW_TXT = "c.fillStyle = ramp.lum < 150 ? '#FFFFFF' : '#2D6BFF'; c.fillText(k.l, cx, cy + 0.5);"

def one(s, old, new, n=1):
    c = s.count(old); assert c == n, (c, old[:90]); return s.replace(old, new)

def common(s, cur):
    s = s.replace('<link rel="stylesheet" href="fonts/f.css">', GF)
    assert GF in s and 'fonts/f.css' not in s and 'posters3' not in s
    s = hdr.apply(s, cur)
    if OLD_ST in s:   # trail E on the pixel field
        s = one(s, OLD_ST, NEW_ST); s = one(s, OLD_RAMP, NEW_RAMP); s = one(s, OLD_TXT, NEW_TXT)
    assert NEW_ST in s
    s = s.replace('href="laptops.html#sort-brand"', 'href="brands.html"')
    return s

def save(name, s):
    open(B + name, 'w').write(s)
    print(name, len(s), 'EXPLORE' in s.split('</header>')[0], s.count('brands.html'))

# laptops: approved after-state + header + trail
LP = common(open('/home/claude/site/laptops_after.html').read(), 'laptops')
import lp_fix, copy_rev; LP = lp_fix.apply(LP, GF, one); LP = copy_rev.apply(LP, copy_rev.LAPTOPS, one)
save('laptops.html', LP)
# about: approved tab bar B + header + trail
AB = common(open('/home/claude/site/about_B.html').read(), 'about')
# jump links land below the sticky header + tab bar; form text is always dark (dark-mode browsers had made it white)
AB = one(AB, GF + '\n<style>', GF + '\n<style>\n:root{color-scheme:light}\nsection[id],#report{scroll-margin-top:78px}\n#report input,#report textarea{color:#111111;-webkit-text-fill-color:#111111;caret-color:#111111}\n#report input::placeholder,#report textarea::placeholder{color:#8C8C8C;-webkit-text-fill-color:#8C8C8C;opacity:1}\n')
AB = copy_rev.apply(AB, copy_rev.ABOUT, one)
save('about.html', AB)
# laptop: production page from stage 4 + header
import copy_rev
save('laptop.html', copy_rev.apply(common(open('/home/claude/prop/laptop_stage4.html').read(), 'laptops'), copy_rev.LAPTOP, one))

# liked: header, trail, FROM CAD tag gone, blue heart outline when liked
L = common(open('/home/claude/live/liked.html').read(), 'liked')
L = L.replace('<span style="display: {{t.tierDisplay}}; background: #0D0D0D; color: #FFFFFF; font-size: 11px; padding: 3px 5px; margin-left: 6px">FROM CAD</span>', '')
L = L.replace('fill="{{t.heart}}" stroke="#111111"', 'fill="{{t.heart}}" stroke="{{t.heartStroke}}"')
L = one(L, "heart: on ? '#2D6BFF' : 'none', likedAria:", "heart: on ? '#2D6BFF' : 'none', heartStroke: on ? '#2D6BFF' : '#111111', likedAria:")
assert 'FROM CAD' not in L and '{{t.heartStroke}}' in L
L = one(L, '<svg width="40" height="37" viewBox="0 0 16 15" fill="none" stroke="#111111" stroke-width="0.8" aria-hidden="true"><path d="M8 13.5S1.5 9.6 1.5 5.2A3.2 3.2 0 0 1 8 3.6a3.2 3.2 0 0 1 6.5 1.6C14.5 9.6 8 13.5 8 13.5z"></path></svg>\n<span style="font-size: 32px; line-height: 38px; font-weight: 500; letter-spacing: -0.32px">Nothing liked yet</span>', '<span style="font-size: 32px; line-height: 38px; font-weight: 500; letter-spacing: -0.32px">Nothing liked yet</span>')   # heart above the empty state removed
L = copy_rev.apply(L, copy_rev.LIKED, one)
save('liked.html', L)

# ---------------- brands.html (new; from Brands rev 3), built on the liked page shell ----------------
s = L.replace('class="hi cur" data-hliked', 'class="hi" data-hliked').replace('<a href="brands.html" class="hl">BRANDS</a>', '<a href="brands.html" class="hl cur" aria-current="page">BRANDS</a>')
assert 'hl cur' in s and 'hi cur' not in s
s = one(s, '<title>Sciteka liked</title>', '<title>Sciteka brands</title>')
card = re.search(r'<div class="pc hc">.*?<a href="\{\{t\.href\}\}" class="pc-link"[^>]*></a>\n</div>', s, re.S).group(0)
a = s.index('</header>') + len('</header>'); b = s.index('<footer')
MAIN = '''

<section style="padding: 12px 16px 24px">
<p style="margin: 0; font-size: 12px; letter-spacing: 0.04em; font-family: 'IBM Plex Mono', monospace; font-weight: 500"><a href="index.html" style="text-decoration: none">HOME</a> <span style="color: #5C5C5C">›</span> <a href="brands.html" style="text-decoration: none; color: {{crumbBrandsFg}}">BRANDS</a><span style="display: {{crumbMaker}}"> <span style="color: #5C5C5C">›</span> {{makerUp}}</span></p>
<div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap">
<h1 style="margin: 0; font-size: clamp(64px, 8vw, 136.8px); line-height: 0.9; font-weight: 500; letter-spacing: -0.03em">{{title}}</h1>
<p style="margin: 0 0 8px; font-size: 16px; line-height: 20px">{{lead}}</p>
</div>
</section>

<section style="padding: 24px 16px 96px; display: {{gridDisplay}}">
<div class="bgrid">
<sc-for list="{{brandCards}}" as="b" hint-placeholder-count="9">
<a href="{{b.href}}" class="bc"><span class="bc-c">{{b.count}}</span><span class="bc-n">{{b.name}}</span><span class="bc-a" aria-hidden="true">→</span></a>
</sc-for>
</div>
</section>

<section style="padding: 24px 16px 96px; display: {{makerDisplay}}">
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px">
<sc-for list="{{tiles}}" as="t" hint-placeholder-count="4">
''' + card + '''
</sc-for>
</div>
</section>

'''
s = s[:a] + MAIN + s[b:]
CSS = '''
.bgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.bc{position:relative;display:block;height:240px;box-sizing:border-box;border:1px solid #D4D4D4;background:#F5F5F5;color:#111111;text-decoration:none;transition:background-color 120ms ease-in,border-color 120ms ease-in,color 120ms ease-in}
.bc:hover,.bc:focus-visible{background:#2D6BFF;border-color:#2D6BFF;color:#FFFFFF!important;transition:background-color 180ms ease-out,border-color 180ms ease-out,color 180ms ease-out}
.bc-c{position:absolute;right:20px;top:18px;font:500 12px 'IBM Plex Mono',monospace;letter-spacing:.04em}
.bc-n{position:absolute;left:20px;bottom:16px;font-size:64px;font-weight:500;letter-spacing:-.045em;line-height:1}
.bc-a{position:absolute;right:20px;bottom:22px;font-size:22px}
@media (max-width:900px){.bgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.bc{height:180px}.bc-n{font-size:44px}}
'''
s = one(s, GF + '\n<style>', GF + '\n<style>' + CSS)
# component: keep the field code, swap state + renderVals
s = one(s, "this.state = { footPixels: true, liked: [], sort: 'recent', confirm: false, toast: null };",
        "this.state = { footPixels: true, liked: SC.liked(), maker: SC.hash() };")
s = re.sub(r"    this\.setLikedArr = [^\n]*\n", "", s)
s = one(s, "    SC.data().then((L) => { ALL = L.map((l, i) => ({ ...SC.card(l), i, tierA: l.tier === 'A' })); this.setState({ liked: SC.liked().map((id) => ALL.findIndex((x) => x.id === id)).filter((i) => i >= 0) }); });",
        "    SC.data().then((L) => { ALL = L.map((l, i) => ({ ...SC.card(l), i })); this.setState({ n: ALL.length }); });\n"
        "    window.addEventListener('sc-liked', () => this.setState({ liked: SC.liked() }));\n"
        "    window.addEventListener('hashchange', () => { this.setState({ maker: SC.hash() }); window.scrollTo(0, 0); });")
s = s.replace("clearTimeout(this.toastT); ", "")
a = s.index("  renderVals() {"); b = s.index("\n}\n</script>", a)
RV = r'''  renderVals() {
    const s = this.state, slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const byBrand = {}; ALL.forEach((l) => { (byBrand[l.brand] = byBrand[l.brand] || []).push(l); });
    const names = Object.keys(byBrand).sort((x, y) => (byBrand[y].length - byBrand[x].length) || x.localeCompare(y));
    const maker = names.find((nm) => slug(nm) === s.maker) || null, list = maker ? byBrand[maker].slice().sort((x, y) => (y.year - x.year) || x.name.localeCompare(y.name)) : [];
    const pad = (n) => String(n).padStart(2, '0');
    const mk = (l) => { const on = s.liked.includes(l.id); return { ...l, tierDisplay: 'none', heart: on ? '#2D6BFF' : 'none', heartStroke: on ? '#2D6BFF' : '#111111', likedAria: on ? 'true' : 'false', likeLabel: on ? 'Remove from liked' : 'Like', like: (e) => { e.preventDefault(); e.stopPropagation(); SC.toggleLike(l.id); } }; };
    return {
      footAria: s.footPixels !== false ? 'true' : 'false', footLabel: s.footPixels !== false ? 'ON' : 'OFF',
      footSwitchBg: s.footPixels !== false ? '#111111' : '#D4D4D4', footKnob: s.footPixels !== false ? 16 : 2,
      toggleFootPixels: () => this.setState({ footPixels: s.footPixels === false }),
      title: maker || 'Brands', makerUp: maker ? maker.toUpperCase() : '', crumbBrandsFg: maker ? '#111111' : '#5C5C5C',
      lead: maker ? '' : (names.length ? names.length + ' makers, ' + ALL.length + ' laptops.' : ''),
      gridDisplay: maker ? 'none' : 'block', crumbMaker: maker ? 'inline' : 'none', makerDisplay: maker ? 'block' : 'none',
      brandCards: names.map((nm) => ({ name: nm, count: pad(byBrand[nm].length) + (byBrand[nm].length === 1 ? ' LAPTOP' : ' LAPTOPS'), href: 'brands.html#' + slug(nm) })),
      tiles: list.map(mk),   /* every laptop of the maker on its own page */
      setCanvas: this.setCanvas
    };
  }'''
s = s[:a] + RV + s[b:]
for k in ['toast', 'setLikedArr', 'likedCount', 'sorts']:
    assert '{{' + k not in s, k
s = copy_rev.apply(s, copy_rev.BRANDS, one)
save('brands.html', s)

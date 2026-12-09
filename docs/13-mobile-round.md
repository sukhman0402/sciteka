# 13 · Mobile round (from 7 Dec 2026)

Desktop round 2 is live on the main artifact (1796580248-c7a0). Mobile work happens in a separate artifact, then moves to the main site after approval.

**Status (7 Dec):** pass 1 (layout), pass 2 (touch), the user's change list (steps 1–13) and the loading screen are all approved, published to the phone artifact and ported to the main artifact "Sciteka : Desktop prototype" (port 1796607224-3bbe; leftover fixes 1796607889-23fd). **Latest: main 1796608802-098b (511 files), phone 1796608858-8b85 (512 files)**, both verified by sha256 — drawings now WebP and phone card pictures load ahead of the swipe (see "After the port" below). Next: launch, see 14-launch-plan.md.

## Phone artifact
- "Sciteka : Mobile prototype", slug ab61113e-0b9d-4ce6-8b3a-531bb5466741. Current version: 1796608858-8b85.
- index.html = bare viewer: FIT / 100% / RELOAD / LOADER on top, one iPhone frame. Screen 390 × 844; the page gets 390 × 797 below a 47 px status bar (Safari's address bar not drawn). LOADER reloads the phone with ?loader=1 to replay the loading screen.
- site/ = full copy of the main site, so links and photos work inside the phone.
- Local working copy: /home/claude/mob (site in /home/claude/mob/site; backups per step in /home/claude/mob/bak). Files as published to main: /home/claude/port. Repository scaffold: /home/claude/sciteka (see 14-launch-plan.md).

## How the mobile version is built
- One shared stylesheet, site/css/mobile.css, linked from every page; layout rules sit inside @media (max-width: 600px), so desktop is untouched.
- Layout lives in inline styles, so rules match on them (attribute selectors) with !important. Where a value might change, the element gets a class instead (e.g. .g-rows, .g-sub).
- Touch behaviour: window.SC_TOUCH() in js/site.js is true at phone width. Interactions check it: press, drag and tap only, never hover. Checking width (not device type) lets a mouse in the artifact act as a finger.
- Wording by input: .t-mouse / .t-touch spans; content by width: .t-desk / .t-phone spans; phone-only template blocks: .m-only (+ data-show attributes, never inline display, which would also apply on desktop).
- DC re-renders (morph) remove nodes injected into templated DOM. So: phone-only UI that belongs to a page goes into the template (Laptops bar, list rows, gaming rows); things added by script live on <body> (menu button) or re-apply after each render via a MutationObserver (swipeable card pictures); script state uses a class on <html> (lbar-hide).

## Pass 1 · layout and Pass 2 · touch
(Summary; detail superseded where the change list below says otherwise.) Two-across cards; no sideways scrolling; filter drawer full screen; laptop page drawing fills the screen with a 62% bottom-sheet part panel; part zoom lens on press-and-drag; photo swipe; How it works by tap; pixel fields paint only while pressed; 26 px controls → 40–44 px.

## Change list (user, 7 Dec) · steps 1–13, each approved from a PNG board
Rule from the user: the mobile layout is designed independently of desktop, touch-first; one step at a time, next only after approval.

1. **Header**: one 52 px bar, sciteka centred; menu left (Laptops, Brands, About, then Liked, Where the data comes from, Report a mistake); search opens a panel from above (Myntra-style): recent searches, brand chips, use chips, new this year; typing shows brand rows, laptop rows (max 8, matches highlighted) and "See all N results"; one match opens it. Liked stays right.
2. **Hero**: ring / sphere / cylinder sized to the hero (18 cards, `layoutPhone`); layouts change by swiping sideways (left = next, wraps); small compact dots (6 px, active 10 px bar); "name a laptop" and the press-to-preview removed; a tap opens a laptop, a drag never does.
3. **Built for gaming**: own phone list: 124 × 148 picture box swipes through the laptop's images; name stays; details swipe between two pages (1: full model + colour circles only; 2: use, CPU, GPU, display, weight); no dots anywhere; CTA 48 px, 20 px gap.
4. **Browse by use**: title + count only; count alone at the top right.
5. **By brand**: chips scroll sideways; "View all N <brand> laptops" CTA when a brand has more than 4. **Card layout for every laptop card on phones**: name one line with "…", sub-title one line (year · main use here), picture box 1 : 0.9 with photo at 1.18×, pictures swipe inside the box (photos, then open and exploded drawings), no dots; NEW and heart on top. Fixed: brand links used capitals; brand page expects lowercase (#lenovo).
6. **Watch them come apart** and 7. **Highlights**: grouping by proximity: picture → title 12 px, title → source/label 4 px (grey), 48 px between cards; small Highlights titles 16 px.
8. **Footer**: Explore and Learn side by side; every link a 44 px row (same words); Privacy policy and Sources 44 px rows; copyright right-aligned, grey #737373 (lightest grey passing 4.5:1 at 12 px); bottom bar grows to fit.
9. **Laptops page**:
   - 9a: phone bar = search field + three 44 px icons (sort, filter with count badge, view toggle showing the layout you switch to). Tapping search makes it full width; ← closes and clears, × clears (or closes when empty); 16 px input text (stops iPhone zoom). Sort = bottom sheet, 52 px rows, tick on current. **The bar is not pinned**: it slides up behind the header while scrolling down and returns on any scroll up (never while searching, sorting or filtering).
   - 9b: cards show name + company only.
   - 9c: list view = Built for gaming rows + NEW on the picture + heart beside the name; page 1 = company, full model, colours. Missing image files are left out of every picture strip (HEAD check on phones); also applied to the gaming rows on Home.
10. **Brands**: arrow on the same 22 px row as the name (centred on the capitals within 0.3 px), 14 px insets; names never cut (Framework needs 114 px, has 116).
11. **About**: tabs 44 px tall, 200 px wide each (What it is doubled), tapped tab slides to the start; Sources rows: number, source, use (grey), no arrow, no terms line, not tappable; Made by: 12 px above and below every row, top-aligned, grey labels. **Credits content change (all widths)**: the project tag and the Institution row removed (Design + build = Sukhmanpreet Singh Saini).
12. **General**: no hover states on phones (script strips every :hover selector on phones; desktop keeps all); section spacing system on phones: white → white ≈ 120 px, white ↔ coloured block 72–96 px, ruled pages 28 px line → label and ~96 px content → line.
13. **Desktop sub-text** under Built for gaming (option B, desktop only, hidden on phones): "Made to be pushed hard, and still made to be opened: six gaming laptops with their own NVIDIA RTX graphics. Hover a row to see inside; on every one the SSD and battery can be swapped." 4 lines at 1440, as the removed line was. Every claim checked for all six gaming laptops. Rows keep their earlier positions (gap 160 → 63 px after the sub-text). Browse by use and By brand never had sub-texts; left as they are.

## Loading screen (approved 7 Dec, desktop + phone) · js/loader.js
Rejected along the way: four standalone visuals (assembling laptop, keycap fill, screws, type only); a ring-shaped blob orbiting the quote; mirrored swipe arcs; a long wandering path with curls (sharp turns).
- **When**: once per browser session, on whichever page is opened first (sessionStorage `sciteka-loaded`); ?loader=1 forces it. Included right after <body>, so it covers the page before anything is drawn.
- **Quote**: "If you can't open it, / you don't own it." centred both ways, two lines, centre-aligned; Inter Tight 500, 72 px desktop / 36 px phone. Credit "Mister Jalopy" only (mono, grey). Source checked: Mister Jalopy, Maker's Bill of Rights ("Owner's Manifesto"), Make: Vol. 04, October 2005.
- **Background**: solid white; the site's key field (12 px keys, legends) heats under a virtual cursor using the site's own heat rules (warm (1 − d/rad) × 0.35, cool × 0.9 per frame), leaving a stroke: blue head → black → grey → band of plain white keys → solid white. Heat radius 55 px desktop (the site's), 27.5 px phone.
- **Path**: one smooth S-curve (centripetal Catmull-Rom, no cusps), on screen from the bottom left to the top right, under then round the right of the quote; 2.4 s; gentle ease, slight hand tremor; repeats after 0.9 s if loading continues. Designed at 1440 × 900 and 390 × 797, scaled to the screen. Tightest bend 142 px radius desktop / 78 px phone; text clearance 64 px / 25 px.
- **Loading bar**: small grey line #D4D4D4 with a core-blue #2D6BFF fill, nothing else; 160 × 2 px desktop, 120 × 2 px phone; square ends; **bottom centre**, 48 px from the bottom (phone 40 px).
- **Progress**: real (fonts ready, SC.data() shared with the page, window load), capped by time so it never fills before 2.5 s; hold 0.3 s, slide up 0.7 s, removed; safety cap 9 s. Measured: removed after ≈3.9 s on a fast local load. Reduced-motion users: no stroke, quote and bar only.
- Options preview artifact: "Sciteka : Loading screen options" (slug 59e36a1d-bd6a-46bd-a943-eee7b337f664), with SHOW PATH and BAR placement buttons; bar designs on bars.html.

## After the port (7 Dec)
- Leftover fixes (1796607889-23fd): MacBook Pro 14 teardown card retitled "Reporting on iFixit's teardown" (the source is a Notebookcheck article on iFixit's teardown, so the data was right); "15.2 mm" no longer wraps on phones; Liked / Brands / More laptops cards follow the phone card rule (company on mixed-brand lists, year · use on Brands); Sources intro has a phone wording without "terms".
- Page weight (found while preparing launch): phone Laptops page downloaded 30 MB on first visit. Fixes: all 66 drawings converted PNG → lossless WebP, pixel-identical (26.7 → 9.4 MB; PNGs removed from both artifacts, which also keeps them under the 512-file cap); phone card pictures load only the first two, the rest one step ahead of the swipe. Local measurement, phone first visit: Home 12.5 → 6.6 MB, Laptops 30.5 → 13.2 MB, laptop page 5.4 → 3.5 MB.
- Decision proposed: **retire the legacy build scripts** (prop/build_home.py, build_pages.py, laptop_stage4.html — parked in the repo under tools/legacy-build/); the published files become the source of truth. Awaiting user confirmation.
- Repository scaffold ready (not yet on GitHub): site/, docs/CONVENTIONS.md (naming and structure standard for this and future projects), README, CHANGELOG, tools/checks (iPhone touch test 19/19 PASS, hover test, section gaps).

## Open
- Launch decisions (repo name / public, host, newsletter service) — see 14-launch-plan.md.
- Pre-launch polish: page titles, meta descriptions, favicon + link-preview image, 404 page, privacy note for the subscribe form.
- Desktop loading screen: the stroke's lowest point passes ~17–25 px above the bottom-centre bar; user to judge in the live version.
- Not yet tried on a real phone (all tests used a mouse or emulated touch in a phone-width browser).
- The 220 photo/gallery/render images exist only on the artifact server; fetch them into the repo before the first push.

## Update 9 Dec 2026 (launch finish)
- Legacy build scripts retired: removed from the repository (still in its history).
- Loading screen: desktop low path points raised; the stroke now stays about 77 px above the bar.
- Real phone: the subscribe flow was tested end to end on the user's phone and worked.
- The 220 images were added to the repository before launch. All other open items here are closed in 14-launch-plan.md.

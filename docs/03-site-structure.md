# 03 — Site structure v2 (updated 26 Oct 2026)

Look = Halcyon. Large image sections = Obys-style interactive sections or curated video.

## Reference breakdown (verified by browsing both sites, 25 Oct 2026)

### Halcyon (halcyon.co.nz) — NZ lighting brand
- Header: logo, Products / About / Highlights / Stockists / Contact, search, favourites, login. Mega menu by category + "browse by space".
- Global gimmick: time-of-day "mode" (Auto, Morning, Day, Evening, Night, Off) that re-tints the browsing experience.
- Hero: full-bleed architecture photo, huge "Good Light." headline, short brand paragraph, "Our story" button.
- Series block (Cevon M-Type): left = big title + paragraphs + ROW LIST (thumbnail tile, model code, full name, finish swatches "+3", mono specs LUMENS / TILT ANGLE / WATTS / ROTATE ANGLE); right = tall grey panel of product renders; black full-width "View all" bar.
- Latest Collections: tab chips + 4-up grey card grid (NEW badge, model code, name, swatches).
- Trade Flex Pro: full-bleed background photo, headline + white CTA bar left, 2 product cards right.
- Video block, Resources (dark image + headline + CTA), Highlights (3 article cards with tag), newsletter, footer with a field of diagonal line marks and a giant wordmark.
- Typography: large grotesk headlines, small mono uppercase labels/specs. Palette: white/light grey, black, photo colour only.
- Card fields: image, NEW badge, compare, model code, name, price (+GST), variants, specs. No add-to-cart on cards.

### Obys Experiment Space (experiment.obys.agency)
- Black/white, giant condensed-grotesk title stacked at top with hairline rules; tiny corner meta (Space/About, White/Pride theme, live clock, Contact).
- WebGL gallery of project cards in 3D; scroll rotates/advances the formation; hovering a card enlarges it and a giant animated caption appears at the bottom (e.g. "SC / 2022").
- Layout switch at the bottom: Ring / Flower / Sphere / Cylinder — the same cards re-form into a new 3D shape.

## Site map v2

```
Home
├── Laptops (all)          — listing grid + filters
│   └── Laptop page        — the exploded-view experience
├── Brands                 — company-wise index
│   └── Brand page         — brand intro + its laptops
├── Explore                — Obys-style 3D gallery of every laptop
├── Liked                  — laptops the visitor has liked (heart on cards; header "Liked")
├── Guides                 — neutral explainers + parts glossary (approved; page after v1, glossary pop-ups in v1)
└── About + Sources        — methodology, data sources, credits
```

## Home — section by section (revised 26 Oct 2026 after user review)
| # | Halcyon section | Ours | Type |
|---|---|---|---|
| 0 | Header + time-of-day mode | Header: logo + PIXELS on/off switch (controls the hero pixel interaction; DECIDED 27 Oct: Home header only); nav Laptops/Brands/Explore/Guides/About; Search + Liked | global toggle |
| 1 | Hero photo + "Good Light." | 36 HD laptop images (B&W, colour on hover) in a 3D formation matched to Obys's code (camera parallax that follows the cursor, 45° field of view, eased 5%/frame; auto-turn ≈ one revolution per 31 s; hovered tile grows 15%; tiles float; ring = oval with random heights facing in, sphere = even spread facing out, cylinder = 6 rings of 6); hovering a tile does NOT stop the motion; layouts RING / SPHERE / CYLINDER (bottom-right, 26px chips); "Name a laptop" field + EXPLORE button (bottom-left, same 26px height); hover caption NAME / MODEL / YEAR at 12px, bottom centre; pixel heat field behind (switchable, OFF on page load), heats only while the cursor moves, ~110px heat ball, no idle drift. No headline, no intro text. | interactive |
| 2 | Series block (row list + tall image panel) | **Latest gaming series**: row list left (each model of the series); right tall panel = live exploded drawing of the hovered row | interactive |
| 3 | Category tiles | Browse by use (Student, Creator, Gaming, Business) — APPROVED (mockup 26 Oct) | interactive-lite |
| 4 | Latest Collections (tabs + cards) | By brand: tabs (brand names) + 4-up cards | listing |
| 5 | Background-image feature + 2 cards | "Inside story": knolling grid animating behind, 2 highlighted laptops on top | interactive |
| 6 | Video | Curated teardown/review videos (embedded, credited) | video |
| 7 | Resources (dark image) | "How a laptop works" mini explainer (drag through the layers) | interactive |
| 8 | Highlights articles (3 cards) | **Industry highlights**: latest or interesting laptop specs (e.g. a new chip, a record battery, a new display tech), 3 cards | content |
| 9 | Newsletter + footer line field | Footer: DECIDED key matrix — dense uniform grid of SQUARE keycaps only (no space bar or wide keys), legends jumbled (letters, numbers, F-keys, arrows, symbols), small keys (default 12px, tweak 8–24px; labels ~6–7px, shown at ≥10px keys), keys heat through the Sciteka gradient under the cursor; no idle drift on any device, phones included (DECIDED 27 Oct); always on, no switch (DECIDED 27 Oct: footer switch removed from every page); giant wordmark, no white box behind it | interactive |

## Tile rule (DECIDED 26 Oct 2026)
- Every section with a row of tiles uses the Browse-by-use tile: grey tile (411:554), picture area (411:450), number and like at the top, text inside the tile at the bottom.
- Hover (Halcyon timing): the picture fades out (0.25 s) and the exploded line drawing fades in on a lighter grey (0.5 s).
- Applied to: Home "Browse by use", Home "By brand", Laptop page "More from [Brand]".

## Content policy (user decision 26 Oct 2026)
- No prices, no reviews, no ratings, no buying options anywhere.
- The only outbound action: a link to the product's live page on the manufacturer's official website.
- Listing cards: Halcyon format minus price → model code, name, finish swatches, key specs, NEW badge, like (heart).
- Compare removed from the whole site (26 Oct).

## Laptop page (approved product view)
1. Assembled hero + key specs + like + "View on official site" link (only outbound action).
2. Scroll explode with numbered callouts and dashed screw axes.
3. Click part → spec drawer (material, supplier if known, size, replaceable?).
4. "Show every part" → knolling grid with counts.
5. Full spec table (Halcyon mono labels) + materials and finishes.
6. Curated video + sources.

### Laptop page wireframe v1 (26 Oct) — layout and part order
- Layout follows Halcyon's product page (measured at 1710px): 58% grey image panel / 42% info column, 16px gutters, 156px label column, 22px spec rows, 45px buttons, 56px section titles.
- REVISED 26 Oct (user, round 2): the exploded view opens the page with no side column; the model name moves to section 02; the 01–15 list is gone (the callouts already name each part).
- 01 Exploded view (scroll-driven): a tall section with a "sticky" stage (it stays pinned while the page scrolls). The first half of the scroll takes the laptop from assembled to fully exploded; the second half HOLDS it fully exploded (a pause), then section 02 scrolls in. Callouts show number + part name in a column to the right; hovering a part lifts it slightly; clicking a part or its name opens the drawer (thumbnail, spec rows, "sits between", removal step, prev/next).
- Bottom bar (round 3): no scroll hint, no progress bar. ROTATE = a tick-ruler dial (ticks every 5°, longer every 15°, 0/90/180/270 labelled, fixed blue marker; drag the ruler, drag the drawing, or use ←/→ keys) + degree readout + RESET + SHOW EVERY PART (same small size as RESET).
- Labels while rotating: callouts fade out as soon as the view turns and fade back in 0.9 s after it stops (0.35 s fade), so they never jump around.
- Every part (knolling): parts laid flat on a floor grid at true relative scale (DECIDED 27 Oct: keep true size); a small number tag on the floor beside each; the names sit in a key list on the far right. The whole floor cell around each part is the click/hover target (it tints faintly on hover).
- 02 At a glance (Halcyon split): left = DRAWING / PHOTO toggle. PHOTO is a gallery: 1 Sciteka Blender render, then official manufacturer HD images (credited "© [Brand] · official press image"), with ← → buttons and a 1 / 5 counter at the bottom. "View photos" and "Back to exploded view" removed. Right = model name, brand · year · category, part counts, Key specs, Configuration, Finish, 4 counts, user-replaceable chips; "View on official site ↗" + Like + the note line are pinned to the bottom, level with the gallery controls.
- 03 Specifications: full-width header (title left, intro right), then a 4-column grid in rows; each row is as tall as its tallest group so titles line up across the row. Groups are ordered so each row has similar lengths (CPU · memory · storage · graphics / battery · keyboard · chassis · fasteners / ports · wireless · audio · cooling / display · size · materials).
- Image rights (OPEN): official HD images are copyrighted. Use only where the brand's press-kit terms allow editorial use, with credit; otherwise rely on Blender renders.
- 04 Curated video: 1 main embed + 3 short clips, with "not hosted by Sciteka" credit.
- 05 Sources (Halcyon "Resources" list): filter chips + numbered rows + a data-check box with "Report an error".
- 06 "More from [Brand]" tiles, then the same footer as Home.
- Part order (27 Oct): now the REAL Framework Laptop 13 order, 19 groups / 29 parts, see 04-tier-a-framework-laptop-13.md. The Fingerprint Reader is its own lifted layer (user); the 4 Expansion Cards explode sideways along their slide-in axis (user OK). Section 02 now carries the verified key specs (processor, graphics, memory, storage, display, battery, weight, size) and the three processor options as configurations.

## Laptops listing page — wireframe v1 (26 Oct)
- Reference: Halcyon collection page (halcyon.co.nz/collections/all, browsed 26 Oct): breadcrumb, giant title, black sticky bar (Browse ▾ left; Filter & Sort + grid/list toggle right), 4-up 411×554 tiles, filter = black drawer from the right with accordion groups and SHOW PRODUCTS / CLEAR FILTERS buttons.
- Ours: breadcrumb HOME › LAPTOPS, title "Laptops" (8vw) + one-line intro.
- Black sticky bar: search field (left) · SORT ▾ (Newest, A–Z, Screen size, Exploded first; no price or rating sorts) · FILTER (count) · grid/list toggle. BROWSE ▾ removed 26 Oct (user): it repeated what Sort and Filter already cover.
- Under the bar: result count + removable chips for active filters + CLEAR ALL.
- Grid view follows the Tile rule; tiles carry the number, NEW, an EXPLODED badge (the one Tier-A laptop) and a working like (header count updates).
- List view = Halcyon row list: 148×180 thumbnail, model / brand · year · use, processor, screen, weight, battery, badges, like.
- Filter drawer (black, 400px): Use, Brand, Year, Screen size, Drawing (exploded / silhouette), Weight, User-replaceable; groups combine (match one choice in every group used); SHOW [N] LAPTOPS / CLEAR FILTERS.
- Empty state ("No laptops match" + CLEAR FILTERS) and SHOW MORE at the bottom; same footer as Home.

## Liked page — wireframe v1 (26 Oct)
- Breadcrumb HOME › LIKED, title "Liked (n)", note: saved in this browser only, no account, nothing sent anywhere.
- Black sticky bar: count · sort RECENTLY LIKED / A–Z · CLEAR ALL with an inline "Remove all n? YES, CLEAR / KEEP" confirm (clearing is undoable for 5 s).
- Tiles follow the Tile rule with filled hearts; un-hearting removes the tile and shows an UNDO toast for 5 s.
- Empty state: "Nothing liked yet" + BROWSE LAPTOPS, then a "Start with these" row (exploded / newest laptops).

## About + Sources page — wireframe v1 (26 Oct)
- Title "About" + black sticky in-page nav: WHAT IT IS · HOW WE WORK · SOURCES · CREDITS · REPORT AN ERROR.
- 01 What Sciteka is: one large statement + short paragraph + the content policy as 4 rows (no prices, no reviews, one link out, blanks stay blank).
- 02 How a laptop page is made: 4 grey tiles: Collect → Check (two sources must agree) → Draw → Review (last-checked date; reports reopen a page).
- 03 Sources and licences (Halcyon "Resources" list): source · what we use it for · terms. VERIFIED 26 Oct: iFixit content = CC BY-NC-SA 3.0 (credit, non-commercial, share-alike; iFixit's terms also forbid using its data to train AI models) — ifixit.com/Info/Licensing. Framework Laptop 13/16 CAD = CC BY 4.0 — github.com/FrameworkComputer. Manufacturer specs/manuals/press images and teardown videos = © their owners (cite, link, embed, credit; don't copy).
- Consequence (INFERRED, not legal advice): drawings adapted from iFixit material must be shared under CC BY-NC-SA with credit, and the site must stay non-commercial.
- 04 Credits ([Your name], type, contact) + 05 Report an error form (laptop, what's wrong, source link → thank-you state).

## Guides page (proposed contents)
- Parts glossary: one entry per part type (vapour chamber, heat pipe, NPU, OLED vs IPS panel, Wh battery rating, hinge types...). Product-page part drawers link here.
- Explainers: how a laptop is built, how cooling works, what the spec numbers mean.
- "Choosing for your use" guides tied to the Browse-by-use tiles (neutral criteria, no product rankings).
- How we source our data (could live in About instead).

## Pixel motif (ref: https://craft.wild.as, browsed 26 Oct 2026 — adapted, not replicated)
What the reference does (verified in screenshots):
- Hero: field of square cells on a faint graph-paper grid forming a heat-map wave (navy → blue → yellow → red); cells near the cursor heat up (red ring).
- Pixel cursor: a small blob of heat-coloured cells follows the pointer over headings/buttons.
- Pixel "flow" diagram: a stream of cells changing colour left→right to illustrate a process.
- Huge marquee text drawn in pixel cells that drips/forms as you scroll; footer bars + a "play" button.
- Small doses: buttons and tags with stepped (pixel-notched) corners.
Our meaning: pixels = laptop display pixels; heat colours = laptop thermals (cursor as heat source = cooling story).
Proposed uses: footer key matrix + heat cursor (main); small doses (DEFERRED — decide later) = notched buttons/tags, pixel cursor on interactive items, pixel-dissolve transitions between knolling/exploded states, heat-map tint on the cooling parts. Palette: DECIDED (a) — monochrome greys + one heat accent.

## Image sourcing (DECIDED 26 Oct: Blender renders)
- HD laptop photos are copyrighted manufacturer images. Options: manufacturer press/media kits (terms vary per brand, usually editorial use with credit), Creative-Commons photos (Wikimedia Commons), or our own Blender renders from CC-licensed 3D models.
- Photo→line-drawing hover needs a pixel-aligned pair (photo + line drawing from the same angle). Blender can render both from one camera; press photos need a hand-traced drawing each.
- Update 26 Oct: hero hover is now B&W→colour, so no aligned line-art pair is needed. The B&W version can be made in code (CSS/WebGL greyscale filter) from the one colour image. Remaining question is only where the colour photos come from (press kits vs Blender).

## Data tiers (scope control)
- Tier A "Exploded": full parts data + drawings (v1: 1 laptop).
- Tier B "Catalogue": specs + one isometric silhouette drawing (v1: ~8–12 laptops) so listings/brands sections are populated.

## Proposed v1 build
Home, Laptops listing, 1 Tier-A laptop page, Tier-B entries, Liked, About + Sources. Later: Explore, Brand pages, Guides.

## Brand (DECIDED 26 Oct: name "Sciteka"; gradient frozen)
- Gradient (heat ramp, cool→hot): violet #7A3CF0 → electric blue #2D6BFF → teal #12B3A8 → green #2ED47A. Replaces the single heat accent; greys stay the base palette.
- Category: design-led consumer-tech reference (neutral: no prices/reviews/ratings).
- Name options: sciteka (user's), partheke, innards, knolled, bolt.finish.
- Sciteka notes: reads as sci + thēkē (Greek "case/repository"); near-names found: SCITEK (1990 US trademark, computer design services) and scitke.com (science news publisher); Hindi listeners may hear "theka" (colloquial: liquor shop). Not a legal clearance.
- Accent options: thermal orange #E8541E, copper #B5653A, infrared red #E5322B, solder-mask green #1F8A5B, signal blue #2F5BFF.

## Wireframe
- Wireframes canvas (Home → Laptops listing → Laptop page → Liked → About + Sources, 26 Oct): https://claude.ai/artifact/W1b5jADE2sxZwAVTNEdjaJ

## Design system v1 (27 Oct 2026)
- Sciteka design system: https://claude.ai/artifact/Fc9Zja2nKDAG1b8kQLLNHY (tokens, type scale, colour + gradient rules, line-drawing rules, cover).
- Assumed, to confirm: select-text #1F55E0 for blue text (select #2D6BFF fails text contrast on tile); muted text grey-600 #5c5c5c; tile #ebebeb / tile-hi #f5f5f5; font weights 500 display / 400 body; error red #C8321E.
- Gradient: heat only (footer keys, hero pixel field, cooling-part tint); never behind text, in buttons or as a background band.

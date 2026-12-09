# 12 · Design review round (4–6 Dec 2026)

Process: one section at a time, each change proposed as a PNG, user approves, nothing published until all sections are approved; then everything goes live together. Live artifact version at start: 1795096816-5afb (506 of 512 files).

**Status (6 Dec):** round 1 published (1796433699-3774). Round 2 (desktop flag list) published as 1796580248-c7a0, see the section below. Next: a separate mobile mockup artifact.

## Approved
1. **Header**: nav LAPTOPS · BRANDS · ABOUT (Explore and Guides removed); hover = blue block fills behind label, text white (Option 2); Search/Liked hover = #EAF0FF square + blue icon; search opens an inline field.
2. **Brands page** (rev 3): 3×3 brand cards (name, laptop count, hover fills blue); maker page = one row of 4 laptop cards + "View all N laptops" button when more than 4.
3. **Home hero**: transparent cut-outs; all 15 hero images rebuilt from the official photos (12 of 15 were sliced by a fixed crop box); label = MAKER + NAME in capitals, no year, no doubled maker; fixed bug where the label named a different laptop than the hovered card. Surface image now uses the official front photo.
4. **Built for gaming**: right panel shows only the drawing (label and note removed); "View all gaming laptops" button changed #000000 → #111111 so it gets the standard blue hover.
5. **Browse by use**: hover turns all card text #2D6BFF (was #1F55E0 for two lines, grey line unchanged).
6. **Inside story**: idea 4 "The stack": bottom covers of the 25 laptops with a published bottom-screw count, piled in drawing style, fewest screws at the bottom; every 3 s the top cover's screws spin out and it slides away. White card = title + one line + single "See every part" button only. Screw counts/head types from service manuals; positions approximate (generated, except Framework 13 from CAD).
7. **Watch them come apart** (rev 3): original text kept (teardown title + PUBLISHER · LAPTOP), titles shortened to one line by dropping the laptop name; four laptops/publishers: Framework 13 (Framework), Zephyrus G14 (LaptopMedia), MacBook Pro 14 (Notebookcheck), Surface Laptop 13.8 (iFixit); drawings animate open → exploded on scroll-in, hover replays; click opens the laptop page at #sources.
8. **How it works** (design 1, rev 3): Zephyrus G14 exploded view rendered from its own 3D mesh; layer list on the left; hover/click a layer name → that layer's parts, marker and number turn blue, others fade; click a marker → the layer is selected in the list. 7 renders packed in one sprite file. Must be re-rendered after the mesh rollout.
9. **Highlights**: equal image boxes (image fitted 80% × 88%, multiply blend); Yoga Slim 7i Ultra uses its official front photo (option B) so it faces right.
10. **Laptops page**: heart outline turns core blue when liked (to apply site-wide: Brands cards, Liked page, laptop page); both FROM CAD tags and the FROM CAD intro sentence removed.
11. **Laptop page · section 1 (drawings)**: pilot on Zephyrus G14 approved, to roll out to all 33: rounded shells (corner radius estimated from the official top photo), key legends as line geometry (readable in the open-lid view and the 3× lens), details traced from the official top photo, ports kept with real shapes. Logos declined (lid design marks kept; WIN / COPILOT spelled out). Arrow-key fix: original model had COPILOT overlapping ←; space bar shortened, right ALT + COPILOT made 1u; arrow symbols at full size. Rollout runs an automatic key-overlap check on every keyboard. Renderer gets the `ln` line-data patch.
12. **Laptop page · section 2 (photos)**: photo panel white with a hairline divider; product shots detected from the image (white/transparent corners), not from the `scene` flag, which is wrong on many photos; each product shot is cropped to the laptop's measured outline and fitted 48 px inside the frame, centred, never enlarged past 1.25×. (Superseded in round 2, item 7.)
13. **About page**: tab bar option B (five equal tabs across the bar, centred labels, hairline dividers, 5 px inset); Four steps cards share rows via CSS subgrid so titles and texts align at every width.
14. **Open-lid drawings (General)**: option A, perspective camera (30° field of view), lid at 110°, framing fitted to the projected outline with a 6% margin.
15. **Cursor trail (General)**: option E "Graphite": #EBEBEB → #C4C4C4 → #7A8FBF → #2D6BFF; footer key letters switch to core blue on light cells. (Pixel field changed in round 2, item 10.)

## Open flag
- **Samsung Galaxy Book6 Pro hero card**: must be a front-facing image. Only front-facing official image available is a 330 px thumbnail. The workspace cannot reach images.samsung.com and Claude in Chrome was not connected. Resume when Chrome is live or when the user attaches the front photo.

## Build stage (5 Dec)
Route: 1 rebuild models → 2 re-render drawings → 3 sort photos → 4 put changes into the live files → 5 local check, then one publish.
- Published as 1796433699-3774. Build folder /home/claude/build; test root /home/claude/test on :8767 (rebuild with /home/claude/mktest.sh).
- Models: 32 rebuilt (prop/rebuild_all.py, then prop/add_details.py; add_details is not idempotent). Framework 13 kept from CAD.
- Drawings: 65 re-rendered. How it works: 7 layer renders packed into img/how/layers.webp.
- Photos: classified in the browser (js/photobox.js); matches the Python check on 64 of 64 photos.
- Pages: index (stack, Watch, How it works, header), laptop (#id/sources deep link), laptops, about, liked, new brands.html. Header styles, search and liked badge live once in js/site.js.
- Inside story label adds the head type, and "~N · COUNT ASSUMED" where the screw count is assumed (data rule).
- Publish set: 6 pages, js/site.js, js/photobox.js, 15 posters, 65 drawings, 32 meshes, layers sprite → 509 of 512 files.
- Local check: no script errors on any page; every failed image request is a file that exists on the live site but not in the local copy.

## Found during review (later / backlog)
- Browse by use photos: Gaming card is a retailer banner; Student card is our render.
- MacBook Pro 16 uses the MacBook Pro 14 photos; faint Apple mark in MacBook Pro 14 photo 2.
- Data: Zenbook S14 and A14 list 10 bottom screws but 8 positions.
- Data: screw-count status "assumed" for Zephyrus G14, Galaxy Book6 Pro, TUF A15 (now labelled on the homepage stack).
- Yoga 7a and Samsung photos carry a "Copilot+ PC" marketing badge inside the official image.
- XPS 13/14 edge-to-edge keyboards not modelled; corner radii estimated.

## Working notes
- Build scripts: prop/build_home.py, prop/build_pages.py, prop/hdr.py; laptop page source prop/laptop_stage4.html; screenshot helper prop/shot.py.
- Mesh rebuild: prop/rebuild_all.py (+ rebuild_g14.py pilot); originals in site/data/mesh_orig.
- Photo fit: prop/photos/bbox.py; page helper js/photobox.js.

## Round 2 · Desktop flag list (6 Dec 2026) · PUBLISHED
Same process: one flag at a time, PNG board, approval, then one publish. Desktop view only; mobile will be handled in a separate mockup artifact.
Published as versions 1796580208-27cc (6 pages + 2 scripts) and 1796580248-c7a0 (23 models + 27 drawings). All 58 files verified live by sha256 against the local build. 509 files total.

### Approved and live
1. **Home · Inside story**: subtitle lines and status line removed; head-type line grey #5C5C5C; background = isometric lines (13 px grid, #E2E2DD, 0.8 stroke).
2. **Header**: liked heart no longer fills on hover; liked badge aligned to the icon square on top and side.
3. **Laptops page**: filter chips right-aligned; "Clear all" replaced by an × button (#111, blue on hover); "Filters combine…" helper line removed.
4. **Brands**: maker page shows every laptop; "View all" button removed; header state and breadcrumb fixed.
5. **Laptop page · closed drawing**: looks like the finished product. Closed state shows only the outer shell (lid, display, hinge cover, deck, keys, touchpad, bottom); the dark front band came from merged outline hulls of the thin deck lip and lid edge, now hidden while closed.
6. **Logos**: real brand logos are not drawn. Instead: subtle dashed generic-shape outlines (bar, rounded box or ring; #A9A9A9, dash 0.55 / gap 0.85 mm) at the measured logo positions, for 24 laptops. Old dark logo plates removed from the models. No outline (no measured position): TUF A15, Vivobook 16, Zenbook 14 OLED, G14, Inspiron 15, LOQ, ThinkPad X1, Surface. Yoga Slim 7i camera bar moved to the correct edge.
7. **Photos**: product shots cropped to the laptop with a 4% margin, frame filled edge to edge with the photo's own background colour, never enlarged; edge fade tried and rejected. Labels (source, "02 · Photos", count) plain grey #8C8C8C, no fill; arrows outline only, blue fill on hover.
8. **Sources**: empty tabs say so, e.g. "NO TEARDOWNS FOUND FOR THIS LAPTOP".
9. **About**: jump links no longer hide section tops (scroll offset 78 px); report form text forced dark (#111) with grey placeholders (defensive fix; device that showed white text still unknown).
10. **Cursor trail**: pixel field squares sized to the footer key grid, letters removed; ramp #EBEBEB → #C4C4C4 → #111 → #111 → #2D6BFF. Footer unchanged.
11. **Copy**: helper lines 1, 5, 8, 13 removed; remaining lines rewritten in a friendlier tone, each kept to the original line count (prop/copy_rev.py). Credits row: iFixit, CC BY-NC-SA 3.0. Heart icon removed from "Nothing liked yet".
12. **Hero (last)**: composition re-centred every frame and sized once per layout from its worst case (all cursor positions × full turn, hover zoom and float included); margins 16 px sides, 24 px top, clear of the search bar; never enlarged. Scale at 1440 px: ring ~0.83, sphere 1.0, cylinder ~0.54. Never reaches Built for gaming.
13. **Drawings**: all 33 re-rendered from the current models; 27 changed and published. Open-lid views must be rendered on their own at 1× (a 2× render gives thinner lines).

### Open
- Samsung Galaxy Book6 Pro front-facing hero image (still waiting on Chrome or an attached photo).
- Which device/browser showed white text in the About report form.
- Cylinder layout is small (~54%); option offered: shorten its height so it fits near full size.
- **Mobile (next)**: header overflows at 390 px ("ABOUT" cut off), inferred to be pre-existing. Mobile work moves to a separate mockup artifact.

### Working notes (round 2)
- Render helper: test/laptop_draw.html (local only, exposes window.__LP) with /tmp/draw/cap2.py; run `open` and `explode` separately.
- Logo data: prop/logos_all.json; meshes before plate removal in site/data/mesh_pre5b.
- Hero fit: heroBox / heroFit in prop/build_home.py.

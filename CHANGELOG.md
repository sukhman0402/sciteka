# Changelog

Newest first. Each round points to the project note that holds the detail.

## v1.1.1 · Phone picture strips on laptop pages (9 Dec 2026) · docs/15-after-launch.md
- fix(phone-cards): the four "More laptops" cards on each laptop page now swipe through their pictures on phones. The strip is part of the page template (the page redraws too often for the script-added strip to survive); pictures load only near the cards, two per card, then one ahead of each swipe; missing files are left out.

## v1.1.0 · One address per laptop (9 Dec 2026) · docs/15-after-launch.md
- feat(report-form): error reports now go to sciteka.hello@gmail.com (new FormSubmit alias, activated 9 Dec 2026).
- feat(report-form): after 10 s of SENDING… a note says the form service is slow and to keep the page open (FormSubmit took ~90 s on 9 Dec).
- feat(laptop-pages): every laptop has its own page at laptop/<id>/ with its own title, description, canonical link and share tags, built from site/laptop.html by tools/build-laptop-pages.py during publish (built pages are not committed).
- feat(sitemap): lists all 33 laptop pages (37 addresses); built by the same script.
- fix(links): every link to a laptop uses the new address; Home's "every part" and teardown cards use #parts and #sources; old laptop.html#<id> links forward.
- fix(404): an unknown laptop address names the laptop it could not find.
- fix(phone-cards): picture strips read the laptop id from either address form (caught by the iPhone touch test).

## v1.0.1 · Report form fix (9 Dec 2026) · docs/14-launch-plan.md
- fix(report-form): error reports were accepted by FormSubmit but never emailed, because the page field ended in #report; it now sends the page address without #hash or ?query. Verified by field-by-field tests (the #report variant is the only one that never arrived).

## v1.0.0 · Launch (9 Dec 2026) · docs/14-launch-plan.md
- Live at https://sukhman0402.github.io/sciteka/ (GitHub Pages via Actions); repository public.
- perf(images): 66 drawings PNG → lossless WebP, pixel-identical (26.7 → 9.4 MB).
- perf(phone-cards): card picture strips load the first two images, the rest one step ahead of the swipe.
- fix(tools/checks): BASE variable typo in hover-test and section-gaps.
- feat(subscribe): footer sign-ups go to Kit (double opt-in, sender sciteka.hello@gmail.com); field shows SENDING… while it works and gives the email back if Kit fails; after confirming, a 6 s "You're subscribed" strip appears once the loader has gone.
- style(phone-hero): laptops in the phone hero are shown in full colour (were forced to greyscale).
- feat(favicon): C6d mark (three plates stacked on a blue tile): favicon.svg, favicon.ico with a hand-drawn 16 px frame, apple-touch-icon.png; linked on all six pages.
- feat(meta): real tab titles and search descriptions on every page; laptop and brand pages write their own from the data (js/meta.js).
- feat(share): 1200×630 share image and Open Graph / Twitter tags, plus canonical links, on all six pages.
- feat(404): styled not-found page (noindex); unknown laptop ids open it with the id named, instead of showing another laptop.
- feat(report): the About page error form now emails reports through FormSubmit (no account; alias hides the address), with an optional reply email, spam trap, sending and failure states; laptop pages pre-fill the laptop name.
- feat(privacy): About › 06 Privacy explains what leaves the browser (fonts, Kit on subscribe, FormSubmit on report, GitHub logs) and what stays; every footer's Privacy policy link points there.
- docs(credits): About › Made by credits product photos to their makers and gives a takedown route; Contact names sciteka.hello@gmail.com.
- perf(phone): hover-only drawings and the hidden list view no longer download on phones (SC.hover); phone Laptops page 9.3 → 3.5 MB on first load.
- fix(quality): home page h1; sitemap.xml (5 pages) and noindex on Liked; footer link under EXPLORE renamed HOME; About source rows no longer fake links (iFixit and Framework CAD link out).
- chore(decisions): MacBook Pro 14 (M5) page notes that Apple replaced it with the M6 model (status_note); desktop loader stroke kept ~77 px clear of the progress bar; LICENSE.md (all rights reserved; third-party material listed).
- docs: notes 01–13 copied into docs/; README updated; legacy build scripts removed (kept in history); LICENSE.md added.

## Round 3 · Mobile, loading screen (7 Dec 2026) · docs/13-mobile-round.md
- Phone layout designed independently of desktop, touch-first (13 approved steps: header, hero swipe, gaming rows, cards with swipeable pictures, Laptops bar that hides on scroll, footer, About, spacing system, no hover on phones).
- Loading screen: centred quote (Mister Jalopy), the key field leaving a stroke under a virtual cursor, grey and blue loading bar at the bottom centre; once per session, at least 2.5 s.
- Desktop: Built for gaming sub-text; Made by credits trimmed.
- Fixes: brand links, missing-image handling, unit wrapping, card sub-titles per list, teardown card title.

## Round 2 · Desktop flag list (6 Dec 2026) · docs/12-design-review-round.md
- Inside story background, header states, Laptops chips, Brands maker page, closed drawing, generic logo outlines, photo crops, empty source tabs, copy rewrite, hero sizing, all drawings re-rendered.

## Round 1 · Design review (4–6 Dec 2026) · docs/12-design-review-round.md
- Header, Brands page, hero cut-outs, Built for gaming, Browse by use, Inside story, Watch them come apart, How it works, Highlights, Laptops page.

## Before the repository (Oct–Nov 2026) · docs/01–11
- Reference analysis, direction, site structure, laptop data and drawings, prototype and renders.

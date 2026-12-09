# 02 — Direction and decisions (updated 26 Oct 2026)

## Route
- Self-coded website. No MiniMax subscription (Claude builds the code; Blender/line drawings replace generated renders).
- Free stack: HTML/CSS/JS + Vite, GSAP ScrollTrigger + Flip (free incl. all plugins), optional Three.js. Hosting: Vercel Hobby (free, personal/non-commercial) / Netlify / GitHub Pages. Only paid item: optional custom domain.

## Product + concept
- Product: laptops, real models.
- A product website (research/showcase, no buying): top laptops in the market, company-wise sections, product listings.
- Product page core: visitor names a device → exploded view first, then conventional spec text. "Everything the product has, from each bolt to the finish."
- Real models handled as: factual specs + schematic isometric line drawings, no logos/brand marks.
- Data model: one laptop template + one data file per model.
- v1: 1 fully exploded laptop on the template, then add more.

## Product view (approved)
- Style: isometric line drawing (ref: numbered-callout isometric exploded console illustration — leader lines, dashed screw/assembly axes, assembled inset, numbered legend). No brand logos.
- Knolling: yes, as second state; drawn in isometric (continuity with exploded view).
- Interaction: scroll explode → click a part for specs → "Show every part" knolling morph (+ optional X-ray toggle).

## Whole-website look (approved direction)
- Overall look: Halcyon (https://www.halcyon.co.nz) — light default, big grotesk headlines, mono uppercase spec labels, grey product tiles, row listings + card grids.
- Every large photographic section of Halcyon (hero, tall left/right image panels, background-image sections) → replaced by interactive sections in the spirit of Obys Experiment Space (https://experiment.obys.agency) and by videos we curate.
- Product listing format: Halcyon cards/rows (model code, full name, finish swatches, key specs, New badge, compare) — NO price.
- Content policy: no prices, reviews, ratings or buying options; only outbound link = official manufacturer product page.
- Hero: HD laptop images in an Obys-style ring, black and white by default; hover → colour + name/model/year caption (line-art hover dropped).
- Pixel motif palette: (a) monochrome greys + one heat accent. Footer: Halcyon-style pattern in our theme + wild.as-style cursor heat.
- Home: Browse-by-use tiles approved; "Top laptops now" series block removed; Latest gaming series block stays.
- Default theme: light.
- Brand: name Sciteka; colour = greys + frozen gradient violet #7A3CF0 → blue #2D6BFF → teal #12B3A8 → green #2ED47A (decided 26 Oct).
- Images: Blender renders (decided 26 Oct). Footer: dense labelled key matrix (decided 26 Oct).

## Open
- Final site map sign-off (see 03).
- Pixel small doses (deferred).

## Interaction references
- Scroll image sequence — Apple AirPods Pro (CSS-Tricks: https://css-tricks.com/?p=308477)
- Scroll-driven 3D explode — iyO (https://www.awwwards.com/inspiration/interactive-webgl-exploded-view-iyo); Ray-Ban Meta (scrollytelling.ai/examples)
- Orbit + explode slider — ExplodeView (https://explodeview.com/demo), Sketchfab
- Hotspots → detail panel — Codrops Threepipe (https://tympanus.net/codrops/2024/08/07/interactive-3d-device-showcase-with-threepipe/)
- Physics explode — Codrops (https://tympanus.net/codrops/2019/03/26/exploding-3d-objects-with-three-js/)

## Inspiration platforms
Awwwards, Godly, Codrops, Land-book, SiteInspire, Lapa Ninja, Dribbble, Behance, Savee, Cosmos, Spline, Sketchfab, scrollytelling.ai/examples, Mobbin, iFixit (structure data).

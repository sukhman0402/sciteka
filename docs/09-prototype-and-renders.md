# 09: Clickable prototype, studio renders and official images (6–7 Nov 2026)

Prototype: https://claude.ai/artifact/93EaojvY7Pv1PrwknuoUka (a multi-file artifact; the canvas boards stay as they are). Live version: 1794072333-3ea5 (7 Nov 2026).

## Release 7 Nov, evening (approved)
**Section 02 on the laptop page is now photos only.**
- The DRAWING/PHOTO toggle, the lid-open drawing and the FIG. 02 caption are removed. The heading reads "02 — PHOTOS".
- The reason: the generated drawings did not match the real products closely enough to be useful.
- It shows only official manufacturer images (gallery list in `js/photos.js`, key `gallery`; files in `img/gallery/`). The Blender renders are no longer shown.

**Gallery images per laptop:**
| Laptop | Images | Source |
|---|---|---|
| Zephyrus G14 | 22 | ROG gallery |
| IdeaPad Slim 5 | 20 | Lenovo gallery + PSREF |
| Legion Pro 5i | 17 | Lenovo gallery + PSREF |
| ThinkPad X1 Carbon | 16 | Lenovo gallery + PSREF |
| Framework 13 | 11 | frame.work |
| Nitro V 15 | 11 | acer.com page for the ANV15-52 |
| XPS 14 | 10 | Dell store |
| Zenbook 14 | 8 | ASUS |
| MacBook Air | 8 | Apple Store |
| MacBook Pro | 7 | Apple Store |
| Galaxy Book6 Pro | 7 | Samsung India |
| Surface | 4 | unchanged; microsoft.com blocks browser scripting |
| OmniBook Ultra Flip | 3 | unchanged; HP India no longer lists the Flip |

**Notes on this release:**
- Lenovo gallery images are only about 580 px wide, so the 2000 px PSREF shots are kept alongside them.
- Images with a plain white background were made transparent so they sit on the grey panel.
- Nitro now has an official link: https://www.acer.com/in-en/laptops/nitro/nitro-v-15
- The MacBook Pro store page now sells an M6 MacBook Pro 14; the site's specs are still for the M5. Open question.
- Download route: Blender on the Mac stopped responding, so the images were downloaded through Desktop Commander instead (curl on the Mac, converted to WebP with Pillow in a venv, transferred as base64 through the command output).

**3D models rebuilt (all except Framework).** This fixes generator bugs that affected every laptop:
- The lid parts were mirrored, which put the camera and the thick bottom bezel at the wrong ends of the screen.
- Display cables stayed on the base when the lid opened. They are now flagged `onlid` and open with the lid.
- The bottom keyboard row was too long.
- SSDs and SO-DIMMs laid front-to-back were placed outside the case.
- Webcam and antenna cables stuck out past the case edges.
- Hinge plates were drawn on top of the keyboard deck in the open view; they are now hidden there.

**Per-laptop shape fixes:**
- Legion: webcam bump, rear overhang with vents across the back, power button centred.
- ThinkPad: webcam bump and three touchpad buttons.
- IdeaPad: webcam bump.
- MacBooks: camera notch.
- Zephyrus, XPS and Surface: touchpad, bezel and keyboard proportions.

**Parked:** traced line drawings made from the photos (see `review/33_legion-traced.png`). They were superseded by the photos-only decision.

## What it is
- Five linked pages: Home, Laptops, Laptop page, Liked and About.
- All 13 laptops come from laptops.json. No placeholders are left.
- **Links use hashes, because artifacts don't pass query strings:**
  - `laptop.html#<id>` opens a laptop.
  - `laptop.html#parts-<id>` opens it in the every-part view.
  - `laptops.html#use-Gaming`, `#brand-…` and `#sort-brand` open the listing with a filter or sort applied.
- Liked items are saved in this browser (localStorage). Every page reads from and writes to the same list.
- Each page is its styled board plus a small stand-in runtime (`js/dc-lite.js`) and shared helpers (`js/site.js`). The page sources are in `src/*.dc.html`, and `build.py` turns them into the final pages.
- Drawing generator: `/home/claude/cad/buildlaptop.py` and `lapgen.py`, with parameters in `/home/claude/sciteka-data/draw/<id>.json`.

## Tiles and home hero (7 Nov 2026, approved)
**Product tiles:**
- A front view with spec tags on the screen (brand images from the Amazon India listings) for Zephyrus G14, Legion, IdeaPad, OmniBook and Nitro.
- The others keep their official front view.
- Optical sizing: every laptop covers 37% of a 1200×1100 canvas and sits on a shared bottom line. Files: `img/front/<id>_n.webp`.

**Home hero ring:**
- White-background official shots only, right-facing three-quarter views first, 15 images in total.
- Files: `img/poster/`, `js/posters.js`.

**Interaction fixes:**
- Tile numbers removed and the hover panel is shorter.
- Hover keeps the photo instead of switching to the exploded view.
- Fixed 4-column grids, and a tighter gap between "By brand" and the chips.
- The home hover glitch is fixed with the `data-live` attribute in dc-lite.js.

## Open
- Brands, Explore and Guides have no pages yet.
- Drawings still appear in three places: the section 01 exploded view, the home series panel, and "More laptops" hover. Decide whether to keep them.
- Image rights: the official and Amazon images are copyrighted. They're fine for this private prototype, but need permission before the site goes public.

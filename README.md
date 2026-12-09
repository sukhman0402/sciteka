# Sciteka

See inside every laptop before you choose: exploded line drawings, parts in assembly order, specifications and sources for 33 laptops. No prices, no reviews, one link out to the maker.

A design and technical exploration (not manufacturing documentation). Drawings are communicative, not engineering-grade.

## Where things live
| Folder | What it holds |
|---|---|
| `site/` | The website as published (the source of truth): six pages, `404.html`, `css/`, `js/`, `data/`, `img/`, icons, share image, `sitemap.xml` |
| `docs/` | Project notes, numbered (`01-…` to `14-…`), plus `CONVENTIONS.md` |
| `tools/checks/` | Browser checks used before each publish (touch test, section gaps, hover) |

## Live
https://sukhman0402.github.io/sciteka/ — every push to `main` publishes `site/` through GitHub Actions (`.github/workflows/deploy-pages.yml`).

## Run it locally
The site is static (HTML, CSS, JavaScript, JSON); nothing to install. One build step makes the per-laptop pages (the publish workflow runs it too):
```
python3 tools/build-laptop-pages.py
cd site
python3 -m http.server 8000
```
Then open http://localhost:8000. Add `?loader=1` to any address to replay the loading screen. `404.html` uses absolute `/sciteka/` paths, so preview it by serving the folder above `site/` with `site` linked as `sciteka`.

## Pages
| File | Page |
|---|---|
| `site/index.html` | Home: hero, Built for gaming, Browse by use, By brand, Inside story, Watch them come apart, How it works, Highlights |
| `site/laptops.html` | All laptops: search, sort, filter, grid and list |
| `site/laptop.html` | Template for one laptop: exploded drawing, photos, specifications, sources. `tools/build-laptop-pages.py` turns it into one page per laptop at `laptop/<id>/` (built on publish, not committed); old `laptop.html#<id>` links forward there |
| `site/brands.html` | Brands, and one maker's laptops (`brands.html#<brand>`) |
| `site/liked.html` | Liked laptops (kept in the browser only) |
| `site/about.html` | What it is, how we work, sources, credits, report an error, privacy |
| `site/404.html` | Not found (also shown for unknown laptop ids) |

## Key scripts
| File | Job |
|---|---|
| `site/js/site.js` | Shared data access (`SC`), header, phone behaviour (touch, menus, swipes) |
| `site/js/loader.js` | Loading screen, once per session |
| `site/js/meta.js` | Tab title and description for each laptop and brand view |
| `site/js/subscribe.js` | Footer sign-up → Kit (double opt-in), with sending, error and confirmed states |
| `site/css/mobile.css` | Phone layout (≤ 600 px) |
| `site/js/dc-lite.js` | Template renderer the pages are written in |

## Forms
- **Subscribe** (footer, every page): Kit form, double opt-in. Sender: Sciteka <sciteka.hello@gmail.com>.
- **Report an error** (About, and each laptop page's Report button): FormSubmit, through a private alias.
Nothing is stored on the site itself; see About › Privacy.

## Licences and credits
All rights reserved; see `LICENSE.md`, which also lists third-party material. Teardown material adapted from iFixit is shared under CC BY-NC-SA 3.0 with credit; the site stays non-commercial. Framework Laptop 13 CAD: CC BY 4.0. Manufacturer specifications, manuals and images remain © their owners and are cited on each laptop page. Quote on the loading screen: Mister Jalopy, Maker's Bill of Rights (Make: Vol. 04, 2005).

Conventions for code, file names and commits: see `docs/CONVENTIONS.md`.

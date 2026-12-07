# Sciteka

See inside every laptop before you choose: exploded line drawings, parts in assembly order, specifications and sources for 33 laptops. No prices, no reviews, one link out to the maker.

A design and technical exploration (not manufacturing documentation). Drawings are communicative, not engineering-grade.

## Where things live
| Folder | What it holds |
|---|---|
| `site/` | The website as published: six pages, `css/`, `js/`, `data/`, `img/` |
| `docs/` | Project notes, numbered (`01-…` to `14-…`), plus `CONVENTIONS.md` |
| `tools/checks/` | Browser checks used before each publish (touch test, section gaps, hover) |
| `tools/legacy-build/` | The page generators used before the repository existed (kept for reference; `site/` is now the source of truth) |

## Run it locally
The site is static (HTML, CSS, JavaScript, JSON); there is nothing to install or build.
```
cd site
python3 -m http.server 8000
```
Then open http://localhost:8000. Add `?loader=1` to any address to replay the loading screen.

## Pages
| File | Page |
|---|---|
| `site/index.html` | Home: hero, Built for gaming, Browse by use, By brand, Inside story, Watch them come apart, How it works, Highlights |
| `site/laptops.html` | All laptops: search, sort, filter, grid and list |
| `site/laptop.html` | One laptop (`laptop.html#<id>`): exploded drawing, photos, specifications, sources |
| `site/brands.html` | Brands, and one maker's laptops (`brands.html#<brand>`) |
| `site/liked.html` | Liked laptops (kept in the browser only) |
| `site/about.html` | What it is, how we work, sources, credits, report an error |

## Key scripts
| File | Job |
|---|---|
| `site/js/site.js` | Shared data access (`SC`), header, phone behaviour (touch, menus, swipes) |
| `site/js/loader.js` | Loading screen, once per session |
| `site/css/mobile.css` | Phone layout (≤ 600 px) |
| `site/js/dc-lite.js` | Template renderer the pages are written in |

## Licences and credits
Teardown material adapted from iFixit is shared under CC BY-NC-SA 3.0 with credit; the site stays non-commercial. Framework Laptop 13 CAD: CC BY 4.0. Manufacturer specifications, manuals and images remain © their owners and are cited on each laptop page. Quote on the loading screen: Mister Jalopy, Maker's Bill of Rights (Make: Vol. 04, 2005).

Conventions for code, file names and commits: see `docs/CONVENTIONS.md`.

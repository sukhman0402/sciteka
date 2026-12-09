# 11 — Batch 2 (10 laptops), traced outlines, lid marks, key layouts

Status on 12 Nov 2026: **published.** Live site has 33 laptops, version `1794502410-485e` (previous: `1794492526-dd84`).

## Batch 2 list (after three approved swaps)
OmniBook 5 14, OmniBook 5 Flip 14 (replaces X Flip 14), Yoga Slim 7i Ultra Aura, Yoga 7a 2-in-1, Vivobook S14, Zenbook S14, Zenbook A14, Dell 14S (replaces Dell 14 Plus), XPS 13 (2026), Swift Neo 14 (replaces Swift Go 14 AI).

## Why the first drawings all looked the same
- One template drew every laptop; only size, ports and screw count changed.
- Even after parts were moved to their real positions, every part was still a stock shape.

## Method the user approved: traced outlines
- The generator (`cad > lapgen.py`, `cad > buildlaptop.py`) accepts a traced polygon for the mainboard and vapour chamber, a path for heat pipes, explicit grille rectangles on the deck, per-model key layouts (function-row height and key count, bottom-row widths, arrow-cluster style) and lid marks.
- Per-laptop tracing for batch 2 lives in `sciteka-data > gen_b2.py` (`t_*` positions and ports, `x_*` outlines and deck, `L2` lid marks and key layouts).
- Lid marks for earlier laptops are applied by `sciteka-data > patch_lids.py`. **Rerun it after regenerating any earlier laptop's draw file**, or the marks are lost.
- Source photos are bottom views, so x is mirrored to the top-view coordinate the drawings use.

## Decisions
- No plan view on the site.
- **No brand logos or wordmarks are drawn.** Lids get a plain outlined placeholder where the badge sits, plus plain lines for line designs (Zephyrus G14, Zenbook 14 OLED, Zenbook S14).
- Models with no inside source stay "assumed" and are marked so on the site.
- Laptops with no clear lid photo get no lid mark.

## Evidence per batch-2 laptop
| Laptop | Inside layout | Deck / keys traced |
|---|---|---|
| OmniBook 5 14 | HP service guide (approximate) | no top-down photo |
| OmniBook 5 Flip 14 | HP service guide (approximate) | no top-down photo |
| Dell 14S | Dell service manual | yes |
| XPS 13 (2026) | Dell service manual; two fans | no top-down photo |
| Zenbook S14 | LaptopMedia teardown (third-party), fully traced | yes |
| Zenbook A14 | LaptopMedia teardown (third-party), fully traced; two fans | yes |
| Yoga Slim 7i Ultra | assumed (official HMM exists; link not reachable by automation) | yes |
| Yoga 7a 2-in-1 | assumed | yes |
| Vivobook S14 | assumed | yes |
| Swift Neo 14 | assumed | no |

## Lid marks
- 25 of 33 laptops. Four MacBooks (Air 13, Air 15, Pro 14, Pro 16) are inferred from the MacBook Neo's lid.
- None on: ThinkPad X1 Carbon, Surface Laptop 13.8, Galaxy Book6 Pro 14, TUF Gaming A15, Vivobook 16, Inspiron 15 3530, LOQ 15, Framework Laptop 13.

## UI fixes shipped in the same publish
- Tile hover panel rises only as far as its text needs.
- Every button has an explicit dark text colour (blank buttons in dark mode).
- Scene photos fill the photo frame; plain-background product shots stay fitted.

## Constraint found while publishing
- **The artifact can hold 512 files; it now holds 506.** 15 unused studio renders were removed to fit (local copies remain in `proto > img > render`). Batch 3 cannot be added without freeing space first, for example fewer gallery photos per laptop.

## Next round
- Key layouts for the 23 earlier laptops.
- Exploded view hides the second fan on dual-fan models.
- Lenovo HMM link for Yoga Slim 7i Ultra (user to paste).
- Not verified: Zenbook S14 finishes sold in India; HP Flip USB-A speeds.
- Batch 3 (blocked by the file limit until space is freed).

## Review images
`proto > review > 41–51` (50 = batch 2 final sheet, 51 = earlier laptops with lid marks, 48 = Zenbook S14 pilot).

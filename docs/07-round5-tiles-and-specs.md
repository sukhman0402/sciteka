# 07 — Round 5 (29 Oct 2026): icons, one-line specs, Halcyon product-tile hover

Supersedes the hover part of the Tile rule in 03 for product tiles, and the 4-column spec grid.

## Halcyon references (measured on halcyon.co.nz, 29 Oct)
- Product card hover: white info panel rises from the bottom (0.6 s, cubic-bezier(.23,.8,.76,.93)), specs appear in it, COMPARE / FAVOURITE appear top-right (0.3 s), picture swaps to a second image. Same card in "You may also like".
- Product-page "Specifications": grotesk 14/18 regular, label and value both black.
- "Resources" rows: semi-mono 12, uppercase, one line per row.

## Rules applied
- Product tiles (Home "By brand", Laptops grid, Liked, Laptop page "More laptops"): panel rises to 56% of the tile; 4 mono specs (CPU · SCREEN · BATTERY · WEIGHT); heart appears on hover (always visible once liked, and on touch screens); picture → line drawing. Category tiles ("Browse by use") keep the picture → drawing swap only.
- Header Liked = heart icon only, all pages.
- Laptop page stage: Back = arrow icon; Reset = rotate icon; "01 — Exploded view" label and laptop dropdown removed (switch laptops from "More laptops" or the `laptop` tweak).
- Every part: screws, feet, Expansion Cards, speakers and hinges packed close inside their own cell; only occupied cells drawn.
- Key specs = Halcyon Specifications type. Everything it has + Sources = Resources type, 3 columns, one line per row; long values end in … (full text on hover).
- Options are dropdowns, never "A / B / C". Dropdowns with one option per processor follow the Configuration chips and show the processor beside each option.

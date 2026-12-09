# Round 7: side panel, one-line specs, dropdown fixes

Published to the canvas as version 1793883205-a3ef (board: Laptop page · styled v1).

## Issues fixed
- The "Source" row is gone from the side panel.
- The right white panel now lines up with the scene: the drawer is 42% wide, and the bottom control bar and the scene framing use the same edge.
- The zoom window is taller (340 px).
- New: when a selected part sits near the panel, its blue label moves to the left of the part so the panel doesn't cover it.

## Rules applied
- **Dropdown arrows:** every one sits at the right margin of its row.
- **One line per row, with no "…":**
  - Long values get shortened in four steps: drop parentheticals, then join parts with " · ", then show "first part +N", then cut at a word boundary.
  - The full text is in that row's dropdown and its hover title.
  - Character budgets: 34 for spec rows and materials, 50 for key specs, 68 for source titles.
  - Example: "2 Expansion Card slots (rear: USB4; front: USB 3.2)" shows as "2 EXPANSION CARD SLOTS +1".
- **Dropdown menu:**
  - The menu has no padding and option margins are zero, so a selected black option fills the menu edge to edge, with no white gap above or below.
  - The Materials table now uses the same row and dropdown template as the spec groups. The separate finish column is gone.

## Data
- The rebuilt laptops.json was uploaded as `/_blob/f1b5c6d534e33867a8672d051cf3b4cf`.
- Build script: `build_site_data.py`, which now has `short()` and `short_title()`.

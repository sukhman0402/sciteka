# 05 — Laptop data (27 Oct 2026)

## System (decided)
- Content as data: Laptops / Specs (one row per fact) / Parts (Tier A) / Sources / Open questions / Fields. Stored as an .xlsx (Sheets artifact not offered) plus a JSON export for the build.
- Reference market: India. One row per model; reference config = cheapest India configuration; values that differ by configuration written "A / B / C".
- Status per fact: verified (2 documents agree, one from the maker) · single · not_published (blank, shown as "Not published").
- 58 fields per laptop = the section-03 spec groups + Materials (6) + Repairability (2).

## The 13 laptops
Tier A: Framework Laptop 13 (AMD Ryzen AI 300). NOT sold or shipped in India (Framework's 36-country list, updated 29 Apr 2026) — label decision open.
Tier B (India models as of Oct 2026):
- Student: MacBook Air 13 (M5) · IdeaPad Slim 5i Gen 11 14IPH11 · Zenbook 14 OLED UM3406GA
- Creator: MacBook Pro 14 (M5) · Dell XPS 14 (2026, DA14260; XPS name revived CES 2026) · HP OmniBook Ultra Flip 14 (14-fh0000; replaced Spectre x360 14; India availability unclear)
- Gaming: ROG Zephyrus G14 (2026) GU405AP · Legion Pro 5i Gen 10 16IAX10 · Acer Nitro V 15 ANV15-52
- Business: ThinkPad X1 Carbon Gen 13 Aura (Gen 14 not on Lenovo India yet) · Surface Laptop 13.8" 8th Edition (Snapdragon X2) · Galaxy Book6 Pro 14

## Totals
754 fact rows: ~ 372 verified · ~ 249 single · ~ 133 not published. 124 sources. 87 open questions.

## Checks
- Every row present; every source ID resolves; not_published rows empty (script).
- Independent spot check of 18 random facts: 17 confirmed, 0 wrong, 1 not supported as written (Galaxy Book6 Pro memory mapping) → corrected. Dell base-cover screw head downgraded to single.
- Inferred values flagged in Open questions: X1 Carbon reference CPU (Core Ultra 5 225U), IdeaPad battery 50/60 Wh, Nitro teardown unit.

## Gaps by design
Teardown fields (fasteners, cooling, materials) are thin for Tier B where no service manual or teardown exists (Samsung, Surface, G14).

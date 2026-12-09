# 04 — Tier-A laptop: Framework Laptop 13 (AMD Ryzen AI 300 Series)

Decided 26 Oct 2026 (user). This is the one laptop that gets the full exploded view in v1.
Status key: **V** = verified on an official Framework page or guide · **I** = inferred, to confirm before drawing · **—** = not found yet.

## Drawings now come from Framework's CAD (27 Oct 2026)
User flag: hand-typed box geometry made every laptop look generic. Route changed (approved in chat):
- Source: github.com/FrameworkComputer/Framework-Laptop-13 (CC BY 4.0, © Framework Computer Inc). Files used: "Framework Laptop 13 CAD.stp" (lid, bezel + lenses/switches, hinge cap and plates, input cover, all 78 keycaps, touchpad, power/fingerprint button, bottom cover, frame, 4 expansion cards), Display/FW_display_w_cable_bracket.stp, Battery STEP, Hinges STEPs, Webcam STEP (placed behind the bezel lens, position approximate), Mainboard 2D drawing (outline, connectors, fan cut-out drawn on the board).
- NOT in the CAD → drawn at standard sizes, positions approximate (said in the part drawer): heatsink/fan (65 mm fan, 10 mm heat pipe from the spec), 2 × SO-DIMM (69.6 × 30 mm), M.2 2280 SSD, M.2 2230 Wi-Fi, speakers (placed behind the side grilles found in the bottom-cover CAD), audio board.
- Bottom screw positions: 3 found as holes in the bottom-cover CAD (rear centre, two front corners); 2 rear-corner positions approximate.
- Logo removed from the lid drawing (no logos rule).
- Method: OpenCascade hidden-line removal → isometric line drawings, one per part per view; white silhouettes for occlusion. 12 views (every 30°): the rotate dial snaps to the nearest 30°. Data ≈ 1.6 MB inside LaptopStyled.dc.html.
- At a glance: lid open 110°, same CAD, 15 balloon callouts + a parts key under the drawing.
- Tools/scripts live in the build container (/home/claude/cad): assemble.py, render.py, hero.py, build_js.py.

## Why this one
- Its official CAD is free to reuse with credit (CC BY 4.0), so the drawing's proportions are real, not guessed.
- Framework publishes its own step-by-step repair guides (guides.frame.work), plus iFixit guides, so the real part order can be checked.
- Swappable port cards and a top-opening Input Cover make the explode and the Every part mode more interesting.
- India: not sold/shipped. DECIDED (user, 27 Oct): no availability label; the page only shows the exploded view, parts and specifications.

## Key specs (official spec tab, frame.work/laptop13?tab=specs, read 26 Oct 2026)
| Spec | Value | Status |
|---|---|---|
| Year | 2025 | V |
| Processor | Ryzen AI 5 340 (6 cores / 12 threads, up to 4.8 GHz) · Ryzen AI 7 350 (8/16, up to 5.0 GHz) · Ryzen AI 9 HX 370 (12/24, up to 5.1 GHz) | V |
| Graphics | Radeon 840M / 860M / 890M (matches the chip) | V |
| Memory | DDR5-5600, up to 96 GB (DIY edition) | V |
| Memory slots | 2 modules, clip-held (Memory Replacement Guide) | V |
| Storage | M.2 NVMe SSD, up to 8 TB (DIY edition) | V |
| Display | 13.5", 3:2, matte. 2.2K 2256×1504, 60 Hz, >400 nits, or 2.8K 2880×1920, 120 Hz, >500 nits; both 100% sRGB | V |
| Battery | 61 Wh | V |
| Wireless | AMD RZ717, Wi-Fi 7 | V |
| Bluetooth | not listed on the spec tab | — |
| Ports | 4 user-selectable Expansion Card slots + 3.5 mm combo headphone jack | V |
| Audio | Stereo 2 W speakers; dual MEMS microphones with a hardware privacy switch | V |
| Camera | 1080p 30 fps, 9.2 MP OmniVision OV08X, 87° field of view, hardware privacy switch | V |
| Keyboard | Keyboard (2nd Gen), 1.5 mm travel | V |
| Fingerprint | Fingerprint Reader (2nd Gen) | V |
| Hinge | Hinge Kit (2nd Gen), 3.5 kg rating | V |
| Charger | 60 W GaN USB-C (optional in DIY edition) | V |
| Size | 296.63 × 228.98 × 15.85 mm | V |
| Weight | about 1.3 kg | V |
| Cooling | 65 × 5.5 mm fan, single 10 mm heat pipe, PTM7958 phase-change pad | V |
| Materials | CNC top cover (75% pre-consumer recycled aluminium); formed aluminium input and bottom covers; housing 50% post-consumer recycled aluminium; 30% post-consumer recycled plastic | V |

## CORRECTION (27 Oct 2026)
The guides cited on 26 Oct for "8 captive screws", "7 touchpad screws" and the "SSD clip" (guides 447, 442, 443, 438) turned out to be **Framework Laptop 12** guides. They are withdrawn. Everything below comes from the Laptop 13 guide set (guides.frame.work/c/Framework_Laptop).

## How the Laptop 13 actually comes apart (Framework guides, verified)
- **Opens from the top.** Loosen the **5 captive T5 fasteners** on the Bottom Cover; the bottom-left one acts as a lifter. Lift the Input Cover off (magnets). **V**
- **Heatsink and fan** on top of the mainboard: 2 fan + 3 heatsink fasteners, captive. **V**
- **Memory:** two clip-held SO-DIMMs. **SSD:** one 3.0 mm T5. **Wi-Fi:** one fastener + bracket. **Mainboard:** five 1.5 mm T5. **V**
- **Battery:** three captive fasteners. **Speakers:** out after the battery, wires taped. **Audio Board:** two fasteners. **V**
- **Fingerprint Reader:** bracket, 3 fasteners. **Touchpad:** bracket (2) + module (2). **V**
- **Display:** 4 fasteners. **Bezel:** magnets. **Webcam:** 2 fasteners + magnetic washers. **Hinges:** 2 per hinge into the Bottom Cover, 3 per hinge into the Top Cover. **V**
- **Expansion Cards:** slide into the side bays; inside each, two M1.6 × 3.0 mm T5. **V**

## Part order for the drawing (lid closed, top → bottom) — confirmed
01 Top Cover · 02 Webcam · 03 Display · 04 Bezel · 05 Hinges ×2 · 06 Input Cover · 07 Touchpad · 08 Fingerprint Reader · 09 Heatsink and Fan · 10 Memory ×2 · 11 SSD · 12 Wi-Fi · 13 Mainboard · 14 Battery · 15 Speakers ×2 · 16 Audio Board · 17 Expansion Cards ×4 · 18 Bottom Cover · 19 Bottom screws ×5. Total 19 groups, 29 parts.

## Still open
- Bluetooth version (not on the spec tab).
- Approximate parts (see list above) until a teardown photo or CAD confirms positions.

## Licence note
- Credit "Framework Laptop 13 CAD © Framework Computer Inc, CC BY 4.0" wherever the drawing is used (FIG. 02 caption and the drawer already say it).
- Framework's guides are used as facts with links, not copied text.

## Sources
- Spec tab: https://frame.work/laptop13?tab=specs
- Comparison: https://frame.work/products/laptop13-diy-amd-ai300/comparison
- Guide set: https://guides.frame.work/c/Framework_Laptop
- CAD: https://github.com/FrameworkComputer/Framework-Laptop-13
- Shipping countries: https://knowledgebase.frame.work/en_us/what-countries-and-regions-do-you-ship-to-r1899ikiO.md

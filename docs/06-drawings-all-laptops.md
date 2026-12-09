# 06 — Exploded drawings for all 13 laptops (Tier A + Tier B)

Done 28 Oct 2026. Live on the canvas board **Laptop page · styled v1** (laptop picker in the stage's top bar, and a `laptop` tweak).

## Detail rule (fixed)
Every component is drawn at one detail level, set by the Framework Laptop 13, for all laptops:
- **Fan**: shroud with open intake, hub, 29 swept blades, outlet, 2 mounting ears.
- **Heatsink**: cold plate + flattened heat pipes (with bends where the layout needs them) + fin stack at 1.2–1.4 mm pitch.
- **Memory**: SO-DIMM with key notch, gold fingers, 16 DRAM chips, PMIC, clip notches, socket body.
- **SSD / Wi-Fi (M.2)**: key notch, gold fingers, screw notch + screw; SSD = controller + NAND + DRAM; Wi-Fi = RF can + 2 antenna connectors.
- **Speakers**: enclosure, driver rings, port slots, wire stub. **Audio/IO board**: PCB, 3.5 mm jack barrel, FPC connector, chip, screw holes.
- **Expansion cards** (Framework only): Framework's own card shell CAD + plate + USB-C plug.
- Battery cells, mainboard parts, keycaps (ANSI 6-row), bottom vents/feet/screws, hinges, bezels, cables (ribbons with connectors), brackets, antenna bars, coin cell, hinge covers: one shared part library (`lapgen.py`).

## How each laptop was drawn
| Route | Laptops | Inputs |
|---|---|---|
| Manufacturer CAD + drawing | Framework Laptop 13 (Tier A) | Framework-Laptop-13 STEP (shells, display, hinges, battery, webcam, mainboard outline), **Mainboard/2D sheet 4 "Locations for reference"** (fan 64.8 × 18.06 × 6.54, fin pitch 1.2, heat-pipe path, cold-plate bracket, SSD tab, Wi-Fi 2230 socket), ExpansionCards STEP, Memory guide photo (SO-DIMMs lie flat, one behind the other) |
| Part list + dimensions → part library | 12 Tier B | maker's service-manual part list and removal order, published size/thickness, teardown photos; layout values marked verified/assumed per field |

## Verified vs assumed (per laptop)
- **Framework Laptop 13**: shells, display, bezel, webcam, hinges, battery, mainboard, input cover = Framework CAD (verified). Heatsink/fan, SSD, Wi-Fi positions = Framework mainboard drawing (verified position; heat-pipe bend radius inferred). Memory orientation = guide photo (inferred). Speakers/audio board = CAD envelope positions with library detail.
- **Tier B part lists** (status from service manuals): IdeaPad Slim 5i and Legion Pro 5i 22/22 verified; Nitro V 15 16/20; MacBook Air 14/16; MacBook Pro 17/19; XPS 14 16/18; Surface Laptop 16/18; ThinkPad X1 Carbon 16/19; Zenbook 14 14/17; OmniBook Ultra Flip 11/17; Zephyrus G14 11/19; **Galaxy Book6 Pro 0/17 (no service manual found; all assumed; see 2 Nov catalogue update below)**.
- **Tier B layout** (positions inside the chassis) is the weakest part: bezels, keyboard placement, feet, vents and heatsink routing are mostly assumed; body sizes, screw counts, battery/mainboard positions are verified where a manual or teardown shows them. Each part's side panel shows "Data" and "Drawn from".

## Naming rules applied by the builder (makers name parts differently)
- No keyboard deck but a "Top Cover" → that top cover is the palm-rest deck (HP, Samsung).
- "Display" + "Display panel" (Lenovo) → "Display" is the LCD unit lift-off step; drawn as the display cable, the unit itself is lid + bezel + panel + webcam.
- "Display" with no lid/bezel listed (Apple, Dell, Microsoft) → drawn as the whole display assembly.
- Separate "Fans" and "Heatsink" → two parts; "Heatsink and Fan" → one.

## Page changes
- Data-driven: `laptops.json` asset (built by `build_site_data.py` from the spreadsheet + draw files) + one mesh asset per laptop.
- At a glance: a still render of the same meshes, lid swung open 110° (replaces the Framework-only SVG).
- Specs, materials, configs, finishes, stats, user-replaceable list, sources and "More laptops" all come from the data. Sources are listed but **not linked** (only outbound link = official product page).
- Every-part view: grid grows to 5 × N rows; parts scale to keep a margin in their cell.

## Open items
- Galaxy Book6 Pro: needs a teardown or service manual. **Update 29 Oct 2026 (search, untested against the page):**
  - Samsung-authorised parts site (Encompass / samsungparts.com) has a "How to disassemble and assemble" service guide page for the 16in NP960XJG, dated 17 Apr 2026. The fetch returned only the page shell, so the steps are probably images/PDF; open it in a browser and screenshot or paste them.
  - Yole Group Reverse Costing lists a Galaxy Book6 Pro 14-in teardown (teardown date 20 May 2026; paywalled, PDFs generated on demand; shows photos, block diagram, parts data, assembly). Likely not usable without a subscription.
  - Official Samsung user guide (Windows 11, rev 1.2) confirms only the bottom view: internal battery, speakers, fan vents (14in and 16in). Samsung's product page confirms a vapor chamber, heat pipe, larger fins and quad speakers with smart amp, and 2 NVMe slots (from the HK business page). The 16in battery is listed at 76.54 Wh rated (78.07 Wh typical) and the 14in at 65.85 Wh (67.18 Wh typical).
  - Next step: user pastes or screenshots the samsungparts.com guide so the 17-part list can be moved from assumed to verified.
  - **Update 2 Nov 2026 (Samsung spare-parts catalogue on 2repair.parts, NP960XJG; a reseller catalogue, not a service manual, so it verifies which parts exist and how they split, not removal order):**
    - Two separate fans (Right BA31-00240B, 4400 RPM; Left BA31-00240A, 4600 RPM; 5 V) → draw two fans, not one.
    - Three speaker modules: Right (BA96-08742A), Left (BA96-08741A), Left tweeter (BA96-08740A) → fits the quad-speaker claim; exact placement still assumed.
    - Top Cover / Keyboard Assembly is one part (BA97-13840A); Haptic Touchpad Assembly is separate (BA97-13879A) → the keyboard is not its own lift-off layer.
    - Display = one assembly (OLED + touch + lid + hinge, BA96-08721A) → hinges are not separate parts; use the "whole display assembly" naming rule.
    - Also listed: Bottom Cover (BA98-04548A), 78.07 Wh battery (BA43-00409B), fingerprint reader (BA96-08737A), top USB / headphone-jack board (BA92-26385A), flex cable (BA41-03095A), upper and lower rubber feet (two types), screws M1.4×2 and M2×4, B2B / FFC / battery connectors.
    - NOT listed (no listing ≠ absent): heatsink / vapor chamber, SSD, Wi-Fi card, mainboard, RAM. Keep these assumed.
    - Removal order is still unverified: paste or screenshot the samsungparts.com 16in NP960XJG disassembly guide.
- Tier B heatsink routing and keyboard placement: check against teardown photos.
- Teardown-video section and photos are still placeholders.

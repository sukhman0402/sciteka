# 01 — Reference analysis: Meng To × MiniMax M3.1 Flash (Tessel 75)

Source: Meng To LinkedIn post (read 25 Oct 2026 via browser) + frames from its screen-recording video.
Labels: [V] verified from post/video · [I] inferred · [?] unknown

## Workflow (from post)
1. Anchor render [V] — one studio photo of a fictional 75% keyboard: single graphite-aluminium block, blank cream keycaps, exactly three polished-copper keys (Esc, Enter, Space), three-quarter view, charcoal background, soft upper-left key light.
2. Derived assets [V] — that render fed as the reference image into every painting/photo prompt (e.g. old-master oil painting of a scholar typing on "the keyboard from the reference image"). Two H3 films (hands typing, slow turntable), each starting from a frame of the same board.
3. Hero directions [V] — three directions, each from a Dribbble shot (Verdant, ordivalabs, Sendit), with MiniMax stills + H3 clips as real backgrounds. Picked "drawing-to-real".
4. Build [V] — M3.1 Flash built the Tessel page in MiniMax Code, guided by skills (scroll-world, Awwwards, html-demo, anatomy, game) instead of long prompts.
5. Review loop [V] — a few rounds per page: screenshot → review → short fix list → fresh session. ~1 hour per round.
Also [V]: for the Singapore page he asked the agent to generate concept frames with its image tool BEFORE building, as the target the build must match.

## Exploded view — what the video shows [V]
- Page: "Tessel 75 — Gasket-mount mechanical keyboard". Sections as numbered "sheets" (SHEET 01/09 · WHY, 02/09 · FEATURES · SCALE 1:2, 03/09 · BUILD).
- FIG. — EXPLODED SIDE VIEW: orthographic side view, single-colour indigo line drawing on graph-paper grid, leader lines to right-aligned uppercase mono labels.
- Layer order top→bottom: KEYCAPS → PLATE → GASKET STRIPS → FOAM SHEETS → PCB → ALUMINIUM CASE (case drawn as tapered wedge = typing angle).
- Supporting: FIG 2.0 layout with 332 mm dimension; "How it's built" cards (gasket mount, hot-swap 5-pin, USB-C/2.4 GHz/Bluetooth, one-block case) each with a small line diagram.
- Hero: "Drawn in line. → Built in aluminium." with the rendered board between the two lines.

## How it was likely built [I]
- Diagram = inline SVG (crisp strokes, mono labels, grid) — not Three.js.
- Scroll behaviour [?] — frames show the diagram static; whether layers animate apart on scroll is not visible.
- Hero line→render transition: likely image/video crossfade or masked reveal, not real 3D.

## Structural check vs a real gasket-mount board
- Missing: switches (sit in the plate, pins into PCB hot-swap sockets) — biggest omission; stabilisers; case foam under PCB.
- Simplified: gasket strips drawn between plate and PCB; in real gasket mounts gaskets cushion the plate/PCB assembly against the case.
- Verdict: communicative, not accurate. Our version should include switches.

## What the post leaves out
- Total spend, plan used, number of rounds/failures, image model name, skill contents, how H3 clips were edited/compressed for web.

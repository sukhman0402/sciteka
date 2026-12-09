# 10 — Batch 1 of the 30-laptop expansion (published 12 Nov 2026)

**Live version:** 1794492526-dd84 · 23 laptops · https://claude.ai/artifact/93EaojvY7Pv1PrwknuoUka

## What was added
Ten laptops, each with spec page (58 rows), 3D exploded model, official photos, tile.

| Laptop (id) | Spec sources | Part list / explode order |
|---|---|---|
| HP 15 (`hp-15-fd0000`) | HP service guide + HP Store India (15-fd0624TU) | verified (service guide) |
| HP Victus 15 (`hp-victus-15-fa2000`) | HP service guide + HP Store India (15-fa2688TX) | verified; two fans inferred |
| Lenovo LOQ 15AHP11 (`lenovo-loq-15ahp11`) | PSREF, datasheet, maintenance manual, user guide | verified order; most screw counts assumed |
| Dell Inspiron 15 3530 (`dell-inspiron-15-3530`) | Dell owner's manual | verified |
| MacBook Neo (`apple-macbook-neo-13-a18-pro`) | Apple India, repair manual, iFixit coverage | repair-manual order; prerequisites assumed |
| ASUS TUF A15 (`asus-tuf-gaming-a15-fa506ncg`) | ASUS India store | assumed (earlier FA506 sub-models) |
| MacBook Air 15 M5 (`apple-macbook-air-15-m5`) | Apple India | assumed (13-inch layout scaled) |
| MacBook Pro 16 M5 Pro (`apple-macbook-pro-16-m5-pro`) | Apple India | assumed (14-inch layout scaled) |
| ASUS Vivobook 16 (`asus-vivobook-16-x1652xa`) | ASUS India | assumed (no teardown found) |
| Acer Aspire 3 (`acer-aspire-3-a325-42`) | Acer India store | assumed (no teardown found) |

## Decisions and caveats
- Unsourced teardown rows are shown as "Not published"; assumed bottom-screw counts are not shown as headline stats.
- Dell India's shop no longer lists the Inspiron 15 3530; link goes to Dell India's support page. Only 4 official photos; tile is an angled view.
- Acer: A325-42 taken as the AMD "Aspire 3" announced Aug 2026 (press release gives no model code).
- Air 15 / Pro 16 reuse the Air 13 / Pro 14 photos and tiles (Apple's shared family pages).
- LOQ photos are low resolution (Lenovo serves 420–940 px); four lime-green gallery images on the page were excluded as a different model.
- India launch month blank for most.

## Pipeline (where things live, cloud workspace)
- sciteka-data > `b1lib.py`, `gen_apple.py`, `gen_win.py` → raw/ and draw/ JSON
- cad > `buildlaptop.py` → meshes; sciteka-data > `merge_b1.py`, `build_site_data.py` → site data
- proto > `mkdraw.py` (open + exploded PNGs), `add_photos_b1.py` (gallery, cut-outs, tiles)
- Research notes: sciteka-data > `batch1_notes.md`

## Next
Batch 2 (10): HP OmniBook 5 14, HP OmniBook X Flip 14, Lenovo Yoga Slim 7i Ultra Aura, Lenovo Yoga 7a 2-in-1, ASUS Vivobook S14, ASUS Zenbook S14, ASUS Zenbook A14, Dell 14 Plus, Dell XPS 13, Acer Swift Go 14 AI. Then batch 3.

# 15 · After launch: report inbox and one address per laptop (9 Dec 2026)

The user picked two "next round" items: move error reports to sciteka.hello@gmail.com, and give every laptop its own web address (numbered 1 and 4 in the closing summary of 9 Dec, 2 and 4 in note 14's list; this note uses 1 and 4). Done in that order; the per-laptop pages shipped first because the inbox switch waited on an activation click.

## 1 · Error reports to sciteka.hello@gmail.com
- FormSubmit gives each inbox its own private alias. New alias for sciteka.hello: `0b65db61…` (full value in `site/about.html`, `REPORT_ENDPOINT`).
- Activation needs one click in that inbox. The browser extension isn't allowed on formsubmit.co, so the user clicked.
- **Lesson:** while a form is not yet activated, *every* post to it sends a new activation email with a new token, and only the newest token works. The first click (on the oldest email) gave "Not a valid link: confirmation token not found". Rule: send one post, wait, click the newest email, and send nothing else until it is clicked.
- FormSubmit was slow throughout (30–90 s per reply, one network failure). Test posts were sent in the background and read afterwards.
- Status: see "Update" at the end.

## 4 · One address per laptop
**Before:** every laptop lived at `laptop.html#<id>`. Search engines and link previews ignore the `#` part, so they saw one page called "Laptop taken apart".

**Now:** `https://sukhman0402.github.io/sciteka/laptop/<id>/`, one real page per laptop (33), each with its own title, description, canonical link and share tags in the HTML. WhatsApp and LinkedIn previews read these without running scripts.

How it is built (verified in the live deploy, run 48335757779):
- `site/laptop.html` stays the only template. `tools/build-laptop-pages.py` copies it to `site/laptop/<id>/index.html` with:
  - `<base href="../../">`: every relative path (css, js, data, img) resolves from two folders down without editing the template;
  - `<meta name="sc-laptop" content="<id>">`: the page reads its laptop from this (`SC.lap()`), not from the address;
  - its own title, description, canonical, og:url, og:title, og:description.
- The script also writes `site/sitemap.xml` (4 pages + 33 laptops = 37 addresses).
- The publish workflow runs the script before upload. `site/laptop/` is in `.gitignore`, so there is one file to edit (new convention in `docs/CONVENTIONS.md`). Design analogy: `laptop.html` is the master component; the built pages are exported instances. Where it breaks: an instance can't be edited by hand, because the next publish overwrites it.
- Preview locally: `python3 tools/build-laptop-pages.py`, then serve as before (README).

Links and old addresses:
- `SC.link(id)` returns `laptop/<id>/`; `SC.linkId(href)` reads the id from either form. Home's "every part" cards use `#parts`, teardown cards `#sources`.
- `laptop.html#<id>`, `#parts-<id>`, `#<id>/sources` and the bare `laptop.html` forward to the new address (`location.replace`, so Back skips them). Old shared links keep working.
- An unknown address (`laptop/not-a-laptop/`) gets GitHub's 404 status and Sciteka's 404 page, which names the missing laptop.
- `js/meta.js` no longer sets laptop titles on load (they are in the HTML). It only follows an in-place switch (`sc-lap` event); no current control triggers one.

Checks (local, headless Chrome):
- 34/34 address checks on desktop 1440 and phone 390: titles, drawing, no failed requests or script errors, links, jumps, forwards, Home links.
- iPhone touch test 19/19 (`tools/checks/touch-test-iphone.py`, updated for the new addresses).
- The touch test caught a bug the address checks missed: the phone picture strips read the id after `#` and silently stopped. Fixed with `SC.linkId`. Strips now confirmed on Home 4/4, Laptops 33/33, Brands 6/6, Liked 6/6.
- Live: both test laptop pages 200 with their own titles; `laptop/not-a-laptop/` 404; sitemap 200.

Found, not fixed (also true before today): on a laptop page, the "More laptops" cards on phones have no picture strip. That page redraws its template every animation frame, which removes strips added by script. Fix: put the strip in the laptop page's template. Added to the backlog.

## Next round
1. MacBook Pro 14 → M6 data (from note 14).
2. Optional: custom domain and Kit sending domain (from note 14). If done, change `ROOT_URL` in `tools/build-laptop-pages.py` and `ROOT` in `js/meta.js`.
3. Phone picture strips on the laptop page's "More laptops" cards (above).
4. Optional: brands could get the same treatment (`brands/<maker>/`). Smaller gain: 9 makers.
5. Backlog from notes 11–13 (unchanged).

## Update (9 Dec 2026, 9 PM): report inbox switched
- Activated by the user from the newest email's link (8:55 PM token). The two older links each said "Not a valid link".
- FormSubmit had held the 8:55 test post and delivered it to sciteka.hello at 9:01, right after activation. The new alias works.
- `site/about.html` now posts to the sciteka.hello alias. The old alias (personal inbox) is no longer in the code; it still works if ever needed.
- FormSubmit was unreliable tonight: replies took 30–90 s, and one post got "500 Server Error" after ~70 s. If reports start failing for visitors, the fallback is the contact address on About, or a different form service.
- Live test through the real button, from the Framework Laptop 13 page's Report link (laptop name pre-filled): "Thanks, report received" after ~90 s; email in sciteka.hello at 9:07 PM.
- Because of that wait, the form now shows a line after 10 s of SENDING…: "Still sending. The form service is slow right now and can take up to two minutes. Please keep this page open." The line clears when FormSubmit answers, whether it succeeds or fails. Tested locally with a fake 14 s reply, both outcomes, desktop and phone.

# 14 — Launch plan: GitHub → hosting → live forms

Status (9 Dec 2026): **launched, v1.0.0; v1.0.1 fixes report emails.** Repo github.com/sukhman0402/sciteka (public); site https://sukhman0402.github.io/sciteka/ via GitHub Pages (source: GitHub Actions). Both forms live (Subscribe → Kit, Report an error → FormSubmit). All 21 launch items done or decided; see "Launch finish" at the end.
Facts about services were checked on official pages on 7 Dec 2026 (sources at the end). Prices and limits change; re-check before signing up.

## The route (5 stages)

1. **Polish** — last fixes that matter once strangers see the site (titles, link previews, weight). *Mostly mine.*
2. **Repository** — put `sciteka/` on GitHub as the single source of truth. *You create the account/repo; I prepare everything.*
3. **Hosting** — connect the repo to a host so every push publishes the site. *You click "connect"; I write the config.*
4. **Live forms** — make "Subscribe" and "Report an error" actually send. *You create two free accounts; I wire the code.*
5. **Launch checks** — real-phone test, link previews, analytics, optional custom domain.

Current stage: **done** (all five stages). What changed from this plan is recorded in "Launch finish" below.

---

## Stage 1 — Polish before launch

Done today:
- Drawings: 66 PNGs → lossless WebP, **pixel-identical** (checked every pixel), 26.7 MB → 9.4 MB.
- Phone card pictures: only the first two load; the rest load one step ahead of the swipe.
- Measured (local copy, phone 390 px, first visit): Home 12.5 → 6.6 MB, Laptops 30.5 → 13.2 MB, Laptop page 5.4 → 3.5 MB. Desktop Home 3.3 → 2.7 MB.
- Published to both prototype artifacts and verified byte-for-byte.

Still to do (small, I can do them after you say go):
| # | Item | Why it matters live |
|---|------|--------------------|
| 1 | Page titles: "Sciteka · Laptops", laptop page title = laptop name | Browser tabs, bookmarks, Google results |
| 2 | Meta description per page | The grey text under a Google result |
| 3 | Favicon (the key mark) + Open Graph image | The preview card when the link is shared on WhatsApp/LinkedIn |
| 4 | `404.html` in the site's style | Broken links land somewhere useful |
| 5 | Privacy note (what the email is used for, how to unsubscribe) | Needed before collecting any email; footer "Privacy policy" currently points to About |
| 6 | Laptops page on phone is still ~13 MB | Next lever: smaller thumbnail copies of tiles/drawings for cards (phase 2) |

## Stage 2 — Repository on GitHub

**Yes: a GitHub repo, and it is organised like our notes.** The standard is `docs/CONVENTIONS.md` and applies to this and every future project:
- Fixed top-level layout: `README.md`, `CHANGELOG.md`, `docs/`, `site/`, `tools/`, `.gitignore`.
- Lowercase kebab-case names, named by role not version (`card-pictures.js`, never `final-v2.js`).
- Notes numbered `NN-topic.md` in `docs/` (the 13 project notes + this one get copied in).
- One concern per file with a header comment; no secrets in code.
- Commits written as `type(area): what` (e.g. `fix(phone-bar): hide on scroll`); a branch per step (`step/launch-polish`); releases tagged `v1.0.0`.

Design analogy: the repo is the project's Figma file with full version history; a **commit** is a named version; a **branch** is a duplicated page to try a variation; **merging** brings the variation back. Where it breaks: Git compares text line by line, so it shows exactly which lines changed in code, but for images it only knows "changed".

Already prepared at `sciteka/`: the site (291 files, 38 MB), README, CHANGELOG, conventions, checks (`tools/checks/`), old build scripts parked in `tools/legacy-build/`.

Decision needed: **retire the legacy build scripts** and treat `site/` as the source of truth (recommended — the live site has moved past what they generate).

Steps only you can do (one at a time, when we get there): create/sign in to GitHub → create an empty repo (name + public/private) → authorise the push. Creating a repo is reversible (it can be deleted); making it public exposes all files and history.

Public vs private: public is free, works with every host, and doubles as portfolio evidence. Nothing secret is in the code (form keys used in the browser are designed to be public).

## Stage 3 — Hosting (recommendation: Cloudflare Pages)

| | Cloudflare Pages | Netlify (Free) | Vercel (Hobby) | GitHub Pages |
|---|---|---|---|---|
| Cost | Free | Free | Free | Free |
| Bandwidth | Unlimited | Metered by credits (300/month; 20 credits per GB) | 100 GB guideline | 100 GB soft limit |
| Deploys | 500 builds/month | 15 credits each | Not checked (ruled out on licence) | 10 builds/hour soft |
| Commercial use | Allowed | Allowed | Personal, non-commercial only | Not for business/commerce sites |
| Built-in forms | No (use a form service) | Yes, Netlify Forms, free | No | No |
| Room to "try new things" | Workers/Functions, D1 database, R2 storage, free Web Analytics | Functions, AI features | Serverless functions | None (static only) |

Why Cloudflare Pages: the site is image-heavy (3–13 MB per first visit). On Netlify's free credits, 10 deploys use 150 of 300 credits, leaving ~7.5 GB ≈ roughly 1,000 phone home-page visits a month (my arithmetic from the published rates). Cloudflare has no bandwidth cap, allows commercial use, and adds server-side tools later without moving host.

Trade-off: Netlify is simpler for forms (one HTML attribute). With Cloudflare, forms go through a small outside service (stage 4) — about 10 lines of code, no server.

Config is minimal: the site is plain files, so "build command: none, output folder: `site`".

## Stage 4 — Making the two forms work

Both exist in the design but send nothing today.

**A. Report an error** (About → "Spotted a mistake?", linked from every laptop page)
- Service: **Web3Forms** free plan — 250 submissions/month, unlimited forms, sends each report to your email inbox. No dashboard on free; history 30 days.
- Changes: post the three fields + page URL; add an optional "your email" field so you can reply; hidden honeypot field against bots; keep the existing "Thanks, report received" state, plus an error state.
- Later option (phase 2, untested): a Cloudflare Function that also opens a GitHub Issue per report, so corrections are tracked publicly.

**B. Subscribe** (footer on all 6 pages: email + consent checkbox)
- Needs a newsletter service that stores the list, sends a confirmation email (double opt-in), handles unsubscribe, and sends the monthly digest.
- Options:
  - **Buttondown** — free up to 100 subscribers, then from $9/month. Clean, writer/developer-focused, plain HTML form posts directly.
  - **Kit** — free up to 10,000 subscribers; the free plan shows one Kit-managed recommendation slot.
- Changes: the → button submits; consent checkbox becomes required; states for sent / check your inbox / error.

Rule for both: the email address goes only to the chosen service; nothing is stored on the site itself.

## Stage 5 — Launch checks

- Real-phone pass (iPhone + Android): loader, swipe strips, Laptops bar, forms.
- Paste the link into WhatsApp/LinkedIn to check the preview card.
- Cloudflare Web Analytics (free, no cookies) — optional.
- Custom domain (optional, paid yearly; price not checked yet — I'll look it up when we get there): buy, then point it at Cloudflare. Without one, the site lives at a free `*.pages.dev` address.
- Tag `v1.0.0` and add a CHANGELOG entry.

## Decisions (7 Dec 2026)

1. Repo: **public**, name `sciteka`; detailed description written; no student-project tag anywhere in the repo.
2. Newsletter: **Kit**.
3. Legacy build scripts: **retired**; `site/` is the source of truth.
4. Host: **GitHub Pages** (confirmed). Original note: user asked whether GitHub Pages works. Answer: yes for this site — static files, 38 MB (limit 1 GB), non-commercial, 100 GB/month soft bandwidth, and both forms run through outside services so no host features are needed. One wrinkle: branch publishing only serves the repo root or `/docs`, and our `site/` folder isn't either, so publishing uses a small GitHub Actions workflow that uploads `site/` (to verify when writing it). Cloudflare Pages stays the fallback if traffic or server-side features ever need it; moving takes minutes because the repo is the source. Awaiting confirmation.

## Sources (checked 7 Dec 2026)
- Vercel plans and fair use: vercel.com/pricing, vercel.com/docs/plans/hobby
- Netlify credits and forms: docs.netlify.com (credit-based plans, billing FAQ), netlify.com/pricing, Netlify changelog 14 Apr 2026
- Cloudflare Pages: pages.cloudflare.com, developers.cloudflare.com/pages/platform/limits
- GitHub Pages limits: docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Web3Forms: web3forms.com/pricing; Formspree: help.formspree.io (account limits)
- Buttondown: buttondown.com/pricing, buttondown.com/llms.txt; Kit: help.kit.com (Kit Free / Newsletter plan)

## Launch finish (8–9 Dec 2026)
The user approved everything up front and asked for each step to be done and reported without waiting. Every change was tested locally (desktop 1440 px and phone 390 px, headless Chrome) and pushed; each push deployed through GitHub Actions.

**Forms and email**
- Subscribe: footer form posts to Kit form 10296648 (double opt-in, redirect to `?subscribed=1`). Field shows SENDING… while it works; on failure the email is given back. Back from the confirm link, a "You're subscribed" strip appears after the loader, hides after 6 s, and the flag is removed from the address. Tested end to end on the user's phone: worked.
- Kit settings: sender **Sciteka <sciteka.hello@gmail.com>** (new address, default for broadcasts and set on the form's confirmation email); time zone India (GMT+5:30); mailing address Reliance Cross Rd., Gandhinagar, Gujarat 382007, India. Kit's subscriber-facing favicon is paid, so no Kit picture was set; the Sciteka picture went on the Google account of sciteka.hello@gmail.com instead.
- Report an error: posts to **FormSubmit** (no account) through its private alias, so the inbox address is not in the code. Reports go to sukhmanpreet0402@gmail.com (the inbox reachable from this workspace). Web3Forms was dropped: it now needs an account sign-in on a site the browser extension could not act on. Optional reply email, honeypot, sending and failure states; laptop pages pre-fill the laptop name (`about.html?laptop=…#report`).

**Polish (items 1–4)**
- Favicon: mark C6d (three plates stacked on a blue tile, top plate in front). favicon.svg, favicon.ico with a hand-drawn 16 px frame, apple-touch-icon.png (180 px).
- Titles and descriptions on all six pages; `js/meta.js` gives each laptop and brand view its own title and description from the data.
- Share preview: og-image.png (1200 × 630: mark, headline, Framework Laptop 13 exploded drawing) plus Open Graph, Twitter card and canonical tags on every page.
- 404.html in the site's style (absolute `/sciteka/` paths, noindex); unknown laptop ids open it with the id named.

**Legal (items 5–7)**
- About › 06 Privacy: what leaves the browser (Google Fonts, Kit only on subscribe, FormSubmit only on a report, GitHub logs) and what stays (liked laptops, recent searches, loader flag). Footer "Privacy policy" links there.
- About › Made by: product photos credited to their makers with a takedown route; Contact names sciteka.hello@gmail.com.
- LICENSE.md: all rights reserved; third-party material listed (makers' photos, iFixit CC BY-NC-SA 3.0, Framework CAD CC BY 4.0, fonts, three.js).

**Quality (items 8–13)**
- Phone weight: hover-only drawings and the hidden list view no longer download on phones (`SC.hover`). Phone Laptops page 9.3 → 3.5 MB on first load (browser transfer sizes; the earlier 13–14.6 MB figures counted cached repeats).
- Home h1 (visually hidden); sitemap.xml (5 public pages); Liked is noindex. No robots.txt: crawlers only read it at the domain root, not under /sciteka/.
- Footer: the link under EXPLORE that was also called EXPLORE is now HOME. About › Sources rows are plain rows; only iFixit and Framework CAD link out.
- All 33 maker links checked: 31 unique pages work (Dell Store pages checked in Chrome behind a bot check). IdeaPad Slim 5i links to Lenovo's IdeaPad family page (no model page on Lenovo India).

**Decisions (items 14–17)**
- MacBook Pro 14 (M5): Apple replaced it with the 14-inch MacBook Pro with M6 on 27 Oct 2026 (same body; on sale in India from 6 Nov). The page says so (new `status_note` field); the data stays M5 until the next data round.
- Loader: desktop low path points raised; the stroke keeps about 77 px above the progress bar.
- Licence: all rights reserved (above).
- Visitor stats: not added (would break the privacy note's "no analytics"). Custom domain: not bought (costs money; user's call).

**Housekeeping (items 18–21)**
- Notes 01–13 copied into `docs/` (student-project tag removed). README updated. Legacy build scripts removed (still in git history). Release tagged `v1.0.0`.
- Live form check found a silent failure, fixed as **v1.0.1** (commit 4ff1462). FormSubmit answered "success" to the button's report, but no email ever arrived. Field-by-field tests: each field alone arrived; the full set arrived when `page` was the bare address; the same set with `page` ending in `#report` never arrived. The form now sends `location.origin + location.pathname`. Retest through the real button on the live site: email received in Gmail.
- Lesson for any form service: a "success" reply only means the service accepted the post. The test that counts is the message arriving in the inbox.

## Next round (when work resumes)
Items 2 and 4 were done on 9 Dec 2026; see 15-after-launch.md, which carries the current list.
1. MacBook Pro 14: update the entry to the M6 model (chip, memory, wireless, battery life; body unchanged).
2. Optional: move error reports to sciteka.hello@gmail.com (one new FormSubmit activation from that inbox, then swap the alias in `about.html`).
3. Optional: custom domain (e.g. sciteka.in) and a sending domain in Kit, which removes the free-address deliverability warning.
4. Laptop pages are addressed with `#id`, so search engines see one laptop page. Real per-laptop URLs would let each laptop appear in search.
5. Backlog from notes 11–13: key layouts for the earlier 23 laptops, second fan on dual-fan models, Galaxy Book6 Pro removal order and front image, batch 3 (blocked by nothing now that the site is on GitHub; the 512-file cap applied only to the artifact).


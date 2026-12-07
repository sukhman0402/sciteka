# 14 — Launch plan: GitHub → hosting → live forms

Status (7 Dec 2026, evening): repo live at github.com/sukhman0402/sciteka (public); site live at https://sukhman0402.github.io/sciteka/ via GitHub Pages (source: GitHub Actions); all 220 photos added; Kit account created. Next: Kit form, then wiring the two forms.
Facts about services were checked on official pages on 7 Dec 2026 (sources at the end). Prices and limits change; re-check before signing up.

## The route (5 stages)

1. **Polish** — last fixes that matter once strangers see the site (titles, link previews, weight). *Mostly mine.*
2. **Repository** — put `sciteka/` on GitHub as the single source of truth. *You create the account/repo; I prepare everything.*
3. **Hosting** — connect the repo to a host so every push publishes the site. *You click "connect"; I write the config.*
4. **Live forms** — make "Subscribe" and "Report an error" actually send. *You create two free accounts; I wire the code.*
5. **Launch checks** — real-phone test, link previews, analytics, optional custom domain.

Current stage: **1 (Polish)**, with stage 2 ready to go.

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

1. Repo: **public**, name `sciteka`; description written (no M.Des. mention anywhere in the repo).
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

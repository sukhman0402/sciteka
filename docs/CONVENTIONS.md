# Conventions · how code is organised (Sciteka, and every project from now on)

The repository mirrors the project notes: numbered decision documents, one subject per file, plain names. Anyone (including a future Claude session) can find where something lives from its name alone.

## 1 · Top-level layout
```
project-name/
├── README.md        what it is, how to run it, where things live
├── CHANGELOG.md     what changed, by round, newest first
├── docs/            the project notes: NN-topic.md + this file
├── site/            what gets published (for apps: src/)
├── tools/           scripts that help but are not published (checks, builds)
└── .gitignore       keeps secrets, caches and OS junk out
```
The hosting platform publishes `site/` only, so nothing in `docs/` or `tools/` ever goes live.

## 2 · File names
- **lowercase-kebab-case**, no spaces, no capitals, no special characters: `loader.js`, `touch-test-iphone.py`.
- **Name by role, not by date or version**: `mobile.css`, not `mobile-v3-final.css`. History lives in git, not in file names.
- **Docs are numbered like the notes**: `01-reference-analysis.md`, `13-mobile-round.md`. A new subject takes the next number.
- **Assets: subject id, then variant**, joined by an underscore: `dell-xps-14-da14260-2026_open.png`, `asus-rog-zephyrus-g14-2026-gu405_03.webp`. The id is the same one used in the data (`data/laptops.json`).
- **Pages by what they show**: `laptops.html` (the list), `laptop.html` (one laptop), `brands.html`, `about.html`.
- **Built pages are not committed**: anything a script in `tools/` generates from a source file (e.g. `laptop/<id>/` from `laptop.html`) is listed in `.gitignore` and rebuilt by the publish workflow, so there is one file to edit.

## 3 · Code
- **One concern per file**, named after it (`js/loader.js` = the loading screen). When a file starts doing two jobs, split it.
- **Every file opens with a short header comment**: what it does, and when and where it was approved (e.g. "approved 7 Dec 2026, see docs/13-mobile-round.md").
- **Comments explain why, not what**: "phones: too narrow to pass beside the quote, so the cursor leaves the screen" rather than "move x to 440".
- **No secrets in code**: API keys, form tokens and passwords live in the hosting platform's environment settings, never in the repository.

## 4 · Commits and history
- **One commit per approved step**, message in the form `type(area): what changed`:
  - `feat(loader): loading screen with heat-field stroke`
  - `fix(mobile): keep mm unit in one piece`
  - `docs(notes): record round 3 decisions`
  - types: `feat` (new), `fix` (repair), `docs`, `style` (visual-only), `refactor` (same behaviour, cleaner code), `chore` (housekeeping).
- **Branches**: `main` is always what is live. Work happens on `step/short-name` (e.g. `step/loader`), merged after approval. This matches the way we work: one step, review, approve, next.
- **Releases are tagged**: `v1.0.0` at launch; `v1.1.0` for a new feature round; `v1.0.1` for fixes only.

## 5 · Notes ↔ repository
- The project notes (claude.ai Project) and `docs/` hold the same documents. When a decision is recorded in the notes, the same file is updated in `docs/` in the same step's commit.
- `CHANGELOG.md` lists rounds in one line each and points to the doc that holds the detail.

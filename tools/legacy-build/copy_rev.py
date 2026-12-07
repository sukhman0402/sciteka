# Step 7b copy: approved friendlier lines, each fitted to the original's line count at 1440 px (measured in the browser)
HOME = [
 ("What it takes to open each laptop: every bottom cover at true relative size, with each screw drawn as its real head type.",
  "Before you reach for a screwdriver: every bottom cover at true relative size, and every screw drawn as the head it really has, so you know what you'll need."),
 ("Each drawing is checked against a published teardown. These are the ones we leaned on most; every page lists its sources in full.",
  "No guesswork: where a teardown is published, the drawing is checked against it. These helped most, and every page lists all its sources."),
 ("The six layers inside every laptop, top to bottom. Point at a layer, or at a number in the drawing, to light it up.",
  "Every laptop shares the same six layers. Point at one to see where it sits and what you'd touch inside."),
 ("Records from the catalogue, worked out from the spec sheets: the lightest, the biggest battery, the fastest screen.",
  "The standouts: the lightest, the biggest battery, the fastest screen, all from the makers' own spec sheets, so you compare like with like."),
]
LAPTOPS = [("Every laptop we've documented, each with a full exploded drawing.", "Every laptop we've taken apart on paper, so you can see inside before you choose.")]
LAPTOP = [
 ("Sciteka doesn't sell laptops. {{srcNote}}", "We don't sell laptops, so there's nothing to push. {{srcNote}}"),
 ("srcNote: 'Specs and parts from ' + L.sources.length + ' sources (manufacturer pages, service manuals, teardowns).',",
  "srcNote: 'Everything here comes from ' + L.sources.length + ' sources (manufacturer pages, service manuals, teardowns) you can check yourself.',"),
 ("From the processor to the last screw. Each group names its source, and blanks stay blank until a source confirms them.",
  "From the processor to the smallest screw, every group names its source; anything unconfirmed stays blank, never guessed."),
 ("Drawings are schematic: proportions and part order follow the sources, but they are not engineering drawings.",
  "These drawings help you understand, not build: proportions and part order follow the sources, but they aren't engineering drawings."),
]
ABOUT = [
 ("Each laptop page lists its own sources too. These are the kinds we use, and the terms they come with.",
  "No blind trust needed: these are the sources we use and their terms, and every laptop page lists its own."),
 # line 13: the licence note leaves the Sources section; the credit iFixit's CC BY-NC-SA licence requires moves into Credits
 ('<div style="margin-top: 24px; background: #F5F5F5; padding: 16px; display: grid; grid-template-columns: 156px 1fr; gap: 16px; align-items: start">\n<span style="font-weight: 500">Our drawings</span>\n<span style="font-size: 14px; line-height: 18.2px">Drawings that adapt iFixit material are shared under the same CC BY-NC-SA 3.0 terms, with credit to iFixit. Sciteka stays non-commercial for this reason. No manufacturer logos appear in any drawing.</span>\n</div>\n', ''),
 ("['Type', 'Inter Tight, IBM Plex Mono'],", "['Type', 'Inter Tight, IBM Plex Mono'], ['Teardown material', 'iFixit, CC BY-NC-SA 3.0 (shared on the same terms, non-commercial)'],"),
]
LIKED = [
 ("Laptops you've hearted, saved in this browser only. No account, nothing sent anywhere.", "Your shortlist, kept just for you. It lives in this browser only: no account, and nothing sent anywhere."),
 ("Tap the heart on any laptop to keep it here for later.", "Tap the heart on any laptop and it'll wait here for you."),
]
BRANDS = [("names.length + ' makers, ' + ALL.length + ' laptops.'", "names.length + ' makers, ' + ALL.length + ' laptops. Pick one to see everything we\\'ve taken apart from them.'")]
def apply(s, pairs, one):
    for a, b in pairs: s = one(s, a, b)
    return s

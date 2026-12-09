#!/usr/bin/env python3
"""Build one page per laptop: site/laptop/<id>/index.html, plus site/sitemap.xml.

Why: a page per address lets search engines list every laptop and gives link previews
(WhatsApp, LinkedIn) the right title, because those read the HTML without running scripts.

How: site/laptop.html is the only template. Each built page is a copy of it with
  - <base href="../../">, so every relative path (css/, js/, data/, img/) still resolves from two folders down,
  - <meta name="sc-laptop" content="<id>">, which tells the page which laptop to show,
  - its own <title>, description, canonical link and Open Graph tags.

The built folder is not committed (.gitignore): the publish workflow runs this script before upload.
Run it locally before previewing:  python3 tools/build-laptop-pages.py
"""
import html
import json
import re
import shutil
from pathlib import Path

ROOT_URL = 'https://sukhman0402.github.io/sciteka/'
SITE = Path(__file__).resolve().parent.parent / 'site'
PAGES = ['', 'laptops.html', 'brands.html', 'about.html']   # public pages listed in the sitemap besides the laptops


def full(l):   # same rule as js/meta.js: brand first unless the name already starts with it
    return l['name'] if l['name'].lower().startswith(l['brand'].lower()) else l['brand'] + ' ' + l['name']


def sub(pattern, repl, text, count_expected):
    out, n = re.subn(pattern, repl, text)
    if n != count_expected:
        raise SystemExit(f'build-laptop-pages: expected {count_expected} match(es) for {pattern!r}, found {n}')
    return out


def build_page(template, l):
    a = lambda t: html.escape(t, quote=True)
    url = f"{ROOT_URL}laptop/{l['id']}/"
    title = f"{full(l)} taken apart · Sciteka"
    desc = f"Exploded drawing of the {full(l)}: {len(l['parts'])} parts in assembly order, with specifications and sources."
    p = sub(r'<meta charset="utf-8">', f'<meta charset="utf-8"><base href="../../"><meta name="sc-laptop" content="{a(l["id"])}">', template, 1)
    p = sub(r'<title>[^<]*</title>', f'<title>{a(title)}</title>', p, 1)
    p = sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{a(desc)}">', p, 1)
    p = sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', p, 1)
    p = sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', p, 1)
    p = sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{a(title)}">', p, 1)
    p = sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{a(desc)}">', p, 1)
    return p


def build_sitemap(laptops):
    urls = [ROOT_URL + p for p in PAGES] + [f"{ROOT_URL}laptop/{l['id']}/" for l in laptops]
    rows = '\n'.join(f'  <url><loc>{u}</loc></url>' for u in urls)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<!-- Built by tools/build-laptop-pages.py: the public pages, then one address per laptop.\n'
            '     brands.html#<maker> views share one address, so brands.html is listed once. -->\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f'{rows}\n</urlset>\n')


def main():
    template = (SITE / 'laptop.html').read_text(encoding='utf-8')
    laptops = json.loads((SITE / 'data' / 'laptops.json').read_text(encoding='utf-8'))['laptops']
    out = SITE / 'laptop'
    if out.exists():
        shutil.rmtree(out)   # start clean so a removed laptop leaves no page behind
    for l in laptops:
        d = out / l['id']
        d.mkdir(parents=True)
        (d / 'index.html').write_text(build_page(template, l), encoding='utf-8')
    (SITE / 'sitemap.xml').write_text(build_sitemap(laptops), encoding='utf-8')
    print(f'build-laptop-pages: {len(laptops)} laptop pages in site/laptop/, sitemap with {len(PAGES) + len(laptops)} addresses')


if __name__ == '__main__':
    main()

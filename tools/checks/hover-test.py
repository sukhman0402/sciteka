# Usage: serve the site folder (cd site && python3 -m http.server 8000), then: BASE=http://localhost:8000/ python3 tools/checks/hover-test.py
import os
BASE = os.environ.get("BASE", "http://localhost:8000/")
import asyncio
from playwright.async_api import async_playwright
COUNT="""(()=>{let n=0;const walk=rs=>{for(const r of rs){if(r.cssRules&&!r.selectorText)walk(r.cssRules);else if(r.selectorText&&r.selectorText.includes(':hover'))n++;}};for(const s of document.styleSheets){try{walk(s.cssRules)}catch(e){}}return n})()"""
async def probe(pg, sel, props):
  el=await pg.query_selector(sel)
  if not el: return f'{sel}: not found'
  await el.scroll_into_view_if_needed(); await pg.mouse.move(5,5); await pg.wait_for_timeout(300)
  before=await el.evaluate(f"e=>{{const c=getComputedStyle(e);return {props}.map(p=>c[p]).join(' / ')}}")
  bb=await el.bounding_box(); await pg.mouse.move(bb['x']+bb['width']/2, bb['y']+min(bb['height']/2,20)); await pg.wait_for_timeout(700)
  after=await el.evaluate(f"e=>{{const c=getComputedStyle(e);return {props}.map(p=>c[p]).join(' / ')}}")
  return f"{sel[:46]:46s} {'SAME' if before==after else 'CHANGED'}  {before}  ->  {after}"
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); errs=[]
    for w in (390,1440):
      ctx=await b.new_context(viewport={'width':w,'height':800}); pg=await ctx.new_page(); pg.on('pageerror',lambda e: errs.append(str(e)[:150]))
      for page in (['index','laptops','laptop','brands','liked','about'] if w>600 else []):
        await pg.goto(BASE+f'{page}.html' + ('#dell-xps-14-da14260-2026' if page=='laptop' else '')); await pg.wait_for_timeout(2200)
        print(w, page, 'hover rules left:', await pg.evaluate(COUNT))
      await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(2500)
      for sel,props in [('a.uc','["color"]'),('a.m-brandall' if w<600 else 'a[href="laptops.html#use-Gaming"]','["backgroundColor"]'),('.m-chips button, div[style*="flex-wrap"] > button[style*="border: 1px solid"]','["backgroundColor","color"]'),('.pc','["backgroundColor"]'),('a.hl[style*="flex-direction"]','["color"]')]:
        print('  ', w, await probe(pg, sel, props))
      await ctx.close()
    print('errors', errs); await b.close()
asyncio.run(m())

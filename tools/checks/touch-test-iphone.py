# Usage: serve the site folder (cd site && python3 -m http.server 8000), then: BASE=http://localhost:8000/ python3 tools/checks/touch-test-iphone.py
import os
BASE = os.environ.get("BASE", "http://localhost:8000/")
import asyncio,re
from playwright.async_api import async_playwright
CSS=open('/home/claude/site/fonts/f.css').read(); CSS=re.sub(r'url\(([^)]+)\)',lambda m:'url(http://localhost:8767/fonts/'+m.group(1)+')',CSS)
async def font(route):
  fn=route.request.url.split('/fonts/')[-1]; await route.fulfill(status=200,body=open('/home/claude/site/fonts/'+fn,'rb').read(),headers={'Content-Type':'font/woff2','Access-Control-Allow-Origin':'*'})
async def swipe(cdp, x0, y0, x1, y1, steps=10):
  await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
  for i in range(1,steps+1):
    await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/steps,'y':y0+(y1-y0)*i/steps}]}); await asyncio.sleep(0.016)
  await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
async def m():
  async with async_playwright() as p:
    dev=p.devices['iPhone 13']
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(**{k:v for k,v in dev.items() if k!='default_browser_type'})
    await ctx.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(status=200,content_type='text/css',body=CSS)); await ctx.route('http://localhost:8767/fonts/*.woff2',font)
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:150]))
    cdp=await ctx.new_cdp_session(pg)
    res=[]
    def ok(name,cond,info=''): res.append(('PASS' if cond else 'FAIL')+'  '+name+(('  · '+str(info)) if info else ''))
    await pg.goto(BASE+'index.html'); await pg.wait_for_timeout(800)
    ok('loading screen shows on first visit', await pg.evaluate("!!document.getElementById('sc-loader')"))
    await pg.wait_for_timeout(4200)
    ok('loading screen gone, page usable', await pg.evaluate("!document.getElementById('sc-loader')"))
    vw=await pg.evaluate("innerWidth"); ok('viewport', True, f'{vw}×{await pg.evaluate("innerHeight")}, touch={await pg.evaluate("navigator.maxTouchPoints")}')
    await pg.tap('.mh-menu'); await pg.wait_for_timeout(500)
    ok('tap menu opens drawer', await pg.evaluate("(()=>{const d=document.querySelector('.mh-drawer');return !!d&&getComputedStyle(d).visibility!=='hidden'&&d.getBoundingClientRect().right>0&&document.documentElement.classList.contains('mh-lock')})()"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
    await pg.tap('[data-hs-btn]'); await pg.wait_for_timeout(500)
    ok('tap search opens panel', await pg.evaluate("(()=>{const d=document.querySelector('.mh-search');return !!d&&getComputedStyle(d).visibility!=='hidden'})()"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
    # hero: swipe left changes layout
    before=await pg.evaluate("[...document.querySelectorAll('section#explore form + div button')].findIndex(b=>/background: #111111/i.test(b.getAttribute('style')||''))")
    await swipe(cdp, 300, 380, 80, 385); await pg.wait_for_timeout(700)
    after=await pg.evaluate("[...document.querySelectorAll('section#explore form + div button')].findIndex(b=>/background: #111111/i.test(b.getAttribute('style')||''))")
    ok('hero: finger swipe changes layout', after!=before, f'dot {before} → {after}')
    ok('hero: swipe did not open a laptop', pg.url.endswith('index.html'))
    # vertical swipe scrolls the page
    y0=await pg.evaluate("scrollY"); await swipe(cdp, 195, 600, 195, 200); await pg.wait_for_timeout(600)
    ok('vertical swipe scrolls the page', await pg.evaluate("scrollY")>y0, f'scrollY {y0} → {await pg.evaluate("scrollY")}')
    # card picture strip: finger swipe scrolls pictures, does not navigate
    await pg.evaluate("(()=>{const e=[...document.querySelectorAll('h2')].find(h=>h.textContent==='By brand');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-60)})()"); await pg.wait_for_timeout(700)
    r=await pg.evaluate("(()=>{const e=document.querySelector('section .pc .pc-pics').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2]})()")
    await swipe(cdp, r[0]+60, r[1], r[0]-80, r[1]+3); await pg.wait_for_timeout(900)
    ok('card pictures: finger swipe moves to next picture', await pg.evaluate("document.querySelector('section .pc .pc-pics').scrollLeft")>40, f'scrollLeft {await pg.evaluate("document.querySelector(\'section .pc .pc-pics\').scrollLeft")}')
    ok('card pictures: swipe did not navigate', pg.url.endswith('index.html'))
    ir=await pg.evaluate("(()=>{const e=document.querySelector('section .pc .pc-info');e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()"); await pg.wait_for_timeout(300)
    await pg.touchscreen.tap(ir[0], ir[1]); await pg.wait_for_timeout(1200)
    ok('tap a card opens the laptop', 'laptop.html#' in pg.url, pg.url.split('/')[-1])
    # overflow on every page
    for u in ['index.html','laptops.html','laptop.html#lenovo-legion-pro-5i-gen-10-16iax10','brands.html','brands.html#asus','liked.html','about.html']:
      await pg.goto(BASE+''+u); await pg.wait_for_timeout(2500)
      sw=await pg.evaluate("document.documentElement.scrollWidth")
      ok(f'no sideways scroll: {u.split("#")[0]}', sw<=vw+1, f'width {sw}')
    # laptops page: bar hides on scroll down via finger, returns on scroll up
    await pg.goto(BASE+'laptops.html'); await pg.wait_for_timeout(2500)
    for i in range(3): await swipe(cdp, 195, 650, 195, 250); await pg.wait_for_timeout(300)
    hid=await pg.evaluate("document.documentElement.classList.contains('lbar-hide')")
    await swipe(cdp, 195, 300, 195, 380); await pg.wait_for_timeout(500)
    back=not await pg.evaluate("document.documentElement.classList.contains('lbar-hide')")
    ok('Laptops bar hides on swipe up (scroll down) and returns on swipe down', hid and back, f'hidden={hid}, back={back}')
    print('\n'.join(res)); print('errors', errs); await b.close()
asyncio.run(m())

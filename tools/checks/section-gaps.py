# Usage: serve the site folder (cd site && python3 -m http.server 8000), then: BASE=http://localhost:8000/ python3 tools/checks/section-gaps.py
import os
BASE = os.environ.get("BASE", "http://localhost:8000/")
import asyncio, json
from playwright.async_api import async_playwright
JS=r"""(()=>{
 const root=document.querySelector('header').parentElement;
 const blocks=[...root.children].filter(e=>e.offsetHeight>0 && !['HEADER','SCRIPT','STYLE'].includes(e.tagName) && getComputedStyle(e).position!=='fixed');
 const ink=(el)=>{let top=1e9,bot=-1e9;const w=document.createTreeWalker(el,NodeFilter.SHOW_ELEMENT);let n=el;
   const vis=(e)=>{const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none'&&e.offsetHeight>0};
   while(n){ if(vis(n)){const r=n.getBoundingClientRect();const cs=getComputedStyle(n);
      const painted=(n.childElementCount===0&&(n.textContent.trim()||['IMG','CANVAS','SVG','INPUT','BUTTON'].includes(n.tagName)))||(cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='rgb(255, 255, 255)')||cs.borderTopWidth!=='0px'||cs.borderBottomWidth!=='0px';
      if(painted&&r.height>0){top=Math.min(top,r.top);bot=Math.max(bot,r.bottom);} }
     n=w.nextNode(); }
   return [top+scrollY,bot+scrollY];};
 const out=[];let prev=null;
 for(const b of blocks){const [t,bt]=ink(b);const h=b.querySelector('h1,h2');const label=(h?h.textContent:(b.getAttribute('class')||b.tagName)).trim().slice(0,30);
   const bg=getComputedStyle(b).backgroundColor;
   if(prev) out.push([prev.label+' → '+label, Math.round(t-prev.bot), prev.bg!=='rgba(0, 0, 0, 0)'||bg!=='rgba(0, 0, 0, 0)']);
   prev={label,bot:bt,bg};}
 return out;})()"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await b.new_page(viewport={'width':390,'height':800})
    for page in ['index','laptops','laptop','brands','liked','about']:
      await pg.goto(BASE+f'{page}.html' + ('#dell-xps-14-da14260-2026' if page=='laptop' else '')); await pg.wait_for_timeout(2500)
      print('==',page)
      for lab,g,bg in await pg.evaluate(JS): print(f'   {g:5d}px  {"(coloured edge) " if bg else ""}{lab}')
    await b.close()
asyncio.run(m())

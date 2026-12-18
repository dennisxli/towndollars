"""Run with Python Playwright and Chromium. Set CHROMIUM_PATH for a system browser.""" 
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as ctx:
 b=ctx.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 for w,h in [(1280,870),(390,844),(320,680),(850,780),(844,390),(1878,950)]:
  errors=[]
  p=b.new_page(viewport={'width':w,'height':h},color_scheme='dark' if w==850 else 'light',has_touch=w<=390)
  p.set_default_timeout(3000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  url=(Path(__file__).resolve().parents[1]/'index.html').as_uri()
  p.goto(url);p.evaluate("document.fonts.ready")
  assert p.locator("header").bounding_box()["height"]<=118
  def check(want,anchor=False):
   p.wait_for_timeout(85)
   state=p.evaluate('''()=>[...document.querySelectorAll("header [aria-current]")].map(a=>a.hash.slice(1))''')
   assert state==([want] if want else []),(w,want,state,p.url,p.evaluate('scrollY'))
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
   assert not errors,errors
   if anchor:
    y=p.locator('#'+want).bounding_box()['y']
    assert -1<=y<h*.56,(w,want,y)
   assert p.evaluate('''[...document.querySelectorAll("main:focus,section:focus,article:focus")].every(x=>getComputedStyle(x).outlineStyle=="none")''')
  def go(id):
   el=p.locator('header a[href="#'+id+'"]')
   el.tap() if w<=390 else el.click()
   check(id,True)
  check(None)
  assert p.evaluate('getComputedStyle(taxRoute).textDecorationLine')=='none'
  p.hover('#taxRoute');check(None)
  go('receipt');go('budget');go('municipalities');go('about')
  p.go_back();check('municipalities',True)
  p.go_forward();check('about',True)
  go('deadlines');go('budget')
  p.evaluate('document.querySelector("#services").scrollIntoView()');check(None)
  go('budget');p.evaluate('window.scrollBy(0,230)');check('budget')
  p.evaluate('window.scrollTo(0,0)');check(None)
  p.evaluate('window.scrollTo(0,140)');check('receipt')
  go('receipt');p.click('.brand');check(None)
  p.locator('nav a[href="#receipt"]').focus();p.keyboard.press('Tab')
  assert p.evaluate('document.activeElement===taxRoute&&getComputedStyle(taxRoute).outlineStyle!="none"')
  p.keyboard.press('Enter');check('budget',True)
  p.goto(url+'#about');check('about',True)
  p.reload();check('about',True)
  p.click('#changeTown');p.keyboard.press('Escape');check('about')
  p.click('#changeTown');p.select_option('#townSelect','glastonbury');check(None)
  p.click('#viewWest');check(None)
  print('PASS',w,h,flush=True);p.close()

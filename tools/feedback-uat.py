"""Run with Python Playwright. All network requests are intercepted."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as ctx:
 b=ctx.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 for w in [390,1280,320,850]:
  p=b.new_page(viewport=dict(width=w,height=850),color_scheme='dark' if w==850 else 'light',reduced_motion='reduce')
  p.set_default_timeout(3000)
  calls=[];errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   if r.request.url.endswith('/api/feedback'):
    calls.append(r.request.post_data_json)
    r.fulfill(status=503 if len(calls)==1 else 200,json={'accepted':True})
   elif r.request.resource_type=='document':
    r.fulfill(path=str(Path(__file__).resolve().parents[1]/'index.html'),content_type='text/html')
   else:r.abort()
  p.route('**/*',route)
  p.goto('https://towndollars.com/#municipalities')
  l=p.locator
  l('footer a[href="#feedback"]').click()
  p.wait_for_function("document.title.startsWith('Share feedback')")
  p.goto('https://towndollars.com/#corrections')
  p.wait_for_url('**/#feedback')
  l('#feedbackForm').wait_for()
  btn=l('#sendFeedback').bounding_box()
  assert l('#feedback details').bounding_box()['y']-btn['y']-btn['height']>=16
  assert abs(l('#feedbackConsent').bounding_box()['y']-l('.feedbackPermission').bounding_box()['y'])<8
  assert l('#feedbackConsent').bounding_box()['height']<=24
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  l('#sendFeedback').click();assert not calls
  for category in ['Suggestion','Correction','Feedback']:
   l(f'input[value="{category}"]').check()
   l('#topic').select_option('Accessibility')
   l('#suggestion').fill('Some <b>plain text</b>')
   l('#feedbackName').fill('Demo Tester')
   l('#feedbackEmail').fill('bad@example')
   l('#feedbackConsent').check()
   l('#sendFeedback').click();assert len(calls)=={'Suggestion':0,'Correction':2,'Feedback':3}[category]
   l('#feedbackEmail').fill('uat@example.invalid')
   l('#feedbackConsent').uncheck();l('#sendFeedback').click()
   assert 'Demo Tester' not in l('#printedNote').text_content() and '@' not in l('#printedNote').text_content()
   assert not l('#note b').count()
   l('#feedbackConsent').check()
   if not calls:
    l('#sendFeedback').click();l('#feedbackResult').filter(has_text='couldn’t').wait_for()
    assert l('#suggestion').input_value()
   l('#sendFeedback').click();l('#feedbackResult').filter(has_text='Thanks').wait_for()
   assert not l('#feedbackEmail').input_value() and not l('#feedbackConsent').is_checked()
   assert calls[-1]['category']==category and calls[-1]['consent']
  assert len(calls)==4 and calls[0]==calls[1] and len(set(c['receipt'] for c in calls))==3
  assert not errors,errors
  print(w,'PASS',flush=True)
  p.close()

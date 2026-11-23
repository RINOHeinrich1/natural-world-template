from playwright.sync_api import sync_playwright
from html import escape
from pathlib import Path

with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':800,'height':700},device_scale_factor=1)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  base=Path(__file__).resolve().parents[1]
  bundle=(base/'dist/index.js').read_text()
  smoke=(base/'smoke.html').read_text().replace('<script src="./dist/index.js"></script>', '<script>'+bundle+'</script>')
  page.set_content('<iframe id="embed" scrolling="no" style="border:0;width:100%;height:600px;overflow:hidden" srcdoc="'+escape(smoke,quote=True)+'"></iframe>')
  frame=page.frame_locator('iframe#embed')
  host=frame.locator('onirtech-template-natural-world')
  frame.locator('.nw-hero h1').wait_for()
  dims=host.evaluate('e=>({hostHeight:e.clientHeight,scrollHeight:e.scrollHeight,scrollTop:e.scrollTop,scrollable:getComputedStyle(e).overflowY, frameClass:e.className})')
  print('DIMENSIONS',dims)
  assert dims['scrollHeight']>dims['hostHeight']+1000, dims
  assert dims['scrollable']=='auto', dims
  page.mouse.move(350,350)
  page.mouse.wheel(0,1100)
  page.wait_for_timeout(350)
  pos=host.evaluate('e=>e.scrollTop')
  print('WHEEL_SCROLL_TOP',pos)
  assert pos>200, pos
  reports=frame.locator('body').evaluate('()=>window._sizeReports')
  print('RESIZE_REPORTS',reports[:4])
  assert any(x>1200 for x in reports), reports
  # Activate legal route, ensure proper document and return
  frame.locator('.nw-footer-legal-link').first.click(timeout=10000)
  frame.locator('.nw-legal-article h1').wait_for()
  heading=frame.locator('.nw-legal-article h1').inner_text()
  print('LEGAL_HEADING',heading)
  assert heading=='Politique de confidentialité'
  assert frame.locator('.nw-legal-block').count()>0
  assert host.evaluate('e=>e.scrollTop')<10
  frame.locator('.nw-legal-back').click()
  assert frame.locator('.nw-hero h1').count()==1
  # Identity, chat, send, finish
  frame.locator('.nw-identity-form input[name=nom]').fill('Utilisateur Exemple')
  frame.locator('.nw-identity-form input[name=email]').fill('test@example.org')
  frame.locator('.nw-identity-form button[type=submit]').click()
  frame.locator('.nw-chat-live').wait_for()
  frame.locator('.nw-chat-compose textarea').fill('Bonjour, je souhaite participer')
  frame.locator('.nw-chat-compose button').click()
  sent=frame.locator('body').evaluate('()=>window._sent')
  assert sent==['Bonjour, je souhaite participer'],sent
  frame.locator('.nw-close-chat').click()
  assert frame.locator('.nw-chat-ended').count()==1
  print('BROWSER_FLOW_OK')
  print('JS_ERRORS',errors)
  assert not errors,errors
  # Mobile viewport
  page.set_viewport_size({'width':390,'height':700})
  page.set_content('<iframe id="embed" scrolling="no" style="border:0;width:100%;height:600px;overflow:hidden" srcdoc="'+escape(smoke,quote=True)+'"></iframe>')
  frame=page.frame_locator('iframe#embed')
  host=frame.locator('onirtech-template-natural-world')
  frame.locator('.nw-hero h1').wait_for()
  page.mouse.move(190,360)
  page.mouse.wheel(0,800)
  page.wait_for_timeout(250)
  print('MOBILE_SCROLL_TOP',host.evaluate('e=>e.scrollTop'))
  assert host.evaluate('e=>e.scrollTop')>0
  page.screenshot(path=str(base/'preview-webcomponent-1.0.3.png'))
  browser.close()

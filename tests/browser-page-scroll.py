from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
bundle=(base/'dist/index.js').read_text()
source=(base/'smoke.html').read_text().replace('<script src="./dist/index.js"></script>', '<script>'+bundle+'</script>')
source=source.replace('<body><onirtech-template-natural-world id="site"></onirtech-template-natural-world>', '<body><main class="chat-page template-page"><div class="template-host"><onirtech-template-natural-world id="site"></onirtech-template-natural-world></div></main>')
with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  for scenario,style,expected in [
    ('normal','html,body{height:auto!important;overflow:visible!important}',False),
    ('clipped','html,body{height:100%!important;overflow:hidden!important}.chat-page.template-page{height:100dvh;overflow:hidden;display:flex;flex-direction:column}.template-host{height:100%;overflow:hidden;width:100%}',True),
    ('clipped-child','html,body{height:auto!important;overflow:auto!important}.chat-page.template-page{height:100dvh;overflow:hidden;display:flex;flex-direction:column}.template-host{height:100%;overflow:hidden;width:100%}',True),
    ('scroll-parent','html,body{height:100%!important;overflow:hidden!important}.chat-page.template-page{height:100dvh;overflow:hidden;display:flex;flex-direction:column}.template-host{height:100%;overflow-y:auto;width:100%}',False)
  ]:
    page=browser.new_page(viewport={'width':820,'height':700})
    errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_content(source.replace('</head>',f'<style>{style}</style></head>'))
    host=page.locator('onirtech-template-natural-world')
    page.locator('.nw-hero h1').wait_for()
    page.wait_for_timeout(280)
    dims=host.evaluate('e=>({className:e.className,clientHeight:e.clientHeight,scrollHeight:e.scrollHeight,docScrollHeight:document.scrollingElement.scrollHeight, docClientHeight:document.scrollingElement.clientHeight,style:getComputedStyle(e).overflowY})')
    actual= 'nw-scroll-frame' in dims['className']
    print(scenario,dims,'errors',errors,flush=True)
    assert actual == expected, f'{scenario} fallback: {actual}, expected {expected}'
    if actual:
      page.mouse.move(400,330)
      page.mouse.wheel(0,1000)
      page.wait_for_timeout(500)
      y=host.evaluate('e=>e.scrollTop')
      print(scenario,'scrollTop',y)
      assert y > 200,(scenario,y)
      page.locator('.nw-footer-legal-link').first.click()
      assert page.locator('.nw-legal-article h1').inner_text()=='Politique de confidentialité'
      assert host.evaluate('e=>e.scrollTop')<15
    else:
      if scenario=='normal':
        page.mouse.move(400,330);page.mouse.wheel(0,1000);page.wait_for_timeout(250)
        assert page.evaluate('window.scrollY')>200
      if scenario=='scroll-parent':
        page.mouse.move(400,330);page.mouse.wheel(0,1000);page.wait_for_timeout(250)
        assert page.locator('.template-host').evaluate('e=>e.scrollTop')>200
    assert not errors,errors
    page.close()
  browser.close()
print('ALL_PAGE_SCROLL_SCENARIOS_OK')

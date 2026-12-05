"""Browser regression suite, no live ONIR-CMS/API or third-party media needed."""
from pathlib import Path
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[1]
bundle=(base/'dist/index.js').read_text()
source=(base/'smoke.html').read_text().replace('<script src="./dist/index.js"></script>','<script>'+bundle+'</script>')
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':390,'height':720})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(source)
    page.locator('.nw-hero h1').wait_for(timeout=5000)
    toggle=page.locator('.nw-menu-toggle')
    assert toggle.is_visible()
    assert not page.locator('.nw-nav').is_visible()
    toggle.click();assert toggle.get_attribute('aria-expanded')=='true'
    assert page.get_by_role('button',name='Notre mission').is_visible()
    page.get_by_role('button',name='Notre mission').click()
    assert toggle.get_attribute('aria-expanded')=='false'
    page.locator('.nw-floating-chat').click()
    page.wait_for_timeout(600)
    assert page.locator('.nw-conversation-section').evaluate('(e)=>e.getBoundingClientRect().top')<150
    # Legacy cover removed; new section is independently editable and reachable.
    page.evaluate('''()=>{_ctx.params={..._ctx.params,page_sections:[{id:'service',name:'Service',kind:'text',title:'Notre service',description:'Présentation',order:10},{id:'gallery2',kind:'photos',name:'Galerie',title:'Photos',items:[],order:20}],navigation:[{id:'link1',label:'Service',kind:'section',target_id:'service'},{id:'missing',label:'Lien mort',kind:'section',target_id:'removed'}]};_render();window.scrollTo(0,0)}''')
    assert page.locator('.nw-hero').count()==0
    assert page.locator('[data-onir-region="section:service"]').count()==1
    toggle.click();assert page.get_by_role('button',name='Service',exact=True).is_visible()
    assert page.get_by_role('button',name='Lien mort').count()==0
    page.get_by_role('button',name='Service',exact=True).click()
    # Identity and asynchronous enrichments preserve the existing editor and player.
    page.locator('.nw-floating-chat').click()
    page.locator('input[name=nom]').fill('Test')
    page.locator('input[name=email]').fill('test@example.org')
    page.locator('.nw-identity-form button[type=submit]').click()
    page.evaluate('''()=>{_ctx.state={..._ctx.state,messages:[{id:'m1',role:'assistant',content:'Réponse',medias:[],sourceEnrichment:'pending',sources:[{id:'s1',modelKey:'x',label:'Vidéo',fields:[{key:'file',label:'Film',type:'file',mime:'video/mp4',value:'https://example.com/film.mp4'}]}]}]};_render()}''')
    page.locator('.nw-source-pending').wait_for()
    page.locator('.nw-chat-compose textarea').fill('Brouillon non envoyé')
    page.evaluate('''()=>{window._video=document.getElementById('site').shadowRoot.querySelector('video');window._input=document.getElementById('site').shadowRoot.querySelector('textarea');const m=_ctx.state.messages[0];_ctx.state={..._ctx.state,messages:[{...m,sourceEnrichment:'completed',sources:[...m.sources,{id:'s2',modelKey:'x',label:'Complément',fields:[{key:'n',label:'Nombre',type:'number',value:0}]}]}]};_render()}''')
    assert page.locator('.nw-source-pending').count()==0
    assert page.locator('.nw-source-card').count()==2
    assert page.evaluate('''()=>{const r=document.getElementById('site').shadowRoot;return _video===r.querySelector('video')&&_input===r.querySelector('textarea')}''')
    assert page.locator('.nw-chat-compose textarea').input_value()=='Brouillon non envoyé'
    page.evaluate('''()=>{_ctx.state={..._ctx.state,typing:true};_render()}''')
    assert page.locator('.nw-send-button').is_disabled()
    page.evaluate('''()=>{_ctx.state={..._ctx.state,typing:false};_render()}''')
    assert page.locator('.nw-send-button').is_enabled()
    page.locator('.nw-send-button').click()
    assert page.evaluate('()=>_sent')==['Brouillon non envoyé']
    page.evaluate('''()=>{_ctx.state={..._ctx.state,activeConversationId:'test-b',messages:[]};_render()}''')
    assert page.locator('.nw-source-card').count()==0
    assert page.locator('.nw-chat-compose textarea').input_value()==''
    page.set_viewport_size({'width':1280,'height':800})
    assert not toggle.is_visible()
    assert page.locator('.nw-nav').is_visible()
    assert not errors,errors
    browser.close()
print('NATURAL_WORLD_BROWSER_OK')

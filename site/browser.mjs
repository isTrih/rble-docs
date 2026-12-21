import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {chromium} from 'playwright-core'
import AxeBuilder from '@axe-core/playwright'
import {languages,pages,url,base} from './catalog.mjs'
import {preview} from './preview.mjs'
import {clients,testFlight} from './downloads.mjs'

const server=preview()
const origin='http://127.0.0.1:'+server.port
const executablePath=process.env.CHROME_PATH ?? (process.platform==='darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined)
const browser=await chromium.launch({headless:true,executablePath})
mkdirSync('.test',{recursive:true})
try {
  const context=await browser.newContext({locale:'zh-CN',reducedMotion:'reduce'})
  // Verify copy without modifying the developer's clipboard.
  await context.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{window.copied=s}}})
  })
  const page=await context.newPage()
  page.setDefaultTimeout(6000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.name))
  page.on('request',r=>{if(new URL(r.url()).origin!==origin)errors.push('External resource')})
  page.on('console',m=>{if(m.type()==='error' && /Content Security Policy/.test(m.text())) errors.push('CSP')})
  const visit=async(lang,id,hash='')=>{
    const res=await page.goto(origin+url(lang,id)+hash)
    assert.equal(res?.status(),200,id)
    await page.evaluate(()=>document.fonts.ready)
  }
  const fit=async()=>{
    const excess=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
    assert(excess<=0,page.url()+' overflow '+excess+' at '+page.viewportSize().width)
  }
  const inspect=async name=>{
    await fit()
    await page.screenshot({path:'.test/'+name+'.png'})
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    for(const issue of violations){
      console.log(name,issue.id,issue.nodes[0]?.target,issue.nodes[0]?.failureSummary)
      errors.push(name+' '+issue.id)
    }
  }
  const set=width=>page.setViewportSize({width,height:width>760?920:820})
  // Both platform labels must work on every runner. Keep the main page
  // unmodified for the rest of the keyboard and responsive tests.
  for(const [platform,hint] of [['Win32','Ctrl K'],['MacIntel','⌘ K']]) {
    const sample=await context.newPage()
    await sample.addInitScript(value=>Object.defineProperty(navigator,'platform',{value}),platform)
    await sample.goto(origin+url('en',''))
    const expected='Search docs '+hint
    assert.equal((await sample.locator('.find').textContent()).trim(),expected)
    assert.equal(await sample.getByRole('button',{name:expected,exact:true}).count(),1)
    const result=await new AxeBuilder({page:sample}).withRules(['label-content-name-mismatch']).analyze()
    assert.equal(result.violations.length,0,platform)
    await sample.close()
  }
  for(const lang of languages) {
    const cn=lang==='zh'
    await page.emulateMedia({colorScheme:cn?'light':'dark'})
    await set(1440)
    await visit(lang)
    await inspect('home-'+lang)
    assert.deepEqual(await page.locator('.clients a').evaluateAll(nodes=>nodes.map(a=>a.href)),clients.map(c=>c.storage??c.original))
    assert.deepEqual(await page.locator('.download-meta a[rel="noreferrer"]').evaluateAll(nodes=>nodes.map(a=>a.href)),
      clients.map(c=>c.mirror).filter(Boolean))
    await page.locator('.primary a').first().click()
    await page.waitForURL(origin+url(lang,'downloads'))
    await inspect('downloads-'+lang)
    const iphone = page.locator('.package[aria-label="iPhone"]')
    assert.equal(await iphone.locator('a.primary-button').getAttribute('href'),testFlight)
    assert.equal(await iphone.locator('a[href^="#"]').getAttribute('href'),'#s6')
    for(const [i,c] of clients.entries()){
      const box=page.locator('.package').nth(i)
      assert.equal(await box.locator('.primary-button').getAttribute('href'),c.storage??c.original)
      assert.deepEqual(await box.locator('.actions a').evaluateAll(nodes=>nodes.map(a=>a.href)),[c.storage,c.mirror,c.original].filter(Boolean))
      await box.locator('summary').click()
      await box.locator('button.copy').click()
      assert.equal(await page.evaluate(()=>window.copied),c.sha256)
    }
    await visit(lang,'connect')
    await inspect('connect-'+lang)
    await visit(lang)
    await page.keyboard.press('Control+k')
    const q=page.locator('#query')
    for(const [term,dest] of [[cn?'下载':'download','downloads'],[cn?'按住说话':'push to talk','talk'],[cn?'公共置顶':'shared pins','chat'],[cn?'媒体缓存':'local media storage','chat'],['preview_disk','help'],[cn?'手机上通话':'Calls and the lock screen','mobile']]){
      await q.fill(term)
      await page.waitForFunction(path=>document.querySelector('#results a')?.pathname===path,url(lang,dest))
    }
    await q.fill(cn?'统一设置':'open settings')
    await page.waitForFunction(target=>document.querySelector('#results a')?.getAttribute('href')===target,
      url(lang,'desktop-guide')+'#s2')
    await q.fill(cn?'气泡 九宫格':'nine-slice')
    await page.waitForFunction(path=>document.querySelector('#results a')?.pathname===path,url(lang,'assets'))
    assert.equal(await page.locator('#results a').first().getAttribute('href').then(s=>s.split('#')[0]),url(lang,'assets'))
    await page.keyboard.press('ArrowUp')
    assert.equal(await page.locator('#results .chosen').count(),1)
    await page.keyboard.press('ArrowDown')
    await inspect('results-'+lang)
    await page.keyboard.press('Enter')
    await page.waitForURL(origin+url(lang,'assets')+'*')
    await page.locator('.snippet button').first().click()
    assert.equal(await page.evaluate(()=>window.copied),await page.locator('pre').first().innerText().then(s=>s.trimEnd()))
    await visit(lang,'latency')
    await inspect('guide-'+lang)
    for (const id of ['managed','roles','assets','license','wasm','admin','chat','help']) {
      await visit(lang,id)
      await inspect(id+'-'+lang)
    }
    await visit(lang,'latency')
    // Keep the existing device-test bookmark valid as the guide grows.
    const toc=page.locator('.toc a')
    assert.equal(await toc.nth(2).textContent(),cn?'真实设备验收':'Qualify physical devices')
    const section=await toc.last().getAttribute('href')
    assert.match(section,/^#s[1-9]\d*$/)
    await toc.last().click()
    const other=origin+url(cn?'en':'zh','latency')+section
    await page.waitForFunction(href=>document.querySelector('.language').href===href,other)
    await page.locator('.language').focus()
    await page.keyboard.press('Enter')
    await page.waitForURL(other)
    await set(390)
    await visit(lang)
    await inspect('phone-'+lang)
    await page.locator('.find').click()
    await q.fill('<img onerror=alert(0)>')
    await page.waitForFunction(()=>/没有找到|No matches/.test(document.querySelector('[role=status]').textContent))
    assert.equal(await page.locator('#results img').count(),0)
    await page.keyboard.press('Escape')
    await visit(lang,'downloads')
    await page.locator('.package summary').first().click()
    await inspect('downloads-phone-'+lang)
    const invite = iphone.locator('.primary-button')
    await invite.scrollIntoViewIfNeeded()
    const action = await invite.boundingBox()
    assert(action && action.width > 100 && action.x >= 0 && action.x + action.width <= 390)
    for (const [id,asset] of [['desktop-guide','desktop-settings.png'],['admin','desktop-groups.png'],['admin','voice-actions.png'],
      ['desktop-guide','voice-panel.png'],['desktop-guide','update-ready.png'],
      ['chat','pictures.png'],['chat','photo-stack.png'],['chat','photo-viewer.png'],['cosmetics','studio-bubble.png'],
      ['admin','manager.png'],['admin','desktop-members.png'],
      ['admin','desktop-permissions.png'],['chat','forum.png'],['account','reset.png'],
      ['admin','reset-confirm.png']]) {
      await visit(lang,id)
      const screenshot=page.locator(`a.screenshot[href$="/${asset}"] img`)
      await screenshot.scrollIntoViewIfNeeded()
      await screenshot.evaluate(image=>image.decode())
      const box=await screenshot.boundingBox()
      assert(box && box.width>180 && box.x>=0 && box.x+box.width<=390,id+' phone preview')
      assert(await screenshot.evaluate(img=>img.naturalWidth===Number(img.getAttribute('width')) &&
        img.naturalHeight===Number(img.getAttribute('height')) && !!img.alt),id+' local preview')
      await inspect(id+'-phone-'+lang)
    }
    await page.locator('article a[href="'+url(lang,'account')+'#s4"]').click()
    await page.waitForURL(origin+url(lang,'account')+'#s4')
    await page.locator('article a[href="'+url(lang,'admin')+'#s2"]').click()
    await page.waitForURL(origin+url(lang,'admin')+'#s2')
    await visit(lang,'roles','#s3')
    await inspect('permissions-'+lang)
    await page.locator('.language').click()
    await page.waitForURL(origin+url(cn?'en':'zh','roles')+'#s3')
    await page.locator('.menu').click()
    await page.locator('#topics [aria-current=page]').waitFor()
    await inspect('navigation-'+lang)
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('#topics').isVisible(),false)
    await page.locator('.local summary').click()
    await page.locator('.local a').first().click()
    await page.waitForURL('**/#s1')
    for(const w of [320,375,376,470,581,760,768,920,921,1024,1181,1280]){
      await set(w)
      for(const id of ['','downloads','connect','desktop-guide','mobile','chat','help','files','im','admin','latency','managed','media','roles','android']){
        await visit(lang,id)
        await fit()
      }
    }
    await set(320)
    for(const {id} of pages){
      await visit(lang,id)
      await fit()
    }
    console.log(lang,'search, anchors, keyboard, copy, navigation, 320–1440 px passed')
  }
  assert.equal((await page.goto(origin+base+'unlisted/')).status(),404)
  await inspect('404')
  assert.deepEqual(errors,[])
  console.log('No WCAG A/AA findings in sampled views, CSP violations, script errors or external requests')
} finally {
  await browser.close()
  server.stop(true)
}

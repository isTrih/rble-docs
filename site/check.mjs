import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import Ajv from 'ajv/dist/2020.js'
import {pages,base,url,canonical,snapshot,languages} from './catalog.mjs'
import {content,root} from './content.mjs'
import {clients,release,tag,version,build,iosBuild,testFlight} from './downloads.mjs'

const read=file=>readFileSync(join(root,file),'utf8')
const dist=file=>read('dist/'+file)
const books=content()
const byPath=new Map()
const targets=[]
const examples={}
const usedPaths=new Set()
const permissions=[]
const tags=['manrope.txt','lucide.txt','image-credits.txt','LICENSE.txt']
const apiExamples={wasm:'PluginScope',bots:'BotMessage',api:'Device',control:'IssueVoice',assets:'Cosmetic',messages:'SendMessage',music:'JukeboxCommandV1','config-cloud':'ConfigRule'}
const checkPrivate=(file,text)=>{
  // Never print the matched data.
  const unsafe=/(?:BEGIN [A-Z ]*PRIVATE KEY|(?:[?&](?:key|token|secret|signature)=\S+)|(?:gh[pousr]_|github_pat_)[a-z\d_]{16,}|(?:ASIA|AKIA)[0-9A-Z]{16}|Bearer [a-z\d_-]{32,}|rble-v1:[a-z\d_-]{43}|\/Users\/[^/]+\/|\/\.ssh\/|(?:\d{1,3}\.){3}\d{1,3})/gi
  for(const m of text.matchAll(unsafe)) {
    // A documented route template overlaps the case-insensitive Mac home path pattern.
    if(m[0]==='/users/{id}/' && /^\/api\/v1\/admin\/users\/\{id\}\/voice-(?:move|mute)(?=$|[\s<`.。])/.test(text.slice(m.index-'/api/v1/admin'.length)))continue
    if(!['127.0.0.1','0.0.0.0'].includes(m[0])) throw Error('Review sensitive data in '+file)
  }
}
checkPrivate('route','GET /api/v1/admin/users/{id}/voice-move')
checkPrivate('route','PUT /api/v1/admin/users/{id}/voice-mute')
for(const sample of ['/Users/example/file','/users/example/file','/api/v1/admin/users/example/voice-move','/api/v1/admin/users/example/voice-mute','/api/v1/admin/users/{id}/voice-mute/private'])
  assert.throws(()=>checkPrivate('private path',sample),/Review sensitive data/)
const collect=(path,html)=>{
  checkPrivate(path,html)
  assert(!byPath.has(path),'Duplicate route '+path)
  const anchors=new Set()
  byPath.set(path,anchors)
  new HTMLRewriter().on('*',{element(node){
    const id=node.getAttribute('id')
    if(id){assert(!anchors.has(id),'Duplicate anchor in '+path);anchors.add(id)}
    for(const attr of ['href','src']){
      const to=node.getAttribute(attr)
      if(to===null)continue
      assert(to.length>0 && /^(#|\/(?!\/)|https:\/\/)/.test(to),'Invalid link in '+path)
      const target=new URL(to,canonical+path)
      assert(!target.username&&!target.password,'Embedded credentials in '+path)
      if(target.origin===canonical) {
        assert(target.pathname.startsWith(base),'Outside Pages base in '+path)
        targets.push([path,target.pathname,target.hash.slice(1)])
      } else assert(node.tagName==='a','Unexpected external resource in '+path)
    }
  }}).transform(html)
  assert(anchors.has('content') && anchors.has('search'),'Missing landmarks in '+path)
  assert.equal(html.match(/<h1[> ]/g)?.length,1,path)
}
assert.equal(dist('desktop-v1.json'),read('site/assets/desktop-v1.json'))
assert.equal(tag,'desktop-v'+version+'-preview.'+build)
for(const c of clients) {
  assert(Number.isSafeInteger(c.bytes)&&c.bytes>0)
  if(c.platform!=='android'){
    const suffix=c.platform==='windows'?'windows-x64-setup.exe':'macos-arm64.pkg'
    assert.equal(c.file,'Rble-'+version+'-'+build+'-'+suffix)
    assert(c.original.endsWith('/releases/download/'+tag+'/'+c.file))
  }
}
const sitemap=dist('sitemap.xml')
const routes=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]))
assert.equal(routes.size,(pages.length+1)*languages.length)
const ids=pages.map(p=>p.id).sort()
assert.equal(new Set(ids).size,ids.length)
assert.deepEqual(pages.filter(p=>p.section===0).map(p=>p.id),
  ['intro','downloads','connect','desktop-guide','talk','mobile','chat','im','files','account','privacy','help'])
assert.deepEqual(clients.map(c=>[c.platform,c.arch]),[['windows','x64'],['macos','arm64'],['android','arm64']])
for(const lang of languages){
  assert.deepEqual(readdirSync(join(root,'guides',lang)).filter(n=>n.endsWith('.md')).map(n=>n.slice(0,-3)).sort(),ids)
  const data=dist('search-'+lang+'.json')
  checkPrivate('search-'+lang,data)
  const index=JSON.parse(data)
  assert.equal(index.length,pages.length)
  for(const id of ['',...ids]){
    const path=url(lang,id)
    const html=dist(path.slice(base.length)+'index.html')
    collect(path,html)
    assert(routes.has(canonical+path),path)
    assert(html.includes('rel="canonical" href="'+canonical+path+'"'),path)
    assert(html.includes('class="language" href="'+url(lang==='en'?'zh':'en',id)+'"'),path)
    if(!id || id==='downloads'){
      // Keep existing checksum and update bookmarks stable in both languages.
      const sections=books[lang].downloads.sections
      assert.match(sections[4].name,/核对下载文件|Verify your download/)
      assert.match(sections[5].name,/更新与其他设备|Updates and other devices/)
      assert.match(sections[6].name,/TestFlight/)
      assert(html.includes('href="'+(id?'':url(lang,'downloads'))+'#s6"'),path)
      assert.match(sections[7].name,/Apple Watch/)
      assert(html.includes('href="'+(id?'':url(lang,'downloads'))+'#s7"'),path)
      if(id==='downloads'){
        assert(html.includes('Apple Watch · watchOS 26+'),path)
        assert(html.includes('iPhone · TestFlight') && html.includes('iOS 18'),path)
        assert(Number.isSafeInteger(iosBuild) && iosBuild >= 28)
        assert(html.includes(version+(lang==='zh'?'（'+iosBuild+'）已开放公测':' ('+iosBuild+') is open for testing')),path)
        assert.match(testFlight,/^https:\/\/testflight\.apple\.com\/join\/[A-Za-z0-9]+$/)
        assert(html.includes('href="'+testFlight+'" class="primary-button" rel="noreferrer"'),path)
        assert(sections[6].text.includes('iOS 18'),path)
      }
      if(id==='downloads')assert(sections[6].text.includes(lang==='zh'?'本次测试不在法国提供':'This beta is not offered in France'))
      for(const c of clients){
        assert.match(c.sha256,/^[0-9a-f]{64}$/)
        if(c.platform==='android'){
          assert.equal(c.original,'https://chat.trih.top:64740/rble-media/media/releases/android/'+c.file)
          assert.match(c.file,/^Rble-\d+\.\d+\.\d+-\d+-android-arm64\.apk$/)
          assert(!c.mirror)
          const minimum=c.build>=13?'10+':'14+'
          assert(html.includes(id?'Android '+minimum+' · ARM64':minimum+' · ARM64 · APK'),path)
          if(id)assert.equal(sections[3].id,'s3')
        }else assert.equal(c.mirror,'https://all.hlmirror.com/'+c.original)
        assert.equal(html.split('href="'+(c.mirror??c.original)+'"').length,2)
        if(c.storage)assert.equal(html.split('href="'+c.storage+'"').length,2)
        if(id==='downloads'){
          assert(html.includes('href="'+c.original+'"') && html.includes('href="'+release+'"'))
          assert(html.includes('<code>'+c.sha256+'</code>'))
          assert(books[lang][id].html.includes(c.file),'Update the verification example for '+c.platform)
        }
      }
    }
    if(!id)continue
    const item=books[lang][id]
    const article=read(item.file)
    checkPrivate(item.file,article)
    const row=index.find(v=>v.path===path)
    assert.deepEqual(row,{path,title:item.title,group:item.group[lang],sections:item.sections},item.file)
    assert(html.includes(item.html) && html.includes('/'+item.file+'"'),item.file)
    assert.equal(html.includes('class="scope"'),item.planned||item.reference,item.file)
    for(const section of item.sections.slice(1))assert(byPath.get(path).has(section.id),path)
    if(item.upstream){
      const file='hugo/content/documentation/'+item.upstream
      const original=read(file)
      assert(html.includes('/'+snapshot+'/'+file),item.file)
      assert.equal(item.cc,original.includes('creativecommons.org/licenses/by-sa/2.5/'),item.file)
      assert(html.includes(item.cc?'creativecommons.org/licenses/by-sa/2.5/':base+'LICENSE.txt'),item.file)
    }
    if(id==='license')for(const t of tags)assert(html.includes(base+t),item.file)
    if(id==='roles') {
      const bits=[...article.matchAll(/^\| (\d+) \| `([A-Z_]+)` \| `(\d+)` \|/gm)].map(([,n,name,value])=>{
        assert.equal((1n<<BigInt(n)).toString(),value)
        return [name,Number(n)]
      })
      assert(bits.length>0)
      if(lang==='zh') permissions.push(...bits)
      else assert.deepEqual(bits,permissions)
    }
    for(const [,method,route] of article.matchAll(/`(GET|PUT|POST|PATCH|DELETE) (\/api\/v1\/[^`?]+)`/g))
      usedPaths.add(method.toLowerCase()+' '+route)
    const blocks=[...article.matchAll(/^```json\n([\s\S]+?)\n```$/gm)].map(m=>JSON.parse(m[1]))
    if(blocks.length || id in apiExamples){
      assert.equal(blocks.length,id==='assets'?2:1,item.file)
      assert(Object.hasOwn(apiExamples,id),item.file)
      if(id==='assets')assert.deepEqual(blocks.map(b=>b.kind),['chat_bubble','profile_background'])
      if(id==='config-cloud'){
        assert(Array.isArray(blocks[0]) && blocks[0].length===1,item.file)
        blocks[0]=blocks[0][0]
      }
      if(lang==='zh')examples[apiExamples[id]]=blocks
      else assert.deepEqual(examples[apiExamples[id]],blocks)
    }
  }
}
collect(base+'404.html',dist('404.html'))
for(const [path,to,hash] of targets) {
  if(!byPath.has(to))assert(!to.endsWith('/')&&existsSync(join(root,'dist',to.slice(base.length))),path+' -> '+to)
  if(hash)assert(byPath.get(to)?.has(hash),path+' -> '+to+'#'+hash)
}
console.log(`Checked ${byPath.size} HTML files, ${targets.length} internal links, both search indexes, sources and notices`)

const sibling=resolve(root,process.env.RBLE_CORE??'../rble')
const fromCore=name=>readFileSync(join(sibling,name),'utf8')
if(process.env.RBLE_CORE || existsSync(join(sibling,'accounts/openapi.json'))){
  assert.equal(read('site/release-public.txt'),fromCore('crates/rble-protocol/src/release-public.txt'))
  const api=JSON.parse(fromCore('accounts/openapi.json'))
  for(const [schema,name] of [['Register','password'],['Change','new_password'],['Reset','new_password']]) {
    const field=api.components.schemas[schema].properties[name]
    assert.deepEqual([field.minLength,field.maxLength],[8,128],schema)
  }
  const ajv=new Ajv({strict:false,validateFormats:false})
  for(const [schema,blocks] of Object.entries(examples)){
    const validate=ajv.compile({components:api.components,$ref:'#/components/schemas/'+schema})
    for(const example of blocks)if(!validate(example))throw Error(schema+' '+ajv.errorsText(validate.errors))
  }
  // Chat and member cards expose the same public title fields. Private
  // equipment adds ownership details that must not leak into either.
  const {MemberCards,Message}=api.components.schemas
  const title={id:1,asset_id:1,revision:1,label:'Rble'}
  for(const equipment of [Message.properties.equipment,MemberCards.properties.members.items.properties.equipment]){
    const validate=ajv.compile(equipment.properties.title.items)
    assert(validate({...title,image_only:true}))
    assert(validate({...title,text_only:true,color:'#274267',background_color:'#EDF5FFCC'}))
    assert(!validate({...title,grant_id:1}))
    assert(!validate({...title,background_color:'#123'}))
  }
  const roster=api.components.schemas.Preview.properties.members.items
  const entry=ajv.compile({components:api.components,...roster})
  const member={id:1,nickname:'Rble'}
  const portrait={avatar_asset_id:2,equipment:{}}
  assert(entry(member))
  assert(entry({...member,portrait,managed_mute:false}))
  assert(!entry({...member,managed_mute:0}))
  assert(!entry({...member,portrait:{...portrait,grant_id:1}}))
  const box=ajv.compile(api.components.schemas.Style.properties.text_box)
  assert(box({x:40,y:24,size:32}))
  assert(!box({x:0,y:0,size:0}))
  for(const lang of languages)for(const field of ['image_only','text_only','background_color','text_box']){
    assert(books[lang].assets.html.includes('<code>'+field+'</code>'),lang+' '+field)
  }
  for(const methodPath of usedPaths){
    const [method,route]=methodPath.split(' ')
    assert(api.paths[route]?.[method],methodPath)
  }
  const policy=fromCore('accounts/src/policy.rs')
  const bits=[...policy.matchAll(/const\s+([A-Z_]+)\s*=\s*1\s*<<\s*(\d+)/g)].map(([,s,n])=>[s,Number(n)])
  assert.deepEqual(bits,permissions)
  const descriptor=api.components.schemas.AssetDescriptor.properties
  const formats=[...descriptor.static_format.enum,...descriptor.animated_format.anyOf[0].enum]
  const validator=fromCore('accounts/src/cosmetics.rs')
  for(const format of formats){
    assert(validator.includes('"'+format+'"'),format)
    for(const lang of languages)assert(books[lang].assets.html.includes('<code>'+format+'</code>'),format)
  }
  console.log(`Checked ${bits.length} permissions, ${formats.length} formats, ${usedPaths.size} operations and ${Object.values(examples).flat().length} examples against the core`)
} else console.log('Standalone guide checks passed. Set RBLE_CORE to also check the API and Rust code.')

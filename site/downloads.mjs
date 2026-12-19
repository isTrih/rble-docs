// The website and both installed clients must agree on release bytes.
import {readFileSync} from 'node:fs'
import {createPublicKey,verify} from 'node:crypto'
import assert from 'node:assert/strict'
import {repo} from './catalog.mjs'

const read=file=>readFileSync(import.meta.dir+'/'+file,'utf8')
const trusted=createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',x:read('release-public.txt').trim()}})
const envelope=JSON.parse(read('assets/desktop-v1.json'))
const bytes=Buffer.from(envelope.payload,'base64url')
assert(verify(null,bytes,trusted,Buffer.from(envelope.signature,'base64url')),'Invalid desktop update signature')
const manifest=JSON.parse(bytes)
export const {version,build,expires,release:tag}=manifest
assert.equal(manifest.schema,1)
assert.equal(manifest.channel,'preview')
assert.match(version,/^\d+\.\d+\.\d+$/)
assert(Number.isSafeInteger(build)&&build>0)
assert.equal(tag,'desktop-v'+version+'-preview.'+build)
assert.equal(manifest.assets.length,2)
assert(Number.isSafeInteger(expires)&&Number.isSafeInteger(manifest.issued))
assert(expires>manifest.issued && expires-manifest.issued<=121*86400)
export const release=repo+'/releases/tag/'+tag
const desktop=[
  {platform:'windows',arch:'x64',name:'Windows',system:'Windows 10 22H2+',format:'EXE',suffix:'-setup.exe'},
  {platform:'macos',arch:'arm64',name:'Mac',system:'macOS 26+',format:'PKG',suffix:'.pkg'},
].map(client=>{
  const target=client.platform+'-'+client.arch
  const {file,sha256,size}=manifest.assets.find(a=>a.platform===target)
  assert.equal(file,'Rble-'+version+'-'+build+'-'+target+client.suffix)
  assert.match(sha256,/^[a-f0-9]{64}$/)
  assert(Number.isSafeInteger(size)&&size>=1024**2&&size<=160*1024**2)
  const original=repo+'/releases/download/'+tag+'/'+file
  return {...client,build,file,sha256,bytes:size,original,mirror:'https://all.hlmirror.com/'+original}
})

// Keep the public page and the app update feed on the same signed artifacts.
export const storage='https://chat.trih.top:64740/rble-media/media/releases/'
const data=JSON.parse(read('assets/updates-v2.json'))
const payload=Buffer.from(data.payload,'base64url')
assert(verify(null,payload,trusted,Buffer.from(data.signature,'base64url')),'Invalid storage update signature')
export const channel=JSON.parse(payload)
assert.equal(channel.schema,2)
assert.equal(channel.channel,'preview')
assert.equal(channel.packages.length,3)
assert(Number.isSafeInteger(channel.expires)&&Number.isSafeInteger(channel.issued))
assert(channel.expires>channel.issued && channel.expires-channel.issued<=121*86400)
for (const client of desktop) {
  const app=channel.packages.find(p=>p.platform===client.platform+'-'+client.arch)
  assert.equal(app.build,client.build)
  assert.equal(app.version,version)
  assert.deepEqual(app.full,{file:client.file,size:client.bytes,sha256:client.sha256})
  client.storage=storage+'desktop/'+client.file
}
const android=channel.packages.find(p=>p.platform==='android-arm64')
const apk=android.full
assert.match(android.version,/^\d+\.\d+\.\d+$/)
assert(Number.isSafeInteger(android.build)&&android.build>0)
assert.equal(apk.file,'Rble-'+android.version+'-'+android.build+'-android-arm64.apk')
assert.match(apk.sha256,/^[a-f0-9]{64}$/)
assert(Number.isSafeInteger(apk.size)&&apk.size>1024**2&&apk.size<=160*1024**2)
export const clients=[...desktop,{
  platform:'android',name:'Android',system:'Android 14+',arch:'arm64',format:'APK',build:android.build,
  file:apk.file,original:storage+'android/'+apk.file,bytes:apk.size,sha256:apk.sha256,
}]

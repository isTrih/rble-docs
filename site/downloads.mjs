// The website and both installed clients must agree on release bytes.
import {readFileSync} from 'node:fs'
import {createPublicKey,verify} from 'node:crypto'
import assert from 'node:assert/strict'
import {repo} from './catalog.mjs'

// Set this only after App Store Connect confirms external distribution.
export const iosBuild=29
export const testFlight='https://testflight.apple.com/join/W538hPEy'
const read=file=>readFileSync(import.meta.dir+'/'+file,'utf8')
const trusted=createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',x:read('release-public.txt').trim()}})
function signed(file,schema) {
  const raw=read('assets/'+file)
  assert(Buffer.byteLength(raw)<=32768)
  const envelope=JSON.parse(raw)
  assert.deepEqual(Object.keys(envelope).sort(),['payload','signature'])
  const bytes=Buffer.from(envelope.payload,'base64url')
  const signature=Buffer.from(envelope.signature,'base64url')
  assert.equal(bytes.toString('base64url'),envelope.payload)
  assert.equal(signature.toString('base64url'),envelope.signature)
  assert(verify(null,bytes,trusted,signature),'Invalid update signature in '+file)
  const value=JSON.parse(bytes)
  assert.equal(value.schema,schema)
  assert.equal(value.channel,'preview')
  assert(Number.isSafeInteger(value.expires)&&Number.isSafeInteger(value.issued))
  assert(value.issued>0 && value.issued<=Date.now()/1000+900)
  assert(value.expires>value.issued && value.expires-value.issued<=121*86400)
  return value
}
const manifest=signed('desktop-v1.json',1)
export const {version,build,expires,release:tag}=manifest
assert.match(version,/^\d+\.\d+\.\d+$/)
assert(Number.isSafeInteger(build)&&build>0)
assert.equal(tag,'desktop-v'+version+'-preview.'+build)
assert.equal(manifest.assets.length,2)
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
export const feeds = new Map([
  ['updates-v2.json',signed('updates-v2.json',2)],
  ['updates-preview-v3.json',signed('updates-preview-v3.json',3)]
])
export const channel=feeds.get('updates-preview-v3.json')
const legacy=feeds.get('updates-v2.json')
assert.equal(channel.packages.length,3)
assert.equal(legacy.packages.length,3)
// Public downloads only switch once a preview is fully available on both
// feeds. This also checks patch metadata and every reconstructed artifact.
for (const {policy,...pkg} of channel.packages) {
  assert.deepEqual(pkg,legacy.packages.find(other=>other.platform===pkg.platform))
  assert.deepEqual(Object.keys(policy).sort(),['icon_pack_version','minimum_build','rollout_bps','starts_at'])
  assert.equal(policy.rollout_bps,10000)
  assert(Number.isSafeInteger(policy.starts_at) && policy.starts_at>0 && policy.starts_at<=Date.now()/1000)
  assert(Number.isSafeInteger(policy.minimum_build) && policy.minimum_build>0 && policy.minimum_build<=pkg.build)
  assert(Number.isSafeInteger(policy.icon_pack_version) && policy.icon_pack_version>0)
}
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
  platform:'android',name:'Android',system:android.build>=13?'Android 10+':'Android 14+',arch:'arm64',format:'APK',build:android.build,
  file:apk.file,original:storage+'android/'+apk.file,bytes:apk.size,sha256:apk.sha256,
}]

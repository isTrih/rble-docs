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

const apk='Rble-0.1.0-4-android-arm64.apk'
export const clients=[...desktop,{
  platform:'android',name:'Android',system:'Android 14+',arch:'arm64',format:'APK',build:4,
  file:apk,original:'https://chat.trih.top:64740/rble-media/media/releases/android/'+apk,
  bytes:21667032,sha256:'5737306a5fbfc93d40a49b253cf2f9457663d172e7a6869b3af81fccc649a35c',
}]

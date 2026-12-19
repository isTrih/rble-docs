// Optional online release check. Never forward credentials or print signed redirect URLs.
import {readFileSync} from 'node:fs'
import {clients,expires} from './downloads.mjs'
import {base,canonical} from './catalog.mjs'

const manifest = await fetch(canonical+base+'desktop-v1.json',{redirect:'error',signal:AbortSignal.timeout(20_000)})
if (!manifest.ok || (await manifest.text())!==readFileSync(import.meta.dir+'/assets/desktop-v1.json','utf8') ||
    expires<=Date.now()/1000) throw Error('Published desktop update manifest differs or expired')
console.log('Verified live signed desktop update manifest')

for(const client of clients) {
  for(const source of (client.mirror?['original','mirror']:['original'])) {
    const label=client.file+' '+source
    try {
      const response=await fetch(client[source],{signal:AbortSignal.timeout(150_000)})
      if(response.status!==200 || !response.url.startsWith('https://')) throw Error()
      let count=0
      const hash=new Bun.CryptoHasher('sha256')
      for await(const chunk of response.body) {
        count+=chunk.byteLength
        if(count>client.bytes) throw Error()
        hash.update(chunk)
      }
      if(count!==client.bytes || hash.digest('hex')!==client.sha256) throw Error()
      console.log(label,'size and SHA-256 verified')
    } catch {
      console.error(label,'download or integrity check failed')
      process.exitCode=1
    }
  }
}

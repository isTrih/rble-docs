// Optional online release check. Never forward credentials or print signed redirect URLs.
import {clients} from './downloads.mjs'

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

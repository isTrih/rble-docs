// Optional online release check. Never forward credentials or print signed redirect URLs.
import {readFileSync} from 'node:fs'
import {clients,expires,channel,feeds,storage} from './downloads.mjs'
import {base,canonical} from './catalog.mjs'

const manifest = await fetch(canonical+base+'desktop-v1.json',{redirect:'error',signal:AbortSignal.timeout(20_000)})
if (!manifest.ok || (await manifest.text())!==readFileSync(import.meta.dir+'/assets/desktop-v1.json','utf8') ||
    expires<=Date.now()/1000) throw Error('Published desktop update manifest differs or expired')
console.log('Verified live signed desktop update manifest')

for (const [file,feed] of feeds) {
  const live=await fetch(storage+file,{redirect:'error',signal:AbortSignal.timeout(20_000)})
  if (!live.ok || (await live.text())!==readFileSync(import.meta.dir+'/assets/'+file,'utf8') ||
      feed.expires<=Date.now()/1000) throw Error('Published storage update manifest differs or expired: '+file)
  console.log('Verified live signed storage manifest',file)
}
const patches=channel.packages.flatMap(p=>p.deltas.map(({patch,from_build})=>{
  if(patch.file!=='Rble-'+p.version+'-'+p.build+'-'+p.platform+'-from-'+from_build+'.zst')
    throw Error('Unexpected patch name')
  return {file:patch.file,bytes:patch.size,sha256:patch.sha256,original:storage+'patches/'+patch.file}
}))

for(const client of [...clients,...patches]) {
  for(const source of (client.mirror?['original','mirror','storage']:['original'])) {
    const label=client.file+' '+source
    let failure='request failed'
    try {
      const response=await fetch(client[source],{signal:AbortSignal.timeout(150_000)})
      if(response.status!==200 || !response.url.startsWith('https://')) {
        failure=response.status!==200?'HTTP '+response.status:'unexpected protocol'
        await response.body?.cancel()
        throw Error()
      }
      failure='download interrupted or invalid size'
      let count=0
      const hash=new Bun.CryptoHasher('sha256')
      for await(const chunk of response.body) {
        count+=chunk.byteLength
        if(count>client.bytes) throw Error()
        hash.update(chunk)
      }
      if(count!==client.bytes) throw Error()
      failure='SHA-256 mismatch'
      if(hash.digest('hex')!==client.sha256) throw Error()
      console.log(label,'size and SHA-256 verified')
    } catch {
      console.error(label,failure)
      process.exitCode=1
    }
  }
}

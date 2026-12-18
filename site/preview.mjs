import {existsSync} from 'node:fs'
import {join,resolve,sep} from 'node:path'
import {base} from './catalog.mjs'

const output=resolve(import.meta.dir,'../dist')
export function preview(port=0) {
  if (!existsSync(join(output,'index.html'))) throw Error('Run bun run build first.')
  return Bun.serve({hostname:'127.0.0.1',port,development:false,async fetch(request){
    const {pathname} = new URL(request.url)
    if (pathname==='/' || pathname===base.slice(0,-1)) return Response.redirect(new URL(base,request.url))
    if (!pathname.startsWith(base) || !['GET','HEAD'].includes(request.method))
      return new Response('Not found',{status:404})
    const path=resolve(output,pathname.slice(base.length)+(pathname.endsWith('/')?'index.html':''))
    if(path.startsWith(output+sep)) {
      const file=Bun.file(path)
      if(await file.exists()) return new Response(file, {headers:{'cache-control':'no-store'}})
    }
    return new Response(Bun.file(join(output,'404.html')),{status:404})
  }})
}
if (import.meta.main) {
  const server=preview(Number(process.env.PORT??4173))
  console.log(`Rble documentation · http://127.0.0.1:${server.port}${base}`)
}

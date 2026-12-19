import {copyFileSync,mkdirSync,rmSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {base,canonical,languages,pages,url} from './catalog.mjs'
import {content,root,screenshots} from './content.mjs'
import {layout} from './layout.mjs'

const books=content()
const out=join(root,'dist')
rmSync(out,{force:true,recursive:true})
mkdirSync(out)
const write=(name,body)=>{
  const file=join(out,name)
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,body)
}
const all=[]
for(const lang of languages) {
  const book=books[lang]
  const templates=layout(lang,book)
  const search=[]
  const render=(id,body)=>{
    const path=url(lang,id)
    write(path.slice(base.length)+'index.html',body)
    all.push(canonical+path)
  }
  render('',templates.home())
  if(lang==='zh') write('404.html',templates.missing())
  for(const {id} of pages) {
    const page=book[id]
    render(id,templates.guide(page))
    search.push({title:page.title,path:url(lang,id),group:page.group[lang],sections:page.sections})
  }
  write('search-'+lang+'.json',JSON.stringify(search))
}
write('sitemap.xml','<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  +all.map(loc=>'<url><loc>'+loc+'</loc></url>').join('\n')+'\n</urlset>\n')
write('.nojekyll','')
const files={
  'site/site.css':'site.css','site/client.js':'client.js','LICENSE':'LICENSE.txt',
  'site/assets/rble.svg':'rble.svg',
  'site/assets/desktop-v1.json':'desktop-v1.json',
  'site/assets/README.md':'image-credits.txt','node_modules/lucide-static/LICENSE':'lucide.txt',
  'node_modules/@fontsource-variable/manrope/LICENSE':'manrope.txt',
  'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2':'manrope.woff2'
}
for(const file of screenshots) files['site/assets/'+file] = file
for(const [file,name] of Object.entries(files)) copyFileSync(join(root,file),join(out,name))
console.log(`Rble · ${all.length} public pages, ${pages.length} bilingual guides, ${pages.filter(p=>p.upstream).length} upstream sources`)

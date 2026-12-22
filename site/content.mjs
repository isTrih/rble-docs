import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import MarkdownIt from 'markdown-it'
import {pages,byId,url,languages,base} from './catalog.mjs'

export const root = join(import.meta.dir,'..')
const md = new MarkdownIt({html:false, linkify:false, typographer:false})
export const escape = md.utils.escapeHtml

// Route only typed references into the current language, independent of
// directory depth. Broken references must fail the build before deployment.
md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
  const link = tokens[i]
  const href = link.attrGet('href')
  if (href.startsWith('doc:')) {
    const ref = href.slice(4)
    const [,id,anchor=''] = /^([a-z0-9-]+)(#s[1-9]\d*)?$/.exec(ref) ?? []
    if (!id || !Object.hasOwn(byId,id)) throw Error(`${env.file} has an invalid reference ${ref}`)
    link.attrSet('href',url(env.lang,id)+anchor)
    env.links.add(ref)
  } else if (!/^https:\/\/[^/]/.test(href)) {
    throw Error(`${env.file} has an unsupported link`)
  }
  return renderer.renderToken(tokens, i, options)
}
md.renderer.rules.table_open = () => '<div class="table-scroll"><table>'
md.renderer.rules.table_close = () => '</table></div>\n'
// Only publish reviewed, local client examples. Markdown cannot request external images.
export const screenshots = ['desktop.png','desktop-info.png','desktop-settings.png','desktop-groups.png','login.png','sound-check.png','manager.png','forum.png',
  'desktop-fonts.png', 'desktop-folded.png', 'desktop-menu.png', 'member-card.png', 'member-badges.png',
  'profile-frame.png', 'link-menu.png', 'remote-assist.png', 'table-invites.png',
  'desktop-members.png', 'desktop-permissions.png', 'reset.png', 'reset-confirm.png',
  'voice-panel.png', 'voice-actions.png', 'studio-bubble.png', 'studio-title.png', 'pictures.png', 'photo-stack.png', 'photo-viewer.png', 'update-ready.png']
md.renderer.rules.image = (tokens,i) => {
  const src = tokens[i].attrGet('src')
  const file = screenshots.find(name=>src==='../../site/assets/'+name)
  const alt = tokens[i].content.trim()
  if(!file || !alt) throw Error('Use an approved screenshot with an accessible description')
  const png = readFileSync(join(root,'site/assets',file))
  return `<a class="screenshot" href="${base+file}"><img src="${base+file}" alt="${escape(alt)}" width="${png.readUInt32BE(16)}" height="${png.readUInt32BE(20)}" loading="lazy"></a>`
}

function read(lang,page) {
  const file = `guides/${lang}/${page.id}.md`
  const source = readFileSync(join(root,file),'utf8').trim()
  const match = source.match(/^# ([^\n]+)\n\n([^#][^\n]+)\n/)
  if (!match) throw Error(`Missing article title or introduction in ${file}`)
  const title = match[1].trim()
  const env = {file,lang,links:new Set()}
  const tokens = md.parse(source.slice(match[1].length + 4),env)
  const sections = [{id:'',name:title,text:''}]
  let section = sections[0]
  // Bilingual headings share stable ordinal anchors. Only the rendered text
  // enters the search index, never destinations, HTML or line numbers.
  for (const [i,node] of tokens.entries()) {
    if (node.type==='heading_open') {
      if (node.tag!=='h2') throw Error('Expected h2 in '+file)
      const id = 's'+sections.length
      section = {id,name:tokens[i+1].content,text:''}
      sections.push(section)
      node.attrSet('id',id)
    } else if (node.type==='inline' && tokens[i-1]?.type!=='heading_open') {
      section.text+=' '+node.children.map(n=>n.content).join('')
    } else if (node.type==='fence') {
      section.text+=' '+node.content
    }
  }
  for (const s of sections) s.text = s.text.replace(/\s+/gu,' ').trim()
  const html = md.renderer.render(tokens,md.options,env)
  if (sections.length<3 || sections.some(s=>!s.text)) throw Error('Incomplete article '+file)
  return {...page,title,lang,file,sections,html,links:[...env.links],description:sections[0].text}
}

export function content() {
  const books = Object.fromEntries(languages.map(lang=>[lang,
    Object.fromEntries(pages.map(p=>[p.id,read(lang,p)]))
  ]))
  for (const {id} of pages) {
    const zh = books.zh[id], en = books.en[id]
    if (zh.sections.length!==en.sections.length || zh.links.sort().join()!==en.links.sort().join()) {
      throw Error(`Bilingual headings or references disagree in ${id}`)
    }
  }
  return books
}

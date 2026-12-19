// Local search, same-section language switching and keyboard navigation.
// No analytics, third-party connections, persistent state or microphone use.
const {root,locale}=document.documentElement.dataset
const t=(zh,en)=>locale==='zh'?zh:en
const find=document.querySelector('.find')
const dialog=document.querySelector('#search')
const query=dialog.querySelector('input')
const results=dialog.querySelector('#results')
const statusLine=dialog.querySelector('[role=status]')
const shortcut=/mac|iphone|ipad/i.test(navigator.platform)?'⌘ K':'Ctrl K'
find.querySelector('kbd').textContent=shortcut
let loading, index, selected

const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim()
function choose(i) {
  const count=results.childElementCount
  if(!count)return
  selected=(i+count)%count
  for (const [n,a] of Array.from(results.children).entries()) a.classList.toggle('chosen',n===selected)
  results.children[selected].scrollIntoView({block:'nearest'})
}
function search() {
  if(!index)return
  const terms=[...new Set(normalize(query.value).split(' ').filter(Boolean))]
  results.replaceChildren()
  selected=-1
  if (!terms.length) {
    statusLine.textContent=t('试试「回声」「邀请码」或「UDP」','Try “echo”, “invite” or “UDP”')
    return
  }
  const hits=[]
  for(const page of index) {
    // Score one result per article, deep-linking to its highest scoring section.
    let best
    for (const section of page.sections) {
      if (!terms.every(term=>section.words.includes(term))) continue
      let score=0
      for(const term of terms) {
        if(page.heading===term) score+=100
        if(page.heading.includes(term)) score+=22
        if(section.id && section.heading.includes(term)) score+=18
        if(section.content.includes(term)) score+=6
      }
      if(!best||best.score<score) best={score,section,page}
    }
    // Prefer member instructions over upstream and API references on broad searches.
    if(best) {
      if(page.group===index[0].group) best.score+=15
      hits.push(best)
    }
  }
  statusLine.textContent=hits.length
    ?t('找到 '+hits.length+' 篇文章','Matching articles · '+hits.length)
    :t('没有找到。试试更短的关键词。','No matches. Try a shorter term.')
  for(const {page,section} of hits.sort((a,b)=>b.score-a.score)) {
    const row=document.createElement('a')
    row.href=page.path+(section.id?'#'+section.id:'')
    const label=document.createElement('strong')
    label.textContent=page.title+(section.id?' · '+section.name:'')
    const summary=document.createElement('span')
    const location=terms.map(term=>section.content.indexOf(term)).filter(i=>i>=0)
    const start=Math.max(0,Math.min(...location,section.text.length)-30)
    const from=location.length?start:0
    summary.textContent=(from?'…':'')+section.text.slice(from,from+135)+(section.text.length>from+135?'…':'')
    row.append(label,summary)
    row.addEventListener('click',()=>dialog.close())
    results.append(row)
  }
  results.scrollTop=0
}
async function openSearch() {
  if(!dialog.open) dialog.showModal()
  query.focus()
  query.select()
  if(index) {search();return}
  statusLine.textContent=t('载入搜索索引…','Loading search index…')
  try {
    loading??=fetch(root+'search-'+locale+'.json').then(r=>{
      if(!r.ok) throw Error()
      return r.json()
    })
    index=await loading
    for (const page of index) {
      page.heading=normalize(page.title)
      for (const s of page.sections) {
        s.heading=normalize(s.name)
        s.content=normalize(s.text)
        s.words=page.heading+' '+s.heading+' '+s.content
      }
    }
    search()
  } catch {
    index=loading=undefined
    statusLine.textContent=t('索引载入失败，重新打开搜索可重试。','Could not load the index. Reopen search to retry.')
  }
}
find.addEventListener('click',openSearch)
dialog.querySelector('button').addEventListener('click',()=>dialog.close())
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const rect=dialog.getBoundingClientRect()
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close()
})
query.addEventListener('input',search)
query.addEventListener('keydown',e=>{
  if (e.isComposing) return
  if(e.key==='Enter' && results.childElementCount) {
    e.preventDefault()
    results.children[Math.max(selected,0)].click()
  }
  if(e.key==='ArrowDown'||e.key==='ArrowUp') {
    e.preventDefault()
    choose(selected<0?(e.key==='ArrowDown'?0:-1):selected+(e.key==='ArrowDown'?1:-1))
  }
})
const menu=document.querySelector('.menu')
const collapse=()=>menu?.setAttribute('aria-expanded','false')
menu?.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')!=='true'
  menu.setAttribute('aria-expanded',String(open))
  if(open && active) {
    active.closest('details').open=true
    centerActive()
  }
})
if(menu) {
  const outside=e=>{if(!menu.parentElement.contains(e.target))collapse()}
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
}
document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if ((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k') {
    e.preventDefault()
    collapse()
    openSearch()
  } else if(!dialog.open && e.key==='Escape' && menu?.getAttribute('aria-expanded')==='true'){
    collapse()
    menu.focus()
  }
})
const topics=document.querySelector('#topics')
const active=topics?.querySelector('[aria-current]')
function centerActive() {
  if(!active || !topics.clientHeight)return
  const y=active.getBoundingClientRect().top-topics.getBoundingClientRect().top
  if(y<0 || y+active.clientHeight>topics.clientHeight-8)
    topics.scrollTop+=y-topics.clientHeight/3
}
centerActive()
const language=document.querySelector('.language')
const baseLink=language.href
const toc=[...document.querySelectorAll('.toc a')]
const heads=[...document.querySelectorAll('article h2')]
if(heads.length) {
  const updateSection=()=>{
    const top=menu.getBoundingClientRect().height+100
    let section=heads.findLastIndex(n=>n.getBoundingClientRect().top<=top)
    // A short final section can never scroll all the way to the header.
    // Keep an explicit on-screen anchor for mouse, touch and keyboard users.
    const target=heads.findIndex(n=>'#'+n.id===location.hash)
    if(target>=0) {
      const y=heads[target].getBoundingClientRect().top
      if(y>=top-45 && y<innerHeight) section=target
    }
    const anchor=section<0?'':'#'+heads[section].id
    if(language.href!==baseLink+anchor)language.href=baseLink+anchor
    for(const [i,row] of toc.entries()){
      if(i===section) {
        if(row.getAttribute('aria-current')!=='location') row.setAttribute('aria-current','location')
      } else if(row.hasAttribute('aria-current')) row.removeAttribute('aria-current')
    }
  }
  addEventListener('scroll',updateSection,{passive:true})
  addEventListener('hashchange',updateSection)
  addEventListener('resize',updateSection)
  addEventListener('pageshow',updateSection)
  updateSection()
}
for(const pre of document.querySelectorAll('article pre')) {
  const button=document.createElement('button')
  const label=t('复制','Copy')
  button.textContent=label
  button.className='copy'
  const box=document.createElement('div')
  box.className='snippet'
  pre.replaceWith(box)
  box.append(button,pre)
  pre.tabIndex=0
  button.addEventListener('click', async()=>{
    try{
      await navigator.clipboard.writeText(pre.innerText.trimEnd())
      button.textContent=t('已复制','Copied')
    }catch{button.textContent=t('请手动复制','Select code')}
    setTimeout(()=>button.textContent=label,2100)
  })
}
const tables=new ResizeObserver(entries=>{
  for(const {target} of entries) {
    if(target.scrollWidth>target.clientWidth) target.tabIndex=0
    else target.removeAttribute('tabindex')
  }
})
for(const table of document.querySelectorAll('.table-scroll')) tables.observe(table)

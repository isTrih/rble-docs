import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pages,byId,base,canonical,repo,docs,url,groups,snapshot} from './catalog.mjs'
import {root,escape as esc} from './content.mjs'

const icons = new Map()
function icon(name) {
  if (!icons.has(name)) {
    const svg = readFileSync(join(root,'node_modules/lucide-static/icons',name+'.svg'),'utf8')
    icons.set(name,svg.slice(svg.indexOf('<svg')).replace('<svg','<svg aria-hidden="true" focusable="false"'))
  }
  return icons.get(name)
}
const names = {book:'book-open',screen:'monitor',settings:'settings-2',game:'gamepad-2',git:'git-branch',code:'code-xml'}
const branch = process.env.GITHUB_SHA?.match(/^[0-9a-f]{40}$/)?.[0] ?? 'feat/bilingual-rble'
const attrs = {zh:'zh-Hans',en:'en'}

export function layout(lang,book) {
  const t = (zh,en) => lang==='zh'?zh:en
  const other = t('en','zh')
  const href = id=>url(lang,id)
  const article = (id,text=esc(book[id].title),cls='') =>
    `<a href="${href(id)}"${cls?' class="'+cls+'"':''}>${text}</a>`
  const logo = `<a class="brand" href="${href()}" aria-label="${t('Rble 首页','Rble home')}">
    <img src="${base}rble.svg" width="45" height="45" alt="">Rble</a>`
  const search = t('搜索文档','Search docs')
  function header(id) {
    return `<header><div class="top wrap">
      ${logo}
      <nav class="primary" aria-label="${t('主导航','Main')}">
        ${article('intro',t('文档','Docs'))}
        ${article('managed',t('部署','Deploy'))}
        ${article('developer',t('开发','Develop'))}
      </nav>
      <button class="find" aria-labelledby="find-label find-shortcut" aria-keyshortcuts="Control+k Meta+k" aria-haspopup="dialog">${icon('search')}<span id="find-label">${search}</span> <kbd id="find-shortcut">⌘ K</kbd></button>
      <a class="language" href="${url(other,id)}" hreflang="${attrs[other]}" lang="${attrs[other]}">${icon('languages')}${t('English','简体中文')}</a>
      <a class="git" href="${repo}">GitHub ${icon('arrow-up-right')}</a>
    </div></header>`
  }
  const modal = `<dialog id="search" aria-label="${search}">
    <div class="searchbar">${icon('search')}<input id="query" type="search" autocomplete="off" autofocus
      aria-label="${search}" placeholder="${t('搜索章节、配置项或命令','Search sections, settings or commands')}" maxlength="100">
      <button aria-label="${t('关闭','Close')}">${icon('x')}</button></div>
    <p role="status"></p><div id="results"></div>
  </dialog>`
  function shell(id,content,meta={}) {
    const title = id ? book[id].title+' · Rble' : meta.title
    const description = id?book[id].description:meta.description
    const document = canonical+href(id)
    return `<!doctype html>
<html lang="${attrs[lang]}" data-root="${base}" data-locale="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${canonical+base}desktop.png">
<meta property="og:url" content="${document}">
${meta.absent?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${document}">
<link rel="alternate" hreflang="zh-Hans" href="${canonical+url('zh',id)}">
<link rel="alternate" hreflang="en" href="${canonical+url('en',id)}">
<link rel="alternate" hreflang="x-default" href="${canonical+url('zh',id)}">`}
<link rel="icon" href="${base}rble.svg" type="image/svg+xml">
<link rel="preload" href="${base}manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}site.css">
<script defer src="${base}client.js"></script>
</head>
<body>
<a href="#content" class="skip">${t('跳到正文','Skip to content')}</a>
${header(id)}
${content}
${modal}
<footer><div class="wrap"><span>Rble &nbsp;·&nbsp; <a href="https://github.com/isTrih">三氢 @istrih</a></span>
  ${article('source',t('来源与版本','Sources and versions'))}
  ${article('license',t('版权与许可','Licenses'))}
  <a href="${docs}">${t('参与文档','Contribute')}</a></div></footer>
</body></html>\n`
  }
  function navigation(current) {
    const sections = groups.map(([zh,en,key,entries],i)=>{
      const open = i===current.section
      return `<details${open?' open':''}><summary>${icon(names[key]??key)}${t(zh,en)}${icon('chevron-down')}</summary>
        ${entries.map(([id])=>`<a href="${href(id)}"${current.id===id?' aria-current="page"':''}>${esc(book[id].title)}</a>`).join('')}
      </details>`
    })
    return `<aside class="rail"><button class="menu" aria-expanded="false" aria-controls="topics">
       ${icon('menu')}${t('文档目录','Browse guides')}${icon('chevron-down')}</button>
       <nav id="topics" aria-label="${t('文档目录','Guides')}">${sections.join('')}</nav></aside>`
  }
  function attribution(page) {
    const {upstream,cc,file,route} = page
    const original = docs+'/blob/'+snapshot+'/hugo/content/documentation/'+upstream
    return `<div class="attribution">
      <a href="${docs}/blob/${branch}/${file}">${icon('file-text')}${t('本文源码','Page source')}</a>
      ${upstream?`<a href="${original}">${t('上游原稿','Original source')}</a>
      <a href="https://www.mumble.info/${route}">Mumble ${icon('external-link')}</a>
      <span>${t('据 Mumble Website Developers 原稿增改','Adapted from the Mumble Website Developers')}</span>`:''}
      ${page.id==='license'?`<a href="${base}manrope.txt">Manrope</a>
        <a href="${base}lucide.txt">Lucide</a>
        <a href="${base}image-credits.txt">${t('图片来源','Image credits')}</a>`:''}
      ${cc?'<a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>':
        '<a href="'+base+'LICENSE.txt">BSD-3-Clause</a>'}
    </div>`
  }
  function guide(page) {
    const {id,sections,title,html,group} = page
    const i=pages.indexOf(byId[id])
    const step=(target,next)=>!target?'<span></span>':article(target.id,`<small>${next?t('下一篇','Next'):t('上一篇','Previous')}</small>
      <strong>${esc(book[target.id].title)}</strong>`)
    const contents=sections.slice(1).map(s=>`<a href="#${s.id}">${esc(s.name)}</a>`).join('')
    const label=t('本页内容','On this page')
    const note=page.planned?t('后续规划。本文描述目标契约，首版未开放这些服务。','Planned. These interfaces are not available in the first build.'):
      page.reference?t('上游参考。以下内容用于研究 Mumble，与 Rble 原生客户端和默认构建分开维护。','Upstream reference. This page describes Mumble. Rble builds and native clients have a separate feature set.'):''
    return shell(id,`<div class="reading wrap">
     ${navigation(page)}
     <main id="content" tabindex="-1">
       <nav class="trail" aria-label="${t('当前位置','Breadcrumb')}">${article('intro',t('文档','Docs'))}${icon('chevron-right')}${group[lang]}</nav>
       <h1>${esc(title)}</h1>
       ${note?`<div class="scope">${icon('info')}<span>${note}</span></div>`:''}
       <details class="local"><summary>${label}</summary>${contents}</details>
       <article>${html}</article>
       ${attribution(page)}
       <nav class="adjacent" aria-label="${t('继续阅读','Continue reading')}">${step(pages[i-1],false)}${step(pages[i+1],true)}</nav>
     </main>
     <nav class="toc" aria-label="${label}"><strong>${label}</strong>${contents}</nav>
    </div>`)
  }

  function home() {
    const description=t('开源的低延迟语音与频道聊天。把账号、权限和数据留在自己的 Linux 服务器上。','Open-source voice and channel chat. Keep accounts, permissions and data on a Linux server you control.')
    const map=[
      ['managed','server',t('搭建服务器','Set up a server'),t('准备证书和持久目录，用 Docker Compose 启动语音与账号服务。','Prepare TLS and persistent storage, then run voice and identity with Docker Compose.')],
      ['console','shield-check',t('管理社区','Manage your community'),t('创建邀请，配置角色，给队友发放徽章和头衔。','Create invitations, assign roles and grant badges and titles.')],
      ['developer','code-xml',t('开发客户端','Build a client'),t('从一次登录开始，了解 Rust 内核、Opus 编解码和加密 UDP。','Follow a login through the shared Rust core, Opus codec and encrypted UDP transport.')],
    ]
    return shell('',`<main class="home" id="content" tabindex="-1">
      <div class="hero wrap">
        <div class="intro"><h1>${t('开麦，<br>在自己的频道。','Your server.<br>Your voice.')}</h1>
          <p>${description}</p>
          <div class="actions">${article('intro',t('开始使用','Get started')+icon('arrow-right'),'primary-button')}
          ${article('connect',t('加入频道','Join a channel')+icon('headphones'),'secondary-button')}</div>
        </div>
        <div class="sound" aria-hidden="true">${wave()}<img src="${base}rble.svg" width="384" height="384" alt=""></div>
      </div>
      <section class="walk"><div class="wrap">
        <div class="context"><h2>${t('进频道，就能说话','Join once and talk')}</h2>
          <p>${t('主频道和小队频道都能发消息，也可以设成纯语音。换频道时，闭麦和扬声器设置保持不变。','Chat in the main room or your squad’s channel. Switch off text chat for voice-only rooms. Your mic and speaker settings follow you between rooms.')}</p>
          <p>${t('首版正在测试 Windows x64、macOS 和 iOS。','First-build targets are Windows x64, macOS and iOS.')}</p>
          ${article('latency',t('了解语音延迟测试','Explore voice latency tests')+icon('arrow-right'),'text-link')}
        </div>
        <figure><img src="${base}desktop.png" alt="${t('Rble 桌面端的语音频道、公共置顶与消息卡片示例','Rble desktop preview with channels, shared pins and a message card')}" width="${imageWidth}" height="${imageHeight}">
          <figcaption>${t('桌面开发版 · 示例数据','Desktop development build · Example data')} · ${article('license','OpenMoji &amp; Lucide')}</figcaption>
        </figure>
      </div></section>
      <section class="paths wrap"><h2>${t('跟着指南动手','Start with a guide')}</h2>
       ${map.map(([id,symbol,name,description])=>article(id,icon(symbol)+`<h3>${name}</h3><p>${description}</p>`+icon('arrow-up-right'))).join('')}
      </section>
    </main>`,{title:t('Rble · 自建低延迟语音与频道聊天','Rble · Self-hosted voice and channel chat'),description})
  }
  const missing=()=>shell('',`<main class="missing wrap" id="content"><h1>404</h1>
   <p>找不到这一页。This page could not be found.</p>
   <div class="actions">${article('intro','中文文档','primary-button')}<a class="secondary-button" href="${url('en','intro')}">English docs</a></div></main>`,
   {title:'404 · Rble',description:'Rble docs',absent:true})
  return {home,guide,missing}
}

const preview=readFileSync(join(root,'site/assets/desktop.png'))
const imageWidth=preview.readUInt32BE(16),imageHeight=preview.readUInt32BE(20)

// Static level bars from the headset emblem. No idle animation or audio API.
function wave() {
  const bars=Array.from({length:59},(_,i)=>{
    const x=10+i*10
    const distance=Math.abs(i-29)
    const envelope=Math.exp(-Math.pow((distance-16)/7,2))
    const h=8+envelope*(50+125*Math.pow(Math.sin(i*1.13),2))
    const fill=distance>21?'#28b18f':distance>14?'#8c9df9':'#5367ef'
    return `<path d="M${x} ${(145-h/2).toFixed(1)}v${h.toFixed(1)}" stroke="${fill}"/>`
  })
  return `<svg viewBox="0 0 600 290" fill="none" stroke-width="5" stroke-linecap="round">${bars.join('')}</svg>`
}

import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pages,byId,base,canonical,repo,docs,url,groups,snapshot} from './catalog.mjs'
import {root,escape as esc} from './content.mjs'
import {clients,release,version,build,testFlight} from './downloads.mjs'

const icons = new Map()
function icon(name) {
  if (!icons.has(name)) {
    const svg = readFileSync(join(root,'node_modules/lucide-static/icons',name+'.svg'),'utf8')
    icons.set(name,svg.slice(svg.indexOf('<svg')).replace('<svg','<svg aria-hidden="true" focusable="false"'))
  }
  return icons.get(name)
}
const names = {book:'book-open',screen:'monitor',settings:'settings-2',game:'gamepad-2',git:'git-branch',code:'code-xml'}
const branch = process.env.GITHUB_SHA?.match(/^[0-9a-f]{40}$/)?.[0] ?? 'main'
const attrs = {zh:'zh-Hans',en:'en'}

export function layout(lang,book) {
  const t = (zh,en) => lang==='zh'?zh:en
  const other = t('en','zh')
  const href = id=>url(lang,id)
  const iphoneGuide = '#'+book.downloads.sections.find(s=>s.name.includes('TestFlight')).id
  const watchGuide = '#'+book.downloads.sections.find(s=>s.name.includes('Apple Watch')).id
  const article = (id,text=esc(book[id].title),cls='') =>
    `<a href="${href(id)}"${cls?' class="'+cls+'"':''}>${text}</a>`
  const logo = `<a class="brand" href="${href()}" aria-label="${t('Rble 首页','Rble home')}">
    <img src="${base}rble.svg" width="45" height="45" alt="">Rble</a>`
  const search = t('搜索文档','Search docs')
  function header(id) {
    return `<header><div class="top wrap">
      ${logo}
      <nav class="primary" aria-label="${t('主导航','Main')}">
        ${article('downloads',t('下载','Download'))}
        ${article('intro',t('使用指南','User guide'))}
        ${article('server',t('部署','Deploy'))}
        ${article('developer',t('开发','Develop'))}
      </nav>
      <button class="find" aria-labelledby="find-label find-shortcut" aria-keyshortcuts="Control+k Meta+k" aria-haspopup="dialog">${icon('search')}<span id="find-label">${search}</span> <kbd id="find-shortcut">⌘ K</kbd></button>
      <a class="language" href="${url(other,id)}" hreflang="${attrs[other]}" lang="${attrs[other]}">${icon('languages')}${t('English','简体中文')}</a>
      <a class="git" href="${repo}">GitHub ${icon('arrow-up-right')}</a>
    </div></header>`
  }
  const modal = `<dialog id="search" aria-label="${search}">
    <div class="searchbar">${icon('search')}<input id="query" type="search" autocomplete="off" autofocus
      aria-label="${search}" placeholder="${t('搜索下载、试音、频道或其他问题','Search downloads, audio, channels or other topics')}" maxlength="100">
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
  const previewLabel = t(`桌面预览版 ${build} · ${version}`,`Desktop preview ${build} · ${version}`)
  const requirements = client => client.system + ' · ' +
    (client.platform==='android' ? 'ARM64' : client.arch==='arm64' ? t('Apple 芯片','Apple silicon') : 'x64')
  const shortRequirements = client => requirements(client).replace(/^(Windows|macOS|Android) /,'') +
    (client.platform==='android' ? ' · APK' : '')
  function downloadList() {
    return `<div class="packages">
      <div class="edition"><strong>${t('原生客户端','Native apps')} · ${version}</strong><a href="${release}">${previewLabel}${icon('arrow-up-right')}</a></div>
      ${clients.map(client=>{
        const apk = client.platform==='android'
        const signed = client.platform==='macos'
        const status = apk?t(`发行签名 · 构建 ${client.build}`,`Release signed · Build ${client.build}`):signed?t('已签名并通过 Apple 公证','Signed and notarized by Apple'):t('未签名','Unsigned')
        return `<section class="package" aria-label="${client.name}">
          <strong>${requirements(client)}</strong>
          <div class="package-meta">${status} · ${client.format} · ${(client.bytes/1e6).toFixed(1)} MB</div>
          <div class="actions">
            ${apk?`<a href="${client.original}" class="primary-button" rel="noreferrer">${icon('download')}${t('下载 Android 安装包','Download APK')}</a>`:`<a href="${client.storage}" class="primary-button" rel="noreferrer" aria-label="${client.name} ${t('Rble 直连','Direct from Rble')}">${icon('download')}${t('Rble 直连','Direct from Rble')}</a>
            <a href="${client.mirror}" rel="noreferrer" aria-label="${client.name} ${t('镜像下载','Mirror download')}">${t('镜像下载','Mirror download')}${icon('arrow-up-right')}</a>
            <a href="${client.original}" rel="noreferrer" aria-label="${client.name} ${t('GitHub 原始下载','Direct from GitHub')}">${t('GitHub 原始下载','Direct from GitHub')}${icon('arrow-up-right')}</a>`}
          </div>
          <details><summary>${t('查看 SHA-256 校验值','Show SHA-256 checksum')}</summary>
            <p>${client.file}</p><pre><code>${client.sha256}</code></pre></details>
        </section>`
      }).join('')}
      <section class="package" aria-label="iPhone">
        <strong>iPhone · TestFlight</strong>
        <div class="package-meta">${t('请核对可安装的构建号。0.2.0（22）要求 iOS 26，0.2.0（28）起支持 iOS 18。本次测试不在法国提供。','Check the build offered in TestFlight. Version 0.2.0 (22) requires iOS 26. Build 28 and later support iOS 18. This beta is not offered in France.')}</div>
        <div class="actions">
          <a href="${testFlight}" class="primary-button" rel="noreferrer">${t('加入 TestFlight 公开测试','Join the TestFlight beta')}${icon('arrow-up-right')}</a>
          <a href="${iphoneGuide}">${t('查看 iPhone 安装步骤','View iPhone installation steps')}${icon('arrow-down')}</a></div>
      </section>
      <section class="package" aria-label="Apple Watch">
        <strong>Apple Watch · watchOS 26+</strong>
        <div class="package-meta">${t('随 iPhone 测试版安装。在手表上登录后，可用 Wi-Fi 或蜂窝网络独立聊天和通话。本次测试不在法国提供。','Included in the iPhone beta. Sign in on the watch to chat and talk over Wi-Fi or cellular without your phone. This beta is not offered in France.')}</div>
        <div class="actions"><a href="${watchGuide}">${t('查看手表安装步骤','View Apple Watch installation steps')}${icon('arrow-down')}</a></div>
      </section>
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
       <article>${id==='downloads'?downloadList():''}${html}</article>
       ${attribution(page)}
       <nav class="adjacent" aria-label="${t('继续阅读','Continue reading')}">${step(pages[i-1],false)}${step(pages[i+1],true)}</nav>
     </main>
     <nav class="toc" aria-label="${label}"><strong>${label}</strong>${contents}</nav>
    </div>`)
  }

  function home() {
    const description=t('Rble 是开源的团队聊天与低延迟语音工具。登录就能看频道、发消息、回帖子。和队友通话时，还能去别的频道讨论。','Rble brings team chat and low-latency voice to your own server. Read and post as soon as you sign in. Stay on a call while you chat in another channel.')
    const map=[
      ['talk','mic',t('设置语音','Set up voice'),t('设置按住说话的快捷键，减少回声，单独调高队友的音量。','Set a push-to-talk key, reduce echo and adjust a teammate’s volume.')],
      ['chat','messages-square',t('频道聊天','Chat in a channel'),t('一边通话一边看别的频道，发帖讨论，在公共置顶里找集合地点。','Browse another channel while talking, start a topic and find shared pins.')],
      ['account','user-round',t('管理账号','Manage your account'),t('修改昵称、佩戴徽章，或让遗失的设备退出登录。','Change your nickname, wear a badge or sign a lost device out.')],
      ['help','life-buoy',t('常见问题','Get help'),t('连不上服务器、听不到队友或找不到输入框时，从这里排查。','Troubleshoot connections, silent audio and missing message boxes.')],
    ]
    return shell('',`<main class="home" id="content" tabindex="-1">
      <div class="hero wrap">
        <div class="intro"><h1>${t('开麦，<br>在自己的频道。','Your channel.<br>Your voice.')}</h1>
          <p>${description}</p>
          <div class="clients">
          ${clients.map(client=>`<a href="${client.storage??client.original}" rel="noreferrer">
            <span><strong>${client.name}</strong> <small>${shortRequirements(client)}</small></span>
            <span class="sr-only">${t('直连下载','Direct download')}</span>${icon('download')}</a>`).join('')}
          </div>
          <div class="download-meta">
            <span>${t('备用镜像','Download mirrors')}</span>
            ${clients.filter(c=>c.mirror).map(c=>`<a href="${c.mirror}" rel="noreferrer" aria-label="${c.name} ${t('镜像下载','mirror download')}">${c.name}${icon('download')}</a>`).join('')}
            ${article('downloads',t('所有来源与校验','All sources and checksums')+icon('arrow-right'))}
            <a href="${href('downloads')}${iphoneGuide}">${t('iPhone 安装指南','iPhone guide')}${icon('arrow-right')}</a>
            <a href="${href('downloads')}${watchGuide}">${t('Apple Watch 安装指南','Apple Watch guide')}${icon('arrow-right')}</a></div>
          <small class="signing">${t('Windows 未签名，Mac 已签名并公证，Android 已签名。','Windows is unsigned. Mac is signed and notarized. Android is signed.')}</small>
        </div>
        <div class="sound" aria-hidden="true">${wave()}<img src="${base}rble.svg" width="384" height="384" alt=""></div>
      </div>
      <section class="walk"><div class="wrap">
        <div class="context"><h2>${t('从会话开始','Start with a conversation')}</h2>
          <p>${t('在电脑或 iPhone 上打开 Rble，点登录页的耳机，录 3 秒听听自己的声音。试音只在本机回放。','On desktop or iPhone, select the headphones on the sign-in screen. Record three seconds to hear how you sound. The recording stays on your device.')}</p>
          <p>${t('电脑上点左侧的 @ 找错过的消息和提及。单击看聊天，点标题看成员，双击频道加入语音。切到别处发消息，通话仍留在原频道。','On desktop, select @ in the sidebar to catch up on messages and mentions. Click a conversation to read it, select its title for members or double-click to join voice. Chat elsewhere without leaving your call.')}</p>
          ${article('connect',t('登录并加入语音','Sign in and join voice')+icon('arrow-right'),'text-link')}
        </div>
        <figure><img src="${base}desktop.png" alt="${t('Rble 桌面双栏会话、当前说话人和公共置顶消息','Rble desktop showing two columns, the active speaker and a pinned message')}" width="${imageWidth}" height="${imageHeight}">
          <figcaption>${t('桌面预览版 · 示例数据','Desktop preview · Example data')} · ${article('license','OpenMoji &amp; Lucide')}</figcaption>
        </figure>
      </div></section>
      <section class="paths wrap"><h2>${t('使用指南','User guide')}</h2>
       ${map.map(([id,symbol,name,description])=>article(id,icon(symbol)+`<h3>${name}</h3><p>${description}</p>`+icon('arrow-right'))).join('')}
      </section>
      <nav class="more wrap" aria-label="${t('自建与开发','Self-hosting and development')}">
        <strong>${t('自建与开发','Self-hosting and development')}</strong>
        ${article('server',t('部署服务器','Set up a server'))}
        ${article('admin',t('社区管理','Administration'))}
        ${article('developer',t('开发与协议','Development'))}
      </nav>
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

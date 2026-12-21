// Each entry maps paired guides/{zh,en}/<id>.md files to a public path.
// An upstream Markdown path also provides the attribution and original permalink.
export const groups = [
  ['使用指南', 'User guide', 'book', [
    ['intro', '_index.md'],
    ['downloads', 'downloads/'],
    ['connect', 'join/'],
    ['desktop-guide', 'using/desktop/'],
    ['talk', 'using/voice/'],
    ['mobile', 'using/mobile/'],
    ['chat', 'using/messages/'],
    ['im', 'roadmap/im/'],
    ['files', 'using/files/'],
    ['account', 'using/account/'],
    ['privacy', 'using/privacy/'],
    ['help', 'using/help/'],
  ]],
  ['服务器部署', 'Server setup', 'server', [
    ['server', 'mumble-server/_index.md'],
    ['managed', 'server/managed/'],
    ['docker', 'server/docker/'],
    ['linux', 'server/linux/'],
    ['offline', 'server/offline/'],
    ['network', 'server/network/'],
    ['media', 'roadmap/media/'],
    ['verify', 'server/verify/'],
  ]],
  ['服务端管理', 'Administration', 'settings', [
    ['admin', 'administration/_index.md'],
    ['config', 'administration/config-file/index.md'],
    ['reload', 'administration/live-reload/'],
    ['identity', 'administration/accounts/'],
    ['console', 'administration/console/'],
    ['config-cloud', 'roadmap/remote-config/'],
    ['roles', 'administration/roles/'],
    ['channels', 'administration/channels/'],
    ['cosmetics', 'administration/cosmetics/'],
    ['region', 'administration/location/'],
    ['acl', 'administration/acl/index.md'],
    ['backup', 'administration/backups/'],
    ['debug', 'administration/troubleshooting/'],
  ]],
  ['开发与协议', 'Development', 'code', [
    ['developer', 'developer/_index.md'],
    ['native', 'developer/native/'],
    ['slint', 'developer/desktop/'],
    ['ios', 'developer/ios/'],
    ['android', 'roadmap/android/'],
    ['release', 'roadmap/releases/'],
    ['api', 'developer/api/'],
    ['control', 'developer/control/'],
    ['voice', 'developer/voice/'],
    ['latency', 'developer/voice/latency/'],
    ['assets', 'developer/assets/'],
    ['events', 'developer/events/'],
    ['wasm', 'roadmap/wasm/'],
    ['bots', 'roadmap/bots/'],
    ['messages', 'developer/messages/'],
    ['cvp', 'developer/channel-viewer-protocol/index.md'],
    ['markup', 'html-and-css.md'],
    ['translation', 'developer/translation.md'],
  ]],
  ['后续开发', 'Roadmap', 'route', [
    ['music', 'roadmap/music/'],
  ]],
  ['管理脚本参考', 'Scripting reference', 'terminal', [
    ['scripts', 'mumble-server/scripting/_index.md'],
    ['ice', 'mumble-server/scripting/ice/_index.md'],
    ['compile', 'mumble-server/scripting/ice/compiling.md'],
    ['endpoint', 'mumble-server/scripting/ice/server-setup.md'],
    ['python', 'mumble-server/scripting/ice/python/_index.md'],
    ['php', 'mumble-server/scripting/ice/php/_index.md'],
    ['php-setup', 'mumble-server/scripting/ice/php/setup.md'],
    ['glacier', 'mumble-server/scripting/ice/glacier2.md'],
  ]],
  ['上游桌面端参考', 'Mumble desktop', 'screen', [
    ['desktop', 'user/_index.md'],
    ['audio', 'user/audio-settings/index.md'],
    ['cert', 'user/certificates/index.md'],
    ['urls', 'user/mumble-url/index.md'],
    ['shortcut', 'user/global-shortcuts/index.md'],
    ['keys', 'user/logitech-g-keys/index.md'],
    ['rpc', 'user/rpc/index.md'],
    ['storage', 'user/settings-storage-location/index.md'],
  ]],
  ['叠加层参考', 'Overlay reference', 'layers', [
    ['overlay', 'user/in-game-overlay/_index.md'],
    ['overlay-config', 'user/in-game-overlay/configuration/index.md'],
    ['overlay-linux', 'user/in-game-overlay/linux.md'],
    ['overlay-mac', 'user/macos/overlay-on-macos/index.md'],
  ]],
  ['游戏插件参考', 'Game plugin reference', 'game', [
    ['spatial', 'user/positional-audio/_index.md'],
    ['games', 'user/positional-audio/supported-games.md'],
    ['manual', 'user/positional-audio/manual-plugin/index.md'],
    ['position', 'developer/positional-audio/_index.md'],
    ['link', 'developer/positional-audio/link-plugin/_index.md'],
    ['plugin', 'developer/positional-audio/create-plugin/_index.md'],
    ['guide', 'developer/positional-audio/create-plugin/guide/index.md'],
    ['tools', 'developer/positional-audio/create-plugin/memory-analysis-tools.md'],
  ]],
  ['项目资料', 'Project', 'git', [
    ['source', 'project/sources/'],
    ['license', 'project/licenses/'],
  ]],
]

export const pages = groups.flatMap(([zh, en, icon, entries], section) =>
  entries.map(([id, path]) => {
    const upstream = path.endsWith('.md') ? path : ''
    const route = upstream
      ? 'documentation/' + path.replace(/_?index\.md$/, '').replace(/\.md$/, '/')
      : id === 'downloads' ? path : 'documentation/' + path
    const cc = ['ice', 'compile', 'endpoint', 'php', 'php-setup', 'glacier', 'rpc'].includes(id)
    return { id, route, upstream, cc, section, group: { zh, en }, icon, reference: ['terminal', 'screen', 'layers', 'game'].includes(icon), planned: icon === 'route' }
  })
)
export const byId = Object.fromEntries(pages.map(page => [page.id, page]))
export const repo = 'https://github.com/isTrih/rble'
export const docs = repo + '-docs'
export const base = '/rble-docs/'
export const canonical = 'https://istrih.github.io'
export const url = (lang, id = '') => base + (lang === 'en' ? 'en/' : '') + (id ? byId[id].route : '')
export const languages = ['zh', 'en']
export const snapshot = 'f15a702967ba20fd6755739acee340de25c44553'

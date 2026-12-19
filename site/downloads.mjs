import {repo} from './catalog.mjs'

// Pin both bytes and filenames. Never send a moving "latest" URL to a caching mirror.
export const version = '0.1.0'
export const tag = `desktop-v${version}-preview.2`
export const release = `${repo}/releases/tag/${tag}`
const desktop = [
  {
    platform: 'windows', arch: 'x64', name: 'Windows', system: 'Windows 10 22H2+',
    bytes: 18751472, sha256: '97858ac41533e9bf55a2001e812bdeaaf902895bc30e6ecdae2870ee10633688',
  },
  {
    platform: 'macos', arch: 'arm64', name: 'Mac', system: 'macOS 26+',
    bytes: 17010340, sha256: '90071c72dee74cc03fec90e880887e58e5b77d44ad0a55855df2d56897f9fe73',
  },
].map(client => {
  const file = `Rble-${version}-${client.platform}-${client.arch}.zip`
  const original = `${repo}/releases/download/${tag}/${file}`
  return {...client, file, original, format: 'ZIP', mirror: 'https://all.hlmirror.com/' + original}
})

const apk = 'Rble-0.1.0-3-android-arm64.apk'
export const clients = [...desktop, {
  platform: 'android', name: 'Android', system: 'Android 14+', arch: 'arm64', format: 'APK',
  file: apk, original: 'https://chat.trih.top:64740/rble-media/media/releases/android/' + apk,
  bytes: 14841441, sha256: '501bc95a56f30753290eac7b4fa22f6bca0315c147e93a6f594cdf054eb39106',
}]

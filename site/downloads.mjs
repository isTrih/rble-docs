import {repo} from './catalog.mjs'

// Pin both bytes and filenames. Never send a moving "latest" URL to a caching mirror.
export const version = '0.1.0'
export const tag = `desktop-v${version}-preview.1`
export const release = `${repo}/releases/tag/${tag}`
export const clients = [
  {
    platform: 'windows', arch: 'x64', name: 'Windows', system: 'Windows 10 22H2+',
    bytes: 17407269, sha256: '16336961fe1b4ac682e3af2fd6e975be03682372de4247879c37b6a924f1b49e',
  },
  {
    platform: 'macos', arch: 'arm64', name: 'Mac', system: 'macOS 26+',
    bytes: 15838024, sha256: '785ce85b32cb20da99f4ca4696356d7edc725f3de70f74dbe55b0d8204d15224',
  },
].map(client => {
  const file = `Rble-${version}-${client.platform}-${client.arch}.zip`
  const original = `${repo}/releases/download/${tag}/${file}`
  return {...client, file, original, mirror: 'https://all.hlmirror.com/' + original}
})

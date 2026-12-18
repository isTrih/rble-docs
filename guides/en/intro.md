# Guide to Rble

Rble is an independent Linux voice server based on Mumble 1.5.939. Establish a local connection first, then decide who should have remote access.

## Pick a task

| Goal | Start here |
|---|---|
| Run on a new host | [Docker Compose](doc:docker) or [Ubuntu and systemd](doc:linux) |
| Invite teammates | [Networking and TLS](doc:network), [accounts and passwords](doc:identity) |
| Separate teams by channel | [Channels, groups and ACLs](doc:acl) |
| Change live settings | [Live reload](doc:reload) |
| Write an independent desktop or mobile app | [From handshake to audio](doc:developer) |
| Study the original interface | [Desktop](doc:desktop), [plugins](doc:plugin), [overlay](doc:overlay) |

## Scope and version

The server retains the 1.5 control and media protocols. The default build produces only `rble-server`. The original desktop, plugin and overlay directories remain available to study interaction and data flow. Rble desktop and mobile apps are separate projects. No client downloads are available here.

## Using this site

Every article has Chinese and English versions. Switching languages keeps the same article and section. Search for a command or setting with `Ctrl K` or `⌘ K`. Sources and applicable licenses appear at the end of each article. Check [versions and sources](doc:source) when comparing upstream instructions with the deployed configuration.

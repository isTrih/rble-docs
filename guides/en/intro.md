# Guide to Rble

Run low-latency voice, accounts and channel messages on a Linux server you control. Picking a channel joins voice. Administrators can also make a room voice-only.

## Start with a task

| Goal | Read first |
|---|---|
| Talk with your team | [Join a channel](doc:connect) |
| Host a community | [Choose a deployment](doc:server) and [managed setup](doc:managed) |
| Invite members and set permissions | [Accounts](doc:identity), [roles](doc:roles) and [voice ACLs](doc:acl) |
| Diagnose delays or gaps | [Latency tests](doc:latency) and [troubleshooting](doc:debug) |
| Build a native client | [Development](doc:developer) and [voice protocol](doc:voice) |

## Know the version

The voice service descends from Mumble 1.5.939 and retains the 1.5 protocol. The Rust identity service, shared core, Slint desktop app and SwiftUI mobile app are development builds. Each operator chooses when to deploy them. This site does not distribute binaries.

The original [desktop app](doc:desktop), [game plugins](doc:plugin) and [overlay](doc:overlay) are preserved for reference. Pages marked as planned describe future interfaces. Check the running release before using an endpoint.

## Find an operation

Press `Ctrl K` or `⌘ K` to search the current language. On mobile, tap the magnifier or open “Browse guides”. Switching languages preserves the article and section. Each page links to its source and license. Check [sources and versions](doc:source) when builds differ.

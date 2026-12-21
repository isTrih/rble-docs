# Shared Rust core

Desktop, iOS and Android share protocols, networking and audio processing. Desktop calls Rust directly. iOS uses the same session through a small C ABI and Android uses JNI. The older macOS SwiftUI project and upstream client remain available for reference.

## Platform boundaries

| Target | UI and graphics | Delivery |
|---|---|---|
| Windows 10 22H2+ x64 | Slint, wgpu DX12 | First desktop release |
| macOS 26+ | Slint, wgpu Metal | First desktop release |
| iOS 18+ | SwiftUI | [iPhone beta](doc:downloads) |
| watchOS 26+ | SwiftUI, LiveCommunicationKit | [Install with iPhone and sign in independently](doc:ios) |
| Android 10+ arm64-v8a | Kotlin, Compose | [Android APK](doc:downloads) |

`rble-core` uses rustls, Tokio, Opus, CPAL and SQLite. Release apps link independent UI and protocol implementations. Store credentials in the system vault and scope installation identifiers by server. Scope volume preferences by listener account and stable member ID as well.

Apple Watch connects to the community directly through URLSession and uses Network.framework for voice. It reuses the Rust `voice-codec` and voice protocol implementation. The phone does not relay traffic. A handoff requires confirmation and the server checks channel access before transferring the call.

## Threads and lifecycle

Device callbacks convert samples, operate lock-free rings and wake the worker. A separate thread resamples, mixes, removes echo and encodes audio. Owner threads handle device opening and closure so permission dialogs cannot block playback. The UI subscribes to speaking transitions. Dedicated control paths invalidate queued speech from an old mic or PTT epoch on release.

## Game mode and GPU memory

Avoid continuous redraws when state is unchanged. Tray and minimized states should suspend UI work, free nonessential textures and keep voice running. Game and reduced-motion modes select the [static asset](doc:assets). The shared LRU defaults to 64 MiB and caps at 128 MiB of decoded surfaces. Evict offscreen resources.

Use the [desktop guide](doc:slint) for dual-screen and background tests, then repeat [audio measurements](doc:latency). The LRU limits resources it owns. Measure total renderer and driver memory separately.

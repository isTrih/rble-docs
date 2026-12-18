# Android client plans

The first build targets desktop and iOS. A later Android client will require Android 14 (API 34) and arm64-v8a. Kotlin and Jetpack Compose will use the [shared core](doc:native) for protocol and audio.

## Voice foreground service

The native layer handles microphone consent, foreground service type, ongoing notifications, audio focus and routes. Obtain required permissions while visible and confirm service startup before backgrounding. On headset loss, permission withdrawal or interruption, stop capture and clear stale queues.

## Resources and updates

Use event-driven rendering, static fallbacks and texture budgets. Switch between packaged activity-alias icons and expand the library with signed releases. Follow the [release contract](doc:release) for self-distributed patch reconstruction and installation. Qualify vendor power management, Bluetooth, call interruptions and heavy game workloads on devices.

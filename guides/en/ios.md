# iPhone client

SwiftUI and AVAudioSession use a C ABI to reach the [shared core](doc:native). The app identifier is `com.chaozj.rble`. The iOS target is independent of the retained macOS reference project.

A dedicated WidgetKit extension displays [the call on the Lock Screen and Dynamic Island](doc:mobile). The app owns audio and transport. The extension requires its own signing identifier.

## Build for Simulator

Use Xcode 27 and the iOS 27 SDK. The app, Rust audio library and Live Activity extension target iOS 18.0. The Watch app requires watchOS 26. Install CMake, Bun and stable Rust on an Apple Silicon Mac. If you keep multiple Xcode versions, select Xcode 27 with `DEVELOPER_DIR` in the current shell. Run these commands at the root of `rble`. An Xcode build phase compiles the Rust static library for the selected platform.

```sh
rustup target add aarch64-apple-ios aarch64-apple-ios-sim aarch64-apple-watchos aarch64-apple-watchos-sim --toolchain stable
xcodebuild -project clients/ios/Rble.xcodeproj -scheme Rble \
  -configuration Debug -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

Use Simulator for login, channel state, rich text, replies and logout. Bluetooth capture latency and background audio stability require hardware tests.

On iOS 18, AVFoundation requests video and audio samples on separate queues. iOS 26 and later use asynchronous providers and receivers. Both paths use the same size, frame rate and bitrate limits. Send a clip with sound and verify orientation, audio, poster and duration.

## Check audio on a device

Open the [local sound check](doc:connect) before signing in. During capture and playback, try stopping, dismissing the sheet, backgrounding, unplugging a headset and taking a call. Confirm that the check stays stopped on return. Denying microphone permission should still allow the network check. Verify live audio with a second member on a separate device.

In build 18 one RemoteIO unit manages capture and playback. Listening on the phone speaker prefers `playback`. Two-way audio uses `playAndRecord` with the `default` mode. Rust handles echo cancellation and noise suppression. Built-in devices prefer 48 kHz and 5 ms. Use the actual rate and period negotiated by iOS.

For Bluetooth calls, wait for a matching HFP input and output with stable channel counts and sample rate before opening RemoteIO. Simulator tests cover synthetic route changes and missing headsets. Loudspeaker volume, two-way Bluetooth audio and latency require physical devices. Test first syllables, double talk, unplugging, background use and call interruptions on the earpiece, speaker, wired headset and Bluetooth. Verify device reopening on route or rate changes and check microphone safety after unplugging. Follow the [latency guide](doc:latency) for each route separately.

Use two distinct test accounts in a quiet, private space. Ask the other listener to confirm that speech stops during an interruption. Repeat each check both on a steady connection and during a reconnect between Wi-Fi and cellular.

| Action | Expected result |
| --- | --- |
| Unplug a wired headset or disconnect a Bluetooth headset | Input and playback stop. Rble does not start using the phone speaker or built-in microphone. Enable each control manually after reconnecting |
| Answer and end a phone call | The microphone stays muted. Only previously active playback may restart if iOS allows it |
| Disconnect the headset during a call, then end the call | A delayed resume notification leaves both directions silent |
| Receive no end notification from iOS | Tap the speaker to try listening again. If audio is still in use, retry after the system call ends |

## Distribute test builds

Check the Apple team’s app record, identifier, signing capabilities and build number. Release builds require cargo-about and the locked dependencies. Archive in Xcode, verify privacy declarations and third-party notices, then upload to App Store Connect.

Keep the current release at `0.2.0` and increment the build number for all three targets together. Disable automatic renumbering and internal-only distribution. Check internal and external access separately. For external testing, assign an eligible build to the intended group and complete any required Beta App Review. Enter review credentials only in Apple’s dedicated sign-in fields. Explain how the installation invitation differs from a community account in the tester instructions.

Apple lets you create a public link while review is pending. Once the group has an approved build in distribution, open the invitation on a device signed out of App Store Connect. Verify that the page names Rble and lets testers join. See [Apple’s guide to inviting external testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers/).

## watchOS 26 and separate sessions

The `Rble` scheme embeds `RbleWatch` with the identifier `com.chaozj.rble.watchkitapp`. It uses its own Keychain, URLSession and Network.framework. The `voice-codec` feature of `rble-core` provides the protocol, codecs and jitter buffer. The watch creates a separate device session with `platform=watchos`, then sends the channel `instance` to `POST /api/v1/voice/tickets`. On `voice_in_use`, ask the user before retrying with `takeover=true`.

Starting with build 22, the watch manages outgoing calls with LiveCommunicationKit. The watch app declares both `audio` and `voip`. It creates the audio graph and opens the voice connection once the system accepts the outgoing action and activates audio. A timeout or system refusal leaves messaging available. Simulator results cannot establish availability in a given region.

Archives require an `arm64_32` slice. Run `rustup toolchain install nightly-2026-10-15 --profile minimal --component rust-src` to build the standard library for that architecture only. Other targets use the stable toolchain. Verify cellular calls, two-way Bluetooth audio, interruptions and wrist-down recovery on real hardware.

# Native Android 10+ client

The [public Android APK](doc:downloads) targets arm64-v8a. Kotlin and Jetpack Compose call the [shared core](doc:native) over JNI. See [mobile calls](doc:mobile) for in-call controls and background behavior.

## Build and check

Install JDK 21, Bun, stable Rust, CMake and Android command-line tools on macOS or Linux. Set `JAVA_HOME` and `ANDROID_HOME`. Review and accept applicable SDK terms before running these commands from the source root.

```sh
rustup target add aarch64-linux-android --toolchain stable
sdkmanager 'platform-tools' 'platforms;android-37.2' 'build-tools;37.0.0' 'build-tools;36.0.0' 'ndk;29.0.14206865'
cargo fetch --locked
cd clients/android
./gradlew assembleDebug assembleDebugAndroidTest testDebugUnitTest lintDebug
bun --no-env-file check-apk.ts debug
```

From build 13, Gradle and the NDK use minimum API 29 and the app targets API 37. The build checks JNI exports, the minimum API in the ELF file, 16 KiB alignment, ABI and APK requirements. Debug and internal builds have separate package names. Production builds also require third-party notices and a securely held distribution key. See the [build notes](https://github.com/isTrih/rble/tree/acbd7cfda101fec599ee5f75fab6f6ad4c9d620a/clients/android).

## Audio and sessions

Before sign-in, the connection check tests account HTTPS, the voice TLS greeting and one UDP round trip. The microphone check records three seconds of Opus after permission and clears the in-memory sample on completion or cancellation. Neither check signs in or joins voice. Leaving the screen, switching apps or losing audio focus stops the sound check.

Joining voice starts a media playback foreground service. Android 11 and later add the microphone service type during capture. Every version requires recording permission. Android 10 and 11 use the speakerphone switch and Bluetooth SCO, and Android 12+ uses communication devices. On supported phones, leaving the app during a call can open Picture in Picture. Permission loss, interruptions and headset disconnects guard against unexpected capture. Leaving releases audio focus and the wake lock. Microphone and speaker frames stay outside Compose.

Short-lived sessions live in memory. With remembered sign-in, Android Keystore and AES-GCM protect the rotating renewal credential, binding it to the hostname. Signing out removes it.

Build 18 prefers low-latency AAudio through Oboe at 48 kHz, requests 10 ms capture callbacks and fills the actual playback buffer size. It can fall back to CPAL. For interrupted audio, note who heard the gaps and check device underruns and network loss in local diagnostics.

## Test coverage

Isolated ARM64 emulators on Android 10, 11, 14 and 17 cover pre-login checks, denied microphone access, interrupted playback, registration, UDP, switching rooms, quoted replies and background return. Verify Bluetooth, calls, game load, vendor power saving and mouth-to-ear latency on hardware. See [distribution plans](doc:release) for future updates.

# Native Android 14+ client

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

The build checks JNI exports, 16 KiB page alignment, ABI and minimum OS. Debug and internal builds have separate package names. Production builds also require third-party notices and a securely held distribution key. See the [build notes](https://github.com/isTrih/rble/tree/897fdcb1e1a9c65efd352f5a7903a001916e21ee/clients/android).

## Audio and sessions

Before sign-in, the connection check tests account HTTPS, the voice TLS greeting and one UDP round trip. The microphone check records three seconds of Opus after permission and clears the in-memory sample on completion or cancellation. Neither check signs in or joins voice. Leaving the screen, switching apps or losing audio focus stops the sound check.

Explicitly joining starts a foreground service with playback and microphone types as needed. Permission loss, interruptions and headset disconnects guard against unexpected capture. Leaving releases audio focus and the wake lock. Microphone and speaker frames stay outside Compose.

Short-lived sessions live in memory. With remembered sign-in, Android Keystore and AES-GCM protect the rotating renewal credential, binding it to the hostname. Signing out removes it.

## Test coverage

Isolated ARM64 emulators on Android 14 and 17 cover pre-login checks, denied microphone access, interrupted playback, registration, UDP, switching rooms, quoted replies and background return. Verify Bluetooth, calls, game load, vendor power saving and mouth-to-ear latency on hardware. See [distribution plans](doc:release) for future updates.

# Slint desktop client

Windows x64 and macOS share `clients/slint`. Slint 1.18.1 renders the interface, winit delivers window events and FemtoVG uses wgpu with DX12 or Metal. The shared [Rust core](doc:native) owns voice.

## Build locally

In the `rble` repository, use stable Rust 1.92 or later, CMake, Bun and a native C++ toolchain. Use MSVC x64 on Windows and Xcode 27 with the macOS 27 SDK on Mac. The app and video helper both target macOS 26 or later. Windows setup requires Unicode NSIS 3. Packaging collects license notices with cargo-about.

```sh
cargo install cargo-about --version 0.9.3 --features cli --locked
cargo test --locked --manifest-path clients/slint/Cargo.toml
```

Pick the command for your platform. Cross-building Windows on Mac also requires MinGW-w64 and the `x86_64-pc-windows-gnu` Rust target. Look in `build/slint` for the per-user Windows `-setup.exe` with its SHA-256 or for `Rble.app` with its separate AVFoundation encoder.

```sh
bun clients/slint/package.ts macos
bun clients/slint/package.ts windows
```

For Mac distribution, sign the embedded `RbleMedia` helper first, then sign and notarize the app. Use `bun clients/slint/macos-installer.ts <notarized-app> <new-folder>` to create a signed `.pkg`. Notarize the package and staple its ticket before calculating SHA-256. The desktop updater reads a [signed manifest](doc:release).

## Windows and hotkeys

A portrait login window opens first. The main window, tray and compact floating window share a session. Push to talk defaults to F8. Change the binding if another app owns it. Releasing the key should stop transmission immediately. Check microphone access before testing [shortcuts](doc:shortcut).

Sign-in, chat, management and pictures share a title bar. Windows uses rounded buttons on the right. Mac retains the three lights on the left. Selected buttons, question marks and terms share one hint layer per window. Hints fade in and point to the control. Windows 11 uses DWM corner preferences when available. On earlier systems a window region follows monitor scaling. Maximized windows have square corners. The picture window opens on demand and shares downloads, forwarding and access checks with the main session. Browsing an album reuses the window. Closing it releases its rendering surface.

## Media and updates

Desktop preferences live in `client.sqlite`. Each server and account has a separate `media.sqlite` cache. The OS vault holds persistent login credentials, so clearing media keeps you signed in.

Slint renders chat. A supported Bilibili link in the viewport gets a system WebView2 or WKWebView child. The client releases it offscreen, behind a modal, in game mode or when the window hides. Cross-built Windows installers include a verified x64 WebView2 loader. The original link stays available if the runtime is missing.

Downloads, patching and verification run independently of voice. See [update verification and installation](doc:release). Exercise active drafts, lost access, a call change during verification and a same-account relaunch in the local preview environment.

## Test during a game

Put the channel on the second screen and a full-screen game on the primary screen. Try automatic detection and manual game mode. Verify that the speaking indicator repaints on transitions. Measure GPU submissions and memory as you minimize and restore the window. Run the [voice latency tests](doc:latency) as well. Preview screenshots cannot measure game frame times or driver overhead.

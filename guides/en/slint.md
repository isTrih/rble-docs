# Slint desktop client

Windows x64 and macOS share `clients/slint`. Slint 1.18.1 renders the interface, winit delivers window events and FemtoVG uses wgpu with DX12 or Metal. The shared [Rust core](doc:native) owns voice.

## Build locally

In the `rble` repository, use stable Rust 1.92 or later, CMake, Bun and a native C++ toolchain. Use MSVC x64 on Windows and the macOS 26 SDK on Mac. Packaging collects license notices with cargo-about.

```sh
cargo install cargo-about --version 0.9.3 --features cli --locked
cargo test --locked --manifest-path clients/slint/Cargo.toml
```

Pick the command for your platform. Cross-building Windows on Mac also requires MinGW-w64 and the `x86_64-pc-windows-gnu` Rust target. Find the archive and SHA-256 in `build/slint`. Platform signing and on-device qualification are separate release steps.

```sh
bun clients/slint/package.ts macos
bun clients/slint/package.ts windows
```

## Windows and hotkeys

A portrait login window opens first. The main window, tray and compact floating window share a session. Push to talk defaults to F8. Change the binding if another app owns it. Releasing the key should stop transmission immediately. Check microphone access before testing [shortcuts](doc:shortcut).

## Test during a game

Put the channel on the second screen and a full-screen game on the primary screen. Try automatic detection and manual game mode. Verify that the speaking indicator repaints on transitions. Measure GPU submissions and memory as you minimize and restore the window. Run the [voice latency tests](doc:latency) as well. Preview screenshots cannot measure game frame times or driver overhead.

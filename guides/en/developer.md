# Development entry points

Rble retains the 1.5 server and protocol files. Independent native apps connect through the shared Rust core. For a first integration, sign in, join a room and exchange Opus in both directions.

## Code map

| Directory | Responsibility |
|---|---|
| `accounts` | HTTPS, sessions, permissions, messaging, audit and private auth socket |
| `src/murmur` | TLS control, channel ACLs, encrypted UDP relay and voice SQLite |
| `sdk/wasm`, `sdk/bot` | [Wasm ABI and examples](doc:wasm), [Bun bot](doc:bots) |
| `crates/rble-protocol` | Message types shared between client and service |
| `crates/rble-core` | Account requests, WebSocket, voice protocol, DSP and local cache |
| `clients/desktop` | Shared native sessions, voice state projections and system credential vault |
| `clients/slint`, `clients/ios`, `clients/android` | Native [desktop](doc:slint), [iOS](doc:ios) and [Android](doc:android) interfaces |

## First build

Use a complete `rble` checkout, current stable Rust, a C/C++ compiler and CMake. Linux audio tests also require pkg-config and ALSA development headers. Protocol generation uses a pinned protoc.

```sh
cargo test --locked -p rble-accounts
cargo test --locked -p rble-core -p rble-desktop
cargo clippy --workspace --all-targets --locked -- -D warnings
```

The Slint project has a separate lockfile. Run [latency checks](doc:latency) separately from builds to avoid contention during timing and device tests.

## Connect one session

Use the [account API](doc:api) for a session and one-time ticket. Complete the [TLS handshake](doc:control) and exchange Opus using [voice datagrams](doc:voice). Wait for channel confirmation before fetching [messages](doc:messages). Use the [event stream](doc:events) for refreshes. UI code consumes state updates from the [native architecture](doc:native).

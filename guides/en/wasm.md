# Award points with a Wasm plugin

Use account schema 15 or later. Start with the welcome example in a test community. It rewards newly registered members and counts registrations in its own storage.

## Install your first module

1. Open `sdk/wasm` in the Rble core checkout. Build both examples below. Look in `target/wasm32-unknown-unknown/release/examples/`.
2. With plugin management, member viewing and member management rights, open Plugins and install `welcome.wasm`. Compare its SHA-256 to a trusted build.
3. Enter a name and version `1.0.0`. Subscribe to member registration and select the profile and key-value capabilities. Enter `{"xp":10}` as configuration. Leave channel and message access empty.
4. Save and enable the module. Register an ordinary account and verify that it gained 10 XP. Refresh the plugin to inspect calls, execution time, fuel and recent errors.

```sh
rustup target add wasm32-unknown-unknown
cargo build --locked --target wasm32-unknown-unknown --release --examples
```

The resulting manifest contains the following `scope`.

```json
{
  "events": ["account.registered"],
  "capabilities": ["profile", "key_value"]
}
```

The second example, `moderation.wasm`, requires a test channel with text enabled, moderation rights, `read_text` and the `before_message_send` hook. Configure `{"blocked":"stop!"}` and try an ordinary message followed by one containing the marker. Check both outcomes before expanding access.

## Replace or disable a module

Use `GET /api/v1/admin/extensions` for eligible channels and events. Install with `POST /api/v1/admin/plugins`, supplying a name, initial revision 0, Base64 module and manifest. The manifest contains an ABI number, semantic version, SHA-256, scope and optional hooks, configuration, role IDs and cosmetic IDs. Configuration is visible to authorized administrators. Keep it under 4 KiB and free of secrets.

Read the current revision and status with `GET /api/v1/admin/plugins`. Submit the revision and complete manifest to `PUT /api/v1/admin/plugins/{id}`. Omit the module when editing settings. The host validates and warms a replacement before switching. On conflict, reload and review the differences.

`POST /api/v1/admin/plugins/{id}/{action}` accepts `disable`, `enable`, `reload` or `uninstall` with a revision. Reloads and replacements with unchanged grants retain progress. Re-enabling or changing grants starts at the latest cursor. Uninstalling removes the module and its KV data. Previous rewards and messages remain. If a release fails, disable it and replace it with a trusted build.

## Rust SDK and ABI 1

The `export!(handle)` macro in `sdk/wasm/src/lib.rs` generates the entry points. Export `memory`, allocate input space with `rble_alloc(i32) -> i32` and accept an offset and byte length with `rble_handle(i32, i32) -> i64`. The upper 32 bits of the return value hold the result offset, the lower 32 bits hold its length and zero means an empty response. The only optional import, `rble_v1.emit(i32, i32)`, stages one operation.

Inputs are UTF-8 JSON with `abi`, `hook`, `config` and optional `data` and `context`. Each invocation starts fresh. Use `init` for validation. Synchronous hooks cannot stage operations.

| Hook | Input and result |
|---|---|
| `check_custom_permission` | Member, channel instance and operation. Return `{"allow":true}` or an explicit denial |
| `before_message_send` | Sends, edits and new topics in approved channels, including notification cards. Return a verdict |
| `resolve_client_config` | Target member ID and current settings. Return a valid `settings` patch or an empty response |
| `event` | A committed [domain event](doc:events). Stage operations with `emit` and return an empty response |

Review can only narrow existing rights. Private conversations and channels guarded by native ACLs are excluded. Configuration errors retain valid settings. Review failures block the operation until an administrator fixes or disables the rule.

## Host capabilities and limits

The host provides `context.profile`, `context.metadata` and `context.kv` only when granted. Use `reward` for XP and levels, `metadata` for the plugin's own member fields and `kv` for up to 16 KiB of private state. The `role` and `cosmetic` commands only affect approved ordinary roles and cosmetics. A module can revoke its own grants. The `post` field of `send` uses the [bot message](doc:bots) format. The event determines the affected member.

Modules are limited to 1 MiB, with a 256 KiB code section and up to 2048 functions. Wasmtime excludes WASI, network access, files, threads and start sections. Each call has 8 MiB of linear memory and two million fuel units. Initialization, synchronous checks and event processing have budgets of 75, 20 and 50 ms. Inputs fit in 96 KiB. The response and up to 12 commands share 32 KiB. Calls run serially per module, with two active instances at most across the service. The voice relay runs no plugins.

Three errors in a rolling minute trip the current revision. The last 16 reports use fixed error codes. Reload after fixing the cause. Event effects and the cursor commit together or roll back together. Use a [bot](doc:bots) for network integrations.

# Resources and software releases

Keep data resources and executable code on separate channels. Config, text, themes and cosmetics can follow resource manifests. Executable changes must follow a trusted software release process.

## Manifest and verification

Select by stable or beta channel, platform, architecture, source version and destination. Record minimum version, mandatory or suggested policy, rollout bucket, icon pack, sizes and SHA-256. Store full packages and patches in [object storage](doc:media). Sign canonical manifests offline with Ed25519 and keep signing secrets away from application servers.

Clients pin trusted roots and check signatures, versions, expiry and architecture before verifying downloaded and reconstructed files. Keep the working version on unknown keys, downgrades, expiry or digest mismatch. The console handles signed results and controlled release policies only.

## Installation by platform

| Platform | Planned behavior |
|---|---|
| Windows x64 and macOS | Verify the base, fetch zstd or bsdiff patches in the background, verify platform signatures and switch atomically after exit |
| iOS | Link only to full releases in TestFlight or the App Store |
| Self-distributed [Android](doc:android) | Reconstruct and verify a complete signed APK and invoke the system installer |

Verify a full download if a delta fails. Preserve a rollback copy and record the result. Schedule downloads, patching and disk verification below voice work. Avoid restarts during a call. Data-only updates remain subject to platform rules and [icon compatibility](doc:config-cloud).

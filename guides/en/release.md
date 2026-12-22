# Client updates and distribution

For installation steps, see [downloads](doc:downloads). Beginning with desktop preview 4 and public Android build 5, Rble reads a signed manifest from its own object storage. Changing your community server leaves the software update source unchanged.

## Checks and downloads

Desktop preview 15 and later check about 12 seconds after startup and every 30 minutes. Android checks in the foreground about every six hours. A failed check retries after about 15 minutes. For a manual check on the latest desktop build, click your top-left avatar and choose **关于与更新**. No community account is required. Network I/O, verification and patching run outside the voice executor. iOS updates come through TestFlight.

From desktop preview 6 and Android build 7, the build selects `preview`, `beta` or `stable`. Public previews read `updates-preview-v3.json`. Desktop previews 4 and 5 and Android builds 5 and 6 still use `updates-v2.json`. Desktop preview 3 reads `desktop-v1.json` from the website.

The envelope contains an unpadded Base64URL `payload` and `signature`. The client verifies the exact payload bytes using a built-in Ed25519 public key, then checks the schema, channel, issue and expiry times, platform and build number. Manifests can be valid for up to 121 days. Clients accept only the fixed HTTPS origin and predetermined filenames. They reject older revisions and changes to an existing build's artifacts.

## How themes and artwork update

Starting with desktop preview 8, Android build 9 and internal iOS build 14, Rble checks a separate signed resource manifest after you sign in to the default server. Colors, built-in font preferences, welcome text and images can update during a call. Community [configuration](doc:config-cloud) takes precedence and members keep their equipped backgrounds. Choosing another server skips this official theme check.

Clients reuse local files with matching digests. A new set takes effect only after every image passes integrity and decoding checks. A failed update keeps the previous valid theme until it expires, then the app returns to built-in defaults. The manifest carries presentation data only. iOS app updates still use TestFlight.

## Why did my teammate get an update first?

Windows, Mac and Android can ship independently. Each platform has its own build number, start time and rollout percentage. Your installation picks a random group locally and keeps it across checks. The update service never needs your account or device ID. Once the rollout starts, builds below the minimum get the update regardless of group. A required update can restrict new logins only after the installer has been downloaded and verified. Current calls and drafts are preserved.

## Incremental installers

Clients select a `zstd-prefix-v1` patch for the installed build. The dictionary is the installed executable on desktop and the installed APK on Android. Members can delete the installer from their last upgrade.

1. Check the dictionary size and SHA-256. Without a match, download the full installer.
2. Verify the patch length and digest, then reconstruct the installer locally with a bounded decoder. If fetching or applying the patch fails, fall back to the full download.
3. Check the result against its own signed size and digest. Desktop installers use different packaging for identical app binaries. The reconstructed APK is byte-identical to the full APK.
4. Recheck the file and session before installation. A failed check leaves the running build intact.

Upgrading from desktop preview 7 to 8 takes 7,149,970 bytes on Windows and 7,018,076 bytes on Mac. The patch from Android build 8 to 9 takes 3,435,587 bytes. That saves about 63%, 71% and 85% of the respective full downloads. Other versions depend on an exact base match.

## Installation

From desktop preview 15, only an explicit **立即安装** can interrupt a call. After rechecking the package and voice state, the client stores one short-lived return record in the operating system credential store. Relaunch arguments contain only a flag. The new process checks the server, account, target build, room instance and permissions. It leaves calls on other devices alone. See [updating during a call](doc:desktop-guide).

| Platform | Behavior |
|---|---|
| Windows x64 | When voice is idle, drafts are resolved and transfers are finished, the installer waits for the old process to exit, replaces the app silently and relaunches it. The preview EXE has no Windows code signature. |
| macOS 26+ on Apple silicon | Choose **立即安装** to open the system installer. The app and both PKG variants are signed, notarized and verified individually. |
| [Android](doc:android) ARM64 | Rble verifies the package name, increasing build number and signing certificate. Only an explicit choice opens system permissions or the package installer. |
| iOS | Install full builds using TestFlight. |

## Announce an update to your community

1. Open **版本分发** in [Management](doc:admin). This requires the [permission](doc:roles) `RELEASE_PUBLISH`.
2. Choose a channel and preview the verified builds, minimum builds, patches, icon packs, start times and rollout. Only a signed revision the community has yet to announce can proceed.
3. Confirm and check the revision in history. A `release.changed` event prompts clients on that channel to check the official feed. Clients coalesce repeated hints. A community cannot change the installation channel or download origin.

Use `GET /api/v1/admin/releases` to read the catalog, `POST /api/v1/admin/releases/preview` to preview and `PUT /api/v1/admin/releases` with the channel, preview digest and expected revision to announce. If the release changes, preview again. Administrators can do this from iOS while the iOS app itself stays on TestFlight.

Software publishers upload immutable full installers and patches first. Verify every download and digest before updating the pointer with an ETag precondition. Signing material stays in the build environment. Renew the manifest before expiry.

[Community themes and icons](doc:config-cloud) use an independent configuration snapshot. Clients report their icon pack version. When a preset requires a newer pack, they display Classic and suggest an update. In V3 each platform's `icon_pack_version` identifies the pack provided by that build.

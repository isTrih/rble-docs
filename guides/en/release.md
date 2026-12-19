# Client updates and distribution

For installation steps, see [downloads](doc:downloads). Beginning with desktop preview 4 and public Android build 5, Rble reads a signed manifest from its own object storage. Changing your community server leaves the software update source unchanged.

## Checks and downloads

Desktop checks shortly after launch. Android checks in the foreground. Clients check again about every six hours and retry after about 15 minutes on failure. About also offers a manual check. No community account is required. Network I/O, verification and patching run outside the voice executor. iOS uses internal TestFlight.

The `updates-v2.json` envelope contains an unpadded Base64URL `payload` and `signature`. The client verifies the exact payload bytes using a built-in Ed25519 public key, then checks schema 2, the `preview` channel, issue and expiry times, platform and build number. Manifests can be valid for up to 121 days. Clients accept only the fixed HTTPS origin and predetermined filenames. Desktop preview 3 still reads `desktop-v1.json` from the website.

## Incremental installers

Clients select a `zstd-prefix-v1` patch for the installed build. The dictionary is the installed executable on desktop and the installed APK on Android. Members can delete the installer from their last upgrade.

1. Check the dictionary size and SHA-256. Without a match, download the full installer.
2. Verify the patch length and digest, then reconstruct the installer locally with a bounded decoder. If fetching or applying the patch fails, fall back to the full download.
3. Check the result against its own signed size and digest. Desktop installers use different packaging for identical app binaries. The reconstructed APK is byte-identical to the full APK.
4. Recheck the file and session before installation. A failed check leaves the running build intact.

From desktop preview 4 to 5 the Windows patch is 6,078,693 bytes and the Mac patch is 6,241,443 bytes. The Android build 5 to 6 patch is 2,989,789 bytes. This saves about 67%, 73% and 87% of the respective full downloads. Other versions depend on an exact base match.

## Installation

| Platform | Behavior |
|---|---|
| Windows x64 | When voice is idle, drafts are resolved and transfers are finished, the installer waits for the old process to exit, replaces the app silently and relaunches it. The preview EXE has no Windows code signature. |
| macOS 26+ on Apple silicon | Choose **退出并安装** to open the system installer. The app and both PKG variants are signed, notarized and verified individually. |
| [Android](doc:android) ARM64 | Rble verifies the package name, increasing build number and signing certificate. Only an explicit choice opens system permissions or the package installer. |
| iOS | Install full builds using TestFlight. |

## Publishing and future work

Publish immutable full installers and patches first. Verify every download and digest before updating the pointer with an ETag precondition. Signing material stays in the build environment. Renew the manifest before expiry.

[Community themes and icons](doc:config-cloud) use an independent configuration snapshot. Clients report their icon pack version. When a preset requires a newer pack, they display Classic and suggest an update. Binary releases use the `preview` channel. Stable and beta channels, phased rollouts and minimum versions are planned.

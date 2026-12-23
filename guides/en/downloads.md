# Download and install

Use the buttons above for Windows, Mac or Android. Windows and Mac also offer a mirror and a GitHub link. If the mirror reports too many requests (HTTP 429), choose **Direct from Rble**. On iPhone, install through a TestFlight invitation. To join a community, you’ll need its server address and an account or registration code.

Desktop preview 25 keeps the white window frame at the same width. Different shades of blue-gray distinguish the navigation bar, channel list and chat. Rble uses system corners where available on Windows 11. Windows 10 uses a softer edge, though some scaling levels may still show slight jaggedness.

The default server accepts 8 to 128 characters for registration, changes and resets. Existing passwords still work. Older community servers may still require at least 12 characters.

The local photo and video cache has no fixed size limit. Even after a restart, you can reuse cached media when you sign back into the same account and server and still have access. You can [check usage or clear the cache](doc:chat).

## Install on Windows

Use an x64 PC running Windows 10 22H2 or later. Check **Settings → System → About → System type**. This build targets x64 processors only.

1. Download the file ending in `-setup.exe` and verify its SHA-256 checksum as described below.
2. Open the installer and follow the prompts to install for your account. Launch Rble from Start or choose to create a desktop shortcut.
3. [Check your connection and sound](doc:connect) from the sign-in window. The desktop interface is in Simplified Chinese.

This preview has no Windows code signature. Windows may report an unknown publisher. The package passed x64 format, dependency and file checks. The installer reconstructed from the previous preview also passed verification. Game performance and audio hardware still need device testing. If Windows blocks the app, keep protections enabled and check with your operator before continuing.

## Install on Mac

Open **Apple menu → About This Mac**. Check for macOS 26 or later and an Apple chip. This build does not support Intel Macs.

1. Verify the `.pkg` installer. Quit any older version of Rble from the menu bar.
2. Double-click the installer, follow the prompts and open Rble from Applications.
3. Allow microphone access when you first test your sound or unmute.

The Mac build is signed with Developer ID and notarized by Apple. Both the installer and the app passed signature and Gatekeeper checks.

## Install on Android

Rble requires Android 10 or later and a system that runs 64-bit ARM apps (`arm64-v8a`). On Android 10–13, install build 13 or newer. All supported phones use the same APK. A 32-bit OS cannot install it, even with a 64-bit processor.

Choose **Download APK**. Match `Rble-0.2.0-27-android-arm64.apk` and its checksum to the download above.

1. Open the APK in Downloads. If asked, allow this browser or file manager to install the app. You can revoke that permission afterwards.
2. Look for Rble (`com.chaozj.rble`). Keep system security checks enabled. Before signing in, use the headphones in the upper left to [test your connection and sound](doc:connect). The information button in the upper right opens **关于 Rble**, including the [privacy guide](doc:privacy).
3. Future versions with the same signature can update this installation in place. The internal test build has its own app ID and data. Sign in again when you switch to the public app.

## Verify your download

Expand **Show SHA-256 checksum** for your system above. Open PowerShell or Terminal in the folder containing the installer. Run the matching command and compare all 64 characters, ignoring letter case. If the file was renamed, use its new name in the command.

**Windows PowerShell**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Rble-0.2.0-25-windows-x64-setup.exe | Select-Object -ExpandProperty Hash
```

**macOS Terminal**

```sh
shasum -a 256 Rble-0.2.0-25-macos-arm64.pkg
```

If the checksums differ, keep the file closed. Delete that copy and download again. On desktop, try the original on GitHub. A matching checksum confirms that the bytes match. Your operating system checks the publisher’s signature separately.

## Updates and other devices

Desktop preview 4 and Android build 5 introduce automatic update checks and background downloads from Rble storage. Clients prefer a smaller incremental patch when available. On desktop preview 19 and later, open your top-left avatar and select **关于与更新 → 检查更新**. In previews 16–18 start with the gear at the bottom left. On preview 15 use the avatar menu.

The Windows patch from 24 to 25 is about 9.1 MiB. Rble uses the installed executable to rebuild the new version. You can delete the old installer. If the executable does not match or patch verification fails, Rble downloads the full installer automatically. Leave patch installation to the app.

When upgrading from desktop preview 15 or later, choose **立即安装** after verification to leave voice, install the update, reopen Rble and [return to the room](doc:desktop-guide). Checking and downloading leave your call running.

- **Windows** waits for voice and reconnects to end, drafts to be resolved and transfers to finish. It then installs silently and relaunches Rble.
- **Mac** shows **更新已就绪**. Select it, choose **立即安装** and follow the system installer.
- **Android** offers **安装更新** under **主菜单 → 我的 → 关于 Rble**. On first use, Android may ask you to allow installation from Rble. Return to Rble to confirm. The full APK above also works.

On desktop preview 3, manually check, download and install once through **关于 Rble**. For earlier desktop versions or Android build 4 and below, install the current version from this page once. Quit an older desktop app from its tray or menu bar before using the installer. For help, see [common problems](doc:help).

There is no browser client. For background calls, lock screen settings and beta feedback, see [mobile calls and the lock screen](doc:mobile).

## Install on iPhone with TestFlight

The public iPhone beta is open. Build 28 and later support iOS 18 or newer. Install the latest build in TestFlight. This beta is not offered in France. Read [privacy and data use](doc:privacy) before joining.

1. Install Apple’s [TestFlight](https://testflight.apple.com/) from the App Store. On the same iPhone, tap **Join the TestFlight beta** above, then **View in TestFlight**.
2. Check that the app is Rble. Tap **Accept** the first time, then **Install**. TestFlight also provides updates.
3. Open Rble and tap the headphones in the upper left of the sign-in screen. You can [check the connection and test your microphone](doc:connect) before signing in. The interface is in Simplified Chinese.
4. Sign in with an existing community account or ask the community operator for a registration code. The TestFlight invitation only provides access to the app.

If Apple says the beta isn’t accepting new testers, try the same link again when testing opens. A new community registration code won’t change TestFlight availability.

## Install on Apple Watch

Use watchOS 26 or later. Pairing or updating to watchOS 26 requires a compatible iPhone with iOS 26 or later. In TestFlight on iPhone select a 0.2.0 build containing the Apple Watch app. If it does not install automatically, open the Watch app on iPhone, find Rble and tap **Install**. Sign in on the watch to use [chats and voice](doc:mobile) over Wi-Fi or an active cellular plan. The watch uses the same invitation and regional scope as the iPhone beta.

# Download and install

Download Android directly from Rble storage. The desktop mirror and GitHub offer the same installer in Simplified Chinese. If the mirror is unavailable, use the direct GitHub link for your platform. You’ll also need your server address and an account or invitation.

## Install on Windows

Use an x64 PC running Windows 10 22H2 or later. Check **Settings → System → About → System type**. This build targets x64 processors only.

1. Download the file ending in `-setup.exe` and verify its SHA-256 checksum as described below.
2. Open the installer and follow the prompts to install for your account. Launch Rble from Start or choose to create a desktop shortcut.
3. [Check your connection and sound](doc:connect) from the sign-in window. The desktop interface is in Simplified Chinese.

This preview has no Windows code signature. Windows may report an unknown publisher. The package passed x64 format, dependency and file checks. The same source passed Windows builds and unit tests. Game performance and audio hardware still need device testing. If Windows blocks the app, keep protections enabled and check with your operator before continuing.

## Install on Mac

Open **Apple menu → About This Mac**. Check for macOS 26 or later and an Apple chip. This build does not support Intel Macs.

1. Verify the `.pkg` installer. Quit any older version of Rble from the menu bar.
2. Double-click the installer, follow the prompts and open Rble from Applications.
3. Allow microphone access when you first test your sound or unmute.

The Mac build is signed with Developer ID and notarized by Apple. Both the installer and the app passed signature and Gatekeeper checks.

## Install on Android

Choose **Download APK** on an ARM64 phone running Android 14 or later. Match `Rble-0.1.0-4-android-arm64.apk` and its checksum to the download above.

1. Open the APK in Downloads. If asked, allow this browser or file manager to install the app. You can revoke that permission afterwards.
2. Look for Rble (`com.chaozj.rble`). Keep system security checks enabled.
3. Future versions with the same signature can update this installation in place. The internal test build has its own app ID and data. Sign in again when you switch to the public app.

## Verify your download

Expand **Show SHA-256 checksum** for your system above. Open PowerShell or Terminal in the folder containing the installer. Run the matching command and compare all 64 characters, ignoring letter case. If the file was renamed, use its new name in the command.

**Windows PowerShell**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Rble-0.1.0-3-windows-x64-setup.exe | Select-Object -ExpandProperty Hash
```

**macOS Terminal**

```sh
shasum -a 256 Rble-0.1.0-3-macos-arm64.pkg
```

If the checksums differ, keep the file closed. Delete that copy and download again. On desktop, try the original on GitHub. A matching checksum confirms that the bytes match. Your operating system checks the publisher’s signature separately.

## Updates and other devices

From desktop preview 3 onward, open **关于 Rble** (About) from sign-in or the channel list. Select **检查更新** (Check for updates). If an update is available, choose **下载更新** (Download). You can stay in your call while it downloads. Rble verifies the manifest signature, installer size and SHA-256. Finish your call, drafts and file transfers before selecting **退出并安装** (Quit and install). On older builds, quit Rble from the tray or menu bar and install from this page. For help, see [common problems](doc:help).

iPhone uses invitation-only TestFlight. Android is available above. There is no browser client. See [mobile calls and the lock screen](doc:mobile).

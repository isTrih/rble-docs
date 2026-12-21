# Common problems

First identify where the problem occurs. Is it the download, sign-in, joining voice or the call itself? Keep the error message handy. Never share passwords or codes.

## The download fails or the app will not open

Choose **Direct from Rble** or **Download APK** on [download and install](doc:downloads). Desktop installers are also available on GitHub. If the mirror returns HTTP 429, switch sources. Check your OS, processor and installer checksum. Windows requires an x64 processor. The Mac build requires Apple silicon. Stop if verification fails or your operating system blocks the app.

## Cannot connect to the server

On the [sign-in screen](doc:connect), check the host. Leave out `https://`, ports and paths. On desktop or iPhone, select the headphones, then **检测连接**.

- **账号服务** (account service) failed. Check the hostname, network and device clock. If the certificate does not match, keep your password private and confirm the address with your operator.
- **语音握手** (voice handshake) failed. Sign-in and voice use separate connections. Try a different network and tell your operator which check failed.
- **UDP 往返** (round trip) timed out. Try joining voice. A TLS tunnel can carry the call on restricted networks. Leave UDP preferred unless the issue persists across networks.

## Invalid invite or unexpected sign-out

Check that you entered the server that issued the invitation. An invite may have expired, reached its usage limit or been revoked. Ask the operator for a new one. Existing members can sign in directly. See [password resets and devices](doc:account#s4) if you lost your password.

## Teammates cannot hear me

Make sure your microphone is on. With global push to talk enabled, hold your chosen key while speaking. Check system microphone access for Rble and choose the right input under [audio and display](doc:talk). If the local test is also silent, check your headset’s physical mute switch.

## I cannot hear people or the sound cuts out

Turn on playback and select the right output. If just one person is silent, select their name and check their volume. Try wired headphones or another network for choppy audio. In **音频与显示**, choose **刷新** and note packet loss and device buffer errors.

On iPhone, disconnecting a wired or Bluetooth headset silences both playback and the mic. Reconnect, turn on the speaker first and unmute when ready. After a call interruption, iOS may allow playback to resume. The microphone stays muted. When [sending TestFlight feedback](doc:mobile), mention which device played the audio.

## Another device disconnects me or I cannot send messages

Each account has one voice connection per server. Joining on your phone ends the call on your computer. Chat can continue on other devices. Leave the pins list and check whether the room allows messages. Guarded rooms may require a voice session on the same device. See [channel chat](doc:chat).

## Is the app downloading a picture or video again?

Check your [local media cache](doc:chat), then open a received attachment, close the viewer and open the same message again. With diagnostics enabled, `preview_disk` means the viewer reused the local copy. `preview_downloaded` means the app fetched the full attachment. Both require an online permission check. Switching accounts, clearing the cache, a damaged file or insufficient disk space can prevent reuse.

## Export local diagnostics

Open **本机诊断** in desktop sound and display settings or in mobile settings. Enable recording, reproduce the problem and export the log. Only the latest 1 MiB of runtime state stays on the device. Review the file before deciding whether to share it. You can clear the log at any time.

If the problem persists, tell your operator the time, operating system, app version and steps that led to the error. Hide addresses, accounts, invites and private messages before sharing a screenshot.

## Where are desktop settings?

In preview 16 or later, click the gear at the bottom left or use `Ctrl+,` on Windows or `⌘,` on Mac to open [settings](doc:desktop-guide#s2). Look next to the headset before joining voice, or next to the speaker during a call.

If you see a sliders icon, use it for audio and display. On preview 15, click your avatar and select **关于与更新** to check for updates.

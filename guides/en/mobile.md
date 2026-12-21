# Calls and the lock screen

Use the signed APK on Android 10 or later with a 64-bit ARM operating system. On iPhone, use a TestFlight invitation with iOS 26 or later. See [downloads](doc:downloads) for both installation guides.

A short tone plays when another person joins your current call. Joining, switching rooms and loading the initial roster are silent. To turn it off, disable **同频道入场提示音** in the phone’s voice settings or **入场提示音** on desktop.

An icon by a message identifies the sending platform. The voice list shows the platform handling the call. [See the icons and image previews](doc:chat).

## Join a channel

Tap a chat for [messages or topics](doc:chat). Tap its title or long-press the list entry to see details. Double-tap a voice room or use its headphones button to join. For the default room, use **加入默认语音** under your avatar on iPhone or the headphones above the chat list on Android. Headings group rooms. Each account can talk on one device at a time. Confirming a handoff ends the previous call.

On iPhone, tap the green waveform next to Back for call controls. Use the top-right microphone to mute or unmute. Joining leaves the conversation and composer in place. Go back to the chat list for the floating call window. On Android use the bottom call bar. Both clients show the room, participant count and join time. The mic controls what others hear from you. The speaker controls what you hear. Switching apps releases push-to-talk.

Open the top-left avatar or menu in the chat list and select [Management](doc:admin) if your account has permission.

## Switch your iPhone speaker or headset

Tap the green waveform or the floating call window in the chat list. Open **通话设备** (call device) and select **扬声器** (speaker), **听筒** (earpiece) or a connected headset. Automatic selection prefers a headset. When no headset is connected, change **无耳机时首选** in voice settings, even during a call. The speaker icon only toggles listening.

From build 18, listening on the phone speaker with the microphone off uses media playback where possible. Turning on the mic switches the phone microphone and speaker together. Use the volume buttons to adjust playback.

For two-way Bluetooth calls, connect a headset that supports calls in iOS. Under **通话设备**, select its name or **蓝牙耳机**, wait for **正在切换…** to clear and unmute. In voice settings, **蓝牙通话 · HFP** means both ports are on the headset. **蓝牙播放 · A2DP** is for listening only.

If neither person hears the other, check that playback and the microphone are on. Hold the talk button if required. Take turns speaking and tap **刷新语音数据**. Check **音频回调** (audio callbacks) and **有声音的回调** (callbacks with a signal). The capture and playback counts show when the phone receives or sends non-silent audio at the device boundary. Both can stay still in a quiet room. If a device stops responding, tap **重新接通音频**.

Disconnecting a headset pauses playback and mutes your mic. When it is safe to listen, select a device and unmute separately if needed.

## Lock your iPhone or switch apps

Open **语音设置** and enable **锁屏与灵动岛显示通话**. Allow Live Activities in the system settings for Rble. The Lock Screen and expanded Dynamic Island show the channel, headcount and join time. Turn off that display to keep the channel name private while staying in the call.

Open the call controls and select **画中画** (Picture in Picture) when available. Under **语音设置**, turn on **切到后台时使用画中画** to request automatic PiP. iOS controls its availability. Live Activities handle the lock screen and Dynamic Island separately.

Leave listening on to hear teammates in the background. You can mute your microphone. If you turn off both directions, iOS may suspend the app. After a long suspension or network change, Rble tries to return to your previous channel.

## Android Picture in Picture and call notifications

Tap the device name on the call bar to switch between the speaker, earpiece and connected headsets. A check mark shows the output reported by Android. If the sound comes from a different device, check your connections and compare with the [local sound check](doc:connect) next time you sign in.

Android 10 and 11 let you switch between the speaker and the earpiece, wired or USB device selected by Android. Bluetooth headsets need voice audio (SCO). Rble prefers a connected headset and otherwise starts on speaker.

On Android 13 or later, allow notifications when you first join voice. The call notification shows the channel, headcount and elapsed time. Use it to mute or leave. Return to the app to turn on the microphone.

On supported devices, open **主菜单 → 我的** and enable **通话时自动画中画**. The system window shows only the call summary. Return to Rble for messages.

The app preview is visible by default. On Android 10 through 12L, hiding the preview also blocks screenshots. On Android 13 and later you can hide the preview independently.

If only local connections fail on Android 17 or newer, tap the server name on the sign-in screen and select **允许连接局域网服务器**. The server certificate must match the hostname you enter.

## No audio when you return

- After unplugging a headset or taking another call, confirm the output device and turn the speaker and mic back on as needed. An interruption will never unmute you.
- If access was revoked, allow Rble to use the microphone in system settings. Return to the channel to unmute. If you see **恢复通话音频** on iPhone, wait until the other call ends before using it.
- If iPhone keeps reconnecting, note how long the app was in the background, any network change and the reconnect counter under **语音设置**. Android has call diagnostics under **我的**. Avoid sharing account details, connection records or screenshots with private data.

See [voice controls](doc:talk) and [troubleshooting](doc:help).

## Report a call problem in TestFlight

If you lose audio after switching apps or locking your iPhone, note how long the silence lasts. Back in Rble, check **麦克风** (microphone), **通话设备** (call device) and **本次通话重连** (reconnect count) under **语音设置**. Check which device you actually hear sound from, including the speaker, earpiece or headphones.

Open TestFlight, choose Rble and tap **Send Beta Feedback**. Include your iPhone model, iOS version, Rble build and any network or audio device changes. A short description helps. For example, “I was listening on Bluetooth headphones. Audio stopped 30 seconds after I locked the screen and came back when I unlocked it. The reconnect count went from 0 to 1.” Leave out account details, passwords, invite codes and private conversations.

## Use Apple Watch independently

watchOS can display its own call screen or status indicator. Rble supplies “Rble · channel name” as the title. Use the mic and leave buttons inside Rble. When reporting audio gaps, mention your network and whether a Bluetooth headset was connected.

Install a Rble 0.2.0 beta containing the watch app in TestFlight on iPhone. Check that it is installed on Apple Watch, open Rble on the watch and sign in to the same community. Each device stores its own session. Use Wi-Fi or an active cellular plan on a cellular watch.

1. Open chats to see recent messages, topics and voice participants. Filter unread conversations at the top right. Type or dictate a reply in a chat.
2. Select **加入语音**. Allow microphone access and unmute to speak. With access denied you can listen only. The call shows participant count, elapsed time and transport.
3. If the phone is already in a call, confirm **接手通话** to transfer it to the watch. Reading and sending text leave phone audio connected. To change rooms on the watch, end the current call first.

Starting with build 26, tap a picture in a message to see its thumbnail. Use the arrows to browse a stack. During calls the watch uses only thumbnails already cached for this account. It loads new ones after the call. Use a phone or computer to zoom the full image, play video or forward a picture.

The watch uses the system calling service. Availability varies by device, region and network. If the system declines a call, you can still send and receive messages on the watch. Use the phone for voice and report the error number if shown, watch model, OS version, headset and network type.

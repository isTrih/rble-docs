# Calls and the lock screen

Mobile builds are in private testing. The iPhone app requires a specific TestFlight invitation. Android has an internal build. The [downloads page](doc:downloads) lists the public desktop previews.

## Join a channel

Sign in with your community account and choose **连接语音** to join the default channel. Tap another channel to move there with the same mic and speaker settings. Section headings are for navigation only. Joining from another device ends the previous voice connection for that account.

The call bar shows the channel, participant count and join time. The mic controls what others hear from you. The speaker controls what you hear from them. Tap a member to adjust just that voice. Switching apps releases push-to-talk.

## Lock your iPhone or switch apps

Starting in iOS 26 preview 0.1.0 build 5, open **语音设置** and enable **锁屏与灵动岛显示通话**. Allow Live Activities in the system settings for Rble. The Lock Screen and expanded Dynamic Island show the channel, headcount and join time. Turn off that display to keep the channel name private while staying in the call.

Leave listening on to hear teammates in the background. You can mute your microphone. If you turn off both directions, iOS may suspend the app. After a long suspension or network change, Rble tries to return to your previous channel.

## Android call notification

On a 64-bit ARM device running Android 14 or newer, allow notifications when you join. The call notification shows the channel, headcount and elapsed time. Use it to mute or leave. Return to the app to turn on the microphone.

If only local connections fail on Android 17 or newer, tap the server name on the sign-in screen and select **允许连接局域网服务器**. The server certificate must match the hostname you enter.

## No audio when you return

- After unplugging a headset or taking another call, confirm the output device and turn the speaker and mic back on as needed. An interruption will never unmute you.
- If access was revoked, allow Rble to use the microphone in system settings. Return to the channel to unmute. If you see **恢复通话音频** on iPhone, wait until the other call ends before using it.
- If iPhone keeps reconnecting, note how long the app was in the background, any network change and the reconnect counter under **语音设置**. Android has call diagnostics under **我的**. Avoid sharing account details, connection records or screenshots with private data.

See [voice controls](doc:talk) and [troubleshooting](doc:help).

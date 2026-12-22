# Microphone, push to talk and game mode

During a call, the lower-left microphone controls whether others can hear you. The speaker controls what you hear. The two switches work independently. Turning off playback can leave your microphone live.

## Choose devices and adjust volume

On desktop, select your top-left avatar and open **设置 → 语音与音频** (Voice and audio). Select your microphone under **麦克风** and output under **扬声器**. If a device error appears after switching headsets, choose the right device and select **重新连接设备**.

If only one teammate is too quiet or too loud, open the chat title, select their name under **语音成员** and drag the volume slider. The new server balances speech levels for compatible senders. `100%` applies no further change, `0%` silences that person locally and `200%` is the maximum. This setting leaves their microphone untouched.

![Open the chat title for channel details and select a teammate in the voice list](../../site/assets/desktop-info.png)

You can switch **发送音质** (outgoing quality) during a call. Start with **均衡** at 48 kbps. Try **省流** at 32 kbps on an unstable uplink or **高清** at 64 kbps when bandwidth allows. All three use Opus and keep the same frame duration. The server can cap the effective bitrate.

## Use global push to talk

1. [Join a channel](doc:connect) by selecting **加入默认语音** or double-clicking a voice channel.
2. Open **语音与音频** and enable **全局按住说话**. The default key is `F8`.
3. Return to the channel and unmute. Hold `F8` or the on-screen **按住说话** button while speaking. Release it to stop sending. The global key works while your game has focus.

If the key is already taken, choose a different combination. On a Mac, you may need to hold `Fn` as well. Turning push to talk off restores voice detection. Mute the mic for privacy.

## Reduce noise and echo

When a low rumble follows someone’s voice, ask the speaker to turn on **麦克风低频过滤**. It attenuates frequencies below 105 Hz even during speech. **收听时过滤低频** applies a local filter to all voices you hear. Turn it off if deeper voices sound thin.

Enable **背景降噪** for steady noise from fans or air conditioning. If others hear themselves, use headphones or lower your speaker volume and check **消除回声**. The pre-login test has its own suppression switch and does not change your call settings.

## Game mode and the floating window

Windows detects full-screen games. You can also enable **游戏模式** in **外观与字体** to reduce animated updates. Use the window icon on the call bar to open the [floating voice window](doc:desktop-guide). Expand it for members and recent messages from the call’s own channel. It fades when it loses focus. Closing it keeps the call active. Use the icon again to reopen it.

Select **显示 Rble** in the system tray or Mac menu bar to restore the main window. To disconnect, select **离开语音** or **退出 Rble**. See [common problems](doc:help) for sound that keeps cutting out.

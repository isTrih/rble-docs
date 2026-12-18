# Join a channel

Ask the operator whether the server runs Rble accounts. Get a single invitation over a private channel. Use headphones for the first call to keep speaker sound out of the microphone.

## Check sound before sign-in

Select the headphones on the sign-in screen to open **连接与声音**. Select **检测连接** to check account readiness, the voice handshake and a UDP round trip. This works without an account and leaves other devices connected. See [reading the results](doc:debug).

Choose **录 3 秒并回放**, allow microphone access and speak for three seconds. Playback starts after recording ends. Try a second take with noise suppression off. The sample stays in local memory and is erased after playback or cancellation. Call preferences stay unchanged.

## Register and sign in

1. Use the test build provided by your operator. Desktop targets Windows 10 22H2 or later on x64 and macOS 26 or later. The initial mobile target is iOS 26.
2. The default host is `chat.trih.top`. For another server, enter a hostname or IP without a scheme, port or path. The certificate must cover that address.
3. Choose registration and enter a username, password and invite. Existing members can sign in directly. Disable remembered sign-in on shared devices.
4. If trust validation fails, check [network settings](doc:network) with the operator. Keep credentials away from unknown hosts.

## Start a call

Connect to join the default room. Select another available channel to move. Section headings only group rooms. A second voice connection on the same account and server ends the previous one.

A cold start mutes the microphone. Enable it and grant system access when prompted, or configure [push to talk](doc:shortcut). Turning off speakers affects local playback only. Both settings survive a move. Select a member to adjust their volume. A value of zero silences them locally.

On iPhone, disconnecting a wired or Bluetooth headset silences both the microphone and playback. After reconnecting the headset, tap the speaker to listen, then enable the microphone when ready. After a phone call, iOS may allow previously active playback to resume. The microphone stays muted. See the [iOS audio checks](doc:ios).

## Read the room

In the main and mixed channels, use [channel messages](doc:messages) for replies, cards and shared pins. Voice-only rooms have no message input. Check your microphone before stepping away. Desktop voice may stay connected with the main window closed. Revoke a lost device in [account sessions](doc:identity).

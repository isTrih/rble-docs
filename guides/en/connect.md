# Join a channel

Ask the operator whether the server runs Rble accounts. Get a single invitation over a private channel. Use headphones for the first call to keep speaker sound out of the microphone.

## Register and sign in

1. Use the test build provided by your operator. Desktop targets Windows 10 22H2 or later on x64 and macOS 26 or later. The initial mobile target is iOS 26.
2. The default host is `chat.trih.top`. For another server, enter a hostname or IP without a scheme, port or path. The certificate must cover that address.
3. Choose registration and enter a username, password and invite. Existing members can sign in directly. Disable remembered sign-in on shared devices.
4. If trust validation fails, check [network settings](doc:network) with the operator. Keep credentials away from unknown hosts.

## Start a call

Connect to join the default room. Select another available channel to move. Section headings only group rooms. A second voice connection on the same account and server ends the previous one.

A cold start mutes the microphone. Enable it and grant system access when prompted, or configure [push to talk](doc:shortcut). Turning off speakers affects local playback only. Both settings survive a move. Select a member to adjust their volume. A value of zero silences them locally.

## Read the room

In the main and mixed channels, use [channel messages](doc:messages) for replies, cards and shared pins. Voice-only rooms have no message input. Check your microphone before stepping away. Desktop voice may stay connected with the main window closed. Revoke a lost device in [account sessions](doc:identity).

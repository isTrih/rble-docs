# Privacy and data use

Rble is developed by 三氢 ([isTrih](https://github.com/isTrih)). This notice covers the Rble client and the default test community. You can select a different server at sign-in. Each community operates independently. Check its address and privacy practices before joining.

## Accounts and connections

The server uses your account, salted password hash, device ID, platform and version information to authenticate you, manage sessions and disconnect devices. Other members may see your nickname, avatar, bio, cosmetics, presence in a channel and approximate region. Rble does not track your activity for advertising.

The server records connection times and IP addresses for security audits and offline region lookup. You can view your own [connection history](doc:account). In the default community, only the built-in Owner can view another member’s full IP address. The server periodically removes connection records older than 90 days. Separate retention rules apply to server backups.

Members can see the platform that sent a message and the platform currently connected to voice. The community records Windows, Mac, Android, iOS or watchOS. Profiles can show your away status, cover, platform and app version including the build number. They omit device identifiers, OS versions and credentials. Editing preserves the original platform.

Selecting an external link sends it directly to the system. Browsing or downloading online fonts on desktop can share your network address with ZeoSeven or the font provider.

## Voice and lock screen

The microphone is used when you start a local sound check or speak in a call. The sound check records and plays audio in device memory. During a call the voice server relays audio to authorized listeners. It processes join, leave and connection quality information. Other people in a call may make their own recordings.

Revoke microphone access in system settings at any time. Local network permission allows connections to local servers. If you enable [Live Activities or Picture in Picture](doc:mobile), people nearby may see the channel name, participant count or call duration.

## Messages, attachments and device storage

The server stores messages, posts, direct messages, read progress and attachment references. Channel content follows channel permissions. Direct messages are displayed within the conversation. The server processes text including direct messages. They are not end-to-end encrypted. Authorized clients upload selected media and files directly to the community’s object storage. Anyone with a public media link may be able to open it outside the app. Following external links can reveal connection information to another service.

Remembered sessions use system-protected storage. You can sign out, revoke devices, [withdraw messages or clear cached media](doc:chat). Clearing local data does not erase the server’s copy. Accounts and content can remain after sign-out. Withdrawal cannot recall other people's copies, backups or publicly available media.

When a DEND invitation is visible, the device requests the published lobby and spectator lists directly over unencrypted HTTP. The lobby can see your network address. Other parties on the network path may read or modify the public lists. Preview requests omit the room code, message text and Rble credentials. The client matches the code locally and keeps preview data in memory. Selecting the action opens a page that includes the room code. Check the invitation source before proceeding.

When a supported Bilibili video link enters view on desktop, iPhone or Android, its embedded player contacts a third-party site. Even before playback, Bilibili may receive a network address, player information and the video identifier. Rble sends no community credentials or chat text to the player. Apple Watch does not load the player.

If you choose Install now during a desktop call, the system credential store holds the server, account number, requested build, timestamp, channel identifiers and mute settings. The first sign-in after the installer relaunches the app reads and removes this record. It expires after 15 minutes. Installer arguments contain no credentials.

## Feedback, reports and data requests

To request correction or deletion of your account and related data, or to report abuse, privately contact your community administrator. Specify the channel, time and scope of your request. The administrator may need to verify your identity. Never send passwords, invitation codes or session credentials.

iOS testers in the default community can reach the developer using Send Beta Feedback in TestFlight. Apple handles test data and feedback as described in [TestFlight privacy information](https://testflight.apple.com/). Review screenshots and diagnostics for personal details and private conversations before sharing. Keep personal data out of public code repositories.

# TLS control protocol

Port `64738/TCP` carries Mumble 1.5 control frames. In managed mode the [account service](doc:api) issues a voice ticket. The voice process verifies it over a private Unix socket. Clients use only the public TLS services.

## Request one admission ticket

After login, send the server number to `POST /api/v1/voice/tickets`. The `server` field defaults to 1. To join a specific voice room, use its `instance` from the channel list. The example uses a fictional identifier.

```json
{ "server": 1, "instance": "0123456789abcdef0123456789abcdef" }
```

A ticket lasts 30 seconds and is bound to the login session and voice server. Verify the certificate and host, then put the username and ticket into the username and password fields of `Authenticate`. Request a fresh ticket on reconnect. Keep tickets out of storage, URLs and crash reports.

A request for a room returns `409 voice_in_use` when another device is on a call. Ask the member to confirm the handoff before requesting a new ticket for the same room with `takeover=true`. Never set it automatically on reconnect. A failed admission leaves the original call connected. Older clients can omit `instance` to use the default entry point.

## Frame the handshake

Read a two-byte type and four-byte payload length, both in network byte order. Decode the payload using `src/Mumble.proto`. The Rust client limits a frame to 1 MiB, a type 1 media tunnel to 1024 bytes and initial synchronization to 8 MiB in total.

1. Receive a compatible `Version`, reply with the client version and send `Authenticate` with Opus enabled.
2. Apply `CryptSetup`, `ChannelState`, `UserState` and other incremental state.
3. Once `ServerSync` confirms this session, verify the root channel and cipher state and start [UDP probes](doc:voice).

## Switch or revoke a session

Request a move with `UserState.channel_id`. Wait for server confirmation before changing rooms. Stop old audio while waiting and preserve independent microphone and speaker settings. On rejection or removal, invalidate stale playout and room views. Refresh [channel state](doc:messages) upon rejoining to avoid showing messages in the wrong room.

## Avatars and moderation in the roster

An optional `portrait` contains only the avatar reference and equipped avatar and frame. Reuse cached artwork by revision. Open a profile when the user selects a member’s avatar. Use the account ID to start a private conversation when they choose **消息**. Direct message previews identify the other member with `peer_id`.

Show moderation controls only when the roster entry carries a boolean `managed_mute`. A value of `false` means the member can be moderated and has no server mute. Hide these controls when the field is absent. Role names and local microphone state do not establish permission. Send `{"muted":true}` to `PUT /api/v1/admin/users/{id}/voice-mute` to restrict speaking. Sending `false` only lifts the moderator restriction. The server rechecks permission on every request.

## Move a member in a call

An administrator with `USERS_MANAGE` and authority over the target member can call `GET /api/v1/admin/users/{id}/voice-move`. Display the source room and available destinations. After confirmation, send the returned `visit` and the chosen destination’s `instance` to `PUT /api/v1/admin/users/{id}/voice-move`. The built-in Owner cannot be moved.

The server checks the current call, source room and destination permissions for both participants, then waits for the voice server to confirm. The member keeps the same session and local mute and deafen settings. If the member switches rooms, disconnects, or the move fails or times out, refresh presence and ask the administrator to decide again. Never replay the old request automatically.

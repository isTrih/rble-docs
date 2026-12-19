# WebSocket and domain events

`/api/v1/ws` delivers changes to signed-in members. Data operations use [REST](doc:api). The stream drives refreshes and recovery. Voice media has a separate transport.

## Authenticate and stay connected

Native clients upgrade to WSS with a Bearer header. A browser must provide an allowed HTTPS Origin and login credentials to `POST /api/v1/ws/tickets`. Within 20 seconds, offer `rble.v1` then `rble.ticket.<ticket>` as subprotocols. The server selects only the former. Tickets are single use and origin bound. Keep credentials out of URLs and use exactly one upgrade method.

Each account may open up to 16 connections. The server rechecks sessions every 2 seconds and sends Ping every 25 seconds. At a heartbeat check, it disconnects if more than 65 seconds have passed without Ping or Pong. Only respond with standard heartbeat frames. Reauthenticate on 4001 and back off on 1013.

## Resume a subscription

Omitting a cursor starts at the latest position. Wait for `ready`, load initial state and then apply pending notifications. Deduplicate by `event_id`. Persist `cursor` after successful handling and pass it as a query parameter on reconnect. Batches contain up to 64 events. Gaps in visible cursors are expected. Resubscribe and reload on `invalid_cursor`.

Clients receive personal notifications, `directory.changed` and authorized events for the current mixed channel. On `message.sent`, `message.edited` or `message.withdrawn`, refresh using the [channel revision](doc:messages). Load a new snapshot on each move.

The active voice session can receive `appearance.changed` in mixed and voice-only channels. The event uses the member ID as `aggregate_id` and their profile revision as `aggregate_revision`, with an empty `payload` object. Coalesce bursts and refresh up to 100 cards per `POST /api/v1/members/cards` request. Refresh cards after moving or reconnecting. Voice-only channels never receive text events. Replay checks current membership and permissions too.

## Client configuration

On `config.changed`, request the [appearance snapshot](doc:config-cloud) again with the current device session and the last ETag. The event carries a revision and an empty `payload`. It omits device IDs, groups and targeting rules. Removing an asset can change the checksum within the same revision, so check the ETag even when the revision matches. Refresh on sign-in, reconnect, role or level changes, and at `next_change`.

## Transaction boundary

A write transaction records both audit and outbox entries. An event carries `schema_version`, `type`, `occurred_at`, `aggregate_type`, `aggregate_id`, `aggregate_revision` and a minimal `payload`. Internal audit context stays private. [Wasm](doc:wasm) and [bot](doc:bots) consumers have independent grants and offsets.

## Extension events, version 1

Administrators can use `GET /api/v1/admin/extensions` to discover available events and channel instances. Message text is excluded by default. Account events expose member identifiers and omit credentials, addresses, device IDs and administrative audit data.

| Category | Events |
|---|---|
| Registration and levels | `account.registered`, `profile.level_changed` |
| Cosmetics | `cosmetics.granted`, `cosmetics.revoked`, `cosmetics.expired`, `cosmetics.equipped` |
| Voice | `voice.joined`, `voice.channel_changed`, `voice.left`, `voice.duration_recorded` |
| Messages | `message.sent`, `message.replied`, `message.edited`, `message.withdrawn`, `message.pinned`, `message.unpinned` |
| Topics and files | `topic.created`, `topic.updated`, `file.added`, `file.removed` |
| Configuration | `config.changed` and `release.changed` for release revisions |

Channel payloads include `channel`, `instance` and `member` when available. A voice duration event reports `seconds` spent in one channel segment. Reusing a channel number cannot inherit an old grant. Direct messages, archived channels and channels guarded by native ACLs are excluded. Even with `read_text`, replay reads only currently visible text and cannot recover a withdrawn or hidden message. Effects from extensions do not feed other extensions.

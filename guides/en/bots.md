# Connect an external bot

Use account schema 15 or later. A bot can post match results, send notification cards or handle commands in approved channels. Each bot has its own identity. It cannot sign in as a member, join voice, access private conversations or read connection addresses.

## Try the Ping bot

1. Create a grant under Bots and select one public mixed channel. Subscribe to `message.sent` and select `read_text` and `send_messages`. A one-day lifetime is enough for testing.
2. Copy the one-time token into a credential manager. Have your launcher inject `RBLE_BOT_TOKEN` and `RBLE_ORIGIN`. The latter is the HTTPS origin of the account service including its port. Point `RBLE_BOT_STATE` at a SQLite file in a private directory.
3. Run `bun --no-env-file sdk/bot/ping.ts` from the core repository. Wait for Ready and post `!ping` in the channel. Expect Pong. Adding `send_cards` includes a notification card.
4. Revoke the grant after testing. To replace a credential, rotate it and restart the bot with the new token. The old connection closes.

Request text access only when needed. A push-only bot needs a channel and permission to post. Keep tokens out of command arguments, URLs, public configuration, screenshots and logs. The service stores only a digest. Tokens last 1 to 365 days.

## REST and WebSocket

Use the standard Bearer authorization header over HTTPS or WSS. Tokens in query strings or subprotocols are unsupported. Only member credentials can access administration routes.

| Action | Endpoint |
|---|---|
| Check scope and latest cursor | `GET /api/v1/bot/me` |
| Catch up | `GET /api/v1/bot/events` with optional `cursor` |
| Subscribe live | Upgrade `GET /api/v1/bot/ws` to WSS with optional `cursor` |
| Send | `POST /api/v1/bot/messages` |
| List and create | `GET /api/v1/admin/bots`, `POST /api/v1/admin/bots` |
| Rotate or revoke | `POST /api/v1/admin/bots/{id}/rotate`, `DELETE /api/v1/admin/bots/{id}` |

The first REST read starts at the grant boundary. Process up to 32 events per page, then persist the returned `cursor` even if `items` is empty. Continue while `more` is true. Open WSS with the last cursor, wait for `ready` and process [events](doc:events) in order. Omitting the WSS cursor starts at the latest event. Deduplicate by `event_id` and checkpoint after success. Replay checks current access again.

Each bot has up to two simultaneous streams and 120 API calls per minute. Back off after 429 or 1013. Stop and check the grant after 401 or 4001. Rotation starts a new authorization period.

## Send a notification

Replace the channel number and instance with values from the grant. Generate a fresh `nonce` for each message and reuse it on retry. Include a top-level `topic` when replying inside a topic. Notification cards require `send_cards`.

```json
{
  "channel": 0,
  "instance": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "message": {
    "nonce": "match-notice-001",
    "body": {
      "text": "Pong",
      "card": { "title": "Pong", "icon": "🏓", "fields": [] }
    }
  }
}
```

This endpoint excludes binary data, attachments, structured mentions and executable callbacks. Posts also pass through [channel review](doc:wasm). Messages from bots or plugins never trigger another extension event.

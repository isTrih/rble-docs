# External bots and subscriptions

External bots will have distinct principals, scoped REST operations and resumable WebSocket subscriptions. Use them for network tasks such as game results or external notifications. Bot login is unavailable in the first build.

## Authorize and rotate

Review requested events, channels and write permissions. Show a token once at creation and store only its digest. Rate-limit per instance and operation. Record issuance, last use, rotation and revocation. Close streams and reject old requests upon revocation. Do not reuse personal sessions, voice tickets or administrator credentials.

## Process deliveries

Parse the schema version from each [domain event](doc:events). Deduplicate by event ID and advance the cursor after durable processing. Filter replay using current permissions. Back off on transient errors and resynchronize visible resources outside the replay window. Check target channel and capability before sending a system card. Regular messages cannot carry interactive callbacks.

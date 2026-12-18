# Connection troubleshooting

Identify the first failing step. Record the time, versions, platform and anonymous error code. Restarting may interrupt live calls and remove evidence.

## Sign-in failures

| Symptom | Next check |
|---|---|
| HTTPS certificate mismatch | Hostname, SAN, device clock and intermediate certificates |
| 401 or expired session | Check revocations, resets and account state, then sign in again |
| 403 | Check origin, role and target hierarchy |
| 409 | Refresh the room or revision and confirm voice on this device |
| 429 | Stop automatic retries and let the rate limit expire |

If `/healthz` succeeds and `/readyz` fails, inspect volume mounts, ownership and schema versions. Preserve the existing database. See [recovery steps](doc:backup).

## Broken audio

In device settings, inspect transport, round trip, driver delay and concealment. A persistent tunnel warrants checking [UDP mappings and return traffic](doc:network). If one speaker sounds quiet, check their local gain first, then their mic. For echo, try headphones and verify echo cancellation.

Compare the same phrase over wired and Bluetooth devices or stationary and mobile connections. Check [latency components](doc:latency) and note route changes and buffer errors. RTT alone cannot measure what the listener hears.

## Chat unavailable

Check room mode, active device, native TextMessage access and [role overrides](doc:roles). When another device takes over voice, the old device loses access to that room's chat. Remove raw addresses, invites, credentials, device identifiers and message content from issue reports.

# IP regions and privacy

Members can inspect their own connections. Only the built-in Owner can read another member's full IP. Public cards show at most a country flag and broad region, such as “🇨🇳 浙江省·杭州市” or “🇨🇳 重庆市”.

## Recorded and public fields

The server uses the connection peer. Records include time, source, associated device, raw address and database version when available. Periodic cleanup removes entries older than 90 days. Set a separate retention policy for backups. Regions are estimates affected by carriers, proxies and mobile routes.

Clients read filtered country and region fields from member cards. Omit unknown locations. Never use a full IP as a fallback label. Viewing another user's detailed address over native voice also requires the applicable ACL. See [project sources](doc:source) for software and data licenses.

## Mount offline data

Append `compose.czdb.yaml` to the [managed deployment](doc:managed). Set `CZDB_KEY_FILE` to a private host file readable by the service UID. The default mount is `RBLE_DATA_ROOT/czdb`. Keep `current` pointing to a verified version directory on that volume with both `.czdb` files and `VERSION`. Offline mounts are read-only.

```sh
docker compose exec -T accounts rble-accounts check-czdb
docker compose kill -s SIGUSR1 accounts
```

After an atomic external directory switch, verify first and signal accounts. A failed reload keeps the last working data. Voice stays up throughout.

## Automatic updates

Append `compose.czdb-auto.yaml` after the offline overlay. Set `CZDB_DOWNLOAD_URL_FILE` to a protected file holding the authorized provider download address. This mode needs a separate writable data volume. The service extracts query authorization from that URL. Decryption uses the database key assigned by the provider. Never log the URL.

After a successful check, wait 15 days before checking again. Matching versions skip the download. Both IPv4 and IPv6 files must validate before switching. Failures preserve the current database and retry after a delay. Voice and sign-in remain available even if regions are unavailable.

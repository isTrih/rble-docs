# Configuration files

Voice reads a UTF-8 INI file. Rust accounts reads environment settings and protected files. Keep these configurations separate and avoid expanding secret values in output.

## Voice settings

The container's `/data/rble.ini` maps to `voice/rble.ini` on a managed host. The systemd example reads `/etc/rble/rble.ini`.

| Setting | Effect |
|---|---|
| `host`, `port` | Listener address and shared TCP/UDP port number |
| `database` | Voice SQLite file on persistent writable storage |
| `users` | Maximum concurrent users |
| `bandwidth` | Per-user bit/s limit. A low limit increases packet duration |
| `allowping` | Status probes required by the container health check |
| `sslCert`, `sslKey` | Paths to the PEM chain and key |
| `allowhtml` | Legacy text HTML policy, disabled in the sample |

## Managed account settings

`RBLE_ACCOUNT_DIR` holds `registry.sqlite`. `RBLE_PRIVATE_DIR` holds the bootstrap invitation and HTTPS certificates. `RBLE_AUTH_SOCKET` points to a private path shared by both containers. The obsolete `RBLE_ACCOUNTS_DB` direct database setting prevents startup.

`RBLE_ADMIN_ORIGIN` controls the [console](doc:console). `RBLE_CORS_ORIGINS` lists allowed browser origins. See [accounts](doc:identity) for seed invitations and [regions](doc:region) for `CZDB_DIR` and volume mapping.

## Check and apply

Use `docker compose config -q` to validate the structure. Signal the process for [reloadable settings](doc:reload). Schedule ports, process environment, paths and image changes for a maintenance window after a [backup](doc:backup).

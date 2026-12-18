# Live reload

Voice and accounts handle signals separately. Verify the Compose project, service, file and release before signaling. Keep the previous file for rollback.

## Voice INI

Only these voice settings reload. Omitted entries retain their previous value. Use a readable, nonempty UTF-8 INI of at most 1 MiB. A blank value, invalid type or range error rejects the entire batch.

| Key | Accepted values |
|---|---|
| `registerName`, `serverpassword` | Nonempty, up to 512 UTF-16 code units |
| `welcometext` | Nonempty, up to 8192 UTF-16 code units |
| `timeout` | 5 to 3600 seconds |
| `bandwidth` | The new managed core accepts live changes from 16000 to 558000 bit/s |
| `textmessagelength` | 1 to 65535 for legacy text messages |

The bandwidth limit applies per user. The 558000 bit/s default allows [10 ms packets](doc:voice). Check that clients support 20 and 40 ms packets before reducing it. Older standalone images lack this live change.

`serverpassword` affects standalone guest logins only. Reload cannot clear it. Accounts controls managed authentication.

## Signal the process

Replace the protected file atomically, preserving permissions. Use the first command for Compose or the second for systemd. Verify the change with a test connection.

```sh
docker compose kill -s SIGHUP server
```

```sh
sudo systemctl reload rble
```

Voice ports, TLS files, database and environment changes require a maintenance window. Follow [backup and restore](doc:backup) before changing images.

## Account certificates and region data

After replacing `private/cert.pem` and `private/key.pem`, run `docker compose kill -s SIGHUP accounts`. New connections should see the new chain. Failed reloads retain the previous one. Use `SIGUSR1` after an external [IP database](doc:region) update. The built-in updater switches automatically on success.

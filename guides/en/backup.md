# Back up and restore

A managed recovery point includes both databases, configuration, certificates, exact images and optional IP data. Restoring one SQLite file alone can leave users or channel instances inconsistent.

## Back up during maintenance

This example uses [external storage](doc:managed). Confirm the server is empty, prevent new writes and prepare a private backup destination outside the data root. Record both immutable image IDs, Compose file order and source revision.

```sh
docker compose stop server accounts
sudo sqlite3 -readonly "$RBLE_DATA_ROOT/accounts/registry.sqlite" 'PRAGMA quick_check'
sudo sqlite3 -readonly "$RBLE_DATA_ROOT/voice/rble.sqlite" 'PRAGMA quick_check'
```

Both checks should return `ok`. Use a protected, encrypted backup tool to capture the entire tree including SQLite WAL and SHM files and the actual release targeted by `current`. Manage keys separately. If the backup fails, restart the original version without upgrading.

## Rehearse in isolation

Restore into a new absolute path. Verify UID 10001, mode 0700 directories, certificate permissions and database integrity. Use a separate Compose project with external networking and ports disabled and the original images. Start accounts before voice and repeat [health checks](doc:verify). Never run `init` on a restored registry.

On a failed upgrade, stop new writes and restore the old images and complete data set together. Rolling back can lose later writes and revive old sessions. Reconcile revocations and account disables before reopening.

## Standalone container

`rble-docker/scripts/backup.sh` handles only the standalone Compose `state` volume. It stops the service, archives state and restarts a previously running server. Encrypt the archive because it contains private configuration. Managed mode requires both databases.

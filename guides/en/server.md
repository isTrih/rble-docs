# Choose a deployment

One Rble process handles authentication, channels, permissions and voice routing. The standard configuration persists state in SQLite. Control and media use the same port number over TCP and UDP respectively.

## Two installation paths

| | Docker Compose | systemd |
|---|---|---|
| Best fit | Container hosts and offline installs | Direct process and file management |
| Identity | UID 10001 | Dedicated `rble` system account |
| Settings | `/data/rble.ini` | `/etc/rble/rble.ini` |
| Database | `/data/rble.sqlite` | `/var/lib/rble/rble.sqlite` |
| Logs | `docker compose logs server` | `journalctl -u rble` |

Both examples publish only on the host loopback address by default. Pick one. Multiple instances on a host need separate state directories and distinct TCP/UDP port pairs.

## Bring the server online

1. Pick [Compose](doc:docker) or [systemd](doc:linux) and check port availability.
2. Test TLS, UDP and account policy. Use a regular account for the first login.
3. Set [external access rules](doc:network), then retest from another machine.
4. Keep a [recoverable backup](doc:backup) before adding channels and groups.

## Restricted networks

If access to GitHub or a base image registry is unreliable, build an image archive on a connected machine, verify it and import it offline. See [offline installs and mirrors](doc:offline).

# Choose a deployment

Use managed mode for native clients, invites, roles or channel chat. For 1.5 voice protocol checks, the voice server can run independently.

## Three installation paths

| Path | Services | Persistent state |
|---|---|---|
| [Managed Compose](doc:managed) | Rust accounts and voice | Identity and voice databases, two TLS file sets, optional IP database |
| [Standalone Compose](doc:docker) | Voice | INI and voice database in the `state` volume |
| [Ubuntu and systemd](doc:linux) | Voice | `/etc/rble` and `/var/lib/rble` |

In managed mode the voice process handles channels, native ACLs and audio routing. Rust handles identity and messages. A restricted local socket connects them. When accounts become unavailable, new logins fail and existing sessions have only a short lease.

## Before going live

1. Prepare certificates and an isolated instance in an empty directory. The examples publish only on host loopback.
2. [Verify locally](doc:verify), including TCP, UDP and denied logins.
3. Set up [network access and TLS](doc:network) and test from a separate device.
4. Check that a [backup](doc:backup) restores in isolation before inviting members.

## Existing deployments

Use separate Compose projects and data directories for each mode. If ports conflict, use another host. Compare registered IDs and channel ACLs in a migration rehearsal. On constrained networks, prepare [offline images](doc:offline) elsewhere.

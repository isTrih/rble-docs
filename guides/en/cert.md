# Certificates and trust

Upstream deployments may identify registered members by a client certificate. Server TLS certificates authenticate the destination. Handle these identities separately during migration.

## Preserve a previous identity

Export an encrypted backup from the original certificate wizard and keep it under access control. Test import in an isolated profile. Do not send private keys, exports or recovery passwords to administrators. A key change can invalidate registrations tied to the old fingerprint.

## Move to managed mode

Check the [hostname and certificate chain](doc:network). Use an [invitation](doc:identity) to create an independent identity and have an administrator check historical permissions. Managed mode does not accept personal certificate backups. Stop and verify unexpected certificate changes through a trusted channel.

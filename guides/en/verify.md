# Preflight checks

Use two disposable members and a management device in an isolated deployment. Check services, identity, voice and messages separately. Keep outage drills away from live members.

## Health and certificates

Keep the Compose file order and project name from [managed deployment](doc:managed). These checks are read-only.

```sh
docker compose ps
docker compose exec -T accounts rble-accounts check
docker compose exec -T server rble-health
docker compose port server 64738
docker compose port --protocol udp server 64738
docker compose port accounts 64739
```

`check` verifies the local authentication socket. `rble-health` sends a local UDP query. Then verify [both TLS chains](doc:network). On accounts, `/healthz` checks process liveness and `/readyz` also reads the database.

## Real sessions

1. Create the Owner using the private bootstrap invitation, then issue two ordinary invitations. Verify that exhausted invitations fail.
2. Join the same room and talk in both directions. Confirm UDP on both devices. Toggle mic and speakers separately and switch rooms.
3. Test shared pins and replies in the main room. Check that voice-only rooms reject messages. A denied ACL move must keep the original room.
4. Revoke one device. Its old API session, event stream and voice connection must end. The other member should stay connected.

## Record performance and a recovery point

Record the release, architecture, device periods, transport and [latency and quality percentiles](doc:latency). Omit real names, IPs, invitations and session material. Restore a [backup](doc:backup) to separate directories and verify channel access again.

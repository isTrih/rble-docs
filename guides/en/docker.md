# Standalone voice container

Standalone Compose uses the native guest and registered-user model for legacy voice installations. Rble invitations, the console and channel chat require [managed deployment](doc:managed).

## Start an isolated instance

Use a shell with no other Compose project overrides. The host mapping defaults to loopback.

```sh
git clone https://github.com/isTrih/rble-docker.git
cd rble-docker
docker compose -f compose.yaml config -q
docker compose -f compose.yaml up -d --build --wait
docker compose -f compose.yaml ps
```

The container runs as UID 10001. On first start it writes a random guest secret to `/data/rble.ini` on the `state` volume. Recreating the container preserves it. Manage the password through private volume access. Keep settings, command history and screen output out of support requests.

## Check both transports

```sh
docker compose -f compose.yaml port server 64738
docker compose -f compose.yaml port --protocol udp server 64738
docker compose -f compose.yaml exec -T server rble-health
docker compose -f compose.yaml exec -T server cat /usr/local/share/doc/rble/REVISION
```

The health check needs `allowping=true`. `RBLE_BIND_IP` and `RBLE_PORT` change only the host mapping and require container recreation. Review [networking and TLS](doc:network) before allowing external access.

## Stop and maintain

`docker compose -f compose.yaml stop server` preserves state. Cleanup with `-v` may delete the database. Verify restoration using the [backup guide](doc:backup). A welcome text change can use [live reload](doc:reload).
